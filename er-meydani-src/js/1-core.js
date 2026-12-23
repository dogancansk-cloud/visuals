// Çekirdek: zaman, geçişler, WebGL çizici, kamera, son işlem (parlama + şok dalgası)
const $=id=>document.getElementById(id);
const PI=Math.PI,TAU=PI*2;
const rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a);
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, pick=a=>a[Math.random()*a.length|0];
const ease={lin:t=>t,in2:t=>t*t,in3:t=>t*t*t,out2:t=>1-(1-t)*(1-t),out3:t=>1-(1-t)**3,out5:t=>1-(1-t)**5,io:t=>t<.5?4*t*t*t:1-(2-2*t)**3/2,back:t=>1+2.7*(t-1)**3+1.7*(t-1)**2};
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;

let now=0,freeze=0,slow=1;
const timers=[],tweens=[];
const wait=s=>new Promise(r=>timers.push({t:now+s,r}));
const tween=(d,f,e=ease.lin)=>new Promise(r=>tweens.push({t0:now,d,f,e,r}));
function runClock(dt){
  now+=dt;
  for(let i=tweens.length-1;i>=0;i--){const w=tweens[i],k=clamp((now-w.t0)/w.d);w.f(w.e(k),k);if(k>=1){tweens.splice(i,1);w.r()}}
  for(let i=timers.length-1;i>=0;i--)if(now>=timers[i].t){const w=timers[i];timers.splice(i,1);w.r()}
}

// ---- WebGL ----
const cv=$('sahne');
const gl=cv.getContext('webgl',{alpha:false,antialias:false,powerPreference:'high-performance'});
if(!gl)$('yok').hidden=false;
function prog(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);if(!gl.getShaderParameter(o,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(o));gl.attachShader(p,o)}
  gl.linkProgram(p);const u={};for(let i=0,n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i<n;i++){const a=gl.getActiveUniform(p,i).name.replace('[0]','');u[a]=gl.getUniformLocation(p,a)}return{p,u,a:n=>gl.getAttribLocation(p,n)}}
const PS=prog(`attribute vec4 p;attribute vec2 u;attribute vec4 c;attribute vec2 m;varying vec2 U;varying vec4 C;varying vec2 M;void main(){U=u;C=c;M=m;gl_Position=p;}`,
`precision mediump float;uniform sampler2D T;varying vec2 U;varying vec4 C;varying vec2 M;void main(){vec4 t=texture2D(T,U);vec3 r=mix(t.rgb,vec3(t.a),M.y);gl_FragColor=vec4(r*C.rgb*C.a,t.a*C.a*(1.-M.x));}`);
const QV=`attribute vec2 p;varying vec2 u;void main(){u=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const PB=prog(QV,`precision mediump float;uniform sampler2D T;varying vec2 u;void main(){vec3 c=texture2D(T,u).rgb;float l=max(c.r,max(c.g,c.b));gl_FragColor=vec4(c*smoothstep(.87,1.,l),1.);}`);
const PG=prog(QV,`precision mediump float;uniform sampler2D T;uniform vec2 D;varying vec2 u;void main(){vec3 c=texture2D(T,u).rgb*.227;c+=(texture2D(T,u+D*1.385).rgb+texture2D(T,u-D*1.385).rgb)*.316;c+=(texture2D(T,u+D*3.23).rgb+texture2D(T,u-D*3.23).rgb)*.0703;gl_FragColor=vec4(c,1.);}`);
const PF=prog(QV,`precision highp float;uniform sampler2D T;uniform sampler2D B;uniform float A;uniform vec4 W[4];uniform vec4 F;uniform float K;varying vec2 u;
void main(){vec2 q=u;for(int i=0;i<4;i++){vec2 d=(u-W[i].xy)*vec2(A,1.);float l=length(d)+1e-4;float k=(l-W[i].z)/.055;q-=d/l*exp(-k*k)*W[i].w/vec2(A,1.);}
vec3 c=vec3(texture2D(T,q+vec2(K,0.)).r,texture2D(T,q).g,texture2D(T,q-vec2(K,0.)).b);c+=texture2D(B,q).rgb*1.15;c=mix(c,F.rgb,F.a);
vec2 v=u-.5;c*=1.-dot(v,v)*.75;gl_FragColor=vec4(c,1.);}`);

const FL=12,MAXV=30000,vb=new Float32Array(MAXV*FL),vbo=gl.createBuffer(),qbo=gl.createBuffer();
let vn=0,curT=null;
gl.bindBuffer(gl.ARRAY_BUFFER,qbo);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
function texFrom(c){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function fbo(w,h){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,w,h,0,gl.RGBA,gl.UNSIGNED_BYTE,null);for(const[k,v]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,v);const f=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,f);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);return{t,f,w,h}}

// ---- kamera ----
const cam={x:0,y:0,zoom:1,roll:0,S:1,W:1,H:1,trauma:0,kx:0,ky:0,ox:0,oy:0};
const TILT=.44,CA=Math.cos(TILT),SA=Math.sin(TILT),DIST=1500;
let pX=0,pY=0,pW=1;
function proj(x,y,z){const X=x-cam.x-cam.ox,Y=y-cam.y-cam.oy,yy=Y*CA-z*SA;pW=(DIST-Y*SA-z*CA)/DIST;const k=cam.S*cam.zoom*2,a=X*k,b=-yy*k,c=Math.cos(cam.roll),s=Math.sin(cam.roll);pX=(a*c-b*s)/cam.W;pY=(a*s+b*c)/cam.H}
const toPx=(x,y,z)=>{proj(x,y,z);return[(pX/pW*.5+.5)*cam.W,(-pY/pW*.5+.5)*cam.H]};

function useTex(t){if(t!==curT){flush();curT=t}}
function flush(){if(!vn)return;gl.bindTexture(gl.TEXTURE_2D,curT);gl.bufferData(gl.ARRAY_BUFFER,vb.subarray(0,vn*FL),gl.DYNAMIC_DRAW);gl.drawArrays(gl.TRIANGLES,0,vn);vn=0}
function V(x,y,w,u,v,c,a,add,fl){if(vn>=MAXV-6&&vn%3===0)flush();const o=vn++*FL;vb[o]=x;vb[o+1]=y;vb[o+2]=0;vb[o+3]=w;vb[o+4]=u;vb[o+5]=v;vb[o+6]=c[0];vb[o+7]=c[1];vb[o+8]=c[2];vb[o+9]=a;vb[o+10]=add;vb[o+11]=fl}
const Q=new Float32Array(12);
const WHITE=[1,1,1];
// Q içindeki 4 ekran noktası (x,y,w) → iki üçgen
function emit(s,c,a,add,fl){const{u0,v0,u1,v1}=s;V(Q[0],Q[1],Q[2],u0,v0,c,a,add,fl);V(Q[3],Q[4],Q[5],u1,v0,c,a,add,fl);V(Q[6],Q[7],Q[8],u1,v1,c,a,add,fl);V(Q[0],Q[1],Q[2],u0,v0,c,a,add,fl);V(Q[6],Q[7],Q[8],u1,v1,c,a,add,fl);V(Q[9],Q[10],Q[11],u0,v1,c,a,add,fl)}
const setQ=(i,x,y,z)=>{proj(x,y,z);Q[i*3]=pX;Q[i*3+1]=pY;Q[i*3+2]=pW};
// yere yatık resim
function flat(s,x,y,w,h,r,c=WHITE,a=1,add=0,z=0){const C=Math.cos(r)/2,S=Math.sin(r)/2;setQ(0,x-w*C+h*S,y-w*S-h*C,z);setQ(1,x+w*C+h*S,y+w*S-h*C,z);setQ(2,x+w*C-h*S,y+w*S+h*C,z);setQ(3,x-w*C-h*S,y-w*S+h*C,z);emit(s,c,a,add,0)}
// kameraya bakan resim; ax,ay: tutunma noktası (0..1)
function bill(s,x,y,z,w,h,r=0,c=WHITE,a=1,add=0,ax=.5,ay=.5,fl=0){proj(x,y,z);const k=cam.S*cam.zoom*2,kx=k/cam.W,ky=k/cam.H,C=Math.cos(r),S=Math.sin(r),X=pX,Y=pY,W=pW;const l=-w*ax,R=w*(1-ax),t=-h*ay,b=h*(1-ay);
  const f=(i,p,q)=>{Q[i*3]=X+(p*C-q*S)*kx;Q[i*3+1]=Y-(p*S+q*C)*ky;Q[i*3+2]=W};f(0,l,t);f(1,R,t);f(2,R,b);f(3,l,b);emit(s,c,a,add,fl)}
// iki nokta arasında şerit
function beam(s,x0,y0,z0,x1,y1,z1,w0,w1,c=WHITE,a=1,add=1){proj(x0,y0,z0);const ax=pX,ay=pY,aw=pW;proj(x1,y1,z1);const bx=pX,by=pY,bw=pW;let dx=(bx/bw-ax/aw)*cam.W,dy=(by/bw-ay/aw)*cam.H;const L=Math.hypot(dx,dy)||1;dx/=L;dy/=L;const k=cam.S*cam.zoom,kx=k/cam.W,ky=k/cam.H,nx=-dy,ny=dx;
  Q[0]=ax+nx*w0*kx;Q[1]=ay+ny*w0*ky;Q[2]=aw;Q[3]=bx+nx*w1*kx;Q[4]=by+ny*w1*ky;Q[5]=bw;Q[6]=bx-nx*w1*kx;Q[7]=by-ny*w1*ky;Q[8]=bw;Q[9]=ax-nx*w0*kx;Q[10]=ay-ny*w0*ky;Q[11]=aw;emit(s,c,a,add,0)}

// ---- sarsıntı, parlama, şok dalgası ----
const post={waves:[],flash:[1,1,1,0],dim:0,chroma:0};
const shake=(t,kx=0,ky=0)=>{const q=calm?.15:1;cam.trauma=Math.min(1,cam.trauma+t*q);cam.kx+=kx*q;cam.ky+=ky*q};
const flashScr=(c,a)=>{post.flash=[...c,a*(calm?.25:1)]};
const wave=(x,y,z,str,sp=1.1,life=.6)=>{if(!calm)post.waves.push({x,y,z,str,sp,t:0,life});if(post.waves.length>4)post.waves.shift()};
const nz=(t,s)=>Math.sin(t*37.7+s*11)*.6+Math.sin(t*61.3+s*7)*.4;
function runCam(dt,real){
  cam.trauma=Math.max(0,cam.trauma-real*1.5);const q=cam.trauma*cam.trauma,T=performance.now()/1000;
  cam.kx*=Math.exp(-real*13);cam.ky*=Math.exp(-real*13);
  cam.ox=nz(T,1)*q*30+cam.kx;cam.oy=nz(T,2)*q*30+cam.ky;cam.roll=nz(T,3)*q*.035;
  post.flash[3]*=Math.exp(-real*9);post.chroma=q*.005;
  for(let i=post.waves.length-1;i>=0;i--){const w=post.waves[i];w.t+=dt;if(w.t>w.life)post.waves.splice(i,1)}
}
let fA,fB,fC;
function resize(){
  const d=Math.min(devicePixelRatio||1,2),w=Math.max(2,Math.round(cv.clientWidth*d)),h=Math.max(2,Math.round(cv.clientHeight*d));
  if(w===cam.W&&h===cam.H)return false;
  for(const f of[fA,fB,fC])if(f){gl.deleteTexture(f.t);gl.deleteFramebuffer(f.f)}
  cv.width=cam.W=w;cv.height=cam.H=h;fA=fbo(w,h);fB=fbo(w>>2||1,h>>2||1);fC=fbo(w>>2||1,h>>2||1);return true}
function begin(){gl.bindFramebuffer(gl.FRAMEBUFFER,fA.f);gl.viewport(0,0,cam.W,cam.H);gl.clearColor(.17,.13,.12,1);gl.clear(gl.COLOR_BUFFER_BIT);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.useProgram(PS.p);gl.bindBuffer(gl.ARRAY_BUFFER,vbo);gl.activeTexture(gl.TEXTURE0);let o=0;for(const[n,k]of[['p',4],['u',2],['c',4],['m',2]]){const l=PS.a(n);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,FL*4,o*4);o+=k}gl.uniform1i(PS.u.T,0);curT=null;vn=0}
function pass(P,t,f){gl.bindFramebuffer(gl.FRAMEBUFFER,f?f.f:null);gl.viewport(0,0,f?f.w:cam.W,f?f.h:cam.H);gl.useProgram(P.p);for(let i=0;i<4;i++)gl.disableVertexAttribArray(i);const l=P.a('p');gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,2,gl.FLOAT,false,0,0);gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,t.t);gl.uniform1i(P.u.T,0)}
function finish(){
  flush();gl.disable(gl.BLEND);gl.bindBuffer(gl.ARRAY_BUFFER,qbo);
  pass(PB,fA,fB);gl.drawArrays(gl.TRIANGLES,0,3);
  for(let i=0;i<2;i++){const m=1+i*1.4;pass(PG,fB,fC);gl.uniform2f(PG.u.D,m/fB.w,0);gl.drawArrays(gl.TRIANGLES,0,3);pass(PG,fC,fB);gl.uniform2f(PG.u.D,0,m/fB.h);gl.drawArrays(gl.TRIANGLES,0,3)}
  pass(PF,fA,null);gl.activeTexture(gl.TEXTURE1);gl.bindTexture(gl.TEXTURE_2D,fB.t);gl.uniform1i(PF.u.B,1);gl.uniform1f(PF.u.A,cam.W/cam.H);gl.uniform4fv(PF.u.F,post.flash);gl.uniform1f(PF.u.K,post.chroma);
  const w=new Float32Array(16);post.waves.forEach((o,i)=>{const[a,b]=toPx(o.x,o.y,o.z),k=o.t/o.life;w.set([a/cam.W,1-b/cam.H,o.t*o.sp*.9,o.str*(1-k)*(1-k)],i*4)});gl.uniform4fv(PF.u.W,w);gl.drawArrays(gl.TRIANGLES,0,3);gl.activeTexture(gl.TEXTURE0)}
