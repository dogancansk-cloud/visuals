/* ---------- 3B'ye özel ekler: yazıların üst üste binmemesi, yakıt iskeleleri, kaos olayları, martılar, fotoğraf modu ---------- */
/* yazılar üst üste binmesin: önce iş hedefi olan iskele, sonra yakın iskeleler, en son köprü ve yapı adları; çakışan arkadaki silikleşir */
const DCL={v:new THREE.Vector3(),u:new THREE.Vector3(),list:[],rc:[]};
function labelStep(dt){const L=DCL.list,R=DCL.rc;L.length=0;R.length=0;if(PH.on){for(const s of PLAB)s.visible=false;for(const s of BRLAB)s.visible=false;for(const s of LMLAB)s.visible=false;for(const f of FUEL3)f.sp.visible=false;return}const dest={};for(const j of st.jobs)dest[jdest(j)]=1;
  const push=(sp,pri)=>{if(sp.visible)L.push({sp,pri:pri-(sp.userData.dk>.5?.08:0)})};
  for(let i=0;i<PLAB.length;i++){const p=PIERS[i],d=Math.hypot(p.wx-cam3.x,p.wy-cam3.z);push(PLAB[i],dest[i]?d*1e-4:i===moored?.01:1+d/1000)}
  for(const lb of BRLAB)push(lb,2.5+Math.hypot(lb.position.x-cam3.x,lb.position.z-cam3.z)/1000);
  for(let i=0;i<LMLAB.length;i++){const l=LM[i];push(LMLAB[i],3+Math.hypot(l.x-cam3.x,l.z-cam3.z)/1000)}
  L.sort((a,b)=>a.pri-b.pri);camera.updateMatrixWorld();DCL.u.setFromMatrixColumn(camera.matrixWorld,1);
  for(const o of L){const sp=o.sp,P=DCL.v.copy(sp.position).project(camera),front=P.z<1,cx=(P.x+1)/2*cw,cy=(1-P.y)/2*ch;
    const Q=DCL.v.copy(sp.position).addScaledVector(DCL.u,sp.scale.y*.5).project(camera),hh=Math.abs((1-Q.y)/2*ch-cy)+3,hw=hh*sp.scale.x/sp.scale.y+4;
    let hit=!front;if(front)for(const r of R)if(Math.abs(cx-r[0])<hw+r[2]&&Math.abs(cy-r[1])<hh+r[3]){hit=true;break}
    if(!hit)R.push([cx,cy,hw,hh]);
    const k0=sp.userData.dk,k=sp.userData.dk=clamp((k0==null?(hit?0:1):k0)+(hit?-1:1)*Math.max(dt,.001)*5,0,1);
    sp.material.opacity*=k;if(k<.03)sp.visible=false}}

/* yakıt iskeleleri: uzaktan seçilen kırmızı pompa simgesi; yakıt %25'in altına inince simge büyüyüp yanıp söner (ışık sütunu ve GPS oku: syncWorld, gpsStep) */
const FUEL3=[];
function fuelIcon(){const c=document.createElement('canvas'),x=c.getContext('2d');c.width=c.height=128;
  x.fillStyle='#e02d24';x.beginPath();x.arc(64,64,60,0,TAU);x.fill();x.lineWidth=7;x.strokeStyle='#ffffff';x.stroke();
  x.fillStyle='#ffffff';x.beginPath();x.roundRect(36,30,40,68,6);x.fill();x.fillStyle='#e02d24';x.beginPath();x.roundRect(43,38,26,20,3);x.fill();x.fillStyle='#ffffff';x.fillRect(30,94,52,8);
  x.lineWidth=7;x.lineCap='round';x.lineJoin='round';x.strokeStyle='#ffffff';x.beginPath();x.moveTo(76,56);x.lineTo(90,56);x.lineTo(96,62);x.lineTo(96,86);x.stroke();x.beginPath();x.moveTo(90,40);x.lineTo(98,48);x.lineTo(98,62);x.stroke();
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
function buildFuel(){const tex=fuelIcon(),lamp=new THREE.MeshBasicMaterial({color:'#ff3b30'});
  PIERS.forEach((p,i)=>{if(!p.fuel||!p.f3)return;const sp=noMir(new THREE.Sprite(new THREE.SpriteMaterial({map:tex,transparent:true,depthWrite:false,fog:false})));sp.position.set(p.f3[0],15.2,p.f3[1]);sp.scale.setScalar(5);scene.add(sp);
    const bx=new THREE.Mesh(new THREE.BoxGeometry(1.1,1.1,1.1),lamp);bx.position.set(p.f3[0],12.2,p.f3[1]);scene.add(bx);FUEL3.push({i,sp,bx})})}
function fuelStep(dt,day){const low=fuelLow();for(const f of FUEL3){const p=PIERS[f.i],d=Math.hypot(p.wx-cam3.x,p.wy-cam3.z),near=d<900||low;f.sp.visible=near&&f.i!==moored;f.bx.visible=d<500;if(!f.sp.visible)continue;
    const pulse=low?1+.22*Math.sin(time*6):1;f.sp.scale.setScalar(clamp(d/55,3.6,low?15:9)*pulse);f.sp.position.y=15.2+f.sp.scale.y*.32;f.sp.material.opacity=low?1:clamp((900-d)/250,0,1)*.95}}

/* kaos olaylarının görüntüsü: kapalı bölgenin kırmızı şamandıraları, yarış şamandıraları, ekrandaki duyuru */
const KEVIS={buoys:[],marks:[]};
function buildKeVis(){const rm=lam('#e02d24'),wm=lam('#f4f4f0'),om=lam('#f97316');
  for(let i=0;i<14;i++){const g=new THREE.Group(),b=new THREE.Mesh(new THREE.CylinderGeometry(.55,.8,1.7,8),rm),s=new THREE.Mesh(new THREE.CylinderGeometry(.3,.5,.5,8),wm),l=new THREE.Mesh(new THREE.SphereGeometry(.4,8,6),new THREE.MeshBasicMaterial({color:'#ff3b30'}));
    b.position.y=.6;s.position.y=1.7;l.position.y=2.25;g.add(b,s,l);g.visible=false;g.userData.l=l;scene.add(g);KEVIS.buoys.push(g)}
  for(let i=0;i<3;i++){const g=new THREE.Group(),b=new THREE.Mesh(new THREE.CylinderGeometry(1.5,1.7,3.4,12),om),f=new THREE.Mesh(new THREE.BoxGeometry(.14,3,.14),wm),fl=new THREE.Mesh(new THREE.BoxGeometry(1.7,1,.07),om);
    b.position.y=1.3;f.position.y=4.3;fl.position.set(.85,5.3,0);g.add(b,f,fl);g.visible=false;scene.add(g);KEVIS.marks.push(g)}}
function keVisStep(dt){const Z=KE.zone,M=KE.marks;
  KEVIS.buoys.forEach((g,i)=>{g.visible=!!Z;if(!Z)return;const a=i/14*TAU,x=Z.x+Math.cos(a)*Z.r,z=Z.y+Math.sin(a)*Z.r;g.position.set(x,wave(x,z,time)-.35,z);g.rotation.z=Math.sin(time*1.7+i)*.12;g.userData.l.visible=Math.sin(time*5+i*.9)>0});
  KEVIS.marks.forEach((g,i)=>{g.visible=!!M;if(!M)return;const x=M[i][0],z=M[i][1];g.position.set(x,wave(x,z,time)-.3,z);g.rotation.z=Math.sin(time*1.3+i)*.08})}
function keHud(){const E=KE.cur;if(!E||rp)return;const V=KEV[E.k],age=time-E.t0,nm=V.ic+' '+L2(V.n),f1='800 '+(FS.stun+5)+'px '+FD,f2='600 '+FS.stun+'px '+FD;ctx.textAlign='center';ctx.textBaseline='middle';
  if(age<5.5){const a=clamp(age/.35,0,1)*clamp((5.5-age)/.5,0,1),y=140+SAT-(1-clamp(age/.35,0,1))*14,ds=L2(V.d);ctx.font=f1;const w1=ctx.measureText(nm).width;ctx.font=f2;const w=Math.min(cw-20,Math.max(w1,ctx.measureText(ds).width)+36);
    ctx.globalAlpha=a;ctx.fillStyle='rgba(176,24,30,.95)';ctx.beginPath();ctx.roundRect(cw/2-w/2,y-28,w,56,14);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2;ctx.stroke();
    ctx.fillStyle='#fff';ctx.font=f1;ctx.fillText(nm,cw/2,y-10);ctx.font=f2;ctx.fillText(ds,cw/2,y+13,w-18);ctx.globalAlpha=1}
  else{const s=Math.max(0,Math.ceil(E.t)),tx=nm+' · '+(s/60|0)+':'+String(s%60).padStart(2,'0');ctx.font='700 '+FS.stun+'px '+FD;const w=ctx.measureText(tx).width+22,y=80+SAT;
    ctx.fillStyle='rgba(176,24,30,.92)';ctx.beginPath();ctx.roundRect(cw/2-w/2,y-12,w,24,12);ctx.fill();ctx.fillStyle='#fff';ctx.fillText(tx,cw/2,y+.5)}}

/* köprülerde gece ışık gösterisi: ana halat, tabliye kenarı ve kuleler boyunca renkleri akan ışıklar */
let LED=null;
function buildBridgeLeds(){const P=[],U=[];
  BRS.forEach((b,bi)=>{if(b.k!=='s')return;const[x0,z0,x1,z1]=b.p,L=b.L,ux=(x1-x0)/L,uz=(z1-z0)/L,H=b.H,ext=90,TL=H+(b.y?62:44),t0=8,t1=L-8,hs=(t1-t0)/2,xm=(t0+t1)/2;
    const put=(s,y,zl)=>{P.push(x0+s*ux-zl*uz,y,z0+s*uz+zl*ux);U.push(s/L+bi*.37)};
    for(const sd of[-8,8]){const zt=b.y?1.4*Math.sign(sd):sd,zc=x=>lerp(zt,sd,1-Math.pow((x-xm)/hs,2));
      for(let i=0;i<=14;i++){const f=i/14;put(lerp(-ext,t0,f),lerp(H+1,TL,Math.pow(f,1.4))+.7,lerp(sd,zt,f));put(lerp(t1,L+ext,f),lerp(TL,H+1,1-Math.pow(1-f,1.4))+.7,lerp(zt,sd,f))}
      const n=Math.round((t1-t0)/7);for(let i=1;i<n;i++){const x=lerp(t0,t1,i/n),q=(x-xm)/hs;put(x,H+3.7+(TL-H-3)*q*q,zc(x))}
      for(let s=-ext;s<=L+ext;s+=9)put(s,H+2.5,sd*1.12);
      for(const tx of[t0,t1])for(let y=H+4;y<=TL;y+=4)put(tx,y,b.y?lerp(sd*.65,zt,(y-H)/(TL-H)):sd)}});
  if(!P.length)return;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('aU',new THREE.Float32BufferAttribute(U,1));
  const m=new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{uT:{value:0},uScale:{value:500},uNight:{value:0}},
    vertexShader:`attribute float aU;uniform float uT,uScale,uNight;varying vec3 vC;void main(){vC=.55+.45*cos(6.2832*(aU*.9-uT*.07+vec3(0.,.33,.67)));vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(1.7*uScale/-mv.z,1.6,10.);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform float uNight;varying vec3 vC;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(vC*1.25,(1.-d*d)*uNight);}`});
  LED=new THREE.Points(g,m);LED.frustumCulled=false;LED.visible=false;scene.add(LED)}
function ledStep(day){if(!LED)return;const v=clamp((day-.58)/.15,0,1);LED.visible=v>0;if(!LED.visible)return;const U=LED.material.uniforms;U.uT.value=still?0:time;U.uNight.value=v;U.uScale.value=SPRAY.mat.uniforms.uScale.value}

/* tekneyi izleyen martılar: yol alırken kıçın arkasında süzülür, durunca yükselip uzaklaşır */
const FG={l:[],k:0,snd:12};
function buildFollowGulls(){const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.Float32BufferAttribute([0,0,0,-1,0,-4,.6,0,-.4, 0,0,0,.6,0,.4,-1,0,4],3));geo.computeVertexNormals();
  const m=new THREE.MeshBasicMaterial({color:'#ffffff',side:THREE.DoubleSide}),bm=new THREE.MeshBasicMaterial({color:'#e9edf0'});
  for(let i=0;i<4;i++){const o=new THREE.Group(),L=new THREE.Mesh(geo,m),R=new THREE.Mesh(geo,m),b=new THREE.Mesh(new THREE.ConeGeometry(.28,1.9,5),bm);R.scale.set(1,1,-1);b.rotation.z=-Math.PI/2;o.add(L,R,b);o.scale.setScalar(.42+i*.04);o.visible=false;scene.add(o);
    FG.l.push({o,L,R,x:0,y:30,z:0,ph:i*1.9,h:0,init:false})}}
function followGulls(dt,day){const want=moored<0&&!rp&&!PH.on&&Math.abs(boat.v)>12&&day<.8&&WFX.storm<.3&&!ECO?1:0;FG.k+=clamp(want-FG.k,-dt*.35,dt*.5);
  const k=FG.k;if(k>.85&&(FG.snd-=dt)<=0){FG.snd=11+Math.random()*14;try{SFX.gull()}catch(_){}}
  FG.l.forEach((g,i)=>{const o=g.o;o.visible=k>.02;if(!o.visible){g.init=false;return}
    if(!g.init){g.init=true;g.h=boat.a}
    // tekneye göre konum: dönüşlerde biraz geriden gelir, tekne yavaşlayınca yükselip yana açılır
    const da=((boat.a-g.h+Math.PI)%TAU+TAU)%TAU-Math.PI;g.h+=da*(1-Math.exp(-dt*(1.7-i*.25)));const ca=Math.cos(g.h),sa=Math.sin(g.h),out=1-k;
    const bk=6.5+i*3+Math.sin(time*.4+g.ph)*1.5,sw=Math.sin(time*.55+g.ph),sd=(sw*(3+i*1.2)+(i%2?2.2:-2.2))*(1+out*3),x=boat.x-ca*bk-sa*sd,z=boat.y-sa*bk+ca*sd,y=6.4+i*1.2+Math.sin(time*1.1+g.ph)*1+out*24;
    o.position.set(x,y,z);o.rotation.set(sw*.25,-(g.h+Math.cos(time*.55+g.ph)*.22),0);o.scale.setScalar((.42+i*.04)*clamp(k*2.5,0,1));
    const f=Math.sin(time*7.5+g.ph)*.5*(.55+.45*Math.sin(time*.8+g.ph*2));g.L.rotation.x=f;g.R.rotation.x=-f})}

/* fotoğraf modu: oyun durur, arayüz gizlenir, kamera teknenin çevresinde serbestçe döner; kare kaydedilir ya da paylaşılır */
const PH={on:false,yaw:0,pit:.3,dist:40,el:null,ptr:new Map(),pd:0};
function photoCam(){const cx=boat.x,cz=boat.y,d=PH.dist,cp=Math.cos(PH.pit),x=cx+Math.cos(PH.yaw)*cp*d,z=cz+Math.sin(PH.yaw)*cp*d,y=Math.max(2.2+Math.sin(PH.pit)*d,hgt(x,z)+2.5,1.3);
  camera.position.set(x,y,z);camera.lookAt(cx,2+d*.05,cz);camera.clearViewOffset();cam3.x=x;cam3.y=y;cam3.z=z;cam3.lx=cx;cam3.ly=2;cam3.lz=cz}
function photoOn(){if(PH.on)return;PH.on=true;window.__photo=1;paused=true;joy=null;PH.yaw=Math.atan2(camera.position.z-boat.y,camera.position.x-boat.x);PH.dist=clamp(Math.hypot(camera.position.x-boat.x,camera.position.z-boat.y)*1.05,14,60);PH.pit=.28;
  const ui=$('ui');if(ui)ui.style.visibility='hidden';const el=document.createElement('div');el.id='photo3';el.style.cssText='position:fixed;inset:0;z-index:45;touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none';
  const bs='pointer-events:auto;height:48px;padding:0 20px;border-radius:24px;border:0;font:700 15px system-ui,-apple-system,sans-serif;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.3);';
  el.innerHTML='<div style="position:absolute;left:0;right:0;top:max(16px,env(safe-area-inset-top,0px));text-align:center;pointer-events:none;font:600 13px system-ui,-apple-system,sans-serif;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.7)">'+L2(['Sürükle: döndür · İki parmak ya da tekerlek: yaklaş','Drag: orbit · Pinch or wheel: zoom'])+'</div>'
    +'<div style="position:absolute;left:0;right:0;bottom:max(22px,env(safe-area-inset-bottom,0px));display:flex;justify-content:center;gap:12px;pointer-events:none"><button type="button" data-p="x" style="'+bs+'background:rgba(20,40,60,.85);color:#fff">✕ '+L2(['Çık','Exit'])+'</button><button type="button" data-p="s" style="'+bs+'background:#fff;color:#14283c">📸 '+L2(['Kaydet','Save'])+'</button></div>';
  const span=()=>{const v=[...PH.ptr.values()];return v.length>1?Math.hypot(v[0].x-v[1].x,v[0].y-v[1].y):0};
  el.addEventListener('pointerdown',ev=>{if(ev.target.closest('button'))return;PH.ptr.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});PH.pd=span();try{el.setPointerCapture(ev.pointerId)}catch(_){}});
  el.addEventListener('pointermove',ev=>{const p=PH.ptr.get(ev.pointerId);if(!p)return;const dx=ev.clientX-p.x,dy=ev.clientY-p.y;p.x=ev.clientX;p.y=ev.clientY;
    if(PH.ptr.size>1){const s=span();if(PH.pd>0&&s>0)PH.dist=clamp(PH.dist*PH.pd/s,7,170);PH.pd=s}else{PH.yaw+=dx*.007;PH.pit=clamp(PH.pit+dy*.005,.02,1.4)}});
  const up=ev=>{PH.ptr.delete(ev.pointerId);PH.pd=span()};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up);
  el.addEventListener('wheel',ev=>{ev.preventDefault();PH.dist=clamp(PH.dist*Math.exp(ev.deltaY*.0012),7,170)},{passive:false});
  el.addEventListener('click',ev=>{const b=ev.target.closest('button');if(!b)return;if(b.dataset.p==='x')photoOff();else photoSave()});
  document.body.appendChild(el);PH.el=el}
function photoOff(){if(!PH.on)return;PH.on=false;window.__photo=0;PH.ptr.clear();if(PH.el)PH.el.remove();PH.el=null;const ui=$('ui');if(ui)ui.style.visibility='';camStep(0,true);openSet('pause')}
function photoSave(){try{const pr0=renderer.getPixelRatio(),pr=Math.max(pr0,Math.min(3,1100/Math.max(1,cw))),sc=pr/pr0,US=[SPRAY.mat.uniforms.uScale];if(XM.mat)US.push(XM.mat.uniforms.uScale);if(XM.snow)US.push(XM.snow.m.material.uniforms.uScale);if(LED)US.push(LED.material.uniforms.uScale);
    renderer.setPixelRatio(pr);for(const u of US)u.value*=sc;renderer.render(scene,camera);
    const src=renderer.domElement,c=document.createElement('canvas');c.width=src.width;c.height=src.height;const x=c.getContext('2d');x.drawImage(src,0,0);
    renderer.setPixelRatio(pr0);for(const u of US)u.value/=sc;
    const fs=Math.round(c.height*.02);x.font='700 '+fs+'px system-ui,-apple-system,sans-serif';x.textAlign='right';x.textBaseline='bottom';x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=fs*.45;x.fillStyle='rgba(255,255,255,.92)';x.fillText('Boğaz Taksi 3B',c.width-fs,c.height-fs*.9);
    c.toBlob(b=>{if(!b)return;let f=null;try{f=new File([b],'bogaz-taksi-3b.jpg',{type:'image/jpeg'})}catch(_){}
      if(f&&navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f],title:'Boğaz Taksi 3B'}).catch(()=>{});return}
      const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='bogaz-taksi-3b.jpg';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},800);toast(L2(['Fotoğraf kaydedildi','Photo saved']))},'image/jpeg',.92)}catch(err){console.error(err)}}
