/* ================= Ortak çevre etkileri: bütün malzemelerde sis, kar, ıslaklık, gece ışığı (Aralık 2026) =================
   - Sis yükseldikçe seyrelir: sisli havada köprü kuleleri, minareler ve tepeler sisin üstünden görünür.
   - envMat(m,o): Lambert malzemeye ortak etkileri ekler. Değerler ENVU'dan gelir; hava durumu (v3_weather.js) her karede doldurur.
       uSnow: yukarı bakan yüzeylere kar · uWet: yağmurda koyulaşma · uNight: gece · uWindA: ağaçların sallanması
     o.tint: örnek rengi yalnızca aTint=1 olan yerlere · o.sway: rüzgârda sallanır · o.flood: gece alttan aydınlatma (simge yapılar)
     o.tile: alaturka kiremit · o.ground: 1 toprak ve ot, 2 rıhtım · o.det: yüzey ayrıntısı (DETAIL) · o.leaf: yapraklı kart · o.bill: hep kameraya dönen uzak ağaç */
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
    vec3 fgC=fogColor;
    #ifdef ENV_FOG
      fgC=mix(fgC,uSunE,pow(max(dot(normalize(vEvW-cameraPosition),uSunD),0.),7.)*.42); // güneşe doğru pus ışıkla dolar
    #endif
    gl_FragColor.rgb=mix(gl_FragColor.rgb,fgC,fogFactor);
  #endif`});

const ENVU={uSnow:{value:0},uWet:{value:0},uNight:{value:0},uEvT:{value:0},uWindA:{value:new THREE.Vector3(1,0,0)},uSkyC:{value:new THREE.Color('#cfe6f2')},uSkyT:{value:new THREE.Color('#3f86d0')},uSunD:{value:new THREE.Vector3(0,1,0)},uSunE:{value:new THREE.Color('#fff')},uFlash3:{value:0},uSatK:{value:.86},tNz:{value:noiseTex()},tSkyB:{value:null},uMirP:{value:0}}; // uMirP: ayna geçişinde 1 — suya yansıyan görüntüde pahalı yakın ayrıntılar atlanır
// en: 1 birimlik hücreli yumuşak gürültü (dokudan; uzakta kendiliğinden yumuşar) · nz4: dört ayrı gürültü · skyRefl: camda ve parlak yüzeyde gökyüzü (bulutlarıyla) ve karşı kıyının koyuluğu
const NOISE3=`float eh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  uniform sampler2D tNz,tSkyB;
  vec4 nz4(vec2 p){return texture2D(tNz,p);}
  float en(vec2 p){return texture2D(tNz,p*.015625).r;}`;
const SKYREFL=()=>`${SKYMAP}
  vec3 skyRefl(vec3 r){vec3 c=mix(uSkyC,uSkyT,pow(clamp(r.y*1.06+.02,0.,1.),.5));vec4 cl=texture2D(tSkyB,skyUv(r));c=c*cl.a+cl.rgb;return mix(c*vec3(.2,.23,.25),c,smoothstep(-.04,.16,r.y+(nz4(vec2(atan(r.z,r.x)*1.3,.3)).g-.5)*.16));}`;
/* yüzey ayrıntısı (o.det): 'gen' beton, ahşap, demir: leke + su hattında yosun · 'stone' taş yapılar: sıra derzleri, kurşun kubbe dikişleri, cam · 'paint' gemi boyası: sac ekleri, pas izi, cam.
   Kit parçalarında malzeme ayrımı renkten anlaşılır: koyu mavi-gri = cam, mavimsi orta gri = kurşun, kalanı duvar */
const DETAIL={
  gen:`{vec3 an=abs(evN);vec2 q=an.y>.62?vEvW.xz:an.x>an.z?vEvW.zy:vEvW.xy;float d=(nz4(q*.013).g-.5)*.3+(nz4(q*.09).b-.5)*.28+(nz4(q*.55).a-.5)*.16;diffuseColor.rgb*=1.+d;
    if(an.y<.6)diffuseColor.rgb*=1.-.26*smoothstep(.5,.85,nz4(vec2(q.x*.06,q.y*.007)).b);
    float wl=1.-smoothstep(.15,1.15,vEvW.y+(nz4(q*.05).g-.5)*.7);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.055,.034),wl*.72);}`,
  stone:`{vec3 an=abs(evN),k0=diffuseColor.rgb;float lu=dot(k0,vec3(.3,.59,.11)),fl=1.-smoothstep(.0002,.004,length(fwidth(evN)));
    float gls=smoothstep(.026,.036,lu)*(1.-smoothstep(.066,.09,lu))*step(an.y,.55),lead=smoothstep(.05,.16,(k0.b-k0.r)/max(lu,.02))*smoothstep(.075,.1,lu)*(1.-smoothstep(.45,.6,lu));
    vec2 q=an.y>.62?vEvW.xz:an.x>an.z?vEvW.zy:vEvW.xy;float d=(nz4(q*.011).g-.5)*.3+(nz4(q*.08).b-.5)*.24+(nz4(q*.6).a-.5)*.13;
    if(gls>.5){vec3 vd=normalize(cameraPosition-vEvW),r0=reflect(-vd,evN);diffuseColor.rgb=vec3(.02,.026,.03);evE+=skyRefl(r0)*(.1+.62*pow(1.-max(dot(vd,evN),0.),3.))*(1.-.6*uNight);
      float on=step(eh(floor(vEvW.xz*.21)+floor(vEvW.y*.22)*7.),.55);evE+=vec3(1.,.62,.26)*on*uNight*.55;}
    else{diffuseColor.rgb*=1.+d;
      if(lead>.3){float az=atan(evN.z,evN.x)*5.0930,fw=fwidth(az),rb=abs(fract(az)-.5)*2.;diffuseColor.rgb*=1.-.3*smoothstep(.82,1.,rb)*(1.-smoothstep(.2,.6,fw))*step(an.y,.97);diffuseColor.rgb*=.9+.24*nz4(vec2(az*.03,vEvW.y*.02)).b;}
      else if(an.y<.6){float cy=vEvW.y*2.1,fy=fwidth(cy),ln=abs(fract(cy)-.5)*2.,kf=1.-smoothstep(.18,.55,fy);diffuseColor.rgb*=1.-.2*smoothstep(.86,1.,ln)*kf;
        float sx=dot(vEvW.xz,vec2(-evN.z,evN.x))*1.15+floor(cy)*.5,fx=fwidth(sx);if(fl>.5){diffuseColor.rgb*=1.-.17*smoothstep(.9,1.,abs(fract(sx)-.5)*2.)*kf*(1.-smoothstep(.2,.5,fx));diffuseColor.rgb*=1.+(eh(vec2(floor(sx),floor(cy)))-.5)*.2*(1.-smoothstep(.3,.9,max(fx,fy)));}
        diffuseColor.rgb*=1.-.3*smoothstep(.5,.86,nz4(vec2(q.x*.05,q.y*.0055)).b);}
      diffuseColor.rgb*=mix(.7,1.,smoothstep(0.,7.,vEvY));}}`,
  paint:`{vec3 an=abs(evN),k0=diffuseColor.rgb;float lu=dot(k0,vec3(.3,.59,.11)),gls=smoothstep(.0215,.027,lu)*(1.-smoothstep(.058,.075,lu))*step(an.y,.55)*step(k0.r,k0.b*.8);
    vec3 vd=normalize(cameraPosition-vEvW),r0=reflect(-vd,evN);float fr=pow(1.-max(dot(vd,evN),0.),4.);
    if(gls>.5){diffuseColor.rgb=vec3(.016,.022,.027);evE+=skyRefl(r0)*(.1+.6*fr)*(1.-.6*uNight);}
    else{vec2 q=an.y>.62?vEvP.xz:vEvP.xy;float d=(nz4(q*.02).g-.5)*.14+(nz4(q*.17).b-.5)*.1;diffuseColor.rgb*=1.+d;
      if(an.y<.6){float pl=vEvP.x*.21,pf=fwidth(pl);diffuseColor.rgb*=1.-.1*smoothstep(.95,1.,abs(fract(pl)-.5)*2.)*(1.-smoothstep(.05,.2,pf));
        float st=smoothstep(.58,.86,nz4(vec2(vEvP.x*.083,vEvP.y*.012)).b)*smoothstep(5.5,1.,vEvP.y)*step(vEvP.y,5.);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.62,.43,.3),st*.55);
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.06,.04),(1.-smoothstep(.1,.75,vEvP.y+(nz4(q*.06).g-.5)*.5))*.5);evE+=skyRefl(r0)*(.012+.2*fr)*(1.-.7*uNight);}
      else diffuseColor.rgb*=.94;}}`};
const GROUND={
  // toprak ve ot: dört ölçekte renk değişimi, yamaçta çıplak toprak, yakında pürüz
  1:`{vec2 p=vEvW.xz;vec4 a=nz4(p*.0019),b=nz4(p*.0155),c=nz4(p*.12);float e=nz4(p*.66).a,sl=1.-evN.y,gr=smoothstep(0.,.03,diffuseColor.g-diffuseColor.r*.96);
      diffuseColor.rgb*=1.+(a.g-.5)*.5+(b.b-.5)*.5+(c.g-.5)*.4+(e-.5)*.34;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.28,1.08,.62),smoothstep(.45,.8,a.b)*.5*gr);
      diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.185,.142,.092)*(.75+.6*c.b),smoothstep(.6,.82,b.g+sl*1.1)*.62*gr);
      #ifndef LITE
      if(vFogDepth<260.&&uMirP<.5){float k=(1.-smoothstep(120.,260.,vFogDepth))*.55;vec2 o=vec2(.35,0.);float h0=c.g+e*.4;vec2 g2=vec2(nz4((p+o)*.12).g+nz4((p+o)*.66).a*.4-h0,nz4((p+o.yx)*.12).g+nz4((p+o.yx)*.66).a*.4-h0);evN=normalize(evN+vec3(-g2.x,0.,-g2.y)*2.2*k);normal=normalize((viewMatrix*vec4(evN,0.)).xyz);}
      #endif
      }`,
  // rıhtım: suya inen beton duvar (akıntı izi, yosun çizgisi), üstte taş döşeme, asfalt
  2:`{vec3 k0=diffuseColor.rgb;float wall=1.-smoothstep(.35,.62,evN.y),lu=dot(k0,vec3(.3,.59,.11)),asp=1.-smoothstep(.07,.12,lu);vec2 p=vEvW.xz;float s=dot(p,vec2(-evN.z,evN.x));
      if(wall>.5){diffuseColor.rgb*=.72+.42*nz4(vec2(s,vEvW.y)*.03).g+.25*(nz4(vec2(s,vEvW.y)*.4).a-.5);diffuseColor.rgb*=1.-.42*smoothstep(.45,.8,nz4(vec2(s*.06,vEvW.y*.011)).b);
        float js=s*.2;diffuseColor.rgb*=1.-.3*smoothstep(.97,1.,abs(fract(js)-.5)*2.)*(1.-smoothstep(.02,.08,fwidth(js)));
        float wl=1.-smoothstep(.25,1.05,vEvW.y+(nz4(vec2(s*.05,0.)).g-.5)*.8);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.03,.042,.022),vec3(.075,.085,.05),nz4(vec2(s,vEvW.y)*.25).r),wl*.86);}
      else{diffuseColor.rgb*=.8+.3*nz4(p*.012).g+.22*nz4(p*.1).b;diffuseColor.rgb*=1.+(nz4(p*.9).a-.5)*mix(.14,.42,asp);
        if(asp<.5){vec2 g=p*1.35;g.x+=floor(g.y)*.5;vec2 f=abs(fract(g)-.5)*2.,w=fwidth(p)*1.35;float k=1.-smoothstep(.12,.45,max(w.x,w.y));diffuseColor.rgb*=1.-.26*max(smoothstep(.9,1.,f.x),smoothstep(.9,1.,f.y))*k;diffuseColor.rgb*=1.+(eh(floor(g))-.5)*.16*k;}
        else{diffuseColor.rgb*=1.-.25*smoothstep(.62,.8,nz4(p*.031).b);}
        diffuseColor.rgb*=1.-.35*smoothstep(.62,.86,nz4(p*.006+.4).g);evE+=diffuseColor.rgb*vec3(1.,.6,.3)*uNight*(.1+.4*smoothstep(.4,.75,nz4(p*.009).b));}}`};
function envMat(m,o={}){const key='env|'+['tint','sway','flood','tile','ground','fac','det','leaf','bill','gloss'].map(k=>o[k]?k+o[k]:'').join('|')+'|'+(o.snow==null?1:o.snow);
  m.defines=Object.assign({ENV_FOG:''},TOUCH?{LITE:''}:{},m.defines||{});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,ENVU,o.uniforms||{});
    s.vertexShader=s.vertexShader.replace('#include <common>',`#include <common>
      varying vec3 vEvW;varying vec3 vEvP;varying float vEvY;uniform float uEvT;uniform vec3 uWindA;${o.bill?'varying vec2 vBq;':''}
      ${o.tint?'attribute float aTint;':''}${o.vpars||''}`)
      .replace('#include <color_vertex>',o.tint?`vColor=vec3(1.);
        #ifdef USE_COLOR
          vColor*=color;
        #endif
        #ifdef USE_INSTANCING_COLOR
          vColor.xyz*=mix(vec3(1.),instanceColor.xyz,aTint);
        #endif`:'#include <color_vertex>')
      .replace('#include <begin_vertex>',`#include <begin_vertex>
        vEvY=position.y;vEvP=position;${o.vmain||''}`)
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
      varying vec3 vEvW;varying vec3 vEvP;varying float vEvY;uniform float uSnow,uWet,uNight,uEvT,uFlash3,uSatK,uMirP;uniform vec3 uSkyC,uSkyT,uSunD,uSunE;${o.bill?'varying vec2 vBq;':''}
      ${NOISE3}
      ${o.fac===1||o.det==='stone'||o.det==='paint'||o.gloss?SKYREFL():''}
      ${o.fpars||''}`)
      .replace('#include <alphatest_fragment>',o.leaf||o.bill?`{vec2 ts=vec2(textureSize(map,0)),lx=dFdx(vMapUv)*ts,ly=dFdy(vMapUv)*ts;diffuseColor.a*=1.+max(0.,.5*log2(max(dot(lx,lx),dot(ly,ly))))*.28;} // uzakta küçülen dokuda yapraklar seyrelmesin
        #include <alphatest_fragment>`:'#include <alphatest_fragment>')
      .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
        ${o.leaf?'normal=normalize(vNormal);':''}${o.bill?'normal=normalize(vec3((vBq.x-.5)*2.1,(vBq.y-.42)*1.7+.12,.62));':''}
        vec3 evN=normalize(normal*mat3(viewMatrix));vec3 evE=vec3(0.);
        ${o.ground?GROUND[o.ground]:''}
        ${o.tile?`{float sn=max(length(evN.xz),.15);vec2 hd=evN.xz/sn;float q=dot(vEvW.xz,vec2(-hd.y,hd.x))*3.5,r=vEvW.y/sn*2.6,wq=fwidth(q),wr=fwidth(r),kq=1.-smoothstep(.22,.62,wq),kr=1.-smoothstep(.25,.8,wr),cs=cos(q*6.2832);
          vec3 b0=diffuseColor.rgb;b0*=1.-.34*(.5-.5*cs)*kq;b0*=1.-.34*smoothstep(.78,1.,fract(r))*kr;b0*=1.+(eh(floor(vec2(q+.5,r)))-.5)*.42*min(kq,kr);
          vec2 p=vEvW.xz;b0*=.74+.5*nz4(p*.021).g;b0=mix(b0,vec3(.075,.068,.05),smoothstep(.52,.82,nz4(p*.048).b)*.5);b0=mix(b0,b0*vec3(1.25,1.12,.95),smoothstep(.55,.8,nz4(p*.09+.3).g)*.5);diffuseColor.rgb=b0;
          evN=normalize(evN+vec3(-hd.y,0.,hd.x)*sin(q*6.2832)*.5*kq);normal=normalize((viewMatrix*vec4(evN,0.)).xyz);}`:''}
        ${o.det?DETAIL[o.det]:''}
        ${o.gloss?`{vec3 vd=normalize(cameraPosition-vEvW),r0=reflect(-vd,evN);evE+=skyRefl(r0)*(.035+.6*pow(1.-max(dot(vd,evN),0.),4.))*(1.-.7*uNight);evE+=uSunE*pow(max(dot(r0,uSunD),0.),90.)*1.6;}`:''}
        ${o.fmain||''}
        ${o.leaf||o.bill?`{vec3 vd=normalize(cameraPosition-vEvW);evE+=diffuseColor.rgb*vec3(1.05,1.15,.55)*uSunE*(pow(max(dot(-vd,uSunD),0.),3.)*.55+.05);}`:''}
        diffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.59,.11))),diffuseColor.rgb,uSatK); // boya renkleri gerçekte bu kadar canlı değildir
        diffuseColor.rgb*=1.-.3*uWet*(.55+.45*clamp(evN.y,0.,1.));
        if(uSnow>.004){float sn=uSnow*${(+(o.snow==null?1:o.snow)).toFixed(2)}*smoothstep(.25,.7,evN.y+(en(vEvW.xz*.35)-.5)*.35);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.93,.955,.98),clamp(sn,0.,.94));}
        ${o.flood?`{float up=exp(-max(vEvY,0.)*.028);evE+=diffuseColor.rgb*vec3(1.,.6,.27)*uNight*(.1+.5*up)*(.55+.45*clamp(1.-evN.y,0.,1.));}`:''}`)
      .replace('#include <opaque_fragment>',`outgoingLight+=evE;
      #include <opaque_fragment>`)};
  m.customProgramCacheKey=()=>key;return m}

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
const TINTMAT=envMat(new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true}),{tint:1}),GLOSSMAT=envMat(new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true}),{tint:1,gloss:1});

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
const FIGMAT=envMat(new THREE.MeshLambertMaterial({color:'#ffffff',vertexColors:true}),{});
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
