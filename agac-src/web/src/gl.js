// Kucuk WebGL2 cizici: dokulu dortgenler, gokyuzu, su yansimasi
const VS=`#version 300 es
in vec2 a_p;in vec2 a_u;in vec4 a_c;uniform vec4 u_cam;out vec2 v_u;out vec4 v_c;
void main(){v_u=a_u;v_c=a_c;gl_Position=vec4((a_p-u_cam.xy)*u_cam.zw,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 v_u;in vec4 v_c;uniform sampler2D u_t;uniform vec4 u_pus;uniform vec3 u_isik;uniform vec2 u_pen;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec4 c=texture(u_t,v_u);
float w=0.;
if(u_pen.x>0.){w=smoothstep(.22,.45,c.r-c.b)*smoothstep(.62,.80,c.r)*smoothstep(.10,.28,c.r-c.g);
 float s=n(v_u*u_pen.x*vec2(1.,.5)+vec2(u_pen.y*.10,-u_pen.y*.07))+.35*n(v_u*u_pen.x*vec2(2.,1.)-u_pen.y*.16);
 c.rgb*=mix(1.,.80+.42*smoothstep(.32,.95,s),w);}
c.rgb*=mix(u_isik,vec3(1.12,1.04,.96),w);
c.rgb=mix(c.rgb,u_pus.rgb*c.a,u_pus.a*(1.-w*.6));
o=c*v_c;}`;
const QVS=`#version 300 es
in vec2 a_p;uniform vec4 u_dik;uniform vec4 u_cam;out vec2 v_p;
void main(){v_p=u_dik.xy+a_p*u_dik.zw;gl_Position=vec4((v_p-u_cam.xy)*u_cam.zw,0.,1.);}`;
const GOK=`#version 300 es
precision highp float;in vec2 v_p;uniform float u_t,u_gece,u_kuzey,u_dt;uniform vec2 u_ay;uniform vec3 u_ga,u_gb;uniform vec2 u_gy;out vec4 o;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.1;a*=.5;}return s;}
vec3 ramp(float t,vec3 a,vec3 b,vec3 c,vec3 d,vec3 e){return t<.22?mix(e,d,smoothstep(0.,.22,t)):t<.42?mix(d,c,smoothstep(.22,.42,t)):t<.72?mix(c,b,smoothstep(.42,.72,t)):mix(b,a,smoothstep(.72,1.,t));}
void main(){float t=clamp((v_p.y-2.7)/11.5,0.,1.);
vec3 ak=ramp(t,vec3(.055,.095,.43),vec3(.17,.23,.74),vec3(.52,.32,.82),vec3(1.,.47,.56),vec3(1.,.78,.40));
vec3 gc=ramp(t,vec3(.030,.035,.25),vec3(.085,.075,.46),vec3(.27,.13,.60),vec3(.70,.24,.62),vec3(1.,.50,.44));
vec3 c=mix(ak,gc,u_gece);
float g2=smoothstep(8.5,16.5,v_p.y);float gv=clamp((v_p.y-u_gy.x)/u_gy.y+.5,0.,1.);
c=mix(c,mix(u_gb,u_ga,gv),g2);
float cl=fbm(vec2(v_p.x*.16+u_t*.010,v_p.y*.55)+3.);cl=smoothstep(.50,.82,cl)*smoothstep(3.2,5.2,v_p.y)*(1.-.6*smoothstep(8.,14.,v_p.y))*(1.-g2);
c=mix(c,mix(vec3(1.,.66,.72),vec3(.46,.28,.74),u_gece)*mix(1.,.9,t),cl*.42);
if(u_kuzey>.01&&v_p.y>5.){float yy=v_p.y-u_gy.x;vec3 k=vec3(0.);
 for(int i=0;i<3;i++){float f=float(i);float x=v_p.x*.30+f*2.1;float w=sin(x*1.25+u_t*.22+f)*1.0+sin(x*2.9-u_t*.17+f*2.)*.42+(n(vec2(x*2.2,u_t*.12+f*5.))-.5)*1.5;
  float y=yy-w*1.15-1.4+f*1.9;float b=smoothstep(-.30,.05,y)*exp(-max(y,0.)*.50);float tel=.55+.45*n(vec2(v_p.x*4.2+w*2.+f*10.,u_t*.55+f));tel*=.7+.5*n(vec2(v_p.x*.8-u_t*.16,f*3.));
  k+=mix(vec3(.05,1.,.55),mix(vec3(.10,.75,1.),vec3(.95,.20,.95),clamp(y*.42,0.,1.)),clamp(y*.55+f*.18,0.,1.))*b*tel;}
 c+=k*u_kuzey*.62*smoothstep(6.,15.,v_p.y);}
for(int q=0;q<2;q++){vec2 g=v_p*(q==0?2.6:4.7)+float(q)*17.;vec2 id=floor(g);float r=h(id);
if(r>.84){vec2 p=fract(g)-.5-(vec2(h(id+3.),h(id+9.))-.5)*.6;float tw=.35+.65*pow(.5+.5*sin(u_t*(1.2+r*3.)+r*90.),2.);float L=length(p);float s=smoothstep(.11*(.4+r*.7),0.,L)+(r>.965?.35*smoothstep(.34,0.,abs(p.x)+abs(p.y)*7.)+.35*smoothstep(.34,0.,abs(p.y)+abs(p.x)*7.):0.);c+=vec3(1.,.96,.88)*s*tw*smoothstep(.30,.66,t)*mix(.75,1.,u_gece)*(1.-cl);}}
vec2 d=v_p-u_ay;float L=length(d);float disk=smoothstep(.47,.445,L);float kr=smoothstep(.40,.56,length(d-vec2(.24,.10)));
c+=vec3(1.,.90,.74)*(.22*exp(-L*1.5)+.10*exp(-L*.45))*(1.-.35*cl);
c=mix(c,vec3(1.,.93,.74)*(.93+.07*n(d*7.)),disk*mix(.04,1.,kr)*(1.-.4*cl));
c+=(h(v_p*91.+u_t)-.5)*.012;
o=vec4(c,1.);}`;
const SU=`#version 300 es
precision highp float;in vec2 v_p;uniform sampler2D u_t0;uniform vec4 u_dik;uniform float u_t,u_gece,u_ufuk;uniform vec2 u_ay;out vec4 o;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float d=clamp((u_ufuk-v_p.y)/2.4,0.,1.);float p=1./(.30+d);
float a=sin(v_p.y*15.*p+u_t*1.4+sin(v_p.x*.9+u_t*.35)*1.3);float b=sin(v_p.y*26.*p-u_t*2.0+v_p.x*1.3);
vec2 q=v_p+vec2((a*.6+b*.4)*(.015+.075*d)+(n(vec2(v_p.x*1.6,v_p.y*9.*p+u_t*.8))-.5)*.08,b*.02*d);
vec3 r=texture(u_t0,clamp((q-u_dik.xy)/u_dik.zw,.002,.998)).rgb;
vec3 dip=mix(vec3(.15,.25,.72),vec3(.10,.10,.46),u_gece);
vec3 c=mix(r,dip,.20+.40*d);
float g=smoothstep(.70,1.,a*.5+.5)*smoothstep(.45,.8,n(vec2(v_p.x*2.2+u_t*.2,v_p.y*12.*p-u_t*.6)));
float ay=exp(-pow((v_p.x-u_ay.x)*(1.1-.5*d),2.)*3.);
c+=vec3(1.,.78,.72)*g*(.12+.40*ay);
o=vec4(c,1.);}`;

function prog(gl,v,f){
  const p=gl.createProgram();
  for(const [t,s] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);
    if(!gl.getShaderParameter(x,gl.COMPILE_STATUS)&&!gl.isContextLost())throw new Error('shader: '+gl.getShaderInfoLog(x));gl.attachShader(p,x);}
  gl.bindAttribLocation(p,0,'a_p');gl.bindAttribLocation(p,1,'a_u');gl.bindAttribLocation(p,2,'a_c');gl.linkProgram(p);
  const u={};const n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i);u[a.name]=gl.getUniformLocation(p,a.name);}
  return {p,u};
}
const MAXQ=5200;
export class Cizici{
  constructor(canvas,secenek={}){
    const gl=this.gl=canvas.getContext('webgl2',{alpha:false,antialias:false,premultipliedAlpha:true,powerPreference:'high-performance',preserveDrawingBuffer:!!secenek.sakla});
    if(!gl)throw new Error('webgl2 yok');
    this.canvas=canvas;this.doku={};
    this.sp=prog(gl,VS,FS);this.gok=prog(gl,QVS,GOK);this.su=prog(gl,QVS,SU);
    this.v=new Float32Array(MAXQ*4*8);this.n=0;this.tex=null;
    this.vao=gl.createVertexArray();gl.bindVertexArray(this.vao);
    this.vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,this.vb);gl.bufferData(gl.ARRAY_BUFFER,this.v.byteLength,gl.DYNAMIC_DRAW);
    const ix=new Uint16Array(MAXQ*6);for(let i=0;i<MAXQ;i++){const b=i*4,k=i*6;ix[k]=b;ix[k+1]=b+1;ix[k+2]=b+2;ix[k+3]=b;ix[k+4]=b+2;ix[k+5]=b+3;}
    this.ib=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,this.ib);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,ix,gl.STATIC_DRAW);
    for(const [i,s,o] of [[0,2,0],[1,2,8],[2,4,16]]){gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,s,gl.FLOAT,false,32,o);}
    this.qvao=gl.createVertexArray();gl.bindVertexArray(this.qvao);
    const qb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,qb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([0,0,1,0,0,1,1,1]),gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0);gl.bindVertexArray(null);
    // yansima tamponu
    this.rw=640;this.rh=192;this.rt=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,this.rt);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,this.rw,this.rh,0,gl.RGBA,gl.UNSIGNED_BYTE,null);
    for(const [a,b] of [[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,a,b);
    this.rf=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,this.rf);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,this.rt,0);gl.bindFramebuffer(gl.FRAMEBUFFER,null);
    gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    this.cam=[0,0,1,1];this.pus=[0,0,0,0];this.isik=[1,1,1];this.pen=[0,0];
  }
  dokuYukle(ad,kaynak,mip=true){
    const gl=this.gl;const t=this.doku[ad]||(this.doku[ad]=gl.createTexture());gl.bindTexture(gl.TEXTURE_2D,t);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,kaynak);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
    if(mip){gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);}else gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);
  }
  hedef(fbo,w,h){const gl=this.gl;this.bosalt();gl.bindFramebuffer(gl.FRAMEBUFFER,fbo);gl.viewport(0,0,w,h);}
  kamera(cx,cy,sx,sy){const c=this.cam;if(c[0]!==cx||c[1]!==cy||c[2]!==sx||c[3]!==sy){this.bosalt();this.cam=[cx,cy,sx,sy];}}
  durum(pus,isik,pen){this.bosalt();this.pus=pus;this.isik=isik;this.pen=pen||[0,0];}
  bosalt(){
    if(!this.n)return;const gl=this.gl;gl.useProgram(this.sp.p);const u=this.sp.u;
    gl.uniform4fv(u.u_cam,this.cam);gl.uniform4fv(u.u_pus,this.pus);gl.uniform3fv(u.u_isik,this.isik);gl.uniform2fv(u.u_pen,this.pen);
    gl.bindVertexArray(this.vao);gl.bindBuffer(gl.ARRAY_BUFFER,this.vb);gl.bufferSubData(gl.ARRAY_BUFFER,0,this.v.subarray(0,this.n*32));
    gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.doku[this.tex]);gl.uniform1i(u.u_t,0);
    gl.drawElements(gl.TRIANGLES,this.n*6,gl.UNSIGNED_SHORT,0);this.n=0;
  }
  _yer(t){if(this.tex!==t||this.n>=MAXQ){this.bosalt();this.tex=t;}const o=this.n*32;this.n++;return o;}
  // dort kose (saat yonu tersine): x0y0 sol-alt, x1y1 sag-alt, x2y2 sag-ust, x3y3 sol-ust
  dortgen(t,x0,y0,x1,y1,x2,y2,x3,y3,u0,v0,u1,v1,r,g,b,a,ek=0){
    const o=this._yer(t),d=this.v,R=r*a,G=g*a,B=b*a,A=a*(1-ek);
    d[o]=x0;d[o+1]=y0;d[o+2]=u0;d[o+3]=v1;d[o+4]=R;d[o+5]=G;d[o+6]=B;d[o+7]=A;
    d[o+8]=x1;d[o+9]=y1;d[o+10]=u1;d[o+11]=v1;d[o+12]=R;d[o+13]=G;d[o+14]=B;d[o+15]=A;
    d[o+16]=x2;d[o+17]=y2;d[o+18]=u1;d[o+19]=v0;d[o+20]=R;d[o+21]=G;d[o+22]=B;d[o+23]=A;
    d[o+24]=x3;d[o+25]=y3;d[o+26]=u0;d[o+27]=v0;d[o+28]=R;d[o+29]=G;d[o+30]=B;d[o+31]=A;
  }
  // m: meta kaydi; (x,y) yerel orijinin konumu, s olcek, aci radyan
  resim(m,x,y,s=1,o={}){
    const b=m.b,u=m.u,a=o.aci||0,sx=s*(o.sx||1)*(o.ters?-1:1),sy=s*(o.sy||1),c=Math.cos(a),q=Math.sin(a);
    const l=b[0]*sx,r=(b[0]+b[2])*sx,d=b[1]*sy,t=(b[1]+b[3])*sy;const k=o.renk||BEYAZ;const e=o.egim||0;
    this.dortgen(m.t,x+l*c-d*q,y+l*q+d*c,x+r*c-d*q,y+r*q+d*c,x+r*c-t*q+e,y+r*q+t*c,x+l*c-t*q+e,y+l*q+t*c,u[0],u[1],u[2],u[3],k[0],k[1],k[2],o.a===undefined?1:o.a,o.ek||0);
  }
  tam(p,dik,ayar){
    this.bosalt();const gl=this.gl;gl.useProgram(p.p);gl.bindVertexArray(this.qvao);gl.uniform4fv(p.u.u_dik,dik);gl.uniform4fv(p.u.u_cam,this.cam);
    for(const k in ayar){const v=ayar[k],l=p.u[k];if(l===undefined)continue;if(v.length===2)gl.uniform2fv(l,v);else if(v.length===3)gl.uniform3fv(l,v);else gl.uniform1f(l,v);}
    if(p.u.u_t0!==undefined){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,this.rt);gl.uniform1i(p.u.u_t0,0);}
    gl.drawArrays(gl.TRIANGLE_STRIP,0,4);
  }
}
const BEYAZ=[1,1,1];
