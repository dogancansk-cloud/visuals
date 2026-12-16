/* ================= Oyuncu tekneleri: 2B katalogdaki her teknenin 3B modeli =================
   2B'deki tanım (gövde tipi, iki renk, desen, kabin, süsler) burada 3B'ye çevrilir.
   Malzemeler parlak ve yansımalı (gökyüzü haritası); gövde tek parça ve yumuşak hatlı.
   16 Aralık 2026: taksi ailesi (k:'taxi') yeni yapım takımıyla kurulur (mkHull2 + house3 + taxi3, aşağıda "Yeni yapım takımı").
   Öbür gövde tipleri (kayik, wood, ferry, cat, speed, yacht, dragon) şimdilik eski mkHull/cabin yolunu kullanır; sırayla yeni takıma taşınacak. */
const BSC=.41,BWS=.35; // 2B ölçüsü → 3B boy ve en
const PM={};
const std=(c,r=.5,m=0,o)=>{const k=c+'|'+r+'|'+m+'|'+(o?JSON.stringify(o):'');return PM[k]||(PM[k]=new THREE.MeshStandardMaterial(Object.assign({color:new THREE.Color(c).multiplyScalar(.84),roughness:r,metalness:m},o||{})))}; // biraz koyu: güneşte beyaza yanmasın
const GLASS=()=>std('#1f3d52',.07,.45,{envMapIntensity:1.6}),CHROME=()=>std('#e3e9ec',.2,1,{envMapIntensity:1.1}),RUBBER=()=>std('#1b2024',.85,0);
const HK={
 kayik:{dk:.95,rise:.6,srise:.6,draft:.45,b0:-.05,pw:1.9,stern:'point',s0:.05,spw:1.9,drop:.5,vee:.55,stem:.7,flare:.82,cabH:1.7},
 wood:{dk:1.35,rise:1.05,srise:.5,draft:.75,b0:-.1,pw:1.8,stern:'round',s0:.45,drop:.28,vee:.45,stem:.78,flare:.85,cabH:1.9},
 ferry:{dk:1.75,rise:.35,srise:0,draft:.85,b0:.42,pw:2.3,stern:'transom',s0:.75,tuck:.1,drop:.1,vee:.25,stem:.86,flare:.95,cabH:2.3},
 cat:{dk:1.45,rise:.35,srise:0,draft:.7,b0:-.3,pw:1.5,stern:'transom',s0:.8,tuck:.05,drop:.05,vee:.5,stem:.8,flare:.9,cabH:1.9},
 taxi:{dk:1.75,rise:.8,srise:0,draft:.85,b0:0,pw:1.7,stern:'transom',s0:.8,tuck:.14,drop:.2,vee:.35,stem:.82,flare:.88,cabH:2.15},
 speed:{dk:1.3,rise:.5,srise:0,draft:.65,b0:-.5,pw:1.5,stern:'transom',s0:.9,tuck:.06,drop:.07,vee:.45,stem:.8,flare:.86,cabH:1.2},
 yacht:{dk:2,rise:1,srise:.1,draft:.95,b0:-.08,pw:1.6,stern:'transom',s0:.85,tuck:.1,drop:.12,vee:.35,stem:.83,flare:.9,cabH:2.2},
 dragon:{dk:1.3,rise:1.5,srise:.7,draft:.65,b0:-.4,pw:1.5,stern:'point',s0:.5,spw:1.6,drop:.1,vee:.45,stem:.75,flare:.86,cabH:1.2}};
/* gövde: u = -1 (kıç) … 1 (pruva). Tek geometri, UV'li: desen dokusu sancak ve iskele için ayrı yarılarda */
function mkHull(o){const hl=o.L/2,hw=o.W/2,dk=o.dk,dr=o.draft,b0=o.b0,pw=o.pw,s0=o.s0,sk=o.stern,st=o.stem,fl=o.flare,NS=o.ns||44,NR=6;
  const yTop=u=>dk+(u>.1?o.rise*Math.pow((u-.1)/.9,2):0)+(u<-.35?(o.srise||0)*Math.pow((-.35-u)/.65,2):0);
  const plan=(u,sh)=>{const bb=b0-.14*sh,tip=1-(1-st)*sh;let w=hw*(1-(1-fl)*sh);
    if(u>bb)w*=Math.max(0,1-Math.pow(clamp((u-bb)/(tip-bb),0,1),pw));
    if(u<-s0){const t=clamp((-s0-u)/(1-s0),0,1);
      if(sk==='round')w*=Math.sqrt(Math.max(0,1-t*t));else if(sk==='point')w*=Math.max(0,1-Math.pow(clamp((-s0-u)/(tip-s0),0,1),o.spw||1.8));else w*=1-(o.tuck||.1)*t*(1+sh)}
    return w};
  const yBot=u=>{let y=-dr;if(u>st)y=lerp(-dr,yTop(1)*.96,clamp((u-st)/(1-st),0,1));if(sk==='point'&&u<-st)y=lerp(-dr,yTop(-1)*.96,clamp((-st-u)/(1-st),0,1));return y};
  const wAt=(u,y)=>{const yt=yTop(u),yb=Math.max(yBot(u),0);if(y>=yb)return lerp(plan(u,1),plan(u,0),Math.pow(clamp((y-yb)/Math.max(.01,yt-yb),0,1),.7));return plan(u,1)*(1-o.vee*Math.pow(clamp(-y/dr,0,1),1.4))};
  const YMIN=-dr-.35,YMAX=Math.max(yTop(1),yTop(-1))+.05,V=y=>.01+.48*clamp((y-YMIN)/(YMAX-YMIN),0,1);
  const pos=[],uv=[],idx=[],row=NR+2;
  for(let sd=0;sd<2;sd++){const sg=sd?-1:1,base=pos.length/3;
    for(let i=0;i<=NS;i++){const u=-1+2*i/NS,yb=yBot(u),yt=yTop(u),mid=Math.abs(u)<st?1:0;
      for(let r=0;r<row;r++){let y,w;if(r===0){y=yb-.3*mid;w=0}else{y=lerp(yb,yt,(r-1)/NR);w=wAt(u,y)}pos.push(u*hl,y,sg*w);uv.push((u+1)/2,V(y)+(sd?.5:0))}}
    for(let i=0;i<NS;i++)for(let r=0;r<row-1;r++){const a=base+i*row+r,b=a+row,c=a+1,d=b+1;if(sd)idx.push(a,c,b,b,c,d);else idx.push(a,b,c,b,d,c)}}
  const mk=(p,i,u2)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));if(u2)g.setAttribute('uv',new THREE.Float32BufferAttribute(u2,2));g.setIndex(i);g.computeVertexNormals();return g};
  const H={hull:mk(pos,idx,uv),yTop,wAt,hl,hw,YMIN,YMAX,dk};
  // güverte
  {const p=[],t=[],ix=[];for(let i=0;i<=NS;i++){const u=-1+2*i/NS,y=yTop(u)-o.drop,w=Math.max(0,wAt(u,y)-.05);p.push(u*hl,y,w,u*hl,y,-w);t.push(u*hl/3,w/3,u*hl/3,-w/3)}
   for(let i=0;i<NS;i++){const a=i*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}H.deck=mk(p,ix,t)}
  // borda üst şeridi (kuşak): bordanın üst kenarını izler
  H.sheer=(bh,off,rep)=>{const p=[],t=[],ix=[];for(let sd=0;sd<2;sd++){const sg=sd?-1:1,b=p.length/3;
      for(let i=0;i<=NS;i++){const u=-1+2*i/NS,yt=yTop(u)+.03,y0=yt-bh;p.push(u*hl,y0,sg*(wAt(u,y0)+off),u*hl,yt,sg*(wAt(u,yt)+off));t.push((u+1)/2*rep,0,(u+1)/2*rep,1)}
      for(let i=0;i<NS;i++){const a=b+i*2;if(sd)ix.push(a,a+1,a+2,a+1,a+3,a+2);else ix.push(a,a+2,a+1,a+1,a+2,a+3)}}return mk(p,ix,t)};
  // ayna kıç (düz kıç) kapağı
  if(sk==='transom'){const p=[],ix=[],u=-1,yb=yBot(u),yt=yTop(u);for(let r=0;r<=NR;r++){const y=lerp(yb,yt,r/NR),w=wAt(u,y);p.push(-hl,y,w,-hl,y,-w)}
    p.push(-hl,yb-.3,0);const k=(NR+1)*2;ix.push(0,1,k);for(let r=0;r<NR;r++){const a=r*2;ix.push(a,a+2,a+1,a+1,a+2,a+3)}H.transom=mk(p,ix)}
  return H}
const BTEX={};
function canvasTex(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
// gövde deseni: üst yarı sancak, alt yarı iskele
function hullTex(key,d,H,S=1){if(BTEX[key])return BTEX[key];const h0=d.h[0],h1=d.h[1],wood=d.k==='kayik'||d.k==='wood';
  return BTEX[key]=canvasTex(512*S,256*S,x=>{x.scale(S,S);const W=512,f=y=>clamp((y-H.YMIN)/(H.YMAX-H.YMIN),0,1);
    for(let sd=0;sd<2;sd++){const top=sd?0:128,Y=y=>top+(1-f(y))*128,yw=Y(S>1?.1:.02),above=(fn)=>{x.save();x.beginPath();x.rect(0,top,W,yw-top);x.clip();fn();x.restore()};
      x.fillStyle=d.p==='split'&&sd?h1:h0;x.fillRect(0,top,W,128);
      above(()=>{x.fillStyle=h1;
        if(d.p==='stripe'){x.fillRect(0,Y(H.dk*.72),W,Y(H.dk*.4)-Y(H.dk*.72))}
        else if(d.p==='bands'){for(let k=0;k<8;k+=2)x.fillRect(k*W/8,top,W/8,128)}
        else if(d.p==='diag'){for(let q=-128;q<W+128;q+=58){x.beginPath();x.moveTo(q,top+128);x.lineTo(q+26,top+128);x.lineTo(q+26+70,top);x.lineTo(q+70,top);x.closePath();x.fill()}}
        if(wood||d.p==='planks'){x.strokeStyle=d.p==='planks'?h1:'rgba(40,24,10,.28)';x.globalAlpha=d.p==='planks'?.7:1;x.lineWidth=1.3;for(let y=.12;y<H.YMAX;y+=.24){x.beginPath();x.moveTo(0,Y(y));x.lineTo(W,Y(y));x.stroke()}x.globalAlpha=1}});
      x.fillStyle=wood?'#6e2a20':'#16293a';x.fillRect(0,yw,W,top+128-yw);x.fillStyle='rgba(255,255,255,.95)';if(S>1)x.fillRect(0,Y(.3),W,yw-Y(.3)+1);else x.fillRect(0,yw-1.5,W,3)}})}
function rbox(w,h,d,r){const s=new THREE.Shape(),x=w/2,z=d/2;r=Math.min(r,x,z);s.moveTo(-x+r,-z);s.lineTo(x-r,-z);s.quadraticCurveTo(x,-z,x,-z+r);s.lineTo(x,z-r);s.quadraticCurveTo(x,z,x-r,z);s.lineTo(-x+r,z);s.quadraticCurveTo(-x,z,-x,z-r);s.lineTo(-x,-z+r);s.quadraticCurveTo(-x,-z,-x+r,-z);
  const g=new THREE.ExtrudeGeometry(s,{depth:h,bevelEnabled:false,curveSegments:4});g.rotateX(-Math.PI/2);return g}
// kabin: öne ve arkaya yatık yan profil, yuvarlatılmış kenar
function cabGeo(len,h,wid,rf,rr){const s=new THREE.Shape();s.moveTo(-len/2,0);s.lineTo(len/2,0);s.lineTo(len/2-rf,h);s.lineTo(-len/2+rr,h);s.closePath();
  const b=Math.min(.14,wid*.08),g=new THREE.ExtrudeGeometry(s,{depth:wid-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:2,curveSegments:1});g.translate(0,0,-wid/2+b);return g}
/* ================= Yeni yapım takımı (taksi ailesi) =================
   Gövde omurga–çene–küpeşte kesitlerinden örülür (sert çene, pruvada dışa açılan borda, eğik baş bodoslama, alçak havuzluk).
   Kamara yuvarlak köşeli halkalar arasında kurulur: gövde + saydam cam kuşağı + dikmeler + saçaklı çatı.
   Aynı malzemeli parçalar tek ağda birleşir; ayrıntı artsa da çizim çağrısı azalır. */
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
const HK2={taxi:{dk:1.46,rise:1.12,srise:.1,draft:.8,b0:-.12,pw:2.1,s0:.62,tuck:.12,cw:.86,cy:.15,cbow:1.15,fore:.5,sp:2.8,bul:.28,sole:.7,cabH:2.2}};
/* gövde: u = -1 (kıç) … 1 (pruva). Kesit: omurga → çene (dip), çene → küpeşte (borda). Dip ile borda arasında sert kenar kalır. */
function mkHull2(o){const hl=o.L/2,hw=o.W/2,NS=o.ns||44,NB=3,NT=6,pw=Math.pow;
  const ys=u=>o.dk+(u>-.25?o.rise*pw((u+.25)/1.25,2.1):o.srise*pw((-.25-u)/.75,2));
  const bs=u=>{let w=hw;if(u>o.b0)w*=1-pw((u-o.b0)/(1-o.b0),o.pw);else if(u<-o.s0)w*=1-o.tuck*pw((-o.s0-u)/(1-o.s0),2);return Math.max(0,w)};
  const Y1=ys(1),yk=u=>u<=o.fore?-o.draft*(.8+.2*(u+1)/(o.fore+1)):-o.draft+(Y1+o.draft)*pw((u-o.fore)/(1-o.fore),o.sp);
  const yc0=u=>o.cy+(u>-.1?(o.cbow-o.cy)*pw((u+.1)/1.1,1.8):0);
  let us=1;for(let u=o.fore;u<1;u+=.002)if(yk(u)>=yc0(u)){us=u;break} // çenenin baş bodoslamaya kavuştuğu yer
  const yc=u=>Math.max(yc0(u),yk(u)),cb0=o.b0-.12;
  const bc=u=>{if(u>=us)return 0;let w=hw*o.cw;if(u>cb0)w*=1-pw((u-cb0)/(us-cb0),o.pw*.85);else if(u<-o.s0)w*=1-o.tuck*1.15*pw((-o.s0-u)/(1-o.s0),2);return Math.min(w,bs(u)*.97)};
  const fe=u=>lerp(.9,1.9,sst(-.05,.75,u)); // pruvaya doğru borda içbükeyleşir (açılan baş)
  const top=(u,s)=>{const c=bc(u),y0=yc(u);return[y0+(ys(u)-y0)*s,c+(bs(u)-c)*pw(s,fe(u))]}; // [y, yarı en]
  const bot=(u,s)=>{const k=yk(u);return[k+(yc(u)-k)*pw(s,1.2),bc(u)*s]};
  const wAt=(u,y)=>{u=clamp(u,-1,1);const y0=yc(u),c=bc(u);if(y>=y0)return c+(bs(u)-c)*pw(clamp((y-y0)/Math.max(.001,ys(u)-y0),0,1),fe(u));const k=yk(u);return c*pw(clamp((y-k)/Math.max(.001,y0-k),0,1),1/1.2)};
  const US=[];for(let i=0;i<=NS;i++)US.push(-1+2*(1-pw(1-i/NS,1.3))); // pruvada sık istasyon
  const YMIN=-o.draft-.1,YMAX=Y1+.05,V=y=>.01+.48*clamp((y-YMIN)/(YMAX-YMIN),0,1);
  const pos=[],uv=[],idx=[],row=NB+NT+2;
  for(let sd=0;sd<2;sd++){const sg=sd?-1:1,base=pos.length/3,v0=sd?.5:0;
    for(let i=0;i<=NS;i++){const u=US[i];
      for(let r=0;r<=NB;r++){const q=bot(u,r/NB);pos.push(u*hl,q[0],sg*q[1]);uv.push((u+1)/2,V(q[0])+v0)}
      for(let r=0;r<=NT;r++){const q=top(u,r/NT);pos.push(u*hl,q[0],sg*q[1]);uv.push((u+1)/2,V(q[0])+v0)}}
    for(let i=0;i<NS;i++)for(let r=0;r<row-1;r++){if(r===NB)continue;const a=base+i*row+r,b=a+row,c=a+1,d=b+1;if(sd)idx.push(a,c,b,b,c,d);else idx.push(a,b,c,b,d,c)}
    // ayna kıç (yarısı)
    const Q=[];for(let r=0;r<=NB;r++)Q.push(bot(-1,r/NB));for(let r=1;r<=NT;r++)Q.push(top(-1,r/NT));const yC=(ys(-1)+yk(-1))/2,c0=pos.length/3;
    pos.push(-hl,yC,0);uv.push(.002,V(yC)+v0);for(const q of Q){pos.push(-hl,q[0],sg*q[1]);uv.push(.002,V(q[0])+v0)}pos.push(-hl,ys(-1),0);uv.push(.002,V(ys(-1))+v0);
    for(let j=0;j<=Q.length-1;j++){const a=c0+1+j,b=a+1;if(sd)idx.push(c0,b,a);else idx.push(c0,a,b)}}
  const sta=(u0,u1)=>{const a=[u0];for(const u of US)if(u>u0+1e-3&&u<u1-1e-3)a.push(u);a.push(u1);return a};
  // boyuna şerit: prof(u) → [[y, yarı en], …]; iki bordaya da örülür. Yüzün baktığı yön kesitin gidiş yönüne göredir (yukarı giden dışa, içe giden yukarı bakar)
  const strip=(u0,u1,prof,uvf)=>{const S=sta(u0,u1),p=[],t=[],ix=[];let m=0;
    for(let sd=0;sd<2;sd++){const sg=sd?-1:1,base=p.length/3;
      for(const u of S){const q=prof(u);m=q.length;for(let j=0;j<m;j++){p.push(u*hl,q[j][0],sg*q[j][1]);const w=uvf?uvf(u,j,q[j],sg):null;t.push(w?w[0]:0,w?w[1]:0)}}
      for(let i=0;i<S.length-1;i++)for(let j=0;j<m-1;j++){const a=base+i*m+j,b=a+m,c=a+1,d=b+1;if(sd)ix.push(a,c,b,b,c,d);else ix.push(a,b,c,b,d,c)}}
    return geoOf(p,ix,t)};
  return{hull:geoOf(pos,idx,uv),ys,yTop:ys,bs,bc,yc,yk,wAt,us,hl,hw,YMIN,YMAX,dk:o.dk,strip}}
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
/* kamara: o = {xf,xb,hw,y0,h,col,top (çatı rengi), open (arkası açık), ovh (arkaya uzayan saçak)} */
function house3(K,o){const{xf,xb,hw,y0,h}=o,rf=o.rf??Math.min(.6,hw*.42),rb=o.rb??.2,yS=y0+h*.45,yH=y0+h*.95,rk=o.rake??h*.27,hwH=hw-.03-h*.07,xfH=xf-.04-rk,xbH=xb+.07;
  const R0=ringOf(xf,xb,hw,rf,rb),R1=ringOf(xf-.04,xb+.02,hw-.03,rf,rb),R2=ringOf(xfH,xbH,hwH,rf*.9,rb),body=std(o.col,.4,0,{side:THREE.DoubleSide}),gl=CABGL();
  const f0=o.open?IB+NF-1:0,f1=o.open?IB+1+RN:RN; // arkası açıksa arka kenarın ortası boş kalır
  K.add(wallGeo(R0,y0-.35,R1,yS,f0,f1),body);K.add(wallGeo(R1,yS,R2,yH,f0,f1),gl);
  const fr=(a,b,t0=0,t1=1)=>K.add(wallGeo(R1,yS,R2,yH,a,b,t0,t1,.024),body);
  fr(f0,f1,0,.07);fr(0,RN,.9,1);                                             // alt ve üst çerçeve
  for(const m of[NF/3,2*NF/3])fr(m-.13,m+.13);                                // ön cam bölmeleri
  for(const c of[IFR,IFL])fr(c+NCR/2-.8,c+NCR/2+.8);                            // ön köşe dikmeleri
  fr(IRT+NSD*.55-.15,IRT+NSD*.55+.15);fr(IL+NSD*.45-.15,IL+NSD*.45+.15);        // yan dikmeler
  {const P=(f,t)=>{const a=ringAt(R1,f),b=ringAt(R2,f);return[lerp(a[0],b[0],t)+.045,lerp(yS,yH,t),lerp(a[1],b[1],t)]};for(const m of[NF/6,NF/2,5*NF/6])K.add(rodGeo(P(m-.3,.1),P(m+.3,.6),.013),RUBBER())} // silecekler
  if(o.open){fr(IBR+NCR*.4,IB+1);fr(IB+NF-1,IBL+NCR*.6)}else{fr(IBR+NCR/2-.9,IBR+NCR/2+.9);fr(IBL+NCR/2-.9,IBL+NCR/2+.9)}
  // çatı: öne siperlik, arkaya saçak; kenarı yuvarlak, üstü hafif bombeli
  const ov=o.ovh||0,RR=dd=>ringOf(xfH+.38+dd,xbH-ov-dd*.7,hwH+.17+dd,.38+dd,.3+dd),A=RR(-.05),Bm=RR(0),C=RR(-.05),D=RR(-.2),tm=std(o.top||o.col,.34);
  K.add(wallGeo(A,yH,Bm,yH+.07),body);K.add(wallGeo(Bm,yH+.07,C,yH+.16),body);K.add(wallGeo(C,yH+.16,D,yH+.185),body);K.add(capGeo(D,yH+.185,yH+.23,true),tm);K.add(capGeo(A,yH,yH,false),o.ceil||body);
  return{cx:(xf+xb)/2,y0,top:yH+.2,front:xfH+.38,back:xbH-ov,yS,yH,hwH,xfH,xbH,xf,xb,hw}}
function outboard(K,x,y,z,col){const wh=std('#eef0ef',.28),dk=std('#272e34',.35,.2),md=std('#49535a',.45,.3),Z=Math.PI/2,R=(a,b,w,r)=>ringOf(x+a,x+b,w,r,r*1.15);
  const A=R(.24,-.5,.25,.18),B=R(.28,-.56,.28,.2),C=R(.25,-.52,.27,.2),D=R(.14,-.4,.19,.16),E=R(.02,-.26,.08,.07);
  K.add(wallGeo(A,y-.2,B,y-.02),dk,0,0,z);K.add(wallGeo(B,y-.02,C,y+.3),wh,0,0,z);K.add(wallGeo(C,y+.3,D,y+.42),wh,0,0,z);K.add(wallGeo(D,y+.42,E,y+.46),wh,0,0,z);K.add(capGeo(E,y+.46,y+.46,true),wh,0,0,z);
  K.add(wallGeo(B,y-.02,C,y+.3,0,RN,.3,.48,.008),std(col,.35),0,0,z);                                                                 // renk şeridi
  K.add(new THREE.BoxGeometry(.2,.9,.24),md,x-.02,y-.62,z);K.add(new THREE.BoxGeometry(.4,.5,.42),dk,x+.36,y-.3,z);
  K.add(new THREE.BoxGeometry(.56,.04,.36),md,x-.12,y-1.05,z);K.add(new THREE.CapsuleGeometry(.09,.3,3,8),md,x-.06,y-1.2,z,0,0,Z);K.add(new THREE.BoxGeometry(.24,.22,.035),md,x-.04,y-1.36,z)}
/* taksi ailesi: gövde, güverte, kamara ve donanım. Döndürdüğü çapa noktalarıyla bayrak, yılbaşı süsü, yolcu ve kasalar yerleştirilir */
function taxi3(d,B,id,L,W,hull,g){const P=HK2.taxi,H=mkHull2(Object.assign({},P,{L,W})),K=Kit3(),hl=H.hl,X=d.x||[],has=k=>X.includes(k),h0=d.h[0],h1=d.h[1];
  const lum=c=>{const q=new THREE.Color(c);return q.r*.3+q.g*.59+q.b*.11},ch=CHROME(),night=[];
  const ccol=(d.cab&&d.cab[3])||'#fdfdf8',cl=d.cab?d.cab[1]:10,cw=d.cab?d.cab[2]:9;
  // yerleşim: ön güverte · kamara · saçak altı · havuzluk (sıralar) · kıç güverte (kasalar) · motorlar
  const hwC=cw/d.W*W*.49,xf=hl*.36,lp=clamp(cl*BSC*.88,3.2,hl*.62),xb=xf-lp,uC=xb/hl;
  const yd=u=>H.ys(u)-P.bul,ySole=u=>H.ys(u)-P.sole,wd=u=>Math.max(0,H.wAt(u,yd(u))-.07),wsl=u=>Math.max(0,H.wAt(u,ySole(u))-.08);
  const hk='n|'+id+'|'+h0+h1+d.p,hm=mat2(hk,()=>new THREE.MeshStandardMaterial({color:new THREE.Color('#fff').multiplyScalar(.84),map:hullTex(hk,d,H,2),roughness:.27}));
  K.add(H.hull,hm);
  // güverteler ve küpeşte içi
  const dkM=has('teak')?teakM(d.dk||'#c99a63'):std(d.dk||'#f3ecd8',.8),soleM=teakM('#c99a63'),lin=std(ccol,.5,0,{side:THREE.DoubleSide}),duv=(u,j,q,sg)=>[u*hl/3,sg*q[1]/3];
  const lip=u=>Math.max(0,H.bs(u)-.16);
  K.add(H.strip(uC,1,u=>[[yd(u),wd(u)],[yd(u),0]],duv),dkM);K.add(H.strip(uC,1,u=>[[H.ys(u)+.04,lip(u)],[yd(u),wd(u)]]),lin);
  K.add(H.strip(-1,uC,u=>[[ySole(u),wsl(u)],[ySole(u),0]],duv),soleM);K.add(H.strip(-1,uC,u=>[[H.ys(u)+.04,lip(u)],[ySole(u),wsl(u)]]),lin);
  const quad=(a,b,c,e)=>geoOf([...a,...b,...c,...e],[0,1,2,0,2,3]);
  K.add(quad([xb,ySole(uC),-wsl(uC)],[xb,ySole(uC),wsl(uC)],[xb,yd(uC),wd(uC)],[xb,yd(uC),-wd(uC)]),lin);                          // havuzluk basamağı
  {const x=-hl+.14,w0=wsl(-1),w1=lip(-1);K.add(quad([x,ySole(-1),w0],[x,ySole(-1),-w0],[x,H.ys(-1)+.04,-w1],[x,H.ys(-1)+.04,w1]),lin)} // kıç aynalığın içi
  // küpeşte: ahşap kapak, lastik usturmaça kuşağı, taksi kuşağı
  const wood=std('#9c5b2b',.3),clampY=(u,y)=>Math.max(y,H.yk(u)+.02);
  K.add(H.strip(-1,1,u=>[[H.ys(u)+.05,H.bs(u)+.05],[H.ys(u)+.05,Math.max(0,H.bs(u)-.17)]]),wood);
  K.add(new THREE.BoxGeometry(.3,.09,2*H.bs(-1)+.08),wood,-hl+.13,H.ys(-1)+.005,0);
  K.add(H.strip(-1,1,u=>{const y=H.ys(u),w=H.bs(u),y0=clampY(u,y-.13);return[[y0,H.wAt(u,y0)],[clampY(u,y-.1),w+.07],[y-.01,w+.085],[y+.05,w+.05]]}),RUBBER());
  const bw=d.p==='check'?.38:d.p==='rim'?.4:.14,yb=u=>H.ys(u)-.15,dark=lum(h1)<.35,c1=dark?'#ffffff':h1,c2=dark?h1:'#141b22';
  let beltM;const belt=(y0f,y1f,off,uvf)=>H.strip(-1,1,u=>{const b=clampY(u,y1f(u)),a=Math.min(b,clampY(u,y0f(u))),m=(a+b)/2;return[[a,H.wAt(u,a)+off],[m,H.wAt(u,m)+off],[b,H.wAt(u,b)+off]]},uvf);
  if(d.p==='check'){const rep=Math.round(L/bw),t=BTEX['chk'+c1+c2]||(BTEX['chk'+c1+c2]=(()=>{const q=canvasTex(32,32,x=>{x.fillStyle=c1;x.fillRect(0,0,32,32);x.fillStyle=c2;x.fillRect(0,0,16,16);x.fillRect(16,16,16,16)});q.wrapS=THREE.RepeatWrapping;q.magFilter=THREE.NearestFilter;return q})());
    beltM=mat2('chk'+c1+c2,()=>new THREE.MeshStandardMaterial({color:new THREE.Color('#fff').multiplyScalar(.84),map:t,roughness:.35}));K.add(belt(u=>yb(u)-bw,yb,.014,(u,j)=>[(u+1)/2*rep,j/2]),beltM)}
  else K.add(belt(u=>yb(u)-bw,yb,.014),beltM=std(d.p==='rim'?h1:'#14283c',.33));
  if(has('gold'))K.add(belt(u=>yb(u)-bw-.11,u=>yb(u)-bw-.035,.016),std('#d4a017',.25,1));
  {const x=-hl-.014,y1=yb(-1),y0=y1-bw,tq=(ya,yb2,r)=>{const wa=H.wAt(-1,ya),wb=H.wAt(-1,yb2);return geoOf([x,ya,wa,x,ya,-wa,x,yb2,-wb,x,yb2,wb],[0,2,1,0,3,2],[0,0,r,0,r,1,0,1])};
   K.add(tq(y0,y1,2*H.wAt(-1,y0)/bw),beltM);if(has('gold'))K.add(tq(y0-.11,y0-.035,1),std('#d4a017',.25,1));K.add(new THREE.BoxGeometry(.1,.15,2*H.bs(-1)+.12),RUBBER(),-hl-.03,H.ys(-1)-.055,0);
   if(d.p==='check'||has('sign')){const tc=lum(h0)>.62?'#14283c':'#ffffff',zc=H.wAt(-1,y0-.3)*.6,yt=y0-(has('gold')?.36:.28);['BOĞAZ','TAKSİ'].forEach((w,i)=>{const tk='tn'+i+tc,t=textTex(tk,256,64,(c,cw,ch)=>{c.clearRect(0,0,cw,ch);c.font=TXF(50);c.textAlign='center';c.textBaseline='middle';c.fillStyle=tc;c.fillText(w,cw/2,ch/2+3)});
     K.add(new THREE.PlaneGeometry(1.2,.3),mat2(tk,()=>new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.4})),x-.004,yt,(i?1:-1)*zc,0,-Math.PI/2,0)})}}
  // lumbuzlar: ön bordada ikişer tane
  for(const sg of[-1,1])for(const u of[.48,.585]){const y=(H.yc(u)+yb(u)-bw)/2+.06,w=H.wAt(u,y),e=.02,n=new THREE.Vector3(-(H.wAt(u+e,y)-H.wAt(u-e,y))/(2*e*hl),-(H.wAt(u,y+.05)-H.wAt(u,y-.05))/.1,1).normalize();n.z*=sg;
    const mk=(r,h,m,o)=>{const gq=new THREE.CylinderGeometry(r,r,h,14);gq.applyQuaternion(_rq.setFromUnitVectors(_ry,n));gq.translate(u*hl+n.x*o,y+n.y*o,sg*w+n.z*o);K.add(gq,m)};mk(.155,.04,ch,.01);mk(.11,.05,GLASS(),.012)}
  K.add(H.strip(-1,H.us-.03,u=>{const y=H.yc(u),c=H.bc(u);return[[y-.04,c*.99],[y+.005,c+.075],[y+.09,H.wAt(u,y+.09)]]}),std('#f4f4ee',.4)); // çene serpinti çıtası
  {const pts=[];for(let u=H.us-.12;u<1;u+=.025)pts.push([u*hl+.02,H.yk(u),0]);pts.push([hl+.02,H.ys(1),0]);K.add(tubeGeo(pts,.036,28,5),ch)}  // baş bodoslama şeridi
  // bordada TAKSİ yazısı (taksi kuşaklı teknelerde)
  if(d.p==='check'||has('sign')){const u0=-.07,u1=u0+2.3/hl,tc=lum(h0)>.62?'#14283c':'#ffffff',tk='ttx'+tc,t=textTex(tk,256,64,(x,w,h)=>{x.clearRect(0,0,w,h);x.font=TXF(54);x.textAlign='center';x.textBaseline='middle';x.fillStyle=tc;x.fillText('TAKSİ',w/2,h/2+3)});
    const a=u=>.3,b=u=>yb(u)-bw-(has('gold')?.16:.07);
    const sp=H.strip(u0,u1,u=>{const lo=a(u),hi=b(u),m=(lo+hi)/2;return[[lo,H.wAt(u,lo)+.016],[m,H.wAt(u,m)+.016],[hi,H.wAt(u,hi)+.016]]},(u,j,q,sg)=>{const f=(u-u0)/(u1-u0);return[sg>0?f:1-f,j/2]});
    K.add(sp,mat2(tk,()=>new THREE.MeshStandardMaterial({map:t,transparent:true,depthWrite:false,roughness:.4})))}
  // usturmaçalar
  const rope=std('#d9cfb4',.9);
  {const fw=std('#f2f1ea',.55),fb=std('#17324a',.5);
   for(const sg of[-1,1])for(const u of[-.7,-.36,.47]){const x=u*hl,y=H.ys(u)-.66,z=sg*(H.wAt(u,y)+.2);K.add(new THREE.CapsuleGeometry(.17,.4,4,10),fw,x,y,z);
     K.add(new THREE.CylinderGeometry(.176,.176,.1,10),fb,x,y+.26,z);K.add(new THREE.CylinderGeometry(.176,.176,.1,10),fb,x,y-.26,z);K.add(rodGeo([x,y+.36,z],[x,H.ys(u)+.08,sg*(H.bs(u)-.04)],.022),rope)}}
  // pruva korkuluğu: tek parça üst boru, ara boru, dikmeler
  {const us=[.34,.46,.58,.7,.82,.92],P3=(u,sg,hh)=>[u*hl,H.ys(u)+.06+hh,sg*Math.max(0,H.bs(u)-.1)],tip=hh=>[hl*.985,H.ys(1)+.06+hh,0];
   const loop=hh=>{const a=[P3(.27,1,hh*.05)];for(const u of us)a.push(P3(u,1,hh));a.push(tip(hh));for(const u of us.slice().reverse())a.push(P3(u,-1,hh));a.push(P3(.27,-1,hh*.05));return a};
   K.add(tubeGeo(loop(.68),.04,72,6),ch);K.add(tubeGeo(loop(.36).slice(1,-1),.022,56,5),ch);
   for(const sg of[-1,1])for(const u of us)K.add(rodGeo(P3(u,sg,0),P3(u,sg,.68),.03),ch);K.add(rodGeo(tip(0),tip(.68),.03),ch)}
  // koç boynuzları, demir, ırgat, lumbuz
  const cleat=(x,y,z)=>{K.add(new THREE.CapsuleGeometry(.032,.24,2,6),ch,x,y+.1,z,0,0,Math.PI/2);for(const q of[-.07,.07])K.add(new THREE.CylinderGeometry(.03,.042,.1,6),ch,x+q,y+.05,z)};
  for(const sg of[-1,1]){cleat(hl*.8,yd(.8),sg*Math.max(.2,wd(.8)-.22));cleat(hl*.08,yd(.08),sg*(wd(.08)-.16));cleat(-hl+.13,H.ys(-1)+.05,sg*(H.bs(-1)-.4))}
  {const y=yd(.84);K.add(new THREE.CylinderGeometry(.12,.12,.34,10),ch,hl*.8,y+.17,0,Math.PI/2);K.add(new THREE.BoxGeometry(.34,.12,.42),std('#dfe3e4',.4,.6),hl*.8,y+.06,0);
   K.add(rodGeo([hl*.82,y+.2,0],[hl+.04,H.ys(1)+.1,0],.028),ch);K.add(new THREE.BoxGeometry(.34,.07,.2),ch,hl-.1,H.ys(1)+.07,0);K.add(new THREE.CylinderGeometry(.07,.07,.2,8),ch,hl+.06,H.ys(1)+.07,0,Math.PI/2);for(const s2 of[-1,1])K.add(new THREE.BoxGeometry(.3,.035,.16),std('#aeb6ba',.4,.8),hl+.12,H.ys(1)-.12,s2*.07,0,s2*.5,-1.15);
   K.add(rbox(.74,.05,.74,.14),ch,hl*.67,yd(.67)+.01,0);K.add(rbox(.6,.03,.6,.1),GLASS(),hl*.67,yd(.67)+.06,0)}
  for(const[u,z,r]of[[.75,.62,.19],[.75,.62,.12]])K.add(new THREE.TorusGeometry(r,.04,5,14),rope,hl*u,yd(u)+.05+(r<.15?.06:0),z,Math.PI/2); // halat kangalı
  // kamara (arkası açık köşk) ve saçak
  const ceil=mat2('ceil',()=>new THREE.MeshStandardMaterial({color:'#e9e6dc',roughness:.8,emissive:'#ffcf8a',emissiveIntensity:0,side:THREE.DoubleSide}));night.push(k=>{ceil.emissiveIntensity=k*.9;const gl=CABGL();gl.emissive.set('#ffbe6b');gl.emissiveIntensity=k*.45});
  const y0=Math.min(yd(xf/hl),yd(uC)),tier=has('tier'),ovh=Math.min(1.5,(xb+hl)*.3);
  const C=house3(K,{xf,xb,hw:hwC,y0,h:P.cabH,col:ccol,top:h0,open:true,ovh,ceil});
  for(const sg of[-1,1]){const x=C.back+.24,z=sg*(C.hwH+.02);K.add(rodGeo([x,ySole(x/hl),z],[x,C.yH+.02,z],.035),ch)} // saçak dikmeleri
  // köşkün içi: konsol, dümen, kaptan
  {const cx=C.xf-.62,cm=std('#22303c',.5),sk='#e8c4a0',hz=C.hw*.42;K.add(rbox(.62,.16,C.hw*1.7,.1),cm,cx,C.yS-.2,0);K.add(new THREE.BoxGeometry(.5,C.yS-.2-y0,C.hw*1.6),std(ccol,.5),cx+.02,(C.yS-.2+y0)/2,0);
   K.add(new THREE.TorusGeometry(.2,.03,6,16),std('#7a4a21',.4),cx-.36,C.yS+.02,hz,0,Math.PI/2,0);K.add(rodGeo([cx-.1,C.yS-.08,hz],[cx-.36,C.yS+.02,hz],.025),ch);
   const px=cx-.82;K.add(new THREE.CapsuleGeometry(.29,.55,3,8),lamb('#1c2f4a'),px,y0+.58,hz);K.add(new THREE.SphereGeometry(.25,10,8),lamb(sk),px,y0+1.36,hz);
   K.add(new THREE.CylinderGeometry(.27,.25,.13,12),lamb('#ffffff'),px,y0+1.57,hz);K.add(new THREE.CylinderGeometry(.3,.3,.03,12,1,false,-.9,1.8),lamb('#16263a'),px+.06,y0+1.5,hz,0,Math.PI/2,0)}
  // üst kat (en üst kademe)
  let T=C;if(tier){const l2=(C.xfH-C.xbH)*.6,w2=C.hwH*.74;T=house3(K,{xf:C.xfH-.35,xb:C.xfH-.35-l2,hw:w2,y0:C.top-.04,h:1.3,col:'#ffffff',top:h0,rf:.4,rb:.16})}
  // çatı donanımı: TAKSİ levhası, projektör, radar kemeri, seyir fenerleri, anten, korna
  const rx0=T.xbH+.3,rw=T.hwH-.12,ry=T.top-.03,wht=std('#f4f6f6',.4);
  if(has('sign')){const sx=tier?T.cx+.05:C.xfH-1.05,st2=textTex('sgn',256,80,(x,w,h)=>{x.fillStyle='#ffcf2e';x.fillRect(0,0,w,h);x.strokeStyle='#15181c';x.lineWidth=7;x.strokeRect(5,5,w-10,h-10);x.fillStyle='#15181c';x.font=TXF(56);x.textAlign='center';x.textBaseline='middle';x.fillText('TAKSİ',w/2,h/2+4)});
    const sb=mat2('sgnb',()=>new THREE.MeshStandardMaterial({color:'#ffcf2e',emissive:'#ffc21e',emissiveIntensity:.4,roughness:.4})),sf=mat2('sgnf',()=>new THREE.MeshStandardMaterial({map:st2,emissive:'#ffffff',emissiveMap:st2,emissiveIntensity:.4,roughness:.4}));
    K.add(rbox(.3,.5,1.62,.1),sb,sx,T.top+.13,0);for(const s of[-1,1]){K.add(new THREE.PlaneGeometry(1.5,.44),sf,sx+s*.153,T.top+.38,0,0,s*Math.PI/2,0);K.add(new THREE.CylinderGeometry(.035,.035,.16,6),ch,sx,T.top+.07,s*.55)}
    g.userData.sign={set emissiveIntensity(v){sb.emissiveIntensity=v*.4;sf.emissiveIntensity=v*.42}}}
  {const a=p=>[rx0+p[0],ry+p[1],p[2]];for(const pts of[[[-.15,0,-rw],[.1,.5,-rw*.92],[.22,.78,-rw*.6],[.25,.84,0],[.22,.78,rw*.6],[.1,.5,rw*.92],[-.15,0,rw]]])K.add(tubeGeo(pts.map(a),.06,40,6),wht);
   K.add(new THREE.CylinderGeometry(.3,.33,.13,14),wht,rx0+.25,ry+.98,0);K.add(new THREE.SphereGeometry(.3,14,6,0,TAU,0,Math.PI/2),wht,rx0+.25,ry+1.04,0,0,0,0,1,.45,1);K.add(new THREE.CylinderGeometry(.05,.07,.1,8),wht,rx0+.25,ry+.9,0);
   K.add(rodGeo(a([.2,.8,rw*.45]),a([-.25,2.5,rw*.45]),.016,.008),RUBBER());K.add(rodGeo(a([.2,.8,-rw*.3]),a([.2,1.55,-rw*.3]),.02),ch);
   K.add(new THREE.SphereGeometry(.07,8,6),basicM('#fff3c4'),rx0+.2,ry+1.6,-rw*.3);K.add(new THREE.SphereGeometry(.075,8,6),basicM('#19e36b'),rx0+.12,ry+.56,rw*.95);K.add(new THREE.SphereGeometry(.075,8,6),basicM('#ff3a2e'),rx0+.12,ry+.56,-rw*.95);
   const fx=T.front-.42;K.add(new THREE.CylinderGeometry(.03,.03,.2,6),ch,fx,T.top+.08,0);K.add(new THREE.CylinderGeometry(.13,.1,.2,10),ch,fx+.02,T.top+.24,0,0,0,-Math.PI/2);
   for(const s of[-1,1]){K.add(new THREE.CylinderGeometry(.05,.022,.3,8),ch,fx-.1,T.top+.1,s*rw*.62,0,0,-Math.PI/2);                                                   // korna
     K.add(tubeGeo([[T.xfH-.25,T.top-.07,s*(T.hwH+.02)],[T.xfH-.15,T.top+.05,s*(T.hwH-.06)],[(T.xfH+T.xbH)/2,T.top+.07,s*(T.hwH-.04)],[T.xbH+.2,T.top+.05,s*(T.hwH-.06)],[T.xbH+.1,T.top-.07,s*(T.hwH+.02)]],.028,20,5),ch)}  // çatı tutamağı
   g.userData.lamp=[fx+.13,T.top+.24,0]}
  // havuzluk: yan sıralar (minderli), can simidi
  const cush=std(h0,.75),wb=std(ccol,.5),seatX0=xb-.32,bl=clamp(seatX0-(-hl+1.2),1.2,3.3),nS=Math.max(1,Math.floor(bl/.92)),seats=[];
  {const ua=-1+.5/hl,y=ySole(ua),w=wsl(ua)-.1;K.add(rbox(.62,.34,2*w,.08),wb,-hl+.47,y,0);K.add(rbox(.56,.11,2*w-.08,.1),cush,-hl+.47,y+.34,0);K.add(new THREE.BoxGeometry(.1,.34,2*w-.2),cush,-hl+.22,y+.66,0,0,0,.14)} // kıç sırası
  for(const sg of[-1,1]){const zf=u=>sg*(H.bs(u)-.09),a=-1+.3/hl,b=-1+1.55/hl,m=(a+b)/2,yy=u=>H.ys(u)+.06;                                                                                   // kıç korkulukları
    K.add(tubeGeo([[a*hl,yy(a),zf(a)],[a*hl,yy(a)+.46,zf(a)],[m*hl,yy(m)+.56,zf(m)],[b*hl,yy(b)+.46,zf(b)],[b*hl,yy(b),zf(b)]],.035,24,6),ch);K.add(rodGeo([m*hl,yy(m),zf(m)],[m*hl,yy(m)+.55,zf(m)],.028),ch)}
  for(const sg of[-1,1]){const xm=seatX0-bl/2,um=xm/hl,ys0=ySole(um),zc=sg*(wsl(um)-.3);K.add(rbox(bl,.34,.58,.08),wb,xm,ys0,zc);K.add(rbox(bl-.06,.11,.54,.1),cush,xm,ys0+.34,zc);
    K.add(new THREE.BoxGeometry(bl-.1,.34,.1),cush,xm,ys0+.66,sg*(H.wAt(um,ys0+.66)-.2),sg*-.22);
    for(let k=0;k<nS;k++)seats.push([seatX0-(k+.5)*bl/nS,ys0+.45,zc])}
  {for(const sg of[-1,1]){const z=sg*(C.hw+.03),x=C.xb+.5;K.add(new THREE.TorusGeometry(.24,.075,7,18),std('#f25c1e',.6),x,C.y0+.72,z);for(let k=0;k<4;k++)K.add(new THREE.TorusGeometry(.24,.079,5,4,.42),std('#f7f7f2',.6),x,C.y0+.72,z,0,0,k*Math.PI/2+.58)}}
  // motorlar
  {const n=d.mot||((B.b&&B.b.motor>=26)?3:(B.b&&B.b.motor>=12)?2:1);for(let i=0;i<n;i++)outboard(K,-hl-.42,H.ys(-1)-.3,(i-(n-1)/2)*.98,h0)}
  K.flush(hull);
  // gece: kamara içi ışığı
  g.userData.night=night;
  const crates=k=>{const x=seatX0-.75-((k/2)|0)*.86,u=x/hl;return[x,ySole(u),k%2?.45:-.45]};
  return{H,C,T,yd,ySole,seats,nS,crates,railY:u=>H.ys(u)+.12,railZ:u=>H.bs(u)+.02,top:T.top+(has('sign')?.9:1.1),foreU:(C.front/hl+.78)/2}}
const crateM=()=>mat2('crate',()=>new THREE.MeshStandardMaterial({roughness:.85,map:canvasTex(64,64,x=>{x.fillStyle='#a8763f';x.fillRect(0,0,64,64);x.fillStyle='#8a5a2b';for(let i=0;i<4;i++)x.fillRect(0,i*16+13,64,3);x.strokeStyle='#6f4520';x.lineWidth=7;x.strokeRect(3,3,58,58);x.beginPath();x.moveTo(4,4);x.lineTo(60,60);x.stroke()})}));
function boatTaxiDef(){const u=st.up,tier=boatTier(),raw=33+u.seat*1.8+u.hold*1.5+tier*2.5,L=33+(raw-33)*.35,paint=(PAINTS[(st.cos&&st.cos.p)|0]||PAINTS[0])[2];
  return{k:'taxi',L,W:15,h:[paint||TAXI_TQ,tier>=2?'#ffffff':'#10212e'],p:tier>=2?'rim':'check',dk:tier>=2?'#eee8da':'#f6f0de',cab:[-7,10+u.seat*1.4,9,'#fdfdf8'],
    x:['sign'].concat(tier>=2?['gold','teak']:[],tier>=3?['tier','sflag']:[]),mot:u.motor>=2?2:1}}
function boatKey3(){const b=CH?'taksi':(st.boat||'taksi'),u=st.up,c=st.cos||{};return[b,b==='taksi'?[u.seat,u.hold,u.motor,boatTier(),c.p|0]:0,c.f|0,Math.min(used('pax'),6),Math.min(used('cargo'),5),XMAS?1:0].join('|')}
function buildBoat3(){
  if(BOAT){scene.remove(BOAT);BOAT.traverse(o=>{if(o.geometry)o.geometry.dispose()})}
  const id=CH?'taksi':(st.boat||'taksi'),B=bdef(id),d=id==='taksi'?boatTaxiDef():B.d,X=d.x||[],has=k=>X.includes(k),h0=d.h[0],h1=d.h[1],P=HK[d.k]||HK.taxi;
  const g=new THREE.Group(),hull=new THREE.Group(),anim=[];g.add(hull);
  const L=d.L*BSC,W=d.W*BWS,add=(geo,mat,x=0,y=0,z=0)=>{const m=new THREE.Mesh(geo,mat);m.position.set(x,y,z);hull.add(m);return m};
  const box=(w,h,dd,mat,x,y,z=0)=>add(new THREE.BoxGeometry(w,h,dd),mat,x,y,z);
  const deckM=d.k==='kayik'||d.k==='wood'||has('teak')||has('planks')?std(d.dk||'#c99a63',.75,0,{map:BTEX.teak||(BTEX.teak=(()=>{const t=canvasTex(64,64,(x)=>{x.fillStyle='#fff';x.fillRect(0,0,64,64);x.fillStyle='rgba(60,35,12,.32)';for(let y=0;y<64;y+=8)x.fillRect(0,y,64,1.5)});t.wrapS=t.wrapT=THREE.RepeatWrapping;return t})())}):std(d.dk||h0,.6);
  let H,deckY,cabTop=0,cabFront=0,cabX=0;
  const hullM=H0=>std('#ffffff',.3,0,{map:hullTex(id+(id==='taksi'?'|'+h0+h1+d.p:''),d,H0),side:THREE.DoubleSide});
  const sheerFor=(H0,par)=>{ // kuşak: kenar rengi, damalı ya da ince koyu şerit
    if(d.p==='check'){const t=BTEX['chk'+h0+h1]||(BTEX['chk'+h0+h1]=(()=>{const q=canvasTex(32,32,x=>{x.fillStyle=h0;x.fillRect(0,0,32,32);x.fillStyle=h1;x.fillRect(0,0,16,16);x.fillRect(16,16,16,16)});q.wrapS=THREE.RepeatWrapping;q.magFilter=THREE.NearestFilter;return q})());
      par.add(new THREE.Mesh(H0.sheer(.46,.03,Math.round(L/.46)),std('#ffffff',.35,0,{map:t,side:THREE.DoubleSide})))}
    else par.add(new THREE.Mesh(H0.sheer(d.p==='rim'?.42:.16,.03,1),std(d.p==='rim'?h1:'#14283c',.35,0,{side:THREE.DoubleSide})));
    if(has('gold'))par.add(new THREE.Mesh(H0.sheer(.09,.06,1),std('#d4a017',.25,1,{side:THREE.DoubleSide})))};
  let TX=null;
  if(d.k==='taxi'){TX=taxi3(d,B,id,L,W,hull,g);H=TX.H;deckY=TX.yd(0)}
  else if(d.k==='cat'){ // katamaran: iki ince gövde + üstünde köprü güverte
    for(const sg of[-1,1]){const H0=mkHull(Object.assign({},P,{L,W:W*.3})),gg=new THREE.Group();gg.position.z=sg*W*.35;hull.add(gg);gg.add(new THREE.Mesh(H0.hull,hullM(H0)));gg.add(new THREE.Mesh(H0.deck,deckM));if(H0.transom)gg.add(new THREE.Mesh(H0.transom,std(h0,.3)));sheerFor(H0,gg);H=H0}
    const bd=add(rbox(L*.66,.5,W*.9,.6),std(h1,.35),-L*.06,P.dk-.15,0);deckY=P.dk+.35;
    H=Object.assign({},H,{wAt:()=>W*.45,hw:W/2})}
  else{H=mkHull(Object.assign({},P,{L,W}));hull.add(new THREE.Mesh(H.hull,hullM(H)));hull.add(new THREE.Mesh(H.deck,deckM));if(H.transom)hull.add(new THREE.Mesh(H.transom,std(d.p==='split'?h0:h0,.3)));sheerFor(H,hull);deckY=P.dk-P.drop}
  const hl=L/2,yT=TX?TX.yd:u=>d.k==='cat'?deckY:H.yTop(u)-P.drop,wA=u=>H.wAt(u,H.yTop?H.yTop(u):deckY);
  // usturmaçalar ve pruva korkuluğu (motorlu teknelerde)
  if(d.k==='yacht'||d.k==='ferry'){for(const sg of[-1,1]){for(const u of[-.5,-.05,.35])add(new THREE.CapsuleGeometry(.2,.55,3,8),RUBBER(),u*hl,P.dk-.55,sg*(H.wAt(u,P.dk-.5)+.2));
      const pts=[];for(let u=.28;u<=.93;u+=.13)pts.push(new THREE.Vector3(u*hl,H.yTop(u)+.62,sg*H.wAt(u,H.yTop(u))*.9));
      add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),14,.045,5),CHROME());for(const q of pts)add(new THREE.CylinderGeometry(.04,.04,.62,5),CHROME(),q.x,q.y-.31,q.z)}}
  // kabin
  const cabin=(x0,len,wid,col,hh,opt={})=>{const cx=x0+len/2,rf=opt.rf??Math.min(len*.28,hh*.75),rr=opt.rr??hh*.18,y0=opt.y0??yT(clamp(cx/hl,-1,1));
    add(cabGeo(len,hh,wid,rf,rr),std(col,.38),cx,y0,0);
    const gl=GLASS(),wy=y0+hh*.62,wh=hh*.42,sl=Math.atan2(rf,hh),bv=Math.min(.14,wid*.08)+.03;
    // ön cam (yatık) ve yan camlar
    const fw=add(new THREE.BoxGeometry(.06,hh*.6,wid*.84),gl,cx+len/2-rf*.62+bv*Math.cos(sl),y0+hh*.62+bv*Math.sin(sl),0);fw.rotation.z=sl;
    const sideL=len-rf-rr-.5;if(sideL>.6){const n=Math.max(1,Math.round(sideL/1.5));for(let i=0;i<n;i++){const wx=cx-len/2+rr+.25+(i+.5)*sideL/n;for(const sg of[-1,1])box(sideL/n-.16,wh,.05,gl,wx,wy,sg*(wid/2+.005))}}
    box(.05,wh*.8,wid*.6,gl,cx-len/2+rr*.62-bv,wy,0);
    add(rbox(len-rf-rr+.7,.14,wid+.34,.3),std(opt.roof||'#fbfbf8',.4),cx+(rr-rf)/2,y0+hh+bv-.05,0);
    return{cx,top:y0+hh+bv+.09,front:cx+len/2,y0}};
  let C=null;
  if(TX){C={cx:TX.T.cx,top:TX.T.top,front:TX.T.front,y0:TX.C.y0};cabTop=TX.top}
  else if(has('bus')){C=cabin(-hl*.72,L*.62,W*.74,'#fdfdf8',P.cabH,{rf:.9,rr:.3,roof:h1});box(1.3,.9,.06,std('#e30a17',.4),C.cx-1,C.y0+P.cabH*.3,W*.37+.02);box(1.3,.9,.06,std('#e30a17',.4),C.cx-1,C.y0+P.cabH*.3,-W*.37-.02)}
  else if(d.cab){const[x0,cl,cw,col]=d.cab;C=cabin(x0*BSC,cl*BSC,cw/d.W*W*.98,col,P.cabH*(d.k==='yacht'&&has('tier')?1.05:1),d.k==='speed'||d.k==='dragon'?{rf:P.cabH*1.2,rr:.1,roof:col}:{})}
  if(C&&!TX){cabTop=C.top;cabFront=C.front;cabX=C.cx}
  if(!TX&&has('tier')&&C){const[x0,cl,cw]=d.cab,l2=cl*BSC*.58,w2=cw/d.W*W*.8,T=cabin(C.cx-l2/2-.3,l2,w2,'#ffffff',1.35,{y0:C.top-.02,rf:.7,rr:.25});cabTop=T.top;
    add(new THREE.TorusGeometry(w2*.5,.07,5,12,Math.PI),CHROME(),T.cx-l2*.3,T.top,0).rotation.y=Math.PI/2;add(new THREE.CylinderGeometry(.5,.5,.14,12),std('#f4f6f6',.4),T.cx-l2*.3,T.top+w2*.5+.1,0)}
  if(!TX&&has('sign')&&C){const sm=new THREE.MeshStandardMaterial({color:'#ffd23a',emissive:'#ffcf33',emissiveIntensity:.5,roughness:.4});const s=add(rbox(1.5,.5,.7,.15),sm,C.cx,C.top,0);g.userData.sign=sm;
    box(.5,.34,.72,std('#1b1b1b',.5),C.cx,C.top+.08,0)}
  // dıştan takma motorlar
  if(d.k==='speed'){const n=d.mot||((B.b&&B.b.motor>=26)?3:(B.b&&B.b.motor>=12)?2:1),em=std(d.k==='speed'?'#1b2024':'#2a3238',.35,.2);
    for(let i=0;i<n;i++){const z=(i-(n-1)/2)*.95;add(rbox(.8,.72,.56,.2),em,-hl-.48,P.dk-.42,z);box(.82,.12,.58,std('#c8372d',.4),-hl-.48,P.dk-.3,z);box(.2,1.3,.26,RUBBER(),-hl-.5,P.dk-1.05,z);box(.3,.5,.4,RUBBER(),-hl-.16,P.dk-.6,z)}}
  // süsler
  if(has('awning')){const x0=-hl*.45,ln=L*.45*.95,wd=W*.55,y=yT(-.2)+2.25,t=BTEX.awn||(BTEX.awn=(()=>{const q=canvasTex(64,8,x=>{for(let k=0;k<8;k++){x.fillStyle=k%2?'#ffffff':'#d62839';x.fillRect(k*8,0,8,8)}});q.magFilter=THREE.NearestFilter;return q})());
    add(new THREE.BoxGeometry(ln,.12,wd*2),std('#ffffff',.7,0,{map:t}),x0+ln/2,y,0);for(const a of[0,1])for(const sg of[-1,1])add(new THREE.CylinderGeometry(.05,.05,2.25,5),std('#7a4a21',.6),x0+.2+a*(ln-.4),y-1.12,sg*(wd-.15));cabTop=Math.max(cabTop,y)}
  if(has('oars')){for(const ux of[-.08,.18])for(const sg of[-1,1]){const o=new THREE.Group(),sh=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,4.2,5),std('#7a4a21',.7)),bl=new THREE.Mesh(new THREE.BoxGeometry(.3,.9,.05),std('#8a5a2b',.7));
        sh.rotation.x=Math.PI/2;sh.position.z=1.3;bl.rotation.x=Math.PI/2;bl.position.z=3.4;o.add(sh,bl);o.position.set(ux*hl,H.yTop(ux)+.05,sg*H.wAt(ux,H.yTop(ux)));o.scale.z=sg;hull.add(o);
        anim.push(t=>{const ph=t*2.6+ux*4,mv=moored<0&&Math.abs(boat.v)>3?1:.15;o.rotation.y=sg*Math.sin(ph)*.45*mv;o.rotation.x=sg*(.28+Math.cos(ph)*.16*mv)})}
    for(const ux of[-.3,0,.3])box(.45,.08,H.wAt(ux,P.dk)*1.9,std('#8a5a2b',.7),ux*hl,yT(ux)+.38,0)}
  if(has('mast')||has('masts2')||has('sail')){const ws=std('#7a4a21',.6),sl=std('#f7f2e2',.8,0,{side:THREE.DoubleSide});
    const mast=(x,h)=>{add(new THREE.CylinderGeometry(.09,.13,h,6),ws,x,yT(x/hl)+h/2,0);return yT(x/hl)+h};
    if(has('mast')){const t=mast(hl*.2,5.5);const bm=add(new THREE.CylinderGeometry(.06,.06,hl*.5,5),ws,hl*.05,t-3.4,0);bm.rotation.z=Math.PI/2-.25;cabTop=Math.max(cabTop,t)}
    if(has('masts2'))for(const[x,h]of[[hl*.3,9],[-hl*.25,7.5]]){const t=mast(x,h),b=add(new THREE.CylinderGeometry(.07,.07,hl*.42,5),ws,x-hl*.2,yT(0)+2.2,0);b.rotation.z=Math.PI/2;const f=add(new THREE.CylinderGeometry(.2,.2,hl*.38,8),sl,x-hl*.2,yT(0)+2.42,0);f.rotation.z=Math.PI/2;cabTop=Math.max(cabTop,t)}
    if(has('sail')){const x=hl*.25,t=mast(x,10.5),gq=new THREE.BufferGeometry();gq.setAttribute('position',new THREE.Float32BufferAttribute([x-.05,t-.4,0,x-.05,yT(0)+1.6,0,-hl*.72,yT(0)+1.6,0],3));gq.computeVertexNormals();
      const s=add(gq,sl);const b=add(new THREE.CylinderGeometry(.06,.06,hl*.98,5),ws,x-hl*.49,yT(0)+1.5,0);b.rotation.z=Math.PI/2;
      const jg=new THREE.BufferGeometry();jg.setAttribute('position',new THREE.Float32BufferAttribute([x+.1,t-1.5,0,x+.1,yT(.5)+.6,0,hl*.9,yT(.9)+.5,0],3));jg.computeVertexNormals();add(jg,sl);cabTop=Math.max(cabTop,t);
      anim.push(tm=>{s.rotation.y=Math.sin(tm*1.3)*.03})}}
  if(has('bowsprit')){const b=add(new THREE.CylinderGeometry(.05,.09,3.2,5),std('#7a4a21',.6),hl+1.1,H.yTop(1)+.25,0);b.rotation.z=-Math.PI/2+.12}
  if(has('nets')){const n=add(new THREE.SphereGeometry(1,8,6),std('#3d5a45',.95),-hl*.72,yT(-.72)+.25,0);n.scale.set(1.1,.45,1.3)}
  if(has('fins'))for(const sg of[-1,1]){const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(2.3,0);s.lineTo(-.5,1.5);s.closePath();const f=add(new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false}),std(h1,.3),-hl+.2,P.dk-.1,sg*(H.wAt(-.9,P.dk)-.15));f.rotation.x=sg*.35}
  if(has('pool'))add(rbox(L*.14,.12,W*.5,.3),std('#4fc3ee',.08,.1,{emissive:'#1e88b8',emissiveIntensity:.25}),-hl*.72,yT(-.72)+.02,0);
  if(has('heli')){add(new THREE.CylinderGeometry(W*.3,W*.3,.1,20),std('#1f2937',.7),-hl*.7,yT(-.7)+.06,0);const r=add(new THREE.TorusGeometry(W*.24,.06,4,24),std('#facc15',.5),-hl*.7,yT(-.7)+.13,0);r.rotation.x=Math.PI/2;
    for(const z of[-.35,.35])box(.9,.03,.14,std('#ffffff',.6),-hl*.7,yT(-.7)+.13,z);box(.14,.03,.7,std('#ffffff',.6),-hl*.7,yT(-.7)+.13,0)}
  if(has('num')){const t=BTEX.num||(BTEX.num=canvasTex(64,64,x=>{x.fillStyle='#fff';x.beginPath();x.arc(32,32,30,0,TAU);x.fill();x.strokeStyle='#14283c';x.lineWidth=3;x.stroke();x.fillStyle='#111';x.font='bold 44px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('7',32,35)}));
    const m=add(new THREE.CircleGeometry(.95,20),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.4,polygonOffset:true,polygonOffsetFactor:-2}),hl*.4,yT(.4)+.03,0);m.rotation.x=-Math.PI/2;m.rotation.z=-Math.PI/2}
  if(has('simit'))for(const[x,z]of[[-1.6,-.7],[-.5,.7],[.6,-.7],[1.7,.7]]){const s=add(new THREE.TorusGeometry(.42,.15,6,12),std('#b5651d',.7),x,yT(0)+.2,z);s.rotation.x=Math.PI/2}
  if(has('tree')){const tu=TX?TX.foreU:.3,x=hl*tu,y=yT(tu);for(const[r,h,o]of[[.9,1.2,.2],[.7,1.1,.9],[.5,1,1.6]])add(new THREE.ConeGeometry(r,h,8),std('#1f8a52',.8),x,y+o+h/2,0);add(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:'#ffc933'}),x,y+2.75,0)}
  if(has('dragon')){const gm=std(h0,.4),ym=std(h1,.4);const pts=[new THREE.Vector3(hl-.8,H.yTop(.9)-.2,0),new THREE.Vector3(hl+.6,H.yTop(1)+1.2,0),new THREE.Vector3(hl+.9,H.yTop(1)+2.6,0),new THREE.Vector3(hl+1.9,H.yTop(1)+3.3,0)];
    add(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),12,.42,7),gm);const hd=add(new THREE.ConeGeometry(.6,1.9,6),gm,hl+2.5,H.yTop(1)+3.25,0);hd.rotation.z=-Math.PI/2;
    for(const sg of[-1,1]){add(new THREE.SphereGeometry(.13,6,5),new THREE.MeshBasicMaterial({color:'#ef4444'}),hl+2.2,H.yTop(1)+3.55,sg*.3);const hn=add(new THREE.ConeGeometry(.12,.9,5),ym,hl+1.6,H.yTop(1)+3.9,sg*.3);hn.rotation.z=.6;
      const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(1.8,0);s.lineTo(-.4,1.3);s.closePath();const f=add(new THREE.ExtrudeGeometry(s,{depth:.1,bevelEnabled:false}),ym,hl*.5,P.dk,sg*H.wAt(.5,P.dk));f.rotation.x=sg*1.1}
    const tl=add(new THREE.ConeGeometry(.5,3.2,6),ym,-hl-1.2,H.yTop(-1)+.2,0);tl.rotation.z=Math.PI/2;anim.push(t=>{tl.rotation.y=Math.sin(t*5)*.35})}
  // bayrak / flama
  const flagAt=(tex,col,w,hh)=>{const px=-hl+.25,py=H.yTop?H.yTop(-1):deckY;add(new THREE.CylinderGeometry(.04,.04,2.4,5),CHROME(),px,py+1.2,0);
    const f=add(new THREE.PlaneGeometry(w,hh,6,1),new THREE.MeshLambertMaterial({color:col||'#ffffff',map:tex||null,side:THREE.DoubleSide}),px-w/2,py+2.4-hh/2,0),p0=f.geometry.attributes.position.array.slice();
    anim.push(t=>{const a=f.geometry.attributes.position;for(let i=0;i<a.count;i++){const u=1-(p0[i*3]+w/2)/w;a.array[i*3+2]=Math.sin(t*7+u*5)*.16*u}a.needsUpdate=true})};
  const fg=(FLAGS[(st.cos&&st.cos.f)|0]||FLAGS[0])[2];
  const TRF=()=>flagAt(BTEX.ftr||(BTEX.ftr=canvasTex(96,64,x=>{x.fillStyle='#e30a17';x.fillRect(0,0,96,64);x.fillStyle='#fff';x.beginPath();x.arc(36,32,16,0,TAU);x.fill();x.fillStyle='#e30a17';x.beginPath();x.arc(40,32,12.8,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();for(let k=0;k<10;k++){const r=k%2?3.2:8,a=Math.PI+k*Math.PI/5;x.lineTo(54+Math.cos(a)*r,32+Math.sin(a)*r)}x.fill()})),null,1.5,1);
  if(fg==='pi')flagAt(BTEX.fpi||(BTEX.fpi=canvasTex(96,64,x=>{x.fillStyle='#111';x.fillRect(0,0,96,64);x.fillStyle='#fff';x.beginPath();x.arc(48,26,13,0,TAU);x.fill();x.fillRect(40,34,16,9);x.fillStyle='#111';x.beginPath();x.arc(43,25,3.4,0,TAU);x.arc(53,25,3.4,0,TAU);x.fill();x.strokeStyle='#fff';x.lineWidth=5;x.beginPath();x.moveTo(26,48);x.lineTo(70,58);x.moveTo(70,48);x.lineTo(26,58);x.stroke()})),null,1.5,1);
  else if(fg==='ch')flagAt(BTEX.fch||(BTEX.fch=(()=>{const q=canvasTex(48,32,x=>{for(let i=0;i<6;i++)for(let j=0;j<4;j++){x.fillStyle=(i+j)%2?'#111':'#fff';x.fillRect(i*8,j*8,8,8)}});q.magFilter=THREE.NearestFilter;return q})()),null,1.5,1);
  else if(fg==='tr'||has('sflag'))TRF();
  if(has('pennant')){const px=-hl+.25,py=H.yTop(-1);add(new THREE.CylinderGeometry(.04,.04,1.8,5),CHROME(),px,py+.9,0);
    const mk=(c,dy)=>{const gq=new THREE.BufferGeometry();gq.setAttribute('position',new THREE.Float32BufferAttribute([px,py+1.75,0,px,py+1.75-.42,0,px-2.4,py+1.75-.42+dy*.2,0,px,py+1.75-.42,0,px,py+1.75-.84,0,px-2.4,py+1.75-.42+dy*.2,0],3));gq.computeVertexNormals();return add(gq,new THREE.MeshLambertMaterial({color:c,side:THREE.DoubleSide}))};
    const a=mk(h0,1),b=mk(h1,-1);for(const q of[a,b]){q.geometry.translate(-px,0,0);q.position.x=px}anim.push(t=>{a.rotation.y=b.rotation.y=Math.sin(t*6)*.14})}
  // renkli ampuller (gece taksisi, yılbaşı kızağı…): bordada yanıp söner
  if(has('lights')){const N=16,p=[],c=new Float32Array(N*3),LC=['#ef4444','#facc15','#22c55e','#3b82f6'].map(q=>new THREE.Color(q));
    for(let k=0;k<N;k++){const u=Math.cos((k+.5)/N*TAU)*.92,sg=Math.sin((k+.5)/N*TAU)>=0?1:-1;p.push(u*hl,H.yTop(u)+.14,sg*(H.wAt(u,H.yTop(u))+.03))}
    const gq=new THREE.BufferGeometry();gq.setAttribute('position',new THREE.Float32BufferAttribute(p,3));gq.setAttribute('color',new THREE.BufferAttribute(c,3));
    hull.add(new THREE.Points(gq,new THREE.PointsMaterial({size:.55,vertexColors:true,sizeAttenuation:true,fog:false})));
    anim.push(t=>{for(let k=0;k<N;k++){const b=.45+.55*Math.max(0,Math.sin(t*5+k*1.7)),q=LC[k%4];c[k*3]=q.r*b;c[k*3+1]=q.g*b;c[k*3+2]=q.b*b}gq.attributes.color.needsUpdate=true})}
  if(has('glow'))g.userData.glow=h1;
  // yılbaşı: geyik boynuzu ve kırmızı burun
  if(XMAS){const br=std('#7a4a22',.8),ax=C?C.front-.7:hl*.2,ay=C?C.top-.15:yT(.2)+.6,aw=C?Math.min(W*.3,.9):W*.2,S=1.7;
    for(const sg of[-1,1]){const rod=(len,dx,dy,dz,rx,rz)=>{const a=add(new THREE.CylinderGeometry(.045*S,.07*S,len*S,5),br,ax+dx*S,ay+dy*S,sg*(aw+dz*S));a.rotation.set(sg*rx,0,rz)};
      rod(1.1,0,.5,.18,.35,0);rod(.55,.22,.85,.38,.2,-.75);rod(.5,-.2,1,.45,.25,.8);rod(.4,.18,1.25,.52,.5,-.5)}
    add(new THREE.SphereGeometry(.5,10,8),new THREE.MeshBasicMaterial({color:'#ef4444'}),hl+.15,(H.yTop?H.yTop(1):deckY)-.1,0);
    // bordada yanıp sönen renkli ampuller
    if(!has('lights')){const N=18,p=[],c=new Float32Array(N*3),LC=['#ef4444','#facc15','#22c55e','#38bdf8'].map(q=>new THREE.Color(q));
      for(let k=0;k<N;k++){const u=Math.cos((k+.5)/N*TAU)*.9,sg=Math.sin((k+.5)/N*TAU)>=0?1:-1;p.push(u*hl,TX?TX.railY(u):yT(u)+.16,sg*(TX?TX.railZ(u):wA(u)+.04))}
      const gq=new THREE.BufferGeometry();gq.setAttribute('position',new THREE.Float32BufferAttribute(p,3));gq.setAttribute('color',new THREE.BufferAttribute(c,3));
      hull.add(new THREE.Points(gq,new THREE.PointsMaterial({size:.5,vertexColors:true,sizeAttenuation:true,fog:false})));
      anim.push(t=>{for(let k=0;k<N;k++){const bb=.4+.6*Math.max(0,Math.sin(t*4.5+k*1.7)),q=LC[k%4];c[k*3]=q.r*bb;c[k*3+1]=q.g*bb;c[k*3+2]=q.b*bb}gq.attributes.color.needsUpdate=true})}
    // ön güvertede küçük çam ağacı
    if(!(TX&&has('tree'))){const u=TX?TX.foreU:clamp((C?C.front/hl:.3)+.22,.35,.72),tx=u*hl,ty=yT(u),gr=std('#166a3c',.85);add(new THREE.CylinderGeometry(.07,.09,.3,6),br,tx,ty+.15,0);
      [[.5,.62,.5],[.38,.55,.88],[.26,.5,1.22]].forEach(([r,h,o])=>add(new THREE.ConeGeometry(r,h,8),gr,tx,ty+o,0));add(new THREE.OctahedronGeometry(.13),new THREE.MeshBasicMaterial({color:'#facc15'}),tx,ty+1.56,0);
      [['#ef4444',.34,.45,0],['#facc15',-.2,.62,.25],['#38bdf8',.05,.92,-.24],['#ef4444',-.16,1.08,.12]].forEach(([cc,dx,dy,dz])=>add(new THREE.SphereGeometry(.07,6,5),new THREE.MeshBasicMaterial({color:cc}),tx+dx,ty+dy,dz))}}
  // yolcular ve kasalar
  {const np=Math.min(used('pax'),6),nc=Math.min(used('cargo'),5),SK=['#e8c4a0','#c99a72','#f1d2b6'],CL=['#c8372d','#2b6cb0','#2f855a','#d69e2e','#6b46c1','#dd6b20'];
    if(TX){ // yolcular havuzluktaki sıralarda oturur, kasalar kıç güvertede durur
      for(let k=0;k<np;k++){const q=TX.seats[(k%2)*TX.nS+Math.min(k>>1,TX.nS-1)],dx=(k>>1)>=TX.nS?.42:0;add(new THREE.CapsuleGeometry(.29,.42,3,8),lamb(CL[k]),q[0]+dx,q[1]+.38,q[2]);add(new THREE.SphereGeometry(.25,10,8),lamb(SK[k%3]),q[0]+dx,q[1]+1.08,q[2])}
      for(let k=0;k<nc;k++){const q=TX.crates(k);box(.78,.66,.78,crateM(),q[0],q[1]+.33,q[2])}}
    else{
    for(let k=0;k<np;k++){const x=clamp((C?cabFront+.75:-.6)+(k>>1)*1.15,-hl*.7,hl*.72),u=x/hl,z=(k%2?1:-1)*Math.min(.85,Math.max(.25,wA(u)-.55)),y=yT(u);
      add(new THREE.CapsuleGeometry(.3,.5,3,8),new THREE.MeshLambertMaterial({color:CL[k]}),x,y+.55,z);add(new THREE.SphereGeometry(.26,8,6),new THREE.MeshLambertMaterial({color:SK[k%3]}),x,y+1.3,z)}
    for(let k=0;k<nc;k++){const x=-hl*.72+((k/3)|0)*1.15,u=clamp(x/hl,-1,1);box(.9,.75,.9,std(k%2?'#9a6a3a':'#8a5a2b',.85),x,yT(u)+.4,(k%3-1)*Math.min(1.1,wA(u)*.6))}}}
  // gece farı: pruvada parlak nokta (ışığın kendisi suya çizilir)
  const bm=noMir(new THREE.Mesh(new THREE.SphereGeometry(.28,10,8),new THREE.MeshBasicMaterial({color:'#fff6cf',fog:false})));if(g.userData.lamp){bm.position.fromArray(g.userData.lamp);bm.scale.setScalar(.5)}else bm.position.set(hl*.86,(H.yTop?H.yTop(.86):deckY)+.25,0);bm.visible=false;hull.add(bm);BEAM=bm;
  hull.traverse(m=>{if(m.isMesh&&m!==bm&&!m.material.transparent){m.castShadow=SHADOWS;m.receiveShadow=SHADOWS}});
  scene.add(g);BOAT=g;HULL=hull;g.userData.len=L;g.userData.wid=W;g.userData.anim=anim;g.userData.top=Math.max(cabTop,P.dk+1.2)}

/* tekne suyun üstünde: dalgaya göre yükselir, baş-kıç ve yan yatar (yaylı hareket). Yalnızca görüntü; oyunun kuralları değişmez */
const BD={y:0,vy:0,p:0,vp:0,r:0,vr:0,turn:0,acc:0,pv:0,slam:0};
function syncBoat(dt){const key=boatKey3();if(key!==boatKey){boatKey=key;buildBoat3()}
  const L=BOAT.userData.len,Wd=BOAT.userData.wid,ca=Math.cos(boat.a),sa=Math.sin(boat.a),mv=Math.max(1,cap('motor')),spd=moored>=0?0:Math.abs(boat.v),sp=spd/mv,sA=Math.min(1,spd/58);
  let da=boat.a-prevA;da=((da+Math.PI)%TAU+TAU)%TAU-Math.PI;prevA=boat.a;if(dt>0){BD.turn+=(clamp(da/dt,-3,3)-BD.turn)*Math.min(1,dt*6);BD.acc+=(clamp((boat.v-BD.pv)/dt,-90,90)-BD.acc)*Math.min(1,dt*5)}BD.pv=boat.v;
  const fx=L*.36,sx=Wd*.42,hf=wave(boat.x+ca*fx,boat.y+sa*fx,time),hb=wave(boat.x-ca*fx,boat.y-sa*fx,time),hs=wave(boat.x-sa*sx,boat.y+ca*sx,time),hp=wave(boat.x+sa*sx,boat.y-ca*sx,time);
  const tY=(hf+hb+hs+hp)/4*.92+sA*.3,tP=Math.atan2(hf-hb,fx*2)*.9+sA*.055+clamp(BD.acc*.0021,-.025,.09),tR=-Math.atan2(hs-hp,sx*2)*.85+BD.turn*(.25+.75*sA)*.11*(moored>=0?0:1)+clamp((-sa*WX.wx+ca*WX.wy)*.011,-.16,.16)*(moored>=0?.4:1); // rüzgâr tekneyi rüzgâr altına yatırır
  if(dt>0){BD.vy+=((tY-BD.y)*40-BD.vy*7.5)*dt;BD.y+=BD.vy*dt;BD.vp+=((tP-BD.p)*34-BD.vp*6.5)*dt;BD.p+=BD.vp*dt;BD.vr+=((tR-BD.r)*36-BD.vr*6.5)*dt;BD.r+=BD.vr*dt}else{BD.y=tY;BD.p=tP;BD.r=tR}
  const pu=1+.12*Math.max(0,Math.sin(Math.min(1,pulseT)*Math.PI));
  BOAT.position.set(boat.x,BD.y-.12,boat.y);BOAT.rotation.set(0,-boat.a,0);HULL.rotation.set(BD.r,0,BD.p);BOAT.scale.setScalar(pu);
  for(const f of BOAT.userData.anim)f(time);
  if(BOAT.userData.night){const k=clamp((getDayFactor()-.55)/.15,0,1);for(const f of BOAT.userData.night)f(k)}
  shadowOnWater(boat.x,boat.y,boat.a,L,Wd);
  if(BEAM.visible){const k=clamp((getDayFactor()-.62)/.2,0,1),fd=L*.5+15;ringOnWater(boat.x+ca*fd,boat.y+sa*fd,19,'#fff0c0',.34*k,-1000)}
  if(BOAT.userData.glow)ringOnWater(boat.x,boat.y,L*.95,BOAT.userData.glow,.5+.12*Math.sin(time*4),-1000);
  const stx=boat.x-ca*L*.5,stz=boat.y-sa*L*.5,wk=(WAKES[(st.cos&&st.cos.w)|0]||WAKES[0])[2],U=BWAKE.m.material.uniforms;
  if(wk==='rb'){U.uRb.value=1}else{U.uRb.value=0;U.uTint.value.set(wk||'#f2f7fa')}
  wakeStep(BWAKE,stx,stz,boat.a,sp,dt,moored<0&&Math.abs(boat.v)>4);
  // pruva serpintisi; dalgaya sert inişte su sıçrar
  const S=SPRAY;S.t-=dt;BD.slam-=dt;const bx=boat.x+ca*L*.34,bz=boat.y+sa*L*.34;
  if(sp>.35&&S.t<=0&&moored<0){S.t=.03;for(const sd of[-1,1]){const w=S.list[S.i];S.i=(S.i+1)%S.N;
      w.l=1;w.x=bx-sa*sd*Wd*.4;w.z=bz+ca*sd*Wd*.4;w.y=BD.y+.5;w.vx=-sa*sd*(4+sA*7)+ca*sA*9;w.vz=ca*sd*(4+sA*7)+sa*sA*9;w.vy=2.5+sA*5;w.s=.45+Math.random()*.55}}
  if(BD.vp<-.5&&sA>.35&&BD.slam<=0&&moored<0){BD.slam=.7;splash(bx,bz,16,6+sA*6)}
  for(let i=0;i<S.N;i++){const w=S.list[i];if(w.l>0){w.l-=dt*1.3;w.x+=w.vx*dt;w.z+=w.vz*dt;w.y+=w.vy*dt;w.vy-=14*dt;w.s+=dt*.8;if(w.y<wave(w.x,w.z,time))w.l=Math.min(w.l,.25)}
    S.pos[i*3]=w.x;S.pos[i*3+1]=w.y;S.pos[i*3+2]=w.z;S.al[i]=Math.max(0,w.l);S.sz[i]=w.s}
  S.g.attributes.position.needsUpdate=S.g.attributes.a.needsUpdate=S.g.attributes.s.needsUpdate=true}

/* gökyüzü haritası: parlak gövde ve camlar gökyüzünü yansıtsın (birkaç saniyede bir yenilenir) */
const ENV={rt:null,key:'',t:0,pm:null,sc:null};
function envStep(dt,day){ENV.t-=dt;const key=Math.round(day*16)+'|'+WX.kind+Math.round((WX.k||0)*3);if(key===ENV.key||ENV.t>0)return;ENV.key=key;ENV.t=2.5;
  if(!ENV.pm){ENV.pm=new THREE.PMREMGenerator(renderer);ENV.sc=new THREE.Scene();const m=new THREE.Mesh(sky.geometry,sky.material);m.frustumCulled=false;ENV.sc.add(m)}
  const rt=ENV.pm.fromScene(ENV.sc,0,1,5000);if(ENV.rt)ENV.rt.dispose();ENV.rt=rt;scene.environment=rt.texture;scene.environmentIntensity=.4;
  for(const m of[GLASS(),CHROME(),CABGL()]){const first=!m.envMap;m.envMap=rt.texture;if(first)m.needsUpdate=true}} // cam ve krom gökyüzünü tam yansıtır
