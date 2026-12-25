/* ================= Işık düzeni (Aralık 2026) =================
   Sahnedeki HER malzeme (nerede kurulmuş olursa olsun) aynı ışığı, sisi ve kamera verisini buradan alır:
    · güneş gölgesi: kademeli gölge haritaları (yakında çok keskin ve dibe yakın sert, uzaklaştıkça yumuşak), haritaların bittiği yerde şehrin yükseklik haritasından hesaplanan uzak gölge
    · dönen ışık: haritanın üstüne serilmiş ışık sondaları (190×285×4). Her sonda çevresindeki binalara, yamaçlara ışın atar; gökyüzünün ne kadarı görünüyor ve güneş alan duvarlardan
      ne renk ışık dönüyor, saklar. Güneş yer değiştirdikçe sondalar arka planda yeniden hesaplanır
    · hava: yere yakın yoğun, güneşe doğru parlayan, uzakta maviye kayan pus; rengi o yöndeki ufkun rengidir
    · kamera verisi (ikinci çıktı): nesnenin kendi hareketi, güneş ışığının ve ortam ışığının payı → temas gölgesi, köşe gölgesi, zamansal yumuşatma, hareket bulanıklığı bunları okur
   Kütüphanenin gölgelendirici parçaları (ShaderChunk) burada bir kez değiştirilir; malzemelere tek tek dokunulmaz.
   GFX.full: bilgisayar (hepsi) · GFX.lite: telefon ve pil tasarrufu (aynı ışık ve yüzeyler, hafif örnekleme; ikinci çıktı yok) */
const GFX={full:!TOUCH&&!ECO,lite:TOUCH||ECO,hdr:false,mrt:false,noise:false,frame:0,ui:false};
{const g=renderer.getContext(),x=renderer.extensions;GFX.hdr=!!(x.has('EXT_color_buffer_float')||x.has('EXT_color_buffer_half_float'));GFX.mrt=GFX.full&&GFX.hdr&&g.getParameter(g.MAX_DRAW_BUFFERS)>=4;GFX.noise=GFX.mrt}
const MAPB={x0:-420,z0:-780,w:3040,h:4560}; // ışık haritalarının kapladığı alan
const HF3=THREE.HalfFloatType,_v4=(x=0,y=0,z=0,w=0)=>new THREE.Vector4(x,y,z,w),_tek=(r,g,b,a)=>{const t=new THREE.DataTexture(new Uint8Array([r,g,b,a]),1,1);t.needsUpdate=true;return t};
/* tam ekran geçişleri (ara görüntüler) */
const FSQ={cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1),scn:new THREE.Scene(),m:null,st:[]};
{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));g.setAttribute('uv',new THREE.Float32BufferAttribute([0,0,2,0,0,2],2));FSQ.m=new THREE.Mesh(g,new THREE.MeshBasicMaterial());FSQ.m.frustumCulled=false;FSQ.scn.add(FSQ.m);FSQ.scn.matrixWorldAutoUpdate=false}
const fsMat=(fs,u,o)=>{const m=new THREE.ShaderMaterial(Object.assign({uniforms:u||{},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 vUv;\n'+fs,depthTest:false,depthWrite:false,fog:false,toneMapped:false},o||{}));m.userData.ara=1;return m};
function fsBas(){const R=renderer;FSQ.st.push([R.getRenderTarget(),R.autoClear,R.shadowMap.autoUpdate]);R.autoClear=false;R.shadowMap.autoUpdate=false}
function fsSon(){const s=FSQ.st.pop();renderer.setRenderTarget(s[0]);renderer.autoClear=s[1];renderer.shadowMap.autoUpdate=s[2]}
function fsq(mat,rt,layer){FSQ.m.material=mat;renderer.setRenderTarget(rt,layer||0);renderer.render(FSQ.scn,FSQ.cam)}
const rt3=(w,h,o)=>new THREE.WebGLRenderTarget(Math.max(1,w|0),Math.max(1,h|0),Object.assign({type:GFX.hdr?HF3:THREE.UnsignedByteType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,generateMipmaps:false},o||{}));

/** bütün malzemelerin paylaştığı canlı değerler */
const OU3={
  /* sis: x yoğunluk (1/m) · y 1/yükseklik ölçeği · z güneş saçılmasının başladığı uzaklık · w kare sırası */uSis:{value:_v4(.00025,1/130,0,0)},uSisQ:{value:.0005},uSisK:{value:new THREE.Vector3(.82,1,1.24)},
  /* ufkun rengi, güneşe göre yöne bağlı (1, cos, sin, cos2, sin2) */uSisU:{value:[0,1,2,3,4].map(()=>new THREE.Vector3())},uSisG:{value:new THREE.Vector3()},uGunS:{value:new THREE.Vector3(0,1,0)},/* gökyüzü fotoğrafının güneş yönü */uDomA:{value:new THREE.Vector2(1,0)},
  /* yer haritası: r zemin yüksekliği, g güneşin göründüğü en alçak yükseklik, b sokak lambası ışığı, a en üst yükseklik */tYer:{value:_tek(0,0,0,0)},uYerK:{value:_v4(MAPB.x0,MAPB.z0,1/MAPB.w,1/MAPB.h)},uYerA:{value:0},
  tPrb:{value:null},uPrb:{value:0},uLamp:{value:_v4()},
  tSg0:{value:null},tSg1:{value:null},tSg2:{value:null},tSgR:{value:null},uSgM:{value:[new THREE.Matrix4(),new THREE.Matrix4(),new THREE.Matrix4()]},/* gölge pikselinin boyu ×3, güç */uSgT:{value:_v4(.1,.1,.1,0)},/* 1/harita boyu, derinlik aralığı */uSgS:{value:_v4(1/2048,1/2048,1/2048,1800)},
  /* önceki karenin görüş matrisi; oyuncu teknesinin bir karedeki hareketi (şimdiki yer → önceki yer) */uOnce:{value:new THREE.Matrix4()},uHero:{value:new THREE.Matrix4()},
  /* arayüz katmanı: sahnenin derinliği (yazılar binaların arkasında kalabilsin) */tUiD:{value:null},uUiD:{value:_v4()},uUiJ:{value:new THREE.Vector2()},uUiE:{value:1},uFlashE:{value:0}};
{const t=new THREE.Data3DTexture(new Uint8Array([255,0,0,0]),1,1,1);t.needsUpdate=true;OU3.tPrb.value=t}

/* ---------- gölgelendirici kitaplığı ---------- */
const SIS_GL=`
uniform vec4 uSis;uniform float uSisQ;uniform vec3 uSisK;uniform vec3 uSisU[5];uniform vec3 uSisG;uniform vec3 uGunS;uniform vec2 uDomA;
/* d yönündeki ufkun rengi */
vec3 sisUfuk(vec3 d){vec2 h=d.xz/max(length(d.xz),1e-4);float c=dot(h,uDomA),k=h.y*uDomA.x-h.x*uDomA.y;return max(uSisU[0]+uSisU[1]*c+uSisU[2]*k+uSisU[3]*(2.*c*c-1.)+uSisU[4]*(2.*c*k),vec3(0.));}
vec3 sisGun(vec3 d){float m=max(dot(d,uGunS),0.);return uSisG*(.10*pow(m,3.)+.30*pow(m,14.)+.6*pow(m,90.));}
/* c yüksekliğindeki gözden y yüksekliğindeki, sd uzaklıktaki noktaya havanın geçirgenliği */
vec3 sisGecir(float c,float y,float sd){float a=max(c,0.)*uSis.y,b=max(y,0.)*uSis.y,f=b-a,H=abs(f)<1e-3?exp(-a):(exp(-a)-exp(-b))/f,q=uSisQ*sd;return exp(-(uSis.x*sd+q*q)*H*uSisK);}
vec3 sisKat(vec3 c,vec3 p,float ek){vec3 v=p-cameraPosition;float sd=max(length(v),1e-3);vec3 d=v/sd,T=sisGecir(cameraPosition.y,p.y,sd);return c*T+(sisUfuk(d)+sisGun(d)*smoothstep(0.,300.,sd-uSis.z))*ek*(1.-T);}
`;
const PRBN=GFX.lite?3:4;
const ISIK_GL=`
uniform highp sampler2D tYer;uniform vec4 uYerK;uniform float uYerA;uniform highp sampler3D tPrb;uniform float uPrb;uniform vec4 uLamp;
vec3 gWP=vec3(0.);vec3 gWN=vec3(0.,1.,0.);vec4 gYer=vec4(-6.,-99.,0.,-6.);
/* gOyuk: dokunun oyuk gölgesi · gGolge: güneş görünüyor mu · gGunK: malzemenin kendi güneş payı · gF0: dik bakışta yansıtma · gYansi: ekran yansıması işareti · gDirekt, gDolayli: ışığın payları · gPar: parlama payı */
float gOyuk=1.;float gGolge=1.;float gGunK=1.;float gF0=.04;float gYansi=0.;float gPar=1.;vec3 gDirekt=vec3(0.);vec3 gDolayli=vec3(0.);vec3 gOnce3=vec3(0.);vec3 gGecir=vec3(0.);
vec4 yer3(vec3 p){vec2 u=(p.xz-uYerK.xy)*uYerK.zw;return uYerA<.5||u.x<=0.||u.y<=0.||u.x>=1.||u.y>=1.?vec4(-6.,-99.,0.,-6.):textureLod(tYer,u,0.);}
#define PN ${PRBN}.
/* ışık sondaları: V gökyüzünün göründüğü pay, R G B çevreden dönen ışık (yöne bağlı) */
void prb3(vec3 p,float gy,out vec4 V,out vec4 R,out vec4 G,out vec4 B){if(uPrb<.5){V=vec4(1.,0.,0.,0.);R=G=B=vec4(0.);return;}
  vec2 u=(p.xz-uYerK.xy)*uYerK.zw,e=min(u,1.-u);float ic=smoothstep(0.,.02,min(e.x,e.y)),l=clamp(log2(max(p.y-max(gy,0.)-1.5,0.)*.125+1.),0.,PN-1.)+.5;
  V=textureLod(tPrb,vec3(u,l/(4.*PN)),0.);R=textureLod(tPrb,vec3(u,(l+PN)/(4.*PN)),0.)*ic;G=textureLod(tPrb,vec3(u,(l+2.*PN)/(4.*PN)),0.)*ic;B=textureLod(tPrb,vec3(u,(l+3.*PN)/(4.*PN)),0.)*ic;V=mix(vec4(1.,0.,0.,0.),V,ic);}
/* sokak lambaları (gece): yer haritasındaki ışık havuzu; duvarlar önlerindeki havuzdan aydınlanır */
float lamba3(vec3 p,vec3 n){vec4 y=yer3(p+vec3(n.x,0.,n.z)*2.6);float h=p.y-max(y.x,0.);return y.b*exp(-max(h-7.,0.)*.22)*mix(.62+.38*n.y,.9,step(.7,n.y))*smoothstep(-3.,-.5,h);}
`;
/* güneş gölgesi. p: dünya konumu, n: yüzeyin gerçek normali, fy: o noktada güneşin göründüğü en alçak yükseklik (uzak gölge) */
const GOLGE_GL=n=>`
uniform vec4 uSgT;
#if ${n} > 0
uniform mat4 uSgM[3];uniform vec4 uSgS;uniform highp sampler2DShadow tSg0;uniform highp sampler2DShadow tSg1;
#if ${n} > 2
uniform highp sampler2DShadow tSg2;
#endif
#ifdef GURULTU
uniform highp sampler2D tSgR;
float sgCoz(vec4 v){return dot(v,vec4(255./256.,255./65536.,255./16777216.,1./16777216.));}
${[8,5,3].map(k=>`float sgV${k}(highp sampler2DShadow m,vec3 q,float R,float a0){float s=0.;for(int i=0;i<${k};i++){float r=sqrt((float(i)+.5)/${k}.),a=a0+float(i)*2.39996;s+=textureLod(m,vec3(q.xy+vec2(cos(a),sin(a))*r*R,q.z),0.);}return s/${k}.;}`).join('\n')}
#endif
float sgTen(highp sampler2DShadow m,vec3 q,float t){vec2 e=vec2(t,0.);return textureLod(m,q,0.)*.25+(textureLod(m,vec3(q.xy+e.xy,q.z),0.)+textureLod(m,vec3(q.xy-e.xy,q.z),0.)+textureLod(m,vec3(q.xy+e.yx,q.z),0.)+textureLod(m,vec3(q.xy-e.yx,q.z),0.))*.125+(textureLod(m,vec3(q.xy+e.xx,q.z),0.)+textureLod(m,vec3(q.xy-e.xx,q.z),0.)+textureLod(m,vec3(q.xy+vec2(t,-t),q.z),0.)+textureLod(m,vec3(q.xy+vec2(-t,t),q.z),0.))*.0625;}
vec3 sgYer(int i,vec3 p,vec3 n){float k=clamp(1.-dot(n,uGunS),.25,1.);return i==0?(uSgM[0]*vec4(p+n*uSgT.x*1.7*k,1.)).xyz:i==1?(uSgM[1]*vec4(p+n*uSgT.y*1.7*k,1.)).xyz:(uSgM[2]*vec4(p+n*uSgT.z*1.7*k,1.)).xyz;}
float sgE(vec3 q){return q.z<0.||q.z>1.?2.:max(abs(q.x-.5),abs(q.y-.5))*2.;}
#endif
float gunes3(vec3 p,vec3 n,float fy){if(uSgT.w<.004)return 1.;float uz=smoothstep(-1.4,2.2,p.y-fy);
#if ${n} > 0
  float s=uz;float a0=0.;
  #ifdef GURULTU
   a0=fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*uSis.w,vec2(.06711056,.00583715))))*6.2832;
  #endif
  vec3 q=sgYer(0,p,n);float w0=1.-smoothstep(.86,.98,sgE(q)),s0=1.;
  if(w0>0.){
  #ifdef GURULTU
    /* engel arama: gölgeyi düşüren yüzey ne kadar uzakta? yakınsa kenar keskin, uzaksa yumuşak */
    float bs=0.,bn=0.;for(int i=0;i<4;i++){float r=sqrt((float(i)+.5)*.25),a=a0*1.7+float(i)*2.39996,d=sgCoz(textureLod(tSgR,q.xy+vec2(cos(a),sin(a))*r*14.*uSgS.x,0.));if(d<q.z-.00002){bs+=d;bn+=1.;}}
    if(bn>.5){float me=max(q.z-bs/bn,0.)*uSgS.w;s0=sgV8(tSg0,q,clamp(me*.013/uSgT.x,1.15,12.)*uSgS.x,a0);}
  #else
    s0=sgTen(tSg0,q,uSgS.x*1.1);
  #endif
  }
  if(w0<1.){q=sgYer(1,p,n);float w1=1.-smoothstep(.88,.98,sgE(q)),s1=1.;
    if(w1>0.){
    #ifdef GURULTU
      s1=sgV5(tSg1,q,uSgS.y*1.7,a0);
    #else
      s1=sgTen(tSg1,q,uSgS.y);
    #endif
    }
    #if ${n} > 2
    if(w1<1.){q=sgYer(2,p,n);float w2=1.-smoothstep(.9,.99,sgE(q));if(w2>0.)s=mix(uz,
      #ifdef GURULTU
        sgV3(tSg2,q,uSgS.z*1.5,a0)
      #else
        sgTen(tSg2,q,uSgS.z)
      #endif
      ,w2);}
    #endif
    s=mix(s,s1,w1);}
  s=mix(s,s0,w0);return mix(1.,s,uSgT.w);
#else
  return mix(1.,uz,uSgT.w);
#endif
}`;

/* ---------- her malzemeye giren ortak kanca ---------- */
{const P=THREE.Material.prototype,B=THREE;
 const ek=m=>{const add=m.blending===B.AdditiveBlending||(m.blending===B.CustomBlending&&m.blendDst===B.OneFactor),pre=m.blending===B.CustomBlending&&m.blendSrc===B.OneFactor,u=m.userData||{};return(m.transparent?'s':'')+(add?'k':'')+(pre?'o':'')+(GFX.mrt?'v':'')+(u.hareket?'h'+u.hareket:'')+(GFX.noise?'g':'')+(GFX.lite?'l':'')+(u.ui?'u':'')+(u.kup?'p':'')+(u.tepki?'t':'')+(u.canli?'c':'')};
 function kanca(sh,r){if(this._oz3)this._oz3.call(this,sh,r);const u=this.userData||{};if(u.ara||this.isMeshDepthMaterial||this.isMeshDistanceMaterial)return;
   if(this.isShaderMaterial){ // özel gölgelendirici: ikinci çıktıya dokunmadığını bildirir
     if(GFX.mrt&&!/layout\s*\(\s*location/.test(sh.fragmentShader))sh.fragmentShader='layout(location = 1) out highp vec4 pc_veri;\n'+sh.fragmentShader.replace(/void\s+main\s*\(\s*(void)?\s*\)\s*\{/,'void main(){pc_veri=vec4('+(this.blending===B.MultiplyBlending?'1.':'0.')+');');
     if(GFX.mrt&&u.tepki){const f=sh.fragmentShader,k=f.lastIndexOf('}');sh.fragmentShader=f.slice(0,k)+'pc_veri=vec4(0.,0.,-2.,gl_FragColor.a);}'}
     if(GFX.mrt&&u.ui){sh.uniforms.tUiD=OU3.tUiD;sh.uniforms.uUiD=OU3.uUiD;sh.fragmentShader=sh.fragmentShader.replace('void main(){','uniform highp sampler2D tUiD;uniform vec4 uUiD;\nvoid main(){if(uUiD.w>.5){float d=texture2D(tUiD,gl_FragCoord.xy*uUiD.xy).x,f=uUiD.z,a=f/(f-(f-1.)*d),b=f/(f-(f-1.)*gl_FragCoord.z);if(d<.99999&&b>a+.15)discard;}')}
     return}
   for(const k in OU3)if(!sh.uniforms[k])sh.uniforms[k]=OU3[k];const e=ek(this),d=(e.includes('s')?'#define SEFFAF\n':'')+(e.includes('k')?'#define SIS_KARA\n':'')+(e.includes('o')?'#define ON_CARPIM\n':'')+(GFX.mrt?'#define VERI\n':'')+(u.hareket?'#define HAREKET '+u.hareket+'\n':'')+(GFX.noise?'#define GURULTU\n':'')+(GFX.lite?'#define LITE\n':'')+(u.ui?'#define UI3\n':'')+(u.kup?'#define KUP3\n':'')+(u.canli?'#define CANLI\n':'');
   const lit=this.isMeshStandardMaterial;sh.vertexShader=d+sh.vertexShader;
   sh.fragmentShader=d+SIS_GL+(lit?ISIK_GL+GOLGE_GL(SGL.N)+(u.kup?KUP_GL:''):'')+'\n'+sh.fragmentShader}
 Object.defineProperty(P,'onBeforeCompile',{configurable:true,get(){return kanca},set(f){this._oz3=f}});
 Object.defineProperty(P,'customProgramCacheKey',{configurable:true,get(){return function(){return(this._ka3?this._ka3():this._oz3?this._oz3.toString():'')+'|'+ek(this)}},set(f){this._ka3=f}})}

/* ---------- kütüphane parçaları ---------- */
{const C=THREE.ShaderChunk,deg=(k,a,b)=>{if(!C[k].includes(a))console.warn('gölgelendirici parçası bulunamadı',k,a.slice(0,50));C[k]=C[k].replace(a,()=>b)};
 C.fog_pars_vertex=`
#ifdef USE_FOG
varying vec3 vSisP;
#endif
#ifdef HAREKET
varying vec3 vHrA;varying vec3 vHrB;uniform mat4 uOnce;uniform mat4 uHero;
#endif
`;
 C.fog_vertex=`
#ifdef USE_FOG
 vSisP=mvPosition.xyz;
#endif
#ifdef HAREKET
 {vec4 hw=vec4(cameraPosition+mvPosition.xyz*mat3(viewMatrix),1.),ho=uHero*hw;vHrA=(uOnce*ho).xyw;vHrB=(uOnce*hw).xyw;}
#endif
`;
 C.fog_pars_fragment=`
#ifdef USE_FOG
varying vec3 vSisP;
#define vFogDepth (-vSisP.z)
#endif
#ifdef HAREKET
varying vec3 vHrA;varying vec3 vHrB;
#endif
#ifdef VERI
layout(location=1) out highp vec4 pc_veri;
#endif
#ifdef UI3
uniform highp sampler2D tUiD;uniform vec4 uUiD;uniform vec2 uUiJ;uniform float uUiE;
#endif
`;
 C.fog_fragment=''; // sis, aşağıda opaque_fragment içinde uygulanır
 C.opaque_fragment=`
#ifdef OPAQUE
diffuseColor.a=1.;
#endif
gl_FragColor=vec4(outgoingLight,diffuseColor.a);
#ifdef UI3
 gl_FragColor.rgb*=uUiE;
 if(uUiD.w>.5){float f=uUiD.z,b=f/(f-(f-1.)*gl_FragCoord.z),V=0.;ivec2 mx=textureSize(tUiD,0);vec2 q=gl_FragCoord.xy*uUiD.xy*vec2(mx)+uUiJ-.5,k=floor(q);q-=k; // derinlik dört komşudan okunur: yazının bir çatının arkasına girdiği yer pürüzsüz kalır
  for(int i=0;i<4;i++){ivec2 o=ivec2(i&1,i>>1);float d=texelFetch(tUiD,clamp(ivec2(k)+o,ivec2(0),mx-1),0).x,a=f/(f-(f-1.)*d);V+=(o.x==1?q.x:1.-q.x)*(o.y==1?q.y:1.-q.y)*(d<.99999&&b>a*1.004+.3?0.:1.);}if(V<.02)discard;gl_FragColor.a*=smoothstep(.1,.9,V);}
#endif
{float sT=1.;
#ifdef USE_FOG
 vec3 sp=vSisP*mat3(viewMatrix);float sd=max(length(sp),1e-3);vec3 sw=sp/sd,T=sisGecir(cameraPosition.y,cameraPosition.y+sp.y,sd);sT=T.y;
 #ifdef SIS_KARA
  gl_FragColor.rgb*=T;
 #else
  vec3 si=sisUfuk(sw)+sisGun(sw)*smoothstep(0.,300.,sd-uSis.z);
  #ifdef ON_CARPIM
   si*=gl_FragColor.a;
  #endif
  gl_FragColor.rgb=gl_FragColor.rgb*T+si*(1.-T);
 #endif
#endif
#ifdef VERI
 #ifdef SEFFAF
  pc_veri=vec4(0.);
 #else
  vec2 hz=vec2(0.);float vD=0.,vI=0.;
  #ifdef HAREKET
   hz=(vHrA.xy/vHrA.z-vHrB.xy/vHrB.z)*.5;
  #endif
  #ifdef STANDARD
   float vl=sT/(dot(gl_FragColor.rgb,vec3(.2126,.7152,.0722))+1e-5);vD=clamp(dot(gDirekt,vec3(.2126,.7152,.0722))*vl,0.,1.);vI=clamp(dot(gDolayli,vec3(.2126,.7152,.0722))*vl,0.,1.);gl_FragColor.a+=gYansi;
  #endif
  #ifdef CANLI
   vD=-1.55;
  #endif
  pc_veri=vec4(hz,vD,vI);
 #endif
#endif
}
`;
 // ışık: yalnız ilk yön ışığı (güneş ya da ay) aydınlatır; ötekiler gölge kademelerinin kameralarıdır
 C.shadowmap_pars_vertex='';C.shadowmap_vertex='';C.shadowmap_pars_fragment='';C.shadowmask_pars_fragment='';
 deg('lights_physical_fragment','vec3( 0.04 ), diffuseColor.rgb, metalnessFactor','vec3( gF0 ), diffuseColor.rgb, metalnessFactor');
 deg('lights_fragment_begin','vec3 geometryPosition = - vViewPosition;',`gWP=cameraPosition-vViewPosition*mat3(viewMatrix);gWN=normalize(nonPerturbedNormal*mat3(viewMatrix));gYer=yer3(gWP);
#ifdef STANDARD
 material.specularF90*=gPar*mix(1.,max(1.-material.roughness,.06),.72);material.specularColor*=gPar;
#endif
vec3 geometryPosition=-vViewPosition;`);
 {const a=C.lights_fragment_begin.indexOf('#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )'),b=C.lights_fragment_begin.indexOf('#if ( NUM_RECT_AREA_LIGHTS > 0 )');if(a<0||b<0)console.warn('ışık parçası bulunamadı');
  C.lights_fragment_begin=C.lights_fragment_begin.slice(0,a)+`
#if (NUM_DIR_LIGHTS > 0) && defined(RE_Direct) && defined(STANDARD)
 getDirectionalLightInfo(directionalLights[0],directLight);gGolge=dot(geometryNormal,directLight.direction)>-.05||gGunK>1.5?gunes3(gWP,gWN,gYer.g):1.;gOnce3=reflectedLight.directDiffuse+reflectedLight.directSpecular;directLight.color*=gGolge*min(gGunK,1.);
 RE_Direct(directLight,geometryPosition,geometryNormal,geometryViewDir,geometryClearcoatNormal,material,reflectedLight);reflectedLight.directSpecular=min(reflectedLight.directSpecular,vec3(24.));
 if(gGecir.g>0.){float gk=max(dot(-geometryViewDir,directLight.direction),0.);reflectedLight.directDiffuse+=directLight.color*gGecir*RECIPROCAL_PI*(.3*clamp(.4-dot(geometryNormal,directLight.direction),0.,1.)+.75*gk*gk*gk);} // yapraktan, kumaştan geçen ışık
#endif
`+C.lights_fragment_begin.slice(b)}
 C.lights_fragment_maps+=`
#if defined(USE_ENVMAP) && defined(STANDARD) && defined(RE_IndirectSpecular)
{vec3 nW=normalize(geometryNormal*mat3(viewMatrix)),rW=reflect(-geometryViewDir,geometryNormal)*mat3(viewMatrix);vec4 pV,pR,pG,pB;prb3(gWP,gYer.x,pV,pR,pG,pB);
 float vn=clamp(pV.x+dot(pV.yzw,nW),0.,1.),vr=clamp(pV.x+1.5*dot(pV.yzw,rW),0.,1.);vr=mix(smoothstep(.3,.7,vr),vr,clamp(material.roughness*1.6,0.,1.));
 vec3 eb=max(vec3(pR.x+dot(pR.yzw,nW),pG.x+dot(pG.yzw,nW),pB.x+dot(pB.yzw,nW)),vec3(0.)),lr=max(vec3(pR.x+1.5*dot(pR.yzw,rW),pG.x+1.5*dot(pG.yzw,rW),pB.x+1.5*dot(pB.yzw,rW)),vec3(0.))*RECIPROCAL_PI;
 iblIrradiance=(iblIrradiance*vn+eb)*gOyuk;radiance=mix(lr,radiance,vr)*mix(1.,gOyuk,.7);
 #ifdef KUP3
  {vec4 k=kup3(rW,material.roughness);radiance=radiance*(1.-k.a)+k.rgb;}
 #endif
 #ifdef USE_CLEARCOAT
  vec3 rC=reflect(-geometryViewDir,geometryClearcoatNormal)*mat3(viewMatrix);float vc=smoothstep(.3,.7,clamp(pV.x+1.5*dot(pV.yzw,rC),0.,1.));clearcoatRadiance=mix(max(vec3(pR.x+1.5*dot(pR.yzw,rC),pG.x+1.5*dot(pG.yzw,rC),pB.x+1.5*dot(pB.yzw,rC)),vec3(0.))*RECIPROCAL_PI,clearcoatRadiance,vc);
  #ifdef KUP3
   {vec4 k=kup3(rC,material.clearcoatRoughness);clearcoatRadiance=clearcoatRadiance*(1.-k.a)+k.rgb;}
  #endif
 #endif
}
#endif
`;
 C.aomap_fragment+=`
#ifdef STANDARD
 gDirekt=max(reflectedLight.directDiffuse+reflectedLight.directSpecular-gOnce3,vec3(0.));
 if(uLamp.w>0.)reflectedLight.indirectDiffuse+=uLamp.rgb*(lamba3(gWP,normalize(geometryNormal*mat3(viewMatrix)))*uLamp.w*gOyuk)*material.diffuseColor;
 gDolayli=reflectedLight.indirectDiffuse+reflectedLight.indirectSpecular*.6;
#endif
`}

/* ---------- kademeli gölge haritaları ---------- */
const SGL={N:SHADOWS?(GFX.full?3:2):0,L:[],half:GFX.full?[42,170,660]:[46,260],size:GFX.full?[2048,2048,2048]:[1024,1024],D:900,far:1800,f:[],sun:new THREE.Vector3(),ready:0};
const _sf=new THREE.Vector3(),_sr=new THREE.Vector3(),_su=new THREE.Vector3(),_sd=new THREE.Vector3();
if(SGL.N){renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.BasicShadowMap;
  for(let i=0;i<SGL.N;i++){const l=i?new THREE.DirectionalLight('#000000',0):sunL,c=l.shadow,S=SGL.size[i],h=SGL.half[i],tx=2*h/S;if(i)scene.add(l,l.target);SGL.L.push(l);l.castShadow=true;c.mapSize.set(S,S);Object.assign(c.camera,{left:-h,right:h,top:h,bottom:-h,near:1,far:SGL.far});c.camera.updateProjectionMatrix();c.autoUpdate=false;c.needsUpdate=true;c.bias=c.normalBias=0;
    const dt=new THREE.DepthTexture(S,S,THREE.UnsignedIntType);dt.minFilter=dt.magFilter=THREE.LinearFilter;dt.compareFunction=THREE.LessEqualCompare; // karşılaştırmalı okuma: ekran kartı kenarı kendisi yumuşatır
    c.map=new THREE.WebGLRenderTarget(S,S,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthTexture:dt,generateMipmaps:false});
    const um=c.updateMatrices;c.updateMatrices=function(q){um.call(this,q);const M=OU3.uSgM.value[i].copy(this.matrix);M.elements[14]-=(tx*.55+.02)/SGL.far};
    OU3['tSg'+i].value=dt;if(!i)OU3.tSgR.value=c.map.texture;OU3.uSgT.value.setComponent(i,tx);OU3.uSgS.value.setComponent(i,1/S)}
  OU3.uSgS.value.w=SGL.far}
/* yakın kademe her karede, uzaktakiler seyrek çizilir; harita gölge pikseline oturtulur ki kenarlar kıpırdamasın */
function sgStep(){if(!SGL.N)return;const f=GFX.frame;camera.getWorldDirection(_sd);const l=Math.hypot(_sd.x,_sd.z)||1,dx=_sd.x/l,dz=_sd.z/l,turn=SGL.sun.angleTo(SUN)>.003,per=GFX.full?(KAD()>1?[1,3,20]:[1,2,10]):[2,24];
  _sr.set(SUN.z,0,-SUN.x).normalize();_su.crossVectors(SUN,_sr).normalize();
  for(let i=0;i<SGL.N;i++){const h=SGL.half[i],F=SGL.f[i],x=camera.position.x+dx*h*.6,z=camera.position.z+dz*h*.6;if(F&&f%per[i]!==i%per[i]&&Math.hypot(x-F[0],z-F[1])<h*.22&&!(turn&&i<2))continue;SGL.f[i]=[x,z];
    const tx=2*h/SGL.size[i],a=x*_sr.x+z*_sr.z,b=x*_su.x+z*_su.z,c=x*SUN.x+z*SUN.z,L=SGL.L[i];_sf.set(0,0,0).addScaledVector(_sr,Math.round(a/tx)*tx).addScaledVector(_su,Math.round(b/tx)*tx).addScaledVector(SUN,c);
    L.target.position.copy(_sf);L.position.copy(_sf).addScaledVector(SUN,SGL.D);L.updateMatrixWorld();L.target.updateMatrixWorld();L.shadow.needsUpdate=OU3.uSgT.value.w>.004}
  if(turn)SGL.sun.copy(SUN)}

/* ---------- yer haritası: kuşbakışı yükseklik + renk, sokak lambalarının ışık havuzları, uzak gölge ---------- */
const YER={hm:null,gm:null,lm:null,a:null,b:null,out:null,sun:new THREE.Vector3(0,-1,0),w:0,h:0,list:[],lamps:[]}; // list: [mesh, zemin mi]; lamps: [x, y, z, güç]
function yerKur(){if(!GFX.hdr)return;const q=GFX.lite?4:2.5,W=YER.w=Math.round(MAPB.w/q),H=YER.h=Math.round(MAPB.h/q),tk={format:THREE.RedFormat};
  YER.hm=rt3(W,H,{depthBuffer:true});YER.gm=rt3(W,H,{depthBuffer:true,...tk});YER.lm=rt3(W,H,tk);YER.a=rt3(W,H,tk);YER.b=rt3(W,H,tk);YER.out=rt3(W,H);
  const mk=vc=>{const m=new THREE.ShaderMaterial({vertexColors:vc,side:THREE.DoubleSide,uniforms:{uK:OU3.uYerK,uC:{value:new THREE.Color('#fff')}},
    vertexShader:`uniform vec4 uK;uniform vec3 uC;varying vec3 vC;varying float vY;void main(){vec4 w=vec4(position,1.);
      #ifdef USE_INSTANCING
       w=instanceMatrix*w;
      #endif
      w=modelMatrix*w;vC=uC;
      #ifdef USE_COLOR
       vC*=color;
      #endif
      #ifdef USE_INSTANCING_COLOR
       vC*=instanceColor;
      #endif
      vY=w.y;vec2 u=(w.xz-uK.xy)*uK.zw;gl_Position=vec4(u*2.-1.,.9-(w.y+30.)/300.*1.8,1.);}`,
    fragmentShader:'varying vec3 vC;varying float vY;void main(){gl_FragColor=vec4(vY,vC);}'});m.userData.ara=1;return m},M=[mk(false),mk(true)];
  fsBas();const S=new THREE.Scene(),bos=fsMat('void main(){gl_FragColor=vec4(-6.,.03,.06,.07);}');S.matrixWorldAutoUpdate=false;
  const ciz=(L,rt)=>{const es=L.map(m=>[m,m.material,m.frustumCulled,m.layers.mask,m.visible]);for(const m of L){m.updateMatrixWorld();m.material=M[m.geometry.attributes.color&&!m.isInstancedMesh?1:0];m.frustumCulled=false;m.layers.mask=1;m.visible=true}S.children=L;fsq(bos,rt);renderer.clearDepth();renderer.render(S,FSQ.cam);for(const e of es){e[0].material=e[1];e[0].frustumCulled=e[2];e[0].layers.mask=e[3];e[0].visible=e[4]}S.children=[]};
  ciz(YER.list.map(q=>q[0]),YER.hm);ciz(YER.list.filter(q=>q[1]).map(q=>q[0]),YER.gm);
  // lambalar: her biri yerde yumuşak bir ışık havuzu
  {const n=YER.lamps.length,g=new THREE.InstancedBufferGeometry(),o=new Float32Array(Math.max(1,n)*3);YER.lamps.forEach((p,i)=>o.set([p[0],p[2],p[3]],i*3));g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3));g.setAttribute('aO',new THREE.InstancedBufferAttribute(o,3));g.instanceCount=n;
   const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,uniforms:{uK:OU3.uYerK},vertexShader:'attribute vec3 aO;uniform vec4 uK;varying vec3 vP;void main(){vP=vec3(position.xy*30.,aO.z);vec2 u=(aO.xy+position.xy*30.-uK.xy)*uK.zw;gl_Position=vec4(u*2.-1.,0.,1.);}',fragmentShader:'varying vec3 vP;void main(){float d=length(vP.xy);gl_FragColor=vec4(vP.z*pow(1.+d*d/60.,-1.5)*smoothstep(30.,18.,d),0.,0.,0.);}'});m.userData.ara=1;
   fsq(fsMat('void main(){gl_FragColor=vec4(0.);}'),YER.lm);if(n){const q=new THREE.Mesh(g,m);q.frustumCulled=false;S.children=[q];renderer.render(S,FSQ.cam);S.children=[];g.dispose()}}
  YER.m0=fsMat('uniform sampler2D t;uniform vec3 d;void main(){vec2 u=vUv+d.xy;float h=u.x<0.||u.y<0.||u.x>1.||u.y>1.?-6.:texture2D(t,u).r;gl_FragColor=vec4(h-d.z,0.,0.,1.);}',{t:{value:YER.hm.texture},d:{value:new THREE.Vector3()}});
  YER.m1=fsMat('uniform sampler2D t;uniform vec3 d;void main(){vec2 u=vUv+d.xy;float a=texture2D(t,vUv).r,b=u.x<0.||u.y<0.||u.x>1.||u.y>1.?-99.:texture2D(t,u).r-d.z;gl_FragColor=vec4(max(a,b),0.,0.,1.);}',{t:{value:null},d:{value:new THREE.Vector3()}});
  YER.mc=fsMat('uniform sampler2D tG,tF,tL,tH;void main(){gl_FragColor=vec4(texture2D(tG,vUv).r,texture2D(tF,vUv).r,texture2D(tL,vUv).r,texture2D(tH,vUv).r);}',{tG:{value:YER.gm.texture},tF:{value:null},tL:{value:YER.lm.texture},tH:{value:YER.hm.texture}});
  fsSon();OU3.tYer.value=YER.out.texture;OU3.uYerA.value=1;uzakGolge(true)}
/* uzak gölge: haritanın her noktasında güneşin göründüğü en alçak yükseklik; adım her geçişte iki katına çıkar (10 ucuz geçiş). Güneş yarım derece dönünce yenilenir */
function uzakGolge(f){if(!YER.out||(!f&&YER.sun.angleTo(SUN)<.007))return;YER.sun.copy(SUN);const el=Math.max(SUN.y,.045),hl=Math.hypot(SUN.x,SUN.z)||1,tan=el/Math.sqrt(1-el*el),dx=SUN.x/hl/MAPB.w,dz=SUN.z/hl/MAPB.h,px=MAPB.w/YER.w;fsBas();
  YER.m0.uniforms.d.value.set(dx*5,dz*5,tan*5);fsq(YER.m0,YER.a);let s=YER.a,d=YER.b;for(let a=px;a<1600;a*=2){YER.m1.uniforms.t.value=s.texture;YER.m1.uniforms.d.value.set(dx*a,dz*a,tan*a);fsq(YER.m1,d);[s,d]=[d,s]}
  YER.mc.uniforms.tF.value=s.texture;fsq(YER.mc,YER.out);fsSon()}

/* ---------- ışık sondaları (dönen ışık) ---------- */
const PRB={on:false,nx:0,nz:0,at:null,vol:null,row:-1,mix:0,n:10,first:true,snap:{s:new THREE.Vector3(0,-1,0),k:-1,l:-1},m:null,c:null};
function prbKur(){if(!YER.out)return;const cell=GFX.lite?24:16,nx=PRB.nx=Math.round(MAPB.w/cell),nz=PRB.nz=Math.round(MAPB.h/cell),NL=PRBN;
  PRB.at=new THREE.WebGLRenderTarget(nx,nz*NL,{count:4,type:HF3,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:false,generateMipmaps:false});PRB.at.scissorTest=true;
  PRB.vol=new THREE.WebGL3DRenderTarget(nx,nz,NL*4,{type:HF3,format:THREE.RGBAFormat,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,generateMipmaps:false});{const t=PRB.vol.texture;t.type=HF3;t.format=THREE.RGBAFormat;t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;t.wrapS=t.wrapT=t.wrapR=THREE.ClampToEdgeWrapping}
  PRB.m=fsMat(`precision highp sampler2D;uniform sampler2D tHm,tYer;uniform vec4 uK;uniform vec3 uGun,uGunC,uGokC,uLm;layout(location=0) out highp vec4 o0;layout(location=1) out highp vec4 o1;layout(location=2) out highp vec4 o2;layout(location=3) out highp vec4 o3;
    #define NZ ${nz}
    #define N ${GFX.lite?32:56}
    void main(){ivec2 ip=ivec2(gl_FragCoord.xy);int l=ip.y/NZ;vec2 c=(vec2(ip.x,ip.y-l*NZ)+.5)/vec2(${nx}.,${nz}.),xz=uK.xy+c/uK.zw;vec4 y0=textureLod(tYer,c,0.);float h=8.*(exp2(float(l))-1.)+1.5,y=max(y0.r,0.)+h;
      // sonda bir binanın içine düştüyse yanındaki boşluğa kayar
      if(y0.a>y-.4){vec2 en=vec2(0.);float bul=0.;for(int k=0;k<16&&bul<.5;k++){float a=float(k)*.7854,r=k<8?${(cell*.36).toFixed(1)}:${(cell*.62).toFixed(1)};vec2 o=vec2(cos(a),sin(a))*r;vec4 q=textureLod(tYer,(xz+o-uK.xy)*uK.zw,0.);if(q.a<max(q.r,0.)+h-.4){en=o;y=max(q.r,0.)+h;bul=1.;}}if(bul>.5)xz+=en;else y=y0.a+1.5;}
      float dn=fract(sin(dot(vec2(ip),vec2(12.9898,78.233)))*43758.5453)*6.2832;vec4 V=vec4(0.),R=vec4(0.),G=vec4(0.),B=vec4(0.);
      for(int i=0;i<N;i++){float cy=1.-(2.*float(i)+1.)/float(N),sy=sqrt(1.-cy*cy),an=float(i)*2.39996+dn;vec3 w=vec3(cos(an)*sy,cy,sin(an)*sy),o=vec3(xz.x,y,xz.y),L=vec3(0.);float v=1.,t=1.6,st=2.2;
        for(int s=0;s<${GFX.lite?13:18};s++){vec3 p=o+w*t;vec2 u=(p.xz-uK.xy)*uK.zw;if(u.x<=0.||u.y<=0.||u.x>=1.||u.y>=1.||p.y>190.)break;vec4 hm=textureLod(tHm,u,0.);if(p.y<0.&&hm.r<.3)break; // su: ortam ışığının alt yarısı zaten suyu taşır
          if(p.y<hm.r){vec4 q=textureLod(tYer,(p.xz-w.xz*3.-uK.xy)*uK.zw,0.);float ust=step(hm.r-p.y,st*abs(w.y)+1.2);vec3 n=ust>.5?vec3(0.,1.,0.):normalize(vec3(-w.x,.001,-w.z));
            float gun=smoothstep(-1.5,2.,(ust>.5?hm.r:p.y)-q.g)*max(dot(n,uGun),0.);vec3 al=max(hm.gba,vec3(.02));al=mix(vec3(dot(al,vec3(.3,.59,.11)))*vec3(1.05,.99,.93),al,.5);L=al*.3183*(uGunC*gun+uGokC*(ust>.5?.75:.42)+uLm*(q.b*1.6+.1));v=0.;break;}
          t+=st;st*=1.24;}
        V+=vec4(1.,w)*v;R+=vec4(1.,w)*L.r;G+=vec4(1.,w)*L.g;B+=vec4(1.,w)*L.b;}
      vec4 k=vec4(1.,2.,2.,2.)/float(N);o0=V*k;k*=3.14159;o1=R*k;o2=G*k;o3=B*k;}`,{tHm:{value:YER.hm.texture},tYer:{value:YER.out.texture},uK:OU3.uYerK,uGun:{value:new THREE.Vector3()},uGunC:{value:new THREE.Vector3()},uGokC:{value:new THREE.Vector3()},uLm:{value:new THREE.Vector3()}},{glslVersion:THREE.GLSL3});
  PRB.c=fsMat(`uniform highp sampler2D t;uniform int k;void main(){gl_FragColor=texelFetch(t,ivec2(gl_FragCoord.xy)+ivec2(0,k*${nz}),0);}`,{t:{value:null},k:{value:0}},{transparent:true,blending:THREE.CustomBlending,blendSrc:THREE.ConstantAlphaFactor,blendDst:THREE.OneMinusConstantAlphaFactor,blendAlpha:1});
  PRB.on=true;OU3.tPrb.value=PRB.vol.texture;OU3.uPrb.value=1}
const PRBL={gun:new THREE.Vector3(),gok:new THREE.Vector3(),lm:new THREE.Vector3()}; // o anki güneş, gök ve lamba ışığı (atmos doldurur)
function prbStep(all){if(!PRB.on)return;const P=PRB,N=PRBN;
  const kop=a=>{fsBas();P.c.blendAlpha=a;for(let b=0;b<4;b++){P.c.uniforms.t.value=P.at.textures[b];for(let l=0;l<N;l++){P.c.uniforms.k.value=l;fsq(P.c,P.vol,b*N+l)}}fsSon()};
  if(P.mix>0&&!all){kop(1/P.mix);P.mix--;return}
  if(P.row<0||all){const k=PRBL.gun.length()+PRBL.gok.length()*2,l=PRBL.lm.length(),S=P.snap;if(!all&&S.s.angleTo(SUN)<.03&&Math.abs(k-S.k)<.05*Math.max(S.k,.2)&&Math.abs(l-S.l)<.03)return;S.s.copy(SUN);S.k=k;S.l=l;P.row=0;const U=P.m.uniforms;U.uGun.value.copy(SUN);U.uGunC.value.copy(PRBL.gun);U.uGokC.value.copy(PRBL.gok);U.uLm.value.copy(PRBL.lm)}
  const h=P.nz*N,n=all?h:Math.ceil(h/(GFX.lite?150:80)),r=Math.min(n,h-P.row);fsBas();P.at.scissor.set(0,P.row,P.nx,r);P.at.viewport.set(0,0,P.nx,h);fsq(P.m,P.at);fsSon();P.row+=r;
  if(P.row>=h){P.row=-1;if(P.first||all){P.first=false;P.mix=0;kop(1)}else P.mix=P.n}}
/* nesnenin bir karedeki hareketi (şimdiki yer → önceki yer): zamansal yumuşatma iz bırakmasın */
const _hz=new THREE.Matrix4();
function izle3(o,u){o.updateMatrixWorld(true);const p=o.userData.pm,m=o.matrixWorld;if(p&&Math.hypot(m.elements[12]-p.elements[12],m.elements[14]-p.elements[14])<12&&Math.abs(m.determinant())>1e-6){u.copy(p).multiply(_hz.copy(m).invert());p.copy(m)}else{if(p)p.copy(m);else o.userData.pm=m.clone();u.identity()}}
/* geometri dışarıdan görünmeyen her katı nesne gölge düşürür ve alır */
const golgeAc=o=>o.traverse(m=>{if(!m.isMesh||m.userData.noSh)return;const a=Array.isArray(m.material)?m.material[0]:m.material;if(a&&a.isMeshStandardMaterial&&!a.transparent){m.castShadow=SHADOWS;m.receiveShadow=true}});
