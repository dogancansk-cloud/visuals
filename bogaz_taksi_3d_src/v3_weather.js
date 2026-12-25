/* ================= Gökyüzü, ışık ve hava (Aralık 2026) =================
   Kurallar (hangi hava, ne zaman, ne kadar iter) v3_view.js başındaki wxStep3'te; burası yalnızca görüntü.
   WFX: hava etkilerinin yumuşatılmış değerleri. Hava birdenbire değil, bulutlar önceden toplanarak gelir (WX.pre, WX.nk).
   Işık düzeyleri gerçek oranlara yakındır: öğle güneşi 4,7, açık gök 1,4; gece ay 0,3, gök 0,13. Aradaki farkı film eğrisi ve pozlama toplar. */
const WFX={ct:0,storm:0,wind:0,rain:0,snow:0,fog:0,over:0,flash:0,next:4,gust:null,rainM:null,snowM:null,wisps:[],bolt:null,boltT:0,wet:0,acc:0,rbw:0,fl:[0,1],thun:[]};
const OVER={rain:.86,storm:1,snow:.9,fog:.3,wind:.28};

/* ---------- gökyüzü: HDRI fotoğraf + hareketli bulutlar, güneş/ay diski, yıldızlar, gökkuşağı, şimşek parlaması ---------- */
const sky=new THREE.Mesh(new THREE.SphereGeometry(4000,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:Object.assign({uSun:{value:new THREE.Color('#fff')},uDir:{value:SUN},uSunK:{value:1},uNight:{value:0},uT:{value:0},uFlash:{value:0},uFlD:{value:new THREE.Vector2(0,1)},uRbw:{value:0},uMoon:{value:new THREE.Vector3(.45,.6,.4).normalize()},uSunH:{value:40},uMirP:ENVU.uMirP},gokU(),sisU()),
  vertexShader:`varying vec3 vD;void main(){vD=normalize(position);vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
  fragmentShader:`uniform vec3 uSun,uDir,uMoon;uniform vec2 uFlD;uniform float uSunK,uNight,uT,uFlash,uRbw,uSunH,uMirP;varying vec3 vD;
    ${SIS_GL}${GOK_GL()}
    float ch(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float cn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(ch(i),ch(i+vec2(1,0)),f.x),mix(ch(i+vec2(0,1)),ch(i+vec2(1,1)),f.x),f.y);}
    float cf(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=cn(p)*w;p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
    /* büyütülen fotoğraf kareli görünmesin: Catmull-Rom örnekleme (5 okuma) */
    vec3 keskin(vec2 uv){vec2 S=uDomT,p=uv*S,c=floor(p-.5)+.5,f=p-c,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w12=w1+w2,a=(c-1.)/S,b=(c+w2/w12)/S,e=(c+2.)/S;
      vec4 r=vec4(textureLod(tDome,vec2(b.x,a.y),0.).rgb,1.)*(w12.x*w0.y)+vec4(textureLod(tDome,vec2(a.x,b.y),0.).rgb,1.)*(w0.x*w12.y)+vec4(textureLod(tDome,b,0.).rgb,1.)*(w12.x*w12.y)+vec4(textureLod(tDome,vec2(e.x,b.y),0.).rgb,1.)*(w3.x*w12.y)+vec4(textureLod(tDome,vec2(b.x,e.y),0.).rgb,1.)*(w12.x*w3.y);return max(r.rgb/r.a,vec3(0.));}
    void main(){vec3 d=normalize(vD);float h=d.y,s=max(dot(d,uDir),0.);vec3 c=
    #ifdef LITE
      textureLod(tDome,domUv(d),0.).rgb;
    #else
      keskin(domUv(d));
    #endif
      if(uNight>0.){vec2 g=vec2(atan(d.z,d.x),asin(clamp(d.y,-1.,1.)))*130.;vec2 id=floor(g);float hs=ch(id),tw=.7+.3*sin(uT*60.*(.5+hs)+hs*40.);
        c+=vec3(.85,.92,1.)*step(.972,hs)*smoothstep(.22,.0,length(fract(g)-.5))*smoothstep(.02,.3,d.y)*uNight*(.2+pow(ch(id+3.),3.)*1.7)*tw;
        float mw=cf(vec2(d.x*2.2+d.y*1.3,d.z*2.2-d.y))*smoothstep(.5,.0,abs(d.x*.6+d.z*.5-d.y*.35));c+=vec3(.13,.15,.22)*mw*uNight*.16;
        vec3 mu=normalize(cross(uMoon,vec3(0.,1.,0.))),mv=cross(mu,uMoon);vec2 mp=vec2(dot(d,mu),dot(d,mv))/.03;float ml=length(mp),mf=dot(d,uMoon);
        if(mf>0.){float disk=1.-smoothstep(.94,1.02,ml),ph=smoothstep(-.35,.5,mp.x*.8+sqrt(max(0.,1.-ml*ml))*.75);c+=vec3(1.,.97,.88)*disk*ph*(.7+.45*cn(mp*2.4+4.))*uNight*2.6;c+=vec3(.5,.6,.8)*(pow(max(mf,0.),420.)*.3+pow(max(mf,0.),30.)*.045)*uNight;}}
      c+=uSun*((smoothstep(.99955,.99985,s)*uSunH+pow(s,1400.)*2.)*(1.-uMirP)+pow(s,240.)*.55+pow(s,36.)*.12)*uSunK*(1.-uNight); // güneş diski gerçek parlaklığında; film eğrisi ve parlama gerisini yapar
      // hareketli hacimli bulutlar (panorama: v3_sky.js)
      vec2 su=skyUv(d);const vec2 e1=vec2(.8/${SKY.q>=2?3072:SKY.q===1?1536:1024}.,.8/${SKY.q>=2?960:SKY.q===1?512:384}.),e2=vec2(e1.x,-e1.y);vec4 cl=mix((texture2D(tSkA,su+e1)+texture2D(tSkA,su-e1)+texture2D(tSkA,su+e2)+texture2D(tSkA,su-e2))*.25,(texture2D(tSkB,su+e1)+texture2D(tSkB,su-e1)+texture2D(tSkB,su+e2)+texture2D(tSkB,su-e2))*.25,uSkyK);c=c*cl.a+cl.rgb;
      if(uRbw>.001){vec3 rd=normalize(vec3(-uDir.x,-.22,-uDir.z));float an=acos(clamp(dot(d,rd),-1.,1.)),t=(an-.69)/.055;
        if(t>0.&&t<1.){vec3 rc=clamp(vec3(1.5-abs(t-1.)*3.,1.4-abs(t-.55)*3.6,1.5-abs(t-.12)*3.6),0.,1.);c+=rc*sin(t*3.1416)*uRbw*.3*smoothstep(0.,.08,h);}
        c+=vec3(.05)*uRbw*smoothstep(.69,.5,an)*smoothstep(0.,.1,h);}
      {float fd=max(dot(normalize(d.xz+1e-4),uFlD),0.);c+=vec3(.72,.78,1.)*uFlash*(.22+.95*pow(fd,5.)*(1.-smoothstep(.1,.75,h)))*(1.6-cl.a);}
      c=gokSis(c,d);gl_FragColor=vec4(min(c,vec3(200.)),1.);
      #include <colorspace_fragment>
    }`}));
if(GFX.lite)sky.material.defines={LITE:''};
sky.renderOrder=9;scene.add(sky); // en son çizilir: binaların arkasında kalan gökyüzü hiç hesaplanmaz

const DIRS={day:new THREE.Vector3(-.62,.56,.5).normalize(),set:new THREE.Vector3(-.82,.17,.5).normalize(),sink:new THREE.Vector3(-.85,-.14,.5).normalize(),moon:new THREE.Vector3(.45,.6,.4).normalize(),
  setE:new THREE.Vector3(.82,.2,.5).normalize(),sinkE:new THREE.Vector3(.85,-.14,.5).normalize()};
/* günün o anındaki ışık (öbür dosyalar buradan okur): gun güneşin rengi × gücü, gok gök ışığı, lum beyaz bir yüzeyin parlaklığı, rgb = suya düşen serpintinin rengi */
const ISK={gun:new THREE.Vector3(),gok:new THREE.Vector3(),kop:new THREE.Color(),lum:1,night:0,low:0,sunC:new THREE.Color()};
const SUR={deep:[[.0016,.0125,.0175],[.0024,.013,.0165],[.0018,.0110,.0165],[.0016,.0095,.0150]],shal:[[.0050,.0250,.0255],[.0072,.0250,.0225],[.0046,.0210,.0230],[.0040,.0190,.0220]]}; // denizin kendi rengi (gelen ışığın payı): gündüz, gün batımı, mavi saat, gece
function atmos(dt){
  const f=getDayFactor(),clk=time%320,dawn=clk>=295&&todMode===0,U=sky.material.uniforms,Wu=WMAT.uniforms,W=WFX,ov=W.over,fog=W.fog,st3=W.storm,N=sst(.56,.9,f),low=sst(0,.42,f);
  // güneş batar, ay doğar; şafakta güneş doğudan çıkar
  let sk=1;const S=dawn?DIRS.setE:DIRS.set,K=dawn?DIRS.sinkE:DIRS.sink;
  if(f<=.5)SUN.copy(DIRS.day).lerp(S,f*2);else if(f<.75){const q=(f-.5)*4;SUN.copy(S).lerp(K,q);sk=1-q}else{SUN.copy(DIRS.moon);sk=(f-.75)*4*.7}
  SUN.normalize();const ay=f>=.75;
  {const aW=Math.atan2(DIRS.set.z,DIRS.set.x),aE=Math.atan2(DIRS.setE.z,DIRS.setE.x),h=ay?(dawn?aE:lerp(aW,aE,todMode===0?sst(236,292,clk):0)):Math.atan2(SUN.z,SUN.x);if(DOM.az==null||dt<=0)DOM.az=h;else{let d=((h-DOM.az+Math.PI)%TAU+TAU)%TAU-Math.PI;DOM.az+=Math.abs(d)>1.2&&todMode!==0?d:clamp(d,-dt*.14,dt*.14)}}
  // göğün fotoğrafları
  const ovk=Math.max(sst(.22,.8,ov),fog*.92),rr=Math.max(W.rain,fog*.8,st3),D=(1-N)*(1-ovk),bt=dawn?.2:lerp(.3,.85,sst(.3,.66,f)),kar=1-.62*sst(.5,.78,f);
  domStep({acik:D*(1-low),alcak:D*low*(1-bt),batim:D*low*bt,bulut:(1-N)*ovk*(1-rr),yagmur:(1-N)*ovk*rr,gece:N*(1-ovk),gecebulut:N*ovk},{acik:1-.2*low,alcak:kar,batim:kar,bulut:(1-.5*low)*kar*(1-.3*st3),yagmur:(1-.4*low)*kar*(1-.52*st3),gecebulut:1-.4*st3},DOM.az);
  const S5=OU3.uSisU.value,E=DOM.E;S5[0].x+=.030*N;S5[0].y+=.019*N;S5[0].z+=.0105*N; // ufukta şehir ışığı
  {const gd=(1-N)*(1-.45*low)*kar*(1-.4*st3)+.045*N,k=Math.max(fog*.85,W.snow*.5);if(k>.01){S5[0].x=lerp(S5[0].x,.54*gd,k);S5[0].y=lerp(S5[0].y,.57*gd,k);S5[0].z=lerp(S5[0].z,.6*gd,k);for(let q=1;q<5;q++)S5[q].multiplyScalar(1-.8*k)}}
  // güneş (alçaldıkça turuncu ve zayıf) ya da ay
  const sc=ISK.sunC;if(ay)sc.setRGB(.56,.66,.92);else sc.setRGB(1,lerp(.955,.60,low),lerp(.88,.30,low));
  const kap=lerp(1,.1,Math.max(sst(.1,.9,ov),fog*.75)),I=(ay?.44:lerp(4.7,3.3,low))*clamp(SUN.y*6+.4,.2,1)*sk*kap;sunL.color.copy(sc);sunL.intensity=I;
  ISK.gun.set(sc.r,sc.g,sc.b).multiplyScalar(I);ISK.gok.copy(E);ISK.night=N;ISK.low=low;ISK.lum=.8*(I*Math.max(SUN.y,.14)+(E.x+E.y+E.z)/3)/Math.PI;ISK.kop.setRGB((ISK.gun.x*Math.max(SUN.y,.16)*.8+E.x)*.27,(ISK.gun.y*Math.max(SUN.y,.16)*.8+E.y)*.27,(ISK.gun.z*Math.max(SUN.y,.16)*.8+E.z)*.27);
  const lam3=clamp((f-.52)/.22,0,1);OU3.uLamp.value.set(2.5,1.48,.69,lam3);PRBL.gun.copy(ISK.gun);PRBL.gok.copy(E);PRBL.lm.set(2.5,1.48,.69).multiplyScalar(lam3);
  scene.environmentIntensity=(1+W.flash*(3+14*N))/DOM.vis;scene.fog.color.setRGB(S5[0].x,S5[0].y,S5[0].z);
  // hava: yakında ince, uzakta kalın pus; siste yere çöker
  const nd=clamp((f-.5)*2,0,1),dens=lerp(.0007,.00085,nd)+.0011*W.rain*(1-st3)+.0021*st3+.0022*W.snow+.0052*fog*(1-.5*st3),rk=1-.93*(rp&&rp.e||0),gri=clamp(ovk*.75+fog,0,1);
  OU3.uSis.value.x=(.0002+.0003*W.rain+.0004*W.snow+.0002*fog+.0004*st3)*rk;OU3.uSisQ.value=(dens-.00018)*(1-.07*fog)*rk;OU3.uSis.value.y=lerp(1/140,1/46,sst(.0014,.0034,dens));OU3.uSisK.value.set(.82+.18*gri,1,1.24-.24*gri);OU3.uGunS.value.copy(SUN);scene.fog.density=dens*rk;
  const gor=sk*lerp(1,.03,sst(.1,.85,ov))*(1-fog*.85);OU3.uSisG.value.set(sc.r,sc.g,sc.b).multiplyScalar((ay?.05:.45+.3*low)*gor*(1-.3*st3));
  U.uSun.value.copy(sc);U.uSunK.value=ay?0:gor*lerp(1.5,1.2,low);U.uSunH.value=lerp(60,34,low);U.uNight.value=clamp((f-.6)/.3,0,1)*(1-fog*.9)*(1-.6*sst(.2,.9,ov));
  U.uT.value=W.ct;U.uFlash.value=W.flash;U.uFlD.value.set(W.fl[0],W.fl[1]);U.uRbw.value=W.rbw*(1-ov*.92)*(1-clamp(f*1.7,0,1));
  // gölge gücü: güneş alçakken, bulutta ve siste söner
  {const w=clamp((Math.abs(SUN.y)-.05)*14,0,1)*(SUN.y>0?1:0)*(1-clamp((rp&&rp.e||0)*2,0,1))*clamp(sk*3,0,1),v=OU3.uSgT.value;v.w+=(w-v.w)*(dt>0?Math.min(1,dt*4):1)}
  // deniz
  const wk=windOn();WAMP+=((1+wk*1.25+W.rain*.12)-WAMP)*Math.min(1,dt*.6);Wu.uAmp.value=WAMP;Wu.uWind.value=clamp(W.wind,0,1);Wu.uRain.value=W.rain*(1-W.snow);Wu.uSunK.value=gor*(ay?1:1);Wu.uGunE.value.copy(ISK.gun);Wu.uGokE.value.copy(E);
  {let i=0;const T=[0,.5,.73,1];while(i<2&&f>=T[i+1])i++;const t=clamp((f-T[i])/(T[i+1]-T[i]),0,1),g=Math.max(ov*.55,fog*.6),mx=(k,c)=>{const a=SUR[k][i],b=SUR[k][i+1],v=[0,1,2].map(q=>lerp(a[q],b[q],t)),l=(v[0]+v[1]+v[2])/3;c.setRGB(lerp(v[0],l*.8,g),lerp(v[1],l*1.12,g),lerp(v[2],l*1.1,g))};mx('deep',Wu.uDeep.value);mx('shal',Wu.uShal.value);ENV.su.set(Wu.uDeep.value.r,Wu.uDeep.value.g,Wu.uDeep.value.b).multiplyScalar(1.3)}
  Wu.uLum.value=Math.min(1.1,ISK.lum*1.05)+W.flash*.35;
  // yüzeyler
  ENVU.uSnow.value=Math.max(XM.land||0,W.acc);ENVU.uWet.value=W.wet;const wl=Math.hypot(WX.wx,WX.wy)||1;ENVU.uWindA.value.set(WX.wx/wl,WX.wy/wl,.12+W.wind*1.15);const wxn=wl>1.5?WX.wx/wl:.5,wzn=wl>1.5?WX.wy/wl:.86;
  ENVU.uNight.value=clamp((f-.5)/.3,0,1);ENVU.uEvT.value=still?0:time;ENVU.uSunD.value.copy(SUN);ENVU.uSunE.value.copy(sc).multiplyScalar(I/Math.PI);
  // hacimli bulutların ışığı ve örtüsü; panoramanın bir şeridi her karede yenilenir
  {const B=SKY.mat.uniforms,T=DOM.tepe,l=(T.x+T.y+T.z)/3,h=S5[0];B.uSunD.value.copy(SUN);B.uSunC.value.copy(sc).multiplyScalar((ay?.05:lerp(2.15,1.95,low))*gor+.004);
    B.uAmbT.value.setRGB(lerp(T.x,l,.45),lerp(T.y,l,.45),lerp(T.z,l,.45)).multiplyScalar(lerp(1.22,.8,low)*(1-.6*N));B.uAmbB.value.setRGB(h.x*.62+.015*N,h.y*.62+.0115*N,h.z*.66+.0095*N);B.uHaze.value.setRGB(h.x,h.y,h.z);
    B.uCov.value=lerp(SKY.base,1,clamp(ov*1.08,0,1));B.uDark.value=st3;SKY.wind.x+=wxn*dt*(7+70*W.wind);SKY.wind.y+=wzn*dt*(7+70*W.wind);skyBake(false)}
  // film ayarı: gece poz açılır; güneş alçaldıkça parlaklar ısınır; güneşe bakınca mercek parlaması
  {const wn=Math.max(N,low*.6),wg=gri*(1-N);POST.wb.set(lerp(lerp(1.04,1,wn),.995,wg),lerp(.985,1,Math.max(N,low*(1-gri))),lerp(lerp(.972,1,wn),1.03,wg))}POST.goz=lerp(.3,.12,N);POST.sat=lerp(1.05,1.27,Math.max(low*(1-N)*(1-ov*.7),N*.55));POST.exp=lerp(lerp(.95,.87,low),1.8,N)*(1+.27*sst(.3,.9,ov)*(1-N))*(1+.06*st3);POST.glare=U.uSunK.value*(ay?.12:.8);POST.sunC.copy(sc);POST.warm=clamp(1-Math.abs(f-.5)*3,0,1)*(1-ov*.92);POST.night=N;POST.bloom=lerp(.06,.1,clamp((f-.55)*3,0,1));
  uzakGolge(false);prbStep(false)}

/* ---------- yağmur, kar, rüzgâr çizgileri, sis öbekleri, şimşek ---------- */
const RAINU={uT:{value:0},uAmt:{value:0},uVel:{value:new THREE.Vector3(0,-70,0)},uCen:{value:new THREE.Vector3()},uCol:{value:new THREE.Color('#dbe7f0')},uLen:{value:2.6}};
const SNOWU={uT:{value:0},uAmt:{value:0},uVel:{value:new THREE.Vector3(0,-7,0)},uCen:{value:new THREE.Vector3()},uCol:{value:new THREE.Color('#ffffff')},uScale:{value:500}};
function buildWeatherFx(){
  {const n=ECO?700:TOUCH?1500:2800,g=new THREE.InstancedBufferGeometry(),sd=new Float32Array(n*4);for(let i=0;i<sd.length;i++)sd[i]=Math.random();
    g.setAttribute('position',new THREE.Float32BufferAttribute([-1,0,0,1,0,0,-1,1,0,1,1,0],3));g.setIndex([0,1,2,1,3,2]);g.setAttribute('aSd',new THREE.InstancedBufferAttribute(sd,4));g.instanceCount=n;
    const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:RAINU,
      vertexShader:`attribute vec4 aSd;uniform float uT,uAmt,uLen;uniform vec3 uVel,uCen;varying float vA;varying float vV;void main(){vec3 B=vec3(120.,62.,120.),v=uVel*(.8+.4*aSd.w);
        vec3 p=(fract(aSd.xyz+(v*uT-uCen)/B)-.5)*B+uCen;p.y+=B.y*.5-uCen.y;vec3 dir=normalize(v),w=p-dir*position.y*uLen*(.7+.6*aSd.w);
        vec3 tc=cameraPosition-w;float ds=length(tc);vec3 sd=normalize(cross(dir,tc/ds));w+=sd*position.x*(.018+ds*.00055);
        vA=step(aSd.w,uAmt)*smoothstep(3.,14.,ds)*(1.-smoothstep(45.,82.,ds))*step(0.,w.y);vV=position.y;gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`,
      fragmentShader:`uniform vec3 uCol;varying float vA,vV;void main(){float a=vA*(.17+.5*vV);if(a<.004)discard;gl_FragColor=vec4(uCol,a);
        #include <colorspace_fragment>
      }`}));m.frustumCulled=false;m.visible=false;m.renderOrder=4;uiYap3(m);scene.add(m);WFX.rainM=m}
  {const n=ECO?300:TOUCH?800:1500,g=new THREE.BufferGeometry(),sd=new Float32Array(n*3),s2=new Float32Array(n);for(let i=0;i<n;i++){sd[i*3]=Math.random();sd[i*3+1]=Math.random();sd[i*3+2]=Math.random();s2[i]=Math.random()}
    g.setAttribute('position',new THREE.BufferAttribute(sd,3));g.setAttribute('aS',new THREE.BufferAttribute(s2,1));
    const m=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:SNOWU,
      vertexShader:`attribute float aS;uniform float uT,uAmt,uScale;uniform vec3 uVel,uCen;varying float vA;void main(){vec3 B=vec3(130.,60.,130.),v=uVel*(.6+.8*aS);
        vec3 o=vec3(sin(uT*1.3+aS*40.),0.,cos(uT*1.1+aS*60.))*1.6,p=(fract(position+(v*uT-uCen)/B)-.5)*B+uCen+o;p.y+=B.y*.5-uCen.y;vec4 mv=viewMatrix*vec4(p,1.);
        vA=step(aS,uAmt)*(1.-smoothstep(50.,80.,-mv.z))*smoothstep(2.,8.,-mv.z);gl_PointSize=clamp((.28+.3*aS)*uScale/-mv.z,1.,9.);gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`uniform vec3 uCol;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(uCol,(1.-d*d)*vA*.9);
        #include <colorspace_fragment>
      }`}));m.frustumCulled=false;m.visible=false;m.renderOrder=4;uiYap3(m);scene.add(m);WFX.snowM=m}
  {const n=TOUCH?26:40,pos=new Float32Array(n*12),al=new Float32Array(n*8),idx=[];for(let i=0;i<n;i++){const o=i*4;idx.push(o,o+1,o+2,o+1,o+3,o+2);al.set([0,0,0,0,1,0,1,0],i*8)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(al,2));g.setIndex(idx);
    const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uA:{value:0}},vertexShader:`varying float vU;void main(){vU=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float uA;varying float vU;void main(){gl_FragColor=vec4(1.,1.,1.,sin(vU*3.1416)*uA);}`}));
    m.frustumCulled=false;m.visible=false;m.renderOrder=4;uiYap3(m);scene.add(m);WFX.gust={n,pos,g,m,p:Array.from({length:n},()=>({x:(Math.random()-.5)*200,y:Math.random()*80,z:(Math.random()-.5)*200,s:.7+Math.random()*.6}))}}
  // sis öbekleri: suyun üstünde ağır ağır sürüklenen geniş, yumuşak bulutlar
  {const c=document.createElement('canvas');c.width=256;c.height=64;const x=c.getContext('2d');for(let i=0;i<26;i++){const a=hsh(i,1),b=hsh(i,2),r=16+hsh(i,3)*22,X=34+a*188,Y=40-b*12,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,'rgba(255,255,255,.2)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,256,64)}
    const t=new THREE.CanvasTexture(c);for(let i=0;i<(TOUCH?12:20);i++){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:t,transparent:true,depthWrite:false,fog:false,opacity:0}));m.scale.set(150+hsh(i,4)*130,20+hsh(i,5)*16,1);m.visible=false;m.layers.set(1);m.renderOrder=3;scene.add(m);WFX.wisps.push({m,x:(hsh(i,6)-.5)*640,z:(hsh(i,7)-.5)*640,s:.6+hsh(i,8)})}}
  {const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(90*18),3));const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:'#eef2ff',transparent:true,opacity:0,depthWrite:false,fog:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending}));m.frustumCulled=false;m.visible=false;m.layers.set(1);scene.add(m);WFX.bolt=m}}
// şimşek: uzakta, bakılan yönün çevresinde, dallanarak iner; gök gürültüsü uzaklığa göre gecikir
function strike(){const vx=cam3.lx-cam3.x,vz=cam3.lz-cam3.z,a0=Math.atan2(vz,vx)+(Math.random()-.5)*1.5,D=480+Math.random()*520,cx=cam3.x+Math.cos(a0)*D,cz=cam3.z+Math.sin(a0)*D,px=-Math.sin(a0),pz=Math.cos(a0),P=WFX.bolt.geometry.attributes.position.array;let n=0;
  const seg=(u0,y0,u1,y1,w)=>{if(n>=P.length/18)return;const o=n++*18,V=[[u0-w,y0],[u0+w,y0],[u1-w*.85,y1],[u0+w,y0],[u1+w*.85,y1],[u1-w*.85,y1]];V.forEach((v,i)=>{P[o+i*3]=cx+px*v[0];P[o+i*3+1]=v[1];P[o+i*3+2]=cz+pz*v[0]})};
  const run=(u,y,w,ye,dr,dep)=>{while(y>ye){const y1=y-(9+Math.random()*13),u1=u+dr*6+(Math.random()-.5)*20;seg(u,y,u1,Math.max(y1,ye),w);u=u1;y=y1;if(dep<2&&Math.random()<.24)run(u,y,w*.5,y-45-Math.random()*60,(Math.random()<.5?-1:1)*(1+Math.random()),dep+1)}};
  run(0,300,1.5*D/600,hgt(cx,cz)>0?hgt(cx,cz):0,0,0);P.fill(0,n*18);WFX.bolt.geometry.attributes.position.needsUpdate=true;WFX.fl=[Math.cos(a0),Math.sin(a0)];WFX.boltT=.55;WFX.thun.push({t:D/230,v:clamp(1.25-D/1100,.35,.95)})}
function weatherFx(dt){const W=WFX,K=WX.kind,k=WX.k||0,ap=(n,v,r)=>{W[n]+=clamp(v-W[n],-dt*r,dt*r)};
  ap('storm',K==='storm'?k:0,.22);ap('rain',K==='rain'||K==='storm'?k:0,.2);ap('snow',K==='snow'?k:0,.16);ap('fog',K==='fog'?k:K==='storm'?k*.12:0,.16);ap('wind',K==='wind'||K==='storm'?k*wxScale():K==='rain'||K==='snow'?k*.22:0,.3);
  const nk=WX.nk,pr=WX.pre||0;ap('over',K?Math.max((OVER[K]||0)*Math.min(1,k*3),0):nk?(OVER[nk]||0)*pr*.8:0,.09);
  ap('wet',W.rain>.15?1:0,W.rain>.15?.14:.035);ap('acc',W.snow>.2?.95:0,W.snow>.2?.045:.02);
  ap('rbw',!K&&WX.last==='rain'&&WX.sinceT<45&&W.rain<.5?1:0,.12);
  W.ct+=dt*(1+W.wind*5+W.storm*4); // rüzgârda bulutlar hızlanır
  const wl=Math.hypot(WX.wx,WX.wy)||1,wx=WX.wx/wl,wz=WX.wy/wl,lum=clamp(WMAT.uniforms.uLum.value,.22,1);
  const cen=(U,h)=>{const vx=cam3.lx-cam3.x,vz=cam3.lz-cam3.z,l=Math.hypot(vx,vz)||1;U.uCen.value.set(camera.position.x+vx/l*34,h,camera.position.z+vz/l*34)};
  W.rainM.visible=W.rain>.02&&!(rp&&rp.e>.5);if(W.rainM.visible){RAINU.uT.value=(RAINU.uT.value+dt)%1000;RAINU.uAmt.value=W.rain*lerp(.55,1,W.storm);RAINU.uVel.value.set(wx*(4+30*W.wind),-62-14*W.storm,wz*(4+30*W.wind));RAINU.uLen.value=2.4+W.storm*1.4;cen(RAINU,0);RAINU.uCol.value.setRGB(.9,.95,1).multiplyScalar(lerp(.35,1,lum)*(GFX.mrt?1:lerp(1.35,.7,ISK.night)))}
  W.snowM.visible=W.snow>.02&&!(rp&&rp.e>.5);if(W.snowM.visible){SNOWU.uT.value=(SNOWU.uT.value+dt)%1000;SNOWU.uAmt.value=W.snow;SNOWU.uVel.value.set(wx*(3+14*W.wind),-8.5,wz*(3+14*W.wind));cen(SNOWU,0);SNOWU.uScale.value=uiOlcek();SNOWU.uCol.value.setScalar(lerp(.5,1,lum)*(GFX.mrt?1:lerp(1.5,.7,ISK.night)))}
  // rüzgâr çizgileri: suyun hemen üstünde rüzgâr yönünde akan ince çizgiler
  const Gs=W.gust;Gs.m.visible=W.wind>.25;if(Gs.m.visible){Gs.m.material.uniforms.uA.value=.2*W.wind*lum;const sp=80,hw=.055;
    for(let i=0;i<Gs.n;i++){const p=Gs.p[i];p.x+=wx*sp*dt*p.s;p.z+=wz*sp*dt*p.s;if(p.x>100)p.x-=200;else if(p.x<-100)p.x+=200;if(p.z>100)p.z-=200;else if(p.z<-100)p.z+=200;
      const x=cam3.x+p.x*1.6,z=cam3.z+p.z*1.6,y=1.6+(p.y%11),o=i*12,L=16+p.s*14,ex=x-wx*L,ez=z-wz*L,P=Gs.pos,q=Math.sin(time*2+i)*1.2;
      P[o]=ex;P[o+1]=y-hw+q*.3;P[o+2]=ez;P[o+3]=ex;P[o+4]=y+hw+q*.3;P[o+5]=ez;P[o+6]=x;P[o+7]=y-hw;P[o+8]=z;P[o+9]=x;P[o+10]=y+hw;P[o+11]=z}
    Gs.g.attributes.position.needsUpdate=true;
    // dalga tepelerinden kopan serpinti
    if(W.wind>.5&&SPRAY&&(W.sp=(W.sp||0)-dt)<=0){W.sp=.05;const a=Math.random()*TAU,r=12+Math.random()*46,x=boat.x+Math.cos(a)*r,z=boat.y+Math.sin(a)*r;if(depAt(x,z)>.2)for(let i=0;i<3;i++){const S=SPRAY,w=S.list[S.i];S.i=(S.i+1)%S.N;w.l=.8;w.x=x+Math.random()*2;w.z=z+Math.random()*2;w.y=wave(x,z,time)+.4;w.vx=wx*(16+Math.random()*10);w.vz=wz*(16+Math.random()*10);w.vy=1.5+Math.random()*2;w.s=.3+Math.random()*.4}}}
  for(const w of W.wisps){const v=W.fog;w.m.visible=v>.03&&!(rp&&rp.e>.4)&&!(GFX.mrt&&KAD()<3);if(!w.m.visible)continue;w.x+=dt*(3.2*w.s+wx*2);w.z+=dt*1.4*w.s;let rx=w.x-cam3.x,rz=w.z-cam3.z;if(rx>320)w.x-=640;else if(rx<-320)w.x+=640;if(rz>320)w.z-=640;else if(rz<-320)w.z+=640;
    const d=Math.hypot(w.x-cam3.x,w.z-cam3.z);w.m.position.set(w.x,7+w.s*4,w.z);w.m.material.opacity=v*.62*sst(45,110,d)*(1-sst(230,320,d));w.m.material.color.copy(scene.fog.color).multiplyScalar(1.06)}
  // şimşek ve gök gürültüsü
  W.boltT=Math.max(0,W.boltT-dt);{const q=W.boltT/.55,f=q>0?(q>.78?1:q>.66?.25:q>.5?.85:q*1.1):0;W.flash=f;W.bolt.visible=q>.12;W.bolt.material.opacity=q>.12?clamp(f*1.1,0,1):0}
  if(W.storm>.55&&!paused){W.next-=dt;if(W.next<=0){W.next=3.5+Math.random()*7.5;strike()}}
  for(let i=W.thun.length-1;i>=0;i--){const q=W.thun[i];if((q.t-=dt)<=0){W.thun.splice(i,1);try{SFX.thunder(q.v)}catch(_){}}}}
