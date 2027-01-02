import {geoOrthographic,geoPath} from 'd3-geo';
import {cizgi,BURC} from './core.js';
export const GL=['M12 4a8 8 0 1 0 0 16a8 8 0 1 0 0-16zM12 11.9v.2','M15.5 4.5A8 8 0 1 0 15.5 19.5A9.5 9.5 0 0 1 15.5 4.5z','M12 6a4 4 0 1 0 0 8a4 4 0 1 0 0-8zM12 14v7M9 18h6M8 2.5a4 3.5 0 0 0 8 0','M12 3.5a5 5 0 1 0 0 10a5 5 0 1 0 0-10zM12 13.5v8M8.5 17.5h7','M10 8.5a5.5 5.5 0 1 0 0 11a5.5 5.5 0 1 0 0-11zM14 10l6-6M15 4h5v5','M6 6.5c1-3 7-3.5 7 1.5c0 4-4 6.5-7.5 7.5h14M16 3.5v17','M8 3v12M5 6h7M8 11c2-3 8-3 8 1.5c0 3-3 4-2.5 7c.3 1.5 2 1.5 3 .5','M6 3v9M18 3v9M6 7.5h12M12 3v12M12 15.3a2.7 2.7 0 1 0 0 5.4a2.7 2.7 0 1 0 0-5.4z','M5 4v4a7 7 0 0 0 14 0V4M12 3v18M8.5 17.5h7','M8 21V3h5a4.5 4.5 0 0 1 0 9H8M8 21h8'];
const R=Math.PI/180, C={koyu:'#101a66',lapis:'#1b2b94',acik:'#3b56d6',fil:'#f6efdd',golge:'#8ea3ec',mercan:'#ff6b47',turkuaz:'#35c9c1'};
let gp;const glyph=i=>(gp??=GL.map(d=>new Path2D(d)))[i];
export const cizgiler=(N,g)=>N.map(p=>[0,1,2,3].map(a=>({type:'LineString',coordinates:cizgi(p,g,a)})));
let yild;const yildizlar=()=>{if(yild)return yild;let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;return yild=Array.from({length:190},()=>[r(),r(),r()**3,r()])};
// o: w,h,cx,cy,r,rot,halka,N,hat,ac(0-10),vurgu:[{p,a,renk,kesik}],pin:[{lon,lat,ad,tip}],kara,zaman
export function ciz(x,o){
 const {w,h,cx,cy,r,rot}=o, pr=geoOrthographic().scale(r).translate([cx,cy]).rotate([-rot[0],-rot[1]]).clipAngle(90).precision(.7), yol=(g,q=0)=>{const p=new Path2D();geoPath(pr.precision(q),p)(g);return p};
 x.clearRect(0,0,w,h);
 let g=x.createRadialGradient(cx,cy,r*.9,cx,cy,r*1.42);g.addColorStop(0,'rgba(74,104,240,.6)');g.addColorStop(1,'rgba(27,43,148,0)');x.fillStyle=g;x.fillRect(0,0,w,h);
 const k=Math.max(1,w/520);
 for(const[a,b,c,d]of yildizlar()){const X=a*w,Y=b*h,z=(.6+c*2.6)*k,al=.35+.5*Math.abs(Math.sin(d*9+(o.zaman||0)*.0006*(1+d)));x.globalAlpha=al;x.fillStyle=C.fil;x.beginPath();
  if(c>.25){x.moveTo(X,Y-z*2.2);x.quadraticCurveTo(X,Y,X+z*2.2,Y);x.quadraticCurveTo(X,Y,X,Y+z*2.2);x.quadraticCurveTo(X,Y,X-z*2.2,Y);x.quadraticCurveTo(X,Y,X,Y-z*2.2)}else x.arc(X,Y,z,0,7);x.fill()}
 x.globalAlpha=1;
 // usturlap halkası
 const a1=r*1.07,a2=r*1.225,hd=(o.halka||0)*R;
 x.beginPath();x.arc(cx,cy,a2,0,7);x.arc(cx,cy,a1,7,0,true);x.fillStyle='rgba(16,26,102,.95)';x.fill('evenodd');
 x.strokeStyle=C.fil;x.lineWidth=Math.max(1,r*.006);for(const q of[a1,a2]){x.beginPath();x.arc(cx,cy,q,0,7);x.globalAlpha=q===a1?.5:.9;x.stroke()}
 x.beginPath();for(let i=0;i<72;i++){const t=-i*5*R+hd,l=i%6?.02:.155,c=Math.cos(t),s=Math.sin(t);x.moveTo(cx+c*a2,cy+s*a2);x.lineTo(cx+c*(a2-r*l),cy+s*(a2-r*l))}x.globalAlpha=.6;x.stroke();x.globalAlpha=1;
 const fs=Math.max(11,r*.078);x.font=`${fs}px Marcellus, Georgia, serif`;x.fillStyle=C.fil;x.textAlign='center';x.textBaseline='middle';
 BURC.forEach((b,i)=>{const m=-(i*30+15)*R+hd,alt=Math.sin(m)>.15,rr=(a1+a2)/2-r*.004,hz=[...b].map(c=>x.measureText(c).width*1.06),T=hz.reduce((p,q)=>p+q,0);let t=-T/2;[...b].forEach((c,j)=>{const an=m+(alt?-1:1)*(t+hz[j]/2)/rr;t+=hz[j];x.save();x.translate(cx+Math.cos(an)*rr,cy+Math.sin(an)*rr);x.rotate(an+(alt?-1:1)*Math.PI/2);x.fillText(c,0,0);x.restore()})});
 // küre
 g=x.createRadialGradient(cx-r*.38,cy-r*.42,r*.05,cx,cy,r*1.02);g.addColorStop(0,'#5573ee');g.addColorStop(.55,'#2f48c0');g.addColorStop(1,'#16237f');
 x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
 const kara=yol(o.kara,0);x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();
 x.translate(r*.014,r*.018);x.fillStyle='rgba(13,21,88,.55)';x.fill(kara);x.translate(-r*.014,-r*.018);
 g=x.createLinearGradient(cx-r*.7,cy-r*.8,cx+r*.75,cy+r*.8);g.addColorStop(0,'#fff8e6');g.addColorStop(.5,'#efe6d2');g.addColorStop(1,C.golge);x.fillStyle=g;x.fill(kara);
 g=x.createRadialGradient(cx-r*.42,cy-r*.46,r*.55,cx-r*.2,cy-r*.22,r*1.42);g.addColorStop(0,'rgba(15,23,98,0)');g.addColorStop(1,'rgba(15,23,98,.8)');x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r);
 x.restore();
 // çizgiler
 x.lineCap='round';x.lineJoin='round';
 const par=(l,t)=>t>=1?l:{type:'LineString',coordinates:l.coordinates.slice(0,Math.max(2,Math.ceil(l.coordinates.length*t)))};
 if(o.hat){const ac=o.ac??10,sol=o.vurgu?.length?.3:.62;o.hat.forEach((L,p)=>{const t=Math.max(0,Math.min(1,ac-p));if(!t)return;const q=yol({type:'GeometryCollection',geometries:L.map(l=>par(l,t))});x.globalAlpha=sol*(.4+.6*t);x.strokeStyle='#5b78f5';x.lineWidth=Math.max(1,r*.0075);x.stroke(q);if(t<1){x.globalAlpha=1-t;x.strokeStyle=C.mercan;x.lineWidth=r*.014;x.stroke(q)}});x.globalAlpha=1;
  for(const v of[...(o.vurgu||[])].reverse()){const q=yol(o.hat[v.p][v.a]);x.setLineDash(v.kesik?[r*.03,r*.035]:[]);x.strokeStyle='rgba(16,26,102,.5)';x.lineWidth=r*(v.ana?.034:.024);x.stroke(q);x.strokeStyle=C[v.renk];x.lineWidth=r*(v.ana?.019:.012);x.stroke(q)}x.setLineDash([])}
 // gezegenler halkanın dışında
 if(o.N){const ac=o.ac??10,y=o.N.map((n,p)=>({p,t:n.lon,u:n.lon})).sort((a,b)=>a.t-b.t);for(let i=0;i<80;i++)y.forEach((a,j)=>{const b=y[(j+1)%10],d=b.u-a.u+(j===9?360:0);if(d<12.5){a.u-=(12.5-d)/2;b.u+=(12.5-d)/2}});
  for(const{p,t,u}of y){const s=Math.max(0,Math.min(1,ac-p));if(!s)continue;const a=-t*R+hd,b=-u*R+hd,q=r*1.335,d=r*.072;x.globalAlpha=s;x.strokeStyle=C.fil;x.lineWidth=Math.max(1,r*.006);x.beginPath();x.moveTo(cx+Math.cos(a)*a2,cy+Math.sin(a)*a2);x.lineTo(cx+Math.cos(b)*(q-d),cy+Math.sin(b)*(q-d));x.stroke();
   const on=o.vurgu?.[0]?.p===p;x.fillStyle=on?C.mercan:C.fil;x.beginPath();x.arc(cx+Math.cos(b)*q,cy+Math.sin(b)*q,d*(on?1.15:1),0,7);x.fill();x.save();const z=d*1.35/24;x.translate(cx+Math.cos(b)*q-12*z,cy+Math.sin(b)*q-12*z);x.scale(z,z);x.strokeStyle=C.koyu;x.lineWidth=2.1;x.stroke(glyph(p));x.restore()}x.globalAlpha=1}
 // şehirler: önce etiket yerleri, sonra çizim (ana şehir en üstte)
 const P=(o.pin||[]).map(p=>{const c=Math.sin(p.lat*R)*Math.sin(rot[1]*R)+Math.cos(p.lat*R)*Math.cos(rot[1]*R)*Math.cos((p.lon-rot[0])*R),[X,Y]=pr([p.lon,p.lat])||[0,0],ana=p.tip==='ana';return{p,c,X,Y,ana,d:r*(ana?.034:.021),f:Math.max(ana?17:13,r*(ana?.13:.08))}}).filter(q=>q.c>.16),dolu=P.map(q=>[q.X-q.d*1.5,q.Y-q.d*1.5,q.X+q.d*1.5,q.Y+q.d*1.5]);
 const ic=(L,T,a,b)=>Math.max(0,4-L)+Math.max(0,L+a-w+4)+Math.max(0,4-T)+Math.max(0,T+b-h+4);
 for(const q of P){x.font=`${q.f}px Marcellus, Georgia, serif`;const a=q.a=x.measureText(q.p.ad).width+q.f*.9,b=q.b=q.f*1.5,g=q.d*1.9,{X,Y}=q;let en=1e9;
  for(const[L,T,c]of[[X+g,Y-b/2,0],[X-g-a,Y-b/2,1],[X-a/2,Y+g,2],[X-a/2,Y-g-b,2],[X+g*.6,Y+g*.6,3],[X+g*.6,Y-g*.6-b,3],[X-g*.6-a,Y+g*.6,3],[X-g*.6-a,Y-g*.6-b,3],[X+g,Y+b,4],[X-g-a,Y+b,4]]){const s=c+ic(L,T,a,b)*3+dolu.reduce((t,z)=>t+Math.max(0,Math.min(L+a,z[2])-Math.max(L,z[0]))*Math.max(0,Math.min(T+b,z[3])-Math.max(T,z[1])),0);if(s<en){en=s;q.L=L;q.T=T}}
  dolu.push([q.L,q.T,q.L+a,q.T+b])}
 for(const{p,c,X,Y,ana,d,f,L,T,a,b}of P.reverse()){const al=Math.min(1,(c-.16)*9);x.globalAlpha=al;
  if(ana){const n=((o.zaman||0)%2400)/2400;x.globalAlpha=al*(1-n)*.8;x.strokeStyle=C.mercan;x.lineWidth=r*.01;x.beginPath();x.arc(X,Y,d+n*r*.13,0,7);x.stroke();x.globalAlpha=al}
  x.fillStyle=C.koyu;x.beginPath();x.arc(X,Y,d*1.55,0,7);x.fill();x.fillStyle=ana?C.mercan:p.tip==='kac'?C.koyu:C.turkuaz;x.beginPath();x.arc(X,Y,d,0,7);x.fill();
  if(p.tip==='kac'){x.strokeStyle=C.mercan;x.lineWidth=r*.013;x.beginPath();x.moveTo(X-d*.7,Y-d*.7);x.lineTo(X+d*.7,Y+d*.7);x.moveTo(X+d*.7,Y-d*.7);x.lineTo(X-d*.7,Y+d*.7);x.stroke()}
  x.fillStyle=ana?C.mercan:C.koyu;x.beginPath();x.roundRect(L,T,a,b,b/2);x.fill();x.font=`${f}px Marcellus, Georgia, serif`;x.fillStyle=ana?C.koyu:C.fil;x.textAlign='left';x.textBaseline='middle';x.fillText(p.ad,L+f*.45,T+b*.54);x.textAlign='center'}
 x.globalAlpha=1}
