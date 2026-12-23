/* ================= Hacimli bulutlar (Aralık 2026) =================
   Bulutlar düz resim değil, içinden ışık geçen bir hacim: her bakış yönü için bulut katmanının içinde adım adım ilerlenir,
   her adımda güneşe doğru ne kadar bulut olduğuna bakılır (kenarlar parlar, altlar gölgede kalır).
   Bu pahalı hesap her karede bütün ekrana yapılmaz: gökyüzü bir panoramaya pişirilir (SKY.cur), her karede panoramanın küçük bir şeridi yenilenir
   ve eski panoramadan yenisine yumuşak geçilir. Gökyüzü ve su aynı panoramayı okur; bulutlar suya da yansır.
   Panorama: u = pusula yönü, v = sqrt(yükseklik) (ufka yakın yerler daha sık). RGB = bulutun ışığı, A = arkasını ne kadar gösterdiği.
   Gürültü: açılışta ekran kartında üretilen 64³ döşenebilir doku (R: gövde, G: orta ayrıntı, B: ince ayrıntı). */
const SKY={q:ECO?0:TOUCH?1:2,w:0,h:0,noise:null,rts:[],prev:null,cur:null,work:null,row:0,k:1,first:true,scn:new THREE.Scene(),cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1),quad:null,mat:null,
  U:{tA:{value:null},tB:{value:null},uSkyK:{value:1}},wind:new THREE.Vector2(),seed:0,base:.44};
const SKYMAP='vec2 skyUv(vec3 d){return vec2(atan(d.z,d.x)*.15915494+.5,sqrt(clamp(d.y,0.,1.)));}';
function buildSkyNoise(){const N=64,rt=new THREE.WebGL3DRenderTarget(N,N,N);rt.texture.format=THREE.RGBAFormat;rt.texture.type=THREE.UnsignedByteType;rt.texture.minFilter=rt.texture.magFilter=THREE.LinearFilter;
  rt.texture.wrapS=rt.texture.wrapT=rt.texture.wrapR=THREE.RepeatWrapping;rt.texture.generateMipmaps=false;
  const m=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{uZ:{value:0}},vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`uniform float uZ;varying vec2 vUv;
      vec3 h3(vec3 p,float per){p=mod(p,per);p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.xxy+p.yxx)*p.zyx);}
      float h1(vec3 p,float per){p=mod(p,per);p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
      float wor(vec3 p,float per){vec3 i=floor(p),f=fract(p);float d=1.;for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++)for(int z=-1;z<=1;z++){vec3 o=vec3(float(x),float(y),float(z)),r=o+h3(i+o,per)-f;d=min(d,dot(r,r));}return 1.-min(sqrt(d),1.);}
      float vn(vec3 p,float per){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(mix(h1(i,per),h1(i+vec3(1,0,0),per),f.x),mix(h1(i+vec3(0,1,0),per),h1(i+vec3(1,1,0),per),f.x),f.y),mix(mix(h1(i+vec3(0,0,1),per),h1(i+vec3(1,0,1),per),f.x),mix(h1(i+vec3(0,1,1),per),h1(i+vec3(1,1,1),per),f.x),f.y),f.z);}
      float wf(vec3 p,float per){return wor(p*per,per)*.625+wor(p*per*2.,per*2.)*.25+wor(p*per*4.,per*4.)*.125;}
      void main(){vec3 p=vec3(vUv,uZ);float pn=vn(p*4.,4.)*.5+vn(p*8.,8.)*.27+vn(p*16.,16.)*.15+vn(p*32.,32.)*.08,w=wf(p,4.);
        float pw=clamp((pn-(1.-w)*.55)/(1.-(1.-w)*.55),0.,1.); // Perlin-Worley: yumuşak gövde, karnabahar gibi kabarık kenar
        gl_FragColor=vec4(pw,wf(p,8.),wf(p,16.),pn);}`});
  const q=new THREE.Mesh(new THREE.PlaneGeometry(2,2),m),s=new THREE.Scene(),rt0=renderer.getRenderTarget();q.frustumCulled=false;s.add(q);
  for(let i=0;i<N;i++){m.uniforms.uZ.value=(i+.5)/N;renderer.setRenderTarget(rt,i);renderer.render(s,SKY.cam)}renderer.setRenderTarget(rt0);m.dispose();SKY.noise=rt.texture}
function buildSky(){buildSkyNoise();const q=SKY.q,w=SKY.w=q>=2?2048:q===1?1536:1024,h=SKY.h=q>=2?640:q===1?512:384;
  const o={type:POST.hdr?THREE.HalfFloatType:THREE.UnsignedByteType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false,wrapS:THREE.RepeatWrapping,wrapT:THREE.ClampToEdgeWrapping};
  for(let i=0;i<3;i++){const t=new THREE.WebGLRenderTarget(w,h,o);t.scissorTest=true;SKY.rts.push(t)}[SKY.prev,SKY.cur,SKY.work]=SKY.rts;
  SKY.mat=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,defines:{STEPS:q>=2?44:q===1?30:20,LSTEPS:q>=2?5:4},
    uniforms:{tN:{value:SKY.noise},uSunD:{value:new THREE.Vector3(0,1,0)},uSunC:{value:new THREE.Color()},uAmbT:{value:new THREE.Color()},uAmbB:{value:new THREE.Color()},uHaze:{value:new THREE.Color()},uCov:{value:.4},uDark:{value:0},uWind:{value:SKY.wind},uSeed:{value:0},uKeep:{value:0},tPrev:{value:null}},
    vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',
    fragmentShader:`precision highp sampler3D;uniform sampler3D tN;uniform vec3 uSunD,uSunC,uAmbT,uAmbB,uHaze;uniform float uCov,uDark,uSeed,uKeep;uniform sampler2D tPrev;uniform vec2 uWind;varying vec2 vUv;
      const float RE=60000.,H0=620.,H1=1650.;
      float shell(float dy,float H){return -RE*dy+sqrt(RE*RE*dy*dy+2.*RE*H+H*H);}
      float rm(float v,float a,float b){return clamp((v-a)/(b-a),0.,1.);}
      // p noktasındaki bulut yoğunluğu. lo: ucuz sürüm (ışık yürüyüşünde ince ayrıntı okunmaz)
      float dens(vec3 p,bool lo_){float hf=(length(p+vec3(0.,RE,0.))-RE-H0)/(H1-H0);if(hf<=0.||hf>=1.)return 0.;
        vec3 q=vec3(p.x+uWind.x,p.y,p.z+uWind.y);
        float cm=texture(tN,vec3(q.x,q.z,0.)*.0000385+vec3(.13,.71,.37)).a,big=texture(tN,vec3(q.z,q.x,0.)*.000112+vec3(.5,.2,.61)).r; // hava haritası: bulut kümeleri ve aralarındaki açıklıklar
        float lo=mix(.6,.1,uCov),cov=smoothstep(lo,lo+.15,cm*.62+big*.5);if(cov<.02)return 0.;
        float top=mix(.38,1.,cov),prof=rm(hf,0.,.08)*rm(hf,top,top*.3); // alt düz, üst kabarık; küme kenarındaki bulut alçak kalır
        float b=rm(texture(tN,q*.0003).r,.1,.6)*prof,d=rm(b,1.-cov,1.);if(d<=0.)return 0.;
        if(!lo_){vec4 n=texture(tN,q*.0017);float det=mix(n.g*.62+n.b*.38,1.-(n.g*.62+n.b*.38),rm(hf,.08,.35));d=rm(d,det*.52*(1.-d*.75),1.);d=rm(d,texture(tN,q*.0056+.37).b*.2*(1.-d),1.);}
        return d*mix(1.,.62,rm(hf,.55,1.));}
      float hg(float c,float g){return (1.-g*g)/pow(1.+g*g-2.*g*c,1.5)*.0795775;}
      void main(){float y=vUv.y*vUv.y,an=(vUv.x-.5)*6.2831853,cy=sqrt(max(1.-y*y,0.));vec3 d=vec3(cos(an)*cy,y,sin(an)*cy);
        float t0=shell(d.y,H0),t1=min(shell(d.y,H1),t0+5200.),ds=(t1-t0)/float(STEPS);
        float jit=fract(52.9829189*fract(dot(gl_FragCoord.xy+uSeed*17.,vec2(.06711056,.00583715))));
        float cs=dot(d,uSunD),ph=min(mix(hg(cs,.72),hg(cs,-.2),.4)*12.566,3.3)+.1*pow(max(cs,0.),40.); // öne saçılma: güneşin önündeki bulutun kenarı parlar
        vec3 L=vec3(0.);float T=1.,tm=0.,tw=0.;
        for(int i=0;i<STEPS;i++){float t=t0+(float(i)+jit)*ds;vec3 p=d*t;float dn=dens(p,false);if(dn>.003){
            float od=0.,ls=70.;vec3 lp=p;for(int j=0;j<LSTEPS;j++){lp+=uSunD*ls;od+=dens(lp,true)*ls;ls*=1.65;}
            float sg=dn*.0105*mix(1.,1.7,uDark),a=1.-exp(-sg*ds),beer=exp(-od*.0092)*mix(1.-.55*exp(-od*.03-dn*5.),1.,clamp(cs,0.,1.)),ms=exp(-od*.0023)*.26; // doğrudan ışık (kenarda "toz şekeri" etkisi) + bulutun içinde dağılan ışık
            float hf=(length(p+vec3(0.,RE,0.))-RE-H0)/(H1-H0);
            vec3 S=uSunC*(beer*ph+ms)+mix(uAmbB,uAmbT,rm(hf,0.,.85))*(.42+.34*hf)*mix(1.,.55,uDark); // güneşe karşı bulutun kenarı parlar, gövdesi koyu kalır
            L+=T*a*S;tm+=T*a*t;tw+=T*a;T*=1.-a;if(T<.012){T=0.;break;}}}
        // uzaktaki bulut pusa karışır; ufkun hemen üstü zaten pusludur
        float dist=tw>0.?tm/tw:t0,hz=1.-exp(-dist*.000105)*rm(d.y,-.004,.03);L=mix(L,uHaze*(1.-T),clamp(hz,0.,1.));
        vec4 o=vec4(L,T);if(uKeep>.0)o=mix(o,texture2D(tPrev,vUv),uKeep);gl_FragColor=o;}`}); // önceki panoramayla harman: adım gürültüsü zamanla silinir
  SKY.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),SKY.mat);SKY.quad.frustumCulled=false;SKY.scn.add(SKY.quad);SKY.U.tA.value=SKY.prev.texture;SKY.U.tB.value=SKY.cur.texture;ENVU.tSkyB=SKY.U.tB}
// her karede panoramanın bir şeridini pişir; bütün panorama bitince yenisine geç. all: hepsini şimdi pişir (açılış, ani hava değişimi)
function skyBake(all){const R=renderer,rt0=R.getRenderTarget(),ac=R.autoClear,n=all||SKY.first?SKY.h:Math.ceil(SKY.h/(SKY.q>=2?40:56));R.autoClear=false;const sau=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;
  SKY.mat.uniforms.tPrev.value=SKY.cur.texture;SKY.mat.uniforms.uKeep.value=SKY.first||all?0:.5;const go=(rt,y0,rows)=>{rt.scissor.set(0,y0,SKY.w,rows);rt.viewport.set(0,0,SKY.w,SKY.h);R.setRenderTarget(rt);R.render(SKY.scn,SKY.cam)};
  if(all)SKY.row=0;
  if(SKY.first){SKY.first=false;const u=SKY.mat.uniforms;u.tPrev.value=null;go(SKY.cur,0,SKY.h);SKY.row=0;SKY.k=1} // açılışta tek panorama pişer; geçiş başlayana dek yalnızca o okunur
  else{const rows=Math.min(n,SKY.h-SKY.row);go(SKY.work,SKY.row,rows);SKY.row+=rows;
    if(SKY.row>=SKY.h){const p=SKY.prev;SKY.prev=SKY.cur;SKY.cur=SKY.work;SKY.work=p;SKY.row=0;SKY.k=all?1:0;SKY.mat.uniforms.uSeed.value=(SKY.seed=(SKY.seed+1)%64)}}
  SKY.k=Math.min(1,SKY.k+n/SKY.h);SKY.U.tA.value=SKY.prev.texture;SKY.U.tB.value=SKY.cur.texture;SKY.U.uSkyK.value=SKY.k*SKY.k*(3-2*SKY.k);
  R.setRenderTarget(rt0);R.autoClear=ac;R.shadowMap.autoUpdate=sau}
