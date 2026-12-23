/* ================= Ortak çevre etkileri: bütün malzemelerde sis, kar, ıslaklık, gece ışığı (Aralık 2026) =================
   - Sis yükseldikçe seyrelir: sisli havada köprü kuleleri, minareler ve tepeler sisin üstünden görünür.
   - envMat(m,o): Lambert malzemeye ortak etkileri ekler. Değerler ENVU'dan gelir; hava durumu (v3_weather.js) her karede doldurur.
       uSnow: yukarı bakan yüzeylere kar · uWet: yağmurda koyulaşma · uNight: gece · uWindA: ağaçların sallanması
     o.tint: örnek rengi yalnızca aTint=1 olan yerlere · o.sway: rüzgârda sallanır · o.flood: gece alttan aydınlatma (simge yapılar)
     o.tile: kiremit çizgileri · o.ground: toprakta ince renk değişimi */
const HFOG='.0014,.0034'; // bu yoğunluk aralığında sis yere çöker
Object.assign(THREE.ShaderChunk,{
  fog_pars_vertex:`#ifdef USE_FOG
    varying float vFogDepth;varying float vFogY;
  #endif`,
  fog_vertex:`#ifdef USE_FOG
    vFogDepth=-mvPosition.z;vFogY=cameraPosition.y+(mvPosition.xyz*mat3(viewMatrix)).y;
  #endif`,
  fog_pars_fragment:`#ifdef USE_FOG
    uniform vec3 fogColor;varying float vFogDepth;varying float vFogY;
    #ifdef FOG_EXP2
      uniform float fogDensity;
    #else
      uniform float fogNear;uniform float fogFar;
    #endif
  #endif`,
  fog_fragment:`#ifdef USE_FOG
    #ifdef FOG_EXP2
      float fgA=max(cameraPosition.y,0.)/46.,fgB=max(vFogY,0.)/46.,fgD=fgB-fgA,fgH=abs(fgD)<.02?exp(-fgA):(exp(-fgA)-exp(-fgB))/fgD;
      float fgR=fogDensity*vFogDepth*mix(1.,min(1.,fgH*1.25),smoothstep(${HFOG},fogDensity));
      float fogFactor=1.-exp(-fgR*fgR);
    #else
      float fogFactor=smoothstep(fogNear,fogFar,vFogDepth);
    #endif
    gl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,fogFactor);
  #endif`});

const ENVU={uSnow:{value:0},uWet:{value:0},uNight:{value:0},uEvT:{value:0},uWindA:{value:new THREE.Vector3(1,0,0)},uSkyC:{value:new THREE.Color('#cfe6f2')},uSunD:{value:new THREE.Vector3(0,1,0)},uSunE:{value:new THREE.Color('#fff')},uFlash3:{value:0},uSatK:{value:.8}};
const NOISE3=`float eh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float en(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(eh(i),eh(i+vec2(1,0)),f.x),mix(eh(i+vec2(0,1)),eh(i+vec2(1,1)),f.x),f.y);}`;
function envMat(m,o={}){const key='env|'+['tint','sway','flood','tile','ground','fac'].map(k=>o[k]?k+o[k]:'').join('|')+'|'+(o.snow==null?1:o.snow);
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,ENVU,o.uniforms||{});
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
      varying vec3 vEvW;varying float vEvY;uniform float uEvT;uniform vec3 uWindA;
      ${o.tint?'attribute float aTint;':''}${o.vpars||''}`)
      .replace('#include <color_vertex>',o.tint?`vColor=vec3(1.);
        #ifdef USE_COLOR
          vColor*=color;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vColor.xyz*=mix(vec3(1.),instanceColor.xyz,aTint);
        #endif`:'#include <color_vertex>')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vEvY=position.y;${o.vmain||''}`)
      .replace('#include <project_vertex>',`vec4 evP=vec4(transformed,1.);
        #ifdef USE_INSTANCING
          evP=instanceMatrix*evP;
        #endif
        evP=modelMatrix*evP;${o.sway?`{float sw=clamp(position.y*${(+o.sway).toFixed(2)},0.,1.);sw*=sw;float ph=evP.x*.07+evP.z*.05;
          vec2 sv=uWindA.xy*uWindA.z*(.55+.45*sin(uEvT*(1.6+uWindA.z)+ph))+vec2(sin(uEvT*1.1+ph),cos(uEvT*.9+ph*1.3))*.06;evP.xz+=sv*sw*1.5;}`:''}
        vEvW=evP.xyz;vec4 mvPosition=viewMatrix*evP;gl_Position=projectionMatrix*mvPosition;`);
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vEvW;varying float vEvY;uniform float uSnow,uWet,uNight,uEvT,uFlash3,uSatK;uniform vec3 uSkyC,uSunD,uSunE;
      ${NOISE3}
      ${o.fpars||''}`)
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        vec3 evN=normalize(normal*mat3(viewMatrix));vec3 evE=vec3(0.);
        ${o.ground?`if(vFogDepth<900.){float g1=en(vEvW.xz*.09)*.55+en(vEvW.xz*.31)*.3+en(vEvW.xz*1.1)*.15,g2=en(vEvW.xz*.021);
          diffuseColor.rgb*=.82+.36*g1;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.09,1.02,.8),smoothstep(.5,.85,g2)*.5);}`:''}
        ${o.tile?`{float q=vEvW.y*2.1,fw=fwidth(q),l=abs(fract(q)-.5)*2.;diffuseColor.rgb*=1.-.2*smoothstep(.55,1.,l)*(1.-smoothstep(.25,.9,fw));
          diffuseColor.rgb*=.9+.2*en(vEvW.xz*.9);}`:''}
        ${o.fmain||''}
        diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,uSatK); // boya renkleri gerçekte bu kadar canlı değildir
        diffuseColor.rgb*=1.-.3*uWet*(.55+.45*clamp(evN.y,0.,1.));
        if(uSnow>.004){float sn=uSnow*${(+(o.snow==null?1:o.snow)).toFixed(2)}*smoothstep(.25,.7,evN.y+(en(vEvW.xz*.35)-.5)*.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.955,.98),clamp(sn,0.,.94));}
        ${o.flood?`{float up=exp(-max(vEvY,0.)*.028);evE+=diffuseColor.rgb*vec3(1.,.6,.27)*uNight*(.1+.5*up)*(.55+.45*clamp(1.-evN.y,0.,1.));}`:''}`)
      .replace('#include <opaque_fragment>',`outgoingLight+=evE;
      #include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>key;return m}

/* parça takımı: Kit gibi, ama her parçanın "boyanır mı" bilgisi de var (örnek rengi yalnızca t=1 olan parçalara uygulanır) */
function TKit(){const P=[],C=[],T=[],N=[],col=new THREE.Color(),m=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler(),v=new THREE.Vector3(),one=new THREE.Vector3(1,1,1);
  const K={add(geo,c,x=0,y=0,z=0,t=0,rx=0,ry=0,rz=0){const g=geo.index?geo.toNonIndexed():geo;e.set(rx,ry,rz);q.setFromEuler(e);m.compose(v.set(x,y,z),q,one);g.applyMatrix4(m);if(!g.attributes.normal)g.computeVertexNormals();col.set(c);
      const a=g.attributes.position.array,n=g.attributes.normal.array;for(let i=0;i<a.length;i+=3){P.push(a[i],a[i+1],a[i+2]);N.push(n[i],n[i+1],n[i+2]);C.push(col.r,col.g,col.b);T.push(t)}return K},
    box:(w,h,d,c,x,y,z,t,rx,ry,rz)=>K.add(new THREE.BoxGeometry(w,h,d),c,x,y,z,t,rx,ry,rz),
    cyl:(a,b,h,c,x,y,z,n=6,t=0,rx,ry,rz)=>K.add(new THREE.CylinderGeometry(a,b,h,n),c,x,y,z,t,rx,ry,rz),
    sph:(r,c,x,y,z,t=0,a=6,b=4)=>K.add(new THREE.SphereGeometry(r,a,b),c,x,y,z,t),
    geo(){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(N,3));g.setAttribute('color',new THREE.Float32BufferAttribute(C,3));g.setAttribute('aTint',new THREE.Float32BufferAttribute(T,1));return g}};
  return K}
const TINTMAT=envMat(new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true}),{tint:1});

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
