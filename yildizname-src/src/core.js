// Gökyüzü hesabı: gezegen konumları (Paul Schlyter yöntemi), yerküreye düşen çizgiler, puanlama
const R=Math.PI/180, sin=x=>Math.sin(x*R), cos=x=>Math.cos(x*R), tan=x=>Math.tan(x*R), at2=(y,x)=>Math.atan2(y,x)/R, asn=x=>Math.asin(Math.max(-1,Math.min(1,x)))/R;
export const mod=(x,m=360)=>((x%m)+m)%m, wrap=x=>mod(x+180)-180;
export const PL=['Güneş','Ay','Merkür','Venüs','Mars','Jüpiter','Satürn','Uranüs','Neptün','Plüton'];
export const BURC=['Koç','Boğa','İkizler','Yengeç','Aslan','Başak','Terazi','Akrep','Yay','Oğlak','Kova','Balık'];
const EL=[0,
 [125.1228,-.0529538083,5.1454,0,318.0634,.1643573223,60.2666,0,.0549,0,115.3654,13.0649929509],
 [48.3313,3.24587e-5,7.0047,5e-8,29.1241,1.01444e-5,.387098,0,.205635,5.59e-10,168.6562,4.0923344368],
 [76.6799,2.4659e-5,3.3946,2.75e-8,54.891,1.38374e-5,.72333,0,.006773,-1.302e-9,48.0052,1.6021302244],
 [49.5574,2.11081e-5,1.8497,-1.78e-8,286.5016,2.92961e-5,1.523688,0,.093405,2.516e-9,18.6021,.5240207766],
 [100.4542,2.76854e-5,1.303,-1.557e-7,273.8777,1.64505e-5,5.20256,0,.048498,4.469e-9,19.895,.0830853001],
 [113.6634,2.3898e-5,2.4886,-1.081e-7,339.3939,2.97661e-5,9.55475,0,.055546,-9.499e-9,316.967,.0334442282],
 [74.0005,1.3978e-5,.7733,1.9e-8,96.6612,3.0565e-5,19.18171,-1.55e-8,.047318,7.45e-9,142.5905,.011725806],
 [131.7806,3.0173e-5,1.77,-2.55e-7,272.8461,-6.027e-6,30.05826,3.313e-8,.008606,2.15e-9,260.2471,.005995147]];
const kep=(M,e)=>{let E=M+e/R*sin(M)*(1+e*cos(M));for(let i=0;i<8;i++)E-=(E-e/R*sin(E)-M)/(1-e*cos(E));return E};
export const jd=ms=>ms/864e5+2440587.5;
export function gok(ms){ // her gezegenin boylamı (lon), sağ açıklığı (ra) ve dik açıklığı (dec)
 const d=jd(ms)-2451543.5, ob=23.4393-3.563e-7*d, ws=282.9404+4.70935e-5*d, es=.016709-1.151e-9*d, Ms=mod(356.047+.9856002585*d);
 const Es=kep(Ms,es), xv=cos(Es)-es, yv=Math.sqrt(1-es*es)*sin(Es), Ls=at2(yv,xv)+ws, rs=Math.hypot(xv,yv), xs=rs*cos(Ls), ys=rs*sin(Ls);
 const Mj=mod(19.895+.0830853001*d), Mt=mod(316.967+.0334442282*d), Mu=mod(142.5905+.011725806*d), out=[];
 const put=(lon,lat)=>{const x=cos(lon)*cos(lat),y=sin(lon)*cos(lat),z=sin(lat),Y=y*cos(ob)-z*sin(ob),Z=y*sin(ob)+z*cos(ob);out.push({lon:mod(lon),ra:mod(at2(Y,x)),dec:asn(Z)})};
 put(Ls,0);
 for(let p=1;p<9;p++){const c=EL[p],N=c[0]+c[1]*d,i=c[2]+c[3]*d,w=c[4]+c[5]*d,a=c[6]+c[7]*d,e=c[8]+c[9]*d,M=mod(c[10]+c[11]*d),E=kep(M,e);
  const x=a*(cos(E)-e),y=a*Math.sqrt(1-e*e)*sin(E),v=at2(y,x),r=Math.hypot(x,y),u=v+w;
  let X=r*(cos(N)*cos(u)-sin(N)*sin(u)*cos(i)),Y=r*(sin(N)*cos(u)+cos(N)*sin(u)*cos(i)),Z=r*sin(u)*sin(i),lon=at2(Y,X),lat=at2(Z,Math.hypot(X,Y));
  if(p===1){const Lm=N+w+M,D=Lm-(Ms+ws),F=Lm-N;
   lon+=-1.274*sin(M-2*D)+.658*sin(2*D)-.186*sin(Ms)-.059*sin(2*M-2*D)-.057*sin(M-2*D+Ms)+.053*sin(M+2*D)+.046*sin(2*D-Ms)+.041*sin(M-Ms)-.035*sin(D)-.031*sin(M+Ms)-.015*sin(2*F-2*D)+.011*sin(M-4*D);
   lat+=-.173*sin(F-2*D)-.055*sin(M-F-2*D)-.046*sin(M+F-2*D)+.033*sin(F+2*D)+.017*sin(2*M+F);put(lon,lat);continue}
  if(p===5)lon+=-.332*sin(2*Mj-5*Mt-67.6)-.056*sin(2*Mj-2*Mt+21)+.042*sin(3*Mj-5*Mt+21)-.036*sin(Mj-2*Mt)+.022*cos(Mj-Mt)+.023*sin(2*Mj-3*Mt+52)-.016*sin(Mj-5*Mt-69);
  if(p===6){lon+=.812*sin(2*Mj-5*Mt-67.6)-.229*cos(2*Mj-4*Mt-2)+.119*sin(Mj-2*Mt-3)+.046*sin(2*Mj-6*Mt-69)+.014*sin(Mj-3*Mt+32);lat+=-.02*cos(2*Mj-4*Mt-2)+.018*sin(2*Mj-6*Mt-49)}
  if(p===7)lon+=.04*sin(Mt-2*Mu+6)+.035*sin(Mt-3*Mu+33)-.015*sin(Mj-Mu+20);
  geo(r,lon,lat)}
 const S=50.03+.033459652*d,P=238.95+.003968789*d;
 geo(40.72+6.68*sin(P)+6.9*cos(P)-1.18*sin(2*P)-.03*cos(2*P)+.15*sin(3*P)-.14*cos(3*P),
  238.9508+.00400703*d-19.799*sin(P)+19.848*cos(P)+.897*sin(2*P)-4.956*cos(2*P)+.61*sin(3*P)+1.211*cos(3*P)-.341*sin(4*P)-.19*cos(4*P)+.128*sin(5*P)-.034*cos(5*P)-.038*sin(6*P)+.031*cos(6*P)+.02*sin(S-P)-.01*cos(S-P),
  -3.9082-5.453*sin(P)-14.975*cos(P)+3.527*sin(2*P)+1.673*cos(2*P)-1.051*sin(3*P)+.328*cos(3*P)+.179*sin(4*P)-.292*cos(4*P)+.019*sin(5*P)+.1*cos(5*P)-.031*sin(6*P)-.026*cos(6*P)+.011*cos(S-P));
 function geo(r,lon,lat){const X=r*cos(lon)*cos(lat)+xs,Y=r*sin(lon)*cos(lat)+ys,Z=r*sin(lat);put(at2(Y,X),at2(Z,Math.hypot(X,Y)))}
 return out}
export const gmst=ms=>mod(280.46061837+360.98564736629*(jd(ms)-2451545));
// Güneş'in verilen boylama döndüğü an (2027 doğum günü haritası)
export function gunesDonusu(lon,ms){let t=ms;for(let i=0;i<8;i++)t+=wrap(lon-gok(t)[0].lon)/.98565*864e5;return t}
// Duvar saatinden evrensel saate; yaz saati geçmişi tarayıcının saat dilimi verisinden gelir
export function utc(y,m,d,h,mi,tz){const t=Date.UTC(y,m-1,d,h,mi);let u=t;
 for(let i=0;i<2;i++){const f={};for(const p of new Intl.DateTimeFormat('en-GB',{timeZone:tz,hourCycle:'h23',year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'numeric',second:'numeric'}).formatToParts(u))f[p.type]=+p.value;
  u=t-(Date.UTC(f.year,f.month-1,f.day,f.hour,f.minute,f.second)-u)}return u}
export const KM=111.195;
export function km(a,b,c,d){return KM*at2(Math.hypot(cos(d)*sin(c-a),cos(b)*sin(d)-sin(b)*cos(d)*cos(c-a)),sin(b)*sin(d)+cos(b)*cos(d)*cos(c-a))}
// açılar: 0 yükselen, 1 alçalan, 2 tepe, 3 dip. Şehrin çizgiye uzaklığı, derece
export function uzak(g,gst,lon,lat){const H=wrap(gst+lon-g.ra),alt=Math.abs(asn(sin(lat)*sin(g.dec)+cos(lat)*cos(g.dec)*cos(H))),mer=Math.abs(asn(cos(lat)*sin(H)));
 return [H<0?alt:99,H>=0?alt:99,Math.abs(H)<90?mer:99,Math.abs(H)>90?mer:99]}
export function cizgi(g,gst,a){const L=g.ra-gst,o=[];
 if(a>1){for(let y=-84;y<=84;y+=4)o.push([wrap(L+(a===3?180:0)),y]);return o}
 for(let t=0;t<=180;t+=3){const b=a===1?t:-t,la=asn(cos(g.dec)*cos(b)),lo=L+at2(sin(b)*cos(g.dec),-sin(g.dec)*sin(la));o.push([wrap(lo),la])}return o}
export const NIYET={
 ask:{3:[.9,1,.4,.7],1:[.3,.7,.1,.5],5:[.3,.7,.1,.3],0:[.2,.5,0,.2],4:[.3,.2,0,0]},
 is:{0:[.4,.1,1,0],5:[.4,.3,1,.1],2:[.2,.2,.7,0],6:[0,0,.9,0],4:[.2,0,.8,0],9:[.1,0,.8,0],3:[.1,.1,.6,0]},
 huzur:{1:[.4,.3,0,1],3:[.4,.4,0,.9],5:[.3,.3,0,.9],0:[.1,.1,0,.6],8:[0,0,0,.6]},
 yeni:{5:[1,.4,.5,.2],0:[.9,.1,.5,.1],7:[.9,.2,.7,.2],4:[.8,0,.3,0],9:[.7,0,.3,.2],2:[.4,.1,.1,0],3:[.4,.1,.1,0]},
 ilham:{8:[.9,.2,.8,.5],2:[.8,.3,.5,.5],3:[.6,.2,.7,.3],1:[.3,.1,.6,.4],7:[.5,.1,.8,.1],0:[.4,0,.3,0]}};
const TEMEL=[.3,.25,.2,.35,-.35,.4,-.7,-.12,-.12,-.5], KOTU=[0,0,0,0,-.7,0,-1,-.4,-.4,-.8];
export const GECIS=[[0,2600],[2600,8000],[8000,3e4]];
const gs=(d,s)=>Math.exp(-((d/s)**2));
export function hesapla(CT,dogum,cev,yil=2027){ // cev: niyet, pencere, iklim, tempo, yol
 const N=gok(dogum),ng=gmst(dogum),B=new Date(dogum),sr=gunesDonusu(N[0].lon,Date.UTC(yil,B.getUTCMonth(),B.getUTCDate(),12)),S=gok(sr),sg=gmst(sr),W=NIYET[cev.niyet];
 const L=CT.map((c,ix)=>{const[,,lon,lat,w,k,p]=c;let n=0,bad=0,s=0,bn={v:0},bb={v:0},bs={v:0};
  for(let q=0;q<10;q++){const u=uzak(N[q],ng,lon,lat),v=uzak(S[q],sg,lon,lat);
   for(let a=0;a<4;a++){const nw=W[q]?.[a]||0,g=nw>.3?Math.max(0,TEMEL[q])+nw:TEMEL[q]+nw;
    if(u[a]<15){const x=g*gs(u[a],5.5);n+=x;if(x>bn.v)bn={v:x,p:q,a,km:u[a]*KM};const y=-KOTU[q]*gs(u[a],4.5);bad+=y;if(y>bb.v)bb={v:y,p:q,a,km:u[a]*KM}}
    if(v[a]<15){const x=g*gs(v[a],5);s+=x;if(x>bs.v)bs={v:x,p:q,a,km:v[a]*KM}}}}
  const sc=.3+.7*cos(lat);n*=sc;s*=sc;bad*=sc; // kutuplara doğru çizgiler sıklaşır, dengele
  const uz=km(28.97,41.01,lon,lat);
  const t=[w.includes(cev.pencere)?1:0,k.includes(cev.iklim)?1:k==='b'||cev.iklim==='b'?.35:0,p===+cev.tempo?1:Math.abs(p-cev.tempo)===1?.35:0,cev.yol==='x'?1:uz>=GECIS[cev.yol][0]&&uz<GECIS[cev.yol][1]?1:0];
  return {ix,c,n,s,bad,bn,bb,bs,uz,t,tt:t[0]*1.1+t[1]+t[2]*.9+t[3]*1.2}});
 const nm=f=>{const o=L.map(f).sort((a,b)=>a-b),lo=o[0],hi=o[o.length-1];return x=>(f(x)-lo)/(hi-lo||1)},fn=nm(x=>x.n),fs=nm(x=>x.s);
 for(const x of L)x.puan=.38*fn(x)+.12*fs(x)+.5*x.tt/4.2+(x.c[8]||0)/1000;
 const ok=L.filter(x=>x.bn.v>.25&&x.bn.km<900).sort((a,b)=>b.puan-a.puan),top=[ok[0]];
 const far=(x,l,d)=>l.every(y=>x.c[1]!==y.c[1]&&km(x.c[2],x.c[3],y.c[2],y.c[3])>d);
 for(const x of ok){if(top.length>3)break;if(far(x,top,900))top.push(x)}
 const kac=L.filter(x=>x.c[6]>1&&x.c[0]!=='Medine'&&x.bb.v>.2&&far(x,top,1200)).sort((a,b)=>(b.bad-.5*b.n)-(a.bad-.5*a.n))[0];
 return {N,ng,S,sg,sr,top,kac}}
