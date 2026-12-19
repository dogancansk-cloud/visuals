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

/* ---------- kayıklar (kürekli açık tekne) ----------
   İki ucu sivri, yuvarlak karinalı ahşap gövde; iç kaplama, kaburgalar, oturaklar, kürekler ve kürekçi. */
function kayik3(d,B,id,L,W,hull,g,anim){
  const P=HK2.kayik,k=BKit(d,B,id,L,W,P,hull,g,anim),{H,K,hl,h1,ch,lip}=k,fish=id==='kayik';
  const wd1=std('#7a4a21',.6),wd2=std('#a8763f',.55),inM=std(d.dk||'#c99a63',.7,0,{side:THREE.DoubleSide}),floorM=teakM(d.dk||'#c99a63');
  const ySl=u=>Math.max(H.ys(u)-P.sole,H.yk(u)+.12),wsl=u=>Math.max(0,H.wAt(u,ySl(u))-.06),yFd=u=>H.ys(u)-.1,wFd=u=>Math.max(0,H.wAt(u,yFd(u))-.08);
  k.shell({rough:.45});
  K.add(H.strip(-.985,.985,u=>[[H.ys(u)+.04,lip(u)],[ySl(u),wsl(u)]]),inM);k.deck(-.985,.985,ySl,wsl,floorM); // iç kaplama ve farş
  for(let i=-6;i<=6;i++){const u=i*.118;K.add(H.strip(u-.007,u+.007,q=>[[H.ys(q)+.03,lip(q)-.015],[ySl(q)+.02,wsl(q)-.015],[ySl(q)+.02,0]]),wd1)} // kaburgalar
  k.gunwale(k.wood,{wi:.2});k.rub(wd1);k.belt();const bowTop=k.post(1,wd1,.065,.34);k.post(-1,wd1,.065,.24);
  k.deck(.76,.985,yFd,wFd,wd2);k.deck(-.985,-.8,yFd,wFd,wd2);k.wall(.76*hl,ySl(.76),wsl(.76),yFd(.76),wFd(.76),wd2);k.wall(-.8*hl,ySl(-.8),wsl(-.8),yFd(-.8),wFd(-.8),wd2,true); // baş ve kıç güvertecikleri
  // oturaklar
  const TH=[-.46,-.1,.3],ty=u=>ySl(u)+.4,tw=u=>H.wAt(u,ty(u))-.09,seats=[];
  for(const u of TH){K.add(new THREE.BoxGeometry(.44,.07,2*tw(u)),wd2,u*hl,ty(u),0);for(const sg of[-1,1])K.add(new THREE.BoxGeometry(.3,.16,.07),wd1,u*hl,ty(u)-.1,sg*(tw(u)-.02))}
  K.add(new THREE.BoxGeometry(.5,.07,2*tw(-.68)),wd2,-.68*hl,ty(-.68),0);if(!fish)k.pad(-.68*hl,ty(-.68)+.03,0,.5,2*tw(-.68)-.1,h1,{th:.1,r:.12});
  k.oars([-.27]);k.person(-.1*hl-.02,ty(-.1)-.02,0,{sit:true,hat:fish,hatC:'#3b4b5a',col:fish?'#31506b':'#f1ece0'});
  for(const sg of[-1,1])seats.push([-.46*hl,ty(-.46)+.08,sg*tw(-.46)*.5]);for(const sg of[-1,1])seats.push([.3*hl,ty(.3)+.08,sg*tw(.3)*.5]);for(const sg of[-1,1])seats.push([-.68*hl,ty(-.68)+.08,sg*tw(-.68)*.5]);
  // ufak tefek: fener, halat, kova; balıkçıda ağ ve kasa
  k.lantern(bowTop[0]-.06,bowTop[1]+.2,0,{lamp:true});k.coil(.6,0,u=>ySl(u)-.03);
  K.add(new THREE.CylinderGeometry(.17,.13,.28,10),std(fish?'#2f6fa8':'#c8372d',.5),.48*hl,ySl(.48)+.14,.45);
  if(fish){k.netPile(.63*hl,yFd(.8)-.25,0,.55);K.add(new THREE.BoxGeometry(.7,.3,.5),std('#3b82c4',.6),.1*hl,ySl(.1)+.15,-.45);K.add(new THREE.BoxGeometry(.6,.03,.4),std('#dfe7ec',.5),.1*hl,ySl(.1)+.31,-.45);
    K.add(rodGeo([-.3*hl,ty(-.46)+.02,-.3],[.18*hl,ty(.3)+.5,-tw(.3)-.3],.02,.012),std('#3a2a18',.6))} // olta
  else{K.add(new THREE.BoxGeometry(.5,.34,.36),std('#b7854c',.7),.12*hl,ySl(.12)+.17,.4);K.add(new THREE.TorusGeometry(.2,.02,5,12,Math.PI),std('#8a5a2b',.6),.12*hl,ySl(.12)+.34,.4)} // piknik sepeti
  k.cleat(.84*hl,yFd(.84),0,wd1);
  k.done();
  return{H,yd:ySl,seats,crates:q=>{const x=(-.3+((q/2)|0)*.2)*hl+.2;return[x,ySl(x/hl),q%2?.3:-.3]},railY:u=>H.ys(u)+.12,railZ:u=>H.bs(u)+.03,top:2,foreU:.84,C:null}}

/* ---------- ahşap tekneler ----------
   Yuvarlak karinalı, kaplama tahtalı gövde, baş ve kıç bodoslama. Tekneye göre:
   pera (tenteli yolcu kayığı), fish (balıkçı: kıçta dümenevi, direk, ağ), gulet (iki direk, cıvadra, alçak kamara),
   sultan (saltanat kayığı: kalkık uçlar, altın süs, köşk, kürekler), simit (simit tezgâhı). */
const WOOD_STYLE={pera:'pera',balikci:'fish',gulet:'gulet',saltanat:'sultan',simitci:'simit'};
function wood3(d,B,id,L,W,hull,g,anim){
  const sty=WOOD_STYLE[id]||'pera',sultan=sty==='sultan',open=sty==='pera'||sultan||sty==='simit';
  const P=Object.assign({},HK2.wood,sultan?{dk:1.12,rise:1.75,srise:1.45,spw:2.3,b0:-.22,shp:2.5,bul:.18,sole:.5}:sty==='gulet'?{rise:1.3,bul:.4}:sty==='fish'?{bul:.42,rise:1.3}:{});
  const k=BKit(d,B,id,L,W,P,hull,g,anim),{H,K,hl,has,h0,h1,ch,yd,ySole,wd,wsl,lip,lum}=k;
  const wd1=std('#7a4a21',.55),wd2=std('#a8763f',.5),gold=std('#d4a017',.25,1),brass=std('#c9a227',.3,.9),teak=teakM(d.dk||'#c99a63'),lin=std(lum(h0)>.6?'#efe9dc':'#b9895a',.6,0,{side:THREE.DoubleSide});
  const capM=sultan?gold:k.wood,seats=[];let C=null,top=yd(0)+2,foreU=.74,crate;
  k.shell({rough:.4});k.gunwale(capM,{wi:.2});k.rub(sultan?gold:wd1);k.belt();
  const bowTop=k.post(1,sultan?gold:wd1,.075,sultan?1.1:.5),sternTop=k.post(-1,sultan?gold:wd1,.075,sultan?.9:.32);
  if(open){const uA=sultan?-.5:-.6,uF=sultan?.6:sty==='simit'?.46:.52,xA=uA*hl,xF=uF*hl;
    k.deck(uF,.985,yd,wd,teak);k.liner(uF,.985,yd,wd,lin);k.deck(-.985,uA,yd,wd,teak);k.liner(-.985,uA,yd,wd,lin);
    k.deck(uA,uF,ySole,wsl,sultan?std('#8e1b1b',.8):teak);k.liner(uA,uF,ySole,wsl,lin);k.wall(xF,ySole(uF),wsl(uF),yd(uF),wd(uF),lin);k.wall(xA,ySole(uA),wsl(uA),yd(uA),wd(uA),lin,true);
    if(sty==='pera'){ // yan sıralar, çizgili tente, kıçta yeke ve dümenci
      const bl=(xF-xA)-.5,xm=(xF+xA)/2,um=xm/hl,ys0=ySole(um),zc=wsl(um)-.32;
      for(const sg of[-1,1])k.bench(xm,bl,sg*zc,sg,ys0,{cush:std('#b3261e',.7),base:wd2,backZ:sg*(H.wAt(um,ys0+.66)-.2)});
      const n=Math.floor(bl/1.05);for(let i=0;i<n;i++)for(const sg of[-1,1])seats.push([xA+.3+(i+.5)*bl/n,ys0+.45,sg*zc]);
      const ay=yd(0)+2.2,ax0=xA+.15,ax1=xF-.15,aw=wd(um)-.12;k.awning(ax0,ax1,aw,ay,{posts:4,postM:brass,base:u=>H.ys(u)+.05});
      for(const x of[ax0+.4,ax1-.4])for(const sg of[-1,1])k.lantern(x,ay-.42,sg*(aw-.35));
      k.tiller(-hl*.93,yd(-.9)+.75,1.5);k.person(-hl*.72,yd(-.72),.25,{fez:true,col:'#2c3e57'});
      K.add(rbox(.9,.42,.7,.1),wd2,xm-.2,ys0,0);K.add(new THREE.CylinderGeometry(.06,.06,.9,8),std('#2a2f33',.5,.5),xm-.5,ys0+.85,0); // makine kaportası ve baca
      k.fenders([-.5,0,.4],{col:'#c9b48a',band:'#7a4a21'});C={cx:xm,top:ay+.22,front:ax1,y0:yd(0)};top=ay+.6;crate=q=>{const x=xm+.9+((q/2)|0)*.8;return[x,ySole(x/hl),q%2?.3:-.3]}}
    else if(sultan){ // kürek oturakları, kıçta köşk, altın alemler
      const TH=[-.2,.08,.36];for(const u of TH){const y=ySole(u)+.42,w=H.wAt(u,y)-.1;K.add(new THREE.BoxGeometry(.42,.07,2*w),wd2,u*hl,y,0);for(const sg of[-1,1])seats.push([u*hl,y+.08,sg*w*.5])}
      k.oars(TH.map(u=>u-.09),{len:4.6,blade:'#d4a017',pin:gold});
      const kx1=xA+.1,kx0=-hl*.9,ky=yd(-.7),khw=wd(-.7)-.18,ry=ky+2.05,red=std('#a3161b',.6);
      K.add(new THREE.BoxGeometry(kx1-kx0,.05,2*khw+.1),std('#6b1220',.85),(kx0+kx1)/2,ky+.03,0);                                   // halı
      for(const x of[kx0+.12,kx1-.12])for(const sg of[-1,1]){K.add(rodGeo([x,ky,sg*khw],[x,ry,sg*khw],.06,.05),gold);K.add(new THREE.SphereGeometry(.09,8,6),gold,x,ry+.3,sg*khw)}
      slabGeo(K,red,kx1+.25,kx0-.25,khw+.25,ry,.1,{r:.3,side:gold});{const gq=new THREE.SphereGeometry(1,16,8,0,TAU,0,Math.PI/2);K.add(gq,red,(kx0+kx1)/2,ry+.1,0,0,0,0,(kx1-kx0)/2+.05,.62,khw+.05)}
      K.add(new THREE.CylinderGeometry(.03,.05,.5,8),gold,(kx0+kx1)/2,ry+.95,0);K.add(new THREE.SphereGeometry(.12,10,8),gold,(kx0+kx1)/2,ry+.82,0);K.add(new THREE.TorusGeometry(.16,.035,6,14,Math.PI*1.4),gold,(kx0+kx1)/2,ry+1.3,0,0,0,-.4);
      k.benchX(kx0+.55,khw-.15,ky,{cush:std('#5b2a86',.7),base:gold,d:.7});for(const sg of[-1,1])seats.unshift([kx0+.6,ky+.45,sg*(khw-.15)*.5]);
      for(const sg of[-1,1])K.add(H.strip(kx0/hl,kx1/hl,u=>[[ky+.02,(khw+.02)],[ky+.5,(khw+.02)]]),std('#a3161b',.7,0,{side:THREE.DoubleSide}));
      for(const q of[bowTop,sternTop]){K.add(new THREE.SphereGeometry(.16,10,8),gold,q[0],q[1]+.12,0);K.add(new THREE.TorusGeometry(.2,.04,6,14,Math.PI*1.4),gold,q[0],q[1]+.5,0,0,0,-.4);K.add(new THREE.CylinderGeometry(.03,.03,.3,6),gold,q[0],q[1]+.3,0)}
      k.lantern(hl*.8,yd(.8)+.5,0,{lamp:true});K.add(rodGeo([hl*.8,yd(.8),0],[hl*.8,yd(.8)+.4,0],.03),gold);
      K.add(H.strip(-.9,.9,u=>[[H.ys(u)-.5,H.wAt(u,H.ys(u)-.5)+.014],[H.ys(u)-.42,H.wAt(u,H.ys(u)-.42)+.014]]),gold);                // borda altın şeridi
      C={cx:(kx0+kx1)/2,top:ry+.7,front:kx1+.25,y0:ky};top=ry+1.6;foreU=.76;crate=q=>{const x=xF-.6-((q/2)|0)*.8;return[x,ySole(x/hl),q%2?.3:-.3]}}
    else{ // simitçi: camekânlı tezgâh, sopaya dizili simitler, çizgili tente, semaver
      const xm=(xF+xA)/2+.3,ys0=ySole(xm/hl),cw2=Math.min(1.05,wsl(xm/hl)-.45),simM=std('#b5651d',.65);
      K.add(rbox(1.9,.85,cw2*2,.12),wd2,xm,ys0,0);K.add(rbox(1.96,.06,cw2*2+.08,.12),std('#f1ece0',.5),xm,ys0+.85,0);
      K.add(wallGeo(ringOf(xm+.85,xm-.85,cw2-.08,.08,.08),ys0+.91,ringOf(xm+.85,xm-.85,cw2-.08,.08,.08),ys0+1.5),CABGL());slabGeo(K,wd2,xm+.9,xm-.9,cw2-.03,ys0+1.5,.06,{r:.1});
      for(const x of[-.5,0,.5])for(const z of[-.35,.35])for(let i=0;i<3;i++)K.add(new THREE.TorusGeometry(.17,.065,6,12),simM,xm+x,ys0+.99+i*.13,z*cw2*1.5,Math.PI/2);
      for(const sg of[-1,1]){const px=xm+sg*1.25;K.add(new THREE.CylinderGeometry(.03,.03,1.9,6),wd1,px,ys0+.95,0);for(let i=0;i<7;i++)K.add(new THREE.TorusGeometry(.19,.07,6,12),simM,px,ys0+.5+i*.15,0,Math.PI/2)}
      const ay=ys0+2.55,aw=cw2+.55;k.awning(xm-1.6,xm+1.6,aw,ay,{c2:'#f59e0b',posts:2,postM:brass,base:u=>ySole(u),crown:.16});
      for(const sg of[-1,1])K.add(new THREE.PlaneGeometry(1.5,.38),wordM('SİMİT','#ffffff',54),xm,ay-.1,sg*(aw+.012),0,sg>0?0:Math.PI,0);
      K.add(new THREE.CylinderGeometry(.16,.19,.5,12),brass,xm+.62,ys0+1.19,-cw2*.45);K.add(new THREE.ConeGeometry(.13,.2,10),brass,xm+.62,ys0+1.54,-cw2*.45);K.add(new THREE.CylinderGeometry(.03,.03,.3,6),std('#2a2f33',.5),xm+.62,ys0+1.75,-cw2*.45); // semaver
      k.person(xm-.1,ys0,-cw2-.36,{hat:false,col:'#f7f7f2'});k.tiller(-hl*.93,yd(-.9)+.7,1.3);
      const bl=Math.min(2,xm-1.1-xA-.3),bx=xA+.25+bl/2,zc=wsl(bx/hl)-.32;for(const sg of[-1,1]){k.bench(bx,bl,sg*zc,sg,ySole(bx/hl),{cush:std(h1,.7),base:wd2,backZ:sg*(H.wAt(bx/hl,ySole(bx/hl)+.66)-.2)});for(let i=0;i<2;i++)seats.push([bx+(i-.5)*bl*.5,ySole(bx/hl)+.45,sg*zc])}
      k.fenders([-.45,.3],{col:'#c9b48a',band:'#7a4a21'});k.lantern(bowTop[0]-.08,bowTop[1]+.2,0,{lamp:true});
      C={cx:xm,top:ay+.16,front:xm+1.6,y0:ys0};top=ay+.5;crate=q=>{const x=xF-.5-((q/2)|0)*.75;return[x,ySole(x/hl),q%2?.3:-.3]}}
    k.coil(.7,.3);k.cleat(hl*.8,yd(.8),0,wd1)}
  else{ // güverteli: balıkçı ve gulet
    k.deck(-.985,.985,yd,wd,teak);k.liner(-.985,.985,yd,wd,lin);
    if(sty==='fish'){const cl=d.cab?d.cab[1]:9,cw=d.cab?d.cab[2]:9,col=(d.cab&&d.cab[3])||'#2f6fa8',xb=-hl*.66,xf=xb+clamp(cl*BSC*.78,2.3,3.2),hwC=Math.min(cw/d.W*W*.4,wd(xb/hl)-.3);
      const Hs=house3(K,{xf,xb,hw:hwC,y0:yd(xf/hl),h:P.cabH+.1,col,top:'#f7f7f2',pil:[.5],mull:1,visor:.32,rf:.4,rake:.3});k.roofGear(Hs,{rails:false});
      const mx=xf+1.1,my=yd(mx/hl),mt=k.mast(mx,my,5.4,{r:.11});k.spar([mx,my+1.3,0],[mx+3.4,my+3.3,0],.07);k.line([mx,mt-.2,0],[mx+3.4,my+3.3,0]);k.line([mx+3.4,my+3.3,0],[mx+3.4,my+1.9,0],.02);K.add(new THREE.TorusGeometry(.12,.035,5,10,Math.PI*1.5),ch,mx+3.4,my+1.8,0); // bumba ve kanca
      for(const sg of[-1,1])k.line([mx,mt-.3,0],[mx-.5,H.ys(mx/hl)+.05,sg*(H.bs(mx/hl)-.06)]);k.line([mx,mt-.1,0],[hl*.97,H.ys(1)+.4,0]);k.navLights(mx,mt-.9,.3,[mx,mt+.12,0]);
      K.add(rodGeo([mx,mt-.9,-.3],[mx,mt-.9,.3],.03),wd1);for(const s of[-.22,.22])K.add(new THREE.SphereGeometry(.1,8,6),basicM('#fff6cf'),mx+.1,my+2.4,s);
      k.netPile(hl*.52,yd(.52),0,.95);K.add(new THREE.CylinderGeometry(.34,.34,.9,12),std('#56616a',.5,.5),hl*.74,yd(.74)+.4,0,Math.PI/2);for(const s of[-1,1])K.add(new THREE.CylinderGeometry(.44,.44,.06,12),std('#3b444b',.5,.5),hl*.74,yd(.74)+.4,s*.48,Math.PI/2); // ağ ırgatı
      for(const[x,z,n] of[[mx+1.5,-.9,2],[mx+1.5,.9,3],[mx+.6,1.0,1]])for(let i=0;i<n;i++){K.add(new THREE.BoxGeometry(.78,.26,.52),std(i%2?'#dfe7ec':'#3b82c4',.6),x,yd(x/hl)+.13+i*.27,z)}                                              // balık kasaları
      k.tires([-.55,-.15,.25,.55]);k.anchor();
      const bx=xf+.42;k.benchX(bx,hwC-.1,yd(bx/hl),{cush:std(h1,.7),base:wd2,fwd:true});for(const s of[-1,1,0])seats.push([bx+.05,yd(bx/hl)+.45,s*(hwC-.1)*.6]);
      seats.push([hl*.2,yd(.2)+.1,-wd(.2)+.5],[hl*.2,yd(.2)+.1,wd(.2)-.5]);
      K.add(new THREE.CylinderGeometry(.05,.05,1.2,6),wd1,-hl*.9,yd(-.9)+.6,0);k.lantern(-hl*.9,yd(-.9)+1.32,0);
      C={cx:Hs.cx,top:Hs.top,front:Hs.front,y0:Hs.y0};top=mt+.4;foreU=.84;crate=q=>{const x=hl*.02+((q/2)|0)*.85;return[x,yd(x/hl),q%2?.32:-.32]}}
    else{ // gulet
      const cl=d.cab?d.cab[1]:12,col=(d.cab&&d.cab[3])||'#8b5a2b',xf=hl*.16,xb=xf-clamp(cl*BSC*.8,3.4,4.6),hwC=Math.min(W*.27,wd(xb/hl)-.55);
      const Hs=house3(K,{xf,xb,hw:hwC,y0:yd(0),h:1.2,col,top:'#f3ecd8',pil:[.33,.66],mull:1,wip:false,visor:.12,ws:.38,rake:.3,rf:.4,skirt:.1,tumble:.1});
      for(const s of[-1,1])K.add(tubeGeo([[Hs.xfH-.2,Hs.top-.03,s*(Hs.hwH-.1)],[Hs.cx,Hs.top+.07,s*(Hs.hwH-.1)],[Hs.xbH+.2,Hs.top-.03,s*(Hs.hwH-.1)]],.025,12,5),brass);
      const sailM=mat2('sail',()=>new THREE.MeshStandardMaterial({color:'#fbf8ee',roughness:.9,side:THREE.DoubleSide})),tops=[];
      for(const[x,hh,bl] of[[hl*.36,10.2,hl*.5],[-hl*.42,8,hl*.4]]){const my=yd(x/hl),mt=k.mast(x,my,hh,{r:.13,ballM:brass});tops.push([x,mt]);
        k.spar([x-.05,my+1.7,0],[x-bl,my+1.85,0],.08);K.add(rodGeo([x-.25,my+1.95,0],[x-bl+.2,my+2.06,0],.19,.16),sailM);for(let i=1;i<5;i++){const q=i/5;K.add(new THREE.TorusGeometry(.2,.02,4,10),wd1,x-.25-q*(bl-.45),my+1.95+q*.11,0,0,Math.PI/2,0)} // bumba ve sarılı yelken
        K.add(rodGeo([x,my+hh*.72,-.85],[x,my+hh*.72,.85],.04),wd1);
        for(const sg of[-1,1])for(const dx of[-.45,.25])k.line([x,my+hh*.72,sg*.8*0+0],[x+dx,H.ys(x/hl)+.05,sg*(H.bs(x/hl)-.06)],.016)}
      const bs0=[hl*.86,H.ys(.86)+.25,0],bs1=[hl+2.5,H.ys(1)+.95,0];k.spar(bs0,bs1,.09);K.add(new THREE.SphereGeometry(.08,8,6),brass,bs1[0],bs1[1],0);             // cıvadra
      k.line([tops[0][0],tops[0][1]-.2,0],bs1,.016);k.line([tops[0][0],tops[0][1]-2.5,0],[hl*.98,H.ys(1)+.5,0],.016);k.line(bs1,[hl*.9,.25,0],.02);k.line([tops[0][0],tops[0][1]-.1,0],[tops[1][0],tops[1][1]-.1,0],.014);k.line([tops[1][0],tops[1][1]-.2,0],[-hl*.97,H.ys(-1)+.3,0],.016);
      {const a=[tops[0][0],tops[0][1]-2.6,0],b=[hl*.98,H.ys(1)+.55,0];K.add(rodGeo([lerp(a[0],b[0],.15),lerp(a[1],b[1],.15),0],[lerp(a[0],b[0],.95),lerp(a[1],b[1],.95),0],.1,.08),sailM)} // sarılı flok
      // kıç güverte: geniş minder, dümen simidi, ahşap korkuluk
      const px=-hl*.78,pl=hl*.22,pw2=Math.min(wd(-.78)*1.6,3);k.pad(px,yd(-.78)+.01,0,pl,pw2,h1==='#c99a63'?'#f3ecd8':h1,{pillow:true,th:.16});for(const s of[-1,1])seats.push([px+.2,yd(-.78)+.22,s*pw2*.25]);for(const s of[-1,1])seats.push([px-.7,yd(-.78)+.22,s*pw2*.2]);
      const wx=xb-.75;K.add(new THREE.CylinderGeometry(.1,.14,.85,8),wd2,wx,yd(wx/hl)+.42,0);K.add(new THREE.TorusGeometry(.4,.035,6,20),wd1,wx-.12,yd(wx/hl)+.95,0,0,Math.PI/2,0);for(let i=0;i<4;i++)K.add(new THREE.CylinderGeometry(.018,.018,.95,5),wd1,wx-.12,yd(wx/hl)+.95,0,i*Math.PI/4,0,0);
      k.person(wx-.6,yd(wx/hl),0,{col:'#f7f7f2',hatC:'#f7f7f2'});
      k.sideRail(-.94,-.3,{h:.55,mat:wd2,n:6,mid:true,open:false});k.sideRail(.45,.93,{h:.5,mat:wd2,n:5,mid:true});
      k.ports([-.25,-.08,.09,.26],{r:.13,rim:brass,y:u=>H.ys(u)-.85});k.anchor();k.hatch(.62);k.fenders([-.5,0,.42],{col:'#c9b48a',band:'#7a4a21'});
      const fbx=xf+.9;K.add(rbox(.6,.34,2,.1),wd2,fbx,yd(fbx/hl),0);k.pad(fbx,yd(fbx/hl)+.34,0,.56,1.9,'#f3ecd8',{th:.1,r:.1});seats.push([fbx,yd(fbx/hl)+.5,-.5],[fbx,yd(fbx/hl)+.5,.5]);
      k.lantern(-hl*.95,H.ys(-1)+.75,0);K.add(rodGeo([-hl*.95,H.ys(-1),0],[-hl*.95,H.ys(-1)+.65,0],.03),brass);g.userData.lamp=[hl*.9,H.ys(.9)+.5,0];
      C={cx:Hs.cx,top:Hs.top,front:Hs.front,y0:Hs.y0};top=tops[0][1]+.4;foreU=.7;crate=q=>{const x=Hs.front+1.9+((q/2)|0)*.85;return[x,yd(x/hl),q%2?.9:-.9]}}}
  k.done();
  return{H,yd,seats,crates:crate,railY:u=>H.ys(u)+.12,railZ:u=>H.bs(u)+.03,top,foreU,C}}

/* ---------- katamaranlar ----------
   İki ince gövde (her biri kendi takımıyla, yan gruplarda) + aralarında köprü güverte. katamaran: geniş salon, direk, pruvada ağ;
   offshore: alçak yarış kabini, kıçta kanat ve motorlar. */
function cat3(d,B,id,L,W,hull,g,anim){
  const race=id==='offshore',P=Object.assign({},HK2.cat,race?{dk:1.2,rise:.4,b0:-.45,pw:1.5,cbow:.95}:{}),Wh=W*(race?.27:.3),zc=W/2-Wh/2;
  const k=BKit(d,B,id,L,W,P,hull,g,anim),{K,hl,h0,h1,ch,lum}=k,acc=(d.cab&&d.cab[3])||h1,white=std('#f7f7f2',.4);
  let Hs=null;
  for(const sg of[-1,1]){const gg=new THREE.Group();gg.position.z=sg*zc;hull.add(gg);const q=BKit(d,B,id,L,Wh,P,gg,g,anim);Hs=q.H;
    q.shell({rough:.2});q.deck(-1,1,q.yd,q.wd,std(race?h0:'#f3f1ea',.4));q.liner(-1,1,q.yd,q.wd,std(race?h0:'#f3f1ea',.4));q.gunwale(std(race?h0:'#f7f7f2',.3),{wi:.16});q.rub(race?ch:RUBBER());q.belt();q.transom(null);q.spray();q.stem();
    q.cleat(hl*.8,q.yd(.8),0);q.K.add(new THREE.BoxGeometry(.7,.06,Wh*.7),teakM('#c99a63'),-hl-.3,.42,0);q.K.add(new THREE.BoxGeometry(.1,.3,Wh*.7),std(h0,.3),-hl-.02,.3,0); // kıç basamağı
    if(!race)q.bowRail([.62,.74,.86,.94],{h:.55,mid:false});q.done()}
  const yd0=Hs.ys(0)-P.bul,x1=hl*(race?.3:.42),x0=-hl*.94,bw2=zc+Wh*.18,deckM=race?std(h0,.3):teakM('#d9c9a6'),seats=[];
  slabGeo(K,deckM,x1,x0,bw2,yd0-.42,.44,{r:.5,side:std(race?h0:'#f7f7f2',.35)});                                                                      // köprü güverte
  K.add(rodGeo([hl*.8,Hs.ys(.8)-.1,-zc],[hl*.8,Hs.ys(.8)-.1,zc],.09),race?std(h1,.3):ch);                                                                // ön kiriş
  let C,top,crate;
  if(race){ // yarış: alçak kabin, kanat, motorlar
    const Hc=house3(K,{xf:hl*.2,xb:-hl*.2,hw:W*.2,y0:yd0,h:1.1,col:acc,top:h0,rake:1.25,rakeB:.4,tumble:.2,ws:.3,mull:0,wip:false,visor:.1,pil:[.5],rf:.8,skirt:.02,door:false});
    K.add(H3strip(hl*.2,x1+.9,W*.2,yd0+.02),std(acc,.3));
    for(const sg of[-1,1]){K.add(rbox(1.5,.34,.5,.2),std('#14181c',.4),-hl*.34,yd0+.02,sg*W*.24);K.add(new THREE.BoxGeometry(.9,.05,.34),std(h1,.3),hl*.52,Hs.ys(.52)-P.bul+.02,sg*zc)}  // hava girişleri, güverte şeridi
    const bx=-hl*.38;k.benchX(bx,W*.17,yd0,{cush:std(h0,.6),base:std('#20272e',.5)});for(const s of[-1,1,0])seats.push([bx+.05,yd0+.45,s*W*.1]);k.person(hl*.02,yd0-.1,.45,{sit:true,hat:false,col:'#e9edf0'});
    const wy=yd0+1.5,wx=-hl*.82;slabGeo(K,std(h0,.3),wx+.5,wx-.35,W*.47,wy,.08,{r:.15});for(const sg of[-1,1]){K.add(rodGeo([wx+.25,yd0,sg*zc],[wx+.05,wy,sg*zc],.07),std('#20272e',.4));K.add(new THREE.BoxGeometry(.9,.42,.06),std(h1,.3),wx+.05,wy+.14,sg*W*.47)}
    const nm=(B.b&&B.b.motor>=26)?3:2;for(let i=0;i<nm;i++)outboard(K,x0-.45,yd0+.05,(i-(nm-1)/2)*1.02,acc,1.15);K.add(new THREE.BoxGeometry(.2,.5,nm*1.1),std('#20272e',.5),x0-.05,yd0-.3,0);
    k.navLights(hl*.1,Hc.top+.03,Hc.hwH-.1);g.userData.lamp=[hl*.8,Hs.ys(.8)+.05,0];
    C={cx:Hc.cx,top:Hc.top,front:Hc.front,y0:yd0};top=wy+.6;crate=q=>[-hl*.56-(q>>1)*.8,yd0,(q%2?1:-1)*(W*.1)]}
  else{ // gezi katamaranı: salon, kıç havuzluk, direk, pruvada ağ
    const xf=hl*.36,xb=-hl*.3,hwC=Math.min(W*.36,bw2-.5),Hc=house3(K,{xf,xb,hw:hwC,y0:yd0,h:P.cabH,col:'#f7f7f2',top:'#f7f7f2',ovh:hl*.42,pil:[.3,.62],mull:3,rake:.85,rf:1.1,visor:.3,tumble:.06});
    for(const sg of[-1,1]){K.add(rodGeo([Hc.back+.25,yd0,sg*(hwC-.05)],[Hc.back+.25,Hc.yH,sg*(Hc.hwH+.05)],.06),white)}
    for(let i=0;i<3;i++)K.add(new THREE.BoxGeometry(1.1,.03,1.5),std('#1d2c44',.25,.5),Hc.cx+.3-i*1.25,Hc.top+.03,0);                                              // güneş panelleri
    const bx=x0+.55;k.benchX(bx,bw2-.5,yd0,{cush:std(h1,.7),base:white});for(const s of[-1,1,0])seats.push([bx+.05,yd0+.45,s*(bw2-.5)*.6]);
    const mx=(xb+bx)/2;K.add(new THREE.CylinderGeometry(.08,.14,.6,8),ch,mx,yd0+.3,0);slabGeo(K,teakM('#c99a63'),mx+.5,mx-.5,.7,yd0+.6,.06,{r:.25,side:k.wood});
    k.wheel(xb-.45,yd0+1,hwC-.5,xb-.2,yd0+.9,.19);K.add(rbox(.4,.85,.7,.1),white,xb-.2,yd0,hwC-.5);k.person(xb-.9,yd0,hwC-.5,{col:'#f7f7f2',hatC:'#f7f7f2'});
    // pruva ağı (trampolin)
    const net=mat2('tramp',()=>{const t=canvasTex(64,64,x=>{x.clearRect(0,0,64,64);x.strokeStyle='rgba(20,30,40,.85)';x.lineWidth=2;for(let i=0;i<=64;i+=8){x.beginPath();x.moveTo(i,0);x.lineTo(i,64);x.moveTo(0,i);x.lineTo(64,i);x.stroke()}});t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(5,6);return new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.9,side:THREE.DoubleSide,depthWrite:false})});
    K.add(new THREE.PlaneGeometry(hl*.8-x1-.1,2*(zc-Wh*.4)),net,(hl*.8+x1)/2,yd0-.1,0,-Math.PI/2);
    // direk, bumba ve sarılı yelkenler
    const sailM=mat2('sail',()=>new THREE.MeshStandardMaterial({color:'#fbf8ee',roughness:.9,side:THREE.DoubleSide})),alu=std('#dfe4e7',.3,.85),mxx=Hc.xfH-.4,my=Hc.top,mh=10.5,bl=hl*.62;
    K.add(new THREE.CylinderGeometry(.08,.12,mh,8),alu,mxx,my+mh/2,0);K.add(rodGeo([mxx,my+1.1,0],[mxx-bl,my+1.2,0],.08,.065),alu);K.add(rodGeo([mxx-.2,my+1.33,0],[mxx-bl+.2,my+1.42,0],.17,.14),sailM);
    const stay=(a,b)=>k.line(a,b,.013,std('#aeb6ba',.4,.8)),fx=hl*.8,fy=Hs.ys(.8)-.02;stay([mxx,my+mh-.2,0],[fx,fy,0]);K.add(rodGeo([lerp(mxx,fx,.12),lerp(my+mh-.2,fy,.12),0],[lerp(mxx,fx,.96),lerp(my+mh-.2,fy,.96),0],.09,.07),sailM);
    for(const sg of[-1,1]){stay([mxx,my+mh-.5,0],[mxx-1.2,Hs.ys(0)+.05,sg*(zc+Hs.bs(0)-.08)]);K.add(rodGeo([mxx,my+mh*.5,-.9],[mxx,my+mh*.5,.9],.03),alu)}
    k.navLights(Hc.cx,Hc.top+.05,Hc.hwH,[mxx,my+mh+.1,0]);g.userData.lamp=[hl*.8,fy+.15,0];
    for(const sg of[-1,1]){const P3=(u,q)=>[u*hl,Hs.ys(u)+.06+q,sg*(zc+Hs.bs(u)-.1)],top2=[P3(-.95,0)];for(let i=0;i<=6;i++){const u=lerp(-.93,.5,i/6);top2.push(P3(u,.6));K.add(rodGeo(P3(u,0),P3(u,.6),.028),ch)}top2.push(P3(.52,0));K.add(tubeGeo(top2,.035,48,6),ch)} // dış korkuluk
    seats.push([hl*.58,yd0+.02,-.8],[hl*.58,yd0+.02,.8]);
    C={cx:Hc.cx,top:Hc.top,front:Hc.front,y0:yd0};top=my+mh+.3;crate=q=>[xb-1.3-(q>>1)*.8,yd0,(q%2?1:-1)*.5-1.2]}
  k.done();
  const H=Object.assign({},Hs,{yTop:Hs.ys,wAt:(u,y)=>zc+Hs.wAt(u,y),bs:u=>zc+Hs.bs(u)});
  return{H,yd:()=>yd0,seats,crates:crate,railY:u=>Hs.ys(u)+.12,railZ:u=>zc+Hs.bs(u)+.02,top,foreU:race?.38:.5,C,nose:[hl*.8+.3,Hs.ys(.8)+.1,0]}}
// düz şerit (güverte üstü boyalı bant): x0..x1 arası, yarı eni hw
const H3strip=(x0,x1,hw,y)=>geoOf([x0,y,hw,x1,y,hw*.5,x1,y,-hw*.5,x0,y,-hw],[0,1,2,0,2,3]);

/* ---------- su otobüsü ----------
   Boydan boya camlı yolcu salonu, üstte açık güverte (sıralar, korkuluk), önde kaptan köşkü, baca. */
function ferry3(d,B,id,L,W,hull,g,anim){
  const P=HK2.ferry,k=BKit(d,B,id,L,W,P,hull,g,anim),{H,K,hl,h0,h1,ch,yd,wd,lip}=k,white=std('#f7f7f2',.4),lin=std('#f7f7f2',.5,0,{side:THREE.DoubleSide}),blue=std(h1,.35),seats=[];
  k.shell({rough:.22});k.deck(-1,1,yd,wd,std('#b9c4cc',.7));k.liner(-1,1,yd,wd,lin);k.gunwale(white,{wi:.2});k.rub();k.belt();k.transom(['SU OTOBÜSÜ']);k.spray();k.stem();
  k.ports([.5,.6,.7],{r:.12});k.fenders([-.7,-.3,.1,.45],{band:h1});k.anchor();
  {const us=[];for(let i=0;i<5;i++)us.push(lerp(.62,.93,i/4));k.bowRail(us,{h:.75})}k.sideRail(-1+.2/hl,-.74,{h:.75,n:2});
  for(const sg of[-1,1]){k.cleat(hl*.84,yd(.84),sg*Math.max(.2,wd(.84)-.22));k.cleat(-hl+.2,yd(-1),sg*(wd(-1)-.2))}
  // yolcu salonu
  const xf=hl*.56,xb=-hl*.7,hwC=Math.min(wd(.5)+.2,wd(0)-.42),y0=yd(0);
  const C=house3(K,{xf,xb,hw:hwC,y0,h:P.cabH,col:'#fdfdf8',top:'#e8ecef',pil:[.12,.25,.38,.5,.63,.76,.88],mull:3,rake:.7,rf:.95,visor:.2,ws:.42,tumble:.03});
  K.add(wallGeo(ringOf(xf+.012,xb-.012,hwC+.012,.95,.2),y0+.28,ringOf(xf+.012,xb-.012,hwC+.012,.95,.2),y0+.62),blue);                                       // salon boyunca renk kuşağı
  for(const sg of[-1,1])K.add(new THREE.PlaneGeometry(2.7,.675),wordM('SU OTOBÜSÜ','#ffffff',36),-hl*.1,y0+.45,sg*(hwC+.03),0,sg>0?0:Math.PI,0);
  // üst güverte: korkuluk, sıralar
  const yU=C.top,ux0=C.xfH-2.6,ux1=C.xbH+.1,uhw=C.hwH+.05;
  {const R=ringOf(ux0+.4,ux1,uhw,.4,.3).map(q=>[q[0],q[1]]),P3=(q,hh)=>[q[0],yU+hh,q[1]];K.add(tubeGeo(R.concat([R[0]]).map(q=>P3(q,.78)),.04,120,6),ch);K.add(tubeGeo(R.concat([R[0]]).map(q=>P3(q,.4)),.022,120,5),ch);for(let i=0;i<R.length;i+=2)K.add(rodGeo(P3(R[i],0),P3(R[i],.78),.028),ch)}
  const nB=Math.max(3,Math.floor((ux0-ux1-1.2)/1.15));for(let i=0;i<nB;i++){const x=ux0-.5-i*1.15;for(const sg of[-1,1]){K.add(rbox(.5,.34,uhw*.72,.08),white,x,yU,sg*uhw*.5);K.add(rbox(.44,.1,uhw*.68,.08),blue,x,yU+.34,sg*uhw*.5);K.add(new THREE.BoxGeometry(.08,.36,uhw*.68),blue,x-.22,yU+.62,sg*uhw*.5,0,0,.12);
      if(i<3)seats.push([x+.04,yU+.45,sg*uhw*.5-.22],[x+.04,yU+.45,sg*uhw*.5+.22])}}
  // kaptan köşkü, baca, can salları
  const T=house3(K,{xf:C.xfH-.3,xb:C.xfH-2.5,hw:C.hwH*.72,y0:yU-.03,h:1.55,col:'#fdfdf8',top:h1,rf:.5,rb:.2,mull:2,pil:[.5],visor:.3});k.roofGear(T,{rails:false});
  const fx=ux1+1.5;K.add(rbox(1.2,1.5,.9,.3),white,fx,yU,0,0,0,.1);K.add(rbox(1.24,.36,.94,.3),blue,fx-.12,yU+1.0,0,0,0,.1);K.add(rbox(1.0,.1,.7,.25),std('#20272e',.5),fx-.16,yU+1.5,0,0,0,.1);
  for(const sg of[-1,1]){K.add(new THREE.CylinderGeometry(.24,.24,.8,12),white,ux1+3,yU+.3,sg*(uhw-.4),Math.PI/2*0,0,Math.PI/2);k.buoy(ux0-1.2,yU+.45,sg*(uhw+.06))}
  k.done();
  return{H,yd,seats,crates:q=>{const x=-hl*.86+((q/3)|0)*.85;return[x,yd(x/hl),(q%3-1)*.85]},railY:u=>H.ys(u)+.12,railZ:u=>H.bs(u)+.02,top:T.top+1.1,foreU:.72,C:{cx:T.cx,top:T.top,front:T.front,y0:C.y0}}}

/* ---------- ejderha ----------
   İki ucu kalkık ince gövde; pruvada ejderha boynu ve başı, kıçta kuyruk (sallanır), ortada tenteli oturaklar, davul. */
function dragon3(d,B,id,L,W,hull,g,anim){
  const P=HK2.dragon,k=BKit(d,B,id,L,W,P,hull,g,anim),{H,K,hl,h0,h1,ch,lip}=k,gm=std(h0,.4),ym=std(h1,.35),gold=std('#d4a017',.25,1),red=std('#c8372d',.5),wd2=std('#a8763f',.5),seats=[];
  const ySl=u=>Math.max(H.ys(u)-P.sole,H.yk(u)+.12),wsl=u=>Math.max(0,H.wAt(u,ySl(u))-.06);
  k.shell({rough:.3});K.add(H.strip(-.97,.97,u=>[[H.ys(u)+.04,lip(u)],[ySl(u),wsl(u)]]),std('#b3261e',.6,0,{side:THREE.DoubleSide}));k.deck(-.97,.97,ySl,wsl,teakM('#c99a63'));
  k.gunwale(gold,{wi:.2});k.rub(ym);k.belt();
  for(let i=0;i<16;i++){const u=-.8+i*.105;for(const sg of[-1,1])K.add(new THREE.ConeGeometry(.09,.3,4),ym,u*hl,H.ys(u)+.2,sg*(H.bs(u)-.02))}                    // küpeşte dikenleri
  // boyun ve baş
  const y1=H.ys(1),nk=[[hl-1.1,H.ys(.86)-.3,0],[hl+.15,y1+.45,0],[hl+.42,y1+1.35,0],[hl+.95,y1+1.9,0]];K.add(tubeGeo(nk,.36,24,10),gm);
  for(let i=1;i<6;i++){const t=i/6,a=nk[Math.min(3,Math.floor(t*3))],b=nk[Math.min(3,Math.floor(t*3)+1)],f=t*3-Math.floor(t*3),x=lerp(a[0],b[0],f),y=lerp(a[1],b[1],f);K.add(new THREE.ConeGeometry(.11,.4,4),ym,x-.34,y+.22,0,0,0,.7)}   // boyun dikenleri
  const HS=.78,hx=hl+1.36,hy=y1+2.0,hgr=new THREE.Group(),hk=Kit3();hgr.position.set(hx,hy,0);hgr.scale.setScalar(HS);hull.add(hgr);
hk.add(new THREE.SphereGeometry(.6,14,10),gm,0,0,0,0,0,0,1.25,.85,.9);hk.add(rbox(1.25,.34,.72,.22),gm,0+.85,0-.1,0);hk.add(rbox(1.1,.16,.62,.2),ym,0+.75,0-.42,0,0,0,-.2); // kafa, burun, alt çene
  for(const sg of[-1,1]){hk.add(new THREE.SphereGeometry(.15,10,8),basicM('#ffd23a'),0+.3,0+.32,sg*.36);hk.add(new THREE.SphereGeometry(.08,8,6),basicM('#b3261e'),0+.4,0+.34,sg*.42);
    hk.add(new THREE.ConeGeometry(.11,1.1,6),ym,0-.55,0+.75,sg*.3,0,0,.9);hk.add(new THREE.ConeGeometry(.07,.5,5),ym,0-.2,0+.7,sg*.42,0,0,.5);                                       // boynuzlar
    hk.add(tubeGeo([[0+1.35,0-.05,sg*.3],[0+1.9,0-.3,sg*.6],[0+2.1,0-.9,sg*.75]],.035,10,5),gold);hk.add(new THREE.SphereGeometry(.07,8,6),basicM('#111'),0+1.42,0+.1,sg*.2);       // bıyık, burun deliği
    for(let i=0;i<4;i++)hk.add(new THREE.ConeGeometry(.05,.18,4),std('#f7f7f2',.4),0+.45+i*.24,0-.26,sg*.27,Math.PI)}                                                                 // dişler
  hk.add(tubeGeo([[0+.1,0-.5,0],[0-.1,0-1,0],[0+.15,0-1.5,0]],.06,8,5),gold);
  hk.flush(hgr);g.userData.lamp=[hx+1.3*HS,hy,0];
  // kuyruk (sallanır)
  const y0=H.ys(-1),tg=new THREE.Group(),tk=Kit3();tg.position.set(-hl+.4,y0-.2,0);tg.scale.setScalar(.72);hull.add(tg);
  tk.add(tubeGeo([[0,0,0],[-1.1,.9,0],[-1.5,2.1,0],[-2.3,2.7,0]],.34,20,9),gm);tk.add(new THREE.ConeGeometry(.34,1.2,9),gm,-2.85,2.95,0,0,0,1.15);
  tk.add(faceGeo([[-2.4,2.7,0],[-3.9,3.9,0],[-3.4,2.9,0],[-4.1,2.5,0],[-3.2,2.3,0]]),std(h1,.35,0,{side:THREE.DoubleSide}));for(let i=1;i<4;i++)tk.add(new THREE.ConeGeometry(.12,.42,4),ym,-.35-i*.42,.55+i*.5,0,0,0,-.5);
  tk.flush(tg);anim.push(t=>{tg.rotation.y=Math.sin(t*2.2)*.16});
  // yan kanatlar
  for(const sg of[-1,1]){const u=.52,x=u*hl,y=H.ys(u)-.1,z=sg*(H.bs(u)-.05);K.add(faceGeo([[x+.9,y,z],[x-1.1,y,z],[x-1.7,y+1.15,z+sg*.95],[x-.6,y+.75,z+sg*.6]]),std(h1,.35,0,{side:THREE.DoubleSide}));K.add(rodGeo([x+.9,y,z],[x-1.7,y+1.15,z+sg*.95],.04),gold)}
  // oturaklar, tente, davul, dümen küreği
  const TH=[-.5,-.28,-.06,.16],ty=u=>ySl(u)+.4;for(const u of TH){const w=H.wAt(u,ty(u))-.09;K.add(new THREE.BoxGeometry(.42,.07,2*w),wd2,u*hl,ty(u),0);for(const sg of[-1,1])seats.push([u*hl,ty(u)+.08,sg*w*.5])}
  const ax0=-.58*hl,ax1=.24*hl,ay=H.ys(0)+2.05;k.awning(ax0,ax1,H.bs(0)-.25,ay,{c1:'#facc15',c2:'#c8372d',posts:3,postM:gold,base:u=>H.ys(u)+.05,crown:.3});
  for(const x of[ax0,ax1])for(const sg of[-1,1]){K.add(new THREE.SphereGeometry(.16,10,8),basicM('#ff5a36'),x,ay-.45,sg*(H.bs(0)-.4),0,0,0,1,1.25,1);K.add(new THREE.CylinderGeometry(.06,.06,.06,8),gold,x,ay-.24,sg*(H.bs(0)-.4))} // kâğıt fenerler
  const dx=.42*hl;K.add(new THREE.CylinderGeometry(.42,.36,.6,14),red,dx,ySl(.42)+.3,0);K.add(new THREE.CylinderGeometry(.43,.43,.04,14),std('#f1e2c0',.6),dx,ySl(.42)+.62,0);K.add(new THREE.TorusGeometry(.42,.035,5,16),gold,dx,ySl(.42)+.58,0,Math.PI/2);
  k.person(.3*hl,ySl(.3)+.3,0,{sit:true,hat:false,col:'#c8372d'});
  K.add(rodGeo([-.62*hl,H.ys(-.62)+.9,.2],[-hl-.9,-.25,H.bs(-.8)+.5],.05),wd2);K.add(new THREE.BoxGeometry(.9,.05,.3),wd2,-hl-.75,-.12,H.bs(-.8)+.46,0,.25,.3);k.person(-.66*hl,ySl(-.66),.1,{hat:false,col:'#0f766e'});
  k.done();
  return{H,yd:ySl,seats,crates:q=>{const x=(.02+((q/2)|0)*.1)*hl;return[x,ySl(x/hl),q%2?.3:-.3]},railY:u=>H.ys(u)+.12,railZ:u=>H.bs(u)+.03,top:hy+1,foreU:.62,C:{cx:(ax0+ax1)/2,top:ay+.3,front:ax1,y0:H.ys(0)},nose:[hx+1.55*HS,hy,0]}}

const BOAT3={taxi:taxi3,speed:speed3,yacht:yacht3,kayik:kayik3,wood:wood3,cat:cat3,ferry:ferry3,dragon:dragon3};
