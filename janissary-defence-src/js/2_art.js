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
const kf=(t,k)=>{for(let i=0;i<k.length-2;i+=2)if(t<=k[i+2])return lerp(k[i+1],k[i+3],ease(clamp((t-k[i])/(k[i+2]-k[i]),0,1)));return k[k.length-1]};
const BOOT='M-5 3.4 Q-6 -4 -1 -4 Q3 -3 8 -.4 Q10 -2 10 1 Q9 3.6 6 3.4Z';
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
 cekic(c){box(c,-1.6,-19,3.2,24,1.4,'#a8703f',LW*.8);box(c,-6.5,-24,13,7,1.6,'#8b95a1',LW*.9);ln(c,[-4,-22.4,3,-22.4],'#dfe6ec',1.4)},
 sepet(c){pth(c,'M-7 5 Q-8 -8 0 -9 Q8 -8 7 5','',2.2,'#7d4d27');pth(c,'M-9 4 L9 4 L7 14 Q0 17 -7 14Z','#c9924e',LW*.8);ln(c,[-8,8,8,8],'#8a5a2a',1.4);for(const q of[[-5,2,'#e5483c'],[0,1,'#f3c23c'],[5,2,'#e5483c']])ell(c,q[0],q[1],3.4,3.2,q[2],LW*.6)},
 fitil(c){ln(c,[0,10,0,-40],INK,4.2);ln(c,[0,10,0,-40],'#a8703f',2.2);pth(c,'M0 -40 Q7 -44 4 -50 Q-3 -47 0 -40Z','#5b3a22',1.2);ell(c,3,-50,2.4,2.4,'#ff8a2a',1);ell(c,3,-50,1.1,1.1,'#ffe9a0')},
 olta(c){pth(c,'M-4 8 Q10 -20 44 -44','',3.4);pth(c,'M-4 8 Q10 -20 44 -44','',1.6,'#c9924e')},
 mesale(c){ln(c,[0,7,0,-15],INK,5.4);ln(c,[0,7,0,-15],'#8a5f38',3);pth(c,'M-4 -13 L4 -13 L5 -20 L-5 -20Z','#4a2f1c',LW*.8);pth(c,'M-5 -19 Q-8 -27 -2 -31 Q-2 -36 2 -40 Q3 -33 6 -29 Q9 -23 5 -19 Q0 -16 -5 -19Z','#ff8a2a',1.6,'#c8461a');pth(c,'M-2.500 -20 Q-4 -26 0 -31 Q4 -26 3 -20 Q0 -18 -2.500 -20Z','#ffe36b')},
 fener(c){ln(c,[0,0,0,6],INK,2.4);pth(c,'M-5 7 L5 7 L3 4 L-3 4Z','#4a3a34',LW*.7);box(c,-5.500,7,11,12,2,'#ffd86b',LW*.8);ln(c,[0,7,0,19],INK,1.2);box(c,-6.500,18,13,3,1.2,'#4a3a34',LW*.7)},
 degnek(c){ln(c,[0,26,0,-26],INK,5.2);ln(c,[0,26,0,-26],'#9b6a3c',2.8);ell(c,0,-27,4.200,3.800,'#c98a1b',LW*.8)},
 tokmak(c){box(c,-1.5,-14,3,18,1.5,'#caa06a',LW*.7);ell(c,0,-15,4,4,'#f4ead2',LW*.8)},
 yay(c){yayC(c,0)},
 kazma(c){box(c,-1.900,-31,3.800,44,1.600,'#8a5f38',LW*.9);pth(c,'M-18 -20 Q-11 -33 0 -33 Q11 -33 18 -20 Q10 -27 3 -26 L-3 -26 Q-10 -27 -18 -20Z','#8b95a1',LW);pth(c,'M-14 -26 Q-8 -31.500 -1 -31.500','',1.500,'#dfe6ec');box(c,-3.400,-34,6.800,9,1.600,'#5b636e',LW*.8)},
 kazmau(c){box(c,-2.100,-34,4.200,50,1.800,'#a8703f',LW*.95);for(const y of[-6,6])box(c,-2.900,y,5.800,3,1.200,GOLD,LW*.6);pth(c,'M-23 -20 Q-14 -37 0 -37 Q14 -37 23 -20 Q13 -30 4 -28.500 L-4 -28.500 Q-13 -30 -23 -20Z','#c9d3da',LW*1.050);pth(c,'M-18 -27 Q-10 -35 -1 -35','',1.700,'#fff');box(c,-4,-38.500,8,11,2,GOLD,LW*.85)},
 hancer(c){pth(c,'M-2 -3 Q-3 -12 1 -17 Q4 -21 8 -22 Q8 -14 5 -9 Q3 -6 2.5 -3Z','#eef3f6',LW*.9);box(c,-4.500,-4,9,3.2,1.5,GOLD,LW*.8);box(c,-1.800,-1,3.600,6,1.6,'#4a2a18',LW*.8)}
};
// kara okçunun yayı: tutamak (0,0), g gerginlik, ok oklu
function yayC(c,g,ok){const q=g*3;const D=`M${-13-q} ${-27+q} Q3 -15 0 0 Q3 15 ${-13-q} ${27-q}`;pth(c,D,'',6);pth(c,D,'',3,'#6b3b2c');ln(c,[-13-q,-27+q,-14-g*17,0,-13-q,27-q],'#f1ead8',1.3);box(c,-2.6,-5,5,10,2,'#c0392f',LW*.7);if(ok){const x=-14-g*17;ln(c,[x,0,14-g*8,0],INK,3.4);ln(c,[x,0,14-g*8,0],'#a5652f',1.6);pth(c,`M${12-g*8} -3.400 L${20-g*8} 0 L${12-g*8} 3.400Z`,'#c3ccd4',1.2);pth(c,`M${x} 0 l-4 -3.500 l6 1 l0 5 l-6 1Z`,'#c0392f',1)}}
const HAT={
 bork(c,o,k){at(c,-8,-20,k||0,c=>pth(c,'M1 -2 Q-12 -2 -11 18 Q-9 25 -2 23 Q-1 14 0 10Z','#e4dcc6',LW));pth(c,'M-10.5 -5 Q-12 -15 -9 -26 Q0 -32 9 -26 Q12 -15 10.5 -5Z','#fffaf0',LW);clip(c,'M-10.5 -5 Q-12 -15 -9 -26 Q0 -32 9 -26 Q12 -15 10.5 -5Z',()=>{c.fillStyle='#e4dcc6';c.fillRect(-13,-34,8,34)});pth(c,'M-11 -9 Q0 -5 11 -9 L11 -3.5 Q0 .5 -11 -3.5Z',o.trim||GOLD,LW*.8);box(c,2.6,-19,3.4,12,1.6,o.trim||GOLD,LW*.7)},
 aga(c,o,k){k=k||0;at(c,-9,-20,k,c=>pth(c,'M0 -2 Q-18 -4 -16 21 Q-13 30 -4 25 Q-3 14 0 8Z','#e4dcc6',LW));at(c,7,-26,k*.8,c=>{pth(c,'M-3 0 Q-7 -22 7 -28 Q19 -26 17 -12 Q15 -18 10 -16 Q5 -12 4 1Z','#e8453c',LW);pth(c,'M1 -2 Q1 -16 9 -23','',1.5,'#a3231f');pth(c,'M3 -8 Q4 -16 11 -20','',1.4,'#ff8d80')});pth(c,'M-11.5 -5 Q-13 -18 -10 -30 Q1 -37 11 -30 Q14 -18 11.5 -5Z','#fffaf0',LW);clip(c,'M-11.5 -5 Q-13 -18 -10 -30 Q1 -37 11 -30 Q14 -18 11.5 -5Z',()=>{c.fillStyle='#e4dcc6';c.fillRect(-14,-38,9,36)});pth(c,'M-12.5 -11 Q0 -6 12.5 -11 L12.5 -3 Q0 2 -12.5 -3Z',GOLD,LW*.9);ell(c,6,-7,2.6,3,'#1fa3a3',LW*.7);box(c,4,-25,4,14,2,GOLD,LW*.7)},
 keman(c){pth(c,'M-10.5 -5 Q-11 -16 -4 -23 Q3 -25 7 -19 Q11 -12 10.5 -5Z','#c23a2e',LW);pth(c,'M-7 -9 Q-6 -16 -2 -20','',2.4,'#e8675a');for(let i=-10;i<=10;i+=4)ell(c,i,-4.5,3.6,3.4,'#7b5230',LW*.7);for(let i=-10;i<=10;i+=4)ell(c,i,-4.8,2.9,2.7,'#8f6340')},
 sarik(c){pth(c,'M-7 -13 Q-6 -24 0 -25 Q6 -24 7 -13Z','#c23a2e',LW);ell(c,0,-8,12.5,7.5,'#fffaf0',LW);pth(c,'M-11 -9 Q-2 -14 11 -5 M-9 -4 Q2 -9 9 -13','',1.6,'#cfc4a8')},
 bez(c,o,k){at(c,-9,-2,k||0,c=>pth(c,'M0 -2 Q-9 -2 -11 7 L-4 5 L-7 13 Q0 8 1 2Z',o.hc2||'#22242e',LW));pth(c,'M-11 -1 Q-13 -13 0 -14.5 Q12 -13 11 -3 Q0 -7 -11 -1Z',o.hc||'#343847',LW);pth(c,'M-7 -7 Q0 -11 8 -7','',1.6,'#535a70')},
 karamig(c,o,k){at(c,-4,-14,k||0,c=>{pth(c,'M3 -3 Q-10 -20 -20 -6 Q-16 0 -8 4Z','#c0392f',LW);pth(c,'M-1 -4 Q-9 -12 -16 -6','',1.3,'#ec7a6c')});const D='M-12 1 Q-13 -14 0 -17.5 Q13 -14 12 1Z';pth(c,D,'#4d5262',LW);clip(c,D,()=>{c.fillStyle='#333746';c.fillRect(-14,-20,9,24);ell(c,3,-11,3,3.8,'#8d94a8')});pth(c,D,'',LW);box(c,-13,-4,26,4.8,2,'#333746',LW*.8);pth(c,'M-11 1 L11.5 1 Q12.5 11 4 13 Q-8 13 -11 1Z','#4d5262',LW*.9);box(c,-.5,2,12,2.6,1,INK);for(const x of[2,5.4,8.8])ln(c,[x,7,x,10],INK,1.3)},
 kuku(c){pth(c,'M-14 10 Q-20 -10 -8 -18 Q2 -25 10 -15 Q15 -9 12 -5 Q4 -12 -3 -7 Q-8 0 -5 11 Q-9 14 -14 10Z','#3b3e4c',LW);pth(c,'M-9 -14 Q-15 -4 -11 8','',1.8,'#565b70');pth(c,'M10 -8 Q3 -12.500 -3 -7','',1.6,'#59a06e')},
 takke(c){pth(c,'M-10.8 -3 Q-11.5 -15 0 -16 Q11.500 -15 10.8 -4 Q0 -.5 -10.8 -3Z','#fffaf0',LW);pth(c,'M-9 -6 Q0 -3 9.500 -6.500','',1.6,'#c0392f')},
 bere(c,o,k){pth(c,'M-11 -3 Q-12 -17 0 -18 Q12 -17 11 -4 Q0 -.5 -11 -3Z',o.hc||'#2f8f8f',LW);pth(c,'M-11.500 -7 Q0 -3 11.500 -7.500 L11.500 -2 Q0 2 -11.500 -2Z',o.hc2||'#fffaf0',LW*.8);at(c,0,-18,(k||0)*1.4,c=>ell(c,0,-3,4.400,4.200,'#fffaf0',LW*.8))},
 kulah(c,o,k){pth(c,'M-10.5 -4 Q-9 -18 -5 -25 Q1 -30 5 -24 Q10 -16 10.5 -4 Q0 -.5 -10.5 -4Z',o.hc||'#c23a2e',LW);pth(c,'M-11 -8 Q0 -4 11 -8 L11 -3 Q0 1 -11 -3Z','#fffaf0',LW*.8)},
 kapuson(c,o,k){at(c,-7,-13,(k||0)*1.2,c=>pth(c,'M3 -6 Q-2 -14 -13 -12 Q-10 -4 -4 3Z','#22242e',LW));const D='M-12 12 Q-19 -6 -9 -16 Q1 -22 9 -15 Q14 -9 12 -3 Q6 -10 -1 -8 Q-7 -6 -6 3 Q-6 9 -3 13 Q-8 16 -12 12Z';pth(c,D,o.hc||'#343847',LW);clip(c,D,()=>{pth(c,'M-20 -10 Q-13 -16 -11 14 L-20 16Z','#22242e')});pth(c,'M-7 -12 Q1 -17 8 -11','',1.8,'#5b6178');pth(c,D,'',LW)},
 canbaz(c,o,k){k=k||0;at(c,-6,-12,k,c=>{pth(c,'M4 -5 Q-6 -13 -15 -6 Q-19 0 -15 6 Q-11 -1 -2 5Z','#30323f',LW);ell(c,-15,7,2.7,2.7,GOLD,LW*.7)});at(c,5,-13,-k,c=>{pth(c,'M-5 -4 Q4 -15 14 -9 Q19 -4 15 3 Q10 -4 3 4Z','#a3262c',LW);ell(c,15,4,2.7,2.7,GOLD,LW*.7)});pth(c,'M-11.5 -2 Q-13 -14 -2 -16.500 L0 -5 Q-7 -5 -11.500 -2Z','#30323f',LW*.9);pth(c,'M-2 -16.500 Q10 -17 11.500 -4 Q6 -7 0 -5Z','#a3262c',LW*.9);pth(c,'M-12 -2 Q0 -9 12 -4','',3.6);pth(c,'M-12 -2 Q0 -9 12 -4','',1.8,GOLD)},
 madenci(c,o){const D='M-11.500 -1 Q-13.500 -15 0 -17 Q12.500 -15 11.500 -3 Q0 -8 -11.500 -1Z';pth(c,D,o.hc||'#343847',LW);pth(c,'M-7 -11 Q0 -15 7 -11','',1.500,'#5b6178');pth(c,'M-12 -2 Q0 -9.500 12 -4','',4);pth(c,'M-12 -2 Q0 -9.500 12 -4','',2,'#8a5a34');ell(c,10,-9.500,6.500,6.500,'rgba(255,190,80,.35)');box(c,6.500,-13,7,7.500,2,'#c98a1b',LW*.8);pth(c,'M10 -7 Q6.500 -10 10 -14.500 Q13.500 -10 10 -7Z','#fff0a8',.9,'#e5741a')},
 kudum(c,o,k){at(c,-9,-7,(k||0)*1.200,c=>pth(c,'M2 -3 Q-8 -3 -13 6 L-7 5 L-9 14 Q-1 10 2 2Z','#74171c',LW*.9));pth(c,'M-9.500 -8 Q-9 -20 -3 -23 Q7 -24 10 -9Z','#2b2d3a',LW);pth(c,'M-5 -12 Q-4 -18 0 -20','',1.700,'#565b70');ell(c,.5,-7,12.500,6.500,'#a3262c',LW);pth(c,'M-11 -7 Q-1 -12 11 -4 M-8 -2.500 Q3 -7 9.500 -11','',1.500,'#74171c')},
 lagimci(c,o,k){pth(c,'M-8.500 -11 Q-8 -25 0 -31 Q8 -25 8.500 -11Z','#b5402c',LW);pth(c,'M-4 -14 Q-3.500 -23 0 -27','',1.700,'#e0745a');at(c,-9,-6,(k||0)*1.200,c=>pth(c,'M2 -3 Q-7 -2 -10 6 L-5 5 L-6 12 Q0 8 2 2Z','#e4dcc6',LW*.9));ell(c,0,-7,13,7,'#fffaf0',LW);pth(c,'M-11 -8 Q-2 -13 11 -4 M-9 -3 Q2 -8 9 -12','',1.500,'#cfc4a8');ell(c,11,-10,8.500,8.500,'rgba(255,200,90,.35)');box(c,6.500,-15,9,9.500,2.500,GOLD,LW*.85);pth(c,'M11 -7.500 Q6.500 -11 11 -17 Q15.500 -11 11 -7.500Z','#fff6c0',1,'#e5741a')},
 yazma(c,o){const D='M-11 -2 Q-13 -15 0 -15.500 Q12 -15 11.500 -5 Q4 -10 -3 -7 Q-8 0 -4 11 Q-10 15 -15 9 Q-12 4 -11 -2Z';pth(c,D,o.hc||'#fffaf0',LW);clip(c,D,()=>{for(const q of[[-7,-9],[0,-12],[6,-10],[-11,2],[-9,9]])ell(c,q[0],q[1],1.5,1.5,o.hc2||'#d8262c')})}
};
const HEAD='M-10.5 -1 Q-11 -10 0 -10.5 Q10.5 -10 10.5 0 Q10.5 9.5 1 10.5 Q-9 9.5 -10.5 -1Z';
function face(c,o,e,m){
 pth(c,HEAD,o.skin||SK,LW);
 clip(c,HEAD,()=>{c.fillStyle=o.skin2||SK2;c.globalAlpha=.55;c.fillRect(-12,-12,6,26);c.globalAlpha=1;ell(c,3.5,4.6,2.6,1.7,'rgba(226,96,72,.28)')});
 if(o.beard)pth(c,o.beard==='long'?'M-7 1 Q-9 14 1 21 Q10 14 10 2 Q6 6 2 4 Q-3 5 -7 1Z':'M-8 0 Q-9 11 1 13 Q10 11 10.5 1 Q6 5 2 4 Q-3 5 -8 0Z',o.hair||INK,LW*.8);
 if(e===2)for(const x of[2,8.2]){ln(c,[x-1.8,-2.9,x+1.8,.9],INK,1.6);ln(c,[x+1.8,-2.9,x-1.8,.9],INK,1.6)}
 else if(e===1){pth(c,'M-.2 -1.2 Q2 .8 4.2 -1.2 M6.300 -1.2 Q8 .7 10 -1.4','',1.7)}
 else{ell(c,2,-1,1.7,2.5,INK);ell(c,8,-1,1.5,2.4,INK);ell(c,2.5,-1.8,.6,.8,'#fff');ell(c,8.4,-1.8,.6,.8,'#fff')}
 const bw=o.angry?1:0;ln(c,[-1.5,-5-bw*.4,4,-4+bw],o.hair||INK,2);ln(c,[6.5,-4+bw,10,-5-bw*.4],o.hair||INK,2);
 if(o.mask){pth(c,'M-10.6 .5 Q0 4.5 10.6 .5 Q11 10 1 11 Q-10 10 -10.6 .5Z',o.mask,LW*.9);pth(c,'M-6 5 Q1 8 8 5','',1.3,'#565b70');return}
 ell(c,6.6,2.4,2.3,1.9,o.skin||SK,1.3);
 if(m)ell(c,5.4,o.mus?9:7.4,3.3,2.5,'#7c1f1a',1.1);
 if(o.mus)pth(c,o.mus===2?'M6 4.2 Q1 3 -2 7 Q-5 9 -6 6 Q-7 12 0 10.5 Q4 10 6 7 Q8 10 11 9.5 Q15 9.5 14.5 5 Q13 7 11 5.5 Q9 3 6 4.2Z':'M6 4 Q2 3.4 -1 7.6 Q3 9.4 6 6.8 Q9 9.2 12 7 Q10 3.4 6 4Z',o.hair||INK,1)
 else if(!o.beard&&!m)ln(c,[3,7.5,7,o.angry?6.8:8],INK,1.4)}
// insan figürü. p: w yürüyüş, a vuruş (v=1 saplama), i bekleme, c sevinç, m bıyık burma, k diz çökme, x sersem, hd=[sol el, sağ el, alet açısı]; nw silahsız, nh başlıksız
function human(c,o,p){
 const w=p.w,S=w!=null?Math.sin(w*TAU):0,C=w!=null?Math.cos(w*TAU):0,B=o.bw||11,a=p.a,sd=p.s,z=sd!=null?Math.sin(sd*TAU):0,kn=p.k||0,br=p.i!=null?Math.sin(p.i*TAU*2):p.m!=null?Math.sin(p.m*TAU*2)*.7:0;
 let an=.35+S*.34,rc=0,lean=w!=null?.055:0,lx=0,ly=0,st=0;
 if(a!=null){if(p.v){an=kf(a,[0,.35,.36,1.05,.5,1.5,1,.35]);rc=kf(a,[0,0,.36,-8,.5,12,.7,8,1,0]);lean=kf(a,[0,0,.36,-.09,.5,.15,1,0]);lx=kf(a,[0,0,.36,-3,.5,6,1,0])}
  else{an=kf(a,[0,.35,.38,-2.1,.55,1.8,1,.35]);lean=kf(a,[0,0,.38,-.14,.55,.17,1,0]);lx=kf(a,[0,0,.38,-2,.55,4,1,0])}st=kf(a,[0,0,.3,1,.7,1,1,0])}
 if(p.c!=null){ly=-Math.abs(Math.sin(p.c*TAU))*7;st=.6}
 if(sd!=null){st=2.1+z*.2;lean=-.13+Math.cos(sd*TAU)*.1;lx=z*1.4}// buzda kayma
 const bob=(w!=null?-Math.abs(C)*2.8+1.3:br*.7)+kn*8;
 const leg=(x,k,f)=>{const dx=w!=null?S*k*9:st*k*4.5+lx*.3,up=w!=null?Math.max(0,C*k)*5:0,fx=x+dx,fy=-5-up+ly;limb(c,x+lx*.4,-14+bob*.5+ly,fx,fy,6,f,x+dx*.5+up*1.3,-10-up*.6+ly);at(c,fx,fy+2,w!=null?-S*k*.32+up*.05:0,c=>pth(c,BOOT,o.boot,LW))};
 if(o.ride){}else if(kn>.45){at(c,-15,-3,1.1,c=>pth(c,BOOT,o.boot,LW));limb(c,-4,-9,-12,-4,6,o.pants2||o.pants);limb(c,4,-10,11,-10,6,o.pants);limb(c,11,-10,10,-5,6,o.pants);at(c,10,-3,0,c=>pth(c,BOOT,o.boot,LW))}
 else{leg(-4,-1,o.pants2||o.pants);leg(4,1,o.pants)}
 c.save();c.translate(lx,bob+ly-14);c.rotate(lean+S*.022);c.translate(0,14);
 if(o.skirt)pth(c,`M-9 -24 Q${-14-S*2} -9 ${-13-S*3} -5 Q0 -1 ${13-S*3} -5 Q${14-S*2} -9 9 -24Z`,o.skirt,LW);
 if(o.cape){const f=w!=null?6+S*3:p.c!=null?-ly:sd!=null?10+z*2:br*1.2;pth(c,`M-6 -37 Q-20 -30 ${-21-f} ${-7-f*.5} Q${-15-f*.4} ${-1-f*.3} -9 -7 Q-6 -3 -2 -9 L4 -34Z`,o.cape,LW);pth(c,`M-9 -30 Q-15 -20 ${-15-f*.7} ${-9-f*.4}`,'',1.6,'rgba(255,255,255,.22)')}
 if(o.back)o.back(c,p);
 const hand=(x,y)=>ell(c,x,y,3.3,3.3,o.skin||SK,LW*.8),off=o.sleeve2||o.robe2||o.robe,hd=p.hd||(sd!=null?[-19,-40+z*6,19,-38-z*6,.55+z*.35]:null);
 if(p.m==null){if(hd){limb(c,-7,-31,hd[0],hd[1],5.5,off);hand(hd[0],hd[1])}
  else if(p.c!=null){limb(c,-7,-32,-15,-47,5.5,off);hand(-15,-49)}
  else if(p.x){limb(c,-7,-31,-17,-40,5.5,off);hand(-18,-42)}
  else if(o.shield)limb(c,-7,-31,-12+S*2,-22,5.5,off);
  else if(o.tor){const X=o.tor==='fener'?-17-S*2:-15-S*2,Y=(o.tor==='fener'?-29:-33)+Math.abs(S)*1.5+(a!=null?lean*8:0);at(c,X,Y,o.tor==='fener'?S*.16+br*.04:-.22+S*.05,c=>WP[o.tor](c));limb(c,-7,-31,X,Y,5.5,off);hand(X,Y)}
  else{const q=a!=null?lean*22:0;limb(c,-7,-31,-13-S*5-q,-19+Math.abs(S)*1.5-Math.abs(q),5.5,off);hand(-13-S*5-q,-18+Math.abs(S)*1.5-Math.abs(q))}}
 const D=`M${-B+3} -38 Q0 -42 ${B-3} -38 L${B+1.5} -12 Q0 -6.5 ${-B-1.5} -12Z`;
 pth(c,D,o.robe,LW);
 clip(c,D,()=>{c.fillStyle=o.robe2;c.fillRect(-B-4,-44,B*.75,42);if(o.vest){pth(c,`M${-B} -42 L-1 -40 L-3 -8 L${-B-4} -6Z`,o.vest);pth(c,`M${B} -42 L5 -40 L6 -8 L${B+4} -6Z`,o.vest)}
  if(o.dia)for(let y=-46,j=0;y<-4;y+=8,j++)for(let x=-15+(j%2?5:0);x<17;x+=10)pth(c,`M${x} ${y-6} L${x+4.400} ${y} L${x} ${y+6} L${x-4.400} ${y}Z`,o.dia);
  if(o.mail)for(let y=-36;y<-8;y+=4)for(let x=-14;x<14;x+=4)ln(c,[x+(y%8?2:0),y,x+2+(y%8?2:0),y+1.6],'#5f6c77',1);
  if(!o.mail){ln(c,[-1,-17,-2.5,-8],o.robe2,1.5);ln(c,[7,-17,8,-9],o.robe2,1.4)}
  if(o.trim){ln(c,[3,-40,4,-6],o.trim,2.2);for(let y=-35;y<-24;y+=4)ln(c,[-1,y,7,y+.6],o.trim,1.4)}
  if(o.hem){c.fillStyle=o.hem;c.beginPath();c.ellipse(0,-10,B+4,4.5,0,0,TAU);c.fill()}
  c.fillStyle='rgba(255,255,255,.15)';c.fillRect(B-3.4,-42,4,38)});
 pth(c,D,'',LW);
 pth(c,`M${-B} -24 Q0 -20 ${B} -24 L${B+.6} -18.5 Q0 -14.5 ${-B-.6} -18.5Z`,o.belt||'#7a3b20',LW*.8);
 if(o.buckle)box(c,2,-22.5,5.4,5,1.2,GOLD,LW*.7);
 const e=p.x?2:p.e?1:(p.i!=null&&p.i>.78&&p.i<.86)||p.m!=null?1:0,sw=w!=null?-.1-C*.13:a!=null?-lean*1.5:p.c!=null?-ly*.05:sd!=null?-.24+z*.1:br*.035;
 at(c,1+lean*8,-47,(a!=null?lean*.5:S*.03)+kn*.28,c=>{face(c,o,e,p.c!=null||sd!=null);if(o.hat&&!p.nh){if(o.hat==='bork'||o.hat==='aga'||o.hat==='lagimci')c.translate(0,-3);HAT[o.hat](c,o,sw)}else if(p.nh)pth(c,'M-11 1 Q-13 -12 0 -13 Q12 -12 10.8 -3 Q5 -8 -2 -7 Q-7 -6 -11 1Z',o.hair||INK,LW*.8)});
 if(o.shield&&!p.nw)at(c,(p.c!=null?-15:sd!=null?-20:-12)+S*2,p.c!=null?-34:sd!=null?-39+z*6:-20,0,c=>{ell(c,0,0,10.5,11.5,o.shield,LW);ell(c,0,0,7,8,'',1.6,0,o.shield2);ell(c,0,0,3,3.2,GOLD,LW*.8);pth(c,'M-7 -6 Q-3 -9.500 2 -9','',1.5,'rgba(255,255,255,.55)')});
 if(p.an!=null)an=p.an;if(o.front)o.front(c,p);
 const ng=Math.max(0,-an);let hx=11+Math.sin(an)*9+rc,hy=-31+Math.cos(an)*10-ng*7,wa=an<0?an*.55+.1:an*.95+.1;
 if(p.c!=null){hx=14;hy=-50;wa=.14+Math.sin(p.c*TAU)*.16}else if(p.x){hx=17;hy=-41}else if(p.m!=null){hx=14;hy=-22;wa=1.84}else if(kn){hx=17;hy=-23-kn*20;wa=3.02}
 if(hd){hx=hd[2];hy=hd[3];wa=hd[4]||0}
 if(o.wp&&!o.bow&&!p.nw)at(c,hx,hy,wa,c=>WP[o.wp](c),o.ws||1);
 limb(c,7,-32,hx,hy,5.8,o.sleeve||o.robe,p.x||p.c!=null||sd!=null?16:null,-34);hand(hx,hy);
 if(p.m!=null){const q=p.m*TAU*3,u=kf(p.m,[0,0,.16,1,.84,1,1,0]),mx=lerp(-6,13+Math.cos(q)*1.8,u),my=lerp(-20,-40+Math.sin(q)*1.8,u);limb(c,-5,-31,mx,my,5.6,off,lerp(-12,2,u),-26);hand(mx,my)}
 if(a!=null&&!p.v&&a>.42&&a<.68&&o.wp&&!p.nw&&!o.nt){const e1=wa-1.57,e0=Math.max(-2.7,e1-2.1),R=o.tr||41;c.globalAlpha=a<.56?.85:.85*(1-(a-.56)/.12);c.beginPath();c.arc(8,-32,R,e0,e1);c.arc(6,-31,R*.83,e1,e0+.4,true);c.closePath();c.fillStyle='#fffdf2';c.fill();c.globalAlpha=1}
 if(a!=null&&p.v&&a>.42&&a<.62&&!p.nw){c.globalAlpha=.8*(1-Math.abs(a-.52)/.1);ln(c,[hx+16,hy-7,hx+34,hy-6],'#fffdf2',2.4);ln(c,[hx+18,hy+5,hx+31,hy+4],'#fffdf2',1.8);c.globalAlpha=1}
 c.restore()}
// kara davul: iki yüzlü, omuzdan askılı
function kdavul(c,x,y,k){at(c,x,y,.1,c=>{c.scale(k,k);pth(c,'M-5 -14 L4 -14 Q12 -13 12 0 Q12 13 4 14 L-5 14Z','#5a2226',LW);for(const q of[-9,0,9])ln(c,[-3,q,11,q*.86],'#c9a06a',1.300);ell(c,-4,0,10.500,14.500,'#2b2d3a',LW);ell(c,-4,0,8,11.500,'#f4e4c4',LW*.8);ell(c,-4.500,0,4,6,'',1.300,0,'#c9a06a')})}
const LOOK={
 dav:{robe:'#3b3e4c',robe2:'#272935',vest:'#5a2226',sleeve:'#3b3e4c',pants:'#30323f',pants2:'#22242e',boot:'#22242e',belt:'#a3262c',hat:'kudum',mus:2,angry:1,wp:'tokmak',ws:1.15,nt:1,hair:'#1c140f',skin:'#e6ae80',skin2:'#bf7f4e',bw:12.6,front:(c,p)=>{ln(c,[-7,-37,13,-12],INK,5);ln(c,[-7,-37,13,-12],'#8a5a34',2.600);const k=p.dv!=null&&p.dv<.3?1+.1*(1-p.dv/.3):1;kdavul(c,12,-18,k)}},
 yen:{robe:'#d63a2f',robe2:'#a82620',pants:'#2f6fae',pants2:'#245787',boot:'#f0b73a',belt:'#f4ead2',hat:'bork',mus:1,wp:'yatagan',hair:'#3a2114'},
 yen2:{robe:'#d63a2f',robe2:'#a82620',pants:'#2f6fae',pants2:'#245787',boot:'#f0b73a',belt:'#f4ead2',hat:'bork',mus:1,wp:'yatagan',hair:'#3a2114',trim:GOLD,shield:'#1d8f8f',shield2:'#f4ead2'},
 yen3:{robe:'#234f9c',robe2:'#193a75',pants:'#d63a2f',pants2:'#a82620',boot:'#f0b73a',belt:GOLD,hat:'bork',mus:2,wp:'kilic',ws:.85,hair:'#3a2114',trim:GOLD,hem:GOLD,shield:'#d63a2f',shield2:GOLD},
 aga:{robe:'#c4242b',robe2:'#8f161d',sleeve:'#1d8f8f',sleeve2:'#146a6c',pants:'#f4ead2',pants2:'#d6c8a6',boot:'#f0b73a',belt:GOLD,buckle:1,hat:'aga',mus:2,wp:'kilic',ws:1.1,cape:'#1c4a94',trim:GOLD,hem:'#7b5230',hair:'#3a2114',bw:12},
 oku:{robe:'#2e8a57',robe2:'#1f6640',pants:'#f4ead2',boot:'#8a4b26',belt:'#d63a2f',hat:'keman',mus:1,hair:'#3a2114',bow:1},
 meh:{robe:'#1c4a94',robe2:'#143569',pants:'#d63a2f',boot:'#f0b73a',belt:GOLD,hat:'sarik',mus:2,wp:'tokmak',trim:GOLD,hair:'#3a2114'},
 esk:{robe:'#3b3e4c',robe2:'#272935',vest:'#2b2d3a',pants:'#30323f',pants2:'#22242e',boot:'#5a3a26',belt:'#c0392f',hat:'bez',hc:'#30323f',hc2:'#22242e',mask:'#30323f',wp:'pala',angry:1,hair:'#1c140f',skin:'#e6ae80',skin2:'#bf7f4e'},
 zir:{robe:'#565c6e',robe2:'#3a3e4d',mail:1,sleeve:'#3b3e4c',sleeve2:'#272935',pants:'#30323f',pants2:'#22242e',boot:'#22242e',belt:'#c0392f',hat:'karamig',wp:'gurz',angry:1,shield:'#30323f',shield2:'#c0392f',skin:'#e6ae80',skin2:'#bf7f4e',bw:13},
 usta:{robe:'#f4ead2',robe2:'#d6c8a6',vest:'#8a5a34',pants:'#5b6f86',pants2:'#455669',boot:'#6b4526',belt:'#c0392f',hat:'takke',mus:1,wp:'cekic',nt:1,hair:'#3a2114'},
 topcu:{robe:'#7a4a2a',robe2:'#5c3520',vest:'#c23a2e',pants:'#f4ead2',boot:'#4b2f1c',belt:GOLD,hat:'kulah',mus:2,wp:'fitil',nt:1,hair:'#3a2114'},
 koy:{robe:'#e9dcc0',robe2:'#c9b88f',vest:'#4f7a52',pants:'#7d5a8a',pants2:'#64476f',boot:'#6b4526',belt:'#c0392f',hat:'takke',mus:1,hair:'#3a2114'},
 kad:{robe:'#d9583f',robe2:'#a93a26',skirt:'#2f8f8f',pants:'#1f6b6b',boot:'#6b4526',belt:GOLD,hat:'yazma',wp:'sepet',nt:1,hair:'#3a2114'},
 bal:{robe:'#2f6fae',robe2:'#245787',vest:'#e9dcc0',pants:'#7a6248',pants2:'#5f4b36',boot:'#4b2f1c',belt:'#c0392f',hat:'kulah',hc:'#2b4a6f',mus:1,wp:'olta',nt:1,hair:'#8a8a8a'},
 ota:{robe:'#3b3e4c',robe2:'#272935',pants:'#22242e',boot:'#22242e',belt:'#4fa86a',hem:'#4fa86a',hat:'kuku',beard:'long',hair:'#d5d8df',wp:'otaasa',tr:50,skin:'#e6ae80',skin2:'#bf7f4e',bw:12.5},
 esm:{robe:'#3b3e4c',robe2:'#272935',vest:'#2b2d3a',pants:'#30323f',pants2:'#22242e',boot:'#5a3a26',belt:'#c0392f',hat:'bez',hc:'#30323f',hc2:'#22242e',mask:'#30323f',wp:'pala',tor:'mesale',angry:1,hair:'#1c140f',skin:'#e6ae80',skin2:'#bf7f4e'},
 bek:{robe:'#3f5590',robe2:'#2d3f70',vest:'#7a4a2a',pants:'#5b4a66',pants2:'#463850',boot:'#4b2f1c',belt:'#c0392f',hat:'kulah',hc:'#6b4a33',mus:2,wp:'degnek',tor:'fener',nt:1,hair:'#8a8a8a'},
 coc:{robe:'#e0533d',robe2:'#b03a28',pants:'#3f6fae',pants2:'#2f5688',boot:'#6b4526',belt:'#fffaf0',hat:'bere',hc:'#2f8f8f',hair:'#5a3418'},
 co2:{robe:'#e9b23c',robe2:'#bd8527',pants:'#7d5a8a',pants2:'#64476f',boot:'#6b4526',belt:'#fffaf0',hat:'bere',hc:'#c0392f',hair:'#3a2114'},
 ker:{robe:'#f4ead2',robe2:'#d6c8a6',vest:'#1d8f8f',pants:'#c98a4a',pants2:'#a56c33',boot:'#6b4526',belt:'#c0392f',hat:'sarik',beard:'short',mus:1,wp:'degnek',nt:1,hair:'#3a2114'},
 kok:{robe:'#3f4252',robe2:'#2a2c38',vest:'#4d3a33',pants:'#30323f',pants2:'#22242e',boot:'#5a3a26',belt:'#c0392f',hat:'kapuson',hc:'#343847',mask:'#2b2d3a',wp:'yay',ws:.9,angry:1,hair:'#1c140f',skin:'#e6ae80',skin2:'#bf7f4e',back:c=>at(c,-9,-33,-.42,c=>{for(const q of[-3,0.5,4]){ln(c,[q,-8,q*1.3,-17],'#a5652f',1.8);pth(c,`M${q*1.3-2.200} -14 L${q*1.3} -21 L${q*1.3+2.200} -14Z`,'#c0392f',1)}box(c,-5,-10,11,21,3,'#5b3a26',LW*.9);ln(c,[-4,-5,5,-5],'#c98a1b',1.8)})},
 cam:{robe:'#3b3e4c',robe2:'#23252f',dia:'rgba(176,42,48,.85)',pants:'#a3262c',pants2:'#30323f',boot:'#22242e',belt:GOLD,hat:'canbaz',mus:1,angry:1,wp:'hancer',hair:'#1c140f',skin:'#e6ae80',skin2:'#bf7f4e',bw:9.6},
 brt:{robe:'#3b3e4c',robe2:'#272935',vest:'#43332e',pants:'#30323f',pants2:'#22242e',boot:'#22242e',belt:'#c0392f',hat:'bez',hc:'#7d2420',hc2:'#5c1814',beard:1,angry:1,wp:'mesale',nt:1,hair:'#1c140f',skin:'#d99f72',skin2:'#b17445',bw:12,back:c=>fici(c,-16,-25,-.13)},
 lag:{robe:'#3b3e4c',robe2:'#272935',vest:'#54413a',pants:'#30323f',pants2:'#22242e',boot:'#5a3a26',belt:'#8a5a34',hat:'madenci',hc:'#2b2d3a',beard:1,angry:1,wp:'kazma',hair:'#1c140f',skin:'#c99468',skin2:'#a06c40',bw:11.6,back:c=>at(c,-14,-26,-.12,c=>{pth(c,'M-8 -12 L8 -12 L6 12 Q0 15 -6 12Z','#8a6238',LW);for(const y of[-6,0,6])pth(c,`M-7.500 ${y} q7.500 3.500 14.500 0`,'',1.400,'#5f3f22');pth(c,'M-8 -12 Q-4 -19 0 -15 Q5 -20 8 -12Z','#6b4a2a',LW*.8)})},
 kos:{robe:'#d3954c',robe2:'#a56b30',sleeve:'#f4ead2',sleeve2:'#d6c8a6',vest:'#6b4326',pants:'#2d7078',pants2:'#1f535a',boot:'#5a3a26',belt:'#d8262c',buckle:1,hat:'lagimci',mus:2,wp:'kazmau',tr:44,hair:'#8d8680',skin:'#eab184',skin2:'#c98350',bw:13.4,back:c=>{at(c,-16,-27,-.14,c=>{c.scale(.78,.78);fici(c,0,0,0)});at(c,-13,-15,.2,c=>{ell(c,0,0,6.500,6.500,'',5);ell(c,0,0,6.500,6.500,'',2.800,0,'#e0c48a')})}},
 atb:{robe:'#3b3e4c',robe2:'#272935',vest:'#2b2d3a',belt:'#e08a2c',hat:'bez',hc:'#30323f',hc2:'#e08a2c',mask:'#30323f',wp:'pala',ws:1.05,angry:1,hair:'#1c140f',skin:'#e6ae80',skin2:'#bf7f4e',cape:'#272935',ride:1}
};
// yer altında ilerleyen toprak tümseği
const TP0=['#8f6539','#6b4726','#a97a48','#5a3a1e','#7a5230'];
function tumsek(c,x,y,tm,k){if(L.tum&&L.tum(c,x,y,tm,k))return;if(L.su&&L.su(x,y)){for(const q of[0,.5])ripple(c,x,y,(tm*1.300+q)%1,30*k);for(let i=0;i<6;i++){const q=(tm*1.700+i/6)%1,a=i*2.300+(tm*1.700+i/6|0);c.globalAlpha=1-q*.6;ell(c,x+Math.cos(a)*11*k,y+2-q*20*k,(1.600+q*3)*k,(1.500+q*2.800)*k,'rgba(255,255,255,.75)',1.200,0,'#fff')}c.globalAlpha=1;return}const T=L.tp||TP0;const w=Math.sin(tm*13+x)*1.300;ell(c,x+3,y+3,19*k,6.500*k,'rgba(40,24,10,.3)');pth(c,new Path2D(`M${x-18*k} ${y+3} Q${x-13*k} ${y-(9-w)*k} ${x} ${y-(13+w)*k} Q${x+13*k} ${y-(9+w)*k} ${x+18*k} ${y+3} Q${x} ${y+8*k} ${x-18*k} ${y+3}Z`),T[0],LW);pth(c,new Path2D(`M${x+4*k} ${y-12*k} Q${x+14*k} ${y-8*k} ${x+17*k} ${y+3} Q${x+9*k} ${y+6*k} ${x+3*k} ${y+5*k} Q${x+10*k} ${y-3*k} ${x+4*k} ${y-12*k}Z`),T[1]);ln(c,[x-9*k,y-1,x-3*k,y-6*k,x+1,y-2*k],T[3],1.600);ln(c,[x-3*k,y-6*k,x-6*k,y-9*k],T[3],1.300);for(let i=0;i<4;i++){const q=(tm*2.200+i*.25)%1,a=i*1.900+x*.1;ell(c,x+Math.cos(a)*(8+q*12)*k,y-9*k-Math.sin(q*Math.PI)*13*k+q*8,2.200*k,1.900*k,i%2?T[2]:T[1],1)}}
// barut fıçısı
function fici(c,x,y,r){at(c,x,y,r||0,c=>{const D='M-9 -14 Q-13.500 0 -9 14 L9 14 Q13.500 0 9 -14Z';pth(c,D,'#9b5a34',LW);clip(c,D,()=>{c.fillStyle='#6b3820';c.fillRect(-15,-16,9,34);for(const q of[-3,3])ln(c,[q,-14,q*1.3,0,q,14],'#6b3820',1.3);for(const q of[-8.500,8.500])pth(c,`M-14 ${q} Q0 ${q+3} 14 ${q}`,'',3.200,'#3b3e4c')});pth(c,D,'',LW);ell(c,0,-14,9,3.400,'#b9764a',LW*.9);pth(c,'M0 -14 Q1 -21 7 -21','',2.2,'#e9dcc0');ell(c,8,-21.500,3,3,'#ff8a2a',1.1,0,'#c8461a');ell(c,8,-21.500,1.400,1.400,'#fff2b0');pth(c,'M-1 5 Q-6 2 -3 -3 Q-2 0 0 -5 Q4 -1 3 2 Q2 5 -1 5Z','#ffb02e',1)})}
// kara okçu: gererken yayı öne uzatır
function kokcu(c,p){const a=p.a;if(a==null){human(c,LOOK.kok,p);return}const g=kf(a,[0,0,.12,0,.44,1,.54,1,.56,0,1,0]),v=a>.55&&a<.7?Math.sin(a*170)*2*(1-(a-.55)/.15):0,ok=a<.55,hx=lerp(6,-12,g),l=-g*.05;at(c,0,0,l,c=>{human(c,LOOK.kok,{hd:[-7,-31,22,-34,0],nw:1,e:g>.7?0:0});at(c,22,-34,0,c=>yayC(c,g+v*.05,ok));limb(c,-5,-32,hx+2,-34,5.4,LOOK.kok.robe2,g>.4?-15:-2,g>.4?-29:-24);ell(c,hx+4,-34,3.200,3.200,LOOK.kok.skin,LW*.8)})}
// kara cambaz: p.t taklada top gibi toplanır (merkez 0,0)
function cambaz(c,p){const o=LOOK.cam;if(p.t==null){human(c,o,p);return}limb(c,-9,6,-4,15,6,o.pants2,-13,13);at(c,-3,15,.5,c=>pth(c,BOOT,o.boot,LW));const D='M-13 -4 Q-14 -15 -1 -15 Q13 -14 14 0 Q13 13 1 14 Q-13 12 -13 -4Z';pth(c,D,o.robe,LW);clip(c,D,()=>{c.fillStyle=o.robe2;c.fillRect(-16,-17,10,34);for(let y=-14,j=0;y<18;y+=8,j++)for(let x=-15+(j%2?5:0);x<17;x+=10)pth(c,`M${x} ${y-6} L${x+4.400} ${y} L${x} ${y+6} L${x-4.400} ${y}Z`,o.dia)});pth(c,D,'',LW);limb(c,2,11,16,6,6.4,o.pants,14,17);at(c,17,5,-1,c=>pth(c,BOOT,o.boot,LW));at(c,8,-14,.7,c=>{face(c,o,1,0);HAT.canbaz(c,o,.5)},.92);limb(c,-3,-7,13,4,5.4,o.robe,8,-10);ell(c,14,5,3.200,3.200,o.skin,LW*.8)}
// kara atlı: at ayrı çizilir (binici düşünce at kaçar)
function horse(c,p,fn){const w=p.w,s=w!=null?Math.sin(w*TAU):0,q=w!=null?Math.cos(w*TAU):0,F=p.f1||'#4a4650',F2=p.f2||'#2f2c35',HI=p.f3||'#67626f',MN=p.f4||'#1f1d24',sd=p.s,z=sd!=null?Math.sin(sd*TAU):0;let lx=0,hr=p.hr||0;if(sd!=null){hr=-.26+z*.13;lx=z*1.6}if(p.a!=null){lx=kf(p.a,[0,0,.4,-3,.55,6,1,0]);hr=kf(p.a,[0,0,.4,-.2,.55,.1,1,0])}else if(w!=null)hr=s*.07;const up=w!=null?-Math.abs(q)*5:Math.sin((p.i||0)*TAU*2)*.6,g=p.rr||0;
 const L=(x,k,f,fr)=>{const fx=x+k*13,fy=-3-(sd!=null?0:Math.max(0,k)*6);if(g&&fr){const b=Math.sin(g*2)*.5;limb(c,x,-26,x+13,-24+b*4,5.4,f,x+9,-32);pth(c,`M${x+11} ${-20+b*4} L${x+10} ${-26+b*4} L${x+17} ${-26+b*4} L${x+19} ${-20+b*4}Z`,'#8b8794',LW*.8);return}limb(c,x,-26,fx,fy-2,5.4,f,x+k*3-3,-14);pth(c,`M${fx-4} ${fy+3} L${fx-3} ${fy-3} L${fx+4} ${fy-3} L${fx+6} ${fy+3}Z`,'#8b8794',LW*.8)};
 c.save();c.translate(lx,up);if(g){c.translate(-18,0);c.rotate(-g);c.translate(18,0)}else if(w!=null){c.translate(0,-24);c.rotate(s*.05);c.translate(0,24)}
 if(sd!=null){c.rotate(-.05+z*.04);L(-19,.75,F2);L(17,1.05+z*.1,F2,1)}else{L(-19,-s,F2);L(17,-q,F2,1)}
 const tl=w!=null?s*4:Math.sin((p.i||0)*TAU*2)*3;pth(c,`M-26 -38 Q-42 ${-40-tl} -44 ${-20-tl*1.3} Q-38 ${-16-tl} -34 -24 Q-30 -30 -25 -29Z`,MN,LW);
 const D='M-28 -36 Q-26 -45 -12 -43 Q4 -41 18 -45 Q29 -42 27 -30 Q24 -20 10 -19 Q-4 -17 -16 -20 Q-28 -22 -28 -36Z';pth(c,D,F,LW*1.1);clip(c,D,()=>{c.fillStyle=F2;c.fillRect(-34,-27,70,14);ell(c,-14,-39,9,3.4,HI)});pth(c,D,'',LW*1.1);
 if(sd!=null){L(-15,.45,F);L(21,1.35-z*.1,F,1)}else{L(-15,s,F);L(21,q,F,1)}
 at(c,22,-40,hr,c=>{const N='M-9 6 Q-6 -10 4 -22 L7 -30 L11 -23 Q22 -20 27 -9 Q28 -4 23 -3 Q16 -3 11 -9 Q10 2 5 11Z';pth(c,N,F,LW*1.1);clip(c,N,()=>pth(c,'M-9 10 Q4 4 10 -10 L6 14Z',F2));if(p.kl)for(const q of[-.5,.06])at(c,6,-22,q,c=>{pth(c,'M-3 0 Q-6 -16 0 -21 Q6 -14 3 0Z',F,LW*.9);pth(c,'M-1 -2 Q-2 -12 0 -16 Q2 -11 1 -2Z',F2)});at(c,0,-10,-s*.06,c=>pth(c,'M-9 14 Q-10 -2 2 -15 L6 -13 Q-1 -2 -3 14Z',MN,LW*.9));if(p.i>.5&&p.i<.58)ln(c,[11.500,-14,15,-14],INK,1.6);else{ell(c,13,-14,1.7,2,'#fff',.8);ell(c,13.4,-14,1,1.4,INK)}ell(c,24,-7,1,1.2,INK);if(!p.nb){ln(c,[19,-18,17,-4],'#c0392f',2.2);ln(c,[17,-6,-2,-2],'#c0392f',1.8)}});
 if(!p.nb){pth(c,'M-15 -45 Q-2 -40 10 -45 L12 -27 Q-2 -22 -17 -27Z','#8f1f1a',LW);pth(c,'M-15.500 -31 Q-2 -26 11 -31','',2,'#e08a2c')}
 if(fn)fn(c);c.restore()}
function atli(c,p){horse(c,p,c=>{at(c,-3,-27,p.w!=null?.05:0,c=>human(c,LOOK.atb,{a:p.a,v:p.v,s:p.s,i:p.a==null&&p.s==null?(p.i!=null?p.i:0):null}),.86);limb(c,-1,-42,6,-30,6.4,'#30323f');at(c,8,-27,.1,c=>pth(c,BOOT,'#5a3a26',LW))})}
// kara pehlivan: iri yarı, çift elli balta
function pehlivan(c,p){const sd=p.s,z=sd!=null?Math.sin(sd*TAU):0,w=p.w,s=w!=null?Math.sin(w*TAU):0,bob=w!=null?-Math.abs(Math.cos(w*TAU))*4:Math.sin((p.i||0)*TAU*2),S='#dba173',S2='#b47846',S3='#efc096',K='#3b3e4c',K2='#272935',kn=p.k||0,co=w!=null?Math.cos(w*TAU):0,BT='M-10 6 Q-11 -8 -1 -8 Q8 -6 15 -1 Q17 4 13 6Z';
 if(kn>.4){at(c,-24,-7,1,c=>pth(c,BT,'#5a3a26',LW*1.1));limb(c,-9,-16,-16,-8,15,K2);limb(c,10,-14,16,-8,15,K);at(c,-2,-6,.7,c=>pth(c,BT,'#5a3a26',LW*1.1))}
 else for(const[x,k,f]of[[-11,-1,K2],[11,1,K]]){const dx=sd!=null?k*9:s*10*k,up=Math.max(0,co*k)*6;limb(c,x,-30,x+dx,-10-up,15,f,x+dx*.4+up,-20);at(c,x+dx,-5-up,-s*k*.18,c=>pth(c,BT,'#5a3a26',LW*1.1))}
 let an=.15,lx=0;if(p.a!=null){const a=p.a;an=kf(a,[0,.15,.45,-2,.6,1.65,1,.15]);lx=kf(a,[0,0,.45,-3,.6,7,1,0])}if(sd!=null){an=-1.15+z*.3;lx=z*2}const LX=sd!=null?-45:-31-s*3,LY=sd!=null?-74+z*8:-46;
 c.save();c.translate(lx,bob+kn*16);if(sd!=null){c.translate(0,-30);c.rotate(-.1+z*.07);c.translate(0,30)}if(p.a!=null){const r=kf(p.a,[0,0,.45,-.12,.6,.14,1,0]);c.translate(0,-30);c.rotate(r);c.translate(0,30)}else if(w!=null){c.translate(0,-30);c.rotate(s*.035);c.translate(0,30)}const hx=sd!=null?49:28+Math.sin(an)*12+(p.x?6:0),hy=sd!=null?-84+z*7:-52+(an<0?an*26:an*5)+(p.x?8:0),wa=sd!=null?.45+z*.2:an<0?an*.6+.2:an*.92+.2;if(!p.nw&&an<-.7)at(c,hx,hy,wa,c=>WP.balta(c),1.12);limb(c,-22,-74,LX,LY,12.5,S2,sd!=null?-36:-36,sd!=null?-80:-62);ell(c,LX,LY+2,7.4,7.4,S2,LW);box(c,LX-7,LY-10,13,7,2.4,K2,LW*.9);
 const D='M-22 -82 Q0 -92 23 -82 Q33 -62 26 -34 Q14 -24 0 -24 Q-16 -24 -26 -34 Q-33 -62 -22 -82Z';pth(c,D,S,LW*1.2);clip(c,D,()=>{c.fillStyle=S2;c.fillRect(-36,-94,20,74);ell(c,7,-52,15,16,S3);ln(c,[-4,-68,6,-66],S2,2.4);ln(c,[11,-66,20,-69],S2,2.4);pth(c,'M-34 -96 L-3 -94 Q-9 -60 -5 -20 L-36 -20Z',K);pth(c,'M-34 -96 L-17 -96 L-20 -20 L-36 -20Z',K2);pth(c,'M36 -96 L15 -94 Q22 -60 19 -20 L38 -20Z',K);ln(c,[-3.500,-92,-8,-62,-5,-24],'#565b70',2);ln(c,[15.500,-92,21,-62,19,-24],'#565b70',2)});pth(c,D,'',LW*1.2);
 pth(c,'M-28 -38 Q0 -28 28 -38 L28 -27 Q0 -16 -28 -27Z','#c0392f',LW);pth(c,'M-27 -33 Q0 -23 27 -33','',1.6,'#8f1f1a');pth(c,'M9 -26 L6 -10 L12 -13 L16 -8 L17 -27Z','#c0392f',LW*.9);
 at(c,4,-95,kn*.25,c=>{ell(c,-15,2,4,5,S2,LW);const H='M-15 2 Q-17 -17 0 -18 Q17 -17 17 1 Q18 16 2 17 Q-14 16 -15 2Z';pth(c,H,S,LW*1.2);clip(c,H,()=>{c.fillStyle=S2;c.fillRect(-20,-20,11,40)});pth(c,'M-16 -4 Q-18 -20 0 -21.500 Q18 -20 17.500 -5 Q0 -12 -16 -4Z',K,LW*1.1);pth(c,'M-15 -6 Q-26 -8 -29 4 L-20 2 L-24 12 Q-14 6 -13 -1Z',K2,LW);pth(c,'M-10 -12 Q1 -17 13 -11','',2,'#565b70');
  if(p.x)for(const x of[4,12.500]){ln(c,[x-2.6,-2.6,x+2.6,2.6],INK,2);ln(c,[x+2.6,-2.6,x-2.6,2.6],INK,2)}else if(p.i>.78&&p.i<.86)pth(c,'M1 0 Q4 2.500 7 0 M10 0 Q12.500 2.500 15 0','',2);else{ell(c,4,0,2.4,3.2,INK);ell(c,12.500,0,2.2,3.1,INK);ell(c,4.700,-1,.8,1,'#fff');ell(c,13,-1,.8,1,'#fff')}ln(c,[-2,-6,7,-3.500],INK,3);ln(c,[10,-3.500,16.500,-6],INK,3);ell(c,10,4.600,3.400,2.800,S3,LW*.8);pth(c,'M9 8 Q2 6 -3 12 Q-7 15 -9 11 Q-9 19 1 17.500 Q7 16 10 12 Q13 16 18 15 Q23 14 22 9 Q19 12 16 9.500 Q13 6 9 8Z','#1c140f',LW*.8)});
 if(!p.nw&&an>=-.7)at(c,hx,hy,wa,c=>WP.balta(c),1.12);if(p.a>.47&&p.a<.72&&!p.nw){const e1=wa-1.57;c.globalAlpha=p.a<.6?.8:.8*(1-(p.a-.6)/.12);c.beginPath();c.arc(22,-64,66,Math.max(-3.4,e1-2),e1);c.arc(18,-62,46,e1,Math.max(-3.4,e1-2)+.35,true);c.closePath();c.fillStyle='#fffdf2';c.fill();c.globalAlpha=1}limb(c,22,-73,hx,hy,12.5,S,sd!=null?42:an<-.7?38:35,sd!=null?-62:an<-.7?-88:-68);box(c,hx-9,hy-13,13,7,2.4,K2,LW*.9);ell(c,hx,hy,7.4,7.4,S,LW*1.1);c.restore()}
function tepegoz(c,p){
 const sd=p.s,z=sd!=null?Math.sin(sd*TAU):0,w=p.w,s=w!=null?Math.sin(w*TAU):0,bob=w!=null?-Math.abs(Math.cos(w*TAU))*5:Math.sin((p.i||0)*TAU*2)*1.4,S='#d98e63',S2='#b0653f',S3='#efb288',HR=p.iz?'#c4481e':'#3a2114',kn=p.k||0,ro=sd!=null?.6+z*.12:p.ro||0,co=w!=null?Math.cos(w*TAU):0;
 const ft=(f,c)=>{pth(c,'M-13 8 Q-15 -12 0 -12 Q16 -9 20 2 Q20 8 15 8Z',f,LW*1.3);for(const i of[8,13,18])ell(c,i-1,4,2.6,2.4,'#f6e3c4',1.2)};
 if(kn>.4){at(c,-34,-9,.9,c=>ft(S2,c));limb(c,-13,-20,-22,-11,19,S2);at(c,-2,-8,.7,c=>ft(S,c));limb(c,14,-18,22,-11,19,S)}
 else for(const[x,k,f]of[[-15,-1,S2],[15,1,S]]){const dx=sd!=null?k*11:s*12*k,up=Math.max(0,co*k)*8;limb(c,x,-36,x+dx,-12-up,19,f,x+dx*.4+up,-24);at(c,x+dx,-6-up,-s*k*.16,c=>ft(f,c))}
 let an=-.1,lx=0,ly=0;if(p.a!=null){const a=p.a;an=kf(a,[0,-.1,.5,-2.3,.64,1.8,.75,1.7,1,-.1]);lx=kf(a,[0,0,.5,-5,.64,9,1,0]);ly=kf(a,[0,0,.5,-6,.64,3,1,0])}
 if(ro)an=lerp(an,-2.1,ro);
 c.save();c.translate(lx,bob+ly+kn*20);const tr=p.a!=null?kf(p.a,[0,0,.5,-.13,.64,.15,1,0]):w!=null?s*.035:sd!=null?-.08+z*.07:-ro*.08;c.translate(0,-36);c.rotate(tr);c.translate(0,36);
 const hx=lerp(46+Math.sin(an)*14,58,ro),hy=lerp(-66-Math.max(0,-an)*36+(an>0?an*8:0)+(p.x?14:0),-146,ro),wa=ro?lerp(an+.25,.35+Math.sin((p.sw||0)*9)*.1,ro):an<0?an*.6+.25:an+.25;if(!p.nw&&an<-.7)at(c,hx,hy,wa,c=>WP.kutuk(c),1.25);
 if(ro>.3){limb(c,-34,-98,-62,-122,18,S2,-58,-98);box(c,-71,-121,21,11,3.4,'#272935',LW*1.1);ell(c,-63,-130,11,11,S2,LW*1.2)}else{limb(c,-34,-98,-46-s*5,-56,18,S2,-54,-80);box(c,-57-s*5,-73,21,11,3.4,'#272935',LW*1.1);ell(c,-46-s*5,-52,11,11,S2,LW*1.2)}
 const D='M-32 -108 Q0 -124 32 -108 Q46 -84 38 -44 Q24 -26 0 -26 Q-26 -26 -38 -44 Q-46 -84 -32 -108Z';
 pth(c,D,S,LW*1.4);clip(c,D,()=>{c.fillStyle=S2;c.fillRect(-50,-126,24,110);ell(c,8,-62,24,27,S3);ln(c,[-16,-90,4,-86],S2,3);ln(c,[14,-86,30,-90],S2,3);ell(c,8,-46,2.6,3,S2);pth(c,'M-50 -128 L-8 -126 Q-19 -86 -13 -30 L-52 -30Z','#3b3e4c');pth(c,'M-50 -128 L-28 -128 L-31 -30 L-52 -30Z','#272935');pth(c,'M52 -128 L24 -126 Q35 -86 31 -30 L54 -30Z','#3b3e4c');ln(c,[-8.5,-124,-17,-88,-13,-34],'#565b70',2.6);ln(c,[24.5,-124,33,-88,31,-34],'#565b70',2.6)});pth(c,D,'',LW*1.4);
 const L='M-39 -48 Q0 -34 39 -48 L41 -34 L33 -20 L27 -30 L19 -12 L11 -26 L2 -8 L-6 -25 L-15 -11 L-22 -27 L-31 -16 L-41 -34Z';pth(c,L,'#3b3e4c',LW*1.2);clip(c,L,()=>{for(const q of[[-28,-34],[-8,-30],[14,-32],[30,-36],[2,-20]])ln(c,[q[0]-3,q[1]-5,q[0]-1,q[1]+7],'#565b70',2.2)});
 pth(c,'M-40 -52 Q0 -38 40 -52 L40 -43 Q0 -29 -40 -43Z','#c0392f',LW);ell(c,6,-41,7.5,7.5,GOLD,LW);ell(c,6,-41,3.600,3.600,GOLD2,1.4);
 at(c,6,-124,(w!=null?-s*.03:0)-ro*.2+kn*.16+(p.x?Math.sin((p.sw||0)*9)*.1:0),c=>{pth(c,'M-22 -4 Q-32 -8 -31 4 Q-28 12 -20 8Z',S2,LW*1.2);
  const H='M-23 6 Q-28 -24 0 -28 Q28 -26 27 4 Q30 24 4 27 Q-20 26 -23 6Z';pth(c,H,S,LW*1.4);clip(c,H,()=>{c.fillStyle=S2;c.fillRect(-32,-32,16,64);ell(c,10,18,14,8,S3)});pth(c,H,'',LW*1.4);
  pth(c,p.iz?'M-14 -23 Q-24 -36 -15 -44 Q-13 -36 -7 -33 Q-10 -46 1 -50 Q0 -40 6 -36 Q10 -47 20 -44 Q14 -35 17 -23 Q2 -30 -14 -23Z':'M-6 -27 Q-10 -42 -1 -46 Q-2 -38 3 -34 Q6 -44 14 -43 Q9 -36 12 -26Z',HR,LW);if(p.iz){pth(c,'M-24 2 Q-16 14 -9 13 Q8 6 25 11 Q29 9 29 4 Q34 24 24 34 L18 30 L13 42 L5 34 L-3 43 L-8 32 L-16 35 Q-26 22 -24 2Z',HR,LW);pth(c,'M-20 14 Q-18 26 -12 29 M2 28 L3 35 M14 28 L14 34','',2,'#8e2f12')}
  if(p.x){ell(c,8,-7,12.5,11.5,'#fff7e0',LW*1.2);pth(c,'M8 -7 m-7 0 a7 6.500 0 1 1 7 6.500 a4.500 4.200 0 1 1 -4 -6','',2.2,'#c98a1b')}else if(p.i>.8&&p.i<.88){ell(c,8,-7,12.5,11.5,S2,LW*1.2);pth(c,'M-3 -5 Q8 2 19 -6','',2.4)}else{ell(c,8,-7,12.5,11.5,'#fff7e0',LW*1.2);const ex=w!=null?s*1.2:Math.sin((p.i||0)*TAU)*2;ell(c,11+ex,-6,6.6,7.2,'#e0a11a',LW*.8);ell(c,12+ex,-5.6,3,4.2,INK);ell(c,9.6+ex,-9,2,2.2,'#fff')}
  pth(c,'M-8 -16 Q8 -26 25 -13 L24 -8 Q9 -19 -6 -10Z',HR,LW*.8);ell(c,15,6,5,4,S3,LW*.9);
  if(ro>.25){const m=ro;pth(c,`M-7 11 Q9 ${15-m*3} 25 10 Q28 ${22+m*14} 10 ${24+m*16} Q-8 ${23+m*14} -7 11Z`,'#5c1420',LW);ell(c,9,24+m*9,8,5*m,'#d8606a');pth(c,'M-4 13 Q9 19 22 12 L20 17 Q9 22 -2 17.500Z','#fffbe9',LW*.6);return}
  pth(c,'M-7 12 Q8 20 25 11 Q23 23 10 23.5 Q-4 23 -7 12Z','#5c1420',LW);pth(c,'M-4 14 Q8 20 22 13 L20.500 16.500 Q9 22 -2 17.500Z','#fffbe9',LW*.6);for(const x of[2,7.500,13])ln(c,[x,16.600,x+.3,19.600],'#c9b99a',1.2)});
 if(!p.nw&&an>=-.7)at(c,hx,hy,wa,c=>WP.kutuk(c),1.25);if(p.a>.52&&p.a<.74&&!p.nw){const e1=wa-1.57;c.globalAlpha=p.a<.65?.75:.75*(1-(p.a-.65)/.09);c.beginPath();c.arc(36,-90,96,Math.max(-3.5,e1-2),e1);c.arc(30,-86,66,e1,Math.max(-3.5,e1-2)+.35,true);c.closePath();c.fillStyle='#fffdf2';c.fill();c.globalAlpha=1}limb(c,34,-98,hx,hy,18,S,an<-.7?60:52,an<-.7?-116:-88);box(c,hx-12,hy-21,21,11,3.4,'#272935',LW*1.1);ell(c,hx,hy,11,11,S,LW*1.2);c.restore()}
// ---- devrilme sahneleri (q: 0..1) ----
const toss=(c,q,x0,y0,vx,h,rot,fn,s)=>{const t=clamp(q,0,1);at(c,x0+vx*t,lerp(y0,-4,t*t)-Math.sin(t*Math.PI)*h,rot*t,fn,s)};
const dizzy=(c,x,y,q,r)=>{for(let i=0;i<3;i++){const a=q*16+i*TAU/3;starS(c,x+Math.cos(a)*(r||13),y+Math.sin(a)*(r||13)*.34,4.2,GOLD)}};
const lay=(c,r,h,dx,fn)=>{c.save();c.translate(dx,-h-10*Math.min(1,Math.abs(r)/1.5));c.rotate(r);fn(c);c.restore()};
const FALL={
 man(c,q,o,wp,hat){const r=kf(q,[0,0,.1,.16,.4,-1.56,.48,-1.36,.56,-1.56,1,-1.56]),h=Math.sin(clamp(q/.4,0,1)*Math.PI)*13;if(wp)toss(c,q/.62,14,-34,34,32,8.4,c=>WP[wp](c),o.ws);if(hat)toss(c,q/.7,-6,-52,-44,16,-6.6,c=>HAT[hat](c,o,0));lay(c,r,h,-4*q,c=>human(c,o,{x:1,nw:1,nh:hat?1:0,w:q<.44?q*3.2%1:null}));if(q>.5)dizzy(c,-52,-26,q)},
 esk:(c,q)=>FALL.man(c,q,LOOK.esk,'pala'),yen1:(c,q)=>FALL.man(c,q,LOOK.yen,'yatagan','bork'),yen2:(c,q)=>FALL.man(c,q,LOOK.yen2,'yatagan','bork'),yen3:(c,q)=>FALL.man(c,q,LOOK.yen3,'kilic','bork'),
 lag:(c,q)=>FALL.man(c,q,Object.assign({},LOOK.lag,{back:0}),'kazma','madenci'),kos(c,q){if(q<.22)lay(c,-.16*Math.sin(q/.22*Math.PI),0,0,c=>human(c,LOOK.kos,{x:1,nw:0,w:q}));else human(c,LOOK.kos,{k:1,e:1})},
 kok:(c,q)=>FALL.man(c,q,LOOK.kok,'yay','kapuson'),cam:(c,q)=>FALL.man(c,q,LOOK.cam,'hancer','canbaz'),brt:(c,q)=>FALL.man(c,q,Object.assign({},LOOK.brt,{back:0}),'mesale'),
 dav(c,q){FALL.man(c,q,Object.assign({},LOOK.dav,{front:0}),'tokmak','kudum');toss(c,q/.8,14,-20,54,18,11,c=>kdavul(c,0,0,1))},
 zir(c,q){const r=kf(q,[0,0,.14,-.16,.46,1.55,.54,1.36,.62,1.55,1,1.55]);lay(c,r,0,-2*q,c=>human(c,LOOK.zir,{x:1,nw:1,nh:1,w:q<.3?q*2%1:null}));toss(c,q/.75,2,-50,-26,46,-9,c=>HAT.karamig(c,LOOK.zir,0));toss(c,q/.6,16,-32,42,14,5,c=>WP.gurz(c));if(q>.55)dizzy(c,50,-26,q)},
 ota(c,q){const sp=q<.36?Math.cos(q/.36*TAU):1,r=kf(q,[0,0,.34,.1,.62,-1.55,1,-1.55]);at(c,16,-24*(1-ease(clamp(q/.6,0,1))),kf(q,[0,.1,.6,1.52,1,1.52]),c=>WP.otaasa(c));lay(c,r,0,-5*q,c=>{c.scale(Math.abs(sp)<.34?.34:sp,1);human(c,LOOK.ota,{x:1,nw:1})});for(let i=0;i<7;i++){const a=i*TAU/7+q*2,d=q*46;c.globalAlpha=Math.max(0,1-q*1.3);ell(c,16+Math.cos(a)*d,-60+Math.sin(a)*d*.7,3.4*(1-q),3.4*(1-q),'#8df0a2',1,0,'#2f8f4c')}c.globalAlpha=1;if(q>.62)dizzy(c,-50,-26,q)},
 aga(c,q){if(q<.22)lay(c,-.16*Math.sin(q/.22*Math.PI),0,0,c=>human(c,LOOK.aga,{x:1,nw:0,w:q}));else human(c,LOOK.aga,{k:1,e:1})},
 rid(c,q){const t=clamp(q/.4,0,1),r=kf(q,[0,0,.4,-4.68,.48,-4.5,.56,-4.68,1,-4.68]);at(c,lerp(-3,-52,t),lerp(-32,-10,t*t)-Math.sin(t*Math.PI)*24,r+(q>=.4?0:0),c=>{c.translate(0,q<.4?20*t:0);human(c,Object.assign({},LOOK.atb,{ride:0,pants:'#30323f',pants2:'#22242e',boot:'#5a3a26'}),{x:1,nw:1})},.9);toss(c,q/.6,12,-60,22,26,8,c=>WP.pala(c))},
 peh(c,q){const k=kf(q,[0,0,.12,0,.32,1,1,1]),r=kf(q,[0,0,.5,0,.74,1.5,.8,1.38,.86,1.5,1,1.5]);toss(c,q/.42,30,-54,46,20,1.6,c=>WP.balta(c),1.12);if(q<.5)at(c,Math.sin(q*22)*3*(1-q),0,Math.sin(q*16)*.05,c=>pehlivan(c,{x:1,nw:1,k}));else{c.save();c.translate(12*(q-.5),-20*Math.min(1,r/1.5));c.rotate(r);c.translate(0,14*Math.min(1,r/1.5));pehlivan(c,{x:1,nw:1,k:1-Math.min(1,r)});c.restore();if(q>.76)dizzy(c,96,-46,q,18)}},
 tep(c,q,iz){const k=kf(q,[0,0,.14,0,.3,1,1,1]),r=kf(q,[0,0,.56,0,.72,1.48,.76,1.36,.8,1.48,1,1.48]);toss(c,q/.34,60,-70,56,34,1.9,c=>WP.kutuk(c),1.25);if(q<.56)at(c,Math.sin(q*26)*5*(1-q),0,Math.sin(q*18)*.06,c=>tepegoz(c,{x:1,nw:1,k,sw:q*4,iz}));else{c.save();c.translate(20*(q-.56),-34*Math.min(1,r/1.48));c.rotate(r);tepegoz(c,{x:1,nw:1,k:1-Math.min(1,r),iz});c.restore()}if(q<.6)dizzy(c,8,-176+k*20,q*.7,26)}
};
// okçu: kol ve yay hedefe döner
// p.s: 0 bırakma .. 1 tam gerili; p.s yoksa dinlenir (p.i)
function archer(c,o,p){const L=LOOK.oku,r=p.r||0,s=p.s,id=s==null,br=id?Math.sin((p.i||0)*TAU*2)*.7:0,pull=id?.1:s<.46?0:kf(s,[.46,0,.85,1,1,1]),vib=!id&&s<.12?Math.sin(s*160)*3*(1-s/.12):0,rch=!id&&s>.1&&s<.5?Math.sin((s-.1)/.4*Math.PI):0,ok=id||s>.4,lean=id?0:-pull*.05+(s<.12?.05:0);
 c.save();c.translate(0,-10+br*.5);c.rotate(lean);c.translate(0,10);
 pth(c,'M-8 -38 Q0 -42 8 -38 L12 -10 Q0 -5 -12 -10Z',L.robe,LW);clip(c,'M-8 -38 Q0 -42 8 -38 L12 -10 Q0 -5 -12 -10Z',()=>{c.fillStyle=L.robe2;c.fillRect(-14,-44,9,40);ln(c,[2,-40,3,-6],o||'#f4ead2',2)});pth(c,'M-11 -24 Q0 -20 11 -24 L11.6 -19 Q0 -15 -11.6 -19Z',L.belt,LW*.8);
 at(c,-9,-33,.3,c=>{box(c,-3,-9,6,18,2,'#7a4a2a',LW*.8);for(const i of[-2,0,2])ln(c,[i,-9,i,-15],'#f4ead2',1.6)});
 at(c,1,-47,r*.35,c=>{face(c,L,p.c!=null?0:id&&p.i>.78&&p.i<.88?1:pull>.7?0:0,p.c!=null);HAT.keman(c)});
 if(p.c!=null){const j=Math.abs(Math.sin(p.c*TAU))*3;limb(c,-6,-31,-14,-46-j,5,L.robe2);ell(c,-14,-48-j,3,3,SK,LW*.8);at(c,14,-47-j,-.2,c=>pth(c,'M2 -19 Q14 -9 14 0 Q14 9 2 19 Q9 9 8.6 0 Q9 -9 2 -19Z','#a5652f',LW*.8));limb(c,6,-31,14,-46-j,5.4,L.robe);ell(c,14,-48-j,3.2,3.2,SK,LW*.8);c.restore();return}
 at(c,4,-31+br,r,c=>{const px=14-pull*13;pth(c,`M${14-pull*2} ${-19+pull*1.5} Q28 -9 28 0 Q28 9 ${14-pull*2} ${19-pull*1.5} Q22 9 21.6 0 Q22 -9 ${14-pull*2} ${-19+pull*1.5}Z`,'#a5652f',LW*.8);ln(c,[14-pull*2,-18+pull*1.5,px+vib*.4,vib*.3,14-pull*2,18-pull*1.5],'#fffaf0',1.3);if(ok)ln(c,[px,0,31-pull*8,0],'#5b3a22',2),pth(c,`M${30-pull*8} -3 L${37-pull*8} 0 L${30-pull*8} 3Z`,'#dfe6ea',1.2);
  const qx=lerp(px,-13,rch),qy=lerp(0,-8,rch);limb(c,-6,2,qx,qy,5,L.robe2,rch?-10:null,-4);limb(c,0,-1,22,0,5.4,L.robe);ell(c,22,0,3.2,3.2,SK,LW*.8);ell(c,qx,qy,3,3,SK,LW*.8)});c.restore()}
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
 gun(c,l,p){const a=p.a,rc=a!=null?kf(a,[0,-15,.12,-17,.62,0,1,0]):0,hp=a!=null&&a<.3?-Math.sin(a/.3*Math.PI)*5:0,kick=a!=null?kf(a,[0,-.22,.16,-.26,.55,0,1,0]):0,s=[.88,1,1.14][l-1];at(c,rc*.55,hp,kick*.3,c=>{pth(c,'M-22 2 L-16 -9 L14 -9 L18 2Z',WD,LW);at(c,rc*.6,-10,(p.r||-.3)+kick,c=>{const D='M-22 -8 Q-28 0 -22 8 L6 8 L6 9 L28 11 L28 -11 L6 -9 L6 -8Z';pth(c,D,l>2?'#d9a441':'#b98a3e',LW*1.2);clip(c,D,()=>{c.fillStyle=l>2?'#a8741f':'#8a6224';c.fillRect(-30,2,64,12);c.fillStyle='rgba(255,245,200,.55)';c.fillRect(-30,-6,64,3)});box(c,-10,-9.5,5,19,2,GOLD,LW*.8);box(c,5,-10.5,5,21,2,GOLD,LW*.8);box(c,25,-13,6.5,26,3,l>2?GOLD:'#c99a48',LW);ell(c,31,0,2.6,8,INK);ell(c,-26,0,4,4,GOLD2,LW*.9);if(l>2){pth(c,'M12 -9 Q16 -18 22 -11','',2.6,GOLD)}});for(const x of[-13,11]){ell(c,x,1,8.5,8.5,WD2,LW);ell(c,x,1,5,5,WD);ell(c,x,1,2,2,INK);for(let i=0;i<4;i++)at(c,x,1,i*.785+rc*.12,c=>ln(c,[-7,0,7,0],WD2,1.5))}},s)},
 mehB(c,l){ell(c,0,1,42,20,ST3,LW*1.2);const D='M-38 2 L-36 -14 L36 -14 L38 2 Q0 20 -38 2Z';pth(c,D,ST,LW*1.2);clip(c,D,()=>{c.fillStyle=ST2;c.fillRect(12,-20,40,50);for(let x=-34;x<36;x+=14)pth(c,`M${x} 9 L${x} -3 Q${x+5} -10 ${x+10} -3 L${x+10} 9Z`,TQ,1.4)});pth(c,D,'',LW*1.2);ell(c,0,-14,36,14,'#c0392f',LW*1.1);ell(c,0,-14,29,10,'',2,0,GOLD);
  if(l>2){tuft(c,-37,-8,70);tuft(c,37,-8,70)}for(const x of[-20,20]){ln(c,[x,-22,x,-74],INK,7);ln(c,[x,-22,x,-74],'#d5c39a',3.6)}},
 mehF(c,l){for(const x of[-33,33]){ln(c,[x,-12,x,-74],INK,8.4);ln(c,[x,-12,x,-74],'#fffaf0',4.6);box(c,x-5,-16,10,5,1.5,GOLD,LW*.8)}
  pth(c,'M-40 -72 L-28 -72 Q-14 -60 0 -72 Q14 -60 28 -72 L40 -72 L40 -80 L-40 -80Z',l>1?TQ:'#f0dcb0',LW);
  const R='M-45 -78 Q0 -68 45 -78 L38 -88 L-38 -88Z';pth(c,R,l>2?GOLD:WD,LW*1.1);
  const D='M-37 -86 Q-37 -122 0 -127 Q37 -122 37 -86 Q0 -78 -37 -86Z';pth(c,D,l>2?TQ:l>1?'#1c4a94':PB,LW*1.2);clip(c,D,()=>{pth(c,'M8 -130 L42 -130 L42 -76 L20 -76 Q24 -104 8 -127Z',l>2?TQ2:l>1?'#143569':PB2);for(const k of[-22,-8,8,22])pth(c,`M${k*1.5} -80 Q${k*1.4} -112 0 -127`,'',1.5,'rgba(255,255,255,.35)');ell(c,-15,-108,4,9,'rgba(255,255,255,.35)',0,.5)});alem(c,0,-125,1.35)}
};
// inşaat iskelesi (h: kule boyu)
function scaf(c,h){const X=[-40,40],pl=(a,w)=>{ln(c,a,INK,w+LW*1.5);ln(c,a,'#c08a4e',w)};pl([-26,-6,-26,-h-6],3);pl([26,-6,26,-h-6],3);for(let y=-22;y>-h;y-=30)pl([-30,y,30,y-1],2.6);for(const x of X)pl([x,8,x,-h-12],4);for(let y=-14,i=0;y>-h+6;y-=30,i++)pl(i%2?[-40,y,40,y-28]:[40,y,-40,y-28],2.4);for(let y=-20;y>-h;y-=30){box(c,-46,y-3,92,6,1.5,'#d9a765',LW);for(let x=-34;x<44;x+=16)ln(c,[x,y-2,x,y+2],'#a06c34',1.2)}for(const x of X)for(let y=-20;y>-h;y-=30){ln(c,[x-3.5,y-3,x+3.5,y+3],'#f4ead2',2);ln(c,[x+3.5,y-3,x-3.5,y+3],'#f4ead2',2)}}
function davul(c,x,y,r,p){const k=p!=null&&p<.3?1+.12*(1-p/.3):1;ell(c,x+3,y,r*k,r*1.05*k,'#8f161d',LW);ell(c,x,y,r*k,r*1.05*k,'#fff4dc',LW);ell(c,x,y,r*.55*k,r*.6*k,'',1.4,0,'#d8b98a')}
function kos(c,x,y){pth(c,`M${x-9} ${y-8} Q${x-9} ${y+5} ${x} ${y+6} Q${x+9} ${y+5} ${x+9} ${y-8}Z`,'#c98a1b',LW);ell(c,x,y-8,9,3.8,'#fff4dc',LW)}
// tam kule (menü simgeleri ve ön izleme için)
function towerFull(c,k,l){if(k==='arch'){TW.archB(c,l);at(c,l>1?-9:0,-[56,64,72][l-1]-2,0,c=>archer(c,0,{r:0,s:.8}),.8);if(l>1)at(c,10,-[56,64,72][l-1]-1,0,c=>archer(c,0,{r:0,s:.8}),.8);TW.archF(c,l)}
 else if(k==='barr')TW.barr(c,l);else if(k==='can'){TW.can(c,l);at(c,0,-[26,31,36][l-1]-2,0,c=>TW.gun(c,l,{r:-.3}))}
 else{TW.mehB(c,l);at(c,-3,-16,0,c=>human(c,LOOK.meh,{i:0}),.82);davul(c,10,-32,9);if(l>1){kos(c,-20,-12);kos(c,22,-10)}TW.mehF(c,l)}}
// deve: v 0/1 yüklü, 2 çökmüş (geviş getirir). p: w yürüyüş, i bekleme
function deve(c,p,v){const w=p.w,s=w!=null?Math.sin(w*TAU):0,q=w!=null?Math.cos(w*TAU):0,br=p.i!=null?Math.sin(p.i*TAU*2):0,F='#e0b06d',F2='#b8803e',HI='#f3d29a',sit=v===2,[K1,K2,K3]=[['#c0322c','#f3c23c','#1c4a94'],['#1d8f8f','#fff1dc','#c0322c'],['#8a2f5c','#f3c23c','#fff1dc']][v];
 const L=(x,k,l,f)=>{const fx=x+k*14,up=Math.max(0,l)*6;limb(c,x,-42,fx,-4-up,5.6,f,x+k*3+up*.8,-22-up*.5);ell(c,x+k*4+up*.5,-22-up*.4,4,4,f,LW*.7);ell(c,fx+2.4,-2-up,6,3,F2,LW*.85)};
 c.save();if(sit){ell(c,-20,-5,17,6.5,F2,LW);ell(c,22,-5,16,6,F2,LW);c.translate(0,29)}else{L(-25,-s,-q,F2);L(22,-s,-q,F2);c.translate(0,-Math.abs(s)*1.6+br*.4)}
 pth(c,`M-33 -56 Q-43 -52 ${-43+s*2} -36 Q-39 -32 -37 -38 Q-38 -46 -31 -49Z`,F2,LW*.9);
 const D='M-35 -46 Q-39 -60 -27 -64 Q-16 -66 -10 -80 Q0 -97 11 -81 Q17 -68 28 -65 Q39 -59 36 -46 Q25 -32 0 -33 Q-26 -31 -35 -46Z';pth(c,D,F,LW*1.1);clip(c,D,()=>{pth(c,'M-40 -46 Q-20 -40 0 -41 Q24 -40 40 -50 L40 -26 L-40 -26Z',F2);ell(c,-3,-84,5,7,HI);ell(c,-25,-59,7,3,HI)});pth(c,D,'',LW*1.1);
 // yük: kilim ve heybeler
 const Y='M-22 -69 Q0 -59 22 -69 L25 -40 Q0 -31 -24 -40Z';pth(c,Y,K1,LW);clip(c,Y,()=>{for(const y of[-61,-46])pth(c,`M-28 ${y-3} Q0 ${y+7} 28 ${y-3}`,'',2.6,K2);for(let x=-18;x<=18;x+=9)pth(c,`M${x-3.5} ${-51+Math.cos(x/18)*3} l3.500 -4.500 l3.500 4.500 l-3.500 4.500Z`,K3,1)});pth(c,Y,'',LW);for(let x=-20;x<=22;x+=6)ln(c,[x,-37+Math.cos(x/16)*3,x,-32+Math.cos(x/16)*3],K2,2);
 for(const x of[-17,16]){box(c,x-10,-70,20,13,5,'#c9924e',LW);ln(c,[x-3,-70,x-3,-57],'#8a5a2a',1.6);ln(c,[x+4,-70,x+4,-57],'#8a5a2a',1.6)}
 if(!sit){L(-20,s,q,F);L(27,s,q,F)}
 at(c,30,-52,s*.05+br*.02,c=>{const N='M-9 8 Q6 17 20 5 Q30 -6 27 -33 L18 -35 Q18 -15 8 -9 Q-1 -7 -9 -11Z';pth(c,N,F,LW*1.05);clip(c,N,()=>pth(c,'M-9 12 Q12 12 20 -6 L30 4 L10 20Z',F2));pth(c,'M-1 13 Q8 17 13 11 L9 20 L4 15 L0 20Z','#c98f4a',LW*.7);
  at(c,23,-37,-s*.05,c=>{const ch=p.i!=null?Math.sin(p.i*TAU*4)*1.5:0;pth(c,'M-8 -4 Q-12 -13 -5 -13 Q-2 -10 -3 -5Z',F2,LW*.8);pth(c,`M2 5 Q10 ${9+Math.abs(ch)} ${17+ch*.5} 5 L14 2 L2 2Z`,F2,LW*.8);pth(c,'M-9 5 Q-11 -7 0 -8 Q11 -10 20 -3 Q23 1 18 4 Q8 5 2 5 Q-4 8 -9 5Z',F,LW);ell(c,17,-2.5,1.2,.9,INK);const bl=p.i>.78&&p.i<.86;if(bl)ln(c,[3,-4,7,-4],INK,1.5);else{ell(c,5,-4,2,2.2,'#fff',.8);ell(c,5.5,-3.8,1.2,1.6,INK);pth(c,'M2.500 -5 Q5 -7.500 8 -5','',2)}ln(c,[12,-6,10,4],'#c0322c',1.9);ln(c,[10,2,-6,-1],'#c0322c',1.7);pth(c,'M9 4 L7 12 L10 10 L12 13 L12 4Z',GOLD,1)})});c.restore()}
