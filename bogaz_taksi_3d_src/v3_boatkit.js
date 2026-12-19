/* ================= Tekne yapım takımı =================
   Bütün oyuncu tekneleri bu parçalarla kurulur (tipler v3_boattypes.js içinde).
   - mkHull2: gövde. Omurga–çene–küpeşte kesitli (sert çene) ya da yuvarlak karinalı (ahşap); ayna kıç ya da sivri kıç.
   - house3: yuvarlak köşeli halkalardan kamara (gövde + saydam cam kuşağı + dikmeler + saçaklı çatı). shield3: açık teknelerin ön camı.
   - BKit: bir tekne için parça takımı (kuşak, küpeşte, güverte, korkuluk, usturmaça, sıralar, motor…).
   Aynı malzemeli parçalar tek ağda birleşir (Kit3); ayrıntı artsa da çizim çağrısı azalır.
   DİKKAT: bu dosya makeV3 içine gömülür; buradaki bir ad 2B oyunun aynı adlı değişkenini gölgeler (rp, cap gibi adlar kullanılamaz). */
const TAXI_TQ='#1fd0d4'; // başlangıç teknesinin rengi (3B'de sarı değil turkuaz)
const PM2={},mat2=(k,mk)=>PM2[k]||(PM2[k]=mk());
const CABGL=()=>mat2('cabgl',()=>new THREE.MeshStandardMaterial({color:'#0a1d28',roughness:.05,metalness:.5,transparent:true,opacity:.74,envMapIntensity:1.7}));
const lamb=c=>mat2('lm'+c,()=>new THREE.MeshLambertMaterial({color:c}));
const basicM=c=>mat2('bs'+c,()=>new THREE.MeshBasicMaterial({color:c}));
const teakTex=()=>BTEX.teak||(BTEX.teak=(()=>{const t=canvasTex(64,64,x=>{x.fillStyle='#fff';x.fillRect(0,0,64,64);x.fillStyle='rgba(60,35,12,.32)';for(let y=0;y<64;y+=8)x.fillRect(0,y,64,1.5)});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})());
const teakM=c=>mat2('teak'+c,()=>new THREE.MeshStandardMaterial({color:new THREE.Color(c).multiplyScalar(.84),roughness:.72,map:teakTex()}));
const TXF=px=>'800 '+px+'px Archivo,"Bricolage Grotesque",system-ui,sans-serif';
function textTex(key,w,h,draw){if(BTEX[key])return BTEX[key];const t=BTEX[key]=canvasTex(w,h,draw);
  try{const f='800 20px Archivo';if(document.fonts&&!document.fonts.check(f))document.fonts.load(f).then(()=>{const c=t.image.getContext('2d');c.setTransform(1,0,0,1,0,0);draw(c,w,h);t.needsUpdate=true}).catch(()=>{})}catch(_){}return t}
// tek satır yazı (saydam zemin)
const wordTex=(txt,col,px=54)=>textTex('w|'+txt+col+px,256,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.font=TXF(px);x.textAlign='center';x.textBaseline='middle';x.fillStyle=col;x.fillText(txt,w/2,h/2+3)});
const wordM=(txt,col,px)=>mat2('w|'+txt+col+(px||54),()=>new THREE.MeshStandardMaterial({map:wordTex(txt,col,px),transparent:true,depthWrite:false,roughness:.4}));
const geoOf=(p,i,u)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));if(u)g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(i);g.computeVertexNormals();return g};
function mergeGeos(L){let nv=0,ni=0;for(const g of L){nv+=g.attributes.position.count;ni+=g.index?g.index.count:g.attributes.position.count}
  const P=new Float32Array(nv*3),N=new Float32Array(nv*3),U=new Float32Array(nv*2),I=new(nv>65535?Uint32Array:Uint16Array)(ni);let vo=0,io=0;
  for(const g of L){const a=g.attributes,c=a.position.count;P.set(a.position.array.subarray(0,c*3),vo*3);if(a.normal)N.set(a.normal.array.subarray(0,c*3),vo*3);if(a.uv)U.set(a.uv.array.subarray(0,c*2),vo*2);
    if(g.index){const q=g.index.array;for(let k=0;k<q.length;k++)I[io++]=q[k]+vo}else for(let k=0;k<c;k++)I[io++]=k+vo;vo+=c;g.dispose()}
  const G=new THREE.BufferGeometry();G.setAttribute('position',new THREE.BufferAttribute(P,3));G.setAttribute('normal',new THREE.BufferAttribute(N,3));G.setAttribute('uv',new THREE.BufferAttribute(U,2));G.setIndex(new THREE.BufferAttribute(I,1));return G}
function Kit3(){const M=new Map(),m4=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),s=new THREE.Vector3();
  return{add(geo,mat,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=sx,sz=sx){m4.compose(v.set(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),s.set(sx,sy,sz));geo.applyMatrix4(m4);let L=M.get(mat);if(!L)M.set(mat,L=[]);L.push(geo);return geo},
    flush(par){for(const[mat,L]of M)par.add(new THREE.Mesh(mergeGeos(L),mat));M.clear()}}}
const tubeGeo=(pts,r,seg,rs=6)=>new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p=>new THREE.Vector3(p[0],p[1],p[2])),false,'centripetal'),seg||pts.length*4,r,rs,false);
const _ry=new THREE.Vector3(0,1,0),_rq=new THREE.Quaternion(),_rd=new THREE.Vector3();
const rodGeo=(a,b,r,r2)=>{_rd.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]);const l=_rd.length(),g=new THREE.CylinderGeometry(r2??r,r,l,6);_rq.setFromUnitVectors(_ry,_rd.normalize());g.applyQuaternion(_rq);g.translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2);return g};
// üçgen/dörtgen yüz (yelken, kanat, flama): noktalar sırayla
const faceGeo=(pts,uv)=>{const p=[];for(const q of pts)p.push(q[0],q[1],q[2]);const ix=[];for(let i=1;i<pts.length-1;i++)ix.push(0,i,i+1);return geoOf(p,ix,uv)};

/* gövde ölçüleri. dk: küpeşte yüksekliği (ortada), rise/srise: baş ve kıç şiyeri, draft: su çekimi, b0/pw: başın daralması,
   s0/tuck: kıçın daralması (ayna kıç) ya da s0/spw (sivri kıç), cw/cy/cbow: çene, fore/sp: baş bodoslama eğrisi,
   bul: güvertenin küpeşteden aşağıda kalışı, sole: havuzluk tabanı, cabH: kamara yüksekliği */
const HK2={
 taxi:{dk:1.46,rise:1.12,srise:.1,draft:.8,b0:-.12,pw:2.1,s0:.62,tuck:.12,cw:.86,cy:.15,cbow:1.15,fore:.5,sp:2.8,bul:.28,sole:.7,cabH:2.2},
 speed:{dk:1.12,rise:.62,srise:0,draft:.62,b0:-.42,pw:1.75,s0:.7,tuck:.07,cw:.9,cy:.2,cbow:1.05,fore:.34,sp:2.5,bul:.07,sole:.62,cabH:1.25,fe0:1,fe1:1.7},
 yacht:{dk:1.72,rise:1.25,srise:.05,draft:.9,b0:-.2,pw:2.05,s0:.66,tuck:.1,cw:.88,cy:.22,cbow:1.35,fore:.46,sp:2.7,bul:.34,sole:.62,cabH:2.15,fe1:2.2},
 ferry:{dk:1.5,rise:.75,srise:.05,draft:.85,b0:.12,pw:2.2,s0:.7,tuck:.08,cw:.9,cy:.2,cbow:1.1,fore:.56,sp:2.8,bul:.2,sole:.5,cabH:2.3},
 cat:{dk:1.5,rise:.55,srise:0,draft:.7,b0:-.25,pw:1.7,s0:.8,tuck:.1,cw:.8,cy:.3,cbow:1.1,fore:.4,sp:2.4,bul:.05,sole:.4,cabH:2},
 kayik:{dk:.98,rise:.62,srise:.5,draft:.42,b0:-.1,pw:1.9,stern:'point',s0:.1,spw:2.1,fore:.5,sp:2.3,aft:.55,asp:2.4,round:true,re:.74,rq:1.3,sh0:-.1,shp:2,bul:.1,sole:.58,cabH:1.7},
 wood:{dk:1.38,rise:1.15,srise:.62,draft:.78,b0:-.12,pw:1.95,stern:'point',s0:.3,spw:3.4,fore:.48,sp:2.5,aft:.6,asp:2.2,round:true,re:.66,rq:1.3,sh0:-.15,shp:2,bul:.32,sole:.62,cabH:1.95},
 dragon:{dk:1.12,rise:1.3,srise:1.1,draft:.55,b0:-.3,pw:1.6,stern:'point',s0:.35,spw:1.8,fore:.45,sp:2,aft:.5,asp:2,round:true,re:.8,rq:1.3,sh0:-.05,shp:2.4,bul:.12,sole:.5,cabH:1.2}};
/* gövde: u = -1 (kıç) … 1 (pruva). Sert çeneli kesit: omurga → çene (dip), çene → küpeşte (borda); dip ile borda arasında sert kenar kalır.
   round: yuvarlak karina (tek eğri). stern:'point': kıç da baş gibi sivrilir, omurga kıç bodoslamaya yükselir. */
function mkHull2(o){const hl=o.L/2,hw=o.W/2,NS=o.ns||44,NB=3,NT=6,NR=o.nr||10,pw=Math.pow,pt=o.stern==='point',rnd=!!o.round;
  const sh0=o.sh0??-.25,shp=o.shp??2.1;
  const ys=u=>o.dk+(u>sh0?o.rise*pw((u-sh0)/(1-sh0),shp):o.srise*pw((sh0-u)/(1+sh0),2));
  const bs=u=>{let w=hw;if(u>o.b0)w*=1-pw((u-o.b0)/(1-o.b0),o.pw);else if(u<-o.s0)w*=pt?1-pw((-o.s0-u)/(1-o.s0),o.spw??2):1-o.tuck*pw((-o.s0-u)/(1-o.s0),2);return Math.max(0,w)};
  const Y1=ys(1),Y0=ys(-1),aft=o.aft??.55;
  const yk=u=>{if(u>o.fore)return -o.draft+(Y1+o.draft)*pw((u-o.fore)/(1-o.fore),o.sp);
    const k0=-o.draft*(.8+.2*(u+1)/(o.fore+1));return pt&&u<-aft?lerp(k0,Y0,pw((-aft-u)/(1-aft),o.asp??2.4)):k0};
  let us=1,yc,bc,wAt,rowPts;
  if(rnd){ // yuvarlak karina: s = 0 (omurga) … 1 (küpeşte); başa ve kıça doğru kesit V'leşir
    const re=u=>(o.re??.66)+.55*Math.max(sst(.15,.95,u),pt?sst(.3,.98,-u):0),rq=o.rq??1.25;
    const sec=(u,s)=>{const k=yk(u),th=s*Math.PI/2;return[k+(ys(u)-k)*(1-pw(Math.cos(th),rq)),bs(u)*pw(Math.sin(th),re(u))]};
    wAt=(u,y)=>{u=clamp(u,-1,1);const k=yk(u),t=clamp((y-k)/Math.max(.001,ys(u)-k),0,1),c=pw(1-t,1/rq);return bs(u)*pw(Math.sqrt(Math.max(0,1-c*c)),re(u))};
    yc=u=>{const k=yk(u);return k+(ys(u)-k)*.4};bc=u=>wAt(u,yc(u));
    rowPts=u=>{const a=[];for(let r=0;r<=NR;r++)a.push(sec(u,r/NR));return a}}
  else{
    const yc0=u=>o.cy+(u>-.1?(o.cbow-o.cy)*pw((u+.1)/1.1,1.8):0);
    for(let u=o.fore;u<1;u+=.002)if(yk(u)>=yc0(u)){us=u;break} // çenenin baş bodoslamaya kavuştuğu yer
    yc=u=>Math.max(yc0(u),yk(u));const cb0=o.b0-.12;
    bc=u=>{if(u>=us)return 0;let w=hw*o.cw;if(u>cb0)w*=1-pw((u-cb0)/(us-cb0),o.pw*.85);else if(u<-o.s0)w*=1-o.tuck*1.15*pw((-o.s0-u)/(1-o.s0),2);return Math.min(w,bs(u)*.97)};
    const fe=u=>lerp(o.fe0??.9,o.fe1??1.9,sst(-.05,.75,u)); // pruvaya doğru borda içbükeyleşir (açılan baş)
    const top=(u,s)=>{const c=bc(u),y0=yc(u);return[y0+(ys(u)-y0)*s,c+(bs(u)-c)*pw(s,fe(u))]}; // [y, yarı en]
    const bot=(u,s)=>{const k=yk(u);return[k+(yc(u)-k)*pw(s,1.2),bc(u)*s]};
    wAt=(u,y)=>{u=clamp(u,-1,1);const y0=yc(u),c=bc(u);if(y>=y0)return c+(bs(u)-c)*pw(clamp((y-y0)/Math.max(.001,ys(u)-y0),0,1),fe(u));const k=yk(u);return c*pw(clamp((y-k)/Math.max(.001,y0-k),0,1),1/1.2)};
    rowPts=u=>{const a=[];for(let r=0;r<=NB;r++)a.push(bot(u,r/NB));for(let r=0;r<=NT;r++)a.push(top(u,r/NT));return a}}
  const US=[];for(let i=0;i<=NS;i++)US.push(pt?-Math.cos(Math.PI*i/NS):-1+2*(1-pw(1-i/NS,1.3))); // uçlarda sık istasyon
  const YMIN=-o.draft-.1,YMAX=Math.max(Y1,Y0)+.05,V=y=>.01+.48*clamp((y-YMIN)/(YMAX-YMIN),0,1);
  const pos=[],uv=[],idx=[],row=rnd?NR+1:NB+NT+2,brk=rnd?-1:NB;
  for(let sd=0;sd<2;sd++){const sg=sd?-1:1,base=pos.length/3,v0=sd?.5:0;
    for(let i=0;i<=NS;i++){const u=US[i];for(const q of rowPts(u)){pos.push(u*hl,q[0],sg*q[1]);uv.push((u+1)/2,V(q[0])+v0)}}
    for(let i=0;i<NS;i++)for(let r=0;r<row-1;r++){if(r===brk)continue;const a=base+i*row+r,b=a+row,c=a+1,d=b+1;if(sd)idx.push(a,c,b,b,c,d);else idx.push(a,b,c,b,d,c)}
    if(!pt){ // ayna kıç (yarısı)
      const Q=rowPts(-1).filter((q,j)=>j!==brk+1||rnd),yC=(ys(-1)+yk(-1))/2,c0=pos.length/3;
      pos.push(-hl,yC,0);uv.push(.002,V(yC)+v0);for(const q of Q){pos.push(-hl,q[0],sg*q[1]);uv.push(.002,V(q[0])+v0)}pos.push(-hl,ys(-1),0);uv.push(.002,V(ys(-1))+v0);
      for(let j=0;j<=Q.length-1;j++){const a=c0+1+j,b=a+1;if(sd)idx.push(c0,b,a);else idx.push(c0,a,b)}}}
  const sta=(u0,u1)=>{const a=[u0];for(const u of US)if(u>u0+1e-3&&u<u1-1e-3)a.push(u);a.push(u1);return a};
  // boyuna şerit: prof(u) → [[y, yarı en], …]; iki bordaya da örülür. Yüzün baktığı yön kesitin gidiş yönüne göredir (yukarı giden dışa, içe giden yukarı bakar)
  const strip=(u0,u1,prof,uvf)=>{const S=sta(u0,u1),p=[],t=[],ix=[];let m=0;
    for(let sd=0;sd<2;sd++){const sg=sd?-1:1,base=p.length/3;
      for(const u of S){const q=prof(u);m=q.length;for(let j=0;j<m;j++){p.push(u*hl,q[j][0],sg*q[j][1]);const w=uvf?uvf(u,j,q[j],sg):null;t.push(w?w[0]:0,w?w[1]:0)}}
      for(let i=0;i<S.length-1;i++)for(let j=0;j<m-1;j++){const a=base+i*m+j,b=a+m,c=a+1,d=b+1;if(sd)ix.push(a,c,b,b,c,d);else ix.push(a,b,c,b,d,c)}}
    return geoOf(p,ix,t)};
  return{hull:geoOf(pos,idx,uv),ys,yTop:ys,bs,bc,yc,yk,wAt,us,hl,hw,YMIN,YMAX,dk:o.dk,strip,pt,rnd}}

/* kamara halkası: önü ve arkası ayrı yuvarlatılmış dikdörtgen. Sıra: ön kenar, ön-sancak köşe, sancak yan, arka-sancak köşe, arka kenar, arka-iskele köşe, iskele yan, ön-iskele köşe */
const NF=6,NCR=5,NSD=6,RN=2*NF+4*NCR+2*NSD,IFR=NF,IRT=NF+NCR,IBR=IRT+NSD,IB=IBR+NCR,IBL=IB+NF,IL=IBL+NCR,IFL=IL+NSD;
function ringOf(xf,xb,hw,rf,rb){const p=[],H=Math.PI/2;rf=Math.min(rf,hw*.98,(xf-xb)*.49);rb=Math.min(rb,hw*.98,(xf-xb)*.49);
  for(let i=0;i<NF;i++)p.push([xf,-(hw-rf)+2*(hw-rf)*i/NF]);
  for(let i=0;i<NCR;i++){const a=i/NCR*H;p.push([xf-rf+rf*Math.cos(a),hw-rf+rf*Math.sin(a)])}
  for(let i=0;i<NSD;i++)p.push([lerp(xf-rf,xb+rb,i/NSD),hw]);
  for(let i=0;i<NCR;i++){const a=H+i/NCR*H;p.push([xb+rb+rb*Math.cos(a),hw-rb+rb*Math.sin(a)])}
  for(let i=0;i<NF;i++)p.push([xb,(hw-rb)-2*(hw-rb)*i/NF]);
  for(let i=0;i<NCR;i++){const a=2*H+i/NCR*H;p.push([xb+rb+rb*Math.cos(a),-(hw-rb)+rb*Math.sin(a)])}
  for(let i=0;i<NSD;i++)p.push([lerp(xb+rb,xf-rf,i/NSD),-hw]);
  for(let i=0;i<NCR;i++){const a=3*H+i/NCR*H;p.push([xf-rf+rf*Math.cos(a),-(hw-rf)+rf*Math.sin(a)])}
  return p}
const ringAt=(R,f)=>{const i=Math.floor(f),t=f-i,a=R[(i%RN+RN)%RN],b=R[((i+1)%RN+RN)%RN];return[lerp(a[0],b[0],t),lerp(a[1],b[1],t)]};
// iki halka arasında duvar: f0..f1 çevre aralığı (kesirli olabilir), t0..t1 yükseklik aralığı, off dışa taşma
function wallGeo(RA,yA,RB,yB,f0=0,f1=RN,t0=0,t1=1,off=0){const fs=[f0],p=[],ix=[];for(let i=Math.floor(f0)+1;i<f1-1e-6;i++)fs.push(i);fs.push(f1);
  for(const f of fs){const a=ringAt(RA,f),b=ringAt(RB,f),a2=ringAt(RA,f+.02),a1=ringAt(RA,f-.02);let nx=a2[1]-a1[1],nz=-(a2[0]-a1[0]);const l=Math.hypot(nx,nz)||1;nx*=off/l;nz*=off/l;
    for(const t of[t0,t1])p.push(lerp(a[0],b[0],t)+nx,lerp(yA,yB,t),lerp(a[1],b[1],t)+nz)}
  for(let k=0;k<fs.length-1;k++){const a=k*2,b=a+2;ix.push(a,a+1,b,b,a+1,b+1)}return geoOf(p,ix)}
// halkayı ortadan kapatan kapak (çatı üstü, tavan)
function capGeo(R,y,yc,up){const p=[],ix=[];let cx=0;for(const q of R)cx+=q[0]/RN;p.push(cx,yc,0);for(const q of R)p.push(q[0],y,q[1]);for(let i=0;i<RN;i++){const a=1+i,b=1+(i+1)%RN;if(up)ix.push(0,b,a);else ix.push(0,a,b)}return geoOf(p,ix)}
// yuvarlak köşeli, kenarı pahlı levha (çatı, platform, minder): halkalardan örülür; y0 taban, th kalınlık
function slabGeo(K,mat,xf,xb,hw,y0,th,o={}){const r=o.r??.3,b=Math.min(o.bev??.05,th*.45),A=ringOf(xf-b,xb+b,hw-b,r,o.rb??r),Bm=ringOf(xf,xb,hw,r+b,(o.rb??r)+b);
  K.add(wallGeo(A,y0,Bm,y0+b),o.side||mat);K.add(wallGeo(Bm,y0+b,Bm,y0+th-b),o.side||mat);K.add(wallGeo(Bm,y0+th-b,A,y0+th),o.side||mat);
  K.add(capGeo(A,y0+th,y0+th+(o.crown||0),true),mat);if(o.under!==false)K.add(capGeo(A,y0,y0,false),o.side||mat)}
/* kamara: o = {xf,xb,hw,y0,h,col,top (çatı rengi), open (arkası açık), ovh (arkaya uzayan saçak), visor (öne siperlik),
   pil (yan dikme yerleri 0..1), mull (ön cam bölmesi sayısı), ws (camın başladığı yükseklik oranı), rake/rakeB (ön/arka yatıklık)} */
function house3(K,o){const{xf,xb,hw,y0,h}=o,rf=o.rf??Math.min(.6,hw*.42),rb=o.rb??.2,yS=y0+h*(o.ws??.45),yH=y0+h*.95,rk=o.rake??h*.27,hwH=hw-.03-h*(o.tumble??.07),xfH=xf-.04-rk,xbH=xb+.07+(o.rakeB||0);
  const R0=ringOf(xf,xb,hw,rf,rb),R1=ringOf(xf-.04,xb+.02,hw-.03,rf,rb),R2=ringOf(xfH,xbH,hwH,rf*.9,rb),body=std(o.col,.4,0,{side:THREE.DoubleSide}),gl=o.glass||CABGL();
  const f0=o.open?IB+NF-1:0,f1=o.open?IB+1+RN:RN; // arkası açıksa arka kenarın ortası boş kalır
  K.add(wallGeo(R0,y0-(o.skirt??.35),R1,yS,f0,f1),body);K.add(wallGeo(R1,yS,R2,yH,f0,f1),gl);
  const fr=(a,b,t0=0,t1=1)=>K.add(wallGeo(R1,yS,R2,yH,a,b,t0,t1,.024),body);
  fr(f0,f1,0,.07);fr(0,RN,.9,1);                                             // alt ve üst çerçeve
  const mull=o.mull??2;for(let i=1;i<=mull;i++){const m=NF*i/(mull+1);fr(m-.13,m+.13)} // ön cam bölmeleri
  for(const c of[IFR,IFL])fr(c+NCR/2-.8,c+NCR/2+.8);                            // ön köşe dikmeleri
  for(const f of o.pil||[.55]){fr(IRT+NSD*f-.15,IRT+NSD*f+.15);fr(IL+NSD*(1-f)-.15,IL+NSD*(1-f)+.15)} // yan dikmeler
  if(o.wip!==false){const P=(f,t)=>{const a=ringAt(R1,f),b=ringAt(R2,f);return[lerp(a[0],b[0],t)+.045,lerp(yS,yH,t),lerp(a[1],b[1],t)]};for(const m of[NF/6,NF/2,5*NF/6])K.add(rodGeo(P(m-.3,.1),P(m+.3,.6),.013),RUBBER())} // silecekler
  if(o.open){fr(IBR+NCR*.4,IB+1);fr(IB+NF-1,IBL+NCR*.6)}else{fr(IBR+NCR/2-.9,IBR+NCR/2+.9);fr(IBL+NCR/2-.9,IBL+NCR/2+.9);if(o.door!==false)fr(IB+NF/2-.5,IB+NF/2+.5)}
  // çatı: öne siperlik, arkaya saçak; kenarı yuvarlak, üstü hafif bombeli
  const ov=o.ovh||0,vis=o.visor??.38,RR=dd=>ringOf(xfH+vis+dd,xbH-ov-dd*.7,hwH+.17+dd,.38+dd,.3+dd),A=RR(-.05),Bm=RR(0),C=RR(-.05),D=RR(-.2),tm=std(o.top||o.col,.34);
  K.add(wallGeo(A,yH,Bm,yH+.07),body);K.add(wallGeo(Bm,yH+.07,C,yH+.16),body);K.add(wallGeo(C,yH+.16,D,yH+.185),body);K.add(capGeo(D,yH+.185,yH+.23,true),tm);K.add(capGeo(A,yH,yH,false),o.ceil||body);
  return{cx:(xf+xb)/2,y0,top:yH+.2,front:xfH+vis,back:xbH-ov,yS,yH,hwH,xfH,xbH,xf,xb,hw}}
/* açık teknelerin ön camı: önü ve yanları saran yatık cam, arkası açık. o = {xf,xb,hw,y0,h,rake,side (yanların ne kadarı camlı 0..1), frame} */
function shield3(K,o){const{xf,xb,hw,y0,h}=o,rf=o.rf??Math.min(.7,hw*.6),rk=o.rake??h*1.1,sd=o.side??.7,fm=o.frame||CHROME(),gl=o.glass||CABGL();
  const R1=ringOf(xf,xb,hw,rf,.05),R2=ringOf(xf-rk,xb,hw-(o.tumble??.14),rf*.8,.05),f0=IL+NSD*(1-sd),f1=RN+IRT+NSD*sd;
  K.add(wallGeo(R1,y0,R2,y0+h,f0,f1),gl);
  const fr=(a,b,t0=0,t1=1)=>K.add(wallGeo(R1,y0,R2,y0+h,a,b,t0,t1,.02),fm);
  fr(f0,f1,0,.09);fr(f0,f1,.92,1);fr(f0,f0+.22);fr(f1-.22,f1);for(const c of[IFL+NCR/2,RN+IFR+NCR/2])fr(c-.35,c+.35);if(o.mid!==false)fr(RN+NF/2-.11,RN+NF/2+.11);
  return{top:y0+h,front:xf,xt:xf-rk,hwT:hw-(o.tumble??.14)}}
// dıştan takma motor: kaportası halkalardan örülür
function outboard(K,x,y,z,col,S=1){const wh=std('#eef0ef',.28),dk=std('#272e34',.35,.2),md=std('#49535a',.45,.3),Z=Math.PI/2,R=(a,b,w,r)=>ringOf(x+a*S,x+b*S,w*S,r*S,r*1.15*S),Y=q=>y+q*S;
  const A=R(.24,-.5,.25,.18),B=R(.28,-.56,.28,.2),C=R(.25,-.52,.27,.2),D=R(.14,-.4,.19,.16),E=R(.02,-.26,.08,.07);
  K.add(wallGeo(A,Y(-.2),B,Y(-.02)),dk,0,0,z);K.add(wallGeo(B,Y(-.02),C,Y(.3)),wh,0,0,z);K.add(wallGeo(C,Y(.3),D,Y(.42)),wh,0,0,z);K.add(wallGeo(D,Y(.42),E,Y(.46)),wh,0,0,z);K.add(capGeo(E,Y(.46),Y(.46),true),wh,0,0,z);
  K.add(wallGeo(B,Y(-.02),C,Y(.3),0,RN,.3,.48,.008),std(col,.35),0,0,z);                                                                 // renk şeridi
  K.add(new THREE.BoxGeometry(.2*S,.9*S,.24*S),md,x-.02*S,Y(-.62),z);K.add(new THREE.BoxGeometry(.4*S,.5*S,.42*S),dk,x+.36*S,Y(-.3),z);
  K.add(new THREE.BoxGeometry(.56*S,.04*S,.36*S),md,x-.12*S,Y(-1.05),z);K.add(new THREE.CapsuleGeometry(.09*S,.3*S,3,8),md,x-.06*S,Y(-1.2),z,0,0,Z);K.add(new THREE.BoxGeometry(.24*S,.22*S,.035*S),md,x-.04*S,Y(-1.36),z)}

/* bir teknenin parça takımı. Tip kurucuları (taxi3, speed3…) bu parçaları dizer; en sonda done() birleştirip sahneye koyar. */
function BKit(d,B,id,L,W,P,hull,g,anim,HO){
  const H=mkHull2(Object.assign({},P,{L,W},HO||{})),K=Kit3(),hl=H.hl,X=d.x||[],has=q=>X.includes(q),h0=d.h[0],h1=d.h[1],ch=CHROME(),night=[];
  const lum=c=>{const q=new THREE.Color(c);return q.r*.3+q.g*.59+q.b*.11};
  const yd=u=>H.ys(u)-P.bul,ySole=u=>H.ys(u)-P.sole,wd=u=>Math.max(0,H.wAt(u,yd(u))-.07),wsl=u=>Math.max(0,H.wAt(u,ySole(u))-.08),lip=u=>Math.max(0,H.bs(u)-.16);
  const clampY=(u,y)=>Math.max(y,H.yk(u)+.02),quad=(a,b,c,e)=>geoOf([...a,...b,...c,...e],[0,1,2,0,2,3]),duv=(u,j,q,sg)=>[u*hl/3,sg*q[1]/3];
  const wood=std('#9c5b2b',.3),rope=std('#d9cfb4',.9),bw=d.p==='check'?.38:d.p==='rim'?.4:.14,yb=u=>H.ys(u)-.15;
  const k={d,B,id,L,W,P,H,K,hl,has,h0,h1,ch,night,lum,yd,ySole,wd,wsl,lip,clampY,quad,duv,wood,rope,bw,yb,g,hull,anim,beltM:null};
  night.push(q=>{const gl=CABGL();gl.emissive.set('#ffbe6b');gl.emissiveIntensity=q*.45}); // gece kamara camları içeriden aydınlanır
  // gövde kabuğu (desen dokusuyla)
  k.shell=(o={})=>{const hk='n|'+id+'|'+h0+h1+d.p,hm=mat2(hk,()=>new THREE.MeshStandardMaterial({color:new THREE.Color('#fff').multiplyScalar(.84),map:hullTex(hk,d,H,2),roughness:o.rough??.27}));K.add(H.hull,hm)};
  // güverte ve küpeşte içi kaplaması: u0..u1 arasında, yf yüksekliğinde, wf yarı eninde
  k.deck=(u0,u1,yf,wf,mat)=>K.add(H.strip(u0,u1,u=>[[yf(u),wf(u)],[yf(u),0]],duv),mat);
  k.liner=(u0,u1,yf,wf,mat)=>K.add(H.strip(u0,u1,u=>[[H.ys(u)+.04,lip(u)],[yf(u),wf(u)]]),mat);
  k.wall=(x,yA,wA,yB,wB,mat,fwd)=>K.add(fwd?quad([x,yA,wA],[x,yA,-wA],[x,yB,-wB],[x,yB,wB]):quad([x,yA,-wA],[x,yA,wA],[x,yB,wB],[x,yB,-wB]),mat); // enine perde
  // küpeşte kapağı (ahşap ya da renkli)
  k.gunwale=(mat=wood,o={})=>{const wi=o.wi??.17,up=o.up??.05;K.add(H.strip(-1,1,u=>[[H.ys(u)+up,H.bs(u)+.05],[H.ys(u)+up,Math.max(0,H.bs(u)-wi)]]),mat);
    if(!H.pt)K.add(new THREE.BoxGeometry(.3,.09,2*H.bs(-1)+.08),mat,-hl+.13,H.ys(-1)+up-.045,0)};
  // lastik usturmaça kuşağı
  k.rub=(mat=RUBBER())=>K.add(H.strip(-1,1,u=>{const y=H.ys(u),w=H.bs(u),y0=clampY(u,y-.13);return[[y0,H.wAt(u,y0)],[clampY(u,y-.1),w+.07],[y-.01,w+.085],[y+.05,w+.05]]}),mat);
  const band=(y0f,y1f,off,uvf,u0=-1,u1=1)=>H.strip(u0,u1,u=>{const b=clampY(u,y1f(u)),a=Math.min(b,clampY(u,y0f(u))),m=(a+b)/2;return[[a,H.wAt(u,a)+off],[m,H.wAt(u,m)+off],[b,H.wAt(u,b)+off]]},uvf);
  k.band=band;
  // borda kuşağı: damalı (taksi), kenar rengi ya da ince koyu şerit; altın şerit
  k.belt=()=>{const dark=lum(h1)<.35,c1=dark?'#ffffff':h1,c2=dark?h1:'#141b22';
    if(d.p==='check'){const rep=Math.round(L/bw),t=BTEX['chk'+c1+c2]||(BTEX['chk'+c1+c2]=(()=>{const q=canvasTex(32,32,x=>{x.fillStyle=c1;x.fillRect(0,0,32,32);x.fillStyle=c2;x.fillRect(0,0,16,16);x.fillRect(16,16,16,16)});q.wrapS=THREE.RepeatWrapping;q.magFilter=THREE.NearestFilter;return q})());
      k.beltM=mat2('chk'+c1+c2,()=>new THREE.MeshStandardMaterial({color:new THREE.Color('#fff').multiplyScalar(.84),map:t,roughness:.35}));K.add(band(u=>yb(u)-bw,yb,.014,(u,j)=>[(u+1)/2*rep,j/2]),k.beltM)}
    else K.add(band(u=>yb(u)-bw,yb,.014),k.beltM=std(d.p==='rim'?h1:'#14283c',.33));
    if(has('gold'))K.add(band(u=>yb(u)-bw-.11,u=>yb(u)-bw-.035,.016),std('#d4a017',.25,1))};
  // ayna kıç: kuşağın devamı, lastik, tekne adı
  k.transom=(names)=>{if(H.pt)return;const x=-hl-.014,y1=yb(-1),y0=y1-bw,tq=(ya,yb2,r)=>{const wa=H.wAt(-1,ya),wb=H.wAt(-1,yb2);return geoOf([x,ya,wa,x,ya,-wa,x,yb2,-wb,x,yb2,wb],[0,2,1,0,3,2],[0,0,r,0,r,1,0,1])};
    if(k.beltM)K.add(tq(y0,y1,2*H.wAt(-1,y0)/bw),k.beltM);if(has('gold'))K.add(tq(y0-.11,y0-.035,1),std('#d4a017',.25,1));K.add(new THREE.BoxGeometry(.1,.15,2*H.bs(-1)+.12),RUBBER(),-hl-.03,H.ys(-1)-.055,0);
    if(names){const tc=lum(h0)>.62?'#14283c':'#ffffff',zc=H.wAt(-1,y0-.3)*.6,yt=y0-(has('gold')?.36:.28);const one=names.length===1,pw2=one?Math.min(2.4,H.wAt(-1,yt)*1.7):1.2;names.forEach((w,i)=>K.add(new THREE.PlaneGeometry(pw2,pw2/4),wordM(w,tc,one?Math.min(50,Math.floor(330/Math.max(4,w.length))):50),x-.004,yt-(one?.08:0),one?0:(i?1:-1)*zc,0,-Math.PI/2,0))}};
  // bordada yazı (u0'dan başa doğru len metre)
  k.sideText=(txt,u0=-.07,len=2.3)=>{const u1=u0+len/hl,tc=lum(h0)>.62?'#14283c':'#ffffff',lo=.3,hi=u=>yb(u)-bw-(has('gold')?.16:.07);
    K.add(H.strip(u0,u1,u=>{const m=(lo+hi(u))/2;return[[lo,H.wAt(u,lo)+.016],[m,H.wAt(u,m)+.016],[hi(u),H.wAt(u,hi(u))+.016]]},(u,j,q,sg)=>{const f=(u-u0)/(u1-u0);return[sg>0?f:1-f,j/2]}),wordM(txt,tc,54))};
  // lumbuzlar
  k.ports=(us,o={})=>{for(const sg of[-1,1])for(const u of us){const y=o.y?o.y(u):(H.yc(u)+yb(u)-bw)/2+.06,w=H.wAt(u,y),e=.02,n=new THREE.Vector3(-(H.wAt(u+e,y)-H.wAt(u-e,y))/(2*e*hl),-(H.wAt(u,y+.05)-H.wAt(u,y-.05))/.1,1).normalize();n.z*=sg;
      const mk=(r,h,m,off)=>{const gq=new THREE.CylinderGeometry(r,r,h,14);gq.applyQuaternion(_rq.setFromUnitVectors(_ry,n));gq.translate(u*hl+n.x*off,y+n.y*off,sg*w+n.z*off);K.add(gq,m)};mk(o.r??.155,.04,o.rim||ch,.01);mk((o.r??.155)*.71,.05,GLASS(),.012)}};
  // çene serpinti çıtası ve baş bodoslama şeridi
  k.spray=(mat=std('#f4f4ee',.4))=>{if(!H.rnd)K.add(H.strip(-1,H.us-.03,u=>{const y=H.yc(u),c=H.bc(u);return[[y-.04,c*.99],[y+.005,c+.075],[y+.09,H.wAt(u,y+.09)]]}),mat)};
  k.stem=(mat=ch,r=.036)=>{const pts=[];for(let u=H.rnd?.5:H.us-.12;u<1;u+=.025)pts.push([u*hl+.02,H.yk(u),0]);pts.push([hl+.02,H.ys(1),0]);K.add(tubeGeo(pts,r,28,5),mat)};
  // usturmaçalar (halatla asılı)
  k.fenders=(us,o={})=>{const fw=std(o.col||'#f2f1ea',.55),fb=std(o.band||'#17324a',.5);
    for(const sg of[-1,1])for(const u of us){const x=u*hl,y=H.ys(u)-.66,z=sg*(H.wAt(u,y)+.2);K.add(new THREE.CapsuleGeometry(.17,.4,4,10),fw,x,y,z);
      K.add(new THREE.CylinderGeometry(.176,.176,.1,10),fb,x,y+.26,z);K.add(new THREE.CylinderGeometry(.176,.176,.1,10),fb,x,y-.26,z);K.add(rodGeo([x,y+.36,z],[x,H.ys(u)+.08,sg*(H.bs(u)-.04)],.022),rope)}};
  // pruva korkuluğu: tek parça üst boru, ara boru, dikmeler
  k.bowRail=(us=[.34,.46,.58,.7,.82,.92],o={})=>{const hh=o.h??.68,mid=o.mid??.36,u0=o.u0??us[0]-.07,mat=o.mat||ch,P3=(u,sg,q)=>[u*hl,H.ys(u)+.06+q,sg*Math.max(0,H.bs(u)-.1)],tip=q=>[hl*.985,H.ys(1)+.06+q,0];
    const loop=q=>{const a=[P3(u0,1,q*.05)];for(const u of us)a.push(P3(u,1,q));a.push(tip(q));for(const u of us.slice().reverse())a.push(P3(u,-1,q));a.push(P3(u0,-1,q*.05));return a};
    K.add(tubeGeo(loop(hh),.04,72,6),mat);if(mid)K.add(tubeGeo(loop(mid).slice(1,-1),.022,56,5),mat);
    for(const sg of[-1,1])for(const u of us)K.add(rodGeo(P3(u,sg,0),P3(u,sg,hh),.03),mat);K.add(rodGeo(tip(0),tip(hh),.03),mat)};
  // yan korkuluk: u0..u1 arasında küpeşte boyunca (iki bordada)
  k.sideRail=(u0,u1,o={})=>{const hh=o.h??.62,n=o.n??Math.max(2,Math.round((u1-u0)*hl/1.1)),mat=o.mat||ch,P3=(u,sg,q)=>[u*hl,H.ys(u)+.06+q,sg*Math.max(0,H.bs(u)-(o.inset??.1))];
    for(const sg of[-1,1]){const top=[P3(u0,sg,o.open?hh:0)],midp=[];for(let i=0;i<=n;i++){const u=lerp(u0,u1,i/n);top.push(P3(u,sg,hh));midp.push(P3(u,sg,hh*.5));K.add(rodGeo(P3(u,sg,0),P3(u,sg,hh),.028),mat)}top.push(P3(u1,sg,o.open?hh:0));
      K.add(tubeGeo(top,.036,n*8,6),mat);if(o.mid!==false)K.add(tubeGeo(midp,.02,n*6,5),mat)}};
  // kıç korkulukları (kısa, kavisli)
  k.sternRails=(a=-1+.3/hl,b=-1+1.55/hl)=>{for(const sg of[-1,1]){const zf=u=>sg*(H.bs(u)-.09),m=(a+b)/2,yy=u=>H.ys(u)+.06;
      K.add(tubeGeo([[a*hl,yy(a),zf(a)],[a*hl,yy(a)+.46,zf(a)],[m*hl,yy(m)+.56,zf(m)],[b*hl,yy(b)+.46,zf(b)],[b*hl,yy(b),zf(b)]],.035,24,6),ch);K.add(rodGeo([m*hl,yy(m),zf(m)],[m*hl,yy(m)+.55,zf(m)],.028),ch)}};
  k.cleat=(x,y,z,mat=ch)=>{K.add(new THREE.CapsuleGeometry(.032,.24,2,6),mat,x,y+.1,z,0,0,Math.PI/2);for(const q of[-.07,.07])K.add(new THREE.CylinderGeometry(.03,.042,.1,6),mat,x+q,y+.05,z)};
  // ırgat, demir ve baş makarası
  k.anchor=(yf=yd)=>{const y=yf(.84);K.add(new THREE.CylinderGeometry(.12,.12,.34,10),ch,hl*.8,y+.17,0,Math.PI/2);K.add(new THREE.BoxGeometry(.34,.12,.42),std('#dfe3e4',.4,.6),hl*.8,y+.06,0);
    K.add(rodGeo([hl*.82,y+.2,0],[hl+.04,H.ys(1)+.1,0],.028),ch);K.add(new THREE.BoxGeometry(.34,.07,.2),ch,hl-.1,H.ys(1)+.07,0);K.add(new THREE.CylinderGeometry(.07,.07,.2,8),ch,hl+.06,H.ys(1)+.07,0,Math.PI/2);
    for(const s2 of[-1,1])K.add(new THREE.BoxGeometry(.3,.035,.16),std('#aeb6ba',.4,.8),hl+.12,H.ys(1)-.12,s2*.07,0,s2*.5,-1.15)};
  k.hatch=(u,yf=yd,s=.74)=>{K.add(rbox(s,.05,s,.14),ch,hl*u,yf(u)+.01,0);K.add(rbox(s*.81,.03,s*.81,.1),GLASS(),hl*u,yf(u)+.06,0)};
  k.coil=(u,z,yf=yd)=>{for(const r of[.19,.12])K.add(new THREE.TorusGeometry(r,.04,5,14),rope,hl*u,yf(u)+.05+(r<.15?.06:0),z,Math.PI/2)};
  k.buoy=(x,y,z,ry=0)=>{K.add(new THREE.TorusGeometry(.24,.075,7,18),std('#f25c1e',.6),x,y,z,0,ry,0);for(let q=0;q<4;q++){const gq=new THREE.TorusGeometry(.24,.079,5,4,.42);gq.rotateZ(q*Math.PI/2+.58);K.add(gq,std('#f7f7f2',.6),x,y,z,0,ry,0)}};
  // oturan/ayakta kişi (kaptan)
  k.person=(x,y,z,o={})=>{const sk=o.skin||'#e8c4a0';K.add(new THREE.CapsuleGeometry(.29,o.sit?.36:.55,3,8),lamb(o.col||'#1c2f4a'),x,y+(o.sit?.42:.58),z);K.add(new THREE.SphereGeometry(.25,10,8),lamb(sk),x,y+(o.sit?1.12:1.36),z);
    if(o.fez)K.add(new THREE.CylinderGeometry(.2,.24,.26,12),lamb('#b3261e'),x,y+(o.sit?1.4:1.64),z);
    else if(o.hat!==false){const hy=y+(o.sit?1.33:1.57);K.add(new THREE.CylinderGeometry(.27,.25,.13,12),lamb(o.hatC||'#ffffff'),x,hy,z);K.add(new THREE.CylinderGeometry(.3,.3,.03,12,1,false,-.9,1.8),lamb('#16263a'),x+.06,hy-.07,z,0,Math.PI/2,0)}};
  // dümen konsolu + dümen simidi
  k.helm=(cx,y0,yT,hw,hz,col)=>{K.add(rbox(.62,.16,hw*1.7,.1),std('#22303c',.5),cx,yT-.2,0);K.add(new THREE.BoxGeometry(.5,Math.max(.05,yT-.2-y0),hw*1.6),std(col,.5),cx+.02,(yT-.2+y0)/2,0);k.wheel(cx-.36,yT+.02,hz,cx-.1,yT-.08)};
  k.wheel=(x,y,z,xc,yc2,r=.2)=>{K.add(new THREE.TorusGeometry(r,.03,6,16),std('#7a4a21',.4),x,y,z,0,Math.PI/2,0);K.add(rodGeo([xc,yc2,z],[x,y,z],.025),ch)};
  // çatı donanımı: TAKSİ levhası, projektör, radar kemeri, seyir fenerleri, anten, korna, tutamak
  k.roofGear=(T,o={})=>{const rx0=T.xbH+.3,rw=T.hwH-.12,ry=T.top-.03,wht=std('#f4f6f6',.4),a=p=>[rx0+p[0],ry+p[1],p[2]];
    if(o.sign){const sx=o.signX,st2=textTex('sgn',256,80,(x,w,h)=>{x.fillStyle='#ffcf2e';x.fillRect(0,0,w,h);x.strokeStyle='#15181c';x.lineWidth=7;x.strokeRect(5,5,w-10,h-10);x.fillStyle='#15181c';x.font=TXF(56);x.textAlign='center';x.textBaseline='middle';x.fillText('TAKSİ',w/2,h/2+4)});
      const sb=mat2('sgnb',()=>new THREE.MeshStandardMaterial({color:'#ffcf2e',emissive:'#ffc21e',emissiveIntensity:.4,roughness:.4})),sf=mat2('sgnf',()=>new THREE.MeshStandardMaterial({map:st2,emissive:'#ffffff',emissiveMap:st2,emissiveIntensity:.4,roughness:.4}));
      K.add(rbox(.3,.5,1.62,.1),sb,sx,T.top+.13,0);for(const s of[-1,1]){K.add(new THREE.PlaneGeometry(1.5,.44),sf,sx+s*.153,T.top+.38,0,0,s*Math.PI/2,0);K.add(new THREE.CylinderGeometry(.035,.035,.16,6),ch,sx,T.top+.07,s*.55)}
      g.userData.sign={set emissiveIntensity(v){sb.emissiveIntensity=v*.4;sf.emissiveIntensity=v*.42}}}
    if(o.radar!==false){K.add(tubeGeo([[-.15,0,-rw],[.1,.5,-rw*.92],[.22,.78,-rw*.6],[.25,.84,0],[.22,.78,rw*.6],[.1,.5,rw*.92],[-.15,0,rw]].map(a),.06,40,6),wht);
      K.add(new THREE.CylinderGeometry(.3,.33,.13,14),wht,rx0+.25,ry+.98,0);K.add(new THREE.SphereGeometry(.3,14,6,0,TAU,0,Math.PI/2),wht,rx0+.25,ry+1.04,0,0,0,0,1,.45,1);K.add(new THREE.CylinderGeometry(.05,.07,.1,8),wht,rx0+.25,ry+.9,0);
      K.add(rodGeo(a([.2,.8,rw*.45]),a([-.25,2.5,rw*.45]),.016,.008),RUBBER());K.add(rodGeo(a([.2,.8,-rw*.3]),a([.2,1.55,-rw*.3]),.02),ch);
      K.add(new THREE.SphereGeometry(.07,8,6),basicM('#fff3c4'),rx0+.2,ry+1.6,-rw*.3);K.add(new THREE.SphereGeometry(.075,8,6),basicM('#19e36b'),rx0+.12,ry+.56,rw*.95);K.add(new THREE.SphereGeometry(.075,8,6),basicM('#ff3a2e'),rx0+.12,ry+.56,-rw*.95)}
    const fx=T.front-.42;if(o.spot!==false){K.add(new THREE.CylinderGeometry(.03,.03,.2,6),ch,fx,T.top+.08,0);K.add(new THREE.CylinderGeometry(.13,.1,.2,10),ch,fx+.02,T.top+.24,0,0,0,-Math.PI/2);g.userData.lamp=[fx+.13,T.top+.24,0]}
    for(const s of[-1,1]){if(o.horn!==false)K.add(new THREE.CylinderGeometry(.05,.022,.3,8),ch,fx-.1,T.top+.1,s*rw*.62,0,0,-Math.PI/2);
      if(o.rails!==false)K.add(tubeGeo([[T.xfH-.25,T.top-.07,s*(T.hwH+.02)],[T.xfH-.15,T.top+.05,s*(T.hwH-.06)],[(T.xfH+T.xbH)/2,T.top+.07,s*(T.hwH-.04)],[T.xbH+.2,T.top+.05,s*(T.hwH-.06)],[T.xbH+.1,T.top-.07,s*(T.hwH+.02)]],.028,20,5),ch)}};
  k.dome=(x,y,z=0,r=.3)=>{const wht=std('#f4f6f6',.4);K.add(new THREE.CylinderGeometry(r*.17,r*.23,.12,8),wht,x,y+.06,z);K.add(new THREE.CylinderGeometry(r,r*1.1,r*.43,14),wht,x,y+.12+r*.2,z);K.add(new THREE.SphereGeometry(r,14,6,0,TAU,0,Math.PI/2),wht,x,y+.12+r*.42,z,0,0,0,1,.45,1)};
  // seyir fenerleri (sancak yeşil, iskele kırmızı) ve beyaz tepe feneri
  k.navLights=(x,y,hw2,topXYZ)=>{K.add(new THREE.SphereGeometry(.075,8,6),basicM('#19e36b'),x,y,hw2);K.add(new THREE.SphereGeometry(.075,8,6),basicM('#ff3a2e'),x,y,-hw2);if(topXYZ)K.add(new THREE.SphereGeometry(.07,8,6),basicM('#fff3c4'),topXYZ[0],topXYZ[1],topXYZ[2])};
  // minderli sıra: xm ortası, bl boyu, zc ortası, sg hangi borda (arkalık o yana), y0 taban
  k.bench=(xm,bl,zc,sg,y0,o={})=>{const cush=o.cush||std(h0,.75),base=o.base||std('#fdfdf8',.5),wdt=o.w??.58;K.add(rbox(bl,.34,wdt,.08),base,xm,y0,zc);K.add(rbox(bl-.06,.11,wdt-.04,.1),cush,xm,y0+.34,zc);
    if(o.back!==false)K.add(new THREE.BoxGeometry(bl-.1,.34,.1),cush,xm,y0+.66,o.backZ??(zc+sg*(wdt/2+.02)),sg*-.22)};
  // enine sıra (kıç sırası): arkalığı kıça bakar
  k.benchX=(x,w,y0,o={})=>{const cush=o.cush||std(h0,.75),base=o.base||std('#fdfdf8',.5),dp=o.d??.62;K.add(rbox(dp,.34,2*w,.08),base,x,y0,0);K.add(rbox(dp-.06,.11,2*w-.08,.1),cush,x,y0+.34,0);
    if(o.back!==false)K.add(new THREE.BoxGeometry(.1,.34,2*w-.2),cush,x-(o.fwd?-1:1)*(dp/2-.06),y0+.66,0,0,0,(o.fwd?-1:1)*.14)};
  // tekli koltuk (sürat tekneleri)
  k.seat=(x,y,z,col,o={})=>{const m=std(col,.6),s=o.s??1;K.add(rbox(.52*s,.14,.5*s,.12),m,x,y+.3,z);K.add(new THREE.CylinderGeometry(.07,.11,.3,8),ch,x,y+.15,z);
    const gq=rbox(.14,.62*s,.5*s,.06);K.add(gq,m,x-.25*s,y+.38,z,0,0,.16);K.add(rbox(.1,.16,.3*s,.05),std('#f4f4ee',.6),x-.33*s,y+.98*s,z,0,0,.16)};
  // güneşlenme minderi
  k.pad=(x,y,z,len,wid,col,o={})=>{slabGeo(K,std(col,.8),x+len/2,x-len/2,wid/2,y,o.th??.14,{r:o.r??.22,bev:.05,under:false});
    if(o.pillow)for(const s of(wid>1.5?[-1,1]:[0]))K.add(rbox(.34,.12,Math.min(.7,wid*.4),.1),std('#f7f7f2',.8),x-len/2+.28,y+(o.th??.14),s*wid*.24)};
  // spor / radar kemeri: iki ayak + üst köprü (arkaya yatık)
  k.arch=(x,y0,hw2,hh,o={})=>{const rk=o.rake??.5,mat=o.mat||std('#f4f6f6',.35),r=o.r??.085,pts=[[x+rk*.2,y0,-hw2],[x-rk*.4,y0+hh*.6,-hw2*.97],[x-rk,y0+hh,-hw2*.8],[x-rk,y0+hh+.04,0],[x-rk,y0+hh,hw2*.8],[x-rk*.4,y0+hh*.6,hw2*.97],[x+rk*.2,y0,hw2]];
    K.add(tubeGeo(pts,r,48,7),mat);if(o.twin){const p2=pts.map(q=>[q[0]-.55,q[1],q[2]]);p2[0][0]-=.5;p2[6][0]-=.5;K.add(tubeGeo(p2,r,48,7),mat);for(const s of[-1,1])K.add(rodGeo([x-rk-.05,y0+hh,s*hw2*.5],[x-rk-.5,y0+hh,s*hw2*.5],r*.8),mat)}
    return{x:x-rk,y:y0+hh,hw:hw2*.8}};
  // direk (ahşap ya da metal), isteğe göre seren
  k.mast=(x,y0,hh,o={})=>{const mat=o.mat||std('#8a5a2b',.45),r=o.r??.1;K.add(new THREE.CylinderGeometry(r*.55,r,hh,8),mat,x,y0+hh/2,0);if(o.ball!==false)K.add(new THREE.SphereGeometry(r*.9,8,6),o.ballM||mat,x,y0+hh+r*.4,0);return y0+hh};
  k.spar=(a,b,r=.06,mat=std('#8a5a2b',.45))=>K.add(rodGeo(a,b,r,r*.8),mat);
  k.line=(a,b,r=.014,mat=RUBBER())=>K.add(rodGeo(a,b,r),mat);
  // kıç yüzme platformu (ayna kıçın gerisinde)
  k.swimPlat=(len=.7,o={})=>{const w=H.bs(-1)*(o.w??.94),y=o.y??.42;slabGeo(K,teakM('#c99a63'),-hl+.02,-hl-len,w,y,.09,{r:.2,side:std(h0,.3)});
    for(const s of[-1,1])K.add(rodGeo([-hl-len*.5,y-.3,s*w*.6],[-hl+.02,y-.02,s*w*.6],.035),ch);
    if(o.ladder!==false){for(const s of[-.16,.16])K.add(rodGeo([-hl-len+.02,y+.09,w*.55+s],[-hl-len-.02,y+.62,w*.55+s],.022),ch);K.add(rodGeo([-hl-len-.02,y+.62,w*.55-.16],[-hl-len-.02,y+.62,w*.55+.16],.022),ch)}};
  // ahşap tekne parçaları: baş/kıç bodoslama, kürekler, tente, lastik usturmaça, ağ yığını, yeke, fener
  k.post=(end,mat=wood,r=.06,up=.3)=>{const pts=[];for(let q=.52;q<1;q+=.03)pts.push([end*q*hl+.02*end,H.yk(end*q)-.01,0]);pts.push([end*hl+.03*end,H.ys(end),0],[end*hl+.05*end,H.ys(end)+up,0]);K.add(tubeGeo(pts,r,30,6),mat);return[end*hl+.05*end,H.ys(end)+up,0]};
  k.oars=(us,o={})=>{const len=o.len??4.2,shM=std('#7a4a21',.7),blM=std(o.blade||'#8a5a2b',.6);
    for(const ux of us)for(const sg of[-1,1]){const grp=new THREE.Group(),sh=new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,len,6),shM),bl=new THREE.Mesh(new THREE.BoxGeometry(.3,.95,.05),blM);
      sh.rotation.x=Math.PI/2;sh.position.z=len/2-.8;bl.rotation.x=Math.PI/2;bl.position.z=len-.8;grp.add(sh,bl);grp.position.set(ux*hl,H.ys(ux)+.12,sg*(H.bs(ux)-.02));grp.scale.z=sg;hull.add(grp);
      anim.push(t=>{const ph=t*2.6+ux*4,mv=moored<0&&Math.abs(boat.v)>3?1:.15;grp.rotation.y=sg*Math.sin(ph)*.45*mv;grp.rotation.x=sg*(.28+Math.cos(ph)*.16*mv)});
      K.add(new THREE.CylinderGeometry(.03,.03,.24,6),o.pin||ch,ux*hl,H.ys(ux)+.15,sg*(H.bs(ux)-.02))}};
  k.awning=(x0,x1,hw2,y,o={})=>{const c1=o.c1||'#ffffff',c2=o.c2||'#d62839',key='awn'+c1+c2,t=BTEX[key]||(BTEX[key]=(()=>{const q=canvasTex(64,8,x=>{for(let i=0;i<8;i++){x.fillStyle=i%2?c1:c2;x.fillRect(i*8,0,8,8)}});q.magFilter=THREE.NearestFilter;return q})());
    const m=mat2(key,()=>new THREE.MeshStandardMaterial({map:t,roughness:.8,side:THREE.DoubleSide})),NZ=8,p=[],uv=[],ix=[],cr=o.crown??.22;
    for(let i=0;i<=1;i++)for(let j=0;j<=NZ;j++){const f=j/NZ*2-1;p.push(i?x1:x0,y+cr*(1-f*f),f*hw2);uv.push(j/NZ,i)}for(let j=0;j<NZ;j++){const a=j,b=a+NZ+1;ix.push(a,a+1,b,b,a+1,b+1)}K.add(geoOf(p,ix,uv),m);
    const edge=std(c2,.7,0,{side:THREE.DoubleSide});for(const sg of[-1,1])K.add(geoOf([x0,y,sg*hw2,x1,y,sg*hw2,x1,y-.2,sg*hw2,x0,y-.2,sg*hw2],[0,1,2,0,2,3]),edge); // saçak
    for(const x of[x0,x1]){const q=[],iq=[];for(let j=0;j<=NZ;j++){const f=j/NZ*2-1;q.push(x,y+cr*(1-f*f),f*hw2,x,y-.2,f*hw2)}for(let j=0;j<NZ;j++){const a=j*2;iq.push(a,a+1,a+2,a+2,a+1,a+3)}K.add(geoOf(q,iq),edge)}
    const n=o.posts??3,pm=o.postM||wood,yb0=o.base||(()=>yd(0));for(let i=0;i<n;i++){const x=lerp(x0+.12,x1-.12,n>1?i/(n-1):.5);for(const sg of[-1,1])K.add(rodGeo([x,yb0(x/hl),sg*(hw2-.08)],[x,y,sg*(hw2-.08)],.04),pm)}};
  k.tires=(us)=>{for(const sg of[-1,1])for(const u of us){const y=H.ys(u)-.55,z=sg*(H.wAt(u,y)+.12);K.add(new THREE.TorusGeometry(.26,.11,7,14),RUBBER(),u*hl,y,z);K.add(rodGeo([u*hl,y+.26,z],[u*hl,H.ys(u)+.06,sg*(H.bs(u)-.04)],.02),rope)}};
  k.netPile=(x,y,z,S=1)=>{K.add(new THREE.SphereGeometry(1,10,7),std('#3d5a45',.95),x,y+.1,z,0,0,0,1.1*S,.42*S,1.25*S);for(let i=0;i<7;i++){const a=i*.9;K.add(new THREE.SphereGeometry(.11,8,6),std(i%2?'#f97316':'#facc15',.6),x+Math.cos(a)*.75*S,y+.32*S+.1*Math.sin(i*2.1),z+Math.sin(a)*.9*S)}};
  k.tiller=(x,y,len=1.4)=>{K.add(rodGeo([x,y,0],[x+len,y+.28,0],.045,.03),std('#7a4a21',.5));K.add(new THREE.CylinderGeometry(.06,.06,.3,8),std('#7a4a21',.5),x,y-.05,0)};
  k.lantern=(x,y,z,o={})=>{K.add(new THREE.CylinderGeometry(.1,.1,.2,8),basicM('#ffd98a'),x,y,z);K.add(new THREE.ConeGeometry(.15,.12,8),std('#3a2a18',.5,.4),x,y+.16,z);K.add(new THREE.CylinderGeometry(.12,.12,.03,8),std('#3a2a18',.5,.4),x,y-.11,z);if(o.lamp)g.userData.lamp=[x,y,z]};
  k.motors=(n,col=h0,o={})=>{for(let i=0;i<n;i++)outboard(K,-hl-.42-(o.dx||0),H.ys(-1)-.3+(o.dy||0),(i-(n-1)/2)*(o.gap??.98),col,o.S||1)};
  k.done=()=>{K.flush(hull);g.userData.night=night};
  return k}
