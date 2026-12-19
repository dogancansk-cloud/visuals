/* ================= Tekne tipleri =================
   Her kurucu bir tipin gövdesini, güvertesini, kamarasını ve donanımını BKit takımıyla (v3_boatkit.js) dizer ve çapa noktaları döndürür:
   {H, yd (güverte yüksekliği), seats (yolcu yerleri, dolma sırasıyla), crates(k), railY/railZ (ampul dizisi), top, foreU (yılbaşı çamı), C (boynuz ve bayrak için kamara)}.
   Bayrak, flama, ampuller, yılbaşı süsü, yolcu ve kasalar buildBoat3'ün ortak kuyruğunda eklenir. */

/* ---------- taksi ailesi ---------- */
function taxi3(d,B,id,L,W,hull,g,anim){
  const P=HK2.taxi,k=BKit(d,B,id,L,W,P,hull,g,anim),{H,K,hl,has,h0,ch,yd,ySole,wd,wsl,lip,night}=k;
  const ccol=(d.cab&&d.cab[3])||'#fdfdf8',cl=d.cab?d.cab[1]:10,cw=d.cab?d.cab[2]:9;
  // yerleşim: ön güverte · kamara · saçak altı · havuzluk (sıralar) · kıç güverte (kasalar) · motorlar
  const hwC=cw/d.W*W*.49,xf=hl*.36,lp=clamp(cl*BSC*.88,3.2,hl*.62),xb=xf-lp,uC=xb/hl;
  k.shell();
  const dkM=has('teak')?teakM(d.dk||'#c99a63'):std(d.dk||'#f3ecd8',.8),soleM=teakM('#c99a63'),lin=std(ccol,.5,0,{side:THREE.DoubleSide});
  k.deck(uC,1,yd,wd,dkM);k.liner(uC,1,yd,wd,lin);k.deck(-1,uC,ySole,wsl,soleM);k.liner(-1,uC,ySole,wsl,lin);
  k.wall(xb,ySole(uC),wsl(uC),yd(uC),wd(uC),lin);                    // havuzluk basamağı
  k.wall(-hl+.14,ySole(-1),wsl(-1),H.ys(-1)+.04,lip(-1),lin,true);   // kıç aynalığın içi
  const taksi=d.p==='check'||has('sign');
  k.gunwale();k.rub();k.belt();k.transom(taksi?['BOĞAZ','TAKSİ']:null);k.ports([.48,.585]);k.spray();k.stem();if(taksi)k.sideText('TAKSİ');
  k.fenders([-.7,-.36,.47]);k.bowRail();
  for(const sg of[-1,1]){k.cleat(hl*.8,yd(.8),sg*Math.max(.2,wd(.8)-.22));k.cleat(hl*.08,yd(.08),sg*(wd(.08)-.16));k.cleat(-hl+.13,H.ys(-1)+.05,sg*(H.bs(-1)-.4))}
  k.anchor();k.hatch(.67);k.coil(.75,.62);
  // kamara (arkası açık köşk) ve saçak
  const ceil=mat2('ceil',()=>new THREE.MeshStandardMaterial({color:'#e9e6dc',roughness:.8,emissive:'#ffcf8a',emissiveIntensity:0,side:THREE.DoubleSide}));
  night.push(q=>{ceil.emissiveIntensity=q*.9});
  const y0=Math.min(yd(xf/hl),yd(uC)),tier=has('tier'),ovh=Math.min(1.5,(xb+hl)*.3);
  const C=house3(K,{xf,xb,hw:hwC,y0,h:P.cabH,col:ccol,top:h0,open:true,ovh,ceil});
  for(const sg of[-1,1]){const x=C.back+.24,z=sg*(C.hwH+.02);K.add(rodGeo([x,ySole(x/hl),z],[x,C.yH+.02,z],.035),ch)} // saçak dikmeleri
  const hz=C.hw*.42;k.helm(C.xf-.62,y0,C.yS,C.hw,hz,ccol);k.person(C.xf-1.44,y0,hz);                                   // konsol, dümen, kaptan
  let T=C;if(tier){const l2=(C.xfH-C.xbH)*.6,w2=C.hwH*.74;T=house3(K,{xf:C.xfH-.35,xb:C.xfH-.35-l2,hw:w2,y0:C.top-.04,h:1.3,col:'#ffffff',top:h0,rf:.4,rb:.16,door:false})} // üst kat
  k.roofGear(T,{sign:has('sign'),signX:tier?T.cx+.05:C.xfH-1.05});
  // havuzluk: yan sıralar ve kıç sırası (minderli), kıç korkulukları, can simitleri
  const wb=std(ccol,.5),seatX0=xb-.32,bl=clamp(seatX0-(-hl+1.2),1.2,3.3),nS=Math.max(1,Math.floor(bl/.92)),seats=[];
  {const ua=-1+.5/hl;k.benchX(-hl+.47,wsl(ua)-.1,ySole(ua),{base:wb})}
  k.sternRails();
  const xm=seatX0-bl/2,um=xm/hl,ys0=ySole(um);
  for(const sg of[-1,1])k.bench(xm,bl,sg*(wsl(um)-.3),sg,ys0,{base:wb,backZ:sg*(H.wAt(um,ys0+.66)-.2)});
  for(let i=0;i<nS;i++)for(const sg of[-1,1])seats.push([seatX0-(i+.5)*bl/nS,ys0+.45,sg*(wsl(um)-.3)]);
  for(const sg of[-1,1])k.buoy(C.xb+.5,C.y0+.72,sg*(C.hw+.03));
  k.motors(d.mot||((B.b&&B.b.motor>=26)?3:(B.b&&B.b.motor>=12)?2:1));
  k.done();
  return{H,yd,seats,crates:q=>{const x=seatX0-.75-((q/2)|0)*.86;return[x,ySole(x/hl),q%2?.45:-.45]},railY:u=>H.ys(u)+.12,railZ:u=>H.bs(u)+.02,
    top:T.top+(has('sign')?.9:1.1),foreU:(C.front/hl+.78)/2,C:{cx:T.cx,top:T.top,front:T.front,y0:C.y0}}}

/* ---------- sürat tekneleri ----------
   Alçak ve keskin gövde, düz ön güverte, etrafı çevrili kokpit, kıçta motor kapağı üstünde güneşlenme minderi.
   Üst yapı teknenin karakterine göre değişir: open (yalnız ön cam), arch (ön cam + spor kemeri), ttop (orta konsol + tente),
   hard (sert tavan), race (kapalı yarış kabini). */
const SPEED_STYLE={surat:'open',yaris:'race',jet:'hard',siyahok:'race',kadikoy:'ttop',seyrantepe:'ttop',bursa:'ttop',eyup:'ttop',gecekusu:'arch',kaos:'race',neon:'arch'};
function speed3(d,B,id,L,W,hull,g,anim){
  const P=HK2.speed,k=BKit(d,B,id,L,W,P,hull,g,anim),{H,K,hl,has,h0,h1,ch,yd,ySole,wd,lum,night}=k,sty=SPEED_STYLE[id]||'open';
  const acc=(d.cab&&d.cab[3])||h1,dark=lum(h0)<.3,trim=dark?'#e9edf0':'#1d2329',deckC=d.dk||h0;
  const uW=sty==='race'?.2:.14,uA=-.56,xW=uW*hl,xA=uA*hl,cwid=Math.min(wd(uW)-.16,W*.36),cwf=u=>Math.min(cwid,wd(u)-.2);
  k.shell({rough:.2});
  const deckM=std(deckC,.32),inM=std(lum(acc)>.75?'#eceff1':'#f3f1ea',.55,0,{side:THREE.DoubleSide}),soleM=teakM('#c99a63');
  // güverte: ön güverte, yan güverteler, kıç güverte; kokpit çukuru
  k.deck(uW,1,yd,wd,deckM);k.deck(-1,uA,yd,wd,deckM);
  K.add(H.strip(uA,uW,u=>[[yd(u),wd(u)],[yd(u),cwf(u)]],k.duv),deckM);
  K.add(H.strip(uA,uW,u=>[[yd(u),cwf(u)],[ySole(u),cwf(u)]]),inM);
  K.add(H.strip(uA,uW,u=>[[ySole(u),cwf(u)],[ySole(u),0]],k.duv),soleM);
  k.wall(xW,ySole(uW),cwf(uW),yd(uW),cwf(uW),inM);k.wall(xA,ySole(uA),cwf(uA),yd(uA),cwf(uA),inM,true);
  k.liner(-1,1,yd,wd,deckM);
  k.gunwale(std(dark?h0:'#f4f4f0',.3),{wi:.2});k.rub(dark?ch:RUBBER());k.belt();k.transom(null);k.spray(std(dark?'#cfd6da':'#f4f4ee',.4));k.stem();
  // güverte süsleri: orta şerit, yarış numarası, havalandırma ızgaraları
  if(d.p==='stripe'||d.p==='diag'||has('num')||has('fins'))K.add(H.strip(uW+.02,.96,u=>[[yd(u)+.012,Math.min(.34,wd(u)*.45)],[yd(u)+.012,0]]),std(h1,.3));
  if(has('num')){const t=BTEX.num||(BTEX.num=canvasTex(64,64,x=>{x.fillStyle='#fff';x.beginPath();x.arc(32,32,30,0,TAU);x.fill();x.strokeStyle='#14283c';x.lineWidth=3;x.stroke();x.fillStyle='#111';x.font='bold 44px sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText('7',32,35)}));
    K.add(new THREE.CircleGeometry(.9,24),mat2('numM',()=>new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.4,polygonOffset:true,polygonOffsetFactor:-2})),hl*.5,yd(.5)+.03,0,-Math.PI/2,0,-Math.PI/2)}
  for(const sg of[-1,1])for(let i=0;i<3;i++){const u=-.74-i*.055,y=H.ys(u)-.5;K.add(new THREE.BoxGeometry(.3,.07,.05),std('#14181c',.5),u*hl,y,sg*(H.wAt(u,y)+.012),0,0,-.5)} // borda havalandırması
  // donanım
  for(const sg of[-1,1]){k.cleat(hl*.74,yd(.74),sg*Math.max(.15,wd(.74)-.2));k.cleat(-hl+.25,yd(-1),sg*(wd(-1)-.2))}
  k.hatch(.56,yd,.6);K.add(new THREE.SphereGeometry(.09,10,8),ch,hl*.93,yd(.93)+.07,0);g.userData.lamp=[hl*.93,yd(.93)+.1,0];
  k.navLights(hl*.6,yd(.6)+.06,wd(.6)-.05);
  if(sty!=='race')k.sideRail(.3,.72,{h:.24,mid:false,n:2,open:false,inset:.14});
  // üst yapı
  let C=null,top=yd(0)+1.2;const sh=()=>shield3(K,{xf:xW+.12,xb:xW-1.5,hw:cwid+.1,y0:yd(uW),h:.72,rake:.85,frame:std(trim,.3,.6)});
  if(sty==='open'||sty==='arch'){const S=sh();C={cx:S.xt-.3,top:S.top+.1,front:S.xt+.75,y0:yd(uW)};top=S.top+.4;
    if(sty==='arch'){const A=k.arch(xA+.75,yd(uA),cwid+.34,1.75,{rake:.7,mat:std(acc,.3),twin:true});for(const s of[-.5,-.17,.17,.5])K.add(new THREE.SphereGeometry(.07,8,6),basicM('#fff3c4'),A.x+.08,A.y-.02,s*A.hw);
      K.add(rodGeo([A.x-.3,A.y,0],[A.x-.5,A.y+1,0],.014,.007),RUBBER());top=A.y+.5}}
  else if(sty==='hard'||sty==='race'){const race=sty==='race',ln=race?2.7:3.1;
    const Hs=house3(K,{xf:xW+.15,xb:xW-ln,hw:cwid+.12,y0:yd(uW),h:race?1.05:1.6,col:race?h0:'#f6f6f2',top:acc,rake:race?1.15:.75,rakeB:race?.35:0,tumble:race?.2:.1,ws:race?.3:.4,mull:race?0:1,wip:false,visor:race?.12:.3,
      open:!race,ovh:race?0:.5,pil:[.5],rf:race?.75:.55,skirt:.02,door:false});
    C={cx:Hs.cx,top:Hs.top,front:Hs.front,y0:Hs.y0};top=Hs.top+.6;
    if(!race){k.navLights(Hs.cx,Hs.top+.05,Hs.hwH,[Hs.cx-.6,Hs.top+.7,0]);K.add(rodGeo([Hs.cx-.6,Hs.top,0],[Hs.cx-.6,Hs.top+.66,0],.02),ch);for(const s of[-1,1])K.add(rodGeo([Hs.back+.15,ySole(uA),s*(cwid-.05)],[Hs.back+.15,Hs.yH,s*(Hs.hwH+.05)],.035),ch)}
    else{K.add(new THREE.BoxGeometry(.5,.05,.3),std('#14181c',.4),Hs.cx-.2,Hs.top+.02,0);for(const s of[-1,1])K.add(new THREE.CylinderGeometry(.09,.09,.5,10),ch,-hl-.05,H.ys(-1)-.22,s*H.bs(-1)*.55,0,0,Math.PI/2)}} // egzoz
  else{ // orta konsol + tente
    const cx=xW-1.25,y=ySole(uW),cm=std('#f4f4f0',.45);slabGeo(K,cm,cx+.45,cx-.45,.5,y,1.02,{r:.16,bev:.06});K.add(new THREE.BoxGeometry(.5,.06,.9),std('#20272e',.4),cx-.12,y+1.04,0,0,0,-.5);
    K.add(wallGeo(ringOf(cx+.42,cx-.2,.46,.3,.05),y+1.02,ringOf(cx+.2,cx-.2,.4,.25,.05),y+1.42,IL+NSD*.6,RN+IRT+NSD*.4),CABGL());
    const ty=y+2.08,tx0=cx+.95,tx1=cx-1.35,tw=cwid+.28;slabGeo(K,std(acc,.35),tx0,tx1,tw,ty,.11,{r:.34,crown:.05,side:std('#f4f4f0',.4)});
    for(const s of[-1,1]){for(const x of[cx+.5,cx-.75]){K.add(rodGeo([x,y+.02,s*.5],[x+(x>cx?.3:-.3),ty,s*(tw-.25)],.038),ch)}K.add(rodGeo([cx+.8,ty-.02,s*(tw-.25)],[cx-1.05,ty-.02,s*(tw-.25)],.03),ch)}
    for(const s of[-.6,-.2,.2,.6])K.add(rodGeo([tx1+.1,ty+.1,s*tw*.7],[tx1-.12,ty+.75,s*tw*.7],.022,.018),std('#22282e',.5)); // olta yuvaları
    k.navLights(cx,ty+.12,tw-.05,[tx1+.3,ty+.5,0]);K.add(rodGeo([tx1+.3,ty+.1,0],[tx1+.3,ty+.46,0],.02),ch);
    C={cx,top:ty+.13,front:tx0,y0:y};top=ty+.9}
  // kokpit: dümen, koltuklar, kıç sırası
  const ySl=ySole(0),zs=cwid*.5,seats=[],race=sty==='race';
  if(sty==='ttop'){k.wheel(xW-1.75,ySl+1.1,0,xW-1.6,ySl+1,.18);k.person(xW-2.15,ySl,0,{hat:false,col:acc});k.seat(xW-2.55,ySl+.25,-.32,acc,{s:.9});k.seat(xW-2.55,ySl+.25,.32,acc,{s:.9});
    k.pad(xW-.35,ySl+.36,0,.6,cwid*1.5,acc,{th:.12});K.add(rbox(.7,.36,cwid*1.6,.1),inM,xW-.35,ySl,0);seats.push([xW-.4,ySl+.5,-cwid*.4],[xW-.4,ySl+.5,cwid*.4])}
  else{const hx=race?xW-1.15:xW-.95;K.add(rbox(.5,.3,cwid*1.9,.12),std('#20272e',.45),xW-.22,yd(uW)-.34,0);k.wheel(hx+.38,ySl+.78,zs,xW-.2,yd(uW)-.2,.17);
    k.seat(hx,ySl,zs,acc);k.seat(hx,ySl,-zs,acc);k.person(hx+.02,ySl+.02,zs,{sit:true,hat:false,col:dark?'#e9edf0':'#1c2f4a'});seats.push([hx+.02,ySl+.42,-zs])}
  const bx=xA+.42,bw2=cwf(uA)-.06;k.benchX(bx,bw2,ySole(uA),{cush:std(acc,.6),base:inM});for(const s of[-1,1,0])seats.push([bx+.05,ySole(uA)+.45,s*bw2*.62]);
  // kıç: güneşlenme minderi ve motorlar
  const px0=(xA-hl)/2-.15,pl=(xA+hl)-.9,pwid=Math.min(wd(-.8)*1.5,W*.62);k.pad(px0,yd(-.8)+.01,0,pl,pwid,acc,{pillow:!race});
  seats.push([px0+.2,yd(-.8)+.2,-pwid*.25],[px0+.2,yd(-.8)+.2,pwid*.25]);
  const nm=d.mot||((B.b&&B.b.motor>=26)?3:(B.b&&B.b.motor>=12)?2:1);
  if(sty==='hard'){k.swimPlat(.75);for(const s of[-1,1]){K.add(new THREE.CylinderGeometry(.2,.26,.42,14),ch,-hl-.16,.3,s*.6,0,0,Math.PI/2);K.add(new THREE.CylinderGeometry(.16,.16,.1,14),std('#14181c',.5),-hl-.36,.3,s*.6,0,0,Math.PI/2)}} // su jeti
  else k.motors(nm,acc,{S:race?1.18:1.08,gap:1.02});
  if(has('fins'))for(const sg of[-1,1]){const u=-.78,x=u*hl,y=yd(u),z=sg*(wd(u)-.12),o=sg*.5;K.add(faceGeo([[x+1.5,y,z],[x-1.25,y,z],[x-1.75,y+1.35,z+o],[x-1.2,y+1.35,z+o]]),std(h1,.3,0,{side:THREE.DoubleSide}));
    K.add(rodGeo([x+1.5,y+.02,z],[x-1.2,y+1.37,z+o],.03),ch)}
  if(race){const wy=yd(-.9)+1.15,ww=H.bs(-.9)*.92;slabGeo(K,std(h1,.3),-hl+.75,-hl+.1,ww,wy,.07,{r:.12});for(const s of[-1,1]){K.add(rodGeo([-hl+.5,yd(-.9),s*ww*.6],[-hl+.42,wy,s*ww*.6],.05),std(trim,.4));K.add(new THREE.BoxGeometry(.7,.34,.05),std(h1,.3),-hl+.42,wy+.1,s*ww)}top=Math.max(top,wy+.3)} // kanat
  k.done();
  return{H,yd,seats,crates:q=>{const x=xA+1.15+((q/2)|0)*.8;return[x,ySole(x/hl),q%2?.36:-.36]},railY:u=>H.ys(u)+.1,railZ:u=>H.bs(u)+.04,top,foreU:(uW+.5)/2+.06,C}}

/* ---------- yatlar ----------
   Yüksek bordalı, açılan başlı gövde; uzun salon, üstünde açık üst güverte (flybridge), kıçta havuzluk ve yüzme platformu.
   Ekler: pool (jakuzi), heli (kıç güvertede helikopter pisti ve helikopter), gold (altın şerit ve korkuluk). Yelkenli ayrı kurulur (sail3). */
function heli3(K,x,y,z,col){const wh=std('#f4f6f6',.3),dk=std('#20272e',.4),S=.82,Z=Math.PI/2;
  K.add(new THREE.SphereGeometry(.62*S,14,10),wh,x,y+.95*S,z,0,0,0,1.5,1,1.05);K.add(new THREE.SphereGeometry(.56*S,12,8,0,TAU,0,1.25),GLASS(),x+.36*S,y+1.02*S,z,0,0,-1.05,1.15,1,1.02);
  K.add(rodGeo([x-.7*S,y+1.05*S,z],[x-2.5*S,y+1.3*S,z],.13*S,.06*S),wh);K.add(faceGeo([[x-2.2*S,y+1.3*S,z],[x-2.75*S,y+1.95*S,z],[x-2.5*S,y+1.95*S,z],[x-2.05*S,y+1.34*S,z]]),std(col,.3,0,{side:THREE.DoubleSide}));
  K.add(new THREE.CylinderGeometry(.3*S,.3*S,.02,12),dk,x-2.5*S,y+1.42*S,z+.1*S,Z);K.add(new THREE.CylinderGeometry(.1*S,.14*S,.3*S,8),dk,x-.05*S,y+1.62*S,z);
  for(const a of[.35,.35+Math.PI/2])K.add(new THREE.BoxGeometry(3.5*S,.025,.13*S),dk,x-.05*S,y+1.8*S,z,0,a,0);
  K.add(new THREE.BoxGeometry(1.6*S,.1*S,.08),std(col,.3),x,y+.82*S,z+.52*S);K.add(new THREE.BoxGeometry(1.6*S,.1*S,.08),std(col,.3),x,y+.82*S,z-.52*S);
  for(const s of[-1,1]){K.add(rodGeo([x-.75*S,y+.06,z+s*.55*S],[x+.8*S,y+.06,z+s*.55*S],.035),ch3());for(const q of[-.4,.45])K.add(rodGeo([x+q*S,y+.06,z+s*.55*S],[x+q*S,y+.55*S,z+s*.36*S],.028),ch3())}}
const ch3=()=>CHROME();
function yacht3(d,B,id,L,W,hull,g,anim){
  if((d.x||[]).includes('sail'))return sail3(d,B,id,L,W,hull,g,anim);
  const P=HK2.yacht,k=BKit(d,B,id,L,W,P,hull,g,anim),{H,K,hl,has,h0,h1,ch,yd,ySole,wd,wsl,lip,lum}=k;
  const ccol=(d.cab&&d.cab[3])||'#fdfdf8',cl=d.cab?d.cab[1]:18,cw=d.cab?d.cab[2]:10,big=cl>=20,heli=has('heli'),pool=has('pool'),gold=has('gold');
  const hwC=cw/d.W*W*.45,xf=hl*.36,lp=clamp(cl*BSC*.78,4.6,hl*1.02),xb=xf-lp,uC=xb/hl,name=(B.n||'').toLocaleUpperCase('tr');
  const lightHull=lum(h0)>.6,acc=lum(h1)<.25&&!lightHull?'#f7f7f2':h1,cushC=lightHull?h1:(lum(ccol)<.3?h0:'#f7f7f2');
  k.shell({rough:.18});
  const teak=teakM('#c99a63'),white=std('#f7f7f2',.4),lin=std(lum(ccol)<.3?'#f7f7f2':ccol,.5,0,{side:THREE.DoubleSide}),trimM=gold?std('#d4a017',.22,1):ch;
  k.deck(uC,1,yd,wd,teakM(d.dk||'#eee8da'));k.liner(uC,1,yd,wd,lin);
  if(heli){k.deck(-1,uC,yd,wd,std('#dfe3e6',.6));k.liner(-1,uC,yd,wd,lin)}
  else{k.deck(-1,uC,ySole,wsl,teak);k.liner(-1,uC,ySole,wsl,lin);k.wall(xb,ySole(uC),wsl(uC),yd(uC),wd(uC),lin);k.wall(-hl+.14,ySole(-1),wsl(-1),H.ys(-1)+.04,lip(-1),lin,true)}
  k.gunwale(gold?std('#d4a017',.25,1):k.wood);k.rub(std('#cfd6da',.25,.9));k.belt();k.transom([name]);k.spray();k.stem(trimM);
  k.ports([.14,.26,.38,.5],{r:.13,rim:trimM});
  K.add(k.band(u=>k.yb(u)-k.bw-.62,u=>k.yb(u)-k.bw-.26,.013,null,-.62,.02),GLASS());                          // bordada uzun koyu cam
  K.add(k.band(u=>k.yb(u)-k.bw-.66,u=>k.yb(u)-k.bw-.62,.02,null,-.62,.02),trimM);
  k.fenders([-.62,-.18,.28],{band:lightHull?h1:'#17324a'});
  {const us=[];for(let i=0;i<9;i++)us.push(lerp(uC+.1,.93,i/8));k.bowRail(us,{mat:trimM})}
  for(const sg of[-1,1]){k.cleat(hl*.8,yd(.8),sg*Math.max(.2,wd(.8)-.22));k.cleat(hl*.05,yd(.05),sg*(wd(.05)-.16));k.cleat(-hl+.13,H.ys(-1)+.05,sg*(H.bs(-1)-.4))}
  k.anchor();k.hatch(.7);
  // salon
  const y0=Math.min(yd(xf/hl),yd(uC));
  const C=house3(K,{xf,xb,hw:hwC,y0,h:P.cabH,col:ccol,top:'#f7f7f2',ovh:heli?.35:1.15,pil:[.26,.5,.74],rake:.8,rf:.75,mull:2,visor:.32});
  if(!heli)for(const sg of[-1,1]){const x=C.back+.2,z=sg*(C.hwH+.02);K.add(rodGeo([x,ySole(x/hl),z],[x,C.yH+.02,z],.04),trimM)}
  // ön güverte: güneşlenme minderi
  const fpl=Math.min(2.5,(hl*.8-C.front)*.9),fpw=Math.min(wd(.56)*1.5,2.7);k.pad(C.front+.25+fpl/2,yd(.55)+.01,0,fpl,fpw,cushC,{pillow:true});
  const seats=[],fore=[[C.front+.25+fpl*.55,yd(.55)+.2,-fpw*.24],[C.front+.25+fpl*.55,yd(.55)+.2,fpw*.24]];
  // üst güverte (flybridge)
  let T=C,top=C.top+1;
  if(has('tier')){const yF=C.top,fbf=C.xfH-.15,fbb=C.back+.12,fhw=C.hwH+.06,body=std(ccol,.4,0,{side:THREE.DoubleSide});
    K.add(wallGeo(ringOf(fbf,fbb,fhw,.7,.28),yF-.03,ringOf(fbf-.1,fbb,fhw-.04,.62,.28),yF+.44),body);K.add(tubeGeo(ringOf(fbf-.1,fbb,fhw-.04,.62,.28).concat([[fbf-.1,-(fhw-.66)]]).map(q=>[q[0],yF+.45,q[1]]),.035,90,5),trimM);
    shield3(K,{xf:fbf-.08,xb:fbf-1.5,hw:fhw-.07,y0:yF+.44,h:.4,rake:.42,frame:trimM,side:.5});
    K.add(rbox(.5,.78,fhw*1.1,.1),white,fbf-.78,yF,0);k.wheel(fbf-1.12,yF+.86,.38,fbf-.85,yF+.76,.17);k.person(fbf-1.5,yF,.38,{col:'#f7f7f2',hatC:'#f7f7f2'});
    const bx=fbb+.48;k.benchX(bx,fhw-.3,yF,{cush:std(cushC,.7),base:white});for(const s of[-1,1,0])seats.push([bx+.05,yF+.45,s*(fhw-.3)*.6]);
    if(big){const ty=yF+1.95,tx0=fbf-.55,tx1=fbb+.25;slabGeo(K,white,tx0,tx1,fhw+.05,ty,.12,{r:.5,crown:.06,side:std(acc,.35)});
      for(const s of[-1,1]){K.add(rodGeo([fbf-1.3,yF+.4,s*(fhw-.12)],[tx0-.35,ty,s*(fhw-.15)],.05),white);K.add(rodGeo([fbb+.35,yF+.4,s*(fhw-.1)],[tx1+.35,ty,s*(fhw-.15)],.07),white)}
      T={xbH:tx1+.1,hwH:fhw-.1,top:ty+.14,front:tx0,xfH:tx0,cx:(tx0+tx1)/2};k.roofGear(T,{horn:false,rails:false});top=ty+1.3}
    else{const A=k.arch(fbb+1.05,yF+.4,fhw-.02,1.5,{rake:.55,mat:white,r:.09});k.dome(A.x,A.y+.05);k.navLights(A.x,A.y-.25,A.hw+.12,[A.x-.3,A.y+.75,0]);K.add(rodGeo([A.x-.3,A.y+.05,0],[A.x-.3,A.y+.7,0],.02),ch);
      K.add(rodGeo([A.x-.1,A.y,A.hw*.5],[A.x-.5,A.y+1.5,A.hw*.5],.016,.008),RUBBER());g.userData.lamp=[fbf-.2,yF+.55,0];T={cx:(fbf+fbb)/2,top:yF+.85,front:fbf-.2};top=A.y+1}
    for(const s of[-1,1])K.add(new THREE.CylinderGeometry(.2,.2,.62,12),white,fbb+.25,yF+.2,s*(fhw+.02)*0+s*(fhw-.28),0,0,0)} // can salı kutuları
  // kıç: havuzluk (koltuk + masa ya da jakuzi) ya da helikopter pisti
  if(heli){const px=(xb-hl)/2+.1,py=yd(px/hl),r=Math.min(wd(px/hl)-.25,(xb+hl)/2-.4);K.add(new THREE.CylinderGeometry(r,r,.04,28),std('#2a3138',.7),px,py+.02,0);K.add(new THREE.TorusGeometry(r*.86,.05,4,32),std('#facc15',.5),px,py+.045,0,Math.PI/2);
    for(const z of[-.32,.32])K.add(new THREE.BoxGeometry(.85,.02,.13),white,px,py+.05,z);K.add(new THREE.BoxGeometry(.13,.02,.64),white,px,py+.05,0);heli3(K,px+.15,py+.04,0,h1==='#111111'?'#d4a017':h1);
    k.sideRail(-1+.3/hl,uC-.06,{h:.6,mat:trimM,n:3});seats.push(...fore)}
  else{const bx=-hl+.5,ua=-1+.5/hl,ys0=ySole(ua),cm=std(cushC,.7);k.benchX(bx,wsl(ua)-.1,ys0,{cush:cm,base:white});for(const s of[-1,1,0])seats.unshift([bx+.05,ys0+.45,s*(wsl(ua)-.1)*.6]);
    const mx=(xb+bx)/2+.25,my=ySole(mx/hl);
    if(pool){K.add(new THREE.CylinderGeometry(1.02,1.08,.52,22),white,mx,my+.26,0);K.add(new THREE.CylinderGeometry(.86,.86,.03,22),mat2('jac',()=>new THREE.MeshStandardMaterial({color:'#4fc3ee',roughness:.08,metalness:.1,emissive:'#1e88b8',emissiveIntensity:.35})),mx,my+.51,0);K.add(new THREE.TorusGeometry(.94,.07,6,24),trimM,mx,my+.52,0,Math.PI/2)}
    else{K.add(new THREE.CylinderGeometry(.08,.14,.6,8),ch,mx-.5,my+.3,0);slabGeo(K,teak,mx-.05,mx-.95,.55,my+.6,.06,{r:.25,side:k.wood})}
    k.sternRails();seats.push(...fore)}
  k.swimPlat(.95);for(const s of[-1,1])K.add(new THREE.CylinderGeometry(.11,.11,.3,10),ch,-hl-.02,.5,s*H.bs(-1)*.7,0,0,Math.PI/2); // egzoz
  k.done();
  return{H,yd,seats,crates:q=>{const x=heli?C.front+.9+(q>>1)*.85:xb-.7-((q/2)|0)*.86;return[x,heli?yd(x/hl):ySole(x/hl),(q%2?.45:-.45)+(heli?0:0)]},railY:u=>H.ys(u)+.12,railZ:u=>H.bs(u)+.02,
    top,foreU:Math.min(.86,(C.front+fpl+.9)/hl),C:{cx:T.cx,top:T.top,front:T.front,y0:C.y0}}}
/* yelkenli: yuvarlak karinalı ince gövde, alçak kamara, direk, bumba, ana yelken ve flok, kıçta dümen simidi */
function sail3(d,B,id,L,W,hull,g,anim){
  const P={dk:1.28,rise:.6,srise:.14,draft:.8,b0:-.18,pw:1.9,s0:.45,tuck:.34,fore:.45,sp:2.2,round:true,re:.72,rq:1.3,bul:.1,sole:.52,cabH:.8};
  const k=BKit(d,B,id,L,W,P,hull,g,anim),{H,K,hl,h1,ch,yd,ySole,wd,wsl,lip}=k,teak=teakM(d.dk||'#c99a63'),white=std('#f7f7f2',.4),lin=std('#f7f7f2',.5,0,{side:THREE.DoubleSide}),alu=std('#dfe4e7',.3,.85);
  const uC=-.3,xb=uC*hl;k.shell({rough:.2});
  k.deck(uC,1,yd,wd,teak);k.liner(uC,1,yd,wd,lin);k.deck(-1,uC,ySole,wsl,teak);k.liner(-1,uC,ySole,wsl,lin);k.wall(xb,ySole(uC),wsl(uC),yd(uC),wd(uC),lin);k.wall(-hl+.14,ySole(-1),wsl(-1),H.ys(-1)+.04,lip(-1),lin,true);
  k.gunwale(k.wood,{wi:.14});k.belt();k.transom([(B.n||'').toLocaleUpperCase('tr')]);k.stem(ch,.03);k.ports([-.05,.1,.25],{r:.11,y:u=>H.ys(u)-.52});
  const cw=(d.cab?d.cab[2]:8)/d.W*W*.4,C=house3(K,{xf:hl*.34,xb:xb+.05,hw:cw,y0:yd(0),h:.82,col:'#f7f7f2',top:'#f7f7f2',rake:.55,rf:.5,ws:.3,mull:0,wip:false,visor:.08,pil:[.33,.66],skirt:.1,tumble:.12});
  for(const s of[-1,1])K.add(tubeGeo([[C.xfH-.3,C.top-.02,s*(C.hwH-.1)],[C.cx,C.top+.08,s*(C.hwH-.1)],[C.xbH+.3,C.top-.02,s*(C.hwH-.1)]],.022,12,5),ch);
  // direk, bumba, yelkenler
  const mx=hl*.2,my=C.top-.05,mh=11,mt=my+mh,by=my+1.25,bl=hl*.98,sailM=mat2('sail',()=>new THREE.MeshStandardMaterial({color:'#fbf8ee',roughness:.9,side:THREE.DoubleSide}));
  K.add(new THREE.CylinderGeometry(.07,.1,mh,8),alu,mx,my+mh/2,0);K.add(rodGeo([mx,by,0],[mx-bl,by+.12,0],.075,.06),alu);
  for(const hh of[.42,.72])K.add(rodGeo([mx,my+mh*hh,-1.15+hh*.6],[mx,my+mh*hh,1.15-hh*.6],.03),alu); // gurcatalar
  const main=new THREE.Mesh(faceGeo([[0,mh-.5,0],[0,1.42,0],[-bl+.2,1.5,0]]),sailM);main.position.set(mx-.1,my,0);hull.add(main);
  const jib=new THREE.Mesh(faceGeo([[mx+.1-hl*.96,mt-1.6-H.ys(1)-.2,0],[0,0,0],[mx-.6-hl*.96,by-.5-H.ys(1)-.2,0]]),sailM);jib.position.set(hl*.96,H.ys(1)+.2,0);hull.add(jib);
  anim.push(t=>{const a=Math.sin(t*1.3)*.035+.05;main.rotation.y=a;jib.rotation.y=a*1.4});
  const stay=(a,b)=>k.line(a,b,.012,std('#aeb6ba',.4,.8));stay([mx,mt-.1,0],[hl*.98,H.ys(1)+.1,0]);stay([mx,mt-.1,0],[-hl+.1,H.ys(-1)+.1,0]);
  for(const s of[-1,1]){stay([mx,mt-.6,0],[mx-.1,H.ys(.2)+.05,s*(H.bs(.2)-.06)]);stay([mx,my+mh*.42,s*.9],[mx-.1,H.ys(.2)+.05,s*(H.bs(.2)-.06)])}
  // kıç havuzluk: yan sıralar, dümen simidi
  const bx0=xb-.3,bl2=Math.min(2.6,bx0+hl-1.5),xm=bx0-bl2/2,um=xm/hl,ys0=ySole(um),seats=[];
  for(const sg of[-1,1]){k.bench(xm,bl2,sg*(wsl(um)-.3),sg,ys0,{cush:std(h1,.7),base:white,backZ:sg*(H.wAt(um,ys0+.66)-.16)});}
  for(let i=0;i<2;i++)for(const sg of[-1,1])seats.push([bx0-(i+.5)*bl2/2,ys0+.45,sg*(wsl(um)-.3)]);
  const wx=-hl+1.05;K.add(new THREE.CylinderGeometry(.09,.13,.85,8),white,wx,ySole(-1)+.42,0);K.add(new THREE.TorusGeometry(.42,.03,6,20),ch,wx-.1,ySole(-1)+.92,0,0,Math.PI/2,0);k.person(wx-.55,ySole(-1),0,{hat:false,col:'#1c2f4a'});
  {const us=[];for(let i=0;i<7;i++)us.push(lerp(.3,.93,i/6));k.bowRail(us,{h:.6,mid:.3})}k.sideRail(-1+.2/hl,.22,{h:.6,n:6});
  for(const sg of[-1,1]){k.cleat(hl*.8,yd(.8),sg*Math.max(.15,wd(.8)-.2));k.cleat(-hl+.13,H.ys(-1)+.05,sg*(H.bs(-1)-.35))}
  k.anchor();k.hatch(.62,yd,.55);k.navLights(hl*.9,H.ys(.9)+.5,.12,[mx,mt+.1,0]);g.userData.lamp=[hl*.95,H.ys(1)+.4,0];
  k.swimPlat(.5,{ladder:true,y:.36});
  k.done();
  return{H,yd,seats,crates:q=>{const x=bx0-.6-((q/2)|0)*.8;return[x,ySole(x/hl),q%2?.35:-.35]},railY:u=>H.ys(u)+.12,railZ:u=>H.bs(u)+.02,top:mt+.3,foreU:.62,C:{cx:C.cx,top:C.top,front:C.front,y0:C.y0}}}

const BOAT3={taxi:taxi3,speed:speed3,yacht:yacht3};
