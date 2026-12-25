/* ================= Ortak malzeme: fiziksel yüzeyler, kar, ıslaklık, gece ışığı (Aralık 2026) =================
   - Bütün malzemeler fiziksel tabanlıdır (renk, kabartma, pürüz, metallik, oyuk gölgesi). Işık, gölge, dönen ışık ve sis v3_isik.js'ten gelir.
   - YUZ: 14 gerçek yüzey taraması (ambientCG, CC0) tek doku dizisinde durur; zemin, rıhtım, duvar, çatı, köprü, iskele, tekne hepsi buradan okur. Oyunun kendi renkleri korunur:
     tarama, kendi ortalamasına bölünüp rengin üstüne çarpılır.
   - envMat(m,o): malzemeye ortak etkileri ekler. Değerler ENVU'dan gelir; hava durumu (v3_weather.js) her karede doldurur.
       uSnow: yukarı bakan yüzeylere kar · uWet: yağmurda koyulaşma, parlama, su birikintisi · uNight: gece · uWindA: ağaçların sallanması
     o.tint: örnek rengi yalnızca aTint=1 olan yerlere · o.sway: rüzgârda sallanır · o.flood: gece alttan aydınlatma (simge yapılar)
     o.tile: alaturka kiremit · o.ground: 1 toprak ve ot, 2 rıhtım · o.det: yüzey ayrıntısı (DETAIL) · o.leaf: yapraklı kart · o.bill: hep kameraya dönen uzak ağaç */
const LAMB3=function(p){return new THREE.MeshStandardMaterial(Object.assign({roughness:.86,metalness:0},p))}; // eski düz malzemelerin yerine: aynı ayarlarla fiziksel malzeme
const YZ3={cim:0,toprak:1,kaya:2,siva:3,beton:4,kesmetas:5,tugla:6,kiremit:7,kursun:8,ahsap:9,mermer:10,asfalt:11,plaka:12,parke:13};
const YZU={tYr:{value:null},tYn:{value:null},uYm:{value:DOKU3.yz.map(y=>_v4(y.renk[0],y.renk[1],y.renk[2],y.r))},uYb:{value:[2.2,1.9,2.3,2.2,2.6,2.0,1.02,1.6,2.16,3.2,2.2,1.55,2.4,.92].map(b=>1/b)}}; // uYb: 1 / karenin gerçek boyu (m)
{const H=DOKU3.hazir,mk=(d,S,n,srgb)=>{const t=new THREE.DataArrayTexture(d,S,S,n);t.format=THREE.RGBAFormat;t.type=THREE.UnsignedByteType;if(srgb)t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=GFX.lite?4:8;t.needsUpdate=true;return t};
 YZU.tYr.value=H?mk(H.R,H.S,H.n,true):mk(new Uint8Array(DOKU3.yz.length*4).fill(128),1,DOKU3.yz.length,true);YZU.tYn.value=H?mk(H.N,H.SN,H.n,false):mk(new Uint8Array(DOKU3.yz.length*4).fill(128),1,DOKU3.yz.length,false)}
const YUZ_GL=`precision highp sampler2DArray;uniform sampler2DArray tYr;uniform sampler2DArray tYn;uniform vec4 uYm[14];uniform float uYb[14];
  /* c: renk / ortalama renk · h yükseklik · n kabartma (x sağa, y yukarı) · r pürüz · o oyuk gölgesi */
  struct Yuz{vec3 c;float h;vec2 n;float r;float o;};
  Yuz yzDuz(int l){return Yuz(vec3(1.),.5,vec2(0.),uYm[l].a,1.);}
  Yuz yuz(int l,vec2 m,vec2 dx,vec2 dy){vec2 k=l==7?vec2(uYb[l],.6944):vec2(uYb[l]);vec3 u=vec3(m*k,float(l));vec4 a=textureGrad(tYr,u,dx*k,dy*k),n=textureGrad(tYn,u,dx*k,dy*k);return Yuz(a.rgb/uYm[l].rgb,a.a,n.rg*2.-1.,n.b,n.a);}
  Yuz yzKar(Yuz a,Yuz b,float t){return Yuz(mix(a.c,b.c,t),mix(a.h,b.h,t),mix(a.n,b.n,t),mix(a.r,b.r,t),mix(a.o,b.o,t));}
  /* tekrarı gizleyen örnekleme: yavaş değişen gürültüye göre kaydırılmış iki kopyanın karışımı */
  Yuz yuzN(int l,vec2 m,vec2 dx,vec2 dy,float g){
  #ifdef LITE
    return yuz(l,m,dx,dy);
  #else
    float q=g*7.,i=floor(q),f=fract(q);vec2 oa=vec2(fract(sin(i*3.1+1.)*437.5),fract(sin(i*7.7+2.)*437.5))*9.,ob=vec2(fract(sin(i*3.1+4.1)*437.5),fract(sin(i*7.7+9.7)*437.5))*9.;Yuz a=yuz(l,m+oa,dx,dy);if(f<.2)return a;Yuz b=yuz(l,m+ob,dx,dy);return yzKar(a,b,smoothstep(.35,.7,f-.25*(a.h-b.h)));
  #endif
  }`;

const ENVU={uSnow:{value:0},uWet:{value:0},uNight:{value:0},uEvT:{value:0},uWindA:{value:new THREE.Vector3(1,0,0)},uSunD:{value:new THREE.Vector3(0,1,0)},uSunE:{value:new THREE.Color('#fff')},uFlash3:{value:0},tNz:{value:noiseTex()},uMirP:{value:0},...YZU}; // uMirP: ayna ve sonda geçişinde 1 — pahalı yakın ayrıntılar atlanır
// en: 1 birimlik hücreli yumuşak gürültü (dokudan; uzakta kendiliğinden yumuşar) · nz4: dört ayrı gürültü
const NOISE3=`float eh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  uniform sampler2D tNz;
  vec4 nz4(vec2 p){return texture2D(tNz,p);}
  float en(vec2 p){return texture2D(tNz,p*.015625).r;}`;
/* yüzeye doku işle: dyn: y (Yuz), k: kabartma gücü, T ve Bt: dokunun sağı ve yukarısı (dünya) */
const ISLE=(k,ck=1)=>`diffuseColor.rgb*=mix(vec3(1.),y.c,ny*${(+ck).toFixed(2)});roughnessFactor=mix(roughnessFactor,y.r,ny);gOyuk*=mix(1.,y.o,ny);evN=normalize(evN+(T*y.n.x+Bt*y.n.y)*ny*${(+k).toFixed(2)});`;
/* yüzey ayrıntısı (o.det): 'gen' köprü ve iskele: ahşap, beton, asfalt, boyalı çelik (ayrım renkten anlaşılır) + su hattında yosun · 'stone' taş yapılar: kesme taş, kurşun kubbe, cam, altın alem · 'paint' gemi boyası: sac ekleri, pas izi, cam.
   vM: parçanın kendi yüzeyinde metre (Kit doldurur): doku yönü parçanın yönüyle aynıdır */
const TBN=`vec2 mx=dFdx(vM),my=dFdy(vM);vec3 q1=cross(dPy,evN),q2=cross(evN,dPx),T=q1*mx.x+q2*my.x,Bt=q1*mx.y+q2*my.y;float dt=max(dot(T,T),dot(Bt,Bt));dt=dt<=0.?0.:inversesqrt(dt);T*=dt;Bt*=dt;vec2 mu=vec2(vM.x,-vM.y);mx.y=-mx.y;my.y=-my.y;`;
const DETAIL={
  gen:`{${TBN}vec3 an=abs(evN),k0=diffuseColor.rgb;float lu=dot(k0,vec3(.3,.59,.11)),st=(k0.r-k0.b)/max(lu,.02),ny=(1.-smoothstep(.05,.22,pm))*(1.-uMirP);vec2 q=an.y>.62?vEvW.xz:an.x>an.z?vEvW.zy:vEvW.xy;
    float ah=step(.3,st)*step(lu,.34),as=(1.-ah)*step(lu,.082)*step(.6,an.y),be=(1.-ah)*(1.-as)*step(lu,.2);
    int l=ah>.5?${YZ3.ahsap}:as>.5?${YZ3.asfalt}:${YZ3.beton};roughnessFactor=ah>.5?.74:as>.5?.88:be>.5?.84:.52;
    if(ny>.01&&(ah+as+be)>.5){Yuz y=yuz(l,ah>.5?(mu.yx*vec2(1.,1.)):mu,ah>.5?mx.yx:mx,ah>.5?my.yx:my);if(ah>.5){vec3 t0=T;T=-Bt;Bt=-t0;}${ISLE(.9)}}
    else if(ny>.01){float sm=nz4(q*.35).a;roughnessFactor+=(sm-.5)*.12;}
    float d=(nz4(q*.013).g-.5)*.3+(nz4(q*.09).b-.5)*.26;diffuseColor.rgb*=1.+d;
    if(an.y<.6)diffuseColor.rgb*=1.-.24*smoothstep(.5,.85,nz4(vec2(q.x*.06,q.y*.007)).b);
    float wl=1.-smoothstep(.15,1.15,vEvW.y+(nz4(q*.05).g-.5)*.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.026,.034,.018),wl*.8);roughnessFactor=mix(roughnessFactor,.32,wl*.7);}`,
  stone:`{${TBN}vec3 an=abs(evN),k0=diffuseColor.rgb;float lu=dot(k0,vec3(.3,.59,.11)),ny=(1.-smoothstep(.06,.26,pm))*(1.-uMirP);
    float gls=smoothstep(.026,.036,lu)*(1.-smoothstep(.066,.09,lu))*step(an.y,.55),lead=smoothstep(.05,.16,(k0.b-k0.r)/max(lu,.02))*smoothstep(.075,.1,lu)*(1.-smoothstep(.45,.6,lu)),alem=step(1.1,(k0.r-k0.b)/max(lu,.02))*step(.3,lu);
    vec2 q=an.y>.62?vEvW.xz:an.x>an.z?vEvW.zy:vEvW.xy;float d=(nz4(q*.011).g-.5)*.26+(nz4(q*.08).b-.5)*.2;roughnessFactor=.84;
    if(alem>.5){metalnessFactor=1.;roughnessFactor=.26;diffuseColor.rgb=vec3(1.,.72,.3);}
    else if(gls>.5){vec2 id=floor(vEvW.xz*.21)+floor(vEvW.y*.22)*7.;{float ic=eh(id+11.);diffuseColor.rgb=vec3(.02,.025,.028)+vec3(.05,.044,.035)*ic*ic;}roughnessFactor=.09;gF0=.08;evN=normalize(evN+(vec3(eh(id),eh(id+3.),eh(id+5.))-.5)*.05);evE+=vec3(1.,.62,.26)*step(eh(id),.55)*uNight*.75;}
    else{diffuseColor.rgb*=1.+d;
      if(lead>.3){float az=atan(evN.z,evN.x)*5.0930,fw=fwidth(az),rb=abs(fract(az)-.5)*2.;roughnessFactor=.68;gF0=.055;if(ny>.01){Yuz y=yuz(${YZ3.kursun},mu,mx,my);diffuseColor.rgb*=mix(vec3(1.),y.c,ny*.7);roughnessFactor=mix(.68,max(y.r,.64),ny);}
        diffuseColor.rgb*=1.-.3*smoothstep(.82,1.,rb)*(1.-smoothstep(.2,.6,fw))*step(an.y,.97);diffuseColor.rgb*=.86+.3*nz4(vec2(az*.03,vEvW.y*.02)).b;}
      else if(an.y<.62){if(ny>.01){Yuz y=yuzN(${YZ3.kesmetas},mu,mx,my,nz4(q*.02).r);${ISLE(.85,.9)}}
        diffuseColor.rgb*=1.-.3*smoothstep(.5,.86,nz4(vec2(q.x*.05,q.y*.0055)).b);}
      else if(ny>.01){Yuz y=yuz(${YZ3.plaka},mu,mx,my);${ISLE(.7,.8)}}
      diffuseColor.rgb*=mix(.72,1.,smoothstep(0.,7.,vEvY));}}`,
  paint:`{vec3 an=abs(evN),k0=diffuseColor.rgb;float lu=dot(k0,vec3(.3,.59,.11)),gls=smoothstep(.0215,.027,lu)*(1.-smoothstep(.058,.075,lu))*step(an.y,.55)*step(k0.r,k0.b*.8),ny=(1.-smoothstep(.05,.25,pm))*(1.-uMirP);
    if(gls>.5){vec2 id=floor(vec2(vEvP.x*.43,vEvP.y*.4));{float ic=eh(id+11.),ta=fract(vEvP.y*.4);diffuseColor.rgb=vec3(.016,.021,.024)+vec3(.05,.045,.036)*ic*ic+vec3(.05,.05,.046)*smoothstep(.62,.9,ta);}roughnessFactor=.06;gF0=.09;evN=normalize(evN+(vec3(eh(id),eh(id+3.),eh(id+5.))-.5)*.035);}
    else{vec2 q=an.y>.62?vEvP.xz:vEvP.xy;float d=(nz4(q*.02).g-.5)*.14+(nz4(q*.17).b-.5)*.1;diffuseColor.rgb*=.94+d;roughnessFactor=.36+(nz4(q*.31).a-.5)*.14;
      if(an.y<.6){float pl=vEvP.x*.21,pf=fwidth(pl),pk=smoothstep(.95,1.,abs(fract(pl)-.5)*2.)*(1.-smoothstep(.05,.2,pf));diffuseColor.rgb*=1.-.1*pk;
        if(ny>.01){vec4 e0=nz4(vEvP.xy*.045);evN=normalize(evN+vec3((e0.g-.5)*.05,(e0.b-.5)*.04,0.)*ny);} /* sacın hafif dalgası */
        float st=smoothstep(.58,.86,nz4(vec2(vEvP.x*.083,vEvP.y*.012)).b)*smoothstep(5.5,1.,vEvP.y)*step(vEvP.y,5.);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.43,.3),st*.55);roughnessFactor=mix(roughnessFactor,.75,st*.5);
        float yo=(1.-smoothstep(.1,.75,vEvP.y+(nz4(q*.06).g-.5)*.5))*.6;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.03,.036,.022),yo);roughnessFactor=mix(roughnessFactor,.3,yo);}
      else{diffuseColor.rgb*=.92;roughnessFactor=.62;}}}`};
const GROUND={
  // toprak ve ot: dört ölçekte renk değişimi, ot-toprak karışımı yüksekliğe göre, dik yamaçta kaya
  1:`{vec2 p=vEvW.xz;vec4 a=nz4(p*.0019),b=nz4(p*.0155),c=nz4(p*.12);float sl=1.-evN.y,gr=smoothstep(0.,.03,diffuseColor.g-diffuseColor.r*.96),ny=(1.-smoothstep(.07,.34,pm))*(1.-uMirP);
      vec3 T=vec3(1.,0.,0.),Bt=vec3(0.,0.,-1.);diffuseColor.rgb*=.86;roughnessFactor=.92;gPar=.35;
      diffuseColor.rgb*=1.+(a.g-.5)*.5+(b.b-.5)*.44+(c.g-.5)*.3;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.28,1.08,.62),smoothstep(.45,.8,a.b)*.5*gr);
      float wt=mix(.55,smoothstep(.56,.8,b.g+sl*1.1),gr),wk=smoothstep(.2,.36,sl+(b.b-.5)*.22);vec3 tp=vec3(.165,.128,.086)*(.75+.6*c.b);
      if(ny>.01){vec2 dx=dPx.xz,dy=dPy.xz;Yuz y=yuzN(${YZ3.cim},p,dx,dy,b.r);Yuz y2=yuz(${YZ3.toprak},p,dx,dy);float w=smoothstep(.3,.7,wt+(y2.h-y.h)*.45*ny);diffuseColor.rgb=mix(diffuseColor.rgb*mix(vec3(1.),y.c,ny),tp*mix(vec3(1.),y2.c,ny),w*mix(.35,1.,gr));y=yzKar(y,y2,w);y.c=vec3(1.);${ISLE(1.1)}
        if(wk>.01){float az=length(evN.xz);vec3 tt=az>.05?normalize(vec3(evN.z,0.,-evN.x)):vec3(1.,0.,0.),tb=normalize(cross(evN,tt));vec2 rm=vec2(dot(vEvW,tt),-dot(vEvW,tb))*.45;y=yuz(${YZ3.kaya},rm,vec2(dot(dPx,tt),-dot(dPx,tb))*.45,vec2(dot(dPy,tt),-dot(dPy,tb))*.45);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.2,.183,.155)*y.c,wk*ny);roughnessFactor=mix(roughnessFactor,y.r,wk);gOyuk*=mix(1.,y.o,wk*ny);evN=normalize(evN+(tt*y.n.x+tb*y.n.y)*wk*ny*1.1);}}
      else diffuseColor.rgb=mix(diffuseColor.rgb,tp,wt*.6*gr);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.19,.174,.147),wk*(1.-ny));
      float ys=1.-smoothstep(.15,.9,vEvW.y);diffuseColor.rgb*=1.-.5*ys;roughnessFactor=mix(roughnessFactor,.35,ys);}`,
  // rıhtım: suya inen taş/beton duvar (akıntı izi, yosun çizgisi), üstte taş döşeme, asfalt
  2:`{vec3 k0=diffuseColor.rgb;float wall=1.-smoothstep(.35,.62,evN.y),lu=dot(k0,vec3(.3,.59,.11)),asp=1.-smoothstep(.07,.12,lu),ny=(1.-smoothstep(.06,.24,pm))*(1.-uMirP);vec2 p=vEvW.xz;float s=dot(p,vec2(-evN.z,evN.x))/max(length(evN.xz),.05);vec4 rg=nz4(p*.0041);
      if(wall>.5){vec3 T=normalize(vec3(-evN.z,0.,evN.x)+vec3(1e-4,0.,0.)),Bt=vec3(0.,1.,0.);diffuseColor.rgb*=.8+.3*nz4(vec2(s,vEvW.y)*.03).g;roughnessFactor=.86;
        if(ny>.01){vec2 m=vec2(dot(vEvW,T),-vEvW.y);Yuz y=yuz(rg.g>.5?${YZ3.kesmetas}:${YZ3.beton},m,vec2(dot(dPx,T),-dPx.y),vec2(dot(dPy,T),-dPy.y));${ISLE(1.)}}
        diffuseColor.rgb*=1.-.42*smoothstep(.45,.8,nz4(vec2(s*.06,vEvW.y*.011)).b);
        float wl=1.-smoothstep(.25,1.05,vEvW.y+(nz4(vec2(s*.05,0.)).g-.5)*.8);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.02,.03,.014),vec3(.05,.058,.03),nz4(vec2(s,vEvW.y)*.25).r),wl*.86);roughnessFactor=mix(roughnessFactor,.28,wl*.8);}
      else{vec3 T=vec3(1.,0.,0.),Bt=vec3(0.,0.,-1.);roughnessFactor=mix(.8,.9,asp);diffuseColor.rgb*=.78+.3*nz4(p*.012).g+.2*nz4(p*.1).b;
        if(ny>.01){vec2 dx=dPx.xz,dy=dPy.xz;Yuz y;if(asp>.5)y=yuzN(${YZ3.asfalt},p,dx,dy,nz4(p*.02).r);else y=yuz(rg.b>.52?${YZ3.parke}:${YZ3.plaka},p,dx,dy);${ISLE(.95)}}
        diffuseColor.rgb*=1.-.3*smoothstep(.62,.86,nz4(p*.006+.4).g)-.2*asp*smoothstep(.62,.8,nz4(p*.031).b);
        /* yağmurda birikinti: çukurlar ayna gibi, kalanı koyu ve parlak */
        if(uWet>.02){float bk=smoothstep(.5,.62,nz4(p*.03).g*.6+nz4(p*.11).b*.4)*uWet;roughnessFactor=mix(mix(roughnessFactor,.34,uWet),.04,bk);evN=normalize(mix(evN,vec3(0.,1.,0.),bk*.92));diffuseColor.rgb*=1.-.35*bk;gYansi=max(gYansi,mix(.35*uWet,.9,bk));}}}`};
function envMat(m,o={}){const key='env2|'+['tint','sway','flood','tile','ground','fac','det','leaf','bill','gloss'].map(k=>o[k]?k+o[k]:'').join('|')+'|'+(o.snow==null?1:o.snow),kit=o.det==='gen'||o.det==='stone';
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,ENVU,o.uniforms||{});
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
      varying vec3 vEvW;varying vec3 vEvP;varying float vEvY;uniform float uEvT;uniform vec3 uWindA;${o.bill?'varying vec2 vBq;':''}${kit?'attribute vec2 aM;varying vec2 vM;':''}
      ${o.tint?'attribute float aTint;':''}${o.vpars||''}`)
      .replace('#include <color_vertex>',o.tint?`vColor=vec3(1.);
        #ifdef USE_COLOR
          vColor*=color;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vColor.xyz*=mix(vec3(1.),instanceColor.xyz,aTint);
        #endif`:'#include <color_vertex>')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vEvY=position.y;vEvP=position;${kit?'vM=aM;':''}${o.vmain||''}`)
      .replace('#include <project_vertex>',o.bill?`vec3 bo=(modelMatrix*instanceMatrix*vec4(0.,0.,0.,1.)).xyz,bv=normalize(cameraPosition-bo),br=normalize(vec3(bv.z,0.,-bv.x)+vec3(1e-5,0.,0.)),bu=normalize(mix(vec3(0.,1.,0.),cross(bv,br),smoothstep(.3,.85,bv.y)));
        vBq=vec2(position.x+.5,position.y);float sw=vBq.y*vBq.y,ph=bo.x*.07+bo.z*.05;vec4 evP=vec4(bo+br*position.x*length(instanceMatrix[0].xyz)+bu*position.y*length(instanceMatrix[1].xyz),1.);evP.xz+=uWindA.xy*uWindA.z*(.55+.45*sin(uEvT*(1.6+uWindA.z)+ph))*sw*1.2;
        vEvW=evP.xyz;vec4 mvPosition=viewMatrix*evP;gl_Position=projectionMatrix*mvPosition;`:`vec4 evP=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          evP=instanceMatrix*evP;
        #endif
        evP=modelMatrix*evP;${o.sway?`{float sw=clamp(position.y*${(+o.sway).toFixed(2)},0.,1.);sw*=sw;float ph=evP.x*.07+evP.z*.05;
          vec2 sv=uWindA.xy*uWindA.z*(.55+.45*sin(uEvT*(1.6+uWindA.z)+ph))+vec2(sin(uEvT*1.1+ph),cos(uEvT*.9+ph*1.3))*.06;evP.xz+=sv*sw*1.5;}`:''}
        vEvW=evP.xyz;vec4 mvPosition=viewMatrix*evP;gl_Position=projectionMatrix*mvPosition;`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vEvW;varying vec3 vEvP;varying float vEvY;uniform float uSnow,uWet,uNight,uEvT,uFlash3,uMirP;uniform vec3 uSunD,uSunE;${o.bill?'varying vec2 vBq;':''}${kit?'varying vec2 vM;':''}
      ${NOISE3}
      ${o.ground||o.tile||o.det||o.fac===1?YUZ_GL:''}
      ${o.fpars||''}`)
      .replace('#include <alphatest_fragment>',o.leaf||o.bill?`{vec2 ts=vec2(textureSize(map,0)),lx=dFdx(vMapUv)*ts,ly=dFdy(vMapUv)*ts;diffuseColor.a*=1.+max(0.,.5*log2(max(dot(lx,lx),dot(ly,ly))))*.28;} // uzakta küçülen dokuda yapraklar seyrelmesin
        #include <alphatest_fragment>`:'#include <alphatest_fragment>')
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        ${o.leaf?'normal=normalize(vNormal);':''}${o.bill?'normal=normalize(vec3((vBq.x-.5)*2.1,(vBq.y-.42)*1.7+.12,.62));':''}${o.leaf||o.bill?'nonPerturbedNormal=normal;':''}
        vec3 evN=normalize(normal*mat3(viewMatrix)),evE=vec3(0.),dPx=dFdx(vEvW),dPy=dFdy(vEvW);float pm=max(length(dPx),length(dPy)); // pm: pikselin yüzeydeki boyu (m)
        ${o.ground?GROUND[o.ground]:''}
        ${o.tile?`{float sn=max(length(evN.xz),.15);vec2 hd=evN.xz/sn;vec3 T=vec3(-hd.y,0.,hd.x),Bt=normalize(cross(evN,T));if(Bt.y<0.)Bt=-Bt;vec2 m=vec2(dot(vEvW.xz,T.xz),-vEvW.y/sn),dx=vec2(dot(dPx.xz,T.xz),-dPx.y/sn),dy=vec2(dot(dPy.xz,T.xz),-dPy.y/sn);
          float ny=(1.-smoothstep(.09,.34,pm))*(1.-uMirP);vec2 p=vEvW.xz;roughnessFactor=.84;diffuseColor.rgb*=1.12;
          if(ny>.01){Yuz y=yuz(${YZ3.kiremit},m,dx,dy);${ISLE(1.05)}}
          diffuseColor.rgb*=.72+.52*nz4(p*.021).g;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.075,.068,.05),smoothstep(.52,.82,nz4(p*.048).b)*.42);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.25,1.12,.95),smoothstep(.55,.8,nz4(p*.09+.3).g)*.5);}`:''}
        ${o.det?DETAIL[o.det]:''}
        ${o.gloss?`{float lu=dot(diffuseColor.rgb,vec3(.3,.59,.11));roughnessFactor=lu<.02?.07:.24;gF0=lu<.02?.07:.055;if(vEvY<.95&&lu<.01)roughnessFactor=.8;}`:''}
        ${o.tint&&!o.gloss&&!o.leaf?'roughnessFactor=.7;':''}
        ${o.fmain||''}
        diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,.9); // boya renkleri gerçekte bu kadar canlı değildir
        ${o.leaf||o.bill?'roughnessFactor=.68;gPar=.55;gGecir=diffuseColor.rgb*vec3(1.05,1.2,.5);gOyuk*=.72+.28*clamp(evN.y+.4,0.,1.);':''}
        {float yk=clamp(evN.y,0.,1.);diffuseColor.rgb*=1.-.34*uWet*(.5+.5*yk);roughnessFactor=mix(roughnessFactor,min(roughnessFactor,.3),uWet*(.25+.6*yk)*${o.leaf||o.bill?'.5':'1.'});}
        if(uSnow>.004){float sn=uSnow*${(+(o.snow==null?1:o.snow)).toFixed(2)}*smoothstep(.25,.7,evN.y+(en(vEvW.xz*.35)-.5)*.35);sn=clamp(sn,0.,.96);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.885,.91),sn);roughnessFactor=mix(roughnessFactor,.78,sn);gOyuk=mix(gOyuk,1.,sn*.7);gYansi*=1.-sn;}
        ${o.flood?`{float up=exp(-max(vEvY,0.)*.028);evE+=diffuseColor.rgb*vec3(1.,.6,.27)*uNight*(.1+.5*up)*(.55+.45*clamp(1.-evN.y,0.,1.));}`:''}
        normal=normalize((viewMatrix*vec4(evN,0.)).xyz);`)
      .replace('#include <opaque_fragment>',`outgoingLight+=evE;
      #include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>key;return m}

/* yüzey ölçüsü (aM): her üçgen, baktığı yöne göre metre cinsinden açılır; yuvarlak gövdelerde (kule, minare, direk) çevre boyunca sarılır */
function yuzOlc(g,tur){const p=g.attributes.position.array,n=p.length/3,o=new Float32Array(n*2),yu=/Cylinder|Lathe|Cone|Sphere/.test(tur||'');let R=0;if(yu)for(let i=0;i<n;i++)R=Math.max(R,Math.hypot(p[i*3],p[i*3+2]));
  for(let i=0;i<n;i+=3){const a=i*3,ux=p[a+3]-p[a],uy=p[a+4]-p[a+1],uz=p[a+5]-p[a+2],vx=p[a+6]-p[a],vy=p[a+7]-p[a+1],vz=p[a+8]-p[a+2],nx=Math.abs(uy*vz-uz*vy),ny=Math.abs(uz*vx-ux*vz),nz=Math.abs(ux*vy-uy*vx),l=Math.hypot(nx,ny,nz)||1;
    let t0=null;for(let k=0;k<3;k++){const j=i+k,x=p[j*3],y=p[j*3+1],z=p[j*3+2];if(ny>l*.72){o[j*2]=x;o[j*2+1]=z}else if(yu){let t=Math.atan2(z,x);if(t0==null)t0=t;else{while(t-t0>Math.PI)t-=TAU;while(t-t0<-Math.PI)t+=TAU}o[j*2]=t*R;o[j*2+1]=y}else if(nx>nz){o[j*2]=z;o[j*2+1]=y}else{o[j*2]=x;o[j*2+1]=y}}}
  return o}

/* yumuşak normal: aralarındaki açı küçük olan yüzler tek eğri yüzey gibi aydınlanır (kubbe, minare, gövde), keskin köşeler keskin kalır */
function crease(g,cosT=.74){const p=g.attributes.position.array,n=p.length/3,F=new Float32Array(n),M=new Map(),N=new Float32Array(n*3);for(let i=0;i<n;i+=3){const o=i*3,ax=p[o+3]-p[o],ay=p[o+4]-p[o+1],az=p[o+5]-p[o+2],bx=p[o+6]-p[o],by=p[o+7]-p[o+1],bz=p[o+8]-p[o+2];F[i]=ay*bz-az*by;F[i+1]=az*bx-ax*bz;F[i+2]=ax*by-ay*bx}
  for(let v=0;v<n;v++){const k=Math.round(p[v*3]*200)+Math.round(p[v*3+1]*200)*73856.093+Math.round(p[v*3+2]*200)*19349663.7,L=M.get(k),f=v-v%3;if(L)L.push(f);else M.set(k,[f])}
  for(let v=0;v<n;v++){const f=v-v%3,k=Math.round(p[v*3]*200)+Math.round(p[v*3+1]*200)*73856.093+Math.round(p[v*3+2]*200)*19349663.7,lf=Math.hypot(F[f],F[f+1],F[f+2])||1;let x=0,y=0,z=0;
    for(const q of M.get(k)){const l=Math.hypot(F[q],F[q+1],F[q+2])||1;if((F[q]*F[f]+F[q+1]*F[f+1]+F[q+2]*F[f+2])/(l*lf)>cosT){x+=F[q];y+=F[q+1];z+=F[q+2]}}const l=Math.hypot(x,y,z)||1;N[v*3]=x/l;N[v*3+1]=y/l;N[v*3+2]=z/l}
  g.setAttribute('normal',new THREE.BufferAttribute(N,3));return g}

/* parça takımı: Kit gibi, ama her parçanın "boyanır mı" bilgisi de var (örnek rengi yalnızca t=1 olan parçalara uygulanır) */
function TKit(){const P=[],C=[],T=[],N=[],col=new THREE.Color(),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),one=new THREE.Vector3(1,1,1);
  const K={add(geo,c,x=0,y=0,z=0,t=0,rx=0,ry=0,rz=0){const g=geo.index?geo.toNonIndexed():geo;e.set(rx,ry,rz);q.setFromEuler(e);m.compose(v.set(x,y,z),q,one);g.applyMatrix4(m);if(!g.attributes.normal)g.computeVertexNormals();col.set(c);
      const a=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<a.length;i+=3){P.push(a[i],a[i+1],a[i+2]);N.push(n[i],n[i+1],n[i+2]);C.push(col.r,col.g,col.b);T.push(t)}return K},
    box:(w,h,d,c,x,y,z,t,rx,ry,rz)=>K.add(new THREE.BoxGeometry(w,h,d),c,x,y,z,t,rx,ry,rz),
    cyl:(a,b,h,c,x,y,z,n=6,t=0,rx,ry,rz)=>K.add(new THREE.CylinderGeometry(a,b,h,n),c,x,y,z,t,rx,ry,rz),
    sph:(r,c,x,y,z,t=0,a=6,b=4)=>K.add(new THREE.SphereGeometry(r,a,b),c,x,y,z,t),
    geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('aTint',new THREE.Float32BufferAttribute(T,1));return g}};
  return K}
const TINTMAT=envMat(new LAMB3({color:'#ffffff',vertexColors:true}),{tint:1}),GLOSSMAT=envMat(new LAMB3({color:'#ffffff',vertexColors:true}),{tint:1,gloss:1}),TINTH=envMat(new LAMB3({color:'#ffffff',vertexColors:true}),{tint:1});
TINTH.userData.canli=GLOSSMAT.userData.canli=1; // yürüyen, giden küçük nesneler: zamansal yumuşatmada geçmişleri kısa tutulur (arkalarında iz kalmasın)

/* yakınlık listesi: çok sayıda küçük ayrıntıdan yalnızca kameraya yakın olanlar çizilir. Kamera biraz ilerleyince liste yenilenir */
const NEAR3={sets:[],x:1e9,z:1e9,k:1};
function nearSet(geo,mat,items,R,cap,o={}){ // items: [{x,z,m:Matrix4,c:Color?}]
  const im=new THREE.InstancedMesh(geo,mat,Math.max(1,Math.min(cap,items.length)));im.count=0;im.frustumCulled=false;im.receiveShadow=SHADOWS;im.castShadow=SHADOWS&&!!o.shadow;if(!o.mirror)im.layers.set(1);
  if(items.length&&items[0].c)for(let i=0;i<im.instanceMatrix.count;i++)im.setColorAt(i,items[0].c);
  scene.add(im);const S={im,items,R,cap:im.instanceMatrix.count,far:o.far||null,R2f:Math.pow(o.farR||1e9,2)};NEAR3.sets.push(S);return S}
function nearStep(force){if(!force&&Math.hypot(cam3.x-NEAR3.x,cam3.z-NEAR3.z)<16)return;NEAR3.x=cam3.x;NEAR3.z=cam3.z;const x=cam3.x,z=cam3.z;
  for(const S of NEAR3.sets){const R=S.R*NEAR3.k,R2=R*R,im=S.im,M=im.instanceMatrix.array,C=im.instanceColor&&im.instanceColor.array,F=S.far,FM=F&&F.instanceMatrix.array,FC=F&&F.instanceColor&&F.instanceColor.array;let n=0,f=0;
    for(const it of S.items){const dx=it.x-x,dz=it.z-z;
      if(dx*dx+dz*dz<R2&&n<S.cap){M.set(it.m.elements,n*16);if(C&&it.c){C[n*3]=it.c.r;C[n*3+1]=it.c.g;C[n*3+2]=it.c.b}n++}
      else if(F&&dx*dx+dz*dz<S.R2f){const e=(it.fm||it.m).elements;FM.set(e,f*16);if(FC&&it.c){FC[f*3]=it.c.r;FC[f*3+1]=it.c.g;FC[f*3+2]=it.c.b}f++}}
    im.count=n;im.visible=n>0;if(n){im.instanceMatrix.needsUpdate=true;if(C)im.instanceColor.needsUpdate=true}
    if(F){F.count=f;F.visible=f>0;F.instanceMatrix.needsUpdate=true;if(FC)F.instanceColor.needsUpdate=true}}}

/* insan: oturan ya da ayakta. Birim boy 1,65; ayakta ayak tabanı, otururken oturak yüzeyi y=0; yüzü +x'e dönük. Giysi t=1 (örnek rengiyle boyanabilir) */
const FIGMAT=envMat(new LAMB3({color:'#ffffff',vertexColors:true}),{}),FIGB=envMat(new LAMB3({color:'#ffffff',vertexColors:true}),{});
function figGeo(o={}){const k=TKit(),cl=o.col||'#ffffff',sk=o.skin||'#d9a884',hr=o.hair||'#2e221b',tr=o.tr||'#2a323b',sit=!!o.sit,h=sit?0:.82,ell=(r,sx,sy,sz,c,x,y,z,t=0,a=10,b=8)=>{const g=new THREE.SphereGeometry(r,a,b);g.scale(sx,sy,sz);k.add(g,c,x,y,z,t)},
    seg=(a,b,r0,r1,c,t=0)=>{const d=new THREE.Vector3(b[0]-a[0],b[1]-a[1],b[2]-a[2]),L=d.length(),g=new THREE.CylinderGeometry(r1,r0,L,7);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0,1,0),d.normalize()));k.add(g,c,(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2,t)};
  {const g=new THREE.CylinderGeometry(.185,.15,.5,11);g.scale(.72,1,1.12);k.add(g,cl,0,h+.29,0,1)}ell(.19,.7,.5,1.18,cl,0,h+.53,0,1);ell(.16,.85,.6,1.1,tr,0,h+.06,0);
  seg([0,h+.55,0],[.01,h+.68,0],.055,.05,sk);ell(.112,.95,1.18,.86,sk,.015,h+.79,0,0,12,9);if(o.hat!==1)ell(.12,.98,1.02,.92,hr,-.018,h+.83,0,0,11,8);ell(.02,1,1,.8,sk,.125,h+.77,0,0,5,4);
  for(const s of[-1,1]){if(sit){seg([0,.07,s*.09],[.4,.09,s*.11],.085,.065,tr);seg([.4,.09,s*.11],[.43,-.3,s*.11],.06,.045,tr);ell(.07,1.5,.55,.7,'#1a1c1f',.48,-.33,s*.11,0,7,5);
      seg([0,.52,s*.2],[.1,.28,s*.235],.055,.045,cl,1);seg([.1,.28,s*.235],[.3,.17,s*.13],.043,.035,cl,1);ell(.042,1.2,.8,.9,sk,.33,.17,s*.12,0,6,5)}
    else{const f=o.walk?s*.16:s*.02;seg([0,h+.04,s*.085],[f*.5,.42,s*.09],.088,.064,tr);seg([f*.5,.42,s*.09],[f,.06,s*.09],.06,.045,tr);ell(.07,1.6,.55,.72,'#1a1c1f',f+.05,.035,s*.09,0,7,5);
      if(o.helm){seg([0,h+.52,s*.2],[.14,h+.3,s*.23],.055,.045,cl,1);seg([.14,h+.3,s*.23],[.36,h+.33,s*.12],.043,.035,cl,1);ell(.042,1.2,.8,.9,sk,.39,h+.335,s*.11,0,6,5)}
      else{const a=o.walk?-s*.13:.02;seg([0,h+.52,s*.2],[a*.4,h+.26,s*.235],.055,.045,cl,1);seg([a*.4,h+.26,s*.235],[a+.03,h+.02,s*.23],.043,.035,cl,1);ell(.042,.9,1.2,.7,sk,a+.035,h-.02,s*.23,0,6,5)}}}
  if(o.fez){k.cyl(.085,.105,.13,'#8e2119',-.01,h+.96,0,12)}else if(o.hat===1){k.cyl(.135,.118,.075,o.hatC||'#eeeeea',-.005,h+.905,0,14);const g=new THREE.CylinderGeometry(.13,.135,.018,12,1,false,-.95,1.9);g.rotateY(Math.PI/2);k.add(g,'#16263a',.04,h+.868,0);ell(.116,.98,.6,.92,hr,-.02,h+.8,0,0,10,6)}
  return k.geo()}

/* oyuncu teknesinin yüzeyi (tekne kurulurken her malzemeye bir kez uygulanır): jelkotta hafif dalga, parmak ve tuz izi, su hattında kir · tik güvertede dar tahtalar, damar, siyah derz · yağmurda ıslaklık */
const TEKNE={
  boya:`{vec3 wn=normal*mat3(viewMatrix);vec2 q=vTP.xy+vTP.zz*vec2(.37,.53);vec4 a=nz4(q*.021),b=nz4(q*.13);roughnessFactor=clamp(roughnessFactor+(b.b-.5)*.2+(a.g-.5)*.12,.05,1.);diffuseColor.rgb*=1.-.09*smoothstep(.45,.85,b.g);
    float su=1.-smoothstep(.02,.95,vTP.y+(a.b-.5)*.5);diffuseColor.rgb*=mix(vec3(1.),vec3(.8,.82,.76),su*.55*step(abs(wn.y),.6));
    normal=normalize(normal+mat3(viewMatrix)*(vec3(a.g,a.b,b.g)-.5)*.022);roughnessFactor=mix(roughnessFactor,min(roughnessFactor,.1),uWet*.8);diffuseColor.rgb*=1.-.12*uWet;}`,
  mat:`{vec2 q=vTP.xz+vTP.yy*vec2(.41,.23);vec4 b=nz4(q*.17);diffuseColor.rgb*=.9+.2*b.g;roughnessFactor=mix(clamp(roughnessFactor+(b.b-.5)*.2,.2,1.),.3,uWet*.7);diffuseColor.rgb*=1.-.3*uWet;}`,
  metal:`{vec4 b=nz4((vTP.xy+vTP.zz)*.23);roughnessFactor=clamp(roughnessFactor+(b.g-.5)*.22,.04,1.);diffuseColor.rgb*=.9+.14*b.b;}`,
  teak:`{vec2 p=vMapUv*3.;const float BW=.155;float q=p.y/BW,id=floor(q),f=abs(fract(q)-.5)*2.,px=fwidth(q),kn=1.-smoothstep(.3,1.1,px),d=smoothstep(1.-max(.075,px*1.5),1.,f)*kn; // d: derz
    float en1=eh(vec2(id,3.)),en2=eh(vec2(id,9.)),bx=p.x*.42+en2*7.,uc=smoothstep(1.-.012/.5,1.,abs(fract(bx*.5)-.5)*2.)*kn;vec4 a=nz4(vec2(p.x*.035+en1,p.y*1.15+id*.13)),b=nz4(vec2(p.x*.16+en2,p.y*4.3)); // damar tahta boyunca uzanır
    diffuseColor.rgb*=mix(1.,(.8+.3*en1)*(.72+.42*a.b+.16*b.g),mix(.35,1.,kn));diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.86,.9,.98),en2*.5);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.018,.016,.014),max(d,uc)*.86);
    roughnessFactor=mix(.62+.24*b.b,.5,d);roughnessFactor=mix(roughnessFactor,.2,uWet*(.45+.5*a.g));diffuseColor.rgb*=1.-.38*uWet;}`};
function tekneYuz(m){if(!m.isMeshStandardMaterial||m.userData.ty)return;m.userData.ty=1;if(Object.prototype.hasOwnProperty.call(m,'_oz3')||m.transparent)return;const tur=m.userData.teak?'teak':m.metalness>.5?'metal':m.roughness>.68?'mat':'boya';
  m.onBeforeCompile=s=>{s.uniforms.tNz=ENVU.tNz;s.uniforms.uWet=ENVU.uWet;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vTP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvTP=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vTP;uniform float uWet;'+NOISE3).replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n'+TEKNE[tur])};
  m.customProgramCacheKey=()=>'tekne|'+tur}
