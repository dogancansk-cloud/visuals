/* ================= Su: gerçek dalgalar (Gerstner) + gökyüzü ve çevre yansıması =================
   - Dalgalar: altı yönlü dalganın toplamı. Aynı formül hem ekran kartında (suyun şekli) hem burada (teknelerin yüzmesi) hesaplanır.
   - Yansıma: sahne her karede suyun altındaki ayna kameradan küçük bir dokuya çizilir (köprüler, gemiler, kıyı, gökyüzü suya yansır).
   - Kıyıya yakın yerlerde (Haliç, iskeleler) dalga küçülür. Rüzgârda WAMP büyür. */
const WVS=[[-.45,.89,95,.34],[-.75,.66,58,.24],[.15,.99,34,.15],[-.95,.3,21,.1],[-.3,.95,13,.065],[-.6,-.8,8.5,.04]]
  .map(w=>{const l=Math.hypot(w[0],w[1]),k=TAU/w[2];return{dx:w[0]/l,dz:w[1]/l,k,a:w[3],om:Math.sqrt(14*k),q:.07/(k*w[3])}});
let WAMP=1; // rüzgârda dalga büyür
const DEP={X0:-400,Z0:-760,W:3000,H:4500,R:5,w:0,h:0,d:null};
const sst=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
function depAt(x,z){const fx=(x-DEP.X0)/DEP.R,fz=(z-DEP.Z0)/DEP.R;if(fx<0||fz<0||fx>=DEP.w-1||fz>=DEP.h-1)return 1;
  const i=fx|0,j=fz|0,u=fx-i,v=fz-j,D=DEP.d,o=j*DEP.w+i;return((D[o]*(1-u)+D[o+1]*u)*(1-v)+(D[o+DEP.w]*(1-u)+D[o+DEP.w+1]*u)*v)/255}
const _wd={x:0,y:0,z:0};
function gerst(x,z,t,amp){let dx=0,dy=0,dz=0;const qs=Math.min(1,2/WAMP);for(let i=0;i<WVS.length;i++){const w=WVS[i],a=w.a*amp,th=w.k*(w.dx*x+w.dz*z)-w.om*t,c=Math.cos(th);dx+=w.q*qs*a*w.dx*c;dz+=w.q*qs*a*w.dz*c;dy+=a*Math.sin(th)}_wd.x=dx;_wd.y=dy;_wd.z=dz;return _wd}
// (x,z) noktasında su yüzeyinin yüksekliği
function wave(x,z,t){const amp=WAMP*(.3+.7*sst(0,.45,depAt(x,z)));gerst(x,z,t,amp);return gerst(x-_wd.x,z-_wd.z,t,amp).y}

const MIR={on:!ECO,k:0,scale:TOUCH?.5:.6,rt:null,cam:new THREE.PerspectiveCamera(),tm:new THREE.Matrix4(),w:0,h:0};
const noMir=o=>{o.traverse(c=>c.layers.set(1));return o}; // suya yansımayacak nesneler (yazılar, oklar, köpük)
camera.layers.enable(1);
function buildWater(){
  // derinlik dokusu: sığlık rengi, kıyı köpüğü ve kıyıda dalganın sönmesi için
  const w=DEP.w=Math.ceil(DEP.W/DEP.R),h=DEP.h=Math.ceil(DEP.H/DEP.R),data=DEP.d=new Uint8Array(w*h);
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const d=sdf(DEP.X0+i*DEP.R,DEP.Z0+j*DEP.R);data[j*w+i]=clamp(-d/60,0,1)*255}
  const tex=new THREE.DataTexture(data,w,h,THREE.RedFormat,THREE.UnsignedByteType);tex.magFilter=tex.minFilter=THREE.LinearFilter;tex.needsUpdate=true;
  // kutupsal ızgara: kameranın yanında sık, uzakta seyrek
  const NA=ECO?80:TOUCH?112:144,q=ECO?1.09:TOUCH?1.07:1.058,a0=1.25/(q-1),pos=[0,0,0],idx=[];let NR=0;
  for(let i=1;;i++){const r=a0*(Math.pow(q,i)-1);for(let j=0;j<NA;j++){const an=j/NA*TAU+(i%2)*Math.PI/NA;pos.push(Math.cos(an)*r,0,Math.sin(an)*r)}NR=i;if(r>4200)break}
  for(let j=0;j<NA;j++)idx.push(0,1+(j+1)%NA,1+j);
  for(let i=1;i<NR;i++){const A=1+(i-1)*NA,B=1+i*NA,o=i%2; // halkalar yarım adım kaydırılmış: üçgenler düzgün
    for(let j=0;j<NA;j++){const j1=(j+1)%NA;if(o){idx.push(A+j,A+j1,B+j,A+j1,B+j1,B+j)}else{idx.push(A+j,B+j1,B+j,A+j,A+j1,B+j1)}}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));g.setIndex(idx);
  const V4=()=>new THREE.Vector4(),arr=(n,f)=>Array.from({length:n},f);
  WMAT=new THREE.ShaderMaterial({
    uniforms:{uTime:{value:0},uAmp:{value:1},uQS:{value:1},uLum:{value:1},uWind:{value:0},uSunK:{value:1},uCellK:{value:q-1},uDepth:{value:tex},uExt:{value:new THREE.Vector4(DEP.X0,DEP.Z0,DEP.W,DEP.H)},uSun:{value:SUN},uSunC:{value:new THREE.Color(COL.sun)},
      uDeep:{value:new THREE.Color(COL.deep)},uShal:{value:new THREE.Color(COL.shal)},uHor:{value:new THREE.Color(COL.hor)},uTop:{value:new THREE.Color(COL.top)},
      uFog:{value:new THREE.Color(COL.fog)},uFogD:{value:scene.fog.density},uMir:{value:null},uMirOn:{value:0},uTexM:{value:MIR.tm},
      uW:{value:WVS.map(w=>new THREE.Vector4(w.dx,w.dz,w.k,w.a))},uWQ:{value:WVS.map(w=>new THREE.Vector2(w.om,w.q))},
      uShad:{value:arr(6,V4)},uShadR:{value:arr(6,()=>new THREE.Vector2(1,0))},uShK:{value:.4},uRing:{value:arr(6,V4)},uRingC:{value:arr(6,V4)}},
    vertexShader:`uniform float uTime,uAmp,uCellK,uQS;uniform sampler2D uDepth;uniform vec4 uExt;uniform vec4 uW[6];uniform vec2 uWQ[6];uniform mat4 uTexM;
      varying vec3 vW;varying vec2 vP;varying float vCrest,vDep;varying vec4 vMC;
      void main(){vec4 w=modelMatrix*vec4(position,1.);vec2 p=w.xz;vP=p;
        vec2 uv=(p-uExt.xy)/uExt.zw;float dep=1.;if(uv.x>0.&&uv.y>0.&&uv.x<1.&&uv.y<1.)dep=texture2D(uDepth,uv).r;vDep=dep;
        float amp=uAmp*(.3+.7*smoothstep(0.,.45,dep)),cell=length(p-cameraPosition.xz)*uCellK+1.25;
        vec3 d=vec3(0.);float cr=0.;
        for(int i=0;i<6;i++){float k=uW[i].z,L=6.2832/k,a=uW[i].w*amp*(1.-smoothstep(L*.22,L*.45,cell)); // ızgaranın çözemeyeceği küçük dalga uzakta söner
          float th=k*dot(uW[i].xy,p)-uWQ[i].x*uTime,c=cos(th),s=sin(th);d.xz+=uWQ[i].y*uQS*a*uW[i].xy*c;d.y+=a*s;cr+=uWQ[i].y*k*a*s;}
        w.xyz+=d;vW=w.xyz;vCrest=cr;vMC=uTexM*vec4(p.x,0.,p.y,1.);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`uniform float uTime,uFogD,uAmp,uLum,uMirOn,uSunK,uWind,uShK,uQS;uniform sampler2D uMir;uniform vec3 uSun,uSunC,uDeep,uShal,uHor,uTop,uFog;
      uniform vec4 uW[6];uniform vec2 uWQ[6];uniform vec4 uShad[6];uniform vec2 uShadR[6];uniform vec4 uRing[6];uniform vec4 uRingC[6];
      varying vec3 vW;varying vec2 vP;varying float vCrest,vDep;varying vec4 vMC;
      float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      // değer gürültüsü ve türevi (x: değer, yz: eğim)
      vec3 vnd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f),du=6.*f*(1.-f);float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),d=h21(i+vec2(1,1));
        return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
      vec3 skyc(vec3 r){vec3 c=mix(uHor,uTop,smoothstep(-.02,.45,r.y));float s=max(dot(r,uSun),0.);return mix(c,uSunC,pow(s,6.)*.55*uSunK);}
      void main(){vec3 toC=cameraPosition-vW;float cd=length(toC);vec3 v=toC/cd;float dep=vDep,amp=uAmp*(.3+.7*smoothstep(0.,.45,dep));
        // büyük dalgaların eğimi (formülden, her pikselde)
        vec2 g=vec2(0.);float ny=1.;
        for(int i=0;i<6;i++){float k=uW[i].z,a=uW[i].w*amp*(1.-smoothstep(40./k,170./k,cd)),th=k*dot(uW[i].xy,vP)-uWQ[i].x*uTime;g+=uW[i].xy*(k*a*cos(th));ny-=uWQ[i].y*uQS*k*a*sin(th);}
        // ince kırışıklık: akan gürültü; uzakta söner
        float df=1.-smoothstep(50.,480.,cd);vec2 dg=vec2(0.);
        if(df>0.){vec3 n1=vnd(vP*.31+uTime*vec2(.21,.13)),n2=vnd(vP*.83-uTime*vec2(.17,.31)),n3=vnd(vP*2.2+uTime*vec2(.42,-.33));
          dg=((n1.yz-.0)*.31*.5+n2.yz*.83*.2+n3.yz*2.2*.055)*df*(.5+.5*uWind)*(.45+.55*smoothstep(0.,.3,dep));}
        vec3 n=normalize(vec3(-(g.x+dg.x),ny,-(g.y+dg.y)));
        float far=smoothstep(120.,900.,cd);vec3 nf=normalize(mix(n,vec3(0.,1.,0.),far*.85)); // uzakta yüzey düzleşir: yansıma çizgi çizgi olmaz
        float ndv=max(dot(nf,v),0.),fr=.03+.97*pow(1.-ndv,4.5);
        // suyun kendi rengi: derinde koyu, sığda açık, kıyıda kum
        vec3 body=mix(uShal,uDeep,smoothstep(0.,.55,dep));body*=.9+.2*vnd(vP*.0045+vec2(uTime*.012,0.)).x;
        body=mix(mix(vec3(.74,.7,.52)*uLum,uShal,.45),body,smoothstep(0.,.11,dep));
        vec2 sf=normalize(uSun.xz+vec2(1e-4));float sss=pow(max(dot(v.xz,-sf),0.),3.)*clamp(vW.y/max(uAmp,.6)*.7+.25,0.,1.)*smoothstep(0.,.2,uSun.y);
        body+=vec3(.03,.2,.17)*sss*uLum*.55; // güneşe karşı dalga sırtından geçen ışık
        // yansıma: ayna dokusu (yoksa gökyüzü rengi)
        vec3 r=reflect(-v,nf);r.y=abs(r.y);vec3 refl=skyc(r);
        if(uMirOn>0.){vec2 muv=vMC.xy/vMC.w+n.xz*(.004+3.4/(cd+14.))*(1.-far*.7);refl=mix(refl,texture2D(uMir,clamp(muv,.002,.998)).rgb,uMirOn);}
        vec3 c=mix(body,refl,fr);
        // güneş (gece: ay) parıltısı
        vec3 n2=normalize(vec3(-(g.x+dg.x*1.9),ny,-(g.y+dg.y*1.9)));float sp=max(dot(reflect(-v,n2),uSun),0.);
        c+=uSunC*(pow(sp,mix(700.,110.,smoothstep(40.,1300.,cd)))*2.6+pow(sp,22.)*.09)*uSunK*smoothstep(-.03,.1,uSun.y);
        // teknelerin suya düşen gölgesi
        float shd=0.;for(int i=0;i<6;i++){vec4 s=uShad[i];if(s.z>0.){vec2 q=vP-s.xy,l=vec2(q.x*uShadR[i].x+q.y*uShadR[i].y,-q.x*uShadR[i].y+q.y*uShadR[i].x)/s.zw;shd=max(shd,1.-smoothstep(.5,1.25,length(l)));}}
        c*=1.-shd*uShK;
        // köpük: kıyıya vuran şeritler + rüzgârda dalga başlıkları
        float nz=vnd(vP*.21+vec2(uTime*.05,0.)).x,ft=smoothstep(.28,.72,vnd(vP*1.3+uTime*.22).x*.6+vnd(vP*3.3-uTime*.3).x*.4);
        float band=sin(dep*64.-uTime*1.15+nz*5.5);
        float shore=(1.-smoothstep(0.,.045,dep))*(.5+.5*smoothstep(-.3,.5,band))+(1.-smoothstep(.03,.15,dep))*smoothstep(.5,.97,band)*.55*ft;
        float wc=smoothstep(mix(.4,.27,uWind),mix(.62,.5,uWind),vCrest)*ft*(1.-smoothstep(220.,760.,cd));
        c=mix(c,vec3(.94,.96,.96)*uLum,clamp(shore*(.55+.45*ft)+wc,0.,1.)*.85);
        // iskele ve tur halkaları: suyun üstüne çizilir
        for(int i=0;i<6;i++){vec4 R=uRing[i];if(R.w>0.){vec2 q=vP-R.xy;float l=length(q),d=abs(l-R.z),wd=max(.32,cd*.0034),a=1.-smoothstep(wd,wd*1.7,d),N=uRingC[i].w;
          if(N<-900.){c=mix(c,uRingC[i].rgb,R.w*pow(1.-smoothstep(R.z*.25,R.z,l),1.5));} // teknenin altındaki ışıltı
          else{float dash=N!=0.?step(.5,fract(atan(q.y,q.x)*abs(N)/6.2832)):1.;c=mix(c,uRingC[i].rgb,a*dash*R.w);if(N<0.)c=mix(c,uRingC[i].rgb,.15*R.w*(1.-smoothstep(R.z+3.,R.z+4.5,l)));}}}
        c=mix(c,uFog,1.-exp(-uFogD*uFogD*cd*cd));
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`});
  WATER=new THREE.Mesh(g,WMAT);WATER.frustumCulled=false;noMir(WATER);scene.add(WATER);
}
// suya çizilen gölgeler ve halkalar (her karede doldurulur)
const WSH={n:0},WRG={n:0},_rc=new THREE.Color();
function shadowOnWater(x,z,a,len,wid){if(WSH.n>=6)return;const U=WMAT.uniforms,i=WSH.n++,h=wid*.5;U.uShad.value[i].set(x-SUN.x*h,z-SUN.z*h,len*.56,wid*.8);U.uShadR.value[i].set(Math.cos(a),Math.sin(a))}
function ringOnWater(x,z,r,col,al,dash){if(WRG.n>=6||al<=0)return;const U=WMAT.uniforms,i=WRG.n++;U.uRing.value[i].set(x,z,r,al);_rc.set(col);U.uRingC.value[i].set(_rc.r,_rc.g,_rc.b,dash)}
function waterBegin(){WSH.n=0;WRG.n=0;WMAT.uniforms.uQS.value=Math.min(1,2/WAMP)}
function waterEnd(){const U=WMAT.uniforms;for(let i=WSH.n;i<6;i++)U.uShad.value[i].z=0;for(let i=WRG.n;i<6;i++)U.uRing.value[i].w=0;U.uShK.value=.42*clamp(SUN.y*3,.25,1)*clamp(U.uLum.value*1.2,.3,1)}

/* ---------- ayna kamerası: sahneyi suyun altından ters çizer ---------- */
const _m={n:new THREE.Vector3(0,1,0),cp:new THREE.Vector3(),rot:new THREE.Matrix4(),look:new THREE.Vector3(),pl:new THREE.Plane(),q:new THREE.Vector4(),c4:new THREE.Vector4()};
function mirrorSize(){const pr=renderer.getPixelRatio(),w=Math.max(64,Math.round((cw||innerWidth)*pr*MIR.scale)),h=Math.max(64,Math.round((ch||innerHeight)*pr*MIR.scale));
  if(MIR.rt&&MIR.w===w&&MIR.h===h)return;if(MIR.rt)MIR.rt.dispose();MIR.w=w;MIR.h=h;MIR.rt=new THREE.WebGLRenderTarget(w,h,{minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true});WMAT.uniforms.uMir.value=MIR.rt.texture}
function mirrorPass(dt){const U=WMAT.uniforms,want=MIR.on&&camera.position.y>1.5&&camera.position.y<260&&!(rp&&rp.e>.35)?1:0;
  MIR.k+=(want-MIR.k)*Math.min(1,dt*5);if(Math.abs(want-MIR.k)<.02)MIR.k=want;U.uMirOn.value=MIR.k;if(MIR.k<=0||!MIR.on)return;
  mirrorSize();camera.updateMatrixWorld();const C=MIR.cam,cp=_m.cp.setFromMatrixPosition(camera.matrixWorld);
  _m.rot.extractRotation(camera.matrixWorld);_m.look.set(0,0,-1).applyMatrix4(_m.rot).add(cp);
  C.position.set(cp.x,-cp.y,cp.z);C.up.set(0,1,0).applyMatrix4(_m.rot).reflect(_m.n);C.lookAt(_m.look.x,-_m.look.y,_m.look.z);
  C.far=camera.far;C.updateMatrixWorld();C.projectionMatrix.copy(camera.projectionMatrix);
  MIR.tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);MIR.tm.multiply(C.projectionMatrix);MIR.tm.multiply(C.matrixWorldInverse);
  // yakın kesme düzlemini su yüzeyine yatır: suyun altındaki hiçbir şey yansımaya girmez
  _m.pl.set(_m.n,-.06).applyMatrix4(C.matrixWorldInverse);const c4=_m.c4.set(_m.pl.normal.x,_m.pl.normal.y,_m.pl.normal.z,_m.pl.constant),P=C.projectionMatrix,q=_m.q;
  q.x=(Math.sign(c4.x)+P.elements[8])/P.elements[0];q.y=(Math.sign(c4.y)+P.elements[9])/P.elements[5];q.z=-1;q.w=(1+P.elements[10])/P.elements[14];
  c4.multiplyScalar(2/c4.dot(q));P.elements[2]=c4.x;P.elements[6]=c4.y;P.elements[10]=c4.z+1-.003;P.elements[14]=c4.w;
  const rt0=renderer.getRenderTarget(),sau=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;
  renderer.setRenderTarget(MIR.rt);renderer.render(scene,C);renderer.setRenderTarget(rt0);renderer.shadowMap.autoUpdate=sau}
