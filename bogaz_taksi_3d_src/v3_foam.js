/* ================= Köpük izi ve serpinti (Aralık 2026) =================
   Köpük, teknenin çevresindeki suyun üstten görünen bir dokusunda birikir (FOAM.a / FOAM.b sırayla okunup yazılır):
     R: yüzeydeki köpük (yavaş söner, sönerken delik deşik olur) · G: suyun içindeki taze kabarcık (çabuk söner, suyu açık renge boyar)
   Her karede: eski doku kaydırılır, hafif yayılır, söner; üstüne pervane suyu, borda köpüğü, pruva dalgasının V kolları, çarpan serpinti eklenir. Su bu dokuyu okur (v3_water.js).
   Teknenin kendi dalgası (OWN) yalnızca görüntüdür: suyu kabartır ama tekneyi zıplatmaz, oyunun kurallarına girmez. */
const FOAM={on:!ECO,N:TOUCH?256:512,W:TOUCH?130:170,a:null,b:null,scn:new THREE.Scene(),sc2:new THREE.Scene(),cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1),dk:null,st:null,cx:0,cz:0,n:0,CAP:90,P:null,V:null,U:null,Q:[],prev:null,clear:2,
  tex:{value:null},O:{value:new THREE.Vector4(0,0,1,0)},own:{value:new THREE.Vector4(0,0,1,0)},ownB:{value:new THREE.Vector4(7,4,0,36)},tint:{value:new THREE.Vector4(1,1,1,0)}};
function buildFoam(){if(!FOAM.on)return;const F=FOAM,o={type:POST.hdr?THREE.HalfFloatType:THREE.UnsignedByteType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};F.a=new THREE.WebGLRenderTarget(F.N,F.N,o);F.b=new THREE.WebGLRenderTarget(F.N,F.N,o);
  F.dk=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{tP:{value:null},uSh:{value:new THREE.Vector2()},uK:{value:new THREE.Vector4(1,1,0,.05)}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`uniform sampler2D tP;uniform vec2 uSh;uniform vec4 uK;varying vec2 vUv;void main(){vec2 q=vUv+uSh;const float e=1./${F.N}.;vec2 c=texture2D(tP,q).rg,s=texture2D(tP,q+vec2(e*1.5,0.)).rg+texture2D(tP,q-vec2(e*1.5,0.)).rg+texture2D(tP,q+vec2(0.,e*1.5)).rg+texture2D(tP,q-vec2(0.,e*1.5)).rg;
      c=mix(c,s*.25,uK.w);c=max(c*uK.xy-uK.z,0.);if(q.x<0.||q.y<0.||q.x>1.||q.y>1.)c=vec2(0.);gl_FragColor=vec4(c,0.,1.);}`});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),F.dk);q.frustumCulled=false;F.scn.add(q);
  const g=new THREE.BufferGeometry(),n=F.CAP*4,idx=[];F.P=new Float32Array(n*3);F.V=new Float32Array(n*2);F.U=new Float32Array(n*3);for(let i=0;i<F.CAP;i++){const k=i*4;idx.push(k,k+1,k+2,k+1,k+3,k+2)}
  g.setAttribute('position',new THREE.BufferAttribute(F.P,3).setUsage(THREE.DynamicDrawUsage));g.setAttribute('aV',new THREE.BufferAttribute(F.V,2).setUsage(THREE.DynamicDrawUsage));g.setAttribute('aU',new THREE.BufferAttribute(F.U,3).setUsage(THREE.DynamicDrawUsage));g.setIndex(idx);
  F.st=new THREE.Mesh(g,new THREE.ShaderMaterial({depthTest:false,depthWrite:false,side:THREE.DoubleSide,transparent:true,blending:THREE.CustomBlending,blendEquation:THREE.MaxEquation,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,uniforms:{uO:F.O,tNz:ENVU.tNz,uT:{value:0}},
    vertexShader:`attribute vec2 aV;attribute vec3 aU;uniform vec4 uO;varying vec2 vV;varying vec3 vU;varying vec2 vW;void main(){vV=aV;vU=aU;vW=position.xz;gl_Position=vec4((position.x-uO.x)*uO.z*2.,(position.z-uO.y)*uO.z*2.,0.,1.);}`,
    fragmentShader:`uniform sampler2D tNz;uniform float uT;varying vec2 vV;varying vec3 vU;varying vec2 vW;void main(){float d=vU.z>.5?length(vU.xy):abs(vU.x),f=1.-smoothstep(.35,1.,d),n=texture2D(tNz,vW*.05+uT*.03).g*.7+texture2D(tNz,vW*.21-uT*.05).b*.6;gl_FragColor=vec4(vV*f*clamp(.55+n*.75,.6,1.12),0.,1.);}`}));
  F.st.frustumCulled=false;F.sc2.add(F.st)}
// a→b çizgisi boyunca köpük: w0,w1 yarım genişlik, r0,r1 yüzey köpüğü, g kabarcık
function foamSeg(ax,az,bx,bz,w0,w1,r0,r1,g0,g1){const F=FOAM;if(!F.on||F.n>=F.CAP)return;const dx=bx-ax,dz=bz-az,l=Math.hypot(dx,dz);if(l<.001||l>40)return;const nx=-dz/l,nz=dx/l,k=F.n++*4,P=F.P,V=F.V,U=F.U;
  const p=(i,x,z,w,s,r,g)=>{const o=(k+i)*3;P[o]=x+nx*w*s;P[o+1]=0;P[o+2]=z+nz*w*s;V[(k+i)*2]=r;V[(k+i)*2+1]=g;U[o]=s;U[o+1]=0;U[o+2]=0};p(0,ax,az,w0,-1,r0,g0);p(1,ax,az,w0,1,r0,g0);p(2,bx,bz,w1,-1,r1,g1);p(3,bx,bz,w1,1,r1,g1)}
function foamDot(x,z,R,r,g){const F=FOAM;if(!F.on||F.n>=F.CAP)return;const k=F.n++*4,P=F.P,V=F.V,U=F.U;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach((q,i)=>{const o=(k+i)*3;P[o]=x+q[0]*R;P[o+1]=0;P[o+2]=z+q[1]*R;V[(k+i)*2]=r;V[(k+i)*2+1]=g;U[o]=q[0];U[o+1]=q[1];U[o+2]=1})}
function foamStep(dt,sp,sA){const F=FOAM;if(!F.on||!BOAT)return;const L=BOAT.userData.len,W=BOAT.userData.wid,ca=Math.cos(boat.a),sa=Math.sin(boat.a),mv=moored<0&&!(rp&&rp.e>.5),tl=F.W/F.N;
  // doku tekneyi izler; kayma piksel katları olur ki desen titremesin. Akıntı köpüğü sürükler
  const nx=Math.round((boat.x+ca*8)/tl)*tl,nz=Math.round((boat.y+sa*8)/tl)*tl,k=inBos(boat.x,boat.y),ox=nx-F.cx,oz=nz-F.cz;F.cx=nx;F.cz=nz;const far=Math.hypot(ox,oz)>F.W*.5;F.O.value.set(nx,nz,1/F.W,1);
  F.dk.uniforms.uSh.value.set(far?9:(ox-(FLOW.dx*FLOW.sp*k+WX.wx*.3)*dt)/F.W,far?9:(oz-(FLOW.dz*FLOW.sp*k+WX.wy*.3)*dt)/F.W);F.dk.uniforms.uK.value.set(Math.exp(-dt/3.6),Math.exp(-dt/1.5),dt*.045,Math.min(.5,dt*2.2));
  F.n=0;const at=(u,s)=>[boat.x+ca*u-sa*s,boat.y+sa*u+ca*s],cur={st:at(-L*.47,0),p1:at(-L*.4,W*.36),p2:at(-L*.4,-W*.36),b1:at(L*.2,W*.47),b2:at(L*.2,-W*.47),x:boat.x,z:boat.y},pv=F.prev;F.prev=cur;
  if(mv&&pv&&Math.hypot(cur.x-pv.x,cur.z-pv.z)<12){const th=Math.abs(boat.th||0),v=Math.abs(boat.v);
    if(v>1.5||th>.1){const q=clamp(sp*1.15+th*.35,0,1),e=[cur.st[0]-ca*1.2,cur.st[1]-sa*1.2];
      foamSeg(pv.st[0]-ca*1.2,pv.st[1]-sa*1.2,cur.st[0]+ca*.4,cur.st[1]+sa*.4,W*(.24+.13*sA),W*(.24+.13*sA),.98*q,.98*q,q,q); // pervane suyu
      if(sA>.2)for(const s of['1','2'])foamSeg(pv['p'+s][0],pv['p'+s][1],cur['p'+s][0],cur['p'+s][1],.75,.75,.95*sA,.95*sA,.5*sA,.5*sA)} // kıç köşelerinden ayrılan çizgiler
    if(sA>.22)for(const s of[1,-1]){const n=5;for(let i=0;i<n;i++){const b0=i*L*.2,b1=(i+1)*L*.2,o0=W*.44+b0*.24,o1=W*.44+b1*.24,A=at(L*.3-b0,s*o0),B=at(L*.3-b1,s*o1),w0=.5+i*.22,f=1-i/n;foamSeg(A[0],A[1],B[0],B[1],w0,w0+.22,sA*(.35+.6*f),sA*(.35+.6*(f-1/n)),.3*sA*f,.2*sA*f)}} // pruva dalgasının kırılan kolları
    const sl=boat.vs||0;if(Math.abs(sl)>4){const s=Math.sign(sl),k2=clamp((Math.abs(sl)-4)/9,0,1),A=at(L*.3,s*W*.62),B=at(-L*.45,s*W*.75);foamSeg(A[0],A[1],B[0],B[1],1.1,1.9,.55*k2,.95*k2,.5*k2,.8*k2)}
    if((boat.th||0)<-.2){const c=at(-L*.4,0);foamDot(c[0],c[1],W*.8,.95*Math.min(1,-boat.th*1.3),1)}}
  for(const q of F.Q)foamDot(q[0],q[1],q[2],q[3],q[4]);F.Q.length=0;
  // yakındaki gemilerin pervane suyu
  for(const[n,o]of NPCM){if(n.wait>0||n.held||n.x==null)continue;const d=Math.hypot(n.x-nx,n.y-nz);if(d>F.W*.5+n.len*.5)continue;const c=Math.cos(o.ra==null?n.a:o.ra),s=Math.sin(o.ra==null?n.a:o.ra),x=n.x-c*n.len*.49,z=n.y-s*n.len*.49,p=o.fp;o.fp=[x,z];const q=clamp(n.spd/30,.3,1);if(p)foamSeg(p[0],p[1],x+c*.5,z+s*.5,n.wid*.4,n.wid*.4,.95*q,.95*q,q,q);
    for(const sd of[-1,1])foamSeg(n.x+c*n.len*.42-s*sd*n.wid*.2,n.y+s*n.len*.42+c*sd*n.wid*.2,n.x+c*n.len*.1-s*sd*n.wid*.66,n.y+s*n.len*.1+c*sd*n.wid*.66,.7,1.6,.85*q,.4*q,.4*q,.1*q)}
  const R=renderer,rt0=R.getRenderTarget(),ac=R.autoClear,sau=R.shadowMap.autoUpdate;R.autoClear=false;R.shadowMap.autoUpdate=false;
  if(F.clear>0){F.clear--;for(const t of[F.a,F.b]){R.setRenderTarget(t);R.clear()}}
  F.dk.uniforms.tP.value=F.a.texture;R.setRenderTarget(F.b);R.render(F.scn,F.cam);
  if(F.n){const g=F.st.geometry;g.setDrawRange(0,F.n*6);for(const n of['position','aV','aU'])g.attributes[n].needsUpdate=true;F.st.material.uniforms.uT.value=time%100;R.render(F.sc2,F.cam)}
  R.setRenderTarget(rt0);R.autoClear=ac;R.shadowMap.autoUpdate=sau;[F.a,F.b]=[F.b,F.a];F.tex.value=F.a.texture;
  // teknenin kendi dalgası (yalnız görüntü)
  F.own.value.set(boat.x,boat.y,ca,sa);F.ownB.value.set(L*.5,W,mv?.34*sA*Math.min(1,sp*1.3):0,16+30*sA)}

/* serpinti: ışıklı, parçalı su zerreleri. Her nokta küçük bir su perdesi parçası; gürültüyle yırtılır, güneşe karşı parlar */
function buildSpray(){const N=ECO?120:TOUCH?260:480,pos=new Float32Array(N*3),al=new Float32Array(N),sz=new Float32Array(N),sd=new Float32Array(N);for(let i=0;i<N;i++)sd[i]=Math.random();
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('a',new THREE.BufferAttribute(al,1));g.setAttribute('s',new THREE.BufferAttribute(sz,1));g.setAttribute('q',new THREE.BufferAttribute(sd,1));
  const mat=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uScale:{value:500},uLum:{value:1},tNz:ENVU.tNz,uSunD:ENVU.uSunD,uSunE:ENVU.uSunE},
    vertexShader:`attribute float a,s,q;varying float vA,vQ,vB;uniform float uScale;uniform vec3 uSunD;void main(){vA=a;vQ=q;vec4 mv=modelViewMatrix*vec4(position,1.);vB=pow(max(dot(normalize((modelMatrix*vec4(position,1.)).xyz-cameraPosition),uSunD),0.),6.);gl_PointSize=clamp(s*2.3*uScale/-mv.z,1.,170.);vA*=smoothstep(2.,7.,-mv.z);gl_Position=projectionMatrix*mv;}`,
    fragmentShader:`uniform float uLum;uniform vec3 uSunE;uniform sampler2D tNz;varying float vA,vQ,vB;void main(){vec2 p=gl_PointCoord-.5;float an=vQ*6.28,c=cos(an),s=sin(an);p=vec2(p.x*c-p.y*s,p.x*s+p.y*c);float d=length(p)*2.;if(d>1.)discard;
      float n=texture2D(tNz,p*.16+vQ*7.3).g*.65+texture2D(tNz,p*.62+vQ*3.1).a*.5,age=1.-vA,k=(1.-d*d)*smoothstep(.36+age*.3,.78+age*.18,n+.24*(1.-d));gl_FragColor=vec4(vec3(.8,.85,.88)*uLum*(.82+.25*n)+uSunE*(.1+.75*vB),k*clamp(vA*1.3,0.,1.)*.78);}`});
  mat.userData.tepki=1;const pts=new THREE.Points(g,mat);pts.frustumCulled=false;pts.layers.set(1);pts.renderOrder=3;scene.add(pts);
  return{N,pos,al,sz,g,mat,list:Array.from({length:N},()=>({l:0,x:0,y:0,z:0,vx:0,vy:0,vz:0,s:1})),i:0,t:0}}
function sprayPut(x,y,z,vx,vy,vz,s,l=1){const S=SPRAY,w=S.list[S.i];S.i=(S.i+1)%S.N;w.l=l;w.x=x;w.y=y;w.z=z;w.vx=vx;w.vy=vy;w.vz=vz;w.s=s}
