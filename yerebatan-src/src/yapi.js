// Sarnıcın geometrisi. Ölçüler metre, y=0 taban döşemesi.
import * as T from 'three';
import {P,LIN,WIN,WL,colX,rowZ} from './isik.js';

export const KEMER_Y=7.5, KEMER_ALT=8.8, TEPE=9.6, BAS_Y=6.7, YARIM=0.6, GERGI_Y=7.62;
export const MEDUSA=[[28,3],[28,4]], GOZYASI=[18,7];
const rnd=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s);};

export function birlestir(L){ // uv ve normal korunur
  let n=0; const G=L.map(g=>{const q=g.index?g.toNonIndexed():g; n+=q.attributes.position.count; return q;});
  const p=new Float32Array(n*3),m=new Float32Array(n*3),u=new Float32Array(n*2); let o=0;
  for(const g of G){const c=g.attributes.position.count; p.set(g.attributes.position.array.subarray(0,c*3),o*3); m.set(g.attributes.normal.array.subarray(0,c*3),o*3); if(g.attributes.uv) u.set(g.attributes.uv.array.subarray(0,c*2),o*2); o+=c;}
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(p,3)); g.setAttribute('normal',new T.BufferAttribute(m,3)); g.setAttribute('uv',new T.BufferAttribute(u,2)); return g;}
function yuzey(nu,nv,f,ters=false){ const p=[],u=[],x=[];
  for(let i=0;i<=nu;i++)for(let j=0;j<=nv;j++){const a=f(i/nu,j/nv); p.push(a[0],a[1],a[2]); u.push(a[3]??i/nu,a[4]??j/nv);}
  for(let i=0;i<nu;i++)for(let j=0;j<nv;j++){const a=i*(nv+1)+j,b=a+nv+1; ters?x.push(a,b,a+1,b,b+1,a+1):x.push(a,a+1,b,b,a+1,b+1);}
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.Float32BufferAttribute(p,3)); g.setAttribute('uv',new T.Float32BufferAttribute(u,2)); g.setIndex(x); g.computeVertexNormals(); return g;}
// daireden kareye geçen halka: us=2 daire, büyük us kare
function halka(prof,seg=32){ return yuzey(prof.length-1,seg,(a,b)=>{const [y,r,us]=prof[Math.round(a*(prof.length-1))],t=b*Math.PI*2,c=Math.cos(t),s=Math.sin(t),k=r/Math.pow(Math.pow(Math.abs(c),us)+Math.pow(Math.abs(s),us),1/us); return [c*k,y,s*k,b*3,y*.8];},true);}
const kutu=(w,h,d,x,y,z)=>{const g=new T.BoxGeometry(w,h,d); g.translate(x,y+h/2,z); return g;};

/* ---- sütun parçaları ---- */
export function govde(alt,ust=BAS_Y){ const R=.40,r=.355,N=3; // hafif daralan gövde, üstte bilezik
  const pr=[[alt,R+.045],[alt+.10,R+.04],[alt+.14,R]]; for(let i=1;i<=N;i++) pr.push([alt+.14+(ust-.16-alt-.14)*i/N,R+(r-R)*i/N]); pr.push([ust-.13,r+.035],[ust-.05,r+.035],[ust,r+.01]);
  return yuzey(pr.length-1,24,(a,b)=>{const [y,q]=pr[Math.round(a*(pr.length-1))],t=b*Math.PI*2; return [Math.cos(t)*q,y,Math.sin(t)*q,b*2,y/2.45];},true);}
export const KAIDE=[
  {ust:1.28,g:()=>birlestir([kutu(1.30,.16,1.30,0,.44,0),kutu(1.16,.52,1.16,0,.60,0),kutu(1.24,.07,1.24,0,1.12,0),kutu(1.10,.09,1.10,0,1.19,0),kutu(1.42,.44,1.42,0,0,0)])},
  {ust:1.22,g:()=>birlestir([kutu(1.42,.62,1.42,0,0,0),kutu(1.18,.16,1.18,0,.62,0),halka([[.78,.56,2],[.84,.61,2],[.91,.60,2],[.95,.52,2],[1.0,.46,2],[1.05,.47,2],[1.10,.52,2],[1.16,.51,2],[1.20,.45,2],[1.22,.42,2]])])},
  {ust:.74,g:()=>birlestir([kutu(1.36,.74,1.36,0,0,0)])},
  {ust:1.18,g:()=>birlestir([kutu(1.40,.60,1.40,0,0,0),halka([[.60,.66,9],[.80,.63,7],[.98,.56,4],[1.10,.49,2.6],[1.18,.45,2]])])}];
export function yastik(){ return birlestir([halka([[BAS_Y,.38,2],[BAS_Y+.06,.42,2.1],[BAS_Y+.18,.50,2.5],[BAS_Y+.34,.575,3.4],[BAS_Y+.48,.62,5.5],[BAS_Y+.58,.64,9],[KEMER_Y,.655,14]]),kutu(1.3,.01,1.3,0,KEMER_Y-.01,0)]);}
export function korint(){ // iki sıra akantus, köşe volütleri, içbükey abaküs, üstte yastık taşı
  const L=[],A=BAS_Y,H=.56;
  L.push(halka([[A,.37,2],[A+.05,.375,2],[A+H*.55,.40,2],[A+H*.9,.47,2.6],[A+H,.50,3]],24));
  const yaprak=(t,y,h,w,r0,cik)=>L.push(yuzey(8,6,(a,b)=>{const s=(b-.5)*2,kiv=a>.72?(a-.72)/.28:0; const en=w*(1-.55*Math.pow(a,2.2))*(1+.16*Math.sin(a*19)),r=r0+cik*Math.pow(a,2.4)+.035*(1-s*s)-.05*kiv*kiv, yy=y+h*(a-.34*kiv*kiv), q=t+s*en/r; return [Math.cos(q)*r,yy,Math.sin(q)*r,b,a];}));
  for(let i=0;i<8;i++){ yaprak(i/8*Math.PI*2,A+.03,.25,.125,.375,.10); yaprak((i+.5)/8*Math.PI*2,A+.10,.34,.13,.385,.15);}
  for(let i=0;i<4;i++){const t=(i+.5)/4*Math.PI*2, g=new T.TorusGeometry(.055,.026,6,12); g.rotateY(-t); g.translate(Math.cos(t)*.63,A+H-.05,Math.sin(t)*.63); L.push(g); yaprak(t,A+.24,.30,.07,.40,.24);}
  L.push(halka([[A+H,.50,3.2],[A+H+.02,.57,7],[A+H+.10,.585,9],[A+H+.12,.55,9],[A+H+.15,.58,10],[KEMER_Y,.655,14]],32)); return birlestir(L);}

/* ---- üst örtü ---- */
const E=(u,y0,h)=>y0+h*Math.sqrt(Math.max(0,1-u*u));
export function kemer(n=22){ // birim uzunluk (x -1..1), genişlik z -1..1
  const R=KEMER_ALT-KEMER_Y,L=[]; const u=i=>-Math.cos(i*Math.PI);
  L.push(yuzey(n,2,(a,b)=>{const x=u(a); return [x,E(x,KEMER_Y,R),(b*2-1),a*2.1,b*.62];}));
  for(const s of [-1,1]) L.push(yuzey(n,3,(a,b)=>{const x=u(a),y0=E(x,KEMER_Y,R),y1=E(x,KEMER_Y+.24,TEPE-.55-KEMER_Y-.24)+.02; return [x,y0+(y1-y0)*b,s,a*2.6,.62+b*.36];},s>0));
  return birlestir(L);}
export function tonoz(n=24){ const y0=KEMER_Y+.24,a=TEPE-.55-y0; return yuzey(n,n,(i,j)=>{const u=-Math.cos(i*Math.PI),v=-Math.cos(j*Math.PI),f=Math.sqrt(1-u*u),g=Math.sqrt(1-v*v); return [u,y0+a*(f+g-f*g)+.55*f*g,v,(u+1)/2,(v+1)/2];});}

/* ---- gözyaşı sütunu: oyma gerçek yükseklik olarak işlenir ---- */
function oyma(a,y){ const NC=6,PY=.62,W=2*Math.PI*.40/NC; let k=a*NC, s=0; const c0=Math.floor(k+.5);
  let h=0; const sm=(e0,e1,x)=>{x=Math.min(1,Math.max(0,(x-e0)/(e1-e0)));return x*x*(3-2*x);}, cizgi=(d,w)=>1-sm(w*.45,w,Math.abs(d));
  for(const c of [c0-1,c0,c0+1]){ const kay=((c%2)+2)%2*.5, dx=(k-c)*W, r0=Math.floor(y/PY-kay+.5);
    for(const r of [r0,r0+1]){ const dy=y-(r+kay)*PY, R=.108; const d=Math.hypot(dx,dy);
      const uc=dy<0?Math.max(0,1+dy/(R*1.75)):1, dam=dy<0?Math.abs(dx)-R*Math.pow(uc,.72):d-R; // aşağı doğru sivrilen damla
      if(dy>-R*1.8&&dam<0) h-=.020*sm(0,-.02,dam);
      if(dy>-R*1.85) h+=.018*cizgi(dam-.008,.024);
      h+=.015*cizgi(d-.055,.016)+.017*cizgi(d-.02,.018)*(d<.05?1:0);
      if(dy>-.02) h+=.020*cizgi(d-R-.048,.026)*sm(-.02,.05,dy);
      if(dy<-R*1.7&&dy>-PY+R+.05) h+=.013*cizgi(dx,.024);}
    const dal=(k-c-.5)*W-.045*Math.sin((y/PY)*Math.PI*2+(((c%2)+2)%2)*Math.PI); h+=.017*cizgi(dal,.026);} return h;}
export function gozyasi(alt){ const na=216,ny=520; return yuzey(ny,na,(a,b)=>{const y=alt+(BAS_Y-alt)*a,t=b*Math.PI*2,r=.40-.03*a+oyma(b,y); return [Math.cos(t)*r,y,Math.sin(t)*r,b*2,y/2.45];},true);}

/* ---- örnekleme listeleri ---- */
export function dizilim(){ const S=[]; for(let r=0;r<12;r++)for(let c=1;c<=28;c++){const h=rnd(c,r),q=rnd(c+31,r+17); const ozel=MEDUSA.some(m=>m[0]===c&&m[1]===r)?'medusa':(c===GOZYASI[0]&&r===GOZYASI[1]?'goz':null);
    S.push({c,r,x:colX(c),z:rowZ(r),ozel,korint:h<.29,kaide:Math.floor(q*4),puruz:rnd(c+5,r+3)<.33,h,q,don:Math.floor(rnd(c+9,r+2)*4)*Math.PI/2});} return S;}
export const XE=[-LIN,...Array.from({length:28},(_,i)=>colX(i+1)),LIN], ZE=[-WIN,...Array.from({length:12},(_,i)=>rowZ(i)),WIN];
export function gozler(){ const K=[],V=[]; const ic=(A,i)=>{const a=A[i]+(i===0?0:YARIM),b=A[i+1]-(i===A.length-2?0:YARIM);return [(a+b)/2,(b-a)/2];};
  for(let r=0;r<12;r++)for(let i=0;i<29;i++){const [m,h]=ic(XE,i);K.push({x:m,z:rowZ(r),s:h,don:0});}
  for(let c=1;c<=28;c++)for(let j=0;j<13;j++){const [m,h]=ic(ZE,j);K.push({x:colX(c),z:m,s:h,don:1});}
  for(let i=0;i<29;i++)for(let j=0;j<13;j++){const [mx,hx]=ic(XE,i),[mz,hz]=ic(ZE,j);V.push({x:mx,z:mz,sx:hx,sz:hz});} return {K,V};}

/* ---- yürüyüş yolu ---- güzergâh fotoğraflardan ve eski sayfadaki plandan, yaklaşık */
export const YOL_Y=.86, KURU={x0:63.95,x1:LIN,z0:rowZ(2.5),z1:rowZ(4.5)};
const e=1.35, bx=c=>colX(c), bz=r=>rowZ(r);
export const YOL=[ [-LIN,-WIN+.0,bx(2.5)+e,bz(1.5)], [bx(1.5)-e,bz(1.5)-.5,bx(2.5)+e,bz(9.5)],            // giriş alanı ve bağlantı
  [bx(2.5),bz(5.5)-e,bx(27.5)+e,bz(5.5)+e], [bx(2.5),bz(8.5)-e,bx(18.5)+e,bz(8.5)+e],                         // ana yol, dönüş yolu
  [bx(18.5)-e,bz(5.5),bx(18.5)+e,bz(8.5)+e], [bx(16.5)-e,bz(5.5),bx(16.5)+e,bz(8.5)+e],                        // gözyaşı sütununun iki yanı
  [bx(10.5)-e,bz(5.5),bx(10.5)+e,bz(8.5)], [61.85,bz(1.9),63.95,bz(5.5)+e], [63.9,-10.65,LIN-.15,-8.85],                          // ara bağlantı, Medusa önü
  [63.9,bz(4.5)+.1,LIN-.15,bz(5.5)+e], [-LIN,bz(8.5)-e,bx(1.5),bz(9.5)] ];                                 // Medusa yanı, çıkış
export function kenarlar(){ const X=[...new Set(YOL.flatMap(r=>[r[0],r[2]]))].sort((a,b)=>a-b),Z=[...new Set(YOL.flatMap(r=>[r[1],r[3]]))].sort((a,b)=>a-b);
  const ic=(i,j)=>{if(i<0||j<0||i>=X.length-1||j>=Z.length-1)return false;const x=(X[i]+X[i+1])/2,z=(Z[j]+Z[j+1])/2;return YOL.some(r=>x>r[0]&&x<r[2]&&z>r[1]&&z<r[3]);};
  const L=[]; for(let i=0;i<X.length;i++)for(let j=0;j<Z.length-1;j++)if(ic(i-1,j)!==ic(i,j))L.push([X[i],Z[j],X[i],Z[j+1]]);
  for(let j=0;j<Z.length;j++)for(let i=0;i<X.length-1;i++)if(ic(i,j-1)!==ic(i,j))L.push([X[i],Z[j],X[i+1],Z[j]]);
  const H=[]; for(let i=0;i<X.length-1;i++)for(let j=0;j<Z.length-1;j++)if(ic(i,j))H.push([X[i],Z[j],X[i+1],Z[j+1]]);
  return {kenar:L.filter(k=>!(Math.abs(k[0])>LIN-.3&&k[0]===k[2])&&!(Math.abs(k[1])>WIN-.3&&k[1]===k[3])),hucre:H};}
export const yoldaMi=(x,z,p=.32)=>{ // yol birleşiminin içi; sütunların çevresi kapalı
  const K=[[p,0],[-p,0],[0,p],[0,-p]]; if(!K.every(([a,b])=>YOL.some(r=>x+a>r[0]&&x+a<r[2]&&z+b>r[1]&&z+b<r[3]))) return false;
  const c=Math.round(x/P+14.5),r=Math.round(z/P+5.5); if(c>=1&&c<=28&&r>=0&&r<=11&&Math.max(Math.abs(x-colX(c)),Math.abs(z-rowZ(r)))<.78+p) return false; if(x<-LIN+2.1+p&&z>-28.4-p&&z<-14.5+p) return false; /* merdivenin içi */ return Math.abs(x)<LIN-p&&Math.abs(z)<WIN-p;};
export {kutu,yuzey,halka,rnd};
