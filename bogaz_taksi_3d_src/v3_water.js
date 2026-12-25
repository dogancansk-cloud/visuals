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
function wave(x,z,t){const amp=WAMP*(.3+.7*sst(0,.45,depAt(x,z)));gerst(x,z,t,amp);return gerst(x-_wd.x,z-_wd.z,t,amp).y+shipWave(x,z)}
/* gemi dalgası: pruvadan iki yana açılan V kolları + kıçın arkasında enine dalgalar. Ekran kartındaki shw() ile aynı formül */
const SHW={n:0,p:[],k1:.37,k2:.42};
function shipWave(x,z){let h=0;for(let i=0;i<SHW.n;i++){const s=SHW.p[i],dx=x-s.x,dz=z-s.z,lx=dx*s.c+dz*s.s,b=s.hl*.9-lx;if(b<=0||b>s.L*2.6)continue;const ly=Math.abs(-dx*s.s+dz*s.c),arm=s.w*.42+b*.33,u=ly-arm;if(u>26)continue;
    const w=5.5+b*.045,e=Math.exp(-(u*u)/(w*w)),fd=sst(0,14,b)*Math.exp(-b/s.L);h+=s.a*fd*e*Math.cos(u*SHW.k1);const bs=b-s.hl*1.9;if(bs>0&&u<0)h+=s.a*.38*sst(0,10,bs)*Math.exp(-bs/(s.L*.6))*sst(0,-8,u)*Math.sin(bs*SHW.k2)}return h}
function shipWaves(){const L=[];for(const n of NPCS){if(n.x==null||n.type==='sail'||n.type==='guard')continue;const mv=n.wait>0||n.held?0:1;n.wv=(n.wv==null?mv:n.wv)+clamp(mv-(n.wv==null?mv:n.wv),-.02,.012);if(n.wv<.03)continue;const d=Math.hypot(n.x-boat.x,n.y-boat.y);if(d>420)continue;L.push([d-n.len*.5,n])}
  L.sort((a,b)=>a[0]-b[0]);const U=WMAT.uniforms;SHW.n=Math.min(4,L.length);for(let i=0;i<4;i++){const q=U.uShpA.value[i],r=U.uShpB.value[i];if(i>=SHW.n){r.z=0;continue}const n=L[i][1],o=NPCM.get(n),a=o&&o.ra!=null?o.ra:n.a,big=n.type==='tanker'?1.55:n.type==='cruise'?1.2:.78,s=SHW.p[i]||(SHW.p[i]={});
    s.x=n.x;s.z=n.y;s.c=Math.cos(a);s.s=Math.sin(a);s.hl=n.len*.5;s.w=n.wid;s.a=big*clamp(n.spd/27,.5,1.25)*n.wv*clamp((420-L[i][0])/90,0,1);s.L=n.type==='ferry'?84:145;q.set(s.x,s.z,s.c,s.s);r.set(s.hl,s.w,s.a,s.L)}}
// dalgaya hızlı giriş: tekne sıçrar, pruvadan su kalkar
function shipHop(k){BD.vy+=4+k*7;BD.vp+=.5+k*.9;const ca=Math.cos(boat.a),sa=Math.sin(boat.a),L=BOAT?BOAT.userData.len:14;splash(boat.x+ca*L*.34,boat.y+sa*L*.34,Math.round(10+k*22),6+k*7);SHAKE3=Math.max(SHAKE3,k*.8)}
let SHAKE3=0;

/* ince dalgacıkların eğim dokusu: rastgele yönlerde, kenarları birbirine oturan (döşenebilir) 44 küçük dalganın toplamı. R,G: x ve z eğimi */
function waveTex(){const N=256,T=[],d=new Uint8Array(N*N*4);let sd=7;const rnd=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};
  for(let i=0;i<44;i++){const k=2+Math.pow(rnd(),1.6)*30,an=rnd()*TAU,kx=Math.round(Math.cos(an)*k),kz=Math.round(Math.sin(an)*k),kk=Math.hypot(kx,kz)||1;T.push([kx,kz,Math.pow(kk,-1.15),rnd()*TAU])}
  let ms=0;const sx=new Float32Array(N*N),sz=new Float32Array(N*N);
  for(let j=0;j<N;j++)for(let i=0;i<N;i++){let a=0,b=0;const u=i/N*TAU,v=j/N*TAU;for(const t of T){const c=Math.cos(t[0]*u+t[1]*v+t[3])*t[2];a+=c*t[0];b+=c*t[1]}sx[j*N+i]=a;sz[j*N+i]=b;ms+=a*a+b*b}
  const k=.3/Math.sqrt(ms/(N*N*2));for(let i=0;i<N*N;i++){d[i*4]=clamp(sx[i]*k*.5+.5,0,1)*255;d[i*4+1]=clamp(sz[i]*k*.5+.5,0,1)*255;d[i*4+2]=128;d[i*4+3]=255}
  const t=new THREE.DataTexture(d,N,N,THREE.RGBAFormat,THREE.UnsignedByteType);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=TOUCH?4:8;t.needsUpdate=true;return t}
const MIR={on:!ECO,k:0,scale:TOUCH?.5:.6,rt:null,cam:new THREE.PerspectiveCamera(),tm:new THREE.Matrix4(),w:0,h:0};
const noMir=o=>{o.traverse(c=>c.layers.set(GFX.mrt&&c.material&&c.material.userData&&c.material.userData.ui?2:1));return o}; // suya yansımayacak nesneler (yazılar, oklar, köpük)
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
    uniforms:{uTime:{value:0},uAmp:{value:1},uQS:{value:1},uFlowD:{value:new THREE.Vector2(0,1)},uFlowS:{value:6},uFlowK:{value:.5},uWindD:{value:new THREE.Vector2(0,1)},uWindO:{value:new THREE.Vector2()},uObs:{value:[0,1,2,3].map(()=>new THREE.Vector3())},uLum:{value:1},uWind:{value:0},uSunK:{value:1},uCellK:{value:q-1},uDepth:{value:tex},uExt:{value:new THREE.Vector4(DEP.X0,DEP.Z0,DEP.W,DEP.H)},
      uDeep:{value:new THREE.Color()},uShal:{value:new THREE.Color()},uGunE:{value:new THREE.Vector3()},uGokE:{value:new THREE.Vector3(1,1,1)},...gokU(),...sisU(),tYer:OU3.tYer,uYerK:OU3.uYerK,uYerA:OU3.uYerA,tPrb:OU3.tPrb,uPrb:OU3.uPrb,uLamp:OU3.uLamp,uSgT:OU3.uSgT,uSgM:OU3.uSgM,uSgS:OU3.uSgS,tSg0:OU3.tSg0,tSg1:OU3.tSg1,tSg2:OU3.tSg2,tSgR:OU3.tSgR,
      uMir:{value:null},uMirOn:{value:0},uTexM:{value:MIR.tm},
      uW:{value:WVS.map(w=>new THREE.Vector4(w.dx,w.dz,w.k,w.a))},uWQ:{value:WVS.map(w=>new THREE.Vector2(w.om,w.q))},
      tW:{value:waveTex()},tFoam:FOAM.tex,uFoamO:FOAM.O,uOwn:FOAM.own,uOwnB:FOAM.ownB,uFoamT:FOAM.tint,tNz:ENVU.tNz,uRain:{value:0},uHQ:{value:ECO?0:1},uShpA:{value:arr(4,V4)},uShpB:{value:arr(4,V4)},uRing:{value:arr(6,V4)},uRingC:{value:arr(6,V4)}},
    vertexShader:`uniform float uTime,uAmp,uCellK,uQS;uniform sampler2D uDepth;uniform vec4 uExt;uniform vec4 uW[6];uniform vec2 uWQ[6];uniform mat4 uTexM;
      varying vec3 vW;varying vec2 vP;varying float vCrest,vDep;varying vec4 vMC;uniform vec4 uShpA[4];uniform vec4 uShpB[4];
      float shw(vec2 p){float h=0.;for(int i=0;i<4;i++){vec4 A=uShpA[i],B=uShpB[i];if(B.z<=0.)continue;vec2 d=p-A.xy;float b=B.x*.9-dot(d,A.zw);if(b<=0.||b>B.w*2.6)continue;float u=abs(-d.x*A.w+d.y*A.z)-(B.y*.42+b*.33);if(u>26.)continue;
        float w=5.5+b*.045,e=exp(-(u*u)/(w*w)),fd=smoothstep(0.,14.,b)*exp(-b/B.w);h+=B.z*fd*e*cos(u*.37);float bs=b-B.x*1.9;if(bs>0.&&u<0.)h+=B.z*.38*smoothstep(0.,10.,bs)*exp(-bs/(B.w*.6))*smoothstep(0.,8.,-u)*sin(bs*.42);}return h;}
      uniform vec4 uOwn,uOwnB;
      float ownw(vec2 p){if(uOwnB.z<=.01)return 0.;vec2 d=p-uOwn.xy;float b=uOwnB.x*.7-dot(d,uOwn.zw);if(b<=0.||b>uOwnB.w*2.4)return 0.;float ly=abs(-d.x*uOwn.w+d.y*uOwn.z),u=ly-(uOwnB.y*.4+b*.29);if(u>9.)return 0.;float w=1.7+b*.05,e=exp(-u*u/(w*w)),fd=smoothstep(0.,4.,b)*exp(-b/uOwnB.w);
        float h=uOwnB.z*fd*e*cos(u*1.25),bs=b-uOwnB.x*1.7;if(bs>0.)h+=uOwnB.z*.7*exp(-bs/(uOwnB.w*.45))*sin(bs*.62+.6)*(1.-smoothstep(uOwnB.y*.3,uOwnB.y*.62+bs*.24,ly));return h;}
      void main(){vec4 w=modelMatrix*vec4(position,1.);vec2 p=w.xz;vP=p;
        vec2 uv=(p-uExt.xy)/uExt.zw;float dep=1.;if(uv.x>0.&&uv.y>0.&&uv.x<1.&&uv.y<1.)dep=texture2D(uDepth,uv).r;vDep=dep;
        float amp=uAmp*(.3+.7*smoothstep(0.,.45,dep)),cell=length(p-cameraPosition.xz)*uCellK+1.25;
        vec3 d=vec3(0.);float cr=0.;
        for(int i=0;i<6;i++){float k=uW[i].z,L=6.2832/k,a=uW[i].w*amp*(1.-smoothstep(L*.22,L*.45,cell)); // ızgaranın çözemeyeceği küçük dalga uzakta söner
          float th=k*dot(uW[i].xy,p)-uWQ[i].x*uTime,c=cos(th),s=sin(th);d.xz+=uWQ[i].y*uQS*a*uW[i].xy*c;d.y+=a*s;cr+=uWQ[i].y*k*a*s;}
        d.y+=shw(p)*(1.-smoothstep(4.,8.,cell))+ownw(p)*(1.-smoothstep(1.6,2.6,cell));w.xyz+=d;vW=w.xyz;vCrest=cr;vMC=uTexM*vec4(p.x,0.,p.y,1.);gl_Position=projectionMatrix*viewMatrix*w;}`,
    fragmentShader:`${GFX.mrt?'layout(location=1) out highp vec4 pc_veri;\n':''}${GFX.noise?'#define GURULTU\n':''}${GFX.lite?'#define LITE\n':''}${SIS_GL}${ISIK_GL}${GOLGE_GL(SGL.N)}${GOK_GL()}
      uniform float uTime,uAmp,uLum,uMirOn,uSunK,uWind,uQS,uFlowS,uFlowK;uniform vec2 uFlowD,uWindD,uWindO;uniform vec3 uObs[4];uniform sampler2D uMir;uniform vec3 uGunE,uGokE,uDeep,uShal;
      uniform vec4 uW[6];uniform vec2 uWQ[6];uniform float uRain;uniform sampler2D tW,tFoam,tNz;uniform vec4 uFoamO,uOwn,uOwnB,uFoamT;
      float vn1(vec2 p){return texture2D(tNz,p*.015625).r;}uniform vec4 uShpA[4];uniform vec4 uShpB[4];uniform vec4 uRing[6];uniform vec4 uRingC[6];
      varying vec3 vW;varying vec2 vP;varying float vCrest,vDep;varying vec4 vMC;
      float h21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
      // değer gürültüsü ve türevi (x: değer, yz: eğim)
      vec3 vnd(vec2 p){vec2 i=floor(p),f=fract(p),u=f*f*(3.-2.*f),du=6.*f*(1.-f);float a=h21(i),b=h21(i+vec2(1,0)),c=h21(i+vec2(0,1)),d=h21(i+vec2(1,1));
        return vec3(a+(b-a)*u.x+(c-a)*u.y+(a-b-c+d)*u.x*u.y,du*(vec2(b-a,c-a)+(a-b-c+d)*u.yx));}
      // akıntı / rüzgâr yönünde uzamış ince köpük çizgileri (q: x = enine, y = boyuna)
      float streak(vec2 q){return smoothstep(.66,.84,vn1(vec2(q.x*.8,q.y*.06))*.62+vn1(vec2(q.x*2.1+7.,q.y*.13))*.38);}
      // dantel köpük: ince, dallı, delikli çizgiler (leke değil)
      uniform float uHQ;
      float lace(vec2 p){if(uHQ<.5)return smoothstep(.45,.8,vn1(p*1.7));float a=1.-abs(vn1(p)*2.-1.),b=1.-abs(vn1(p*2.3+5.7)*2.-1.),c=1.-abs(vn1(p*5.1+1.3)*2.-1.);return smoothstep(.72,.98,a*.5+b*.32+c*.18);}
      // yağmur damlası halkaları
      vec3 rip(vec2 p,float t){vec2 i=floor(p),f=fract(p)-.5,o=(vec2(h21(i),h21(i+7.3))-.5)*.5,d=f-o;float ph=fract(t*(1.1+.7*h21(i+3.1))+h21(i+1.7)),l=length(d),q=l-ph*.42,w=sin(q*58.)*(1.-smoothstep(0.,.085,abs(q)))*(1.-ph);return vec3(d/(l+.001)*w,(1.-smoothstep(.0,.1,l))*(1.-smoothstep(0.,.16,ph)));}
      void main(){${GFX.mrt?'pc_veri=vec4(0.,0.,-1.,0.);':''}vec3 toC=cameraPosition-vW;float cd=length(toC);vec3 v=toC/cd;float dep=vDep,amp=uAmp*(.3+.7*smoothstep(0.,.45,dep));
        // büyük dalgaların eğimi (formülden, her pikselde)
        vec2 g=vec2(0.);float ny=1.;
        for(int i=0;i<6;i++){float k=uW[i].z,a=uW[i].w*amp*(1.-smoothstep(40./k,170./k,cd)),th=k*dot(uW[i].xy,vP)-uWQ[i].x*uTime;g+=uW[i].xy*(k*a*cos(th));ny-=uWQ[i].y*uQS*k*a*sin(th);}
        // gemi dalgalarının eğimi ve kollardaki köpük
        float shf=0.;for(int i=0;i<4;i++){vec4 A=uShpA[i],B=uShpB[i];if(B.z<=0.)continue;vec2 d=vP-A.xy;float lx=dot(d,A.zw),b=B.x*.9-lx;if(b<=0.||b>B.w*2.6)continue;float ly=-d.x*A.w+d.y*A.z,sg=ly<0.?-1.:1.,u=abs(ly)-(B.y*.42+b*.33);if(u>26.)continue;
          float w=5.5+b*.045,e=exp(-(u*u)/(w*w)),fd=B.z*smoothstep(0.,14.,b)*exp(-b/B.w);vec2 pr=vec2(-A.w,A.z)*sg+A.zw*.33;
          g+=pr*fd*e*(-sin(u*.37)*.37-2.*u/(w*w)*cos(u*.37));shf=max(shf,e*smoothstep(.25,.95,cos(u*.37))*exp(-b/(B.w*.5))*clamp(B.z*1.3,0.,1.)*step(abs(u),7.));
          float bs=b-B.x*1.9;if(bs>0.&&u<0.)g-=A.zw*B.z*.38*smoothstep(0.,10.,bs)*exp(-bs/(B.w*.6))*smoothstep(0.,8.,-u)*cos(bs*.42)*.42;}
        // ince kırışıklık: akan gürültü; uzakta söner
        // akıntı: yüzey Boğaz'da akıntı yönünde sürekli akar (iki evreli kaydırma: desen uzamaz, hiç durmaz). Haliç'te ve Marmara'da akıntı yok
        float fm=smoothstep(770.,880.,vP.x)*(1.-smoothstep(2580.,2780.,vP.y)),pa=fract(uTime*.2),pb=fract(uTime*.2+.5),wa=1.-abs(2.*pa-1.);
        vec2 fv=uFlowD*(uFlowS*5.*fm),pA=vP-fv*pa,pB=vP-fv*pb+vec2(37.,19.),wp=vP-uWindO;
        // teknenin kendi dalgasının eğimi
        if(uOwnB.z>.01){vec2 d=vP-uOwn.xy;float b=uOwnB.x*.7-dot(d,uOwn.zw);if(b>0.&&b<uOwnB.w*2.4){float ly=-d.x*uOwn.w+d.y*uOwn.z,sg=ly<0.?-1.:1.,u=abs(ly)-(uOwnB.y*.4+b*.29);if(u<9.){float w=1.7+b*.05,e=exp(-u*u/(w*w)),fd=uOwnB.z*smoothstep(0.,4.,b)*exp(-b/uOwnB.w);vec2 pr=vec2(-uOwn.w,uOwn.z)*sg+uOwn.zw*.29;
          g+=pr*fd*e*(-sin(u*1.25)*1.25-2.*u/(w*w)*cos(u*1.25));float bs=b-uOwnB.x*1.7;if(bs>0.)g-=uOwn.zw*uOwnB.z*.7*exp(-bs/(uOwnB.w*.45))*cos(bs*.62+.6)*.62*(1.-smoothstep(uOwnB.y*.3,uOwnB.y*.62+bs*.24,abs(ly)));}}}
        vec4 fo=vec4(0.);if(uFoamO.w>.5){vec2 fq=(vP-uFoamO.xy)*uFoamO.z+.5,fe=smoothstep(vec2(.5),vec2(.44),abs(fq-.5));if(fe.x*fe.y>0.)fo=texture2D(tFoam,fq)*fe.x*fe.y;}
        // ince dalgacıklar: açılışta üretilen eğim dokusu dört ölçekte ve dört ayrı açıda, farklı yönlere kayarak okunur (kareli örüntü oluşmaz; uzakta kendiliğinden yumuşar)
        const mat2 R1=mat2(.921,.390,-.390,.921),R2=mat2(.309,.951,-.951,.309),R3=mat2(-.669,.743,-.743,-.669),R4=mat2(.848,-.530,.530,.848);
        vec2 w1=((texture2D(tW,R1*pA*.0173+uTime*vec2(.0105,.0066)).rg*wa+texture2D(tW,R1*pB*.0173+uTime*vec2(.0105,.0066)).rg*(1.-wa))*2.-1.)*R1,w2=(texture2D(tW,R2*wp*.043-uTime*vec2(.0125,.019)).rg*2.-1.)*R2,
          w3=(texture2D(tW,R3*wp*.127+uTime*vec2(.031,-.024)).rg*2.-1.)*R3,w4=(texture2D(tW,R4*wp*.39-uTime*vec2(.05,.041)).rg*2.-1.)*R4;
        float gp=1.+uWind*(vn1(wp*.018)*1.7-.55); // rüzgârda suyun üstünden geçen sağanak lekeleri
        vec2 dg=(w1*.34+w2*.3+w3*.26*(1.-smoothstep(150.,520.,cd))+w4*.2*(1.-smoothstep(25.,120.,cd)))*(.62+.5*uWind)*gp*(.45+.55*smoothstep(0.,.3,dep));
        dg*=1.+fo.g*1.1;
        float rsp=0.;if(uRain>.02&&cd<150.){float rf=(1.-smoothstep(50.,150.,cd))*uRain;vec3 a1=rip(vP*.62,uTime*1.25),a2=rip(vP*1.05+13.7,uTime*1.55);dg+=(a1.xy*.32+a2.xy*.26)*rf;rsp=(a1.z+a2.z*.7)*rf*.55;}
        vec3 n=normalize(vec3(-(g.x+dg.x),ny,-(g.y+dg.y)));
        float far=smoothstep(120.,900.,cd),ruz=clamp(uWind,0.,1.),sig=mix(.05,.13,smoothstep(8.,500.,cd))*(1.+.8*ruz+.5*uRain);vec3 nf=normalize(mix(n,vec3(0.,1.,0.),far*.85)); // uzakta yüzey düzleşir, dalgacıklar pürüze döner
        vec4 yr=yer3(vW);float gol=gunes3(vW+vec3(0.,.1,0.),vec3(0.,1.,0.),yr.g);
        float ndv=clamp(dot(nf,v),0.,1.),fr=.02+.98*pow(1.-ndv,5.*exp(-2.69*sig))/(1.+22.7*pow(sig,1.5)); // dalgalı denizin ortalama yansıtması
        // suyun kendi rengi: derinde koyu, sığda açık, kıyıda kum
        vec3 gsu=uGunE*(max(uGunS.y,0.)*mix(.35,1.,gol)),dis=gsu+uGokE;vec3 body=mix(uShal,uDeep,smoothstep(0.,.55,dep))*dis;body*=.88+.24*vn1(vP*.0045+vec2(uTime*.012,0.));
        body=mix(mix(vec3(.040,.038,.026)*dis,uShal*dis*1.3,.55),body,smoothstep(0.,.05,dep));
        vec2 sf=normalize(uGunS.xz+vec2(1e-4));float sss=pow(max(dot(v.xz,-sf),0.),3.)*clamp(vW.y/max(uAmp,.6)*.7+.25,0.,1.)*smoothstep(0.,.2,uGunS.y);
        body+=vec3(.0022,.020,.017)*uGunE*sss*gol+vec3(.0014,.0034,.0062)*smoothstep(.9,.05,dot(uGokE,vec3(.333))); // güneşe karşı dalga sırtından geçen ışık
        body=mix(body,uShal*dis*1.5,clamp(vCrest*.8+vW.y*.09,0.,.42)*(.2+.36*uSunK)*smoothstep(.1,.4,dep)); // dalga tepeleri ışık geçirir
        body=mix(body,vec3(.024,.058,.056)*dis,clamp(fo.g*.75+fo.r*.2,0.,.8)); // kabarcıklı su açık yeşile döner
        // yansıma: ayna dokusu (yoksa gökyüzü). Dalgacıklar yansımayı bakış yönünde (ekranda yukarı aşağı) uzatır
        vec3 r=reflect(-v,nf);r.y=abs(r.y)+.004;vec3 refl=uMirOn<1.?gokSis(gokRenk(r),r):vec3(0.);
        if(uMirOn>0.){vec2 vh=normalize(v.xz+1e-4);float ma=(.004+2.6/(cd+14.))*(1.-far*.7);vec2 muv=vMC.xy/vMC.w+vec2((n.x*vh.y-n.z*vh.x)*.55,-(n.x*vh.x+n.z*vh.y)*1.7)*ma;
          float sm=(.010+.026*smoothstep(4.,160.,cd))*(1.+1.2*ruz+uRain),lod=1.+1.1*smoothstep(10.,200.,cd)+ruz;vec3 mr=vec3(0.);
          #ifdef LITE
           for(int i=0;i<3;i++)mr+=textureLod(uMir,clamp(muv+vec2(0.,(float(i)-1.)*sm*.8),.002,.998),lod+.6).rgb;mr/=3.;
          #else
           float jt=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uSis.w,vec2(.06711056,.00583715))));for(int i=0;i<5;i++){float t=(float(i)+jt)*.4-1.;mr+=textureLod(uMir,clamp(muv+vec2(0.,t*sm),.002,.998),lod).rgb;}mr*=.2;
          #endif
          refl=mix(refl,mr,uMirOn);}
        vec3 c=mix(body,refl,fr*(1.-.45*clamp(fo.g+fo.r*.5,0.,1.)));
        // güneş (gece: ay) parıltısı: çözülemeyen dalgacıkların pürüzüyle yayılan gerçek parlama
        {vec3 n2=normalize(vec3(-(g.x+dg.x*1.7),ny,-(g.y+dg.y*1.7))),H=normalize(uGunS+v);n2=normalize(mix(n2,vec3(0.,1.,0.),far*.55));float nh=max(dot(n2,H),0.),nl=max(dot(n2,uGunS),0.),vh=max(dot(v,H),0.),al=mix(.055,.2,smoothstep(15.,800.,cd))*(1.+.5*ruz),a2=al*al,q=nh*nh*(a2-1.)+1.,Dg=a2/(3.14159*q*q),kk=al*.5,Vg=1./max(4.*(max(dot(n2,v),0.)*(1.-kk)+kk)*(nl*(1.-kk)+kk),.03);
          c+=uGunE*min(Dg*Vg*nl*(.02+.98*pow(1.-vh,5.)),14.)*gol*smoothstep(-.03,.06,uGunS.y);}
        // gece: kıyı lambalarının suya vuran sıcak ışığı
        if(uLamp.w>0.)c+=uLamp.rgb*uLamp.w*yr.b*(.02+.05*max(dg.x+dg.y,0.));
        // köpük: kıyıya vuran şeritler + rüzgârda dalga başlıkları
        float nz=vn1(vP*.21+vec2(uTime*.05,0.)),ft=smoothstep(.28,.72,vn1(wp*1.3+uTime*.22)*.6+vn1(wp*3.3-uTime*.3)*.4);
        float band=sin(dep*64.-uTime*1.15+nz*5.5);
        float shore=(1.-smoothstep(0.,.03,dep))*(.5+.5*smoothstep(-.3,.5,band))+(1.-smoothstep(.02,.1,dep))*smoothstep(.5,.97,band)*.5*ft;
        float wc=smoothstep(mix(.4,.27,uWind),mix(.62,.5,uWind),vCrest)*(1.-smoothstep(220.,760.,cd));if(wc>.01)wc*=cd<140.?mix(ft,.25+.75*lace(wp*.95+uTime*.1),1.-smoothstep(40.,140.,cd)):ft;
        // akıntı çizgileri (hep) ve rüzgâr çizgileri (rüzgârda): suyun hangi yöne aktığı / savrulduğu görünsün
        float sfd=(1.-smoothstep(60.,210.,cd))*smoothstep(.08,.3,dep);vec2 fpp=vec2(-uFlowD.y,uFlowD.x),wpp=vec2(-uWindD.y,uWindD.x);
        vec2 fa2=vec2(dot(pA,fpp),dot(pA,uFlowD)),fb2=vec2(dot(pB,fpp),dot(pB,uFlowD));float fl=0.;if(fm*sfd>.01){float s1=streak(fa2)*wa,s2=streak(fb2)*(1.-wa);float lk=1.-smoothstep(25.,75.,cd);if(s1>.01)s1*=mix(.3,lace(fa2*vec2(1.25,.5)),lk);if(s2>.01)s2*=mix(.3,lace(fb2*vec2(1.25,.5)),lk);fl=(s1+s2)*fm*uFlowK*sfd*.62;}
        vec2 wq=vec2(dot(wp,wpp),dot(wp,uWindD));float wl=0.;if(uWind*sfd>.01){wl=streak(wq*vec2(1.2,1.5));if(wl>.01)wl*=(.25+.75*mix(.3,lace(wq*vec2(1.1,.42)),1.-smoothstep(25.,75.,cd)))*uWind*sfd*.42;}
        // şamandıraların akıntı aşağısında bıraktığı iz
        float ow=0.;for(int i=0;i<4;i++){vec3 o=uObs[i];if(o.z>0.){vec2 q=vP-o.xy;float t=dot(q,uFlowD),s=dot(q,fpp);if(t>0.&&t<40.){float w2=o.z+t*.17;ow=max(ow,(1.-smoothstep(w2*.4,w2,abs(s)))*(1.-t/40.)*(.3+.7*ft));}}}
        vec3 kopuk=vec3(.80,.82,.82)*.31831*(uGunE*(max(dot(n,uGunS),0.)*.75+.25*max(uGunS.y,0.))*gol+uGokE*1.05+uLamp.rgb*uLamp.w*yr.b*.8);c=mix(c,kopuk,clamp(shore*(.12+.75*smoothstep(.38,.72,texture2D(tNz,vP*.21+uTime*.004).b*.6+texture2D(tNz,vP*.63).g*.45))+wc+fl+wl+(shf>.01?shf*(.1+.9*lace(vP*.85)):0.)+rsp+ow*uFlowK*fm*.75,0.,1.)*.85);
        // tekne ve gemi köpüğü: taze yerde yoğun, eskidikçe delik deşik dantel
        if(fo.r>.004){vec2 fp=vP+n.xz*.6;float n1=texture2D(tNz,fp*.055).g,n2=texture2D(tNz,fp*.17+.3).b,n3=texture2D(tNz,fp*.52+uTime*.004).g,n4=texture2D(tNz,fp*1.7).a,ce=1.-abs(texture2D(tNz,fp*.031).r*2.-1.),n5=texture2D(tNz,fp*.9+.6).b,pt=n1*.17+n2*.27+n3*.27+n5*.2+n4*.13+ce*.08,cv=smoothstep(1.03-fo.r*.8,1.03-fo.r*.8+.26,pt);cv*=1.-.42*smoothstep(.42,.72,n5)*(1.-.6*fo.g);
          vec3 ft3=uFoamT.w>.5?.6+.4*cos(6.2832*(fract((vP.x+vP.y)*.012)+vec3(0.,.33,.67))):uFoamT.rgb;c=mix(c,ft3*kopuk*1.12*(.62+.55*n3),cv*.92);}
        // iskele ve tur halkaları: suyun üstüne çizilir
        for(int i=0;i<6;i++){vec4 R=uRing[i];if(R.w>0.){vec2 q=vP-R.xy;float l=length(q),d=abs(l-R.z),wd=max(.32,cd*.0034),a=1.-smoothstep(wd,wd*1.7,d),N=uRingC[i].w;
          if(N<-900.){float lk=R.w*pow(1.-smoothstep(R.z*.08,R.z,l),2.);c+=uRingC[i].rgb*lk*(.1+.3*ft*ft+.25*max(dg.x+dg.y,0.));} // teknenin altındaki ışıltı
          else{float dash=N!=0.?step(.5,fract(atan(q.y,q.x)*abs(N)/6.2832)):1.;c=mix(c,uRingC[i].rgb,a*dash*R.w);if(N<0.)c=mix(c,uRingC[i].rgb,.15*R.w*(1.-smoothstep(R.z+3.,R.z+4.5,l)));}}}
        c=sisKat(c,vW,1.);
        gl_FragColor=vec4(c,1.);
        #include <colorspace_fragment>
      }`});
  WATER=new THREE.Mesh(g,WMAT);WATER.frustumCulled=false;noMir(WATER);scene.add(WATER);
}
// suya çizilen gölgeler ve halkalar (her karede doldurulur)
const WSH={n:0},WRG={n:0},_rc=new THREE.Color();
function shadowOnWater(){} // teknelerin suya düşen gölgesi artık gerçek gölge haritalarından gelir (v3_isik.js)
function ringOnWater(x,z,r,col,al,dash){if(WRG.n>=6||al<=0)return;const U=WMAT.uniforms,i=WRG.n++;U.uRing.value[i].set(x,z,r,al);_rc.set(col);U.uRingC.value[i].set(_rc.r,_rc.g,_rc.b,dash)}
function waterBegin(){shipWaves();WSH.n=0;WRG.n=0;WMAT.uniforms.uQS.value=Math.min(1,2/WAMP)}
/* akıntı ve rüzgârın görüntüsü: yön ve şiddet oyundaki itmeyle aynı kaynaktan (curAt, WX) gelir */
const FLOW={dx:0,dz:1,sp:6,k:.5,bits:null};
const inBos=(x,z)=>sst(770,880,x)*(1-sst(2580,2780,z));
function flowStep(dt){const U=WMAT.uniforms,c=curAt(1000,1000);let fx=c[0],fz=c[1],m=Math.hypot(fx,fz);const push=m;if(m<4.5){fx=-.6;fz=5;m=5.04} // Kolay'da itme yok ama su yine güneye akar
  FLOW.dx=fx/m;FLOW.dz=fz/m;FLOW.sp=5+push*.9;FLOW.k=clamp(.5+push/28,0,1);U.uFlowD.value.set(FLOW.dx,FLOW.dz);U.uFlowS.value=FLOW.sp;U.uFlowK.value=FLOW.k;
  const wl=Math.hypot(WX.wx,WX.wy);if(wl>.01)U.uWindD.value.set(WX.wx/wl,WX.wy/wl);U.uWindO.value.x+=U.uWindD.value.x*dt*(9+26*U.uWind.value)*U.uWind.value;U.uWindO.value.y+=U.uWindD.value.y*dt*(9+26*U.uWind.value)*U.uWind.value;
  // en yakın şamandıralar
  const near=BUOYM.map(g=>({g,d:Math.hypot(g.position.x-cam3.x,g.position.z-cam3.z)})).filter(o=>o.d<360).sort((a,b)=>a.d-b.d);
  for(let i=0;i<4;i++){const o=near[i];if(o)U.uObs.value[i].set(o.g.position.x,o.g.position.z,1.6);else U.uObs.value[i].z=0}
  // suda sürüklenen köpük parçaları
  const B=FLOW.bits;if(!B)return;for(let i=0;i<B.N;i++){const p=B.p[i],k=inBos(p.x,p.z);p.x+=FLOW.dx*FLOW.sp*k*dt+WX.wx*.35*dt;p.z+=FLOW.dz*FLOW.sp*k*dt+WX.wy*.35*dt;
    let rx=p.x-cam3.x,rz=p.z-cam3.z;if(rx>150)p.x-=300;else if(rx<-150)p.x+=300;if(rz>150)p.z-=300;else if(rz<-150)p.z+=300;
    const wet=depAt(p.x,p.z)>.06;B.pos[i*3]=p.x;B.pos[i*3+1]=wave(p.x,p.z,time)+.12;B.pos[i*3+2]=p.z;B.al[i]=wet?.3:0}
  B.g.attributes.position.needsUpdate=B.g.attributes.a.needsUpdate=true}
function buildFlowBits(){const N=TOUCH?70:110,pos=new Float32Array(N*3),al=new Float32Array(N),sz=new Float32Array(N),g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('a',new THREE.BufferAttribute(al,1));g.setAttribute('s',new THREE.BufferAttribute(sz,1));g.setAttribute('q',new THREE.BufferAttribute(new Float32Array(N).map(()=>Math.random()),1));
  const p=Array.from({length:N},(_,i)=>{sz[i]=.16+Math.random()*.2;return{x:boat.x+(Math.random()-.5)*300,z:boat.y+(Math.random()-.5)*300}});
  const m=new THREE.Points(g,SPRAY.mat);m.frustumCulled=false;m.layers.set(1);scene.add(m);FLOW.bits={N,pos,al,g,p}}
function waterEnd(){const U=WMAT.uniforms;for(let i=WRG.n;i<6;i++)U.uRing.value[i].w=0;}

/* ---------- ayna kamerası: sahneyi suyun altından ters çizer ---------- */
const _m={n:new THREE.Vector3(0,1,0),cp:new THREE.Vector3(),rot:new THREE.Matrix4(),look:new THREE.Vector3(),pl:new THREE.Plane(),q:new THREE.Vector4(),c4:new THREE.Vector4()};
function mirrorSize(){const pr=renderer.getPixelRatio(),w=Math.max(64,Math.round((cw||innerWidth)*pr*MIR.scale)),h=Math.max(64,Math.round((ch||innerHeight)*pr*MIR.scale));
  if(MIR.rt&&MIR.w===w&&MIR.h===h)return;if(MIR.rt)MIR.rt.dispose();MIR.w=w;MIR.h=h;MIR.rt=new THREE.WebGLRenderTarget(w,h,{type:POST.hdr?THREE.HalfFloatType:THREE.UnsignedByteType,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:true,depthBuffer:true});WMAT.uniforms.uMir.value=MIR.rt.texture}
function mirrorPass(dt){const U=WMAT.uniforms,want=MIR.on&&camera.position.y>1.5&&camera.position.y<260&&!(rp&&rp.e>.35)?1:0;
  MIR.k+=(want-MIR.k)*Math.min(1,dt*5);if(Math.abs(want-MIR.k)<.02)MIR.k=want;U.uMirOn.value=MIR.k;if(MIR.k<=0||!MIR.on)return;
  mirrorSize();camera.updateMatrixWorld();const C=MIR.cam,cp=_m.cp.setFromMatrixPosition(camera.matrixWorld);
  _m.rot.extractRotation(camera.matrixWorld);_m.look.set(0,0,-1).applyMatrix4(_m.rot).add(cp);
  C.position.set(cp.x,-cp.y,cp.z);C.up.set(0,1,0).applyMatrix4(_m.rot).reflect(_m.n);C.lookAt(_m.look.x,-_m.look.y,_m.look.z);
  C.far=camera.far;C.updateMatrixWorld();C.projectionMatrix.copy(camera.projectionMatrix);C.projectionMatrix.elements[8]*=-1; // ayna görüntüsü sağ-sol ters: ekran yana kaydırılmışsa kayma da ters çevrilir (yoksa kenarda yansıma çizgi çizgi olur)
  MIR.tm.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);MIR.tm.multiply(C.projectionMatrix);MIR.tm.multiply(C.matrixWorldInverse);
  // yakın kesme düzlemini su yüzeyine yatır: suyun altındaki hiçbir şey yansımaya girmez
  _m.pl.set(_m.n,-.06).applyMatrix4(C.matrixWorldInverse);const c4=_m.c4.set(_m.pl.normal.x,_m.pl.normal.y,_m.pl.normal.z,_m.pl.constant),P=C.projectionMatrix,q=_m.q;
  q.x=(Math.sign(c4.x)+P.elements[8])/P.elements[0];q.y=(Math.sign(c4.y)+P.elements[9])/P.elements[5];q.z=-1;q.w=(1+P.elements[10])/P.elements[14];
  c4.multiplyScalar(2/c4.dot(q));P.elements[2]=c4.x;P.elements[6]=c4.y;P.elements[10]=c4.z+1-.003;P.elements[14]=c4.w;
  const rt0=renderer.getRenderTarget(),sau=renderer.shadowMap.autoUpdate;renderer.shadowMap.autoUpdate=false;
  ENVU.uMirP.value=1;renderer.setRenderTarget(MIR.rt);renderer.render(scene,C);renderer.setRenderTarget(rt0);ENVU.uMirP.value=0;renderer.shadowMap.autoUpdate=sau}
