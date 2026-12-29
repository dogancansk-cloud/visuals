import META from './meta.json';
import {Cizici} from './gl.js';
const kis=(v,a,b)=>v<a?a:v>b?b:v,ara=(a,b,t)=>a+(b-a)*t,yum=t=>{t=kis(t,0,1);return t*t*(3-2*t);};
const rnd=(a,b)=>a+Math.random()*(b-a),PI=Math.PI,PI2=PI*2,sec=L=>L[Math.floor(Math.random()*L.length)];
export const SUSLER=META._sira;
export const ISIKLAR={
  renkli:[[1,.10,.16],[1,.68,.06],[.10,.88,.34],[.12,.48,1],[1,.24,.74]],
  sicak:[[1,.72,.16],[1,.58,.10],[1,.82,.34]],
  buz:[[.36,.74,1],[.86,.96,1],[.16,.52,1]],
  seker:[[1,.10,.18],[1,1,1]]
};
export const GOKY=26; // gokyuzu ekranlarinin merkezi
const TEMA={giris:[[.10,.05,.46],[.05,.10,.42],1],muhur:[[1,.36,.42],[.66,.06,.40],0],sec:[[.02,.40,.42],[.05,.10,.40],.9],kutu:[[.36,.12,.62],[.10,.06,.36],.7]};
const FX={};
function fxDoku(){
  const c=document.createElement('canvas');c.width=512;c.height=256;const g=c.getContext('2d');
  const yer=(ad,x,y,w,h,ciz)=>{g.save();g.translate(x+w/2,y+h/2);ciz(g,w/2-3);g.restore();FX[ad]={t:'fx',u:[(x+1)/512,(y+1)/256,(x+w-1)/512,(y+h-1)/256],b:[-.5,-.5,1,1]};};
  const rad=(g,r,d)=>{const q=g.createRadialGradient(0,0,0,0,0,r);for(const [k,a] of d)q.addColorStop(k,`rgba(255,255,255,${a})`);g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,PI2);g.fill();};
  yer('nokta',0,0,128,128,(g,r)=>rad(g,r,[[0,1],[.25,.62],[.55,.20],[1,0]]));
  yer('kar',128,0,64,64,(g,r)=>rad(g,r,[[0,1],[.55,.95],[.8,.5],[1,0]]));
  yer('sis',192,0,128,128,(g,r)=>{for(let i=0;i<9;i++){g.save();g.translate(Math.cos(i*2.4)*r*.34,Math.sin(i*2.4)*r*.30);rad(g,r*.62,[[0,.26],[.6,.14],[1,0]]);g.restore();}});
  yer('ampul',128,64,64,64,(g,r)=>{rad(g,r*.80,[[0,1],[.82,1],[1,0]]);});
  yer('pir',320,0,128,128,(g,r)=>{g.fillStyle='#fff';g.beginPath();for(let i=0;i<8;i++){const a=i*PI/4,q=i%2?r*.10:r;g.lineTo(Math.cos(a)*q,Math.sin(a)*q);}g.fill();rad(g,r*.42,[[0,1],[.3,.5],[1,0]]);});
  yer('kalp',448,0,64,64,(g,r)=>{g.fillStyle='#fff';g.beginPath();for(let i=0;i<=40;i++){const t=i/40*PI2;g.lineTo(16*Math.sin(t)**3*r/18,-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*r/18);}g.fill();});
  yer('isin',0,128,128,128,(g,r)=>{for(let i=0;i<6;i++){g.rotate(PI/6);const q=g.createLinearGradient(-r,0,r,0);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.5,'rgba(255,255,255,.55)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.moveTo(-r,0);g.lineTo(0,-r*.045);g.lineTo(r,0);g.lineTo(0,r*.045);g.fill();}});
  yer('duz',448,64,16,16,(g)=>{g.fillStyle='#fff';g.fillRect(-9,-9,18,18);});
  yer('tel',464,64,32,32,(g)=>{const q=g.createLinearGradient(0,-16,0,16);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.35,'rgba(255,255,255,1)');q.addColorStop(.65,'rgba(255,255,255,1)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(-17,-16,34,32);});
  yer('golge',128,128,128,64,(g,r)=>{g.scale(1,.5);const q=g.createRadialGradient(0,0,0,0,0,r);q.addColorStop(0,'rgba(12,8,70,1)');q.addColorStop(.5,'rgba(12,8,70,.55)');q.addColorStop(1,'rgba(12,8,70,0)');g.fillStyle=q;g.beginPath();g.arc(0,0,r,0,PI2);g.fill();});
  // ray: iki cizgi + travers
  yer('ray',256,128,64,64,(g)=>{g.fillStyle='#8a4a26';g.fillRect(-8,-29,16,58);g.fillStyle='#a8622f';g.fillRect(-8,-29,16,5);g.fillStyle='#cfd8ff';g.fillRect(-33,-19,66,6);g.fillRect(-33,13,66,6);g.fillStyle='#7f8fd0';g.fillRect(-33,-14,66,2);g.fillRect(-33,18,66,2);});
  FX.golge.b=[-.5,-.25,1,.5];return c;
}
const KAT=[0,1,2,3,4].map(i=>{const b=META['tier'+i].b;return {b,R:Math.max(-b[0],b[0]+b[2]),yt:b[1]+b[3],H:b[3],s:0,sv:0,b_:0,bv:0,r:0,rv:0};});
const ARALIK=[0,1,2,3].map(i=>KAT[i+1].b[1]-KAT[i].b[1]),KOKMAX=ARALIK.reduce((a,b)=>a+b,0);
const M=META._maske,ZR=META._zemin||[.6,.6,1];
export function agacta(x,y){const i=Math.floor((x-M.b[0])/M.b[2]*M.w),j=Math.floor((M.b[1]+M.b[3]-y)/M.b[3]*M.h);if(i<0||j<0||i>=M.w||j>=M.h)return -1;const c=M.s[j*M.w+i];return c==='.'?-1:+c;}
export function icineCek(x,y,pay=.16){y=kis(y,.55,6.35);const ok=(x,y)=>agacta(x,y)>=0&&agacta(x-pay,y)>=0&&agacta(x+pay,y)>=0;if(ok(x,y))return [x,y];let a=0,b=1;for(let i=0;i<14;i++){const m=(a+b)/2;if(ok(x*m,y))a=m;else b=m;}return [x*a,y];}
const TELLER=META._tel.map((P,k)=>{let L=0;const S=[0];for(let i=1;i<P.length;i++){L+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);S.push(L);}const n=[13,11,9,7,4][k],A=[];for(let i=0;i<n;i++){const h=L*(i+.5)/n;let j=1;while(S[j]<h)j++;const q=(h-S[j-1])/(S[j]-S[j-1]);A.push([ara(P[j-1][0],P[j][0],q),ara(P[j-1][1],P[j][1],q)]);}return {P,A};});
const AMPUL=TELLER.reduce((a,t)=>a+t.A.length,0);
const HEDIYE=[['hediye2',-2.30,-.52,.58],['hediye1',-1.62,-.74,.66],['hediye3',2.52,-.58,.62]];
// parcalar: 0 govde, 1-5 katlar (alttan uste), 6 yildiz, 7 hediyeler, 8 kedi, 9 tel. Buyume sirasi:
const SIRA=[[0,5],[4],[3],[2],[1],[6],[7],[8],[9],[]];
// --- tren yolu: agacin etrafinda sarmal
const TUR=1860/360,F0=-150*PI/180,PITCH=.17;
const yol=u=>{const f=F0+u*TUR*PI2,r=ara(3.30,.70,Math.pow(u,.95)),z=ara(-.42,5.95,u);return {x:r*Math.cos(f),d:Math.sin(f),y:z+r*Math.sin(f)*PITCH,f,r};};
const DURAK=[];for(let i=0;i<=10;i++){const k=Math.floor(i/2);DURAK.push((k+(i%2?120/360:0))/TUR);}DURAK[10]=1;

if(!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h,r){r=Math.min(r,w/2,h/2);this.moveTo(x+r,y);this.arcTo(x+w,y,x+w,y+h,r);this.arcTo(x+w,y+h,x,y+h,r);this.arcTo(x,y+h,x,y,r);this.arcTo(x,y,x+w,y,r);this.closePath();};
export class Sahne{
  constructor(canvas,o={}){
    this.c=canvas;this.az=!!o.azHareket;this.g=new Cizici(canvas);this.g.dokuYukle('fx',fxDoku());
    this.t=0;this.k=60;this.cx=0;this.cy=4;this.hk=60;this.hcx=0;this.hcy=4;this.W=1;this.H=1;this.dpr=1;this.dprUst=Math.min(window.devicePixelRatio||1,2);this.hiz=5.2;
    this.gece=.46;this.geceH=.46;this.p=Array.from({length:10},()=>({v:0,h:0,hiz:0}));this.isikH=0;this.isikV=0;this.isikHiz=1.1;this.isikTur='renkli';this.dalgalar=[];this.kok=0;
    this.sus=[];this.elde=null;this.parca=[];this.kar=[];this.roket=[];this.isaret={x:0,y:0,hx:0,hy:0};this.olay={};
    this.kedi={uyan:0};this.vapur={x:rnd(-1,9),y:1,duman:0};this.marti=[];for(let i=0;i<5;i++)this.marti.push({f:rnd(0,9),r:rnd(1.6,3.8),x:rnd(-7,7),y:rnd(7.4,10.6),h:rnd(.14,.26)*(i%2?1:-1),s:rnd(.26,.40),k:rnd(0,9)});
    this.tr={acik:0,ac:0,u:0,h:0,v:0,duman:0};this.kizak={t:-4,yon:1,y:9.4,egri:0};this.kayan={t:3,x:0,y:0};
    this.tema=TEMA.giris.map(v=>Array.isArray(v)?[...v]:v);this.temaH='giris';
    this.kure={ac:0,h:0,mod:'kure',a:0,av:.35,S:[]};for(let i=0;i<84;i++)this.kure.S.push({n:SUSLER[(i*17)%SUSLER.length],x:rnd(-9,9),y:GOKY+rnd(-9,12),z:rnd(-3,3),vx:0,vy:0,vz:0,th:rnd(-2,2),f:rnd(0,9),gec:rnd(0,.9),i});
    this.etk=document.createElement('canvas');this.etk.width=1024;this.etk.height=1024;this._etiketCiz();this._bagla();
    // telefon arka plana alininca grafik bellegi silinebilir: geri gelince yeniden kur
    canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();this.hazir=false;this.kayip=1;});canvas.addEventListener('webglcontextrestored',async()=>{try{this.g=new Cizici(canvas);this.g.dokuYukle('fx',fxDoku());this._etiketCiz();await this.yukle('');this.kayip=0;}catch(_){location.reload();}});
    document.addEventListener('visibilitychange',()=>{if(!document.hidden&&this.kayip)setTimeout(()=>{if(this.kayip&&!document.hidden)location.reload();},6000);});
  }
  async yukle(taban,ilerle=()=>{}){
    const ad=Object.keys(META._t||{}).concat(['tepe','karsi','yer']);let n=0;
    await Promise.all(ad.map(async a=>{const im=new Image();im.decoding='async';im.src=taban+'g/'+a+'.webp'+(SURUM?'?v='+SURUM:'');await im.decode().catch(()=>new Promise((r,j)=>{if(im.complete&&im.naturalWidth)r();else{im.onload=r;im.onerror=()=>j(new Error('gorsel '+a));}}));this.g.dokuYukle(a,im);ilerle(++n/ad.length);}));this.hazir=true;
  }
  boyut(w,h){
    this.W=w;this.H=h;const d=this.dpr=this.dprUst;const cw=Math.round(w*d),ch=Math.round(h*d);if(this.c.width!==cw||this.c.height!==ch){this.c.width=cw;this.c.height=ch;}
    const n=Math.round(kis(w*h/2900,80,this.az?60:300));while(this.kar.length<n)this.kar.push({x:Math.random(),y:Math.random(),z:Math.random(),f:rnd(0,9),r:Math.random()});this.kar.length=n;
  }
  // agaci bos alana sigdir (px)
  bak(a,aninda=false,oy={}){
    const yu=oy.ust??7.75,al=oy.alt??-1.08;let k=Math.min((a.alt-a.ust)/(yu-al),(a.sag-a.sol)/(oy.en??6.25));
    k=Math.max(k,22,this.W/29.5);const ort=(a.sol+a.sag)/2;let cx=(this.W/2-ort)/k,cy=al+(a.alt-this.H/2)/k;const lim=15.1-this.W/(2*k);cx=kis(cx,-Math.max(0,lim),Math.max(0,lim));this._git(k,cx,cy,aninda);
  }
  // gokyuzu: merkez GOKY verilen alanin ortasinda, yaricap R sigsin
  bakGok(a,aninda=false,R=3.05){const k=Math.max(20,Math.min((a.alt-a.ust)/(2*R),(a.sag-a.sol)/(2*R)));this._git(k,(this.W/2-(a.sol+a.sag)/2)/k,GOKY+((a.ust+a.alt)/2-this.H/2)/k,aninda);}
  _git(k,cx,cy,an){const uzak=Math.abs(cy-this.cy)>9;this.hiz=uzak?3.1:5.2;this.hk=k;this.hcx=cx;this.hcy=cy;if(an){this.k=k;this.cx=cx;this.cy=cy;this.kv=this.cxv=this.cyv=0;}}
  px(x,y){return [this.W/2+(x-this.cx)*this.k,this.H/2-(y-this.cy)*this.k];}
  sah(px,py){return [this.cx+(px-this.W/2)/this.k,this.cy-(py-this.H/2)/this.k];}
  // agacin tepesi (buyurken degisir)
  tepe(){return 7.0-this._kokH();}
  _kokH(){let K=0;for(let i=0;i<4;i++)K+=(1-this.p[i+1].h)*ARALIK[i];return K;}
  asama(n,aninda=false){const var_=new Set();for(let i=0;i<Math.min(n,10);i++)for(const q of SIRA[i])var_.add(q);this.p.forEach((p,i)=>{p.h=var_.has(i)?1:0;if(aninda){p.v=p.h;p.hiz=0;}});this.as_=n;}
  isik(oran,tur,hiz=1.1){this.isikH=oran;this.isikHiz=hiz;if(tur)this.isikTur=tur;}
  dalga(yon=1){this.dalgalar.push({t:this.t,yon});if(this.dalgalar.length>4)this.dalgalar.shift();}
  temaSec(t){this.temaH=t;}
  kureGoster(ac,mod){this.kure.h=ac?1:0;if(mod&&mod!==this.kure.mod){this.kure.mod=mod;for(const s of this.kure.S){s.gec=rnd(0,.28);}}}
  kureDagit(){for(const s of this.kure.S){const L=Math.hypot(s.x,s.y-GOKY)||1;s.vx+=s.x/L*rnd(6,13);s.vy+=(s.y-GOKY)/L*rnd(6,13)+3;s.om=rnd(-9,9);s.gec=9;s.dus=1;}this.kure.h=0;}
  tren(ac,durak){const T=this.tr;T.ac=ac?1:0;if(durak!=null){T.h=DURAK[kis(durak,0,10)];if(!T.acik)T.u=T.h;}}
  suslerAta(L,yeniler){
    const eski=new Map(this.sus.map(s=>[s.i,s]));this.sus=L.map(s=>{const e=eski.get(s.i);if(e)return Object.assign(e,s,{kat:Math.max(0,agacta(s.x,s.y))});return Object.assign({th:rnd(-.1,.1),om:0,a:yeniler?-1:1,px:null,vx:0},s,{kat:Math.max(0,agacta(s.x,s.y))});});
    if(yeniler){let q=0;for(const s of this.sus)if(s.a<0){s.a=0;s.gec=.25+q*.45;s.dus=1;q++;}}
    this.sus.sort((a,b)=>b.y-a.y);const n=this.sus.length;this.so=kis(.60*Math.pow(9/Math.max(9,n),.34),.25,.60);this._etiketCiz();
  }
  bosYer(){let en=null,ep=-1;for(let i=0;i<260;i++){let y=rnd(.95,5.9),x=rnd(-2.7,2.7);if(agacta(x-.2,y)<0||agacta(x+.2,y)<0||agacta(x,y-.35)<0)continue;let m=1.7;for(const s of this.sus)m=Math.min(m,Math.hypot(s.x-x,(s.y-y)*.8));m+=(1-Math.abs(y-3.2)/6)*.35+Math.random()*.06;if(m>ep){ep=m;en=[x,y];}}return en||[0,3];}
  tut(sus){if(!sus){this.elde=null;return;}if(this.elde){this.elde.sus=sus;this.elde.om+=rnd(-1,1)*2.4;this.elde.b=0;}else{const [x,y]=this.bosYer();this.elde={sus,x,y,gx:x+rnd(-1,1),gy:y+7,th:.4,om:0,b:0};}}
  uzaklas(x,y){const d=this.so*1.18;for(let k=0;k<10;k++){let it=false;for(const s of this.sus){const dx=x-s.x,dy=(y-s.y),L=Math.hypot(dx,dy*.85);if(L<d){const q=(d-L)/(L+.01)*.6;x+=dx*q+(L<.02?.1:0);y+=dy*q;it=true;}}[x,y]=icineCek(x,y);if(!it)break;}return [+x.toFixed(3),+y.toFixed(3)];}
  silkele(x,guc=1,kar=true,kat=-1){for(let i=0;i<5;i++){if(kat>=0&&Math.abs(i-kat)>1)continue;const T=KAT[i],q=guc*(kat<0||i===kat?1:.4);T.sv+=q*.55*(x>=0?-1:1);T.rv+=q*.9*(x>=0?1:-1);T.bv+=q*.5;}if(kar&&!this.az)for(let i=0;i<14*guc;i++){const k=kat>=0?kat:Math.floor(rnd(0,5)),T=KAT[k];if(this.p[k+1].v>.5)this.karTozu(rnd(-T.R,T.R)*.85,T.b[1]+rnd(.1,.5)*T.H-this.kok,1);}}
  karTozu(x,y,n=8){for(let i=0;i<n;i++)this.parca.push({t:'kar',x:x+rnd(-.15,.15),y:y+rnd(-.1,.1),vx:rnd(-.5,.5),vy:rnd(-.2,.7),g:-1.5,s:rnd(.05,.15),o:rnd(1.1,2.2),r:[1,1,1],su:.9});}
  pirilti(x,y,n=12,r=[1,.86,.45],g=1){for(let i=0;i<n;i++){const a=rnd(0,PI2),v=rnd(.5,2.4)*g;this.parca.push({t:'pir',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:-.6,s:rnd(.12,.34)*Math.sqrt(g),o:rnd(.5,1.2),r,ek:1,don:rnd(-3,3),su:2.2});}}
  konfeti(x,y,n=40){for(let i=0;i<n;i++){const a=rnd(PI*.15,PI*.85),v=rnd(3,7.5);this.parca.push({t:'duz',x:x+rnd(-.2,.2),y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:-6.5,s:rnd(.08,.16),o:rnd(1.4,2.4),r:sec(ISIKLAR.renkli),don:rnd(-22,22),su:1.1,al:1,dn:1});}}
  fisek(x,y){const b=this.cy-this.H/this.k/2;this.roket.push({x:x??rnd(-.42,.42)*this.W/this.k+this.cx,y:Math.max(b,this.cy>14?b:2.2),hy:y??rnd(.62,.92)*this.H/this.k+b,v:rnd(9,12)*Math.max(1,this.H/this.k/14),r:sec(ISIKLAR.renkli)});}
  havai(sn){if(this.az)return;this.havaiSon=this.t+sn;this.havaiSir=0;}
  _patla(q){const n=this.W<700?46:70,r=q.r,r2=sec(ISIKLAR.renkli),b=rnd(2.2,3.4);for(let i=0;i<n;i++){const a=i/n*PI2+rnd(0,.1),v=b*(i%3===0?.55:1)*rnd(.86,1.05);this.parca.push({t:'nokta',x:q.x,y:q.y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:-1.0,s:rnd(.16,.30),o:rnd(1.1,1.9),r:i%3===0?r2:r,ek:1,su:1.5,iz:1});}this.parca.push({t:'nokta',x:q.x,y:q.y,vx:0,vy:0,g:0,s:5,o:.45,r:q.r,ek:1,su:0,al:.55});this.parlama=Math.min(.6,(this.parlama||0)+.28);}
  _kay(i,x,y){
    const T=KAT[i],t=this.t,h=kis((y+.6)/7.6,0,1),f=x/T.R,af=Math.min(1.2,Math.abs(f)),A=this.az?.25:1.35;
    let dx=this.egil*h*h+T.s*(.22+.78*kis((T.yt-y)/T.H,0,1)),dy=-T.b_*(.25+.75*af*af)-T.r*f*.55;
    dy+=(.028*Math.sin(t*2.05+x*2.3+i*1.7)+.015*Math.sin(t*3.7-x*3.1+i))*af*A*(1+this.esinti);dx+=.018*Math.sin(t*1.6+y*2.7+i*2.1)*af*A*(1+this.esinti);
    return [x+dx,y+dy-this.kok];
  }
  _adim(dt){
    const t=this.t+=dt,A=this.az?.2:1.35;const es=Math.max(0,Math.sin(t*.31)*Math.sin(t*.113+1.1));this.esinti=es*es*2.4*A;
    this.ruz=(Math.sin(t*.83)*.45+Math.sin(t*1.9+1.3)*.22)*A+this.esinti*(1+.5*Math.sin(t*2.7));this.egil=this.ruz*.080;
    for(let i=0;i<5;i++){const T=KAT[i];const w=this.ruz*(.10+.03*i);T.sv+=(-34*T.s-3.0*T.sv+w*2.6)*dt;T.s+=T.sv*dt;T.bv+=(-62*T.b_-4.6*T.bv)*dt;T.b_+=T.bv*dt;T.rv+=(-46*T.r-3.6*T.rv)*dt;T.r+=T.rv*dt;}
    const yay=(v,h,hz,q)=>{hz+=((h-v)*q*q-2*q*hz)*dt;return [v+hz*dt,hz];},Q=this.hiz;
    let lk=Math.log(this.k);[lk,this.kv]=yay(lk,Math.log(this.hk),this.kv||0,Q);this.k=Math.exp(lk);[this.cx,this.cxv]=yay(this.cx,this.hcx,this.cxv||0,Q);[this.cy,this.cyv]=yay(this.cy,this.hcy,this.cyv||0,Q);
    const I=this.isaret;I.x+=(I.hx-I.x)*Math.min(1,dt*3);I.y+=(I.hy-I.y)*Math.min(1,dt*3);
    this.gece+=(this.geceH-this.gece)*Math.min(1,dt*1.6);this.parlama=Math.max(0,(this.parlama||0)-dt*.9);
    const H=TEMA[this.temaH],q3=Math.min(1,dt*2.6);for(let j=0;j<2;j++)for(let c=0;c<3;c++)this.tema[j][c]+=(H[j][c]-this.tema[j][c])*q3;this.tema[2]+=(H[2]-this.tema[2])*q3;
    // buyume
    this.p.forEach((p,i)=>{p.hiz+=((p.h-p.v)*(p.h?150:200)-(p.h?9.5:24)*p.hiz)*dt;p.v+=p.hiz*dt;if(!p.h&&p.v<.002){p.v=0;p.hiz=0;}});
    let K=0;for(let i=0;i<4;i++)K+=(1-this.p[i+1].v)*ARALIK[i];this.kok+=(K-this.kok)*Math.min(1,dt*16);
    const di=this.isikH-this.isikV;this.isikV+=Math.sign(di)*Math.min(Math.abs(di),dt*this.isikHiz);
    // susler
    for(const s of this.sus){if(s.gec>0){s.gec-=dt;continue;}
      if(s.dus){s.a=Math.min(1,s.a+dt/.62);if(s.a>=1){s.dus=0;s.om+=rnd(3,5)*(Math.random()<.5?-1:1);const T=KAT[s.kat];T.bv+=1.35;T.rv+=s.x/T.R*1.6;this.karTozu(s.x,s.y,9);this.pirilti(s.x,s.y-.3,14);this.dalga();this.olay.asildi&&this.olay.asildi(s);}}
      const [ax,ay]=this._kay(s.kat,s.x,s.y);if(s.px===null)s.px=ax;const v=(ax-s.px)/Math.max(dt,.004);const iv=(v-s.vx)/Math.max(dt,.004);s.vx=v;s.px=ax;s.ax=ax;s.ay=ay;
      s.om+=(-31*s.th-1.05*s.om-kis(iv,-60,60)*1.1+this.ruz*1.9*(1+.4*Math.sin(t*2.3+s.x*3)))*dt;s.th=kis(s.th+s.om*dt,-1.2,1.2);}
    const e=this.elde;if(e){const q=Math.min(1,dt*(this.tasi?16:6)),ox=e.gx;e.gx+=(e.x-e.gx)*q;e.gy+=(e.y-e.gy)*q;const v=(e.gx-ox)/Math.max(dt,.004);e.om+=(-30*e.th-1.6*e.om-kis((v-(e.vx||0))/Math.max(dt,.004),-90,90)*1.3+this.ruz*.8)*dt;e.vx=v;e.th=kis(e.th+e.om*dt,-1.1,1.1);e.b=Math.min(1,e.b+dt*4);}
    let P=this.parca,n=0;for(const p of P){p.yas=(p.yas||0)+dt;if(p.yas>=p.o)continue;const d=Math.exp(-(p.su||0)*dt);p.vx*=d;p.vy=p.vy*d+(p.g||0)*dt;p.x+=(p.vx+(p.t==='kar'?this.ruz*.35:0))*dt;p.y+=p.vy*dt;P[n++]=p;}P.length=Math.min(n,1500);
    for(const r of this.roket){r.y+=r.v*dt;if(Math.random()<.8)P.push({t:'nokta',x:r.x+rnd(-.03,.03),y:r.y,vx:rnd(-.2,.2),vy:-1.2,g:-.4,s:.14,o:.5,r:[1,.8,.5],ek:1,su:1});if(r.y>=r.hy){r.bit=1;this._patla(r);this.olay.patladi&&this.olay.patladi();}}this.roket=this.roket.filter(r=>!r.bit);
    if(this.havaiSon>t&&t>this.havaiSir){this.havaiSir=t+rnd(.24,.6);this.fisek();}
    const V=this.vapur;V.x+=V.y*dt*.42;if(V.x>17)V.y=-1;if(V.x<-1.5)V.y=1;V.duman-=dt;if(V.duman<0&&!this.az&&this.cy<12){V.duman=.5;P.push({t:'sis',x:V.x+.03,y:3.10,vx:this.ruz*.12-.10*V.y,vy:.34,g:.02,s:.22,o:3.2,r:[1,.86,.96],su:.25,al:.40,buy:.42,arka:1});}
    this.kedi.uyan=Math.max(0,this.kedi.uyan-dt);
    // tren
    const T=this.tr;T.acik+=((T.ac?1:0)-T.acik)*Math.min(1,dt*3.4);if(T.acik>.02){T.v+=((T.h-T.u)*7-T.v*4.2)*dt;const vm=.30;T.v=kis(T.v,-vm,vm);T.u=kis(T.u+T.v*dt,0,1);T.duman-=dt*(1+Math.abs(T.v)*26);if(T.duman<0&&!this.az){T.duman=.55;const q=yol(T.u);P.push({t:'sis',x:q.x,y:q.y+.62,vx:rnd(-.12,.12),vy:.75,g:.05,s:.20,o:1.5,r:[1,1,1],su:.7,al:.75,buy:.5,arka:q.d>.25?2:0});}}
    // kizak: ara ara gecer
    const Z=this.kizak;if(!this.az&&this.cy<14){Z.t+=dt;if(Z.t>0&&!Z.ucus){Z.ucus=1;Z.yon=Math.random()<.5?1:-1;Z.x=-Z.yon*(this.W/this.k/2+3.2);Z.y=rnd(8.3,9.9);Z.f=rnd(0,9);this.olay.kizak&&this.olay.kizak();}
      if(Z.ucus){Z.x+=Z.yon*dt*2.5;Z.yy=Z.y+Math.sin(Z.x*.75+Z.f)*.42;Z.a=Math.cos(Z.x*.75+Z.f)*.20;if(Math.random()<.65)P.push({t:'pir',x:Z.x-Z.yon*1.25+rnd(-.2,.2),y:Z.yy+rnd(-.25,.12),vx:-Z.yon*rnd(.1,.6),vy:rnd(-.5,.1),g:-.5,s:rnd(.10,.26),o:rnd(.7,1.5),r:sec([[1,.85,.4],[1,.55,.75],[.6,.85,1]]),ek:1,su:.8,don:2,arka:1});if(Math.abs(Z.x)>this.W/this.k/2+4){Z.ucus=0;Z.t=-rnd(9,17);}}}
    const Y=this.kayan;Y.t-=dt;if(Y.t<0){Y.t=rnd(3.5,8);const w=this.W/this.k,h=this.H/this.k;const x=this.cx+rnd(-.2,.5)*w,y=this.cy+rnd(.18,.46)*h;if(y>7.5)for(let i=0;i<20;i++)P.push({t:'nokta',x:x-i*.055*1.3,y:y+i*.055*.7-0,vx:-6.5,vy:-3.4,g:0,s:.20*(1-i/22),o:.62,r:[1,.96,.86],ek:1,su:0,al:.9*(1-i/20),arka:1});}
    this._kureAdim(dt);
  }
  // ---- sus kuresi
  _hedefK(s){const K=this.kure,i=s.i,N=K.S.length,m=K.mod,a=K.a;
    if(m==='agac'){const u=(i+.5)/N,f=i*2.399+a*1.3,r=2.25*Math.pow(1-u,.85)+.04;return [r*Math.cos(f),-2.30+u*5.15,r*Math.sin(f)];}
    if(m==='kalp'){const u=(i%42)/42*PI2,k=i<42?1:.60,x=16*Math.sin(u)**3,y=13*Math.cos(u)-5*Math.cos(2*u)-2*Math.cos(3*u)-Math.cos(4*u),b=1+.05*Math.sin(this.t*4.2);const X=x*k*.158*b,Z=(i%2?.35:-.35)*(k<1?1.6:1),c=Math.cos(Math.sin(a*.8)*.7),q=Math.sin(Math.sin(a*.8)*.7);return [X*c-Z*q,(y*k+2.5)*.158*b,X*q+Z*c];}
    if(m==='yildiz'){const u=i/N*5,j=Math.floor(u),f=u-j,k=i%3===0?.52:1,p=q=>{const A=PI/2+q*PI/5,r=(q%2?1.18:2.9)*k;return [r*Math.cos(A),r*Math.sin(A)];};const h=f*2,q=j*2+Math.floor(h),[x1,y1]=p(q),[x2,y2]=p(q+1),e=h%1;const X=ara(x1,x2,e),Z=(i%2?.3:-.3),A=Math.sin(a*.9)*.6;return [X*Math.cos(A)-Z*Math.sin(A),ara(y1,y2,e)-.1,X*Math.sin(A)+Z*Math.cos(A)];}
    const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),f=i*2.399963+a,R=2.62;return [R*r*Math.cos(f),R*y,R*r*Math.sin(f)];}
  _kureAdim(dt){const K=this.kure;K.ac+=(K.h-K.ac)*Math.min(1,dt*(K.h?6:2.2));if(K.ac<.01&&!K.h){K.uyu=1;return;}if(K.uyu){K.uyu=0;for(const s of K.S){const a=rnd(0,PI2);s.x=Math.cos(a)*rnd(6,10);s.y=GOKY+Math.sin(a)*rnd(7,12);s.z=rnd(-3,3);s.vx=s.vy=s.vz=0;s.gec=rnd(0,.8);s.dus=0;s.th=rnd(-2,2);}}
    K.a+=K.av*dt;const tb=this.az?.12:.42;K.av+=(tb-K.av)*Math.min(1,dt*.9);
    for(const s of K.S){if(s.dus){s.vy-=9*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.th+=(s.om||0)*dt;continue;}if(s.gec>0){s.gec-=dt;s.x+=s.vx*dt*.4;s.y+=s.vy*dt*.4;continue;}const [hx,hy,hz]=this._hedefK(s),q=30,c=7.4;s.vx+=((hx-s.x)*q-s.vx*c)*dt;s.vy+=((GOKY+hy-s.y)*q-s.vy*c)*dt;s.vz+=((hz-s.z)*q-s.vz*c)*dt;s.x+=s.vx*dt;s.y+=s.vy*dt;s.z+=s.vz*dt;const ht=kis(-s.vx*.07,-.7,.7)+.10*Math.sin(this.t*1.7+s.f);s.th+=(ht-s.th)*Math.min(1,dt*7);}
    K.S.forEach(s=>s.zz=s.z);}
  _kureCiz(){const K=this.kure;if(K.ac<.01)return;const g=this.g,L=[...K.S].sort((a,b)=>a.zz-b.zz);g.durum([0,0,0,0],[1,1,1]);const t=this.t;
    g.resim(FX.nokta,0,GOKY,8.2,{renk:[.55,.35,1],a:.30*K.ac,ek:1});
    for(const s of L){const m=META[s.n],p=1/(1-s.zz/10.5),x=s.x*p,y=GOKY+(s.y-GOKY)*p,q=kis((s.zz+2.7)/5.4,0,1),o=ara(.26,.46,q)*(1+.03*Math.sin(t*2+s.f)),l=ara(.42,1.06,q);const b=m.b,cy=b[1]+b[3]/2,th=s.th;
      if(q>.5)g.resim(FX.golge,x+.05,y-.10,b[2]*o*1.25,{a:.30*(q-.4)*K.ac,sy:b[3]/b[2]*1.7});g.resim(m,x+Math.sin(th)*cy*o,y-Math.cos(th)*cy*o,o,{aci:th,a:K.ac,renk:[l,l,Math.min(1.1,l*1.06+.05)]});}
    for(let i=0;i<9;i++){const a=t*.5+i*2.1,r=2.9+.3*Math.sin(t+i);g.resim(FX.pir,Math.cos(a)*r,GOKY+Math.sin(a*1.3)*r*.95,.16+.16*Math.abs(Math.sin(t*2.2+i*1.7)),{renk:[1,.92,.6],a:.85*K.ac*Math.abs(Math.sin(t*2.2+i*1.7)),ek:1,aci:t});}}
  _kamera(p){const kx=this.isaret.x*(1-p)*.34,ky=-this.isaret.y*(1-p)*.10;this.g.kamera(this.cx+kx,this.cy+ky,2*this.k/this.W,2*this.k/this.H);}
  _gokAyar(ay){return {u_t:this.t,u_gece:kis(this.gece-(this.parlama||0)*.4,0,1),u_ay:ay,u_ga:this.tema[0],u_gb:this.tema[1],u_kuzey:this.tema[2],u_gy:[this.cy>14?this.cy:GOKY,this.H/this.k*1.05]};}
  ciz(){
    const g=this.g,gl=g.gl,t=this.t,k=this.k,gc=kis(this.gece-(this.parlama||0)*.4,0,1);
    const vw=this.W/k,vh=this.H/k,x0=this.cx-vw/2-.6,x1=this.cx+vw/2+.6,y0=this.cy-vh/2-.4,y1=this.cy+vh/2+.4,yer=y0<9.8;
    const isik=[ara(1,.66,gc),ara(1,.62,gc),ara(1,1,gc)],isA=[ara(1,.93,gc),ara(1,.93,gc),ara(1,1.02,gc)],pusU=[ara(1,.72,gc),ara(.56,.26,gc),ara(.60,.78,gc),.20],ay=this.aysiz?[-99,9]:[Math.min(vw/2-.95,5.4)+this.cx*.6,Math.min(9.15,Math.max(8.2,this.hcy+this.H/this.hk/2-2.0))];
    const V=this.vapur,vy=2.36+.03*Math.sin(t*1.3);
    const arka=ym=>{
      g.durum(pusU,isik,[90,t]);if(ym)this._ters(2.60);else this._kamera(.12);g.resim(META.karsi,0,0);
      g.durum([pusU[0],pusU[1],pusU[2],.06],isik,[0,0]);if(ym)this._ters(vy-.06);else this._kamera(.28);g.resim(META.vapurs,V.x,vy,.55,{ters:V.y<0});
      g.durum([pusU[0],pusU[1],pusU[2],.07],isik,[46,t]);if(ym)this._ters(1.72);else this._kamera(.36);g.resim(META.tepe,0,0);
      g.durum([0,0,0,0],isik,[0,0]);if(ym)this._ters(1.74);else this._kamera(.44);g.resim(META.kizkulesi,2.36,2.0,.78);
    };
    const R=[x0,.25,x1-x0,2.75];this._R=R;const GA=this._gokAyar(ay);
    if(yer){g.hedef(g.rf,g.rw,g.rh);this._ters(2.78);g.tam(g.gok,[x0,2.4,x1-x0,4.2],GA);arka(1);}
    g.hedef(null,this.c.width,this.c.height);this._kamera(0);
    const ga=yer?2.2:y0-.5;g.tam(g.gok,[x0-.5,ga,x1-x0+1,Math.max(1,y1-ga+.5)],GA);
    this._parcaCiz(1);
    if(yer){
      g.durum([0,0,0,0],isik);this._kamera(.10);
      for(const m of this.marti){const q=t*m.h+m.f,x=m.x+Math.cos(q)*m.r*2.1,y=m.y+Math.sin(q*1.7)*m.r*.22,yon=-Math.sin(q)*m.h;const f=(t*5.2+m.k)%7;const kr=f<4?[0,1,2,1][Math.floor(f)]:3;g.resim(META['marti'+kr],x,y,m.s,{ters:yon<0,aci:kis(Math.cos(q*1.7)*.12,-.2,.2)*(yon<0?-1:1)});}
      const Z=this.kizak;if(Z.ucus){g.durum([0,0,0,0],[1,1,1]);g.resim(FX.nokta,Z.x,Z.yy+.1,3.4,{renk:[1,.75,.4],a:.24,ek:1});g.resim(META['kizak'+Math.floor(t*9)%4],Z.x,Z.yy,.60,{ters:Z.yon<0,aci:Z.a*1});}
      g.durum([0,0,0,0],[1,1,1]);this._kamera(.20);g.tam(g.su,R,{u_t:t,u_gece:gc,u_ufuk:2.95,u_ay:ay});arka();this._yerCiz(gc,isik,isA,x0,x1,y0);
    }
    this._kureCiz();
    g.durum([0,0,0,0],[1,1,1]);this._kamera(1);if(this.elde&&!yer)this._elde();
    this._parcaCiz(0);this._karCiz(.42,1.01);
    if(this.parlama>.01){g.durum([0,0,0,0],[1,1,1]);g.resim(FX.nokta,this.cx,this.cy+2,vh*1.8,{renk:[1,.8,.7],a:this.parlama*.16,ek:1});}
    g.bosalt();
  }
  _yerCiz(gc,isik,isA,x0,x1,y0){
    const g=this.g,t=this.t;g.durum([0,0,0,0],isik,[0,0]);this._kamera(.72);const F=[-3.02,-8.2,5.4,10.6,-13.2];
    for(const x of F)if(x>x0-1&&x<x1+1)g.resim(META.fener,x,1.05,1.05);
    g.durum([0,0,0,0],[1,1,1],[0,0]);for(const x of F)if(x>x0-3&&x<x1+3){const p=.9+.1*Math.sin(t*7+x)*Math.sin(t*3.1+x);g.resim(FX.nokta,x,4.03,3.8*p,{renk:[1,.62,.24],a:.42+.2*gc,ek:1});g.resim(FX.nokta,x,4.03,1.1,{renk:[1,.85,.55],a:.55,ek:1});}
    // zemin: mavi-mor kar
    const zt=[ara(.92,.60,gc),ara(.94,.58,gc),ara(1.02,1.02,gc)];g.durum([.36,.20,.92,.10+.16*gc],zt,[0,0]);this._kamera(1);g.resim(META.yer,0,0);
    const yb=META.yer.b[1];if(y0<yb+.1)g.dortgen('fx',x0,y0-.5,x1,y0-.5,x1,yb+.06,x0,yb+.06,FX.duz.u[0]+.005,FX.duz.u[1]+.01,FX.duz.u[2]-.005,FX.duz.u[3]-.01,ZR[0],ZR[1],ZR[2],1);
    g.durum([0,0,0,0],[1,1,1],[0,0]);for(const x of F)if(x>x0-3&&x<x1+3)g.resim(FX.nokta,x+.2,.35,3.6,{renk:[1,.50,.22],a:.24,ek:1,sy:.34});
    // agacin yere vuran isigi
    const iv=this.isikV,rk=ISIKLAR[this.isikTur]||ISIKLAR.renkli;if(iv>.02)for(let i=0;i<5;i++){const r=rk[i%rk.length];g.resim(FX.nokta,-2.6+i*1.3,-.62,3.2,{renk:r,a:(.16+.08*Math.sin(t*1.3+i*2))*iv,ek:1,sy:.30});}
    // karda goz kirpan parlaklar
    for(let i=0;i<16;i++){const x=((i*2.37)%7)-3.5+this.cx*.0,y=-.35-((i*1.13)%2.6),a=Math.max(0,Math.sin(t*1.6+i*2.1));g.resim(FX.pir,x,y,.13,{a:.75*a*a,ek:1,aci:t*.3});}
    this._karCiz(0,.42);const T=this.tr;
    const gv=this.p[0].v,buy=1-this.kok/KOKMAX;g.resim(FX.golge,.15,-.60,6.4*kis(ara(.25,1,buy)*gv,.02,1),{a:.62*kis(gv,0,1)});
    g.durum([0,0,0,0],isA,[0,0]);
    if(T.acik>.02)this._ray(-1);
    if(T.acik>.02)this._trenCiz(-1);
    if(gv>.01)g.resim(META.trunk,0,-.75*(1-gv),1,{sx:kis(gv,0,1.3)*ara(.42,1,buy),sy:gv});
    const amp=rk;let no=0;const lit=iv*(AMPUL+3);
    for(let i=0;i<5;i++){const p=this.p[i+1].v;if(p>.01){this._kat(i,p);this._teller(i,p,amp,no,lit,gc);}no+=TELLER[i].A.length;}
    this._yildiz(gc);g.durum([0,0,0,0],[1,1,1],[0,0]);
    const so=1-.0*T.acik;for(const s of this.sus)this._sus(s,so);
    if(T.acik>.02){this._ray(1);this._trenCiz(1);}
    const h1=this.p[7].v,h2=this.p[8].v;g.durum([0,0,0,0],isA,[0,0]);
    if(h1>.01)HEDIYE.forEach(([a,x,y,s],i)=>{const q=kis(h1,0,1.25),zp=this.hzip&&this.hzip[i]>0?this.hzip[i]:0,j=Math.abs(Math.sin(zp*9))*zp*.35+Math.max(0,Math.sin(t*1.1+i*2.1)-.93)*2.2;g.resim(FX.golge,x+.05,y+.02,1.75*s*q*(1-j*.4),{a:.5*q});g.resim(META[a],x,y+j*.6,s*q,{sy:1+.10*Math.sin(zp*18)*zp,sx:1-.08*Math.sin(zp*18)*zp});});
    if(this.hzip)this.hzip=this.hzip.map(v=>Math.max(0,v-.02));
    if(h2>.01){const K=this.kedi,nf=Math.sin(t*1.75)*.020,q=kis(h2,0,1.2);g.resim(FX.golge,1.35,-.88,1.8*q,{a:.5*q});g.resim(K.uyan>0?META.kedi_uyanik:META.kedi_uyur,1.35,-.92+(K.uyan>3.4?Math.abs(Math.sin((K.uyan-3.4)*10))*.16:0),.78*q,{sy:1+nf+(K.uyan>3.2?.06*Math.sin((K.uyan-3.2)*22):0),sx:1-nf*.4});if(K.uyan<=0&&h2>.9){const z=(t*.55)%1;for(let j=0;j<1;j++)g.resim(FX.kar,1.95+z*.35+.06*Math.sin(t*3),-.12+z*.75,.07+z*.06,{a:.55*(1-z)});}}
    g.durum([0,0,0,0],[1,1,1],[0,0]);if(T.acik<.5)for(const s of this.sus)this._etiket(s,1-T.acik*2);if(this.elde)this._elde();
  }
  // sarmal ray: on (1) ve arka (-1) yarilar
  _ray(on){const g=this.g,T=this.tr,u=FX.ray.u,N=230,ac=yum(T.acik);let P=null;const son=Math.min(1,ac*1.05);for(let i=0;i<=N;i++){const q=i/N;if(q>son)break;const a=yol(q),w=.115+.05*(-a.d);const Q=[a.x,a.y,w,a.d];if(P){const dd=(P[3]+a.d)/2;if(on>0?dd<.02:dd>=.02){const L=Math.hypot(Q[0]-P[0],Q[1]-P[1])||1;const l=on>0?1:.55;g.dortgen('fx',P[0],P[1]-P[2],Q[0],Q[1]-Q[2],Q[0],Q[1]+Q[2],P[0],P[1]+P[2],u[0]+.004,u[1],u[2]-.004,u[3],l,l,ara(l,1,.2),1);}}P=Q;}
    if(on>0)for(let i=0;i<=10;i++){const q=yol(DURAK[i]);if(DURAK[i]>son||q.d>.3)continue;const gec=T.u>=DURAK[i]-.004;const r=ISIKLAR.renkli[i%5];g.resim(FX.ampul,q.x,q.y+.24,.24,{renk:gec?r:[.35,.38,.7],sy:1.2});if(gec)g.resim(FX.nokta,q.x,q.y+.24,1.1+.15*Math.sin(this.t*4+i),{renk:r,a:.7,ek:1});g.resim(FX.kar,q.x-.03,q.y+.29,.05,{a:.8});}}
  _trenCiz(on){const T=this.tr,g=this.g,ol=.74*yum(T.acik);const L=[['loko',0],['vag0',.029],['vag1',.056]].map(([n,o],i)=>{const u=T.u-o*(1+T.u*.75),q=yol(Math.max(u,-.08));return {n,q,i};}).filter(o=>on>0?o.q.d<.02:o.q.d>=.02).sort((a,b)=>b.q.d-a.q.d);
    for(const {n,q,i} of L){const yon=(q.f+PI/2);let d=((yon/PI2)%1+1)%1;const f=Math.round(d*16)%16,zip=Math.abs(T.v)>.004?Math.abs(Math.sin(this.t*17+i))*.018:0;g.resim(FX.golge,q.x,q.y-.02,.95,{a:.5});g.resim(META[n+f],q.x,q.y-.02+zip,ol);if(n==='loko'&&on>0)g.resim(FX.nokta,q.x+Math.cos(yon)*.40*ol/.6,q.y+.34*ol/.6,1.2,{renk:[1,.85,.5],a:.55,ek:1});}}
  _ters(ym){const R=this._R;this.g.kamera(R[0]+R[2]/2,2*ym-R[1]-R[3]/2,2/R[2],-2/R[3]);}
  _kat(i,p){const m=META['tier'+i],b=m.b,u=m.u,g=this.g,NX=14,NY=6,yp=b[1]+b[3]*.80;const V=[];
    for(let j=0;j<=NY;j++)for(let q=0;q<=NX;q++){const x=b[0]+b[2]*q/NX,y=b[1]+b[3]*(1-j/NY);let [X,Y]=this._kay(i,x,y);if(Math.abs(p-1)>.001){const Yp=yp-this.kok;X=X*(p<1?ara(.25,1,p):p);Y=Yp+(Y-Yp)*(p<1?p:1+(p-1)*.7);}V.push(X,Y);}
    const w=(NX+1)*2;for(let j=0;j<NY;j++)for(let q=0;q<NX;q++){const a=(j*(NX+1)+q)*2,c=a+w;g.dortgen(m.t,V[c],V[c+1],V[c+2],V[c+3],V[a+2],V[a+3],V[a],V[a+1],ara(u[0],u[2],q/NX),ara(u[1],u[3],j/NY),ara(u[0],u[2],(q+1)/NX),ara(u[1],u[3],(j+1)/NY),1,1,1,kis(p*3,0,1));}}
  _teller(i,p,renk,no,lit,gc){
    const tv=this.p[9].v,T=TELLER[i],g=this.g,t=this.t;if(tv<.02||p<.6)return;const gor=kis(tv*(5-0)-i*.8,0,1);if(gor<=0)return;
    let X=0,Y=0;const d=FX.tel.u;for(let j=0;j<T.P.length;j+=2){const [x,y]=this._kay(i,T.P[j][0],T.P[j][1]);if(j){const L=Math.hypot(x-X,y-Y)||1,nx=-(y-Y)/L*.040,ny=(x-X)/L*.040;g.dortgen('fx',X-nx,Y-ny,x-nx,y-ny,x+nx,y+ny,X+nx,Y+ny,d[0]+.01,d[1],d[2]-.01,d[3],.02,.20,.18,.92*gor);}X=x;Y=y;}
    for(let j=0;j<T.A.length;j++){const n=no+j,ac=kis(lit-n,0,1);const [x,y]=this._kay(i,T.A[j][0],T.A[j][1]-.07);const r=renk[n%renk.length];
      let b=.70+.30*Math.sin(t*(1.4+(n%5)*.33)+n*2.4);for(const w of this.dalgalar){const q=(t-w.t)*1.05-(w.yon>0?(y+.6)/7.4:1-(y+.6)/7.4);b+=1.5*Math.exp(-q*q*70);}b*=ac;if(ac>0&&ac<1)b+=1.2;
      const c=q=>ara(q*.34+.10,q,ac);g.resim(FX.ampul,x,y,.21,{renk:[c(r[0]),c(r[1]),c(r[2])],a:gor,sy:1.22});
      if(b>.02){g.resim(FX.nokta,x,y,1.0+.44*b,{renk:r,a:kis(.50*b+.12*gc,0,1)*gor,ek:1});g.resim(FX.nokta,x-.01,y+.01,.15+.05*b,{renk:[ara(r[0],1,.6),ara(r[1],1,.6),ara(r[2],1,.6)],a:kis(.55*b,0,1)*gor,ek:1});}
      g.resim(FX.kar,x-.030,y+.045,.05,{a:ara(.35,.75,ac)*gor});}
  }
  _yildiz(gc){const p=this.p[6].v;if(p<=.01)return;const g=this.g,t=this.t,[x,y]=this._kay(4,0,6.72);let b=.75+.25*Math.sin(t*1.7)+(this.yildizP||0);this.yildizP=Math.max(0,(this.yildizP||0)-.012);for(const w of this.dalgalar){const q=(t-w.t)*1.05-1.02;b+=1.6*Math.exp(-q*q*30);}
    const yy=y+.28+(1-kis(p,0,1))*4,S=.60*kis(p,0,1.3)*(1+.08*(this.yildizP||0)),A=kis(p*2-1,0,1);g.resim(FX.nokta,x,yy,3.0+.7*b,{renk:[1,.70,.26],a:(.34+.18*b+.1*gc)*A,ek:1});g.resim(FX.isin,x,yy,2.5+.8*b,{renk:[1,.86,.52],a:.42*b*A,ek:1,aci:t*.16});
    g.resim(META.yildiz,x,yy,S,{aci:Math.sin(t*1.4)*.07*(this.az?.2:1)+(1-kis(p,0,1))*3+this.egil*.6});g.resim(FX.pir,x-.16,yy+.20,.42*kis(b-.5,0,1.4),{a:.8*A,ek:1,aci:t*.4});}
  _susCiz(m,x,y,s,th,a=1){const top=m.b[1]+m.b[3]-.05;this.g.resim(m,x+Math.sin(th)*top*s,y-Math.cos(th)*top*s,s,{aci:th,a});}
  _sus(s){if(s.gec>0||s.ax===undefined||this.p[s.kat+1].v<.5)return;const m=META[s.sus]||META.top,g=this.g;let x=s.ax,y=s.ay,o=this.so,a=1;if(s.dus){const q=s.a;y+=(1-q*q)*7;a=kis(q*4,0,1);}else if(s.a<1){s.a=Math.min(1,s.a+.03);a=s.a;}
    if(s.vur>0){s.vur-=.02;o*=1+.16*Math.sin(s.vur*20)*s.vur;}const b=m.b,cy=-b[3]/2;if(!s.dus)g.resim(FX.golge,x+.07+Math.sin(s.th)*b[3]/2*o,y+cy*o-.07,b[2]*o*1.25,{a:.5*a,sy:b[3]/b[2]*1.7});this._susCiz(m,x,y,o,s.th,a);}
  _elde(){const e=this.elde,m=META[e.sus],g=this.g,o=this.so*(1.16+.06*Math.sin(this.t*4))*yum(e.b*.6+.4),t=this.t,b=m.b,cy=-b[3]/2*o;
    g.resim(FX.nokta,e.gx,e.gy+cy,b[3]*o*2.5,{renk:[1,.86,.4],a:.42+.12*Math.sin(t*4),ek:1});g.resim(FX.golge,e.gx+.12,e.gy+cy-.14,b[2]*o*1.3,{a:.42,sy:b[3]/b[2]*1.7});this._susCiz(m,e.gx,e.gy,o,e.th);
    for(let i=0;i<6;i++){const a=t*1.3+i*PI2/6;g.resim(FX.pir,e.gx+Math.cos(a)*b[3]*o*.70,e.gy+cy+Math.sin(a)*b[3]*o*.70,.22+.07*Math.sin(t*5+i*2),{renk:[1,.9,.5],a:.95,ek:1});}}
  _etiketCiz(){
    const c=this.etk,g=c.getContext('2d');g.clearRect(0,0,1024,1024);const S=(this.sus||[]).filter(q=>!q.bos);const dizi=[...S].sort((a,b)=>(b.ben||0)-(a.ben||0)||b.puan-a.puan||a.i-b.i);const kutu=[];let n=0;
    g.textBaseline='middle';const F1='700 27px "Albert Sans",system-ui,sans-serif',F2='800 27px "Albert Sans",system-ui,sans-serif',o=this.so||.6,olc=(o/.60)**.42/128;
    const govde=S.map(q=>{const m=META[q.sus]||META.top;return {q,x:q.x,w:m.b[2]*o*.40,y0:q.y-m.b[3]*o*.80,y1:q.y-.10};});
    // puan her etikette yazar: once tam ad, sigmazsa kisa ad, o da sigmazsa yalniz puan
    const KAY=[[0,0],[-.28,0],[.28,0],[0,.12],[-.5,.05],[.5,.05],[0,.14],[-.4,.1],[.4,.1]],h=42;
    const yaz=(s,{ad,kx,ky,w,W,H,K,wp,pu})=>{const m=META[s.sus]||META.top,X=(n%4)*256+2,Y=Math.floor(n/4)*56+4;n++;kutu.push(K);g.fillStyle=s.ben?'#ffd23f':'#2a1a86';g.beginPath();g.roundRect(X,Y,w,h,21);g.fill();if(ad){g.fillStyle=s.ben?'#3a0a5e':'#ffffff';g.font=F1;g.fillText(ad,X+15,Y+h/2+1.5,250-(wp+38));}g.fillStyle=s.ben?'#3a0a5e':'#ffd23f';g.font=F2;g.fillText(pu,X+w-wp-13,Y+h/2+1.5);
      s.et={t:'etk',u:[X/1024,Y/1024,(X+w)/1024,(Y+h)/1024],b:[-W/2+kx,-H,W,H],dy:-m.b[3]*o+ky};};
    const etiketli=K=>kutu.some(q=>K[0]<q[0]+q[2]&&K[0]+K[2]>q[0]&&K[1]<q[1]+q[3]&&K[1]+K[3]>q[1]);
    const ort=(s,K)=>govde.reduce((t,q)=>q.q===s?t:t+Math.max(0,Math.min(K[0]+K[2],q.x+q.w)-Math.max(K[0],q.x-q.w))*Math.max(0,Math.min(K[1]+K[3],q.y1)-Math.max(K[1],q.y0)),0);
    const yok=[];
    for(const s of dizi){s.et=null;if(n>=72)continue;const m=META[s.sus]||META.top,pu=s.puan+'/10';g.font=F2;const wp=g.measureText(pu).width;let sc=null;
      for(const ad of new Set([kisalt(s.ad,12),kisalt(s.ad,6),''])){g.font=F1;const wa=ad?g.measureText(ad).width:0,w=Math.min(250,wp+(ad?wa+38:26)),W=w*olc,H=h*olc;
        for(const [kx,ky] of KAY){const K=[s.x+kx-W/2-.02,s.y-m.b[3]*o-H+ky-.01,W+.04,H+.02];if(etiketli(K)||ort(s,K)>0)continue;sc={ad,kx,ky,w,W,H,K,wp,pu};break;}
        if(sc)break;}
      if(sc)yaz(s,sc);else yok.push(s);}
    // agac tenhaysa puansiz sus kalmasin: komsusunu en az orten yere yalniz puan
    if(S.length<=24)for(const s of yok){const m=META[s.sus]||META.top,pu=s.puan+'/10';g.font=F2;const wp=g.measureText(pu).width,w=wp+26,W=w*olc,H=h*olc,b=m.b[3]*o,yan=m.b[2]*o*.42;let en=null;
      for(const [kx,ky] of [...KAY,[0,.24],[-yan,.2],[yan,.2],[-yan,.34],[yan,.34]]){const K=[s.x+kx-W/2-.02,s.y-b-H+ky-.01,W+.04,H+.02];if(etiketli(K))continue;const a=ort(s,K)+Math.abs(kx)*.004;if(!en||a<en.a)en={a,ad:'',kx,ky,w,W,H,K,wp,pu};}
      if(en)yaz(s,en);}
    this.g.dokuYukle('etk',c,true);
  }
  _etiket(s,al=1){if(!s.et||s.gec>0||s.dus||s.ax===undefined||this.elde||this.p[s.kat+1].v<.9)return;s.ea=Math.min(1,(s.ea||0)+.05);const d=s.et.dy;this.g.resim(s.et,s.ax+Math.sin(s.th)*-d*.9,s.ay+d,1,{a:s.ea*al,aci:s.th*.35});}
  _karCiz(z0,z1){const g=this.g,t=this.t,vw=this.W/this.k,vh=this.H/this.k,W=vw+1.4,H=vh+1.2,s0=vh/14;g.durum([0,0,0,0],[1,1,1]);const kx=this.cx*.0,ky=this.cy;for(const f of this.kar){if(f.z<z0||f.z>=z1)continue;const h=(.28+.95*f.z)*s0;const x=((f.x*W+t*(this.az?.02:.12)*h*3+(this.kayR||0)*h+Math.sin(t*(.7+f.r*.6)+f.f)*.20)%W+W)%W-W/2+this.cx;let yy=(f.y*H+t*(this.az?.16:.80)*h+ky*(.55+.4*f.z))%H;if(yy<0)yy+=H;const y=H/2-yy+this.cy;const s=(.035+.10*f.r*f.r+.05*f.z)*(f.z>.93?2.8:1)*s0;g.resim(f.z>.93?FX.nokta:FX.kar,x,y,s*1.35,{a:f.z>.93?.55:.55+.4*f.z});}}
  _parcaCiz(arka){const g=this.g;this._kamera(1);for(const p of this.parca){if(!!(p.arka===1)!==!!arka)continue;const q=p.yas/p.o||0,a=(p.al||1)*(q<.12&&p.t!=='kar'&&!p.dn?q/.12:1)*(1-q)**(p.ek?1.3:p.dn?.35:.8);const s=p.s*(1+(p.buy||0)*q*3);g.resim(FX[p.t],p.x,p.y,s,{renk:p.r,a:kis(a,0,1),ek:p.ek||0,aci:(p.don||0)*q+(p.aci||0),sx:p.dn?Math.cos(p.yas*p.don*.8)||.1:1});if(p.iz&&q<.7)g.resim(FX.nokta,p.x-p.vx*.05,p.y-p.vy*.05,s*.8,{renk:p.r,a:a*.4,ek:1});}}
  basla(){let on=performance.now(),ort=16,say=0;const don=()=>{this.raf=requestAnimationFrame(don);if(document.hidden||!this.hazir||this.dur)return;const s=performance.now();let dt=(s-on)/1000;on=s;ort+=(Math.min(100,dt*1000)-ort)*.04;if(++say>90){ // yavas cihazda cozunurlugu dusur; ise yaramadiysa (or. dusuk guc kipi 30 kare) geri al
      const D=this.deney;if(D){this.deney=null;if(ort>D.ort*.88){this.dprUst=D.dpr;this.dprKilit=1;say=0;this.boyut(this.W,this.H);}}
      if(!this.dprKilit&&ort>25&&this.dprUst>1.05&&dt<.2){this.deney={ort,dpr:this.dprUst};this.dprUst=Math.max(1,this.dprUst-.4);say=0;ort=16;this.boyut(this.W,this.H);}}dt=Math.min(dt,.05);this.kayR=(this.kayR||0)+(this.ruz||0)*dt*.5;const n=dt>.022?2:1;for(let i=0;i<n;i++)this._adim(dt/n);this.ciz();this.olay.kare&&this.olay.kare(dt);};don();}
  kareAl(w,h,o={}){const S=['k','cx','cy','hk','hcx','hcy','W','H','hiz'].map(q=>[q,this[q]]),cw=this.c.width,ch=this.c.height,el=this.elde,T=this.tr.acik,Z=this.kizak.ucus,ku=this.kure.ac,iv=this.isikV,ps=this.p.map(p=>p.v),ko=this.kok;if(o.isik!=null)this.isikV=o.isik;this.elde=null;this.tr.acik=0;this.kure.ac=0;if(!o.kizak)this.kizak.ucus=0;if(o.tam){this.p.forEach(p=>p.v=1);this.kok=0;}for(const s of this.sus)s.ea=1;this.aysiz=1;this.W=w;this.H=h;this.c.width=w;this.c.height=h;this.bak(o.alan||{ust:h*.2,alt:h*.8,sol:0,sag:w},true,o.oy);this.ciz();
    const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(this.c,0,0);this.aysiz=0;for(const [q,v] of S)this[q]=v;this.c.width=cw;this.c.height=ch;this.elde=el;this.tr.acik=T;this.kizak.ucus=Z;this.kure.ac=ku;this.isikV=iv;this.kok=ko;this.p.forEach((p,i)=>p.v=ps[i]);this.ciz();return c;}
  // ---- dokunma
  _bagla(){
    const c=this.c;let bas=null,son=null;const nok=e=>{const r=c.getBoundingClientRect();return [e.clientX-r.left,e.clientY-r.top];};
    c.addEventListener('pointerdown',e=>{const [px,py]=nok(e);bas=son={px,py,t:performance.now(),dok:e.pointerType!=='mouse'};try{c.setPointerCapture(e.pointerId);}catch(_){}
      if(this.elde){const [x,y]=this.sah(px,py);const e2=this.elde,m=META[e2.sus];const ust=e2.gy,alt=e2.gy-m.b[3]*this.so;if(Math.abs(x-e2.gx)<.9&&y<ust+.5&&y>alt-.5)this.tasi={dx:e2.x-x,dy:e2.y-y};else this.tasi={dx:0,dy:m.b[3]*this.so*.5+(bas.dok?.45:0)};this._gotur(x,y);this.olay.tut&&this.olay.tut();}});
    c.addEventListener('pointermove',e=>{const [px,py]=nok(e);if(e.pointerType==='mouse'){this.isaret.hx=(px/this.W-.5)*2;this.isaret.hy=(py/this.H-.5)*2;}
      if(!bas){if(e.pointerType==='mouse'){const [x,y]=this.sah(px,py);c.style.cursor=this.elde?'grab':this.susBul(x,y)||this._kedi(x,y)?'pointer':'default';}return;}
      const [x,y]=this.sah(px,py);if(this.elde&&this.tasi){this._gotur(x,y);c.style.cursor='grabbing';}
      else if(this.kure.h){this.kure.av=kis(this.kure.av*.6+(px-son.px)*.055*.4,-5,5);this.kure.a+=(px-son.px)*.0035;}
      else if(son){const vx=(px-son.px)/this.k,kt=agacta(x,y+this.kok);if(kt>=0&&Math.abs(vx)>.01){const T=KAT[kt];T.sv+=kis(vx,-.4,.4)*2.6;if(KAT[kt+1])KAT[kt+1].sv+=vx*.8;if(KAT[kt-1])KAT[kt-1].sv+=vx*.8;for(const s of this.sus)if(Math.hypot(s.x-x,s.y-.4-y)<.9)s.om+=kis(vx,-.4,.4)*9;if(Math.random()<Math.abs(vx)*2.6)this.karTozu(x,y,2);}}
      son={px,py};});
    const bit=e=>{if(!bas)return;const [px,py]=nok(e);const kisa=Math.hypot(px-bas.px,py-bas.py)<9&&performance.now()-bas.t<450;const [x,y]=this.sah(px,py);bas=null;
      if(this.elde&&this.tasi){this.tasi=null;const q=this.uzaklas(this.elde.x,this.elde.y);this.elde.x=q[0];this.elde.y=q[1];this.olay.tasindi&&this.olay.tasindi();return;}
      if(kisa&&e.type==='pointerup')this._dokun(x,y);};
    c.addEventListener('pointerup',bit);c.addEventListener('pointercancel',bit);
  }
  _gotur(x,y){const e=this.elde;[e.x,e.y]=icineCek(x+this.tasi.dx,y+this.tasi.dy);}
  susBul(x,y){if(this.tr.acik>.5||this.cy>14)return null;let en=null,d=.62;for(const s of this.sus){if(s.dus||s.gec>0)continue;const m=META[s.sus]||META.top;const q=Math.hypot(s.x-x,s.y-m.b[3]*this.so*.55-y)/(this.so/.5);if(q<d){d=q;en=s;}}return en;}
  _kedi(x,y){return this.cy<14&&Math.hypot((x-1.35)/.86,(y+.60)/.54)<1&&this.p[8].v>.5;}
  _dokun(x,y){
    if(this.kure.h){let en=null,d=.5;for(const s of this.kure.S){if(s.zz<.2)continue;const p=1/(1-s.zz/10.5),q=Math.hypot(s.x*p-x,GOKY+(s.y-GOKY)*p-y);if(q<d){d=q;en=s;}}if(en){for(const s of this.kure.S){const dx=s.x-en.x,dy=s.y-en.y,L=Math.hypot(dx,dy,s.z-en.z)+.25;if(L<2.4){s.vx+=dx/L*7/L;s.vy+=dy/L*7/L+1;s.vz-=2/L;}}this.pirilti(x,y,14);this.olay.kure&&this.olay.kure();}return;}
    if(this._kedi(x,y)){this.kediUyandir();return;}
    const Z=this.kizak;if(Z.ucus&&Math.hypot((x-Z.x)/1.5,y-Z.yy)<.9){this.pirilti(Z.x,Z.yy,24);for(let i=0;i<3;i++)this.konfeti(Z.x,Z.yy-.2,8);this.olay.kizakDokun&&this.olay.kizakDokun();return;}
    const s=this.susBul(x,y);if(s){s.om+=rnd(5,7)*(x>s.x?-1:1);s.vur=1;this.pirilti(s.x,s.y-.4,10);this.olay.sus&&this.olay.sus(s);return;}
    for(let i=0;i<3;i++){const [,hx,hy,hs]=HEDIYE[i];if(this.p[7].v>.5&&Math.hypot(x-hx,y-hy-.4*hs)<.55){this.hzip=this.hzip||[0,0,0];this.hzip[i]=1;this.konfeti(hx,hy+.6,16);this.olay.hediye&&this.olay.hediye();return;}}
    if(Math.hypot(x,y-7+this.kok)<.75&&this.p[6].v>.5){this.dalga(-1);this.yildizP=1.6;this.pirilti(0,7-this.kok,22);this.olay.yildiz&&this.olay.yildiz();return;}
    const kt=agacta(x,y+this.kok);if(kt>=0&&this.p[kt+1].v>.5){this.silkele(x,1.2,true,kt);this.karTozu(x,y,12);this.olay.agac&&this.olay.agac(kt);return;}
    if(y>5.4&&!this.az){this.fisek(x,y);this.olay.gok&&this.olay.gok();}
  }
  kediUyandir(){this.kedi.uyan=4;for(let i=0;i<6;i++)this.parca.push({t:'kalp',x:1.65+rnd(-.2,.3),y:-.25+rnd(0,.2),vx:rnd(-.25,.35),vy:rnd(.6,1.2),g:-.1,s:rnd(.16,.30),o:rnd(1.2,2),r:[1,.30,.45],su:.6,aci:rnd(-.3,.3)});this.olay.kedi&&this.olay.kedi();}
}
export function kisalt(s,n){const a=[...String(s)];return a.length>n?a.slice(0,n-1).join('')+'…':s;}
export {META};
