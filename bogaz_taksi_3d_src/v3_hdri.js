/* ================= Gökyüzü fotoğrafları (HDRI), ortam ışığı ve yansıma sondası (Aralık 2026) =================
   - Gökyüzü ve ortam ışığı gerçek HDRI fotoğraflardan gelir (Poly Haven, CC0): açık gün, alçak güneş, gün batımı, bulutlu, yağmurlu, gece, bulutlu gece.
     Saate ve havaya göre en çok dördü karışır (DOM.rt), hepsi oyunun güneşine göre döner. Hareketli hacimli bulutlar (v3_sky.js) bunun üstüne biner.
   - Bu gökyüzünden ortam ışığı üretilir (PMREM): sahnedeki her şey göğün o yönünden gelen rengi alır ve göğü yansıtır. Alt yarısı denizdir (tekne ve rıhtım altları denizden dönen ışığı alır).
   - KUP: teknenin çevresindeki kıyı, köprü ve gemilerin küçük küp resmi. Her karede bir yüzü yenilenir; teknenin camında, kromunda, cilasında gerçek çevre görünür. */
// E: yere düşen gök ışığı · v: göğün göründüğü parlaklık (ışık düzeyine göre) · t: renk düzeltmesi · u: ufkun rengi
const KUB3={acik:{E:1.38,v:1.85,t:[.94,1.03,1.02],u:[1.2,1.13,1.0]},alcak:{E:1.0,v:.95,t:[1,1,1]},batim:{E:1.08,v:.86,t:[1.2,.93,.93]},bulut:{E:1.75,v:1,t:[1,1,1]},yagmur:{E:1.05,v:1,t:[.98,1,1.02]},gece:{E:.22,v:.25,t:[.4,.66,1.5],u:[1.5,1.12,.86]},gecebulut:{E:.21,v:.32,t:[.6,.78,1.24]}};
const DOM={rt:null,m:null,key:'',tex:{},ku:[],E:new THREE.Vector3(1,1,1),az:null,U:{tDome:{value:_tek(120,150,190,255)},uDomT:{value:new THREE.Vector2(2048,512)}}};
// göğün rengi (güneş tekeri hariç): fotoğraf + hareketli bulutlar. domUv: u pusula yönü, v yükseklik açısı (0 ufuk, 1 tepe)
const GOK_GL=()=>`
uniform sampler2D tDome,tSkA,tSkB;uniform vec2 uDomT;uniform float uSkyK;
${SKYMAP}
vec2 domUv(vec3 d){return vec2(atan(d.z,d.x)*.15915494+.5,clamp(asin(clamp(d.y,0.,1.))*.63661977,.5/uDomT.y,1.-.5/uDomT.y));}
vec4 bulut3(vec3 d){vec2 s=skyUv(d);return mix(textureLod(tSkA,s,0.),textureLod(tSkB,s,0.),uSkyK);}
vec3 gokRenk(vec3 d){vec3 c=textureLod(tDome,domUv(d),0.).rgb;vec4 b=bulut3(d);return c*b.a+b.rgb;}
/* göğün önündeki hava: ufka doğru yol uzar */
vec3 gokSis(vec3 c,vec3 d){float L=1./(uSis.y*max(d.y,.0015)),q=uSisQ*min(L,3800.);vec3 T=exp(-(uSis.x*L+q*q)*exp(-max(cameraPosition.y,0.)*uSis.y)*uSisK);return c*T+(sisUfuk(d)+sisGun(d))*(1.-T);}
`;
const gokU=()=>({tDome:DOM.U.tDome,uDomT:DOM.U.uDomT,tSkA:SKY.U.tA,tSkB:SKY.U.tB,uSkyK:SKY.U.uSkyK});
const sisU=()=>{const o={};for(const k of['uSis','uSisQ','uSisK','uSisU','uSisG','uGunS','uDomA'])o[k]=OU3[k];return o};
function domKur(){const G=DOKU3.hazir&&DOKU3.hazir.gok;if(!G)return;for(const k in G){const t=new THREE.CanvasTexture(G[k]);t.colorSpace=THREE.SRGBColorSpace;t.flipY=false;t.wrapS=THREE.RepeatWrapping;t.minFilter=t.magFilter=THREE.LinearFilter;t.generateMipmaps=false;DOM.tex[k]=t}
  const w=GFX.lite?1024:2048;DOM.rt=rt3(w,w/4,{wrapS:THREE.RepeatWrapping});DOM.U.uDomT.value.set(w,w/4);const u={uK:{value:DOKU3.K}};for(let i=0;i<4;i++){u['t'+i]={value:null};u['g'+i]={value:_v4()}}
  DOM.m=fsMat(`uniform sampler2D t0,t1,t2,t3;uniform vec4 g0,g1,g2,g3;uniform float uK;vec3 oku(sampler2D t,vec4 g){if(g.r+g.g+g.b<=0.)return vec3(0.);vec2 u=vec2(vUv.x-g.w,1.-vUv.y),px=1./vec2(textureSize(t,0));vec3 y=textureLod(t,u,0.).rgb,s=y;float w=1.; /* sıkıştırmanın lekeleri: düz gökte çevreyle yumuşar, bulut kenarı korunur */
      for(int i=0;i<10;i++){float a=float(i)*2.39996,r=2.2+float(i)*.95;vec3 q=textureLod(t,u+vec2(cos(a),sin(a))*r*px,0.).rgb;vec3 e=abs(q-y);float k=exp(-(e.r+e.g+e.b)*38.);s+=q*k;w+=k;}y=s/w;return uK*y/max(1.-y,.015)*g.rgb;}
    void main(){gl_FragColor=vec4(oku(t0,g0)+oku(t1,g1)+oku(t2,g2)+oku(t3,g3),1.);}`,u);DOM.U.tDome.value=DOM.rt.texture}
/* w: kubbe ağırlıkları. Göğün rengini, ufkun yöne bağlı rengini (sis) ve yere düşen gök ışığını hesaplar */
function domStep(w,kis,az){const L=Object.keys(w).filter(k=>w[k]>.004&&DOM.tex[k]).sort((a,b)=>w[b]-w[a]).slice(0,4);let tw=0,top=0;for(const k of L)tw+=w[k];for(const k in w)top+=w[k];const S=OU3.uSisU.value,E=DOM.E.set(0,0,0);for(const v of S)v.set(0,0,0);DOM.tepe=DOM.tepe||new THREE.Vector3();DOM.tepe.set(0,0,0);
  const u=DOM.m?DOM.m.uniforms:null;if(u)for(let i=0;i<4;i++)u['g'+i].value.set(0,0,0,0);let key=az.toFixed(3);DOM.vis=0;for(const k of L)DOM.vis+=w[k]/tw*KUB3[k].v;const V=DOM.vis;
  L.forEach((k,i)=>{const K=KUB3[k],J=DOKU3.gok[k],l=K.E*w[k]/tw*(kis[k]==null?1:kis[k])/Math.PI,r=l*K.t[0],g=l*K.t[1],b=l*K.t[2];E.x+=r*J.ort[0]*Math.PI;E.y+=g*J.ort[1]*Math.PI;E.z+=b*J.ort[2]*Math.PI;DOM.tepe.x+=r*J.tepe[0];DOM.tepe.y+=g*J.tepe[1];DOM.tepe.z+=b*J.tepe[2];const h=K.u||[1,1,1];for(let q=0;q<5;q++){const c=J.ufuk[q];S[q].x+=r*c[0]*V*h[0];S[q].y+=g*c[1]*V*h[1];S[q].z+=b*c[2]*V*h[2]}
    if(u){u['t'+i].value=DOM.tex[k];u['g'+i].value.set(r*V,g*V,b*V,az/(Math.PI*2))}key+='|'+k+(r*200|0)+','+(b*200|0)});
  {const l=.2126*E.x+.7152*E.y+.0722*E.z,k=.45*ISK.night;E.x+=(l-E.x)*k;E.y+=(l-E.y)*k;E.z+=(l-E.z)*k} // gece gölgeler bütünüyle maviye kaçmasın
  OU3.uDomA.value.set(Math.cos(az),Math.sin(az));if(DOM.m&&key!==DOM.key){DOM.key=key;fsBas();fsq(DOM.m,DOM.rt);fsSon()}}

/* ---------- ortam ışığı ---------- */
const ENV={rt:null,pm:null,eq:null,m:null,t:0,key:'',n:0,su:new THREE.Vector3(.01,.03,.04)};
function envKur(){const w=GFX.lite?256:512;ENV.eq=rt3(w,w/2,{wrapS:THREE.RepeatWrapping});ENV.eq.texture.mapping=THREE.EquirectangularReflectionMapping;ENV.pm=new THREE.PMREMGenerator(renderer);
  ENV.m=fsMat(`${SIS_GL}${GOK_GL()}uniform vec3 uSu,uFl;uniform float uDoy,uTav;void main(){float an=(vUv.x-.5)*6.2831853,el=(vUv.y-.5)*3.14159265,c=cos(el);vec3 d=vec3(cos(an)*c,sin(el),sin(an)*c),k;
    if(d.y>=0.){k=gokSis(gokRenk(d),d);}else{vec3 r=vec3(d.x,max(-d.y,.01),d.z);float f=.04+.6*pow(1.-r.y,4.);k=uSu+gokSis(gokRenk(r),r)*f;}
    k=mix(vec3(dot(k,vec3(.2126,.7152,.0722))),k,uDoy)*vec3(1.05,.965,1.)+uFl*(.4+.6*step(0.,d.y)); /* göz gölgedeki maviye alışır *//* güneşin kendisi ayrıca ışık olarak var: fotoğraftaki güneş lekesi iki kez sayılmaz */gl_FragColor=vec4(min(k,vec3(uTav)),1.);}`,Object.assign({uSu:{value:ENV.su},uFl:{value:new THREE.Vector3()},uDoy:{value:.8},uTav:{value:9}},gokU(),sisU()))}
function envStep(dt,zorla){if(!ENV.eq)envKur();ENV.t-=dt;const E=DOM.E,l=PRBL.gun.length(),key=[E.x*24,E.y*24,E.z*24,l*5,SUN.y*20,WFX.fog*6].map(v=>v|0).join('|');if(!zorla&&(ENV.t>0||(key===ENV.key&&ENV.t>-(GFX.lite?40:9))))return;ENV.key=key;ENV.t=GFX.lite?3:.8;ENV.m.uniforms.uDoy.value=.8-.38*ISK.night;ENV.m.uniforms.uTav.value=4.5*DOM.vis;
  fsBas();fsq(ENV.m,ENV.eq);const rt=ENV.pm.fromEquirectangular(ENV.eq.texture,ENV.rt);ENV.rt=rt;fsSon();if(scene.environment!==rt.texture)scene.environment=rt.texture}

/* ---------- yansıma sondası (tekne) ---------- */
const KUP={on:GFX.hdr,s:GFX.lite?64:192,i:0,rt:null,cc:null,U:{tKup:{value:null},uKup:{value:0},uKupM:{value:6}},dur:0};
const KUP_GL=`uniform samplerCube tKup;uniform float uKup;uniform float uKupM;vec4 kup3(vec3 r,float p){if(uKup<.01)return vec4(0.);vec4 k=textureLod(tKup,r,sqrt(p)*uKupM);k.a=min(k.a,1.);k.rgb/=1.+.5*max(k.r,max(k.g,k.b));return k*uKup;}`;
Object.assign(OU3,KUP.U);
function kupKur(){const t=KUP.rt=new THREE.WebGLCubeRenderTarget(KUP.s,{type:HF3,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true});KUP.cc=new THREE.CubeCamera(2,1500,t);KUP.cc.coordinateSystem=renderer.coordinateSystem;KUP.cc.updateCoordinateSystem();for(const c of KUP.cc.children)c.layers.set(0);KUP.U.tKup.value=t.texture;KUP.U.uKupM.value=Math.log2(KUP.s)-1.5}
const _kc=new THREE.Color();
function kupStep(all){if(!KUP.on||!BOAT)return;if(!KUP.rt)kupKur();const R=renderer,C=KUP.cc,n=all?6:1;C.position.set(boat.x,2.6,boat.y);C.updateMatrixWorld(true);fsBas();R.autoClear=true;R.getClearColor(_kc);const ca=R.getClearAlpha();R.setClearColor(0,0);const bv=BOAT.visible,sv=sky.visible;BOAT.visible=false;sky.visible=false;ENVU.uMirP.value=1;
  for(let k=0;k<n;k++){const i=KUP.i;KUP.rt.texture.generateMipmaps=i===5;R.setRenderTarget(KUP.rt,i);R.render(scene,C.children[i]);KUP.i=(i+1)%6;if(i===5)KUP.U.uKup.value=1-.62*ISK.night}
  KUP.rt.texture.generateMipmaps=true;ENVU.uMirP.value=0;BOAT.visible=bv;sky.visible=sv;R.setClearColor(_kc,ca);fsSon()}
