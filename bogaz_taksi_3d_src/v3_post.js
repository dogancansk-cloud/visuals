/* ================= Işık ve film işlemesi (Aralık 2026) =================
   Sahne önce geniş parlaklık aralıklı (HDR) bir dokuya çizilir; güneş, sudaki parıltı ve gece ışıkları 1'in çok üstünde değer alabilir.
   Sonra tek bir son geçişte: parlak yerlerin çevreye taşan ışığı (bloom), güneşe bakınca mercek parlaması, film eğrisi (parlaklar yumuşakça doyar),
   renk dengesi, köşe kararması, ince gren ve hızda kenar bulanıklığı eklenir. Ekrandaki 2B arayüz ayrı tuvalde; bundan etkilenmez.
   POST.q: 2 bilgisayar · 1 telefon · 0 pil tasarrufu / zorlanan cihaz (bloom kısa, bulanıklık yok). HDR doku desteklenmezse 8 bit dokuyla aynı yol izlenir. */
const POST={hdr:false,rt:null,lv:[],w:0,h:0,ms:-1,q:-1,exp:1,bloom:.07,thr:1.05,blur:0,blurT:0,glare:0,sun:new THREE.Vector3(),sunC:new THREE.Color('#fff'),vig:.2,grain:.009,sat:1.05,con:1.03,warm:0,
  cam:new THREE.OrthographicCamera(-1,1,1,-1,0,1),scn:new THREE.Scene(),quad:null,M:{}};
{POST.hdr=!!(renderer.extensions.get('EXT_color_buffer_float')||renderer.extensions.get('EXT_color_buffer_half_float'));
  const V='varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0.,1.);}',mk=(u,f,o)=>new THREE.ShaderMaterial(Object.assign({uniforms:u,vertexShader:V,fragmentShader:f,depthTest:false,depthWrite:false,fog:false,toneMapped:false},o||{}));
  // ilk küçültme: yalnızca çok parlak yerler geçer (yumuşak eşik); tek tük aşırı parlak pikseller titremesin diye ağırlıklı ortalama
  POST.M.pre=mk({tD:{value:null},uTx:{value:new THREE.Vector2()},uThr:{value:1}},`uniform sampler2D tD;uniform vec2 uTx;uniform float uThr;varying vec2 vUv;
    vec4 s(vec2 o){vec3 c=min(texture2D(tD,vUv+o*uTx).rgb,vec3(48.));float b=max(c.r,max(c.g,c.b)),k=max(b-uThr,0.);k=k*k/(k+.6);c*=k/max(b,1e-4);return vec4(c,1.)/(1.+dot(c,vec3(.25,.6,.15)));}
    void main(){vec4 a=s(vec2(-1.,-1.))+s(vec2(1.,-1.))+s(vec2(-1.,1.))+s(vec2(1.,1.));gl_FragColor=vec4(a.rgb/max(a.a,1e-4),1.);}`);
  POST.M.down=mk({tD:{value:null},uTx:{value:new THREE.Vector2()}},`uniform sampler2D tD;uniform vec2 uTx;varying vec2 vUv;
    void main(){vec3 c=texture2D(tD,vUv).rgb*.5+(texture2D(tD,vUv+vec2(-1.,-1.)*uTx).rgb+texture2D(tD,vUv+vec2(1.,-1.)*uTx).rgb+texture2D(tD,vUv+vec2(-1.,1.)*uTx).rgb+texture2D(tD,vUv+vec2(1.,1.)*uTx).rgb)*.125;gl_FragColor=vec4(c,1.);}`);
  POST.M.up=mk({tD:{value:null},uTx:{value:new THREE.Vector2()},uK:{value:1}},`uniform sampler2D tD;uniform vec2 uTx;uniform float uK;varying vec2 vUv;
    void main(){vec3 c=(texture2D(tD,vUv+vec2(-1.,0.)*uTx).rgb+texture2D(tD,vUv+vec2(1.,0.)*uTx).rgb+texture2D(tD,vUv+vec2(0.,-1.)*uTx).rgb+texture2D(tD,vUv+vec2(0.,1.)*uTx).rgb)*.166
      +(texture2D(tD,vUv+vec2(-.7,-.7)*uTx).rgb+texture2D(tD,vUv+vec2(.7,-.7)*uTx).rgb+texture2D(tD,vUv+vec2(-.7,.7)*uTx).rgb+texture2D(tD,vUv+vec2(.7,.7)*uTx).rgb)*.084;gl_FragColor=vec4(c*uK,1.);}`,{blending:THREE.AdditiveBlending});
  POST.M.fin=mk({tS:{value:null},tB:{value:null},uExp:{value:1},uBloom:{value:.07},uT:{value:0},uVig:{value:.2},uGrain:{value:.018},uBlur:{value:0},uSat:{value:1},uCon:{value:1},uWarm:{value:0},uAsp:{value:1},uSunP:{value:new THREE.Vector3()},uSunC:{value:POST.sunC},uGl:{value:0},uRes:{value:new THREE.Vector2(1,1)}},
   `uniform sampler2D tS,tB;uniform float uExp,uBloom,uT,uVig,uGrain,uBlur,uSat,uCon,uWarm,uAsp,uGl;uniform vec3 uSunP,uSunC;uniform vec2 uRes;varying vec2 vUv;
    float h12(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
    // film eğrisi (Uchimura): orta tonlar olduğu gibi kalır, parlaklar yumuşakça doyar, koyular biraz sıkışır
    vec3 film(vec3 x){const float P=1.,a=1.,m=.22,l=.4,c=1.25;float l0=((P-m)*l)/a,S0=m+l0,S1=m+a*l0,C2=(a*P)/(P-S1);
      vec3 w0=1.-smoothstep(0.,m,x),w2=step(S0,x),w1=1.-w0-w2,T=m*pow(max(x,0.)/m,vec3(c)),L=m+a*(x-m),S=P-(P-S1)*exp(-C2*(x-S0)/P);return T*w0+L*w1+S*w2;}
    void main(){vec2 uv=vUv;vec3 c=texture2D(tS,uv).rgb;
      if(uBlur>.0005){vec2 d=(uv-vec2(.5,.46));float e=dot(d,d);d*=uBlur*smoothstep(.05,.34,e);float n=h12(gl_FragCoord.xy)-.5;
        c=(c+texture2D(tS,uv-d*(.3+n*.11)).rgb+texture2D(tS,uv-d*(.62+n*.11)).rgb+texture2D(tS,uv-d*(.95+n*.11)).rgb)*.25;}
      c+=texture2D(tB,uv).rgb*uBloom;
      // güneşe bakınca: yumuşak hale + ince ışınlar + karşı köşede soluk yansımalar. Güneş bir şeyin arkasındaysa söner (uGl ekranın o noktasının parlaklığından)
      if(uGl>.002){vec2 q=(uv-uSunP.xy)*vec2(uAsp,1.);float r=length(q),an=atan(q.y,q.x);
        float ray=pow(abs(cos(an*3.+.35)),60.)*.55+pow(abs(cos(an*2.+1.1)),140.)*.4+pow(abs(cos(an*7.+.2)),30.)*.1;
        float g=exp(-r*7.)*.32+exp(-r*26.)*.5+ray*exp(-r*4.2)*.42;
        vec2 gq=(uv-.5)*vec2(uAsp,1.),sq=(uSunP.xy-.5)*vec2(uAsp,1.);float l3=length(gq+sq*1.25),gh=(1.-smoothstep(.05,.07,length(gq+sq*.55)))*.045+(1.-smoothstep(.02,.035,length(gq+sq*.28)))*.05+(1.-smoothstep(.12,.16,l3))*smoothstep(.08,.14,l3)*.035;
        float vis=smoothstep(1.2,7.,dot(texture2D(tS,clamp(uSunP.xy,.002,.998)).rgb,vec3(.333)));
        c+=uSunC*(g+gh*vec3(.7,1.,.85))*uGl*vis;}
      c*=uExp;c=film(c);
      float lu=dot(c,vec3(.2126,.7152,.0722));c=mix(vec3(lu),c,uSat);c=(c-.5)*uCon+.5;
      c*=mix(vec3(1.),vec3(1.045,1.,.94),uWarm*smoothstep(.25,.9,lu));c*=mix(vec3(1.),vec3(.95,1.,1.06),.5*(1.-smoothstep(0.,.3,lu))); // parlaklar sıcak, gölgeler soğuk
      vec2 v=(uv-.5)*vec2(1.,.85);c*=1.-uVig*smoothstep(.12,.72,dot(v,v)*1.9);
      c+=(h12(gl_FragCoord.xy+fract(uT)*91.7)-.5)*uGrain*(1.-.6*lu);
      gl_FragColor=vec4(max(c,0.),1.);
      #include <colorspace_fragment>
    }`);
  POST.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),POST.M.fin);POST.quad.frustumCulled=false;POST.scn.add(POST.quad)}
function postSize(){const v=renderer.getDrawingBufferSize(new THREE.Vector2()),w=v.x,h=v.y,q=ECO?0:TOUCH?1:2,ms=q>=1&&PERF.lvl<3?4:0;if(POST.rt&&POST.w===w&&POST.h===h&&POST.ms===ms&&POST.q===q)return;
  if(POST.rt)POST.rt.dispose();for(const t of POST.lv)t.dispose();POST.lv=[];POST.w=w;POST.h=h;POST.ms=ms;POST.q=q;const gl=renderer.getContext(),rt0=renderer.getRenderTarget();
  // cihaz bu dokuyu çizemiyorsa (bazı telefonlarda çok örnekli HDR doku yok) sırayla daha yalın olanı dene
  for(const[hd,m]of[[POST.hdr,ms],[POST.hdr,0],[false,ms],[false,0]]){const o={type:hd?THREE.HalfFloatType:THREE.UnsignedByteType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:true,samples:m};
    POST.rt=new THREE.WebGLRenderTarget(w,h,o);renderer.setRenderTarget(POST.rt);if(gl.checkFramebufferStatus(gl.FRAMEBUFFER)===gl.FRAMEBUFFER_COMPLETE){POST.hdr=hd;break}POST.rt.dispose()}
  renderer.setRenderTarget(rt0);const o={type:POST.hdr?THREE.HalfFloatType:THREE.UnsignedByteType,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};
  const n=q>=2?6:q===1?5:4;for(let i=0;i<n;i++)POST.lv.push(new THREE.WebGLRenderTarget(Math.max(2,w>>(i+1)),Math.max(2,h>>(i+1)),o))}
const _pv=new THREE.Vector3(),_pf=new THREE.Vector3();
function postPass(mat,src,dst,tx,ty){mat.uniforms.tD.value=src;mat.uniforms.uTx.value.set(tx,ty);POST.quad.material=mat;renderer.setRenderTarget(dst);renderer.render(POST.scn,POST.cam)}
function postRender(dt){postSize();const R=renderer,L=POST.lv,F=POST.M.fin.uniforms,ac=R.autoClear;
  R.setRenderTarget(POST.rt);R.render(scene,camera);
  R.autoClear=false;const sau=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;
  POST.M.pre.uniforms.uThr.value=POST.thr/Math.max(.2,POST.exp);postPass(POST.M.pre,POST.rt.texture,L[0],1/POST.w,1/POST.h);
  for(let i=1;i<L.length;i++)postPass(POST.M.down,L[i-1].texture,L[i],1/L[i-1].width,1/L[i-1].height);
  for(let i=L.length-1;i>0;i--){POST.M.up.uniforms.uK.value=i===L.length-1?1.25:1;postPass(POST.M.up,L[i].texture,L[i-1],1/L[i].width,1/L[i].height)}
  // güneşin ekrandaki yeri
  camera.getWorldDirection(_pf);const fw=_pf.dot(SUN);_pv.copy(SUN).multiplyScalar(2000).add(camera.position).project(camera);
  const sx=_pv.x*.5+.5,sy=_pv.y*.5+.5,on=fw>.05?clamp(1-Math.max(Math.abs(_pv.x),Math.abs(_pv.y))*.82+.25,0,1):0;F.uSunP.value.set(sx,sy,0);F.uGl.value=on*POST.glare;
  F.tS.value=POST.rt.texture;F.tB.value=L[0].texture;F.uExp.value=POST.exp;F.uBloom.value=POST.bloom;F.uT.value=time;F.uVig.value=POST.vig;F.uGrain.value=POST.grain;F.uSat.value=POST.sat;F.uCon.value=POST.con;F.uWarm.value=POST.warm;F.uAsp.value=POST.w/POST.h;
  POST.blur+=(POST.blurT-POST.blur)*Math.min(1,dt*4);F.uBlur.value=POST.q>=1&&PERF.lvl<2?POST.blur:0;
  POST.quad.material=POST.M.fin;R.setRenderTarget(null);R.render(POST.scn,POST.cam);R.autoClear=ac;R.shadowMap.autoUpdate=sau}
