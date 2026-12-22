/* ================= Denizdeki sürpriz görevlerin görüntüsü (kuralları v3_sea_rules.js'te) ================= */
const SEAV={};
function buildSea(){
  // denize düşen: can simidi, el sallayan kollar
  {const g=new THREE.Group(),K=TKit();{const t=new THREE.TorusGeometry(1.05,.3,8,18);t.rotateX(Math.PI/2);K.add(t,'#ff6a2a',0,.12,0)}for(let i=0;i<4;i++){const a=i*Math.PI/2+.4;K.box(.66,.64,.5,'#ffffff',Math.cos(a)*1.05,.12,Math.sin(a)*1.05,0,0,-a)}
    K.sph(.46,'#f0c19a',0,1.05,0,0,10,8);K.sph(.48,'#3a2a20',-.06,1.2,0,0,10,6);K.cyl(.42,.5,.8,'#e0312b',0,.35,0,8);const m=new THREE.Mesh(K.geo(),TINTMAT);g.add(m);
    const arm=()=>{const A=TKit();A.cyl(.13,.15,1.3,'#f0c19a',0,.65,0,6);A.sph(.2,'#f0c19a',0,1.35,0);return new THREE.Mesh(A.geo(),TINTMAT)};const L=arm(),R=arm();L.position.set(0,.6,.42);R.position.set(0,.6,-.42);g.add(L,R);g.userData={L,R};g.visible=false;g.scale.setScalar(1.25);scene.add(g);SEAV.sos=g}
  // arızalı tekne: küçük beyaz-mavi motorbot, turuncu bayrak, el sallayan kaptan, duman
  {const K=Kit(),add=(geo,c,x=0,y=0,z=0)=>K.add(geo,c,x,y,z),box=(w,h,d,c,x,y,z=0)=>add(new THREE.BoxGeometry(w,h,d),c,x,y,z);
    shipHull(add,11,4.1,{dk:1.3,rise:.9,draft:.6,b0:-.1,stem:.78,s0:.9,ns:36},[[()=>-.7,()=>.15,'#23384c',2],[()=>.15,()=>.85,'#f6f4ee',3],[()=>.85,yt=>yt,'#2f7fb5',2]],'#d8c7a2');
    box(3.4,1.7,2.7,'#f6f4ee',-.4,2.1);box(3.5,.75,2.8,'#28404f',-.4,2.45);box(4,.2,3.1,'#2f7fb5',-.4,3.05);box(1,.9,1.2,'#22292e',-5.2,1.2);box(.12,2.8,.12,'#c9ced1',-1.6,4.3);
    const g=new THREE.Group();g.add(K.mesh());const fl=new THREE.Mesh(new THREE.PlaneGeometry(1.5,1),new THREE.MeshBasicMaterial({color:'#ff7a1a',side:THREE.DoubleSide}));fl.position.set(-.85,5.1,0);g.add(fl);
    const P=TKit();P.cyl(.3,.36,1.1,'#ffffff',0,.75,0,8,1);P.sph(.32,'#f0c19a',0,1.6,0,0,8,6);const man=new THREE.Mesh(P.geo(),TINTMAT);man.position.set(-3.1,1.2,0);man.scale.setScalar(1.3);g.add(man);
    const A=TKit();A.cyl(.1,.11,.95,'#f0c19a',0,.47,0,6);const arm=new THREE.Mesh(A.geo(),TINTMAT);arm.position.set(-3.1,2.7,.4);arm.scale.setScalar(1.3);g.add(arm);g.userData={fl,arm};g.visible=false;scene.add(g);SEAV.tow=g}
  // balıkçı: yeşil-kırmızı ahşap gırgır teknesi, ağ yığını, lamba
  {const K=Kit(),add=(geo,c,x=0,y=0,z=0)=>K.add(geo,c,x,y,z),box=(w,h,d,c,x,y,z=0)=>add(new THREE.BoxGeometry(w,h,d),c,x,y,z);
    shipHull(add,15,5.2,{dk:1.6,rise:1.7,srise:.8,draft:.9,b0:-.05,stem:.76,s0:.45,ns:40},[[()=>-1,()=>.2,'#7a2a20',2],[()=>.2,()=>1.05,'#f4efe2',3],[()=>1.05,yt=>yt,'#1f7a5a',2]],'#b98d5c');
    box(3.6,3,3,'#f4efe2',-3.2,3.1);box(3.7,1,3.1,'#28404f',-3.2,3.7);box(4.2,.25,3.6,'#1f7a5a',-3.2,4.7);box(.2,6,.2,'#c08a4a',1,4.8);{const b=new THREE.CylinderGeometry(.09,.12,6,5);b.rotateZ(1.05);add(b,'#c08a4a',3.5,4.7,0)}
    for(let i=0;i<7;i++)add(new THREE.IcosahedronGeometry(.75,0),i%2?'#d98a2b':'#c9772a',1.2+hsh(i,1)*3.4,1.9+hsh(i,2)*.5,(hsh(i,3)-.5)*2.6);for(let i=0;i<8;i++)add(new THREE.SphereGeometry(.22,6,4),'#ffffff',1+hsh(i,5)*3.8,2.5+hsh(i,6)*.4,(hsh(i,7)-.5)*2.8);
    for(const z of[-1.3,0,1.3])box(1,.7,1,'#3b7fc4',-6,2.1,z);const g=new THREE.Group();g.add(K.mesh());const lt=new THREE.Mesh(new THREE.SphereGeometry(.28,8,6),new THREE.MeshBasicMaterial({color:'#ffe9a8'}));lt.position.set(1,7.9,0);g.add(lt);
    const P=TKit();P.cyl(.34,.4,1.2,'#e2a62b',0,.8,0,8);P.sph(.34,'#e8b48c',0,1.72,0,0,8,6);P.cyl(.36,.4,.2,'#2b3a55',0,1.98,0,8);const man=new THREE.Mesh(P.geo(),TINTMAT);man.position.set(-.6,1.5,.9);man.scale.setScalar(1.35);g.add(man);g.userData={man,lt};g.visible=false;scene.add(g);SEAV.mal=g}
  {const m=new THREE.Mesh(new THREE.BufferGeometry(),new THREE.MeshBasicMaterial({color:'#e9dcc0',side:THREE.DoubleSide}));m.geometry.setAttribute('position',new THREE.BufferAttribute(new Float32Array(14*2*3),3));const ix=[];for(let i=0;i<13;i++){const a=i*2;ix.push(a,a+1,a+2,a+1,a+3,a+2)}m.geometry.setIndex(ix);m.frustumCulled=false;m.visible=false;m.layers.set(1);scene.add(m);SEAV.rope=m}
  // duman: arızalı motordan yükselir
  SEAV.smoke=Array.from({length:7},(_,i)=>{const s=new THREE.Sprite(new THREE.SpriteMaterial({map:glowTex(),color:'#5b6066',transparent:true,opacity:0,depthWrite:false}));s.visible=false;s.layers.set(1);scene.add(s);return{s,p:i/7}})}
function seaFloat(g,x,z,a,len,y0){const ca=Math.cos(a),sa=Math.sin(a),h=wave(x,z,time),hf=wave(x+ca*len*.35,z+sa*len*.35,time),hb=wave(x-ca*len*.35,z-sa*len*.35,time),hl=wave(x-sa*2,z+ca*2,time),hr=wave(x+sa*2,z-ca*2,time);g.position.set(x,(h+hf+hb)/3+y0,z);g.rotation.order='YXZ';g.rotation.set(-Math.atan2(hl-hr,4)*.6,-a,Math.atan2(hf-hb,len*.7)*.8)}
function seaVis(dt){const E=SEA.cur||SEA.old,V=SEAV;for(const k of['sos','tow','mal'])V[k].visible=!!E&&E.k===k&&!(k==='sos'&&(E.st===1||E.done));V.rope.visible=false;for(const q of V.smoke)q.s.visible=false;if(!E)return;
  const g=V[E.k],len=E.k==='mal'?15:11;
  if(E.k==='sos'){if(!g.visible)return;g.position.set(E.x,wave(E.x,E.y,time)-.18,E.y);g.rotation.set(Math.sin(time*1.4)*.12,-Math.atan2(boat.y-E.y,boat.x-E.x),Math.cos(time*1.7)*.12);const w=Math.sin(time*7);g.userData.L.rotation.x=.5+w*.45;g.userData.R.rotation.x=-.5+w*.45;if(Math.sin(time*3.5)>.96)splash(E.x,E.y,2,2);return}
  seaFloat(g,E.x,E.y,E.a,len,-.15);shadowOnWater(E.x,E.y,E.a,len,len*.36);const o=E.done?clamp((time-E.done-4)/3,0,1):0;g.scale.setScalar(1-o*.999);
  if(E.k==='tow'){g.userData.arm.rotation.x=.35+Math.sin(time*8)*(E.st?0:.5);g.userData.fl.rotation.y=Math.sin(time*5)*.35;
    if(!E.done)V.smoke.forEach((q,i)=>{const u=(time*.32+q.p)%1,s=q.s,ca=Math.cos(E.a),sa=Math.sin(E.a);s.visible=true;s.position.set(E.x-ca*5+WX.wx*u*.5+Math.sin(i*2+time)*.4,2+u*10,E.y-sa*5+WX.wy*u*.5);s.scale.setScalar(1.6+u*6);s.material.opacity=.5*(1-u)*Math.min(1,u*6)*(E.st?.5:1)});
    if(E.st===1&&!E.done){const R=V.rope,P=R.geometry.attributes.position.array,L=BOAT.userData.len*.5,ax=boat.x-Math.cos(boat.a)*L,az=boat.y-Math.sin(boat.a)*L,ay=BD.y+1.5,bx=E.x+Math.cos(E.a)*5.2,bz=E.y+Math.sin(E.a)*5.2,by=g.position.y+1.9,l=Math.hypot(bx-ax,bz-az)||1,px=-(bz-az)/l*.09,pz=(bx-ax)/l*.09,sg=1.8*(1-SEA.rope*.85);
      for(let i=0;i<14;i++){const t=i/13,x=lerp(ax,bx,t),z=lerp(az,bz,t),y=lerp(ay,by,t)-Math.sin(t*Math.PI)*sg;P[i*6]=x+px;P[i*6+1]=y+.06;P[i*6+2]=z+pz;P[i*6+3]=x-px;P[i*6+4]=y-.06;P[i*6+5]=z-pz}R.geometry.attributes.position.needsUpdate=true;R.visible=true}}
  else if(E.k==='mal'){g.userData.man.rotation.y=-Math.atan2(boat.y-E.y,boat.x-E.x)+E.a;g.userData.lt.material.color.set(getDayFactor()>.6?'#ffe9a8':'#8d8a80')}}
/* ekranda: görevin adı, kalan süre ve uzaklık; ekran dışındaysa kenarda ok */
function seaHud(){const E=SEA.cur;if(!E||rp||moored>=0||paused)return;const K=SEAK[E.k],T=seaTarget();if(!T)return;const age=time-E.t0,L=LANG==='en'?1:0,d=Math.hypot(T.x-boat.x,T.y-boat.y)*.005,ds=d<1?Math.round(d*100)*10+' m':d.toFixed(1)+' km';
  const step=E.st===1?K.d2[L]:E.k==='mal'?(L?K.d[1]+PIERS[E.pi].name:K.d[0]+PIERS[E.pi].name+' iskelesi'):K.d[L],timed=!(E.st===1&&E.k!=='mal'),s=Math.max(0,Math.ceil(E.t)),tm=timed?(s/60|0)+':'+String(s%60).padStart(2,'0'):'';
  const f1='800 '+(FS.stun+1)+'px '+FD,f2='600 '+(FS.stun-.5)+'px '+FD,l1=K.ic+' '+(E.st===1?step:K.n[L]),l2=(E.st===1?ds:step+' · '+ds)+(tm?' · '+tm:'')+' · '+tl(seaPay(E.k));ctx.textAlign='center';ctx.textBaseline='middle';
  ctx.font=f1;const w1=ctx.measureText(l1).width;ctx.font=f2;const nar=!WIDE,w=Math.min(nar?cw-148:cw*.5,Math.max(w1,ctx.measureText(l2).width)+28),y=ch-SAB-(nar?44:34),a=clamp(age/.4,0,1),x=nar?12+w/2:cw/2;ctx.globalAlpha=a;
  ctx.fillStyle=timed&&s<=20&&Math.sin(time*7)>0?'rgba(200,55,45,.92)':'rgba(12,74,110,.9)';ctx.beginPath();ctx.roundRect(x-w/2,y-20,w,40,12);ctx.fill();
  if(E.hold>0){ctx.fillStyle='rgba(120,230,180,.9)';ctx.beginPath();ctx.roundRect(x-w/2+8,y+15,(w-16)*clamp(E.hold/1.1,0,1),3,1.5);ctx.fill()}
  ctx.fillStyle='#fff';ctx.font=f1;ctx.fillText(l1,x,y-8,w-14);ctx.font=f2;ctx.fillStyle='rgba(255,255,255,.88)';ctx.fillText(l2,x,y+8.5,w-14);ctx.globalAlpha=1;
  const q=scr(T.x,3,T.y);if(!q.bh&&q.sx>24&&q.sx<cw-24&&q.sy>112+SAT&&q.sy<ch-40-SAB){if(T.p<0){const b=Math.sin(time*5)*3;ctx.fillStyle='#22b8e6';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(q.sx,q.sy-34+b);ctx.lineTo(q.sx-9,q.sy-49+b);ctx.lineTo(q.sx+9,q.sy-49+b);ctx.closePath();ctx.fill();ctx.stroke()}return}
  const cx=cw/2,cy=ch/2;let dx=q.sx-cx,dy=q.sy-cy;if(q.bh&&dy<0)dy=-dy;const f=Math.min(Math.abs(dx)>1e-3?(cw/2-26)/Math.abs(dx):1e9,dy<0?(cy-124-SAT)/-dy:(ch-96-SAB-cy)/Math.max(1e-3,dy)),X=clamp(cx+dx*f,26,cw-26),Y=clamp(cy+dy*f,124+SAT,ch-96-SAB);
  ctx.save();ctx.translate(X,Y);ctx.fillStyle='#22b8e6';ctx.strokeStyle='#fff';ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,12,0,TAU);ctx.fill();ctx.stroke();ctx.rotate(Math.atan2(dy,dx));ctx.beginPath();ctx.moveTo(21,0);ctx.lineTo(13,-6);ctx.lineTo(13,6);ctx.closePath();ctx.fill();ctx.rotate(-Math.atan2(dy,dx));ctx.font='13px '+FD;ctx.fillText(K.ic,0,1);ctx.restore()}
/* sis ve fırtınada radar: yakındaki gemiler, kıyı ve teknenin yönü */
const RAD={k:0};
function radarHud(dt){const on=(WX.kind==='fog'||WX.kind==='storm')&&moored<0&&!rp&&!PH.on&&st.diff!=='kolay'?1:0;RAD.k+=clamp(on-RAD.k,-dt*2,dt*1.6);const k=RAD.k;if(k<.02)return;const R=WIDE?46:42,x=R+14,y=ch-SAB-R-(WIDE?16:78),RG=330,yw=yaw+Math.PI/2;
  ctx.save();ctx.globalAlpha=k*.95;ctx.translate(x,y);ctx.fillStyle='rgba(4,26,24,.82)';ctx.strokeStyle='rgba(120,255,190,.7)';ctx.lineWidth=1.5;ctx.beginPath();ctx.arc(0,0,R,0,TAU);ctx.fill();ctx.stroke();ctx.clip();
  ctx.rotate(-yw);ctx.fillStyle='rgba(90,200,150,.28)';const ST=30;for(let j=-11;j<=11;j++)for(let i=-11;i<=11;i++){const wx=boat.x+i*ST,wz=boat.y+j*ST;if(depAt(wx,wz)<.02)ctx.fillRect(i*ST/RG*R-ST/RG*R*.5,j*ST/RG*R-ST/RG*R*.5,ST/RG*R+.5,ST/RG*R+.5)}
  const sw=time*2.1;{const g=ctx.createConicGradient?ctx.createConicGradient(sw,0,0):null;if(g){g.addColorStop(0,'rgba(120,255,190,.0)');g.addColorStop(.86,'rgba(120,255,190,0)');g.addColorStop(1,'rgba(120,255,190,.42)');ctx.fillStyle=g;ctx.fillRect(-R,-R,R*2,R*2)}}
  for(const n of NPCS){const dx=n.x-boat.x,dz=n.y-boat.y,d=Math.hypot(dx,dz);if(d>RG)continue;const da=((sw-Math.atan2(dz,dx))%TAU+TAU)%TAU,al=clamp(1.15-da/TAU*.8,.35,1);ctx.save();ctx.translate(dx/RG*R,dz/RG*R);ctx.rotate(n.a);ctx.globalAlpha=k*al;ctx.fillStyle=d<120?'#ff6a5a':'#8dffc6';const l=Math.max(5,n.len/RG*R),w=Math.max(2.4,n.wid/RG*R);ctx.beginPath();ctx.roundRect(-l/2,-w/2,l,w,1.2);ctx.fill();ctx.restore()}
  ctx.globalAlpha=k;ctx.rotate(boat.a);ctx.fillStyle='#ffffff';ctx.beginPath();ctx.moveTo(6,0);ctx.lineTo(-4,3.6);ctx.lineTo(-4,-3.6);ctx.closePath();ctx.fill();ctx.restore();
  ctx.save();ctx.globalAlpha=k*.5;ctx.strokeStyle='#78ffbe';ctx.lineWidth=1;ctx.beginPath();ctx.arc(x,y,R*.5,0,TAU);ctx.stroke();ctx.restore()}
