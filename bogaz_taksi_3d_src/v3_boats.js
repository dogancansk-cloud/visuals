/* ================= Oyuncu tekneleri: 2B katalogdaki her teknenin 3B modeli =================
   2B'deki tanım (gövde tipi, iki renk, desen, kabin, süsler) burada 3B'ye çevrilir.
   Malzemeler parlak ve yansımalı (gökyüzü haritası); gövde tek parça ve yumuşak hatlı.
   Aralık 2026: tekneler yeni yapım takımıyla kurulur (v3_boatkit.js + v3_boattypes.js; BOAT3 tablosundaki tipler).
   Tabloda olmayan bir tip gelirse aşağıdaki eski mkHull/cabin yolu yedek olarak çalışır. */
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
/* Yeni yapım takımı v3_boatkit.js, tekne tipleri v3_boattypes.js içinde. */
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
  const mk3=BOAT3[d.k];
  if(mk3){TX=mk3(d,B,id,L,W,hull,g,anim);H=TX.H;deckY=TX.yd(0)}
  else if(d.k==='cat'){ // katamaran: iki ince gövde + üstünde köprü güverte
    for(const sg of[-1,1]){const H0=mkHull(Object.assign({},P,{L,W:W*.3})),gg=new THREE.Group();gg.position.z=sg*W*.35;hull.add(gg);gg.add(new THREE.Mesh(H0.hull,hullM(H0)));gg.add(new THREE.Mesh(H0.deck,deckM));if(H0.transom)gg.add(new THREE.Mesh(H0.transom,std(h0,.3)));sheerFor(H0,gg);H=H0}
    const bd=add(rbox(L*.66,.5,W*.9,.6),std(h1,.35),-L*.06,P.dk-.15,0);deckY=P.dk+.35;
    H=Object.assign({},H,{wAt:()=>W*.45,hw:W/2})}
  else{H=mkHull(Object.assign({},P,{L,W}));hull.add(new THREE.Mesh(H.hull,hullM(H)));hull.add(new THREE.Mesh(H.deck,deckM));if(H.transom)hull.add(new THREE.Mesh(H.transom,std(d.p==='split'?h0:h0,.3)));sheerFor(H,hull);deckY=P.dk-P.drop}
  const hl=L/2,yT=TX?TX.yd:u=>d.k==='cat'?deckY:H.yTop(u)-P.drop,wA=u=>H.wAt(u,H.yTop?H.yTop(u):deckY);
  // usturmaçalar ve pruva korkuluğu (motorlu teknelerde)
  if(!TX&&(d.k==='yacht'||d.k==='ferry')){for(const sg of[-1,1]){for(const u of[-.5,-.05,.35])add(new THREE.CapsuleGeometry(.2,.55,3,8),RUBBER(),u*hl,P.dk-.55,sg*(H.wAt(u,P.dk-.5)+.2));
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
  if(TX){C=TX.C;cabTop=TX.top}
  else if(has('bus')){C=cabin(-hl*.72,L*.62,W*.74,'#fdfdf8',P.cabH,{rf:.9,rr:.3,roof:h1});box(1.3,.9,.06,std('#e30a17',.4),C.cx-1,C.y0+P.cabH*.3,W*.37+.02);box(1.3,.9,.06,std('#e30a17',.4),C.cx-1,C.y0+P.cabH*.3,-W*.37-.02)}
  else if(d.cab){const[x0,cl,cw,col]=d.cab;C=cabin(x0*BSC,cl*BSC,cw/d.W*W*.98,col,P.cabH*(d.k==='yacht'&&has('tier')?1.05:1),d.k==='speed'||d.k==='dragon'?{rf:P.cabH*1.2,rr:.1,roof:col}:{})}
  if(C&&!TX){cabTop=C.top;cabFront=C.front;cabX=C.cx}
  if(!TX&&has('tier')&&C){const[x0,cl,cw]=d.cab,l2=cl*BSC*.58,w2=cw/d.W*W*.8,T=cabin(C.cx-l2/2-.3,l2,w2,'#ffffff',1.35,{y0:C.top-.02,rf:.7,rr:.25});cabTop=T.top;
    add(new THREE.TorusGeometry(w2*.5,.07,5,12,Math.PI),CHROME(),T.cx-l2*.3,T.top,0).rotation.y=Math.PI/2;add(new THREE.CylinderGeometry(.5,.5,.14,12),std('#f4f6f6',.4),T.cx-l2*.3,T.top+w2*.5+.1,0)}
  if(!TX&&has('sign')&&C){const sm=new THREE.MeshStandardMaterial({color:'#ffd23a',emissive:'#ffcf33',emissiveIntensity:.5,roughness:.4});const s=add(rbox(1.5,.5,.7,.15),sm,C.cx,C.top,0);g.userData.sign=sm;
    box(.5,.34,.72,std('#1b1b1b',.5),C.cx,C.top+.08,0)}
  // dıştan takma motorlar
  if(!TX&&d.k==='speed'){const n=d.mot||((B.b&&B.b.motor>=26)?3:(B.b&&B.b.motor>=12)?2:1),em=std(d.k==='speed'?'#1b2024':'#2a3238',.35,.2);
    for(let i=0;i<n;i++){const z=(i-(n-1)/2)*.95;add(rbox(.8,.72,.56,.2),em,-hl-.48,P.dk-.42,z);box(.82,.12,.58,std('#c8372d',.4),-hl-.48,P.dk-.3,z);box(.2,1.3,.26,RUBBER(),-hl-.5,P.dk-1.05,z);box(.3,.5,.4,RUBBER(),-hl-.16,P.dk-.6,z)}}
  // süsler
  if(!TX&&has('awning')){const x0=-hl*.45,ln=L*.45*.95,wd=W*.55,y=yT(-.2)+2.25,t=BTEX.awn||(BTEX.awn=(()=>{const q=canvasTex(64,8,x=>{for(let k=0;k<8;k++){x.fillStyle=k%2?'#ffffff':'#d62839';x.fillRect(k*8,0,8,8)}});q.magFilter=THREE.NearestFilter;return q})());
    add(new THREE.BoxGeometry(ln,.12,wd*2),std('#ffffff',.7,0,{map:t}),x0+ln/2,y,0);for(const a of[0,1])for(const sg of[-1,1])add(new THREE.CylinderGeometry(.05,.05,2.25,5),std('#7a4a21',.6),x0+.2+a*(ln-.4),y-1.12,sg*(wd-.15));cabTop=Math.max(cabTop,y)}
  if(!TX&&has('oars')){for(const ux of[-.08,.18])for(const sg of[-1,1]){const o=new THREE.Group(),sh=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,4.2,5),std('#7a4a21',.7)),bl=new THREE.Mesh(new THREE.BoxGeometry(.3,.9,.05),std('#8a5a2b',.7));
        sh.rotation.x=Math.PI/2;sh.position.z=1.3;bl.rotation.x=Math.PI/2;bl.position.z=3.4;o.add(sh,bl);o.position.set(ux*hl,H.yTop(ux)+.05,sg*H.wAt(ux,H.yTop(ux)));o.scale.z=sg;hull.add(o);
        anim.push(t=>{const ph=t*2.6+ux*4,mv=moored<0&&Math.abs(boat.v)>3?1:.15;o.rotation.y=sg*Math.sin(ph)*.45*mv;o.rotation.x=sg*(.28+Math.cos(ph)*.16*mv)})}
    for(const ux of[-.3,0,.3])box(.45,.08,H.wAt(ux,P.dk)*1.9,std('#8a5a2b',.7),ux*hl,yT(ux)+.38,0)}
  if(!TX&&(has('mast')||has('masts2')||has('sail'))){const ws=std('#7a4a21',.6),sl=std('#f7f2e2',.8,0,{side:THREE.DoubleSide});
    const mast=(x,h)=>{add(new THREE.CylinderGeometry(.09,.13,h,6),ws,x,yT(x/hl)+h/2,0);return yT(x/hl)+h};
    if(has('mast')){const t=mast(hl*.2,5.5);const bm=add(new THREE.CylinderGeometry(.06,.06,hl*.5,5),ws,hl*.05,t-3.4,0);bm.rotation.z=Math.PI/2-.25;cabTop=Math.max(cabTop,t)}
    if(has('masts2'))for(const[x,h]of[[hl*.3,9],[-hl*.25,7.5]]){const t=mast(x,h),b=add(new THREE.CylinderGeometry(.07,.07,hl*.42,5),ws,x-hl*.2,yT(0)+2.2,0);b.rotation.z=Math.PI/2;const f=add(new THREE.CylinderGeometry(.2,.2,hl*.38,8),sl,x-hl*.2,yT(0)+2.42,0);f.rotation.z=Math.PI/2;cabTop=Math.max(cabTop,t)}
    if(has('sail')){const x=hl*.25,t=mast(x,10.5),gq=new THREE.BufferGeometry();gq.setAttribute('position',new THREE.Float32BufferAttribute([x-.05,t-.4,0,x-.05,yT(0)+1.6,0,-hl*.72,yT(0)+1.6,0],3));gq.computeVertexNormals();
      const s=add(gq,sl);const b=add(new THREE.CylinderGeometry(.06,.06,hl*.98,5),ws,x-hl*.49,yT(0)+1.5,0);b.rotation.z=Math.PI/2;
      const jg=new THREE.BufferGeometry();jg.setAttribute('position',new THREE.Float32BufferAttribute([x+.1,t-1.5,0,x+.1,yT(.5)+.6,0,hl*.9,yT(.9)+.5,0],3));jg.computeVertexNormals();add(jg,sl);cabTop=Math.max(cabTop,t);
      anim.push(tm=>{s.rotation.y=Math.sin(tm*1.3)*.03})}}
  if(!TX&&has('bowsprit')){const b=add(new THREE.CylinderGeometry(.05,.09,3.2,5),std('#7a4a21',.6),hl+1.1,H.yTop(1)+.25,0);b.rotation.z=-Math.PI/2+.12}
  if(!TX&&has('nets')){const n=add(new THREE.SphereGeometry(1,8,6),std('#3d5a45',.95),-hl*.72,yT(-.72)+.25,0);n.scale.set(1.1,.45,1.3)}
  if(!TX&&has('fins'))for(const sg of[-1,1]){const s=new THREE.Shape();s.moveTo(0,0);s.lineTo(2.3,0);s.lineTo(-.5,1.5);s.closePath();const f=add(new THREE.ExtrudeGeometry(s,{depth:.12,bevelEnabled:false}),std(h1,.3),-hl+.2,P.dk-.1,sg*(H.wAt(-.9,P.dk)-.15));f.rotation.x=sg*.35}
  if(!TX&&has('pool'))add(rbox(L*.14,.12,W*.5,.3),std('#4fc3ee',.08,.1,{emissive:'#1e88b8',emissiveIntensity:.25}),-hl*.72,yT(-.72)+.02,0);
  if(!TX&&has('heli')){add(new THREE.CylinderGeometry(W*.3,W*.3,.1,20),std('#1f2937',.7),-hl*.7,yT(-.7)+.06,0);const r=add(new THREE.TorusGeometry(W*.24,.06,4,24),std('#facc15',.5),-hl*.7,yT(-.7)+.13,0);r.rotation.x=Math.PI/2;
    for(const z of[-.35,.35])box(.9,.03,.14,std('#ffffff',.6),-hl*.7,yT(-.7)+.13,z);box(.14,.03,.7,std('#ffffff',.6),-hl*.7,yT(-.7)+.13,0)}
  if(!TX&&has('num')){const t=BTEX.num||(BTEX.num=canvasTex(64,64,x=>{x.fillStyle='#fff';x.beginPath();x.arc(32,32,30,0,TAU);x.fill();x.strokeStyle='#14283c';x.lineWidth=3;x.stroke();x.fillStyle='#111';x.font='bold 44px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('7',32,35)}));
    const m=add(new THREE.CircleGeometry(.95,20),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.4,polygonOffset:true,polygonOffsetFactor:-2}),hl*.4,yT(.4)+.03,0);m.rotation.x=-Math.PI/2;m.rotation.z=-Math.PI/2}
  if(!TX&&has('simit'))for(const[x,z]of[[-1.6,-.7],[-.5,.7],[.6,-.7],[1.7,.7]]){const s=add(new THREE.TorusGeometry(.42,.15,6,12),std('#b5651d',.7),x,yT(0)+.2,z);s.rotation.x=Math.PI/2}
  if(has('tree')){const tu=TX?TX.foreU:.3,x=hl*tu,y=yT(tu);for(const[r,h,o]of[[.9,1.2,.2],[.7,1.1,.9],[.5,1,1.6]])add(new THREE.ConeGeometry(r,h,8),std('#1f8a52',.8),x,y+o+h/2,0);add(new THREE.SphereGeometry(.16,8,6),new THREE.MeshBasicMaterial({color:'#ffc933'}),x,y+2.75,0)}
  if(!TX&&has('dragon')){const gm=std(h0,.4),ym=std(h1,.4);const pts=[new THREE.Vector3(hl-.8,H.yTop(.9)-.2,0),new THREE.Vector3(hl+.6,H.yTop(1)+1.2,0),new THREE.Vector3(hl+.9,H.yTop(1)+2.6,0),new THREE.Vector3(hl+1.9,H.yTop(1)+3.3,0)];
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
    {const nz=TX&&TX.nose||[hl+.15,(H.yTop?H.yTop(1):deckY)-.1,0];add(new THREE.SphereGeometry(.5,10,8),new THREE.MeshBasicMaterial({color:'#ef4444'}),nz[0],nz[1],nz[2])}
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
  {const np=Math.min(used('pax'),6),nc=Math.min(used('cargo'),5),SK=['#e8c4a0','#c99a72','#f1d2b6'],CL=['#a8443a','#3c6288','#4a7359','#b98f4a','#5f557f','#a96a3f'],HR=['#2e221b','#5a3d28','#1d1a19','#8a7a68'],TR=['#2a323b','#3b4658','#4a4238','#23272c'];
    if(TX){ // yolcular havuzluktaki sıralarda oturur, kasalar kıç güvertede durur
      const S=TX.seats,n=S.length;
      for(let k=0;k<np;k++){const q=S[k<n?k:Math.max(0,n-2+(k%2))]||[0,deckY,0],dx=k<n?0:.42*(1+((k-n)>>1));const z0=Math.abs(q[2]),side=z0>.45&&n>=4&&!S.some(s=>Math.abs(s[0]-q[0])<.2&&Math.abs(s[2])<.1),m=add(figGeo({sit:1,col:CL[k],skin:SK[k%3],hair:HR[k%4],tr:TR[k%4]}),FIGMAT,q[0]+dx,q[1]+.02,q[2]);m.rotation.y=side?Math.sign(q[2])*Math.PI/2+(k%2?.25:-.2):0;m.scale.setScalar(1.04)}
      for(let k=0;k<nc;k++){const q=TX.crates(k);box(.78,.66,.78,crateM(),q[0],q[1]+.33,q[2])}}
    else{
    for(let k=0;k<np;k++){const x=clamp((C?cabFront+.75:-.6)+(k>>1)*1.15,-hl*.7,hl*.72),u=x/hl,z=(k%2?1:-1)*Math.min(.85,Math.max(.25,wA(u)-.55)),y=yT(u);
      add(figGeo({col:CL[k],skin:SK[k%3],hair:HR[k%4],tr:TR[k%4]}),FIGMAT,x,y+.02,z)}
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
  const tY=(hf+hb+hs+hp)/4*.92+sA*.3,tP=Math.atan2(hf-hb,fx*2)*.9+sA*.055+clamp(BD.acc*.0021,-.06,.09),tR=-Math.atan2(hs-hp,sx*2)*.85+BD.turn*(.25+.75*sA)*.11*(moored>=0?0:1)+clamp((-sa*WX.wx+ca*WX.wy)*.011,-.16,.16)*(moored>=0?.4:1); // rüzgâr tekneyi rüzgâr altına yatırır
  if(dt>0){BD.vy+=((tY-BD.y)*40-BD.vy*7.5)*dt;BD.y+=BD.vy*dt;BD.vp+=((tP-BD.p)*34-BD.vp*8)*dt;BD.p+=BD.vp*dt;BD.vr+=((tR-BD.r)*36-BD.vr*8.5)*dt;BD.r+=BD.vr*dt}else{BD.y=tY;BD.p=tP;BD.r=tR}
  const pu=1+.12*Math.max(0,Math.sin(Math.min(1,pulseT)*Math.PI));
  BOAT.position.set(boat.x,BD.y-.12,boat.y);BOAT.rotation.set(0,-boat.a,0);HULL.rotation.set(BD.r,0,BD.p);BOAT.scale.setScalar(pu);
  for(const f of BOAT.userData.anim)f(time);
  if(BOAT.userData.night){const k=clamp((getDayFactor()-.55)/.15,0,1);for(const f of BOAT.userData.night)f(k)}
  shadowOnWater(boat.x,boat.y,boat.a,L,Wd);
  if(BEAM.visible){const k=clamp((getDayFactor()-.62)/.2,0,1),fd=L*.5+15;ringOnWater(boat.x+ca*fd,boat.y+sa*fd,19,'#fff0c0',.34*k,-1000)}
  if(BOAT.userData.glow)ringOnWater(boat.x,boat.y,L*.95,BOAT.userData.glow,.5+.12*Math.sin(time*4),-1000);
  const stx=boat.x-ca*L*.5,stz=boat.y-sa*L*.5,wk=(WAKES[(st.cos&&st.cos.w)|0]||WAKES[0])[2],U=BWAKE.m.material.uniforms;
  if(wk==='rb'){U.uRb.value=1}else{U.uRb.value=0;U.uTint.value.set(wk||'#f2f7fa')}
  if(FOAM.on){BWAKE.m.visible=false;const T=FOAM.tint.value;if(wk==='rb')T.w=1;else{T.w=0;_rc.set(wk||'#ffffff');T.x=_rc.r;T.y=_rc.g;T.z=_rc.b}if(dt>0)foamStep(dt,sp,sA)}else wakeStep(BWAKE,stx,stz,boat.a,sp,dt,moored<0&&Math.abs(boat.v)>4);
  // pruva serpintisi; dalgaya sert inişte su sıçrar
  const S=SPRAY;S.t-=dt;BD.slam-=dt;const bx=boat.x+ca*L*.34,bz=boat.y+sa*L*.34;
  if(sp>.3&&S.t<=0&&moored<0){S.t=ECO?.03:TOUCH?.024:.016;const q=clamp((sp-.3)/.5,0,1)*(.45+.55*sA);for(const sd of[-1,1]){ // pruvanın iki yanında açılan su perdesi: önde alçak, omuzda en yüksek
      const u=(Math.random()-.2)*L*.24,o=Wd*(.40+.06*Math.random()),r=Math.random(),out=(3.2+r*6.5)*(.55+.6*sA);if(Math.random()<.35+.65*q)sprayPut(bx+ca*u-sa*sd*o,BD.y+.25+r*.3,bz+sa*u+ca*sd*o,-sa*sd*out+ca*boat.v*.5,(1.3+r*r*5.2)*(.45+.75*sA)+BD.vp*-1.2,ca*sd*out+sa*boat.v*.5,(.32+.5*r)*(.6+.6*sA),.75+.3*r)}
    if(Math.random()<q){const o=(Math.random()-.5)*Wd*.5;sprayPut(stx-sa*o,BD.y+.2,stz+ca*o,-ca*2+(Math.random()-.5)*3,1.4+Math.random()*2.6*sA,-sa*2+(Math.random()-.5)*3,.35+.5*Math.random(),.6)}}
  if(BD.vp<-.5&&sA>.35&&BD.slam<=0&&moored<0){BD.slam=.7;splash(bx,bz,16,6+sA*6)}
  // tornistanda pervane suyu kıçta köpürür; dönüşte yana kayan gövde dış yana su savurur
  if(moored<0&&(boat.th||0)<-.25&&spd>3&&(BD.ch=(BD.ch||0)-dt)<=0){BD.ch=.045;for(let i=0;i<2;i++){const w=S.list[S.i];S.i=(S.i+1)%S.N;const o=(Math.random()-.5)*Wd*.7,f=3+Math.random()*5;
      w.l=.8;w.x=boat.x-ca*L*.48-sa*o;w.z=boat.y-sa*L*.48+ca*o;w.y=BD.y+.3;w.vx=ca*f-sa*o;w.vz=sa*f+ca*o;w.vy=2+Math.random()*3;w.s=.5+Math.random()*.6}}
  {const sl=boat.vs||0;if(moored<0&&Math.abs(sl)>5&&(BD.sl=(BD.sl||0)-dt)<=0){BD.sl=.04;const sd=Math.sign(sl),u=(Math.random()-.3)*L*.5,k=Math.min(1.6,Math.abs(sl)/9),w=S.list[S.i];S.i=(S.i+1)%S.N;
      w.l=.9;w.x=boat.x+ca*u-sa*sd*Wd*.5;w.z=boat.y+sa*u+ca*sd*Wd*.5;w.y=BD.y+.4;w.vx=-sa*sd*(3+5*k);w.vz=ca*sd*(3+5*k);w.vy=2+3*k;w.s=.4+.5*Math.random()}}
  for(let i=0;i<S.N;i++){const w=S.list[i];if(w.l>0){w.l-=dt*1.3;w.x+=w.vx*dt;w.z+=w.vz*dt;w.y+=w.vy*dt;w.vy-=14*dt;w.s+=dt*.8;if(w.y<wave(w.x,w.z,time))w.l=Math.min(w.l,.25)}
    S.pos[i*3]=w.x;S.pos[i*3+1]=w.y;S.pos[i*3+2]=w.z;S.al[i]=Math.max(0,w.l);S.sz[i]=w.s}
  S.g.attributes.position.needsUpdate=S.g.attributes.a.needsUpdate=S.g.attributes.s.needsUpdate=true}

/* gökyüzü haritası: parlak gövde ve camlar gökyüzünü yansıtsın (birkaç saniyede bir yenilenir) */
const ENV={rt:null,key:'',t:0,pm:null,sc:null};
function envStep(dt,day){ENV.t-=dt;const key=Math.round(day*16)+'|'+WX.kind+Math.round((WX.k||0)*3);if(key===ENV.key||ENV.t>0)return;ENV.key=key;ENV.t=2.5;
  if(!ENV.pm){ENV.pm=new THREE.PMREMGenerator(renderer);ENV.sc=new THREE.Scene();const m=new THREE.Mesh(sky.geometry,sky.material);m.frustumCulled=false;ENV.sc.add(m)}
  const rt=ENV.pm.fromScene(ENV.sc,0,1,5000);if(ENV.rt)ENV.rt.dispose();ENV.rt=rt;scene.environment=rt.texture;scene.environmentIntensity=.4;
  for(const m of[GLASS(),CHROME(),CABGL()]){const first=!m.envMap;m.envMap=rt.texture;if(first)m.needsUpdate=true}} // cam ve krom gökyüzünü tam yansıtır
