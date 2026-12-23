/* ================= Yaşayan dünya (Aralık 2026): sahil ve köprü trafiği, Galata tramvayı, yayalar, balıkçılar, sokak lambaları, bağlı sandallar, martılar, dev bayraklar =================
   Hepsi örneklenmiş (tek çizimde çok nesne) ve yalnızca kameraya yakınken hesaplanır. */
const LIFE={cars:[],kinds:[],peds:[],boats:[],lamps:null,lampP:[],glow:null,tram:null,flags:[],on:!ECO};
const _lm=new THREE.Matrix4(),_lq=new THREE.Quaternion(),_lv=new THREE.Vector3(),_ls=new THREE.Vector3(),_le=new THREE.Euler(),_lc=new THREE.Color(),_lo={x:0,y:0,z:0,dx:1,dz:0};
function inst(geo,mat,cap,sh){const m=new THREE.InstancedMesh(geo,mat,cap);m.count=0;m.frustumCulled=false;m.castShadow=SHADOWS&&!!sh;m.receiveShadow=SHADOWS;m.layers.set(1);for(let i=0;i<cap;i++)m.setColorAt(i,_lc.set('#ffffff'));scene.add(m);return m}
/* araç: yandan görünüşü çizilip genişletilmiş gövde (çamurluk boşlukları, eğik camlar), koyu camlar, yuvarlak tekerlekler, farlar */
function carGeo(L,W,h,cb,opt={}){const k=TKit(),hl=L/2,ext=(pts,w,bev,c,t)=>{const s=new THREE.Shape();pts.forEach((p,i)=>s[i?'lineTo':'moveTo'](p[0],p[1]));s.closePath();const g=new THREE.ExtrudeGeometry(s,{depth:w-bev*2,bevelEnabled:bev>0,bevelThickness:bev,bevelSize:bev*.7,bevelSegments:1,curveSegments:4});g.translate(0,0,-w/2+bev);const q=g.index?g.toNonIndexed():g;crease(q,.6);k.add(q,c,0,0,0,t)};
  const wr=opt.bus?h*.17:h*.2,wx=opt.bus?[-hl*.55,hl*.62]:[-hl*.6,hl*.6];
  if(opt.bus){ext([[-hl,wr*.9],[hl,wr*.9],[hl+.05,h*.55],[hl-.12,h*1.02],[-hl,h*1.02]],W,.12,'#ffffff',1);k.box(L*.93,h*.34,W+.05,'#121c23',-.1,h*.7,0);k.box(.1,h*.42,W*.9,'#121c23',hl-.01,h*.68,0);for(let x=-hl*.8;x<hl*.85;x+=L*.13)k.box(.12,h*.36,W+.08,'#ffffff',x,h*.7,0,1);k.box(L*.5,h*.07,W*.7,'#d9dddd',-L*.08,h*1.05,0)}
  else{const y0=wr*.75;ext([[-hl*.98,y0],[hl*.96,y0],[hl,h*.34],[hl*.93,h*.5],[cb*.42,h*.62],[-cb*.62,h*.64],[-hl*.95,h*.6],[-hl,h*.42]],W,.14,'#ffffff',1);
    ext([[cb*.46,h*.6],[cb*.1,h*.97],[-cb*.42,h*.99],[-cb*.68,h*.62]],W*.84,.1,'#0f181e',0);ext([[cb*.12,h*.955],[cb*.04,h*1.02],[-cb*.36,h*1.03],[-cb*.45,h*.975]],W*.8,.06,'#ffffff',1);k.box(.09,h*.4,W*.86,'#ffffff',-cb*.13,h*.79,0,1)}
  for(const x of wx)for(const z of[-1,1]){k.cyl(wr*1.05,wr*1.05,.3,'#101315',x,wr,z*(W/2-.1),10,0,Math.PI/2);k.cyl(wr*.58,wr*.58,.06,'#a9afb2',x,wr,z*(W/2+.06),8,0,Math.PI/2)}
  for(const z of[-W*.36,W*.36]){k.box(.1,h*.09,.4,'#fff7dc',hl+(opt.bus?.03:-.04),h*(opt.bus?.3:.44),z);k.box(.1,h*.09,.4,'#a51717',-hl,h*(opt.bus?.3:.5),z)}k.box(.06,h*.08,.6,'#e8e8e4',hl+.02,h*.26,0);
  if(opt.taxi)k.box(.4,.2,.85,'#fffbe0',-L*.02,h*1.1,0);return k.geo()}
function buildLife(){
  buildGulls3();buildFlags();if(!LIFE.on)return;const T=TOUCH;
  // yollar: sahil yolları + köprüler
  const R=ROADS3.slice();BRS.forEach(b=>{if(b.k==='m')return;const[x0,z0,x1,z1]=b.p,l=b.L,ux=(x1-x0)/l,uz=(z1-z0)/l,ext=b.k==='s'?88:21,p=[];for(let s=-ext;s<=l+ext+.1;s+=(l+2*ext)/24)p.push({x:x0+ux*s,y:b.H+(b.k==='s'?1.15:1.25),z:z0+uz*s});R.push(mkRoad(p,b.k==='s'?2.3:3.4,{br:b.k,lanes:b.k==='s'?2:1}))});
  const CC=['#e9e9e5','#dcdcd8','#1c2023','#767d82','#a4a9ac','#6e2024','#24395a','#33403a','#a99a80'],BC=['#c8202b','#f2b705','#1f7fb5'];
  LIFE.kinds=[{m:inst(carGeo(5.2,2.2,1.85,2.7),GLOSSMAT,T?90:150,0),n:0},{m:inst(carGeo(5.2,2.2,1.85,2.7,{taxi:1}),GLOSSMAT,T?30:50,0),n:0},{m:inst(carGeo(11.5,2.8,3.3,0,{bus:1}),GLOSSMAT,T?16:26,0),n:0}];
  R.forEach((r,ri)=>{const ln=r.lanes||1,gap=r.br==='s'?(T?26:19):r.br?24:34;for(const dir of[1,-1])for(let k=0;k<ln;k++){const n=Math.floor(r.len/gap),v=(r.br==='s'?19:12)*(1+k*.18)*(.92+hsh(ri,dir+k)*.16);
        for(let i=0;i<n;i++){const h=hsh(i*3+k,ri*7+dir);if(h<.16)continue;const q=hsh(i,ri+k*5+dir*3),kd=q<.72?0:q<.9?1:2;LIFE.cars.push({r,s:(i+h*.35)*(r.len/n),v,dir,o:r.w+k*3.5,kd,c:new THREE.Color(kd===1?'#f2b705':kd===2?BC[(h*97|0)%3]:CC[(h*131|0)%CC.length]),h})}}});
  // Galata tramvayı
  {const b=BRS.find(q=>q.k==='g');if(b){const k=TKit();for(let i=0;i<3;i++){const x=-9.4+i*9.4;k.box(9,2.9,2.7,'#f4f5f4',x,1.95,0);k.box(9.05,.6,2.75,'#c8202b',x,.9,0);k.box(7.8,1.1,2.8,'#1d2b36',x,2.35,0);k.box(5,.3,1.6,'#9aa3a8',x,3.5,0)}k.box(.1,1.1,1.8,'#1d2b36',14,2.4,0);k.box(.1,1.1,1.8,'#1d2b36',-14,2.4,0);
      const m=new THREE.Mesh(k.geo(),TINTMAT);m.castShadow=SHADOWS;scene.add(m);const[x0,z0,x1,z1]=b.p,l=b.L;LIFE.tram={m,x0,z0,ux:(x1-x0)/l,uz:(z1-z0)/l,l,H:b.H+1.2,a:Math.atan2(z1-z0,x1-x0)}}}
  // yaya, şemsiye
  {const g=figGeo({walk:1});g.scale(1.45,1.45,1.45);LIFE.ped=inst(g,TINTMAT,T?60:110,0);
   const u=TKit();{const g=new THREE.ConeGeometry(1.35,.6,8,1,true);u.add(g,'#ffffff',0,3.75,0,1);const g2=new THREE.ConeGeometry(1.34,.59,8,1,true);g2.scale(-1,1,1);u.add(g2,'#b8b8b8',0,3.74,0,1)}u.box(.06,1.6,.06,'#33393e',0,3,0);const ug=u.geo();ug.scale(.82,.82,.82);LIFE.umb=inst(ug,TINTMAT,T?60:110,0)}
  // kıyı donatısı
  const FI=[],BE=[],LP=[],LPM=[],PG=[],CL=['#4a6a7d','#7a4a47','#4f6454','#a8834a','#565a78','#8a8f96','#9c5f4c','#33373d'],UPV=new THREE.Vector3(0,1,0),mat=(x,y,z,a,s=1)=>new THREE.Matrix4().compose(new THREE.Vector3(x,y,z),new THREE.Quaternion().setFromAxisAngle(UPV,a),new THREE.Vector3(s,s,s));
  for(const S of SHORE){const Q=S.pts;let nl=0,nf=0,nb=0,np=0,nm=0;for(let i=2;i<Q.length-2;i++){const p=Q[i];if(p.k==='n'||p.w<.95)continue;const yq=p.k==='y'?1.7:2.1,a=Math.atan2(p.nz,-p.nx),h=hsh(p.x*.7,p.z*.9); // a: yerel +x denize bakar
      if(p.k!=='y'){if(p.s>=nl){nl=p.s+23;const o=p.k==='r'?p.ri-.7:3.4,x=p.x+p.nx*o,z=p.z+p.nz*o,y=p.k==='r'?p.yr:yq;LPM.push({x,z,m:mat(x,y,z,a)});LP.push(x-p.nx*1.5,y+7.6,z-p.nz*1.5)}
        if(p.s>=nf){nf=p.s+16+h*52;const n=1+((h*37)|0)%3;for(let k=0;k<n;k++){const u=(k-(n-1)/2)*3,x=p.x+p.nx*1.5-p.nz*u,z=p.z+p.nz*1.5+p.nx*u;FI.push({x,z,m:mat(x,yq,z,a+(hsh(h,k)-.5)*.5),c:new THREE.Color(CL[(hsh(k,h)*8)|0])})}}
        if(p.s>=nb&&p.b<.3){nb=p.s+31;const o=p.k==='r'?p.ri*.55:4,x=p.x+p.nx*o,z=p.z+p.nz*o;BE.push({x,z,m:mat(x,yq,z,a)})}
        if(p.s>=np){np=p.s+(p.b>.2?9:21);LIFE.peds.push({q:Q,s:p.s+h*8,i0:i,v:(h<.5?-1:1)*(2.1+h*1.6),o:1.8+hsh(h,3)*Math.max(1.6,(p.k==='r'?p.ri:8)-4.2),c:new THREE.Color(CL[(h*83|0)%8]),u:new THREE.Color(['#1d2430','#a4252a','#22487a','#2f6b4a','#5b4a8a'][(h*61|0)%5]),h})}}
      if(p.s>=nm&&p.b<.02){nm=p.s+(p.k==='y'?17+h*22:34+h*60);if(!BRS.some(b=>Math.hypot(b.p[0]-p.x,b.p[1]-p.z)<26||Math.hypot(b.p[2]-p.x,b.p[3]-p.z)<26))LIFE.boats.push({x:p.x-p.nx*2.5,z:p.z-p.nz*2.5,a:a+Math.PI/2*(h<.5?1:-1),k:h<.62?0:1,c:new THREE.Color(['#eceae2','#3f6f93','#a13a30','#35705a','#c79a3a','#e6e3d8'][(h*71|0)%6]),h})}}}
  PIERS.forEach((p,i)=>{const ox=-p.dx,oz=-p.dy,J=p.JL||26;for(const[s,z]of[[J,3],[J,-3],[J*.6,3],[J*.8,-3]])if(hsh(i,s+z)<.5)PG.push({x:p.x+ox*s-oz*z,z:p.y+oz*s+ox*z,m:mat(p.x+ox*s-oz*z,2.2,p.y+oz*s+ox*z,hsh(i,z)*6)})});
  {const b=BRS.find(q=>q.k==='g');if(b){const[x0,z0,x1,z1]=b.p,l=b.L,ux=(x1-x0)/l,uz=(z1-z0)/l;for(let s=6;s<l-4;s+=3.4)for(const sd of[-1,1]){if(hsh(s,sd)<.22)continue;const o=11.2*sd,x=x0+ux*s-uz*o,z=z0+uz*s+ux*o;FI.push({x,z,m:mat(x,b.H+1.2,z,-Math.atan2(ux*sd,-uz*sd)+(hsh(s,sd+4)-.5)*.4),c:new THREE.Color(CL[(hsh(s,sd+2)*8)|0])})}}} // Galata Köprüsü'nün balıkçıları
  {const k=TKit();k.cyl(.13,.2,7.4,'#2b3238',0,3.7,0,6);k.box(1.7,.12,.12,'#2b3238',.8,7.4,0);k.box(.8,.2,.42,'#fff1cf',1.5,7.3,0);k.cyl(.32,.36,.5,'#2b3238',0,.25,0,6);nearSet(k.geo(),TINTMAT,LPM,T?200:280,T?70:130)}
  {const k=TKit();k.cyl(.02,.04,6.2,'#4a3626',2.75,3.55,0,5,0,0,0,-.92);k.box(.015,4.4,.015,'#dfe6ea',5.2,3.1,0);k.cyl(.27,.22,.46,'#3f6c94',-.3,.23,.75,9);const a=figGeo({hat:1,hatC:'#2b3a55',helm:1});a.scale(1.45,1.45,1.45);const b=k.geo(),g=new THREE.BufferGeometry();
   for(const n of['position','normal','color','aTint']){const A=a.attributes[n],B=b.attributes[n],r=new Float32Array(A.array.length+B.array.length);r.set(A.array);r.set(B.array,A.array.length);g.setAttribute(n,new THREE.BufferAttribute(r,A.itemSize))}nearSet(g,TINTMAT,FI,T?130:190,T?60:120)}
  {const k=TKit();k.box(.9,.12,3.2,'#8a6a48',0,.85,0);k.box(.12,.7,3.2,'#8a6a48',.45,1.35,0,0,0,0,-.16);for(const z of[-1.3,1.3])k.box(.8,.85,.12,'#33393e',0,.42,z);nearSet(k.geo(),TINTMAT,BE,T?130:190,60)}
  {const g=gullGeo(true);nearSet(g,TINTMAT,PG,T?120:170,40)}
  if(LP.length){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(LP,3));const p=new THREE.Points(g,new THREE.PointsMaterial({color:'#ffc777',size:7.5,sizeAttenuation:true,map:glowTex(),transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));p.frustumCulled=false;p.visible=false;scene.add(p);LIFE.lamps=p}
  {const n=T?140:230,g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));g.setAttribute('color',new THREE.BufferAttribute(new Float32Array(n*3),3));const p=new THREE.Points(g,new THREE.PointsMaterial({size:3.4,vertexColors:true,sizeAttenuation:true,map:glowTex(),transparent:true,opacity:0,depthWrite:false,blending:THREE.AdditiveBlending}));p.frustumCulled=false;p.visible=false;scene.add(p);LIFE.glow={p,n,g}}
  // bağlı sandallar
  {const mk=(L,W,big)=>{const K=TKit(),add=(geo,c,x=0,y=0,z=0)=>{const g=geo.index?geo.toNonIndexed():geo;crease(g);K.add(g,c,x,y,z,c==='#ffffff'?1:0)};
    shipHull(add,L,W,{dk:big?1.15:.75,rise:big?.8:.5,draft:.4,b0:-.1,stem:.78,s0:.8,ns:20,deckDrop:big?.3:.42},big?[[()=>-.45,()=>.12,'#5b2a24',1],[()=>.12,yt=>yt-.28,'#ffffff',3],[yt=>yt-.28,yt=>yt-.06,'#efece2',1],[yt=>yt-.06,yt=>yt,'#7d5c3c',1]]:[[()=>-.45,yt=>yt-.1,'#ffffff',3],[yt=>yt-.1,yt=>yt,'#8a6a48',1]],big?'#a08a6c':'#8b7354');
    if(big){const c='#eeeae0',x0=L*.05;K.box(L*.27,1.35,W*.6,c,x0,1.6,0);K.box(L*.3,.12,W*.7,'#ffffff',x0-.1,2.34,0,1);for(const z of[-1,1])for(const x of[-.65,.35])K.box(.72,.55,.05,'#16222b',x0+x,1.95,z*W*.302);for(const z of[-.46,.46])K.box(.05,.58,.72,'#16222b',x0+L*.136,1.95,z);K.box(1.1,.75,1.1,'#8f8674',-L*.24,1.15,0);K.cyl(.045,.06,2.6,'#cfd2d0',x0-.6,3.6,0,5);for(const z of[-1,1])for(const x of[-L*.3,-L*.02,L*.22])K.sph(.2,'#e9e6dc',x,.75,z*W*.5,0,6,5);for(const z of[-1,1])K.box(L*.36,.08,.08,'#7d5c3c',-L*.28,1.5,z*W*.44)}
    else{for(const x of[-L*.24,L*.02,L*.2])K.box(.36,.09,W*.74,'#8a6a48',x,.62,0);K.cyl(.13,.16,.75,'#22292e',-L*.49,.75,0,7);K.box(.34,.4,.34,'#2c3439',-L*.49,1.1,0);for(const z of[-.35,.4])K.cyl(.035,.035,L*.55,'#a98558',-.1,.72,z,5,0,0,0,Math.PI/2)}return K.geo()};
    LIFE.bm=[inst(mk(6.4,2.2,0),TINTMAT,T?26:44,0),inst(mk(9,2.9,1),TINTMAT,T?16:28,0)]}}

/* ---------- martılar: gövde, iki parçalı kanat (iç bölüm + siyah uçlu dış bölüm), kuyruk. Kanat ekran kartında bükülür ---------- */
function gullGeo(perched){const k=TKit();{const g=new THREE.SphereGeometry(1,9,6);g.scale(1.02,.34,.33);k.add(g,'#f6f7f6',0,0,0)}{const g=new THREE.SphereGeometry(.25,8,6);k.add(g,'#fbfbfa',.98,.17,0)}{const g=new THREE.ConeGeometry(.085,.36,5);k.add(g,'#e9a824',1.34,.13,0,0,0,0,-Math.PI/2)}for(const z of[-.17,.17])k.box(.06,.06,.05,'#15181a',1.1,.24,z);
  {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-.8,.04,-.16,-1.55,.02,-.34,-1.55,.02,.34,-.8,.04,-.16,-1.55,.02,.34,-.8,.04,.16],3));g.computeVertexNormals();k.add(g,'#f3f4f4')}
  if(perched){for(const s of[-1,1]){const g=new THREE.SphereGeometry(1,7,5);g.scale(.86,.24,.12);k.add(g,'#b4bec6',-.22,.1,s*.27,0,0,0,-.08);k.box(.55,.07,.08,'#24292d',-1.05,.12,s*.2)}for(const z of[-.12,.12])k.box(.05,.5,.05,'#e9a824',.05,-.5,z);const g=k.geo();g.scale(.62,.62,.62);g.translate(0,.5,0);return g}
  const P=[],C=[],W=[],q=(a,b,c,d,c0,c1)=>{for(const[v,cl]of[[a,c0],[b,c1],[c,c0],[b,c1],[d,c1],[c,c0]]){P.push(v[0],.08,v[1]);_lc.set(cl);C.push(_lc.r,_lc.g,_lc.b);W.push(v[1])}};
  for(const s of[-1,1]){q([.42,.2*s],[.62,1.6*s],[-.38,.2*s],[-.2,1.6*s],'#c2cbd1','#aeb9c1');q([.62,1.6*s],[.22,2.7*s],[-.2,1.6*s],[-.3,2.7*s],'#aeb9c1','#99a5ae');q([.22,2.7*s],[-.42,3.5*s],[-.3,2.7*s],[-.62,3.45*s],'#2a2f33','#15181a')}
  const b=k.geo(),n0=b.attributes.position.count,n=n0+P.length/3,pos=new Float32Array(n*3),col=new Float32Array(n*3),nor=new Float32Array(n*3),wg=new Float32Array(n);pos.set(b.attributes.position.array);pos.set(P,n0*3);col.set(b.attributes.color.array);col.set(C,n0*3);nor.set(b.attributes.normal.array);for(let i=n0;i<n;i++)nor[i*3+1]=1;wg.set(W,n0);
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('color',new THREE.BufferAttribute(col,3));g.setAttribute('normal',new THREE.BufferAttribute(nor,3));g.setAttribute('aTint',new THREE.BufferAttribute(new Float32Array(n),1));g.setAttribute('aW',new THREE.BufferAttribute(wg,1));return g}
/* uçan martılar: gerçek martı modeli (v3_gull_data.js; proje notu claude/marti-modeli.md). Yakındakiler ayrıntılı kopyayla, uzaktakiler hafif kopyayla çizilir.
   Kanat çırpma (omuz ve bilek açısı, her martıya ayrı) ve kanat/kuyruk renk düzeltmesi ekran kartında yapılır; modelde iskelet yok. Tünemiş martılar eski yalın modelle kalır (gullGeo). */
const GUL={m:null,m2:null,n:0,n2:0,cap:0,cap2:0,f:null,f2:null,S:7,R2:0};
function gullModel(d){const b=s=>{const r=atob(s),a=new Uint8Array(r.length);for(let i=0;i<r.length;i++)a[i]=r.charCodeAt(i);return a.buffer},p=new Int16Array(b(d.p)),n=new Int8Array(b(d.n)),u=new Uint16Array(b(d.u)),P=new Float32Array(p.length),N=new Float32Array(n.length),U=new Float32Array(u.length);
  for(let i=0;i<p.length;i++)P[i]=p[i]/65534;for(let i=0;i<n.length;i++)N[i]=n[i]/127;for(let i=0;i<u.length;i++)U[i]=u[i]/65535;
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(N,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));g.setIndex(new THREE.BufferAttribute(new Uint16Array(b(d.i)),1));return g}
function buildGulls3(){const tex=new THREE.Texture();tex.flipY=false;tex.colorSpace=THREE.SRGBColorSpace;tex.anisotropy=4;const im=new Image();im.onload=()=>{tex.image=im;tex.needsUpdate=true};im.src=GULLD.t;
  const M=envMat(new THREE.MeshLambertMaterial({color:'#ffffff',map:tex,side:THREE.DoubleSide}),{snow:0,fac:3,
    vpars:`attribute vec2 aFl;varying vec3 vO;varying vec3 vON;
      vec2 grt(vec2 p,vec2 c,float a){p-=c;float k=cos(a),n=sin(a);return c+vec2(p.x*k-p.y*n,p.x*n+p.y*k);}
      void gwing(inout vec3 p,inout vec3 n){float sd=p.z<0.?-1.:1.,z=abs(p.z);vec2 q=vec2(z,p.y),m=vec2(n.z*sd,n.y);float b=aFl.y*smoothstep(.17,.31,z),a=aFl.x*smoothstep(.03,.105,z);
        q=grt(q,vec2(.23,.02),b);m=grt(m,vec2(0.),b);q=grt(q,vec2(.05,.02),a);m=grt(m,vec2(0.),a);p=vec3(p.x,q.y,q.x*sd);n=vec3(n.x,m.y,m.x*sd);}`,
    vmain:'transformed=gp;',fpars:'varying vec3 vO;varying vec3 vON;',
    fmain:`{vec3 c=diffuseColor.rgb;float z=abs(vO.z),up=smoothstep(-.05,.35,vON.y),l=dot(c,vec3(.3,.59,.11));
        float w=smoothstep(.055,.10,z)*up;vec3 grey=vec3(.31,.34,.385)*(.72+.62*l);c=mix(c,grey,w*.8);
        float edge=.362+.055*smoothstep(.0,.12,vO.x)+.012*sin(vO.x*160.),tip=smoothstep(edge,edge+.02,z);
        float spot=2.-smoothstep(.007,.013,length(vec2(vO.x-.142,z-.478)))-smoothstep(.005,.009,length(vec2(vO.x-.118,z-.452)));
        c=mix(c,mix(vec3(.018,.019,.022),vec3(.85),clamp(spot,0.,1.)),tip*up);
        float tail=(1.-smoothstep(-.17,-.135,vO.x))*(1.-smoothstep(.115,.14,z))*step(-.2,vON.y);c=mix(c,vec3(.80,.81,.82)*(.72+.45*sqrt(l)),tail*.85);
        diffuseColor.rgb=c;evE+=c*uSkyC*.24*(1.-smoothstep(-.5,.35,evN.y));}`}); // son satır: denizden yansıyan ışık, kanat altı kararmasın
  const ob=M.onBeforeCompile;M.onBeforeCompile=s=>{ob(s);s.vertexShader=s.vertexShader.replace('#include <beginnormal_vertex>','vec3 gp=position,objectNormal=normal;vO=position;vON=normal;gwing(gp,objectNormal);')};M.customProgramCacheKey=()=>'env|gull3';
  const mk=(d,cap)=>{const g=gullModel(d),f=new THREE.InstancedBufferAttribute(new Float32Array(cap*2),2);f.setUsage(THREE.DynamicDrawUsage);g.setAttribute('aFl',f);return[inst(g,M,cap,0),f]};
  GUL.cap=TOUCH?60:96;GUL.cap2=TOUCH?10:16;GUL.R2=Math.pow(TOUCH?55:75,2);[GUL.m,GUL.f]=mk(GULLD.f,GUL.cap);[GUL.m2,GUL.f2]=mk(GULLD.n,GUL.cap2)}
// y, yön, yatış, ölçek; ph: evre, act: kanat çırpma isteği (0 süzülür, 1 çırpar). Saniyede yaklaşık 2 çırpış
function gullPut(x,y,z,yawA,rl,sc,ph,act){if(!GUL.m)return;const dx=x-camera.position.x,dy=y-camera.position.y,dz=z-camera.position.z,near=dx*dx+dy*dy+dz*dz<GUL.R2&&GUL.n2<GUL.cap2;if(!near&&GUL.n>=GUL.cap)return;
  const M=near?GUL.m2:GUL.m,F=near?GUL.f2:GUL.f,i=near?GUL.n2++:GUL.n++,b=clamp(act+Math.sin(time*.55+ph*3)*.9-.15,0,1),w=time*(12.5+Math.sin(ph)*1.5)+ph*5,a=b*b,s=sc*GUL.S;
  _le.set(rl,yawA,Math.sin(time*.8+ph)*.06*(1-a),'YXZ');_lq.setFromEuler(_le);_lm.compose(_lv.set(x,y-a*.028*s*Math.sin(w-.25),z),_lq,_ls.set(s,s,s));M.setMatrixAt(i,_lm);
  F.setXY(i,.07+a*(.10+.50*Math.sin(w)),-.05+a*(-.16+.34*Math.sin(w-1.15)))}
function gullsDone(){if(!GUL.m)return;for(const[M,F,n]of[[GUL.m,GUL.f,GUL.n],[GUL.m2,GUL.f2,GUL.n2]]){M.count=n;M.visible=n>0;if(n){M.instanceMatrix.needsUpdate=true;F.needsUpdate=true}}GUL.n=GUL.n2=0}
function gullsStep(dt,day){const gk=still||day>=.85||WFX.storm>.5?0:1-Math.max(0,day-.45);if(gk>0)GULLS.forEach((g,i)=>{let gx,gy,sp=g.spd||.3;
    if(g.mode===1){gx=g.x+Math.sin(time*sp+g.p)*g.rx;gy=g.y+Math.sin(2*time*sp+g.p)*g.ry*.55}
    else if(g.mode===2){const t2=(time*sp*42+g.p*200);gx=g.x+Math.sin(t2*.02+g.p)*g.rx*.4;gy=g.y+((t2*g.dir)%400+400)%400-200}
    else if(g.mode===3){gx=g.x+Math.cos(time*sp*.55+g.p)*g.rx*1.3;gy=g.y+Math.sin(time*sp*.55+g.p)*g.ry*1.3}
    else{gx=g.x+Math.cos(time*sp+g.p)*g.rx;gy=g.y+Math.sin(time*sp*.85+g.p)*g.ry}
    const px=g.px3==null?gx:g.px3,py=g.py3==null?gy:g.py3;g.px3=gx;g.py3=gy;const mv=Math.hypot(gx-px,gy-py);if(mv>.004&&mv<20){const w=Math.atan2(gy-py,gx-px);let d=w-(g.h3==null?w:g.h3);d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;g.h3=(g.h3==null?w:g.h3)+d*Math.min(1,dt*3);g.rl=(g.rl||0)+(clamp(d*6,-.6,.6)-(g.rl||0))*Math.min(1,dt*2)}
    const d=Math.hypot(gx-cam3.x,gy-cam3.z);if(d>520)return;gullPut(gx,15+g.s*9+Math.sin(time*.6+g.p)*2.4,gy,-(g.h3||0),g.rl||0,.85+g.s*.35,g.p,.25)});
  // vapurların peşindeki martılar: yolcular simit atar
  if(day<.75&&WFX.storm<.3)for(const n of NPCS){if(n.type!=='ferry'||n.wait>0)continue;const d=Math.hypot(n.x-cam3.x,n.y-cam3.z);if(d>340)continue;const o=NPCM.get(n),a=o&&o.ra!=null?o.ra:n.a,ca=Math.cos(a),sa=Math.sin(a);
      for(let i=0;i<(TOUCH?4:7);i++){const ph=i*2.1+n.len+(n.pa||0),bk=n.len*.32+4+i*2.6+Math.sin(time*.45+ph)*4,sd=Math.sin(time*.6+ph)*9+(i%2?4:-4),y=11.5+(i%3)*2+Math.sin(time*.9+ph)*1.8;gullPut(n.x-ca*bk-sa*sd,y,n.y-sa*bk+ca*sd,-(a+Math.cos(time*.6+ph)*.3),Math.cos(time*.6+ph)*-.35,.9,ph,.55)}}}

/* dev Türk bayrakları: Çamlıca ve Ulus tepesinde, rüzgârla dalgalanır */
function buildFlags(){const t=canvasTex(384,256,x=>{x.fillStyle='#e30a17';x.fillRect(0,0,384,256);x.fillStyle='#fff';x.beginPath();x.arc(132,128,64,0,TAU);x.fill();x.fillStyle='#e30a17';x.beginPath();x.arc(149,128,51,0,TAU);x.fill();x.fillStyle='#fff';x.beginPath();for(let i=0;i<10;i++){const a=Math.PI+i*Math.PI/5,r=i%2?12.4:32;x[i?'lineTo':'moveTo'](218+Math.cos(a)*r,128+Math.sin(a)*r)}x.closePath();x.fill()});
  const mt=envMat(new THREE.MeshLambertMaterial({map:t,side:THREE.DoubleSide,color:'#ffffff'}),{snow:0,fac:3,vmain:`{float u=position.x/20.;transformed.z+=sin(u*7.-uEvT*(3.2+uWindA.z*3.))*u*(1.1+uWindA.z*1.4);transformed.y-=u*u*(2.6-min(uWindA.z,1.)*2.2);}`});
  for(const[x,z,h]of[[1452,2205,54],[1068,1690,42]]){if(sdf(x,z)<20)continue;const y=hgt(x,z),K=Kit();K.cyl(.35,.7,h,'#e8ebec',0,h/2,0,8);K.add(new THREE.SphereGeometry(.8,8,6),'#e2b84a',0,h+.6,0);const p=K.mesh();p.position.set(x,y,z);scene.add(p);
    const g=new THREE.PlaneGeometry(20,13,18,6);g.translate(10.4,0,0);const f=new THREE.Mesh(g,mt);f.position.set(x,y+h-7,z);scene.add(f);LIFE.flags.push(f)}}

function lifeStep(dt,day){
  if(!LIFE.on){gullsStep(dt,day);gullsDone();return}
  const night=clamp((day-.5)/.25,0,1),cx=cam3.x,cz=cam3.z,D=dt,RC=(TOUCH?300:400)*NEAR3.k,G=LIFE.glow;let gn=0;const gp=G.g.attributes.position.array,gc=G.g.attributes.color.array;
  for(const k of LIFE.kinds)k.n=0;
  for(const c of LIFE.cars){const r=c.r;c.s+=c.v*D*(1-.25*WFX.storm-.2*WFX.snow);if(c.s>r.len)c.s-=r.len;if(night>.5&&c.h<.36)continue;const s=c.dir>0?c.s:r.len-c.s,p0=r.p[clamp(Math.floor(s/r.len*(r.p.length-1)),0,r.p.length-1)];
    if(Math.abs(p0.x-cx)>RC||Math.abs(p0.z-cz)>RC)continue;const o=roadAt(r,s,_lo),dx=o.dx*c.dir,dz=o.dz*c.dir,x=o.x-dz*c.o,z=o.z+dx*c.o,k=LIFE.kinds[c.kd];if(k.n>=k.m.instanceMatrix.count)continue;
    const e=clamp(Math.min(s,r.len-s)/9,0,1);_lq.setFromAxisAngle(_lv.set(0,1,0),-Math.atan2(dz,dx));_lm.compose(_lv.set(x,o.y,z),_lq,_ls.set(e,e,e));k.m.setMatrixAt(k.n,_lm);k.m.setColorAt(k.n,c.c);k.n++;
    if(night>.02&&gn<G.n&&e>.5){const f=(cx-x)*dx+(cz-z)*dz>0?1:-1,L=c.kd===2?5.9:2.9;gp[gn*3]=x+dx*L*f;gp[gn*3+1]=o.y+1;gp[gn*3+2]=z+dz*L*f;if(f>0){gc[gn*3]=1;gc[gn*3+1]=.86;gc[gn*3+2]=.62}else{gc[gn*3]=.9;gc[gn*3+1]=.09;gc[gn*3+2]=.05}gn++}}
  for(const k of LIFE.kinds){k.m.count=k.n;k.m.visible=k.n>0;if(k.n){k.m.instanceMatrix.needsUpdate=true;k.m.instanceColor.needsUpdate=true}}
  G.p.visible=night>.02&&gn>0;G.p.material.opacity=night;G.g.setDrawRange(0,gn);if(gn){G.g.attributes.position.needsUpdate=true;G.g.attributes.color.needsUpdate=true}
  if(LIFE.lamps){LIFE.lamps.visible=night>.02;LIFE.lamps.material.opacity=night*.95}
  if(LIFE.tram){const T=LIFE.tram,per=30,q=time%per,dr=Math.floor(time/per)%2?-1:1,on=q<17;T.m.visible=on;if(on){const u=q/17,s=lerp(-18,T.l+18,dr>0?u:1-u),e=clamp(Math.min(s+20,T.l+20-s)/8,.01,1);T.m.position.set(T.x0+T.ux*s,T.H,T.z0+T.uz*s);T.m.rotation.y=-T.a;T.m.scale.setScalar(e)}}
  // yayalar
  {const P=LIFE.ped,U=LIFE.umb,R=(TOUCH?130:185)*NEAR3.k,wet=WFX.rain>.25||WFX.snow>.4,few=(wet?.55:1)*(1-night*.45);let n=0;
    for(const w of LIFE.peds){if(w.h>few)continue;const Q=w.q;let i=w.i0;if(Math.abs(Q[i].x-cx)>R+80||Math.abs(Q[i].z-cz)>R+80)continue;w.s+=w.v*D*(wet?1.35:1);
      while(i<Q.length-2&&Q[i+1].s<w.s)i++;while(i>0&&Q[i].s>w.s)i--;w.i0=i;const a=Q[i],b=Q[i+1];if(a.k==='n'||a.k==='y'||b.k!==a.k||a.w<.6||b.w<.6||i<2||i>Q.length-4){w.v=-w.v;w.s+=w.v*.6;continue}
      const t=clamp((w.s-a.s)/((b.s-a.s)||1),0,1),oo=w.o,x=lerp(a.x+a.nx*oo,b.x+b.nx*oo,t),z=lerp(a.z+a.nz*oo,b.z+b.nz*oo,t);if(Math.hypot(x-cx,z-cz)>R||n>=P.instanceMatrix.count)continue;
      const dx=(b.x-a.x)*Math.sign(w.v),dz=(b.z-a.z)*Math.sign(w.v),st2=time*Math.abs(w.v)*2.6+w.h*20;_le.set(Math.sin(st2)*.05,-Math.atan2(dz,dx),0,'YXZ');_lq.setFromEuler(_le);const y=a.k==='r'&&oo>a.ri*.55?lerp(2.1,a.yr,clamp((oo-a.ri*.55)/(a.ri*.45),0,1)):2.1;
      _lm.compose(_lv.set(x,y+Math.abs(Math.sin(st2))*.14,z),_lq,_ls.setScalar(.92+w.h*.16));P.setMatrixAt(n,_lm);P.setColorAt(n,w.c);if(wet){U.setMatrixAt(n,_lm);U.setColorAt(n,w.u)}n++}
    P.count=n;P.visible=n>0;U.count=wet?n:0;U.visible=wet&&n>0;if(n){P.instanceMatrix.needsUpdate=P.instanceColor.needsUpdate=true;if(wet)U.instanceMatrix.needsUpdate=U.instanceColor.needsUpdate=true}}
  // bağlı sandallar
  {const n=[0,0],R=(TOUCH?150:210)*NEAR3.k;for(const b of LIFE.boats){if(Math.abs(b.x-cx)>R||Math.abs(b.z-cz)>R)continue;const m=LIFE.bm[b.k];if(n[b.k]>=m.instanceMatrix.count)continue;const h=wave(b.x,b.z,time),ca=Math.cos(b.a),sa=-Math.sin(b.a);_le.set((wave(b.x-sa*1.5,b.z+ca*1.5,time)-h)*-.5+Math.sin(time*1.3+b.h*9)*.05,b.a,(wave(b.x+ca*2.4,b.z+sa*2.4,time)-h)*.3,'YXZ');_lq.setFromEuler(_le);_lm.compose(_lv.set(b.x,h-.02,b.z),_lq,_ls.set(1,1,1));m.setMatrixAt(n[b.k],_lm);m.setColorAt(n[b.k],b.c);n[b.k]++}
    LIFE.bm.forEach((m,i)=>{m.count=n[i];m.visible=n[i]>0;if(n[i]){m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}})}
  const wa=-Math.atan2(WX.wy||.35,WX.wx||1);for(const f of LIFE.flags){let d=wa-f.rotation.y;d=((d+Math.PI)%TAU+TAU)%TAU-Math.PI;f.rotation.y+=d*Math.min(1,dt*.4)}
  gullsStep(dt,day);gullsDone()}
