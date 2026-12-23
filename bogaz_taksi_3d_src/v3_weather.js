/* ================= Gökyüzü, ışık ve hava (Aralık 2026) =================
   Kurallar (hangi hava, ne zaman, ne kadar iter) v3_view.js başındaki wxStep3'te; burası yalnızca görüntü.
   WFX: hava etkilerinin yumuşatılmış değerleri. Hava birdenbire değil, bulutlar önceden toplanarak gelir (WX.pre, WX.nk). */
const WFX={ct:0,storm:0,wind:0,rain:0,snow:0,fog:0,over:0,flash:0,next:4,gust:null,rainM:null,snowM:null,wisps:[],bolt:null,boltT:0,wet:0,acc:0,rbw:0,fl:[0,1],thun:[]};
const OVER={rain:.86,storm:1,snow:.9,fog:.3,wind:.28};

/* ---------- gökyüzü: iki kat bulut, güneş/ay diski, yıldızlar, gökkuşağı, şimşek parlaması ---------- */
const sky=new THREE.Mesh(new THREE.SphereGeometry(4000,32,16),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,fog:false,
  uniforms:{uHor:{value:new THREE.Color(COL.hor)},uTop:{value:new THREE.Color(COL.top)},uSun:{value:new THREE.Color(COL.sun)},uDir:{value:SUN},uFogC:{value:new THREE.Color(COL.fog)},uFogMix:{value:0},uSunK:{value:1},uNight:{value:0},uT:{value:0},uCov:{value:0},uDark:{value:0},uFlash:{value:0},uFlD:{value:new THREE.Vector2(0,1)},uRbw:{value:0},uMoon:{value:new THREE.Vector3(.45,.6,.4).normalize()},uCL:{value:new THREE.Color('#fff')},uCD:{value:new THREE.Color('#99a')},uSunH:{value:40},uMirP:ENVU.uMirP,tA:SKY.U.tA,tB:SKY.U.tB,uSkyK:SKY.U.uSkyK},
  vertexShader:`varying vec3 vD;void main(){vD=normalize(position);vec4 p=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position=p.xyww;}`,
  fragmentShader:`uniform vec3 uHor,uTop,uSun,uDir,uFogC,uMoon,uCL,uCD;uniform vec2 uFlD;uniform float uFogMix,uSunK,uNight,uT,uCov,uDark,uFlash,uRbw,uSunH,uSkyK,uMirP;uniform sampler2D tA,tB;varying vec3 vD;
    ${SKYMAP}
    float ch(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float cn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(ch(i),ch(i+vec2(1,0)),f.x),mix(ch(i+vec2(0,1)),ch(i+vec2(1,1)),f.x),f.y);}
    float cf(vec2 p){float a=0.,w=.5;for(int i=0;i<4;i++){a+=cn(p)*w;p=mat2(1.6,1.2,-1.2,1.6)*p+3.7;w*=.5;}return a;}
    void main(){vec3 d=normalize(vD);float h=d.y;vec3 c=mix(uHor,uTop,pow(clamp(h*1.06+.02,0.,1.),.5));c*=1.-.2*smoothstep(.35,1.,h); // ufukta açık, tepeye doğru hızla koyulaşır
      float s=max(dot(d,uDir),0.);c=mix(c,uSun,pow(s,6.)*.42*uSunK);c=mix(c,uSun,pow(s,2.)*(1.-smoothstep(0.,.25,abs(h)))*.3*uSunK);
      c+=uSun*((smoothstep(.99955,.99985,s)*uSunH+pow(s,1400.)*2.2)*(1.-uMirP)+pow(s,240.)*.7+pow(s,40.)*.2)*uSunK*(1.-uNight); // güneş diski gerçek parlaklığında; film eğrisi ve parlama gerisini yapar
      if(uNight>0.){vec2 g=vec2(atan(d.z,d.x),asin(clamp(d.y,-1.,1.)))*130.;vec2 id=floor(g);float hs=ch(id),tw=.7+.3*sin(uT*60.*(.5+hs)+hs*40.);
        c+=vec3(.85,.92,1.)*step(.968,hs)*smoothstep(.26,.0,length(fract(g)-.5))*smoothstep(.02,.3,d.y)*uNight*(.35+ch(id+3.)*.75)*tw;
        float mw=cf(vec2(d.x*2.2+d.y*1.3,d.z*2.2-d.y))*smoothstep(.5,.0,abs(d.x*.6+d.z*.5-d.y*.35));c+=vec3(.13,.15,.22)*mw*uNight*.35;
        vec3 mu=normalize(cross(uMoon,vec3(0.,1.,0.))),mv=cross(mu,uMoon);vec2 mp=vec2(dot(d,mu),dot(d,mv))/.034;float ml=length(mp),mf=dot(d,uMoon);
        if(mf>0.){float disk=1.-smoothstep(.94,1.02,ml),ph=smoothstep(-.35,.5,mp.x*.8+sqrt(max(0.,1.-ml*ml))*.75);c+=vec3(1.,.97,.88)*disk*ph*(.78+.3*cn(mp*2.4+4.))*uNight*1.15;c+=vec3(.55,.62,.8)*(pow(max(mf,0.),420.)*.35+pow(max(mf,0.),30.)*.1)*uNight;}}
      // yüksek ince bulutlar (resim) + hacimli bulutlar (panorama: v3_sky.js)
      if(h>.008&&uCov<.95){vec2 q=d.xz/(h+.12);float ci=cf(q*vec2(.55,1.7)+vec2(uT*.0022,3.));c=mix(c,uCL,smoothstep(.52,.86,ci)*.2*smoothstep(.05,.3,h)*(1.-uCov));}
      vec2 su=skyUv(d);const vec2 e1=vec2(.55/${SKY.q>=2?2048:SKY.q===1?1536:1024}.,.55/${SKY.q>=2?640:SKY.q===1?512:384}.),e2=vec2(e1.x,-e1.y);vec4 cl=mix(texture2D(tA,su),(texture2D(tB,su+e1)+texture2D(tB,su-e1)+texture2D(tB,su+e2)+texture2D(tB,su-e2))*.25,uSkyK);c=c*cl.a+cl.rgb;
      if(uRbw>.001){vec3 rd=normalize(vec3(-uDir.x,-.22,-uDir.z));float an=acos(clamp(dot(d,rd),-1.,1.)),t=(an-.69)/.055;
        if(t>0.&&t<1.){vec3 rc=clamp(vec3(1.5-abs(t-1.)*3.,1.4-abs(t-.55)*3.6,1.5-abs(t-.12)*3.6),0.,1.);c+=rc*sin(t*3.1416)*uRbw*.3*smoothstep(0.,.08,h);}
        c+=vec3(.05)*uRbw*smoothstep(.69,.5,an)*smoothstep(0.,.1,h);}
      {float fd=max(dot(normalize(d.xz+1e-4),uFlD),0.);c+=vec3(.72,.78,1.)*uFlash*(.22+.95*pow(fd,5.)*(1.-smoothstep(.1,.75,h)))*(1.6-cl.a);}
      c=mix(c,uFogC,uFogMix*(1.-.62*smoothstep(.05,.7,h)));gl_FragColor=vec4(c,1.);
      #include <colorspace_fragment>
    }`}));
sky.renderOrder=9;scene.add(sky); // en son çizilir: binaların arkasında kalan gökyüzü hiç hesaplanmaz

/* günün saatleri: 0 gündüz, .5 gün batımı, .73 mavi saat, 1 gece */
const PAL=[{at:0,fog:'#c6dbe8',hor:'#cbe3f1',top:'#2f78c8',sun:'#fff4d6',deep:'#0f4a66',shal:'#2c6e74',li:'#fff0d2',lk:3.5,hk:1.15,ak:.36,lum:1,cl:'#ffffff',cd:'#a9b9ca'},
  {at:.5,fog:'#dcae8c',hor:'#f7b67c',top:'#4668a4',sun:'#ffbf7a',deep:'#143f54',shal:'#2d6468',li:'#ffb873',lk:3.1,hk:1.1,ak:.36,lum:.92,cl:'#ffd9b0',cd:'#8d7f96'},
  {at:.73,fog:'#4c5c7c',hor:'#8b90a6',top:'#24406f',sun:'#ff9b72',deep:'#0d2b3e',shal:'#1c4654',li:'#a69ad0',lk:.9,hk:.95,ak:.42,lum:.58,cl:'#a3959c',cd:'#48546c'},
  {at:1,fog:'#121c2a',hor:'#1b2b42',top:'#050a16',sun:'#cfdcf2',deep:'#061722',shal:'#0d2834',li:'#8fa8d6',lk:.62,hk:.42,ak:.24,lum:.32,cl:'#33405a',cd:'#141c2c'}]
  .map(q=>{for(const k of['fog','hor','top','sun','deep','shal','li','cl','cd'])q[k]=new THREE.Color(q[k]);return q});
// havanın rengi (gündüz ışığında); gece ve gün batımında o saatin parlaklığıyla çarpılır
const WPAL={rain:{fog:'#9dabb6',hor:'#a8b5bf',top:'#6d7d8b',cl:'#b4bfc8',cd:'#6f7e8b',deep:'#1c4656',shal:'#3f7f88'},storm:{fog:'#5d6a76',hor:'#6c7a86',top:'#2f3a45',cl:'#7d8994',cd:'#333d48',deep:'#12313e',shal:'#2b5f68'},
  snow:{fog:'#cfd8e0',hor:'#d3dce4',top:'#98a7b5',cl:'#dfe6ec',cd:'#a3b0bd',deep:'#23495a',shal:'#508a94'},fog:{fog:'#d2dadd',hor:'#d5dcdf',top:'#a9bccb',cl:'#eef2f3',cd:'#c2ccd2',deep:'#2a5b6b',shal:'#5a9aa2'}};
for(const k in WPAL)for(const c in WPAL[k])WPAL[k][c]=new THREE.Color(WPAL[k][c]);
const DIRS={day:new THREE.Vector3(-.62,.56,.5).normalize(),set:new THREE.Vector3(-.82,.17,.5).normalize(),sink:new THREE.Vector3(-.85,-.14,.5).normalize(),moon:new THREE.Vector3(.45,.6,.4).normalize(),
  setE:new THREE.Vector3(.82,.2,.5).normalize(),sinkE:new THREE.Vector3(.85,-.14,.5).normalize()};
let HEMI=null,AMBL=null;const _wc=new THREE.Color(),_wb=new THREE.Color();
function atmos(dt){if(!HEMI){HEMI=scene.children.find(o=>o.isHemisphereLight);AMBL=scene.children.find(o=>o.isAmbientLight)}
  const f=getDayFactor(),dawn=(time%320)>=295;let i=0;while(i<PAL.length-2&&f>=PAL[i+1].at)i++;const A=PAL[i],B=PAL[i+1],t=clamp((f-A.at)/(B.at-A.at),0,1),U=sky.material.uniforms,Wu=WMAT.uniforms,W=WFX,num=k=>lerp(A[k],B[k],t),lum=num('lum');
  const ws=[['rain',Math.max(0,W.rain-W.storm)*W.over/.86],['snow',W.snow],['storm',W.storm],['fog',W.fog]];
  const mix=(k,c)=>{c.copy(A[k]).lerp(B[k],t);for(const[w,v]of ws)if(v>.002&&WPAL[w][k]){_wb.copy(c);_wc.copy(WPAL[w][k]).multiplyScalar(Math.pow(lum,1.5));c.lerp(_wc.lerp(_wb,k==='deep'||k==='shal'?.25:.2),clamp(v,0,1)*(w==='fog'&&k==='top'?.75:1))}return c};
  // hava gelmeden önce toplanan bulutlar rengi de kapatır
  const pre=clamp(W.over-Math.max(W.rain,W.snow,W.storm,W.fog*.3,W.wind*.28),0,1);
  mix('hor',U.uHor.value);mix('top',U.uTop.value);mix('sun',U.uSun.value);mix('deep',Wu.uDeep.value);mix('shal',Wu.uShal.value);mix('fog',scene.fog.color);mix('cl',U.uCL.value);mix('cd',U.uCD.value);
  if(pre>.01){_wc.copy(WPAL.rain.top).multiplyScalar(Math.pow(lum,1.5));U.uTop.value.lerp(_wc,pre*.7);_wc.copy(WPAL.rain.hor).multiplyScalar(Math.pow(lum,1.5));U.uHor.value.lerp(_wc,pre*.5);_wc.copy(WPAL.rain.cd).multiplyScalar(Math.pow(lum,1.5));U.uCD.value.lerp(_wc,pre*.7)}
  Wu.uHor.value.copy(U.uHor.value).lerp(U.uCD.value,W.over*.35);Wu.uTop.value.copy(U.uTop.value).lerp(U.uCD.value,W.over*.6);Wu.uSunC.value.copy(U.uSun.value);Wu.uFog.value.copy(scene.fog.color);U.uFogC.value.copy(scene.fog.color);
  // güneş batar, ay doğar; şafakta güneş doğudan çıkar
  let sk=1;const S=dawn?DIRS.setE:DIRS.set,K=dawn?DIRS.sinkE:DIRS.sink;
  if(f<=.5)SUN.copy(DIRS.day).lerp(S,f*2);else if(f<.75){const q=(f-.5)*4;SUN.copy(S).lerp(K,q);sk=1-q}else{SUN.copy(DIRS.moon);sk=(f-.75)*4*.7}
  SUN.normalize();const ov=W.over,clr=1-ov*.92;sunL.position.copy(SUN).multiplyScalar(100);mix('li',sunL.color);sunL.intensity=num('lk')*clamp(SUN.y*6+.4,.2,1)*lerp(1,.16,ov)*(1-W.fog*.55);
  HEMI.intensity=num('hk')*(1+.25*ov*(1-W.storm)-.28*W.storm+.12*W.fog);AMBL.intensity=num('ak')*(1+.3*ov-.35*W.storm);
  const nd=clamp((f-.5)*2,0,1),dens=lerp(.0007,.0009,nd)+.0011*W.rain*(1-W.storm)+.0021*W.storm+.0022*W.snow+.0052*W.fog*(1-.5*W.storm);
  scene.fog.density=dens;Wu.uFogD.value=dens;U.uFogMix.value=clamp(W.fog*.96+W.rain*.35+W.snow*.55+W.storm*.12,0,.97);U.uSunK.value=sk*clr*(1-W.fog*.8);U.uNight.value=clamp((f-.6)/.3,0,1)*(1-W.fog*.9);
  U.uT.value=W.ct;U.uCov.value=ov;U.uDark.value=W.storm;U.uFlash.value=W.flash;U.uFlD.value.set(W.fl[0],W.fl[1]);U.uRbw.value=W.rbw*clr*(1-clamp(f*1.7,0,1));
  const wk=windOn();WAMP+=((1+wk*1.25+W.rain*.12)-WAMP)*Math.min(1,dt*.6);Wu.uAmp.value=WAMP;Wu.uWind.value=clamp(W.wind,0,1);Wu.uRain.value=W.rain*(1-W.snow);Wu.uSunK.value=U.uSunK.value;Wu.uLum.value=lum*(1-W.storm*.34)*(1-.1*W.rain)+W.flash*.35;
  ENVU.uSnow.value=Math.max(XM.land||0,W.acc);ENVU.uWet.value=W.wet;const wl=Math.hypot(WX.wx,WX.wy)||1;ENVU.uWindA.value.set(WX.wx/wl,WX.wy/wl,.12+W.wind*1.15);const wxn=wl>1.5?WX.wx/wl:.5,wzn=wl>1.5?WX.wy/wl:.86;
  if(W.flash>.01){AMBL.intensity+=W.flash*1.5;HEMI.intensity+=W.flash*1.3}
  // hacimli bulutların ışığı ve örtüsü; panoramanın bir şeridi her karede yenilenir
  {const B=SKY.mat.uniforms,nt=f>=.75;B.uSunD.value.copy(SUN);B.uSunC.value.copy(U.uSun.value).multiplyScalar(U.uSunK.value*(nt?.16:lerp(1.9,2.3,clamp(f*2,0,1)))+.02);
    B.uAmbT.value.copy(U.uCL.value).multiplyScalar(.5).lerp(U.uTop.value,.25);B.uAmbB.value.copy(U.uCD.value).multiplyScalar(.62).lerp(U.uHor.value,.18);B.uHaze.value.copy(U.uHor.value).lerp(scene.fog.color,.35);
    B.uCov.value=lerp(SKY.base,1,clamp(ov*1.08,0,1));B.uDark.value=W.storm;SKY.wind.x+=wxn*dt*(7+70*W.wind);SKY.wind.y+=wzn*dt*(7+70*W.wind);U.uSunH.value=lerp(46,26,clamp(f*2,0,1));skyBake(false)}
  // film ayarı: gece poz açılır; güneş alçaldıkça parlaklar ısınır; güneşe bakınca mercek parlaması
  POST.exp=lerp(.96,1.22,clamp((f-.5)*2.2,0,1))*(1+.06*W.storm);POST.glare=U.uSunK.value*(f<.75?1:.12)*(1-clamp((f-.62)*6,0,.6));POST.sunC.copy(U.uSun.value);POST.warm=clamp(1-Math.abs(f-.5)*3,0,1)*clr;POST.bloom=lerp(.07,.11,clamp((f-.55)*3,0,1))}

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
      fragmentShader:`uniform vec3 uCol;varying float vA,vV;void main(){float a=vA*(.12+.38*vV);if(a<.004)discard;gl_FragColor=vec4(uCol,a);
        #include <colorspace_fragment>
      }`}));m.frustumCulled=false;m.visible=false;m.renderOrder=4;m.layers.set(1);scene.add(m);WFX.rainM=m}
  {const n=ECO?300:TOUCH?800:1500,g=new THREE.BufferGeometry(),sd=new Float32Array(n*3),s2=new Float32Array(n);for(let i=0;i<n;i++){sd[i*3]=Math.random();sd[i*3+1]=Math.random();sd[i*3+2]=Math.random();s2[i]=Math.random()}
    g.setAttribute('position',new THREE.BufferAttribute(sd,3));g.setAttribute('aS',new THREE.BufferAttribute(s2,1));
    const m=new THREE.Points(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:SNOWU,
      vertexShader:`attribute float aS;uniform float uT,uAmt,uScale;uniform vec3 uVel,uCen;varying float vA;void main(){vec3 B=vec3(130.,60.,130.),v=uVel*(.6+.8*aS);
        vec3 o=vec3(sin(uT*1.3+aS*40.),0.,cos(uT*1.1+aS*60.))*1.6,p=(fract(position+(v*uT-uCen)/B)-.5)*B+uCen+o;p.y+=B.y*.5-uCen.y;vec4 mv=viewMatrix*vec4(p,1.);
        vA=step(aS,uAmt)*(1.-smoothstep(50.,80.,-mv.z))*smoothstep(2.,8.,-mv.z);gl_PointSize=clamp((.28+.3*aS)*uScale/-mv.z,1.,9.);gl_Position=projectionMatrix*mv;}`,
      fragmentShader:`uniform vec3 uCol;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;gl_FragColor=vec4(uCol,(1.-d*d)*vA*.9);
        #include <colorspace_fragment>
      }`}));m.frustumCulled=false;m.visible=false;m.renderOrder=4;m.layers.set(1);scene.add(m);WFX.snowM=m}
  {const n=TOUCH?26:40,pos=new Float32Array(n*12),al=new Float32Array(n*8),idx=[];for(let i=0;i<n;i++){const o=i*4;idx.push(o,o+1,o+2,o+1,o+3,o+2);al.set([0,0,0,0,1,0,1,0],i*8)}
    const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));g.setAttribute('uv',new THREE.BufferAttribute(al,2));g.setIndex(idx);
    const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,uniforms:{uA:{value:0}},vertexShader:`varying float vU;void main(){vU=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float uA;varying float vU;void main(){gl_FragColor=vec4(1.,1.,1.,sin(vU*3.1416)*uA);}`}));
    m.frustumCulled=false;m.visible=false;m.renderOrder=4;m.layers.set(1);scene.add(m);WFX.gust={n,pos,g,m,p:Array.from({length:n},()=>({x:(Math.random()-.5)*200,y:Math.random()*80,z:(Math.random()-.5)*200,s:.7+Math.random()*.6}))}}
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
  W.rainM.visible=W.rain>.02&&!(rp&&rp.e>.5);if(W.rainM.visible){RAINU.uT.value=(RAINU.uT.value+dt)%1000;RAINU.uAmt.value=W.rain*lerp(.55,1,W.storm);RAINU.uVel.value.set(wx*(4+30*W.wind),-62-14*W.storm,wz*(4+30*W.wind));RAINU.uLen.value=2.4+W.storm*1.4;cen(RAINU,0);RAINU.uCol.value.setRGB(.8,.87,.93).multiplyScalar(lerp(.35,1,lum))}
  W.snowM.visible=W.snow>.02&&!(rp&&rp.e>.5);if(W.snowM.visible){SNOWU.uT.value=(SNOWU.uT.value+dt)%1000;SNOWU.uAmt.value=W.snow;SNOWU.uVel.value.set(wx*(3+14*W.wind),-8.5,wz*(3+14*W.wind));cen(SNOWU,0);SNOWU.uScale.value=SPRAY.mat.uniforms.uScale.value;SNOWU.uCol.value.setScalar(lerp(.5,1,lum))}
  // rüzgâr çizgileri: suyun hemen üstünde rüzgâr yönünde akan ince çizgiler
  const Gs=W.gust;Gs.m.visible=W.wind>.25;if(Gs.m.visible){Gs.m.material.uniforms.uA.value=.2*W.wind*lum;const sp=80,hw=.055;
    for(let i=0;i<Gs.n;i++){const p=Gs.p[i];p.x+=wx*sp*dt*p.s;p.z+=wz*sp*dt*p.s;if(p.x>100)p.x-=200;else if(p.x<-100)p.x+=200;if(p.z>100)p.z-=200;else if(p.z<-100)p.z+=200;
      const x=cam3.x+p.x*1.6,z=cam3.z+p.z*1.6,y=1.6+(p.y%11),o=i*12,L=16+p.s*14,ex=x-wx*L,ez=z-wz*L,P=Gs.pos,q=Math.sin(time*2+i)*1.2;
      P[o]=ex;P[o+1]=y-hw+q*.3;P[o+2]=ez;P[o+3]=ex;P[o+4]=y+hw+q*.3;P[o+5]=ez;P[o+6]=x;P[o+7]=y-hw;P[o+8]=z;P[o+9]=x;P[o+10]=y+hw;P[o+11]=z}
    Gs.g.attributes.position.needsUpdate=true;
    // dalga tepelerinden kopan serpinti
    if(W.wind>.5&&SPRAY&&(W.sp=(W.sp||0)-dt)<=0){W.sp=.05;const a=Math.random()*TAU,r=12+Math.random()*46,x=boat.x+Math.cos(a)*r,z=boat.y+Math.sin(a)*r;if(depAt(x,z)>.2)for(let i=0;i<3;i++){const S=SPRAY,w=S.list[S.i];S.i=(S.i+1)%S.N;w.l=.8;w.x=x+Math.random()*2;w.z=z+Math.random()*2;w.y=wave(x,z,time)+.4;w.vx=wx*(16+Math.random()*10);w.vz=wz*(16+Math.random()*10);w.vy=1.5+Math.random()*2;w.s=.3+Math.random()*.4}}}
  for(const w of W.wisps){const v=W.fog;w.m.visible=v>.03&&!(rp&&rp.e>.4);if(!w.m.visible)continue;w.x+=dt*(3.2*w.s+wx*2);w.z+=dt*1.4*w.s;let rx=w.x-cam3.x,rz=w.z-cam3.z;if(rx>320)w.x-=640;else if(rx<-320)w.x+=640;if(rz>320)w.z-=640;else if(rz<-320)w.z+=640;
    const d=Math.hypot(w.x-cam3.x,w.z-cam3.z);w.m.position.set(w.x,7+w.s*4,w.z);w.m.material.opacity=v*.62*sst(45,110,d)*(1-sst(230,320,d));w.m.material.color.copy(scene.fog.color).multiplyScalar(1.06)}
  // şimşek ve gök gürültüsü
  W.boltT=Math.max(0,W.boltT-dt);{const q=W.boltT/.55,f=q>0?(q>.78?1:q>.66?.25:q>.5?.85:q*1.1):0;W.flash=f;W.bolt.visible=q>.12;W.bolt.material.opacity=q>.12?clamp(f*1.1,0,1):0}
  if(W.storm>.55&&!paused){W.next-=dt;if(W.next<=0){W.next=3.5+Math.random()*7.5;strike()}}
  for(let i=W.thun.length-1;i>=0;i--){const q=W.thun[i];if((q.t-=dt)<=0){W.thun.splice(i,1);try{SFX.thunder(q.v)}catch(_){}}}}
