import * as T from 'three';
import {P,WL,LIN,WIN,colX,rowZ,VERT,ORTAK,SON,ISIKLAR} from './isik.js';
import * as Y from './yapi.js';
const $=i=>document.getElementById(i), V=__SURUM__, qs=new URLSearchParams(location.search);
const TEL=matchMedia('(pointer:coarse)').matches||innerWidth<760;
let EN=(localStorageOku('yb-dil')||(navigator.language||'tr').slice(0,2))==='en';
function localStorageOku(k){try{return localStorage.getItem(k);}catch(e){return null;}}
function yazK(k,v){try{localStorage.setItem(k,v);}catch(e){}}

/* ---- çizici ---- */
let R; try{R=new T.WebGLRenderer({canvas:$('gl'),antialias:!TEL,powerPreference:'high-performance'});}catch(e){$('yuk').textContent='WebGL gerekli / WebGL required';throw e;}
R.toneMapping=T.ACESFilmicToneMapping; R.toneMappingExposure=1.0; let PR=Math.min(devicePixelRatio||1,TEL?1.5:1.75); R.setPixelRatio(PR); R.setClearColor(0x020101,1); R.info.autoReset=false;
const S=new T.Scene(), K=new T.PerspectiveCamera(62,1,.08,190); K.rotation.order='YXZ';
const U={uVA:{value:new T.Vector3()},uVB:{value:new T.Vector3()},uCA:{value:new T.Vector3()},uCB:{value:new T.Vector3()},uFL:{value:new T.Vector3()},uCI:{value:1},uAmb:{value:.03},uT:{value:0},uAyna:{value:0}};

/* ---- dokular ---- */
let kalan=0; const YK=new T.LoadingManager(); const TL=new T.TextureLoader(YK), aniso=Math.min(TEL?4:8,R.capabilities.getMaxAnisotropy());
const doku=(n,renk=true)=>{const t=TL.load(`tex/${n}.jpg?v=${V}`); t.wrapS=t.wrapT=T.RepeatWrapping; t.anisotropy=aniso; if(renk)t.colorSpace=T.SRGBColorSpace; return t;};
const D={}; for(const n of ['tonoz','kemer','zemin','puruzlu','mermer','duvar','tas']){D[n]=doku(n);D[n+'_n']=doku(n+'_n',false);} D.siva=doku('siva');
const mal=(frag,u={},o={})=>new T.ShaderMaterial({vertexShader:VERT,fragmentShader:ORTAK+frag,uniforms:{...U,...u},...o});
const kes=`if(uAyna>.5&&vW.y<WL) discard;`; // yansıma görüntüsünde su altı çizilmez

const mSutun=(a,b,k,ol=1)=>mal(/*glsl*/`const float uOl=${ol.toFixed(1)}; uniform sampler2D tA,tN; uniform float uK; void main(){ ${kes} vec2 u=vec2(vU.x*uOl+vS.x,vU.y*uOl+vS.y); vec3 a=texture2D(tA,u).rgb*(.82+.36*vS.z); vec3 n=nmap(tN,u,normalize(vN),uK);
 float y=vW.y+.10*(vn(vW.xz*3.+vW.y)-.5); float hz=2.9+vS.w*1.1; a*=1.-.45*smoothstep(.10,.0,abs(y-hz))*(.4+.6*vn(vW.xz*9.)); a=mix(a,a*vec3(.92,.80,.62),smoothstep(hz,hz-1.3,y)*.35);
 a=mix(a,a*vec3(.72,.82,.46),smoothstep(3.2,1.2,y)*step(.62,vS.w)*.55*vn(vec2(vU.x*4.,y*1.7))); a*=1.-.5*smoothstep(1.75,1.25,y)*(.5+.5*vn(vec2(vU.x*8.,y*4.)));
 if(vS.y>.45){ float d=abs(vW.y-(4.1+vS.x*1.3)); a*=mix(.35,1.,smoothstep(.012,.03,d)); }
 vec3 c=a*aydinlat(vW,n,.0); gl_FragColor=vec4(sis(c),1.); ${SON} }`,{tA:{value:D[a]},tN:{value:D[a+'_n']},uK:{value:k}});
const mTas=(vk,ton=1)=>mal(/*glsl*/`uniform sampler2D tA,tN; uniform float uV,uTon; void main(){ ${kes} vec3 N=normalize(vN); vec2 u=(abs(N.y)>.6?vW.xz:(abs(N.x)>abs(N.z)?vW.zy:vW.xy))*.42+vS.xy; vec3 a=mix(vec3(.27,.225,.18),texture2D(tA,u).rgb,.42)*uTon*(.85+.3*vS.z); vec3 n=nmap(tN,u,N,.34);
 a*=1.-.42*smoothstep(1.5,.6,vW.y)*(.6+.4*vn(vW.xz*5.+vW.y*3.)); vec3 c=a*aydinlat(vW,n,uV);
 float cz=smoothstep(.075,.0,abs(vW.y-WL-.03))*(1.-abs(N.y))*smoothstep(.15,.8,zeminIsik(vW.xz)+.25); c+=uFL*cz*.6*smoothstep(.2,.9,zeminIsik(vW.xz*1.3+9.)); if(vW.y<WL) c=mix(c,a*uFL*.5,.75);
 gl_FragColor=vec4(sis(c),1.); ${SON} }`,{tA:{value:D.tas},tN:{value:D.tas_n},uV:{value:vk},uTon:{value:ton}});
const mKemer=mal(/*glsl*/`uniform sampler2D tA,tN; void main(){ ${kes} vec2 u=vU*vec2(1.,1.)+vS.xy; vec3 N=normalize(gl_FrontFacing?vN:-vN); vec3 a=mix(vec3(.22,.15,.11),texture2D(tA,u).rgb,.62); vec3 n=nmap(tN,u,N,.7); float on=1.-abs(N.y); a*=mix(1.,.62+.38*step(.12,fract(vU.x*9.)),smoothstep(.75,.95,on));
 gl_FragColor=vec4(sis(a*aydinlat(vW,n,.50)),1.); ${SON} }`,{tA:{value:D.kemer},tN:{value:D.kemer_n}},{side:T.DoubleSide});
const mTonoz=mal(/*glsl*/`uniform sampler2D tA,tN; void main(){ vec2 u=vU; if(vS.x>.5)u=1.-u; if(vS.y>.5)u=u.yx; vec3 N=normalize(vN); if(N.y>0.)N=-N; vec3 a=mix(vec3(.23,.155,.115),texture2D(tA,u).rgb,.66)*(.85+.3*vS.z); vec3 n=nmap(tN,u,N,.7); float k=max(abs(vU.x-.5),abs(vU.y-.5))*2.;
 gl_FragColor=vec4(sis(a*aydinlat(vW,n,1.)*(1.-.45*smoothstep(.86,1.,k))),1.); ${SON} }`,{tA:{value:D.tonoz},tN:{value:D.tonoz_n}},{side:T.DoubleSide});
const mPaye=mal(/*glsl*/`uniform sampler2D tA,tN; void main(){ vec3 N=normalize(vN); vec2 u=(abs(N.x)>abs(N.z)?vW.zy:vW.xy)*vec2(.5,.62)+vS.xy; vec3 a=mix(vec3(.21,.14,.10),texture2D(tA,u).rgb,.7)*1.15; gl_FragColor=vec4(sis(a*aydinlat(vW,nmap(tN,u,N,.7),.5)),1.); ${SON} }`,{tA:{value:D.duvar},tN:{value:D.duvar_n}});
const mDuvar=mal(/*glsl*/`uniform sampler2D tA,tN,tB; void main(){ ${kes} vec3 N=normalize(vN); vec2 q=abs(N.x)>abs(N.z)?vW.zy:vW.xy; vec2 u=q*vec2(.34,.36); vec3 a=texture2D(tA,u).rgb; vec3 s=texture2D(tB,q*.21).rgb; float m=vn(q*vec2(.09,.05)+4.); float sv=smoothstep(.40,.56,m+.12*vn(q*1.3))*step(vW.y,7.4); a=mix(a,s,sv);
 a*=1.-.35*smoothstep(.45,.75,vn(vec2(q.x*1.3,q.y*.12)))*sv; a*=.55+.45*smoothstep(.5,2.2,vW.y); vec3 n=normalize(mix(nmap(tN,u,N,1.),N,sv)); gl_FragColor=vec4(sis(a*aydinlat(vW,n,.35)*1.25),1.); ${SON} }`,{tA:{value:D.duvar},tN:{value:D.duvar_n},tB:{value:D.siva}},{side:T.DoubleSide});
const mZemin=mal(/*glsl*/`uniform sampler2D tA,tN; void main(){ vec2 u=vW.xz*.235; float d=vn(floor(vW.xz*.235)*3.1); vec3 a=texture2D(tA,u).rgb; vec3 n=nmap(tN,u,vec3(0.,1.,0.),1.4); float z=zeminIsik(vW.xz);
 vec3 l=normalize(vec3(.75,.35,.4)); float g=max(dot(n,l),0.); float dk=dot(a,vec3(.33)); a=mix(a,vec3(dk),.35); float z2=.10+z; vec3 c=a*uFL*z2*(1.5+4.6*g*g*g); c+=a*(uAmb*1.6+bayS(vW.xz)*.075); c+=uFL*z2*smoothstep(.17,.42,dk)*dk*1.5;
 gl_FragColor=vec4(sis(c),1.); ${SON} }`,{tA:{value:D.zemin},tN:{value:D.zemin_n}});
const mDemir=mal(/*glsl*/`void main(){ vec3 N=normalize(vN); vec3 L=aydinlat(vW,N,.3); vec3 v=normalize(cameraPosition-vW); float sp=pow(1.-abs(dot(N,v)),2.); gl_FragColor=vec4(sis(vec3(.34,.33,.32)*L*(1.+sp*1.2)+bayS(vW.xz)*.035),1.); ${SON} }`);
const mYol=mal(/*glsl*/`void main(){ vec3 N=normalize(vN); vec3 a=vec3(.075,.082,.09); if(N.y>.5){ vec2 q=vW.xz; vec2 iz=smoothstep(vec2(.0),vec2(.5),abs(fract(q*vec2(22.,9.))-.5)); float uz=smoothstep(11.,2.5,length(cameraPosition-vW)); a*=mix(.8,.35+.95*min(iz.x,iz.y+.35),uz); vec2 pl=abs(fract(q/1.22)-.5); a*=1.-.55*smoothstep(.485,.496,max(pl.x,pl.y)); a*=.75+.5*vn(q*.6); }
 vec3 c=a*(aydinlat(vW,N,0.)+uAmb*3.+mix(bayS(vW.xz),vec3(.6),.55)*.16*max(N.y,0.)+uCA*.10*max(N.y,0.)); gl_FragColor=vec4(sis(c),1.); ${SON} }`);
const mLamba=mal(/*glsl*/`void main(){ ${kes} float t=step(.5,normalize(vN).y); vec3 c=mix(uCA,uCB,vS.x); c=mix(vec3(.012),c*2.6+vec3(.9),t); gl_FragColor=vec4(c,1.); ${SON} }`);
const mTirabzan=mal(`void main(){ gl_FragColor=vec4(sis(vec3(.05)*(aydinlat(vW,normalize(vN),0.)+uAmb*2.)+uFL*.01),1.); ${SON} }`);
const mMedusa=(t)=>mal(/*glsl*/`uniform sampler2D tA; void main(){ vec3 a=texture2D(tA,vU).rgb; a=pow(a,vec3(.62))*.62; vec3 n=normalize(gl_FrontFacing?vN:-vN); vec3 D=vec3(62.4,2.5,vW.z*.6-3.9)-vW; float d=length(D); vec3 c=a*(aydinlat(vW,n,0.)+max(dot(n,D/d),0.)*vec3(1.5,1.25,.95)*3.2/(1.+d*d*.55)+uAmb*2.); gl_FragColor=vec4(sis(c),1.); ${SON} }`,{tA:{value:t}},{side:T.DoubleSide});
const mTasM=mal(/*glsl*/`uniform sampler2D tA,tN; void main(){ vec3 N=normalize(vN); vec2 u=(abs(N.y)>.6?vW.xz:(abs(N.x)>abs(N.z)?vW.zy:vW.xy))*.42+.3; vec3 a=mix(vec3(.17,.14,.105),texture2D(tA,u*1.7).rgb*.7,.5)*(.75+.5*vn(vW.xz*6.+vW.y*5.)); vec3 n=nmap(tN,u*1.7,N,.6); vec3 D=vec3(62.4,2.5,vW.z*.6-3.9)-vW; float d=length(D); gl_FragColor=vec4(sis(a*(aydinlat(vW,n,0.)+max(dot(n,D/d),0.)*vec3(1.5,1.25,.95)*3.2/(1.+d*d*.55)+uAmb*2.)),1.); ${SON} }`,{tA:{value:D.tas},tN:{value:D.tas_n}});
const mKuru=mal(/*glsl*/`uniform sampler2D tA,tN; void main(){ vec2 u=vW.xz*.235; vec3 a=texture2D(tA,u).rgb*vec3(1.25,.92,.74); vec3 n=nmap(tN,u,normalize(vN),1.); vec3 D=vec3(62.4,2.5,-9.7)-vW; float d=length(D); float pr=step(.985,h1(floor(vW.xz*26.)))*step(length(fract(vW.xz*26.)-.5),.42); a=mix(a,vec3(.75,.68,.5),pr*.8); gl_FragColor=vec4(sis(a*(aydinlat(vW,n,0.)+max(dot(n,D/d),0.)*vec3(1.4,1.1,.8)*2.6/(1.+d*d*.4)+uFL*.12)),1.); ${SON} }`,{tA:{value:D.zemin},tN:{value:D.zemin_n}});

/* ---- örnekli yapı ---- */
const M4=new T.Matrix4(),Q=new T.Quaternion(),YE=new T.Vector3(0,1,0),PV=new T.Vector3(),SV=new T.Vector3();
function dizi(g,m,L){ if(!L.length)return; const im=new T.InstancedMesh(g,m,L.length),a=new Float32Array(L.length*4); L.forEach((o,i)=>{Q.setFromAxisAngle(YE,o.don||0);M4.compose(PV.set(o.x,o.y||0,o.z),Q,SV.set(o.sx||1,o.sy||1,o.sz||1));im.setMatrixAt(i,M4);a.set(o.s4||[Y.rnd(o.x,o.z),Y.rnd(o.z,o.x+3),Y.rnd(o.x+9,o.z),Y.rnd(o.x,o.z+7)],i*4);}); g.setAttribute('aS',new T.InstancedBufferAttribute(a,4)); im.frustumCulled=false; im.matrixAutoUpdate=false; S.add(im); return im;}
const DZ=Y.dizilim(), nor=DZ.filter(o=>!o.ozel);
const mP=mSutun('puruzlu','puruzlu',1.25,2), mM=mSutun('mermer','mermer',.9), kaideM=mTas(0,.86), basM=mTas(.42,1.05);
Y.KAIDE.forEach((k,i)=>{const L=nor.filter(o=>o.kaide===i); dizi(k.g(),kaideM,L.map(o=>({x:o.x,z:o.z,don:o.don})));
  for(const pz of [true,false]) dizi(Y.govde(k.ust),pz?mP:mM,L.filter(o=>o.puruz===pz).map(o=>({x:o.x,z:o.z,don:o.don})));});
dizi(Y.yastik(),basM,DZ.filter(o=>!o.korint).map(o=>({x:o.x,z:o.z,don:o.don}))); dizi(Y.korint(),basM,DZ.filter(o=>o.korint).map(o=>({x:o.x,z:o.z,don:o.don})));
{ const [c,r]=Y.GOZYASI; const g=Y.gozyasi(1.05); const m=new T.Mesh(g,mal(/*glsl*/`uniform sampler2D tA,tN; void main(){ ${kes} vec3 a=texture2D(tA,vU).rgb*vec3(1.05,1.,.86); vec3 n=nmap(tN,vU,normalize(vN),.7); vec3 D=vec3(${(colX(c)-1.5).toFixed(2)},7.1,${(rowZ(r)-1.1).toFixed(2)})-vW,D2=vec3(${(colX(c)+1.5).toFixed(2)},6.6,${(rowZ(r)+1.2).toFixed(2)})-vW; float d=length(D),d2=length(D2); float isl=.72+.28*vn(vU*vec2(9.,5.)); a=mix(a,a*vec3(.72,.86,.56),smoothstep(.55,.8,vn(vU*vec2(3.,1.4)))*.6);
   vec3 c=a*isl*(aydinlat(vW,n,0.)*.7+vec3(1.25,1.08,.72)*(max(dot(n,D/d),0.)*7./(1.+d*.9)+max(dot(n,D2/d2),0.)*4.5/(1.+d2*.9))); gl_FragColor=vec4(sis(c),1.); ${SON} }`,{tA:{value:D.puruzlu},tN:{value:D.puruzlu_n}})); m.position.set(colX(c),0,rowZ(r)); S.add(m);
  dizi(Y.birlestir([Y.kutu(1.4,.62,1.4,0,0,0),Y.kutu(1.15,.45,1.15,0,.62,0)]),kaideM,[{x:colX(c),z:rowZ(r)}]); }
{ const {K:KM,V:TV}=Y.gozler(); dizi(Y.kemer(TEL?14:20),mKemer,KM.map(o=>({x:o.x,z:o.z,sx:o.s,sz:Y.YARIM,don:o.don?Math.PI/2:0}))); dizi(Y.tonoz(TEL?14:20),mTonoz,TV.map(o=>({x:o.x,z:o.z,sx:o.sx,sz:o.sz})));
  dizi(Y.kutu(Y.YARIM*2,.62,Y.YARIM*2,0,Y.KEMER_Y-.01,0),mPaye,DZ.map(o=>({x:o.x,z:o.z}))); }
{ // gergi çubukları ve diskleri
  const cub=new T.CylinderGeometry(.021,.021,1,6); cub.rotateZ(Math.PI/2); const L=[],DL=[]; const ek=(a,b,sbt,don)=>{L.push({x:don?sbt:(a+b)/2,z:don?(a+b)/2:sbt,y:Y.GERGI_Y,sx:b-a,don:don?Math.PI/2:0});};
  for(let r=0;r<12;r++)for(let i=0;i<29;i++)ek(Y.XE[i]+(i?.62:0),Y.XE[i+1]-(i<28?.62:0),rowZ(r),0); for(let c=1;c<=28;c++)for(let j=0;j<13;j++)ek(Y.ZE[j]+(j?.62:0),Y.ZE[j+1]-(j<12?.62:0),colX(c),1);
  dizi(cub,mDemir,L); const h=[]; const t=new T.TorusGeometry(.17,.013,3,14); h.push(t); for(let i=0;i<4;i++){const k=new T.BoxGeometry(.34,.018,.02);k.rotateZ(i*Math.PI/4);h.push(k);} const go=new T.CylinderGeometry(.035,.035,.12,5);go.rotateX(Math.PI/2);h.push(go);
  for(const o of DZ)for(let k=0;k<4;k++){const a=k*Math.PI/2;DL.push({x:o.x+Math.sin(a)*.625,z:o.z+Math.cos(a)*.625,y:Y.GERGI_Y,don:a});} dizi(Y.birlestir(h),mDemir,DL); }
/* duvarlar, zemin, kapalı bölüm */
const duz=(w,h,x,y,z,ry,m)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.y=ry;S.add(o);return o;};
duz(2*LIN,10,0,5,-WIN,0,mDuvar);duz(2*LIN,10,0,5,WIN,Math.PI,mDuvar);duz(2*WIN,10,-LIN,5,0,Math.PI/2,mDuvar);duz(2*WIN,10,LIN,5,0,-Math.PI/2,mDuvar);
{ const PZ=[[18.45,-1.15],[18.45,3.4],[20.6,4.0],[21.5,4.62],[23.4,4.62],[25.5,4.4],[26.6,3.4],[26.6,1.8],[27.42,1.5],[27.42,-1.15]].map(([c,r])=>[colX(c),Math.max(-WIN,rowZ(r))]);
  for(let i=0;i<PZ.length-1;i++){const [a,b]=PZ[i],[c,d]=PZ[i+1],L=Math.hypot(c-a,d-b); const g=new T.BoxGeometry(L+.6,9.4,.6); const o=new T.Mesh(g,mDuvar);o.position.set((a+c)/2,4.7,(b+d)/2);o.rotation.y=-Math.atan2(d-b,c-a);S.add(o);} }
{ const g=new T.PlaneGeometry(2*LIN,2*WIN);g.rotateX(-Math.PI/2);const o=new T.Mesh(g,mZemin);S.add(o); const {x0,x1,z0,z1}=Y.KURU,k=new T.Mesh(Y.birlestir([Y.kutu(x1-x0,.02,z1-z0,(x0+x1)/2,.03,(z0+z1)/2),]),mKuru);S.add(k); S.add(new T.Mesh(Y.birlestir([Y.kutu(.16,.72,z1-z0,x0,0,(z0+z1)/2),Y.kutu(x1-x0,.72,.16,(x0+x1)/2,0,z0),Y.kutu(x1-x0,.72,.16,(x0+x1)/2,0,z1)]),mTasM)); }
/* yürüyüş yolu + korkuluk + merdiven */
{ const {kenar,hucre}=Y.kenarlar(); S.add(new T.Mesh(Y.birlestir(hucre.map(h=>Y.kutu(h[2]-h[0],.14,h[3]-h[1],(h[0]+h[2])/2,Y.YOL_Y-.14,(h[1]+h[3])/2))),mYol)); const L=[]; const kor=(x0,z0,x1,z1)=>{const w=Math.abs(x1-x0),d=Math.abs(z1-z0),l=w+d,cx=(x0+x1)/2,cz=(z0+z1)/2,yk=.045; for(const y of [.98,.10])L.push(Y.kutu(w||yk,.04,d||yk,cx,Y.YOL_Y+y,cz)); const n=Math.max(1,Math.round(l/1.22)); for(let i=0;i<=n;i++)L.push(Y.kutu(.035,1.0,.035,x0+(x1-x0)*i/n,Y.YOL_Y,z0+(z1-z0)*i/n));};
  kenar.forEach(k=>kor(...k)); for(const o of DZ) if(Y.YOL.some(r=>o.x>r[0]-.2&&o.x<r[2]+.2&&o.z>r[1]-.2&&o.z<r[3]+.2)){const q=.98;kor(o.x-q,o.z-q,o.x+q,o.z-q);kor(o.x-q,o.z+q,o.x+q,o.z+q);kor(o.x-q,o.z-q,o.x-q,o.z+q);kor(o.x+q,o.z-q,o.x+q,o.z+q);} S.add(new T.Mesh(Y.birlestir(L),mTirabzan));
  const B=[]; for(let i=0;i<46;i++)B.push(Y.kutu(2.1,.19*(i+1),.31,-LIN+1.05,Y.YOL_Y,-WIN+17.6-i*.3)); S.add(new T.Mesh(Y.birlestir(B),mTas(0,.8))); }
{ const L=[],g=Y.birlestir([new T.CylinderGeometry(.085,.07,.13,12).translate(0,.72,0),new T.BoxGeometry(.03,.6,.03).translate(0,.36,.09)]); for(const o of DZ){ const c=o.c-1,r=o.r,h1=isiCpu(c+3.7,r+3.7); if(h1<.16||o.ozel==='medusa')continue; const a=6.2832*isiCpu(c+11.9,r+11.9); L.push({x:o.x+Math.cos(a)*1.05,z:o.z+Math.sin(a)*1.05,don:-a,s4:[isiCpu(c+5.1,r+5.1),0,0,0]});} dizi(g,mLamba,L); }
function isiCpu(x,y){const f=v=>v-Math.floor(v);let a=f(Math.fround(x*.1031)),b=f(Math.fround(y*.1031)),c=a;const d=a*(b+33.33)+b*(c+33.33)+c*(a+33.33);a+=d;b+=d;c+=d;return f((a+b)*c);}

/* ---- su: yansıma ayrı çizilir ---- */
const YR=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,samples:0}), YK2=new T.PerspectiveCamera();
const mSu=mal(/*glsl*/`uniform sampler2D tY; uniform vec2 uB; float dal(vec2 p){ return vn(p*1.1+uT*.12)*.6+vn(p*2.9-uT*.2)*.28+vn(p*7.1+uT*.32)*.10; }
 void main(){ vec3 v=cameraPosition-vW; float d=length(v); v/=d; float e=.07; vec2 p=vW.xz; float h=dal(p); vec2 g=vec2(dal(p+vec2(e,0.))-h,dal(p+vec2(0.,e))-h)/e; vec2 s=gl_FragCoord.xy/uB; s+=g*vec2(.0016,.0042)*clamp(7./d,.25,1.); vec3 y=texture2D(tY,clamp(s,.001,.999)).rgb; vec3 n=normalize(vec3(-g.x*.035,1.,-g.y*.035)); float f=.06+.86*pow(1.-clamp(dot(n,v),0.,1.),4.1);
 vec3 c=y*f+uFL*.006; gl_FragColor=vec4(sis(c),clamp(f+.06,0.,1.)); ${SON} }`,{tY:{value:YR.texture},uB:{value:new T.Vector2(1,1)}},{transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor});
const {x0,z0,z1}=Y.KURU; const suP=(a,b,c,d)=>{const g=new T.PlaneGeometry(c-a,d-b);g.rotateX(-Math.PI/2);g.translate((a+c)/2,WL,(b+d)/2);return g;};
const SU=new T.Mesh(Y.birlestir([suP(-LIN,-WIN,x0,WIN),suP(x0,-WIN,LIN,z0),suP(x0,z1,LIN,WIN)]),mSu); SU.renderOrder=5; S.add(SU);
function yansit(){ YK2.copy(K); YK2.position.y=2*WL-K.position.y; YK2.rotation.set(-K.rotation.x,K.rotation.y,0,'YXZ'); YK2.updateMatrixWorld(); // düz kopya: dikeyde ters çevrilir
  YK2.projectionMatrix.copy(K.projectionMatrix); YK2.projectionMatrix.elements[5]*=-1; YK2.projectionMatrixInverse.copy(YK2.projectionMatrix).invert(); }

/* ---- Medusa: kendi taraması ---- */
async function medusa(){ const al=async n=>(await fetch(`medusa/${n}?v=${V}`)).arrayBuffer(); const m=await (await fetch(`medusa/meta.json?v=${V}`)).json(); const [ps,uv,nr,ix,cp,ci]=await Promise.all(['pos.bin','uv.bin','nrm.bin','idx.bin','core_pos.bin','core_idx.bin'].map(al));
  const ac=(b,n)=>{const q=new Uint16Array(b),o=new Float32Array(n*3);for(let i=0;i<n;i++)for(let k=0;k<3;k++)o[i*3+k]=m.lo[k]+q[i*3+k]/65535*(m.hi[k]-m.lo[k]);return o;};
  const g=new T.BufferGeometry(); g.setAttribute('position',new T.BufferAttribute(ac(ps,m.nv),3)); g.setAttribute('uv',new T.BufferAttribute(new Uint16Array(uv),2,true)); g.setAttribute('normal',new T.BufferAttribute(new Int8Array(nr),3,true)); g.setIndex(new T.BufferAttribute(new Uint32Array(ix),1));
  const h=new T.BufferGeometry(); h.setAttribute('position',new T.BufferAttribute(ac(cp,m.cnv),3)); h.setIndex(new T.BufferAttribute(new Uint32Array(ci),1)); h.computeVertexNormals(); h.setAttribute('uv',new T.BufferAttribute(new Float32Array(m.cnv*2).fill(.5),2));
  const t=new T.TextureLoader().load(`medusa/tex.webp?v=${V}`); t.flipY=false; t.colorSpace=T.SRGBColorSpace; t.anisotropy=aniso; const mt=mMedusa(t);
  const [b1,b2]=Y.MEDUSA; const ters=new T.Group(); ters.add(new T.Mesh(g,mt)); const cm=new T.Mesh(h,mTasM); cm.scale.setScalar(.985); ters.add(cm); ters.position.set(colX(b1[0]),.04,rowZ(b1[1])); ters.rotation.y=-Math.PI/2; S.add(ters);
  const sh=Y.govde(2.08); for(const [c,r] of [b1,b2]) dizi(sh.clone(),mP,[{x:colX(c),z:rowZ(r)}]);
  window.__medusa={g,mt,h}; yanMedusa(g,mt,b2); }
function yanMedusa(g,mt,[c,r]){ // yan yatan baş: ayrı taraması yok; aynı taramanın yalnız baş bölümü yan çevrilir
  const p=g.attributes.position,ix=g.index.array,o=[]; for(let i=0;i<ix.length;i+=3) if(p.getY(ix[i])<.97&&p.getY(ix[i+1])<.97&&p.getY(ix[i+2])<.97)o.push(ix[i],ix[i+1],ix[i+2]);
  const k=g.clone(); k.setIndex(o); const G=new T.Group(),b=new T.Mesh(k,mt); b.rotation.z=Math.PI/2; b.position.set(.5,.88,0); G.add(b); G.position.set(colX(c),.04,rowZ(r)); G.rotation.y=-Math.PI/2; S.add(G);
  const kt=new T.Mesh(Y.birlestir([Y.kutu(.92,1.60,1.0,0,.02,-.17),Y.halka([[1.60,.52,14],[1.66,.50,14],[1.70,.44,14],[1.90,.43,14],[1.95,.50,14],[2.02,.50,14],[2.04,.47,5],[2.08,.46,2]])]),mTasM); kt.position.set(colX(c),0,rowZ(r)); kt.rotation.y=-Math.PI/2; S.add(kt); }

/* ---- ışık geçişi ---- */
let secili=-1, su_an=0; const vek=['VA','VB','CA','CB','FL'];
const kur=(a,b,t)=>{const A=ISIKLAR[a],B=ISIKLAR[b]; for(const k of vek){U['u'+k].value.set(...A[k].map((x,i)=>x+(B[k][i]-x)*t));} U.uCI.value=A.CI+(B.CI-A.CI)*t; U.uAmb.value=A.Amb+(B.Amb-A.Amb)*t;};
let gecA=0,gecB=0,gecT=1; const DUR=24, GEC=7; let bek=0;
function isikSec(i){ gecA=gecT<.5?gecA:gecB; gecB=i; gecT=0; bek=0; }
function isikAdim(dt){ if(gecT<1){gecT=Math.min(1,gecT+dt/(secili<0?GEC:1.6)); const s=gecT*gecT*(3-2*gecT); kur(gecA,gecB,s);} else if(secili<0){bek+=dt; if(bek>DUR) isikSec((gecB+1)%ISIKLAR.length);} }
kur(0,0,0); gecB=0;
function dugme(){ $('isik').innerHTML='<i></i>'+(secili<0?(EN?'Light: changing':'Işık: değişen'):ISIKLAR[secili].ad[EN?1:0]); $('dil').textContent=EN?'TR':'EN'; document.documentElement.lang=EN?'en':'tr'; document.title=EN?'Basilica Cistern 3D · Walk inside · Istanbul':'Yerebatan Sarnıcı 3D · İçeride gez · Basilica Cistern 3D'; $('ipucu').textContent=TEL?(EN?'Left: walk · Right: look':'Sol: yürü · Sağ: bak'):(EN?'WASD: walk · Drag: look':'WASD: yürü · Sürükle: bak'); }
$('isik').onclick=()=>{secili=secili>=ISIKLAR.length-1?-1:secili+1; if(secili>=0)isikSec(secili); else bek=0; dugme();};
$('dil').onclick=()=>{EN=!EN;yazK('yb-dil',EN?'en':'tr');dugme();}; dugme();

/* ---- yürüme ---- */
const BASLA={x:colX(2.5),z:rowZ(5.5),y:Math.PI*1.5,p:.03}; let yaw=BASLA.y,pit=BASLA.p,px=BASLA.x,pz=BASLA.z,hx=0,hz=0,adim=0; const tus={},joy={x:0,y:0,id:-1};
addEventListener('keydown',e=>{tus[e.code]=1;gizle();}); addEventListener('keyup',e=>{tus[e.code]=0;}); addEventListener('blur',()=>{for(const k in tus)tus[k]=0;joy.x=joy.y=0;});
const gl=$('gl'); let bak=null; gl.addEventListener('pointerdown',e=>{bak={id:e.pointerId,x:e.clientX,y:e.clientY};gl.setPointerCapture(e.pointerId);gizle();});
gl.addEventListener('pointermove',e=>{if(!bak||bak.id!==e.pointerId)return;const k=(TEL?.0052:.0034);yaw+=(e.clientX-bak.x)*k;pit=Math.max(-1.35,Math.min(1.4,pit+(e.clientY-bak.y)*k));bak.x=e.clientX;bak.y=e.clientY;}); for(const n of ['pointerup','pointercancel'])gl.addEventListener(n,e=>{if(bak&&bak.id===e.pointerId)bak=null;});
const J=$('joy'),Jp=$('joyp'); J.addEventListener('pointerdown',e=>{joy.id=e.pointerId;J.setPointerCapture(e.pointerId);jo(e);gizle();}); J.addEventListener('pointermove',e=>{if(e.pointerId===joy.id)jo(e);}); for(const n of ['pointerup','pointercancel'])J.addEventListener(n,()=>{joy.id=-1;joy.x=joy.y=0;Jp.style.transform='';});
function jo(e){const b=J.getBoundingClientRect();let x=(e.clientX-b.left-b.width/2)/(b.width*.38),y=(e.clientY-b.top-b.height/2)/(b.height*.38);const l=Math.hypot(x,y);if(l>1){x/=l;y/=l;}joy.x=x;joy.y=y;Jp.style.transform=`translate(${x*34}px,${y*34}px)`;}
let gizli=false; function gizle(){if(gizli)return;gizli=true;setTimeout(()=>$('ipucu').classList.add('yok'),2500);}
function yuru(dt){ let f=(tus.KeyW||tus.ArrowUp?1:0)-(tus.KeyS||tus.ArrowDown?1:0)-joy.y,s=(tus.KeyD?1:0)-(tus.KeyA?1:0)+joy.x; if(tus.ArrowLeft)yaw+=dt*1.6; if(tus.ArrowRight)yaw-=dt*1.6; const l=Math.hypot(f,s);if(l>1){f/=l;s/=l;} const v=tus.ShiftLeft?5.2:2.7,sn=Math.sin(yaw),cs=Math.cos(yaw); const ex=(-sn*f+cs*s)*v,ez=(-cs*f-sn*s)*v,k=1-Math.exp(-dt*9); hx+=(ex-hx)*k;hz+=(ez-hz)*k;
  const nx=px+hx*dt,nz=pz+hz*dt; if(Y.yoldaMi(nx,nz)){px=nx;pz=nz;}else if(Y.yoldaMi(nx,pz)){px=nx;hz=0;}else if(Y.yoldaMi(px,nz)){pz=nz;hx=0;}else hx=hz=0; const h=Math.hypot(hx,hz); adim+=h*dt; K.position.set(px,Y.YOL_Y+1.64+Math.sin(adim*4.3)*.022*Math.min(1,h/2),pz); K.rotation.set(pit,yaw,0); }

/* ---- döngü ---- */
function boyut(){const w=innerWidth,h=innerHeight;R.setPixelRatio(PR);R.setSize(w,h,false);K.aspect=w/h;K.fov=w<h?70:60;K.updateProjectionMatrix();const k=PR*(TEL?.5:.6);YR.setSize(Math.max(2,Math.round(w*k)),Math.max(2,Math.round(h*k)));mSu.uniforms.uB.value.set(w*PR,h*PR);} addEventListener('resize',boyut); boyut();
let son=0,sabit=false; function ciz(){ K.updateMatrixWorld(); yansit(); SU.visible=false; U.uAyna.value=1; R.setRenderTarget(YR); R.clear(); aynaYuz(true); R.render(S,YK2); aynaYuz(false); R.setRenderTarget(null); U.uAyna.value=0; SU.visible=true; R.info.reset(); R.render(S,K); }
const TEKYUZ=[]; function aynaYuz(a){ if(!TEKYUZ.length)S.traverse(o=>{if(o.material&&o.material.side!==T.DoubleSide&&!TEKYUZ.includes(o.material))TEKYUZ.push(o.material);}); for(const m of TEKYUZ)m.side=a?T.BackSide:T.FrontSide; }
function dongu(t){ requestAnimationFrame(dongu); if(document.hidden){son=t;return;} const dt=Math.min(.05,(t-son)/1000||0.016); son=t; U.uT.value+=dt; yuru(dt); isikAdim(dt); ciz(); if(!sabit)uyarla(t); }
// Kalite uyarlama: yalnız gerçekten işe yarıyorsa çözünürlük düşer. 30 kareye kilitli telefonda ve kısılmış pencerede bulanıklaşmaz.
let u0=0,un=0,oncekiF=0,oncekiPR=0,bitti=false; document.addEventListener('visibilitychange',()=>{u0=0;});
function uyarla(t){ if(bitti||!window.__yb.medusaTamam)return; if(!u0){u0=t;un=0;return;} un++; if(t-u0<3000)return; const f=un*1000/(t-u0); u0=0;
 if(oncekiPR){ if(f<oncekiF*1.12){PR=oncekiPR;boyut();bitti=true;return;} oncekiPR=0; } // düşürmek hızlandırmadıysa geri al
 if(f<27&&PR>.8){oncekiF=f;oncekiPR=PR;PR=Math.max(.75,PR*.8);boyut();} }
const TEST=qs.has('test'); if(TEST) sabit=true;
window.__yb={K,R,U,ciz,kur,git:(x,z,ya,pi,fov,ey)=>{px=x;pz=z;yaw=ya;pit=pi;yuru(0);if(ey!=null)K.position.y=ey;K.position.x=x;K.position.z=z;if(fov){K.fov=fov;K.updateProjectionMatrix();}ciz();return [R.info.render.calls,R.info.render.triangles];},hazir:false,yol:Y.yoldaMi,Y};
YK.onProgress=(u,a,b)=>{$('cub').style.width=(a/b*100)+'%';}; YK.onLoad=async()=>{ if(window.__yb.hazir)return; yuru(0); try{ if(TEST)await medusa(); else medusa().catch(()=>{}).finally(()=>{window.__yb.medusaTamam=true;}); }catch(e){console.error('medusa',e);} ciz(); window.__yb.hazir=true; $('yuk').classList.add('yok'); if(!TEST)requestAnimationFrame(dongu); };
