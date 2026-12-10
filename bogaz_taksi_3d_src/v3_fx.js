/* ================= İskelede binen/inen yolcular + yılbaşı süsleri (2B'deki ile aynı zamanlama ve yerler) ================= */
const PPL={N:56,body:null,head:null,box:null,m:new THREE.Matrix4(),q:new THREE.Quaternion(),v:new THREE.Vector3(),s:new THREE.Vector3(),c:new THREE.Color()};
function buildPeople(){const N=PPL.N;
  PPL.body=new THREE.InstancedMesh(new THREE.CapsuleGeometry(.42,.85,3,8),new THREE.MeshLambertMaterial({color:'#ffffff'}),N);
  PPL.head=new THREE.InstancedMesh(new THREE.SphereGeometry(.36,8,6),new THREE.MeshLambertMaterial({color:'#f2c79b'}),N);
  PPL.box=new THREE.InstancedMesh(new THREE.BoxGeometry(1.3,1.1,1.3),new THREE.MeshLambertMaterial({color:'#b7793a'}),N);
  for(const m of[PPL.body,PPL.head,PPL.box]){m.count=0;m.frustumCulled=false;m.castShadow=SHADOWS;scene.add(m)}
  for(let i=0;i<N;i++)PPL.body.setColorAt(i,PPL.c.set('#ffffff'))}
function boardStep(){let nb=0,nc=0;const P=PPL,put=(mesh,n,x,y,z,s)=>{P.m.compose(P.v.set(x,y,z),P.q,P.s.set(s,s,s));mesh.setMatrixAt(n,P.m)};
  for(let i=BOARD.length-1;i>=0;i--){const q=BOARD[i];
    if(q.tx&&!q.off&&moored!==q.pi){if(!q.kt)q.kt=time;if(time-q.kt>.3){BOARD.splice(i,1);continue}} // tekne ayrıldıysa binemeyenler kaybolur
    if(q.seg&&time-q.t0>q.d){const L=Math.hypot(q.nx-q.x1,q.ny-q.y1);q.t0+=q.d;q.x0=q.x1;q.y0=q.y1;q.x1=q.nx;q.y1=q.ny;q.d=Math.max(.7,L/(q.v2||9));q.seg=0;q.mid=1}
    const tl=.25/q.d,u=(time-q.t0)/q.d;if(u>1+tl){BOARD.splice(i,1);continue}if(u<0)continue;
    const e=Math.min(1,u),x=q.x0+(q.x1-q.x0)*e,z=q.y0+(q.y1-q.y0)*e,fi=.3/q.d,al=(u<fi&&!q.mid?u/fi:u>1?Math.max(0,1-(u-1)/tl):1)*(q.kt?Math.max(0,1-(time-q.kt)/.3):1),s=al*1.55,
      hop=(q.off?q.seg:q.mid)?Math.sin(clamp(q.off?e:(e-.2)/.8,0,1)*Math.PI)*.7:0,y=1.75+Math.abs(Math.sin(time*8+i*1.3))*.16+hop; // iskelede yürür, tekneye (ya da vapura) adım atar
    if(q.c){if(nc<P.N)put(P.box,nc++,x,y+.6,z,s)}
    else if(nb<P.N){put(P.body,nb,x,y+.87*s,z,s);put(P.head,nb,x,y+1.95*s,z,s);P.body.setColorAt(nb,P.c.set(q.col));nb++}}
  P.body.count=P.head.count=nb;P.box.count=nc;
  if(nb){P.body.instanceMatrix.needsUpdate=P.head.instanceMatrix.needsUpdate=true;P.body.instanceColor.needsUpdate=true}if(nc)P.box.instanceMatrix.needsUpdate=true}

/* ---------- Yılbaşı (15 Aralık – 6 Ocak; ayarlardan açılıp kapanır): kar, ışıklar, çam ağaçları, Noel Baba ---------- */
const XM={on:null,built:false,snow:null,bulbs:[],mat:null,objs:[],santa:null,gifts:null,ships:new Map()};
const XLC=['#ef4444','#22c55e','#facc15','#38bdf8','#f472b6'];
function bulbPoints(P,C,PH,SZ){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('aPh',new THREE.Float32BufferAttribute(PH,1));
  g.setAttribute('aSz',new THREE.Float32BufferAttribute(SZ||PH.map(()=>1),1));return new THREE.Points(g,XM.mat)}
function xmBuild(){XM.built=true;const col=new THREE.Color();
  XM.mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uT:{value:0},uScale:{value:500},uNight:{value:0}},
    vertexShader:`attribute vec3 color;attribute float aPh,aSz;uniform float uT,uScale,uNight;varying vec3 vC;varying float vOn;void main(){float on=step(.3,fract(uT*.55+aPh));vOn=on;vC=color;vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp((1.1+uNight*on*1.3)*aSz*uScale/-mv.z,1.5,26.);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform float uNight;varying vec3 vC;varying float vOn;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float core=1.-smoothstep(.35-uNight*.15,.6,d);vec3 c=mix(vec3(.55),vC,vOn*.8+.2);gl_FragColor=vec4(c*(1.+uNight*vOn*.6),mix(.35,1.,vOn)*max(core,(1.-d)*uNight*vOn*.55));
      #include <colorspace_fragment>
    }`});
  const P=[],C=[],PH=[],add=(x,y,z,c,ph)=>{P.push(x,y,z);col.set(c);C.push(col.r,col.g,col.b);PH.push(ph)};
  // iskeleler: iki kenar boyunca ampuller
  PIERS.forEach((p,i)=>{const ox=-p.dx,oz=-p.dy;for(let k=0;k<7;k++){const s=k*((p.JL||26)-2)/6;for(const sg of[-1,1])add(p.x+ox*s-oz*sg*3.3,2.3,p.y+oz*s+ox*sg*3.3,XLC[(k+i)%5],((k+i)%2)*.5+sg*.02)}});
  // Kız Kulesi çelengi
  for(let k=0;k<16;k++){const a=k/16*TAU;add(KIZ.x+Math.cos(a)*12.5,3.2,KIZ.z+Math.sin(a)*12.5,XLC[k%5],(k%2)*.5)}
  // köprüler: korkuluk boyunca sarkan ışık zinciri; asma köprülerin kule tepesinde yıldız
  const K=Kit();
  BRS.forEach((b,bi)=>{const[x0,z0,x1,z1]=b.p,L=b.L,ux=(x1-x0)/L,uz=(z1-z0)/L,seg=Math.max(4,Math.round(L/14)),off=b.k==='s'?9.2:b.k==='m'?4.6:b.k==='g'?12.2:9.2,H=b.H;
    for(const sd of[-1,1])for(let k=0;k<=seg;k++){const s=L*k/seg;add(x0+ux*s-uz*sd*off,H+2.6,z0+uz*s+ux*sd*off,'#fff4c2',(k%4)*.25);
      if(k<seg){const s2=L*(k+.5)/seg;add(x0+ux*s2-uz*sd*off,H+1.5,z0+uz*s2+ux*sd*off,['#ef4444','#22c55e','#facc15'][(k+bi+(sd>0?1:0))%3],((k+bi)%3)/3)}}
    if(b.k==='s')for(const t of[8,L-8]){const TL=H+(b.y?66:44);K.add(new THREE.OctahedronGeometry(4.2),'#facc15',x0+ux*t,TL+6,z0+uz*t);
      for(let r=0;r<10;r++)for(const sd of[-1,1])add(x0+ux*t-uz*sd*8.6,H+6+r*3.6,z0+uz*t+ux*sd*8.6,['#ef4444','#22c55e','#facc15'][r%3],(r%3)/3)}});
  // çam ağaçları: iskelelerin yanında küçük, dört meydanda büyük
  const tree=(x,z,s)=>{const y=hgt(x,z)-.3;K.cyl(.5*s,.6*s,2.2*s,'#6b4423',x,y+1.1*s,z,6);
    [[3.7,4.6,1.8],[3,4.3,4.6],[2.2,4,7.2]].forEach(([r,h,o],n)=>{K.cone(r*s,h*s,'#166a3c',x,y+(o+h/2)*s,z,8);K.cone(r*.62*s,h*.5*s,'#f3f7f6',x,y+(o+h*.78)*s,z,8)});
    K.add(new THREE.OctahedronGeometry(.75*s),'#facc15',x,y+11.9*s,z);
    for(let k=0;k<10;k++){const a=k*2.4,hh=2.4+k*.82,r=(3.5-k*.3)*s*.9;add(x+Math.cos(a)*r,y+hh*s,z+Math.sin(a)*r,XLC[k%5],(k%3)/3)}};
  PIERS.forEach((p,i)=>{if(i%2)return;const side=i%4===0?1:-1,tx=p.x+p.dx*8-p.dy*20*side,tz=p.y+p.dy*8+p.dx*20*side;if(sdf(tx,tz)>3)tree(tx,tz,1)});
  for(const nm of['Kadıköy','Beşiktaş','Eminönü','Üsküdar']){const p=PIERS.find(z=>z.name===nm);if(!p)continue;const tx=p.x+p.dx*60,tz=p.y+p.dy*60;if(sdf(tx,tz)>4)tree(tx,tz,2.1)}
  const km=K.mesh();km.castShadow=SHADOWS;scene.add(km);XM.objs.push(km);
  const bp=bulbPoints(P,C,PH);bp.frustumCulled=false;scene.add(bp);XM.objs.push(bp);
  // kar: kameranın çevresinde yavaşça yağar
  {const N=ECO?260:TOUCH?520:800,pos=new Float32Array(N*3),g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));
    const m=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uScale:{value:500},opacity:{value:.85}},
      vertexShader:`uniform float uScale;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);gl_PointSize=clamp(.55*uScale/-mv.z,1.,7.);gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`uniform float opacity;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(1.,1.,1.,(1.-d*d)*opacity);}`}));m.frustumCulled=false;m.layers.set(1);scene.add(m);XM.objs.push(m);
    XM.snow={N,pos,g,m,p:Array.from({length:N},()=>({x:(Math.random()-.5)*180,y:Math.random()*90,z:(Math.random()-.5)*180,s:.6+Math.random()*.8,ph:Math.random()*TAU}))}}
  // Noel Baba: kızak + 5 geyik (önde kırmızı burunlu), şehrin üstünden uçar, evlerin üstüne hediye bırakır
  {const S=Kit(),deer=(x,z,lead)=>{S.box(5.2,2,1.8,'#8b5a2b',x,2,z);S.box(1.6,1.6,1.5,'#8b5a2b',x+3.2,3.6,z);for(const dx of[-1.8,1.8])S.box(.5,2.4,.5,'#3b2412',x+dx,0,z);
      for(const sg of[-1,1])S.box(.25,1.8,.25,'#d6b48a',x+3,5.2,z+sg*.5);if(lead)S.add(new THREE.SphereGeometry(.6,8,6),'#ef4444',x+4.3,3.5,z)};
    deer(13,-2.2,false);deer(13,2.2,false);deer(23,-2.2,false);deer(23,2.2,false);deer(33,0,true);S.box(30,.12,.12,'#facc15',16,2.6,0);
    S.box(11,3.2,5,'#c81e1e',-3,2.2,0);S.box(2,4.6,5,'#c81e1e',-8,3.2,0);S.box(13,.4,.5,'#d4a017',-3,-.2,-2.3);S.box(13,.4,.5,'#d4a017',-3,-.2,2.3);S.box(11.2,.5,5.2,'#facc15',-3,3.9,0);
    S.add(new THREE.SphereGeometry(2.4,8,6),'#7c4a1e',-6.5,5.4,0);S.box(1.5,1.5,1.5,'#22c55e',-6,7.6,-.8);S.box(1.3,1.3,1.3,'#3b82f6',-7.2,7.4,.9);
    S.add(new THREE.SphereGeometry(2,8,6),'#dc2626',-1.5,5.2,0);S.add(new THREE.SphereGeometry(1.2,8,6),'#fde0c8',-1.2,7.8,0);S.add(new THREE.SphereGeometry(1.05,8,6),'#ffffff',-.6,7.2,0);S.cone(1.2,2.4,'#dc2626',-1.4,9.6,0,8);S.add(new THREE.SphereGeometry(.5,6,5),'#ffffff',-1.4,10.9,0);
    const m=S.mesh();m.scale.setScalar(.8);m.visible=false;scene.add(m);XM.santa=m;
    XM.gifts=new THREE.InstancedMesh(new THREE.BoxGeometry(2.6,2.6,2.6),new THREE.MeshLambertMaterial({color:'#ffffff'}),40);XM.gifts.count=0;XM.gifts.frustumCulled=false;scene.add(XM.gifts);for(let i=0;i<40;i++)XM.gifts.setColorAt(i,col.set('#ffffff'))}
}
// karlı görünüm: arazi, çatılar ve ağaçlar beyaza çalar
function xmSnowLand(on){const W=new THREE.Color('#f4f7f8'),c=new THREE.Color();
  if(TERR.g){const a=TERR.g.attributes.color,b=TERR.base;for(let i=0;i<a.count;i++){const k=on?TERR.land[i]*.62:0;a.array[i*3]=b[i*3]+(W.r-b[i*3])*k;a.array[i*3+1]=b[i*3+1]+(W.g-b[i*3+1])*k;a.array[i*3+2]=b[i*3+2]+(W.b-b[i*3+2])*k}a.needsUpdate=true}
  for(const[m,b,k]of[[TOWN.roofs,TOWN.roofBase,.72],[TOWN.trees,TOWN.treeBase,.4]]){if(!m)continue;const a=m.instanceColor.array;for(let i=0;i<a.length;i+=3){const f=on?k:0;a[i]=b[i]+(W.r-b[i])*f;a[i+1]=b[i+1]+(W.g-b[i+1])*f;a[i+2]=b[i+2]+(W.b-b[i+2])*f}m.instanceColor.needsUpdate=true}}
function xmShipDeco(n,o){ // gemi süsleri: küpeşte ışıkları, direkten direğe sarkan ampuller, köprü üstünde geyik boynuzu, bacada Noel şapkası, pruvada çelenk ve kırmızı burun
  const g=new THREE.Group(),P=[],C=[],PH=[],SZ=[],col=new THREE.Color(),L=n.len,W=n.wid,hl=L/2,K=Kit(),t=n.type,BR='#7a4a22';
  const bulb=(x,y,z,k,sz)=>{P.push(x,y,z);col.set(XLC[k%5]);C.push(col.r,col.g,col.b);PH.push((k%3)/3);SZ.push(sz||1)};
  const str=(x0,y0,x1,y1,cnt,sag)=>{for(let k=0;k<=cnt;k++){const f=k/cnt;bulb(lerp(x0,x1,f),lerp(y0,y1,f)-Math.sin(f*Math.PI)*sag,0,k,.85)}};
  const antler=(x,y,zz,s)=>{for(const sg of[-1,1]){const rod=(len,dx,dy,dz,rx,rz)=>{const q=new THREE.CylinderGeometry(.09*s,.13*s,len*s,5);q.rotateZ(rz);q.rotateX(sg*rx);K.add(q,BR,x+dx*s,y+dy*s,sg*(zz+dz*s))};
      rod(2.2,0,1,.35,.35,0);rod(1.1,.45,1.7,.75,.2,-.75);rod(1,-.4,2,.9,.25,.8);rod(.8,.35,2.5,1.05,.5,-.5)}};
  const hat=(x,y,r)=>{const c=new THREE.ConeGeometry(r,r*2.1,10);c.rotateZ(-.22);K.add(c,'#d62828',x-.2*r,y+r*1.05,0);const br=new THREE.TorusGeometry(r*.98,r*.3,6,14);br.rotateX(Math.PI/2);K.add(br,'#ffffff',x,y+.15,0);K.add(new THREE.SphereGeometry(r*.36,8,6),'#ffffff',x-.62*r,y+r*2.05,0)};
  const wreath=(x,y,r)=>{const w=new THREE.TorusGeometry(r,r*.3,6,14);w.rotateY(Math.PI/2);K.add(w,'#1c7a43',x,y,0);K.box(.25,r*.5,r*.9,'#d62828',x+.1,y-r,0);for(let k=0;k<6;k++){const a=k/6*TAU+.4;K.add(new THREE.SphereGeometry(r*.14,6,5),'#d62828',x+.12,y+Math.sin(a)*r,Math.cos(a)*r)}};
  const yd=t==='ferry'?5.3:t==='tanker'?6.2:t==='sail'?2.3:t==='guard'?3.1:6.6,m=Math.max(10,Math.round(L/3.4));
  for(let k=0;k<m;k++){const a=k/m*TAU;bulb(Math.cos(a)*L*.46,yd+(t==='ferry'&&Math.cos(a)>.5?1.6:0),Math.sin(a)*W*.47,k)}
  let ny=6.5,nr=1.6;
  if(t==='ferry'){ny=6;nr=1.1;str(L*.37,18.2,L*.02,16.9,9,1.2);str(L*.02,16.9,-L*.1,13.6,4,.4);str(-L*.1,13.6,-hl+1.2,11.6,9,1.3);str(L*.37,18.2,hl-.4,7.7,6,.7);antler(L*.12,10.4,W*.2,1.5);hat(-L*.1,13,2.1);wreath(L*.2+.4,8.2,1.15)}
  else if(t==='tanker'){str(-hl+4.5,19.4,hl-8,14.4,24,3.2);str(hl-8,14.4,hl-1.5,7.2,4,.4);antler(-hl+10.5,16.1,W*.28,2.2);hat(-hl+4.5,19,2.3);wreath(-hl+13.7,11.5,1.7)}
  else if(t==='cruise'){str(hl-2,7.6,L*.2,13.6,6,.6);str(L*.2,13.6,-L*.16,16.8,7,.8);str(-L*.16,16.8,-hl+2,7.6,9,1.2);antler(L*.2,13.4,W*.28,1.8);hat(-L*.16,16.6,2.3)}
  else if(t==='guard'){ny=3.2;nr=.6;str(hl-1,3.4,0,8.6,4,.3);str(0,8.6,-hl+1,3.4,5,.4);antler(L*.08,6.3,W*.16,.9)}
  else{ny=2.4;nr=.5;str(hl-.5,2.6,-.6,L*1.05,7,.5);str(-.6,L*1.05,-hl+.5,2.6,6,.4)}
  g.add(bulbPoints(P,C,PH,SZ));const km=K.mesh();g.add(km);
  const nose=new THREE.Mesh(new THREE.SphereGeometry(nr,10,8),new THREE.MeshBasicMaterial({color:'#ef4444'}));nose.position.set(hl+nr*.5,ny,0);g.add(nose);return g}
function xmStep(dt,day){
  if(XMAS!==XM.on){XM.on=XMAS;document.documentElement.classList.toggle('xmas',!!XMAS);if(XMAS&&!XM.built)xmBuild();if(XM.built){for(const o of XM.objs)o.visible=XMAS;xmSnowLand(XMAS);if(!XMAS){XM.santa.visible=false;XM.gifts.count=0}}
    for(const[n,o]of NPCM)if(o.xm)o.xm.visible=XMAS}
  if(!XMAS)return;
  const U=XM.mat.uniforms;U.uT.value=still?0:time;U.uNight.value=clamp((day-.45)/.25,0,1);U.uScale.value=SPRAY.mat.uniforms.uScale.value;
  for(const[n,o]of NPCM){if(!o.xm){o.xm=xmShipDeco(n,o);o.m.add(o.xm)}}
  // kar
  const S=XM.snow;for(let i=0;i<S.N;i++){const p=S.p[i];p.y-=dt*(7+4*p.s);p.x+=Math.sin(time*.8+p.ph)*dt*3+WX.wx*dt*.4;p.z+=Math.cos(time*.6+p.ph)*dt*2+WX.wy*dt*.4;if(p.y<0){p.y+=90}
    if(p.x>90)p.x-=180;else if(p.x<-90)p.x+=180;if(p.z>90)p.z-=180;else if(p.z<-90)p.z+=180;S.pos[i*3]=cam3.x+p.x;S.pos[i*3+1]=p.y;S.pos[i*3+2]=cam3.z+p.z}
  S.g.attributes.position.needsUpdate=true;S.m.material.uniforms.opacity.value=.85*(1-(rp&&rp.e||0));S.m.material.uniforms.uScale.value=U.uScale.value;
  // Noel Baba ve hediyeler (durumu 2B kodu yönetir: SAN)
  const A=SAN.on,m=XM.santa;m.visible=!!A;if(A){const ang=Math.atan2(A.vy,A.vx);m.position.set(A.x,58+(still?0:Math.sin(time*6)*1.6),A.y);m.rotation.y=-ang}
  const G=XM.gifts,P=PPL;let n=0;for(const g of SAN.gifts){if(n>=40)break;const f=Math.min(1,g.t/.55),gy=hgt(g.x,g.y),h=(1-f*f)*56,a=g.t>7.5?Math.max(0,(9-g.t)/1.5):1,bb=f>=1?1+.25*Math.max(0,Math.sin((g.t-.55)*14))*Math.max(0,1-(g.t-.55)*2):1;
    P.q.setFromAxisAngle(P.v.set(0,1,0),f<1?g.t*6:0);P.m.compose(P.v.set(g.x,Math.max(gy,0)+1.4+h,g.y),P.q,P.s.set(a*bb,a/bb,a*bb));G.setMatrixAt(n,P.m);G.setColorAt(n,P.c.set(g.c));n++}
  P.q.identity();G.count=n;if(n){G.instanceMatrix.needsUpdate=true;G.instanceColor.needsUpdate=true}}
