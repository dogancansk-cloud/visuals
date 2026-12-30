(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const kd="modulepreload",Cd=function(s,t){return new URL(s,t).href},kl={},Id=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let l=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");i=l(e.map(u=>{if(u=Cd(u,n),u in kl)return;kl[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(n)for(let m=a.length-1;m>=0;m--){const v=a[m];if(v.href===u&&(!h||v.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":kd,h||(f.as="script"),f.crossOrigin="",f.href=u,c&&f.setAttribute("nonce",c),document.head.appendChild(f),h)return new Promise((m,v)=>{f.addEventListener("load",m),f.addEventListener("error",()=>v(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})};const $c="170",Pd=0,Cl=1,Ld=2,Jc=1,Dd=2,ui=3,jn=0,tn=1,Ln=2,Fi=0,Ps=1,Il=2,Pl=3,Ll=4,Za=5,mi=100,Ud=101,_h=102,zd=103,Nd=104,Aa=200,Di=201,Fd=202,Od=203,Fa=204,Fs=205,Bd=206,Gd=207,Vd=208,Hd=209,Wd=210,Xd=211,Yd=212,Kd=213,qd=214,rc=0,ac=1,oc=2,Os=3,cc=4,lc=5,uc=6,hc=7,xh=0,jd=1,Zd=2,Oi=0,$d=1,Jd=2,Qd=3,tf=4,ef=5,nf=6,sf=7,Dl="attached",rf="detached",yh=300,Bs=301,Gs=302,dc=303,fc=304,$a=306,rs=1e3,gi=1001,Oa=1002,Ze=1003,Mh=1004,_r=1005,Fe=1006,wa=1007,Kn=1008,Zn=1009,Sh=1010,bh=1011,Ar=1012,Qc=1013,as=1014,Nn=1015,os=1016,tl=1017,el=1018,Vs=1020,Eh=35902,Th=1021,Ah=1022,gn=1023,wh=1024,Rh=1025,Ls=1026,Hs=1027,nl=1028,il=1029,kh=1030,sl=1031,rl=1033,Ra=33776,ka=33777,Ca=33778,Ia=33779,pc=35840,mc=35841,gc=35842,vc=35843,_c=36196,xc=37492,yc=37496,Mc=37808,Sc=37809,bc=37810,Ec=37811,Tc=37812,Ac=37813,wc=37814,Rc=37815,kc=37816,Cc=37817,Ic=37818,Pc=37819,Lc=37820,Dc=37821,Pa=36492,Uc=36494,zc=36495,Ch=36283,Nc=36284,Fc=36285,Oc=36286,Ih=2200,af=2201,of=2202,wr=2300,Rr=2301,ao=2302,ws=2400,Rs=2401,Ba=2402,al=2500,cf=2501,lf=0,Ph=1,Bc=2,uf=3200,hf=3201,Lh=0,df=1,Yn="",We="srgb",en="srgb-linear",Ja="linear",he="srgb",us=7680,Ul=519,ff=512,pf=513,mf=514,Dh=515,gf=516,vf=517,_f=518,xf=519,Gc=35044,kr=35048,Ga="300 es",vi=2e3,Va=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let zl=1234567;const Sr=Math.PI/180,Ws=180/Math.PI;function Bn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Ne(s,t,e){return Math.max(t,Math.min(e,s))}function ol(s,t){return(s%t+t)%t}function yf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Mf(s,t,e){return s!==t?(e-s)/(t-s):0}function br(s,t,e){return(1-e)*s+e*t}function Sf(s,t,e,n){return br(s,t,1-Math.exp(-e*n))}function bf(s,t=1){return t-Math.abs(ol(s,t*2)-t)}function Ef(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Tf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function Af(s,t){return s+Math.floor(Math.random()*(t-s+1))}function wf(s,t){return s+Math.random()*(t-s)}function Rf(s){return s*(.5-Math.random())}function kf(s){s!==void 0&&(zl=s);let t=zl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Cf(s){return s*Sr}function If(s){return s*Ws}function Pf(s){return(s&s-1)===0&&s!==0}function Lf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Df(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Uf(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*u,c*h,c*d,o*l);break;case"YZY":s.set(c*d,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*d,o*u,o*l);break;case"XZX":s.set(o*u,c*m,c*f,o*l);break;case"YXY":s.set(c*f,o*u,c*m,o*l);break;case"ZYZ":s.set(c*m,c*f,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Dn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ue(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Xs={DEG2RAD:Sr,RAD2DEG:Ws,generateUUID:Bn,clamp:Ne,euclideanModulo:ol,mapLinear:yf,inverseLerp:Mf,lerp:br,damp:Sf,pingpong:bf,smoothstep:Ef,smootherstep:Tf,randInt:Af,randFloat:wf,randFloatSpread:Rf,seededRandom:kf,degToRad:Cf,radToDeg:If,isPowerOfTwo:Pf,ceilPowerOfTwo:Lf,floorPowerOfTwo:Df,setQuaternionFromProperEuler:Uf,normalize:ue,denormalize:Dn};class Jt{constructor(t=0,e=0){Jt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,i,r,a,o,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],v=i[0],g=i[3],p=i[6],y=i[1],x=i[4],_=i[7],A=i[2],w=i[5],k=i[8];return r[0]=a*v+o*y+c*A,r[3]=a*g+o*x+c*w,r[6]=a*p+o*_+c*k,r[1]=l*v+u*y+h*A,r[4]=l*g+u*x+h*w,r[7]=l*p+u*_+h*k,r[2]=d*v+f*y+m*A,r[5]=d*g+f*x+m*w,r[8]=d*p+f*_+m*k,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,m=e*h+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return t[0]=h*v,t[1]=(i*l-u*n)*v,t[2]=(o*n-i*a)*v,t[3]=d*v,t[4]=(u*e-i*c)*v,t[5]=(i*r-o*e)*v,t[6]=f*v,t[7]=(n*c-l*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(oo.makeScale(t,e)),this}rotate(t){return this.premultiply(oo.makeRotation(-t)),this}translate(t,e){return this.premultiply(oo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const oo=new Kt;function Uh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Cr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function zf(){const s=Cr("canvas");return s.style.display="block",s}const Nl={};function xr(s){s in Nl||(Nl[s]=!0,console.warn(s))}function Nf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ff(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Of(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ne={enabled:!0,workingColorSpace:en,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===he&&(s.r=xi(s.r),s.g=xi(s.g),s.b=xi(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===he&&(s.r=Ds(s.r),s.g=Ds(s.g),s.b=Ds(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Yn?Ja:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function xi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ds(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Fl=[.64,.33,.3,.6,.15,.06],Ol=[.2126,.7152,.0722],Bl=[.3127,.329],Gl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vl=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[en]:{primaries:Fl,whitePoint:Bl,transfer:Ja,toXYZ:Gl,fromXYZ:Vl,luminanceCoefficients:Ol,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:Fl,whitePoint:Bl,transfer:he,toXYZ:Gl,fromXYZ:Vl,luminanceCoefficients:Ol,outputColorSpaceConfig:{drawingBufferColorSpace:We}}});let hs;class Bf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{hs===void 0&&(hs=Cr("canvas")),hs.width=t.width,hs.height=t.height;const n=hs.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=hs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Cr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=xi(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xi(e[n]/255)*255):e[n]=xi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Gf=0;class zh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Bn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(co(i[a].image)):r.push(co(i[a]))}else r=co(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function co(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vf=0;class Be extends cs{constructor(t=Be.DEFAULT_IMAGE,e=Be.DEFAULT_MAPPING,n=gi,i=gi,r=Fe,a=Kn,o=gn,c=Zn,l=Be.DEFAULT_ANISOTROPY,u=Yn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Bn(),this.name="",this.source=new zh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rs:t.x=t.x-Math.floor(t.x);break;case gi:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rs:t.y=t.y-Math.floor(t.y);break;case gi:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=yh;Be.DEFAULT_ANISOTROPY=1;class Vt{constructor(t=0,e=0,n=0,i=1){Vt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,_=(f+1)/2,A=(p+1)/2,w=(u+d)/4,k=(h+v)/4,D=(m+g)/4;return x>_&&x>A?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=w/n,r=k/n):_>A?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=D/i):A<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(A),n=k/r,i=D/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Hf extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Vt(0,0,t,e),this.scissorTest=!1,this.viewport=new Vt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fe,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Be(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new zh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends Hf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Nh extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Wf extends Be{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Oe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const d=r[a+0],f=r[a+1],m=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=v;return}if(h!==v||c!==d||l!==f||u!==m){let g=1-o;const p=c*d+l*f+u*m+h*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const A=Math.sqrt(x),w=Math.atan2(A,p*y);g=Math.sin(g*w)/A,o=Math.sin(o*w)/A}const _=o*y;if(c=c*g+d*_,l=l*g+f*_,u=u*g+m*_,h=h*g+v*_,g===1-o){const A=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=A,l*=A,u*=A,h*=A}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*h+c*f-l*d,t[e+1]=c*m+u*d+l*h-o*f,t[e+2]=l*m+u*f+o*d-c*h,t[e+3]=u*m-o*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class z{constructor(t=0,e=0,n=0){z.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Hl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Hl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),u=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lo.copy(this).projectOnVector(t),this.sub(lo)}reflect(t){return this.sub(lo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const lo=new z,Hl=new Oe;class yi{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(t.matrixWorld),this.expandByPoint(Rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Or.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Or.copy(n.boundingBox)),Or.applyMatrix4(t.matrixWorld),this.union(Or)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Rn),Rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sr),Br.subVectors(this.max,sr),ds.subVectors(t.a,sr),fs.subVectors(t.b,sr),ps.subVectors(t.c,sr),Ti.subVectors(fs,ds),Ai.subVectors(ps,fs),Bi.subVectors(ds,ps);let e=[0,-Ti.z,Ti.y,0,-Ai.z,Ai.y,0,-Bi.z,Bi.y,Ti.z,0,-Ti.x,Ai.z,0,-Ai.x,Bi.z,0,-Bi.x,-Ti.y,Ti.x,0,-Ai.y,Ai.x,0,-Bi.y,Bi.x,0];return!uo(e,ds,fs,ps,Br)||(e=[1,0,0,0,1,0,0,0,1],!uo(e,ds,fs,ps,Br))?!1:(Gr.crossVectors(Ti,Ai),e=[Gr.x,Gr.y,Gr.z],uo(e,ds,fs,ps,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ii=[new z,new z,new z,new z,new z,new z,new z,new z],Rn=new z,Or=new yi,ds=new z,fs=new z,ps=new z,Ti=new z,Ai=new z,Bi=new z,sr=new z,Br=new z,Gr=new z,Gi=new z;function uo(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Gi.fromArray(s,r);const o=i.x*Math.abs(Gi.x)+i.y*Math.abs(Gi.y)+i.z*Math.abs(Gi.z),c=t.dot(Gi),l=e.dot(Gi),u=n.dot(Gi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Xf=new yi,rr=new z,ho=new z;class Gn{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Xf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rr.subVectors(t,this.center);const e=rr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(rr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ho.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rr.copy(t.center).add(ho)),this.expandByPoint(rr.copy(t.center).sub(ho))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const si=new z,fo=new z,Vr=new z,wi=new z,po=new z,Hr=new z,mo=new z;class Qa{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,si)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=si.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(si.copy(this.origin).addScaledVector(this.direction,e),si.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){fo.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),wi.copy(this.origin).sub(fo);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=wi.dot(this.direction),c=-wi.dot(Vr),l=wi.lengthSq(),u=Math.abs(1-a*a);let h,d,f,m;if(u>0)if(h=a*c-o,d=a*o-c,m=r*u,h>=0)if(d>=-m)if(d<=m){const v=1/u;h*=v,d*=v,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(fo).addScaledVector(Vr,d),f}intersectSphere(t,e){si.subVectors(t.center,this.origin);const n=si.dot(this.direction),i=si.dot(si)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,si)!==null}intersectTriangle(t,e,n,i,r){po.subVectors(e,t),Hr.subVectors(n,t),mo.crossVectors(po,Hr);let a=this.direction.dot(mo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wi.subVectors(this.origin,t);const c=o*this.direction.dot(Hr.crossVectors(wi,Hr));if(c<0)return null;const l=o*this.direction.dot(po.cross(wi));if(l<0||c+l>a)return null;const u=-o*wi.dot(mo);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Nt{constructor(t,e,n,i,r,a,o,c,l,u,h,d,f,m,v,g){Nt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,u,h,d,f,m,v,g)}set(t,e,n,i,r,a,o,c,l,u,h,d,f,m,v,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Nt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ms.setFromMatrixColumn(t,0).length(),r=1/ms.setFromMatrixColumn(t,1).length(),a=1/ms.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,f=a*h,m=o*u,v=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+m*l,e[5]=d-v*l,e[9]=-o*c,e[2]=v-d*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,m=l*u,v=l*h;e[0]=d+v*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=v+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,m=l*u,v=l*h;e[0]=d-v*o,e[4]=-a*h,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*u,f=a*h,m=o*u,v=o*h;e[0]=c*u,e[4]=m*l-f,e[8]=d*l+v,e[1]=c*h,e[5]=v*l+d,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,m=o*c,v=o*l;e[0]=c*u,e[4]=v-d*h,e[8]=m*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*h+m,e[10]=d-v*h}else if(t.order==="XZY"){const d=a*c,f=a*l,m=o*c,v=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+v,e[5]=a*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=o*u,e[10]=v*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Yf,t,Kf)}lookAt(t,e,n){const i=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Ri.crossVectors(n,ln),Ri.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Ri.crossVectors(n,ln)),Ri.normalize(),Wr.crossVectors(ln,Ri),i[0]=Ri.x,i[4]=Wr.x,i[8]=ln.x,i[1]=Ri.y,i[5]=Wr.y,i[9]=ln.y,i[2]=Ri.z,i[6]=Wr.z,i[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],v=n[6],g=n[10],p=n[14],y=n[3],x=n[7],_=n[11],A=n[15],w=i[0],k=i[4],D=i[8],b=i[12],S=i[1],R=i[5],P=i[9],L=i[13],U=i[2],H=i[6],O=i[10],q=i[14],X=i[3],it=i[7],at=i[11],pt=i[15];return r[0]=a*w+o*S+c*U+l*X,r[4]=a*k+o*R+c*H+l*it,r[8]=a*D+o*P+c*O+l*at,r[12]=a*b+o*L+c*q+l*pt,r[1]=u*w+h*S+d*U+f*X,r[5]=u*k+h*R+d*H+f*it,r[9]=u*D+h*P+d*O+f*at,r[13]=u*b+h*L+d*q+f*pt,r[2]=m*w+v*S+g*U+p*X,r[6]=m*k+v*R+g*H+p*it,r[10]=m*D+v*P+g*O+p*at,r[14]=m*b+v*L+g*q+p*pt,r[3]=y*w+x*S+_*U+A*X,r[7]=y*k+x*R+_*H+A*it,r[11]=y*D+x*P+_*O+A*at,r[15]=y*b+x*L+_*q+A*pt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],v=t[7],g=t[11],p=t[15];return m*(+r*c*h-i*l*h-r*o*d+n*l*d+i*o*f-n*c*f)+v*(+e*c*f-e*l*d+r*a*d-i*a*f+i*l*u-r*c*u)+g*(+e*l*h-e*o*f-r*a*h+n*a*f+r*o*u-n*l*u)+p*(-i*o*u-e*c*h+e*o*d+i*a*h-n*a*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],v=t[13],g=t[14],p=t[15],y=h*g*l-v*d*l+v*c*f-o*g*f-h*c*p+o*d*p,x=m*d*l-u*g*l-m*c*f+a*g*f+u*c*p-a*d*p,_=u*v*l-m*h*l+m*o*f-a*v*f-u*o*p+a*h*p,A=m*h*c-u*v*c-m*o*d+a*v*d+u*o*g-a*h*g,w=e*y+n*x+i*_+r*A;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const k=1/w;return t[0]=y*k,t[1]=(v*d*r-h*g*r-v*i*f+n*g*f+h*i*p-n*d*p)*k,t[2]=(o*g*r-v*c*r+v*i*l-n*g*l-o*i*p+n*c*p)*k,t[3]=(h*c*r-o*d*r-h*i*l+n*d*l+o*i*f-n*c*f)*k,t[4]=x*k,t[5]=(u*g*r-m*d*r+m*i*f-e*g*f-u*i*p+e*d*p)*k,t[6]=(m*c*r-a*g*r-m*i*l+e*g*l+a*i*p-e*c*p)*k,t[7]=(a*d*r-u*c*r+u*i*l-e*d*l-a*i*f+e*c*f)*k,t[8]=_*k,t[9]=(m*h*r-u*v*r-m*n*f+e*v*f+u*n*p-e*h*p)*k,t[10]=(a*v*r-m*o*r+m*n*l-e*v*l-a*n*p+e*o*p)*k,t[11]=(u*o*r-a*h*r-u*n*l+e*h*l+a*n*f-e*o*f)*k,t[12]=A*k,t[13]=(u*v*i-m*h*i+m*n*d-e*v*d-u*n*g+e*h*g)*k,t[14]=(m*o*i-a*v*i-m*n*c+e*v*c+a*n*g-e*o*g)*k,t[15]=(a*h*i-u*o*i+u*n*c-e*h*c-a*n*d+e*o*d)*k,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,m=r*h,v=a*u,g=a*h,p=o*h,y=c*l,x=c*u,_=c*h,A=n.x,w=n.y,k=n.z;return i[0]=(1-(v+p))*A,i[1]=(f+_)*A,i[2]=(m-x)*A,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+p))*w,i[6]=(g+y)*w,i[7]=0,i[8]=(m+x)*k,i[9]=(g-y)*k,i[10]=(1-(d+v))*k,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ms.set(i[0],i[1],i[2]).length();const a=ms.set(i[4],i[5],i[6]).length(),o=ms.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],kn.copy(this);const l=1/r,u=1/a,h=1/o;return kn.elements[0]*=l,kn.elements[1]*=l,kn.elements[2]*=l,kn.elements[4]*=u,kn.elements[5]*=u,kn.elements[6]*=u,kn.elements[8]*=h,kn.elements[9]*=h,kn.elements[10]*=h,e.setFromRotationMatrix(kn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=vi){const c=this.elements,l=2*r/(e-t),u=2*r/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i);let f,m;if(o===vi)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Va)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=vi){const c=this.elements,l=1/(e-t),u=1/(n-i),h=1/(a-r),d=(e+t)*l,f=(n+i)*u;let m,v;if(o===vi)m=(a+r)*h,v=-2*h;else if(o===Va)m=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ms=new z,kn=new Nt,Yf=new z(0,0,0),Kf=new z(1,1,1),Ri=new z,Wr=new z,ln=new z,Wl=new Nt,Xl=new Oe;class Jn{constructor(t=0,e=0,n=0,i=Jn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Wl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xl.setFromEuler(this),this.setFromQuaternion(Xl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jn.DEFAULT_ORDER="XYZ";class Fh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let qf=0;const Yl=new z,gs=new Oe,ri=new Nt,Xr=new z,ar=new z,jf=new z,Zf=new Oe,Kl=new z(1,0,0),ql=new z(0,1,0),jl=new z(0,0,1),Zl={type:"added"},$f={type:"removed"},vs={type:"childadded",child:null},go={type:"childremoved",child:null};class Ae extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Bn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ae.DEFAULT_UP.clone();const t=new z,e=new Jn,n=new Oe,i=new z(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Kt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=Ae.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.multiply(gs),this}rotateOnWorldAxis(t,e){return gs.setFromAxisAngle(t,e),this.quaternion.premultiply(gs),this}rotateX(t){return this.rotateOnAxis(Kl,t)}rotateY(t){return this.rotateOnAxis(ql,t)}rotateZ(t){return this.rotateOnAxis(jl,t)}translateOnAxis(t,e){return Yl.copy(t).applyQuaternion(this.quaternion),this.position.add(Yl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Kl,t)}translateY(t){return this.translateOnAxis(ql,t)}translateZ(t){return this.translateOnAxis(jl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ri.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Xr.copy(t):Xr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ri.lookAt(ar,Xr,this.up):ri.lookAt(Xr,ar,this.up),this.quaternion.setFromRotationMatrix(ri),i&&(ri.extractRotation(i.matrixWorld),gs.setFromRotationMatrix(ri),this.quaternion.premultiply(gs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Zl),vs.child=t,this.dispatchEvent(vs),vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($f),go.child=t,this.dispatchEvent(go),go.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Zl),vs.child=t,this.dispatchEvent(vs),vs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,jf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Ae.DEFAULT_UP=new z(0,1,0);Ae.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ae.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new z,ai=new z,vo=new z,oi=new z,_s=new z,xs=new z,$l=new z,_o=new z,xo=new z,yo=new z,Mo=new Vt,So=new Vt,bo=new Vt;class Un{constructor(t=new z,e=new z,n=new z){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Cn.subVectors(t,e),i.cross(Cn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Cn.subVectors(i,e),ai.subVectors(n,e),vo.subVectors(t,e);const a=Cn.dot(Cn),o=Cn.dot(ai),c=Cn.dot(vo),l=ai.dot(ai),u=ai.dot(vo),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-o*u)*d,m=(a*u-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,oi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,oi.x),c.addScaledVector(a,oi.y),c.addScaledVector(o,oi.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Mo.setScalar(0),So.setScalar(0),bo.setScalar(0),Mo.fromBufferAttribute(t,e),So.fromBufferAttribute(t,n),bo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Mo,r.x),a.addScaledVector(So,r.y),a.addScaledVector(bo,r.z),a}static isFrontFacing(t,e,n,i){return Cn.subVectors(n,e),ai.subVectors(t,e),Cn.cross(ai).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ai.subVectors(this.a,this.b),Cn.cross(ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;_s.subVectors(i,n),xs.subVectors(r,n),_o.subVectors(t,n);const c=_s.dot(_o),l=xs.dot(_o);if(c<=0&&l<=0)return e.copy(n);xo.subVectors(t,i);const u=_s.dot(xo),h=xs.dot(xo);if(u>=0&&h<=u)return e.copy(i);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(_s,a);yo.subVectors(t,r);const f=_s.dot(yo),m=xs.dot(yo);if(m>=0&&f<=m)return e.copy(r);const v=f*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(xs,o);const g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return $l.subVectors(r,i),o=(h-u)/(h-u+(f-m)),e.copy(i).addScaledVector($l,o);const p=1/(g+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(_s,a).addScaledVector(xs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Oh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ki={h:0,s:0,l:0},Yr={h:0,s:0,l:0};function Eo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ne.workingColorSpace){if(t=ol(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Eo(a,r,t+1/3),this.g=Eo(a,r,t),this.b=Eo(a,r,t-1/3)}return ne.toWorkingColorSpace(this,i),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){const n=Oh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xi(t.r),this.g=xi(t.g),this.b=xi(t.b),this}copyLinearToSRGB(t){return this.r=Ds(t.r),this.g=Ds(t.g),this.b=Ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return ne.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Ne(Ke.r*255,0,255))*65536+Math.round(Ne(Ke.g*255,0,255))*256+Math.round(Ne(Ke.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Ke.copy(this),e);const n=Ke.r,i=Ke.g,r=Ke.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=We){ne.fromWorkingColorSpace(Ke.copy(this),t);const e=Ke.r,n=Ke.g,i=Ke.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(ki),this.setHSL(ki.h+t,ki.s+e,ki.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ki),t.getHSL(Yr);const n=br(ki.h,Yr.h,e),i=br(ki.s,Yr.s,e),r=br(ki.l,Yr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new Ht;Ht.NAMES=Oh;let Jf=0;class qn extends cs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Bn(),this.name="",this.blending=Ps,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Fs,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ps&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==Fs&&(n.blendDst=this.blendDst),this.blendEquation!==mi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class es extends qn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const we=new z,Kr=new Jt;class Te{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Gc,this.updateRanges=[],this.gpuType=Nn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Kr.fromBufferAttribute(this,e),Kr.applyMatrix3(t),this.setXY(e,Kr.x,Kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix3(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyMatrix4(t),this.setXYZ(e,we.x,we.y,we.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.applyNormalMatrix(t),this.setXYZ(e,we.x,we.y,we.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)we.fromBufferAttribute(this,e),we.transformDirection(t),this.setXYZ(e,we.x,we.y,we.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Dn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Dn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Dn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Dn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Gc&&(t.usage=this.usage),t}}class Bh extends Te{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Gh extends Te{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ie extends Te{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Qf=0;const _n=new Nt,To=new Ae,ys=new z,un=new yi,or=new yi,Ue=new z;class Xe extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Bn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Uh(t)?Gh:Bh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,n){return _n.makeTranslation(t,e,n),this.applyMatrix4(_n),this}scale(t,e,n){return _n.makeScale(t,e,n),this.applyMatrix4(_n),this}lookAt(t){return To.lookAt(t),To.updateMatrix(),this.applyMatrix4(To.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new yi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ue.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ue),Ue.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ue)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){const n=this.boundingSphere.center;if(un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];or.setFromBufferAttribute(o),this.morphTargetsRelative?(Ue.addVectors(un.min,or.min),un.expandByPoint(Ue),Ue.addVectors(un.max,or.max),un.expandByPoint(Ue)):(un.expandByPoint(or.min),un.expandByPoint(or.max))}un.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ue.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ue));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Ue.fromBufferAttribute(o,l),c&&(ys.fromBufferAttribute(t,l),Ue.add(ys)),i=Math.max(i,n.distanceToSquared(Ue))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Te(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<n.count;D++)o[D]=new z,c[D]=new z;const l=new z,u=new z,h=new z,d=new Jt,f=new Jt,m=new Jt,v=new z,g=new z;function p(D,b,S){l.fromBufferAttribute(n,D),u.fromBufferAttribute(n,b),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,D),f.fromBufferAttribute(r,b),m.fromBufferAttribute(r,S),u.sub(l),h.sub(l),f.sub(d),m.sub(d);const R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(R),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(R),o[D].add(v),o[b].add(v),o[S].add(v),c[D].add(g),c[b].add(g),c[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let D=0,b=y.length;D<b;++D){const S=y[D],R=S.start,P=S.count;for(let L=R,U=R+P;L<U;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const x=new z,_=new z,A=new z,w=new z;function k(D){A.fromBufferAttribute(i,D),w.copy(A);const b=o[D];x.copy(b),x.sub(A.multiplyScalar(A.dot(b))).normalize(),_.crossVectors(w,b);const R=_.dot(c[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,R)}for(let D=0,b=y.length;D<b;++D){const S=y[D],R=S.start,P=S.count;for(let L=R,U=R+P;L<U;L+=3)k(t.getX(L+0)),k(t.getX(L+1)),k(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Te(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new z,r=new z,a=new z,o=new z,c=new z,l=new z,u=new z,h=new z;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ue.fromBufferAttribute(t,e),Ue.normalize(),t.setXYZ(e,Ue.x,Ue.y,Ue.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u);let f=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new Te(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Xe,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jl=new Nt,Vi=new Qa,qr=new Gn,Ql=new z,jr=new z,Zr=new z,$r=new z,Ao=new z,Jr=new z,tu=new z,Qr=new z;class ve extends Ae{constructor(t=new Xe,e=new es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Jr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(Ao.fromBufferAttribute(h,t),a?Jr.addScaledVector(Ao,u):Jr.addScaledVector(Ao.sub(e),u))}e.add(Jr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(qr.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(qr,Ql)===null||Vi.origin.distanceToSquared(Ql)>(t.far-t.near)**2))&&(Jl.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Jl),!(n.boundingBox!==null&&Vi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,A=x;_<A;_+=3){const w=o.getX(_),k=o.getX(_+1),D=o.getX(_+2);i=ta(this,p,t,n,l,u,h,w,k,D),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=o.getX(g),x=o.getX(g+1),_=o.getX(g+2);i=ta(this,a,t,n,l,u,h,y,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=d.length;m<v;m++){const g=d[m],p=a[g.materialIndex],y=Math.max(g.start,f.start),x=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let _=y,A=x;_<A;_+=3){const w=_,k=_+1,D=_+2;i=ta(this,p,t,n,l,u,h,w,k,D),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let g=m,p=v;g<p;g+=3){const y=g,x=g+1,_=g+2;i=ta(this,a,t,n,l,u,h,y,x,_),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function tp(s,t,e,n,i,r,a,o){let c;if(t.side===tn?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===jn,o),c===null)return null;Qr.copy(o),Qr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Qr);return l<e.near||l>e.far?null:{distance:l,point:Qr.clone(),object:s}}function ta(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,jr),s.getVertexPosition(c,Zr),s.getVertexPosition(l,$r);const u=tp(s,t,e,n,jr,Zr,$r,tu);if(u){const h=new z;Un.getBarycoord(tu,jr,Zr,$r,h),i&&(u.uv=Un.getInterpolatedAttribute(i,o,c,l,h,new Jt)),r&&(u.uv1=Un.getInterpolatedAttribute(r,o,c,l,h,new Jt)),a&&(u.normal=Un.getInterpolatedAttribute(a,o,c,l,h,new z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new z,materialIndex:0};Un.getNormal(jr,Zr,$r,d.normal),u.face=d,u.barycoord=h}return u}class $s extends Xe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ie(l,3)),this.setAttribute("normal",new Ie(u,3)),this.setAttribute("uv",new Ie(h,2));function m(v,g,p,y,x,_,A,w,k,D,b){const S=_/k,R=A/D,P=_/2,L=A/2,U=w/2,H=k+1,O=D+1;let q=0,X=0;const it=new z;for(let at=0;at<O;at++){const pt=at*R-L;for(let At=0;At<H;At++){const te=At*S-P;it[v]=te*y,it[g]=pt*x,it[p]=U,l.push(it.x,it.y,it.z),it[v]=0,it[g]=0,it[p]=w>0?1:-1,u.push(it.x,it.y,it.z),h.push(At/k),h.push(1-at/D),q+=1}}for(let at=0;at<D;at++)for(let pt=0;pt<k;pt++){const At=d+pt+H*at,te=d+pt+H*(at+1),Z=d+(pt+1)+H*(at+1),nt=d+(pt+1)+H*at;c.push(At,te,nt),c.push(te,Z,nt),X+=6}o.addGroup(f,X,b),f+=X,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ys(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Je(s){const t={};for(let e=0;e<s.length;e++){const n=Ys(s[e]);for(const i in n)t[i]=n[i]}return t}function ep(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Vh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}const np={clone:Ys,merge:Je};var ip=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class on extends qn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ip,this.fragmentShader=sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ys(t.uniforms),this.uniformsGroups=ep(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class cl extends Ae{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ci=new z,eu=new Jt,nu=new Jt;class Qe extends cl{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ws*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ws*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ci.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z),Ci.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ci.x,Ci.y).multiplyScalar(-t/Ci.z)}getViewSize(t,e){return this.getViewBounds(t,eu,nu),e.subVectors(nu,eu)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ms=-90,Ss=1;class rp extends Ae{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Qe(Ms,Ss,t,e);i.layers=this.layers,this.add(i);const r=new Qe(Ms,Ss,t,e);r.layers=this.layers,this.add(r);const a=new Qe(Ms,Ss,t,e);a.layers=this.layers,this.add(a);const o=new Qe(Ms,Ss,t,e);o.layers=this.layers,this.add(o);const c=new Qe(Ms,Ss,t,e);c.layers=this.layers,this.add(c);const l=new Qe(Ms,Ss,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===vi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Va)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Hh extends Be{constructor(t,e,n,i,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Bs,super(t,e,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class ap extends $n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Hh(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Fe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new $s(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Ys(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:tn,blending:Fi});r.uniforms.tEquirect.value=e;const a=new ve(i,r),o=e.minFilter;return e.minFilter===Kn&&(e.minFilter=Fe),new rp(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const wo=new z,op=new z,cp=new Kt;class Zi{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=wo.subVectors(n,e).cross(op.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||cp.getNormalMatrix(t),i=this.coplanarPoint(wo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Hi=new Gn,ea=new z;class ll{constructor(t=new Zi,e=new Zi,n=new Zi,i=new Zi,r=new Zi,a=new Zi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vi){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],u=i[5],h=i[6],d=i[7],f=i[8],m=i[9],v=i[10],g=i[11],p=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(c-r,d-l,g-f,_-p).normalize(),n[1].setComponents(c+r,d+l,g+f,_+p).normalize(),n[2].setComponents(c+a,d+u,g+m,_+y).normalize(),n[3].setComponents(c-a,d-u,g-m,_-y).normalize(),n[4].setComponents(c-o,d-h,g-v,_-x).normalize(),e===vi)n[5].setComponents(c+o,d+h,g+v,_+x).normalize();else if(e===Va)n[5].setComponents(o,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Hi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Hi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Hi)}intersectsSprite(t){return Hi.center.set(0,0,0),Hi.radius=.7071067811865476,Hi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Hi)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(ea.x=i.normal.x>0?t.max.x:t.min.x,ea.y=i.normal.y>0?t.max.y:t.min.y,ea.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function lp(s){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,h=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const v=h[f];s.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class Ur extends Xe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=t/o,d=e/c,f=[],m=[],v=[],g=[];for(let p=0;p<u;p++){const y=p*d-a;for(let x=0;x<l;x++){const _=x*h-r;m.push(_,-y,0),v.push(0,0,1),g.push(x/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const x=y+l*p,_=y+l*(p+1),A=y+1+l*(p+1),w=y+1+l*p;f.push(x,_,w),f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ur(t.width,t.height,t.widthSegments,t.heightSegments)}}var up=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gp=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,vp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_p=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,xp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,bp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ep=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Lp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Dp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Up=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,zp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Np=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Vp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Wp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Xp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,$p=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,t0=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,n0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,i0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,s0=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,r0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,a0=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,c0=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,l0=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,d0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,v0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,x0=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,M0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,S0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,E0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T0=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,A0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,R0=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,L0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,N0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,V0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,H0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Y0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,K0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,q0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,j0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,$0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J0=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Q0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,im=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,um=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,vm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_m=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ym=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Mm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,bm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Em=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Am=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Rm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,km=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Im=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Um=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Fm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Om=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Gm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Vm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,qt={alphahash_fragment:up,alphahash_pars_fragment:hp,alphamap_fragment:dp,alphamap_pars_fragment:fp,alphatest_fragment:pp,alphatest_pars_fragment:mp,aomap_fragment:gp,aomap_pars_fragment:vp,batching_pars_vertex:_p,batching_vertex:xp,begin_vertex:yp,beginnormal_vertex:Mp,bsdfs:Sp,iridescence_fragment:bp,bumpmap_pars_fragment:Ep,clipping_planes_fragment:Tp,clipping_planes_pars_fragment:Ap,clipping_planes_pars_vertex:wp,clipping_planes_vertex:Rp,color_fragment:kp,color_pars_fragment:Cp,color_pars_vertex:Ip,color_vertex:Pp,common:Lp,cube_uv_reflection_fragment:Dp,defaultnormal_vertex:Up,displacementmap_pars_vertex:zp,displacementmap_vertex:Np,emissivemap_fragment:Fp,emissivemap_pars_fragment:Op,colorspace_fragment:Bp,colorspace_pars_fragment:Gp,envmap_fragment:Vp,envmap_common_pars_fragment:Hp,envmap_pars_fragment:Wp,envmap_pars_vertex:Xp,envmap_physical_pars_fragment:n0,envmap_vertex:Yp,fog_vertex:Kp,fog_pars_vertex:qp,fog_fragment:jp,fog_pars_fragment:Zp,gradientmap_pars_fragment:$p,lightmap_pars_fragment:Jp,lights_lambert_fragment:Qp,lights_lambert_pars_fragment:t0,lights_pars_begin:e0,lights_toon_fragment:i0,lights_toon_pars_fragment:s0,lights_phong_fragment:r0,lights_phong_pars_fragment:a0,lights_physical_fragment:o0,lights_physical_pars_fragment:c0,lights_fragment_begin:l0,lights_fragment_maps:u0,lights_fragment_end:h0,logdepthbuf_fragment:d0,logdepthbuf_pars_fragment:f0,logdepthbuf_pars_vertex:p0,logdepthbuf_vertex:m0,map_fragment:g0,map_pars_fragment:v0,map_particle_fragment:_0,map_particle_pars_fragment:x0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:M0,morphinstance_vertex:S0,morphcolor_vertex:b0,morphnormal_vertex:E0,morphtarget_pars_vertex:T0,morphtarget_vertex:A0,normal_fragment_begin:w0,normal_fragment_maps:R0,normal_pars_fragment:k0,normal_pars_vertex:C0,normal_vertex:I0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:L0,clearcoat_normal_fragment_maps:D0,clearcoat_pars_fragment:U0,iridescence_pars_fragment:z0,opaque_fragment:N0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:G0,dithering_pars_fragment:V0,roughnessmap_fragment:H0,roughnessmap_pars_fragment:W0,shadowmap_pars_fragment:X0,shadowmap_pars_vertex:Y0,shadowmap_vertex:K0,shadowmask_pars_fragment:q0,skinbase_vertex:j0,skinning_pars_vertex:Z0,skinning_vertex:$0,skinnormal_vertex:J0,specularmap_fragment:Q0,specularmap_pars_fragment:tm,tonemapping_fragment:em,tonemapping_pars_fragment:nm,transmission_fragment:im,transmission_pars_fragment:sm,uv_pars_fragment:rm,uv_pars_vertex:am,uv_vertex:om,worldpos_vertex:cm,background_vert:lm,background_frag:um,backgroundCube_vert:hm,backgroundCube_frag:dm,cube_vert:fm,cube_frag:pm,depth_vert:mm,depth_frag:gm,distanceRGBA_vert:vm,distanceRGBA_frag:_m,equirect_vert:xm,equirect_frag:ym,linedashed_vert:Mm,linedashed_frag:Sm,meshbasic_vert:bm,meshbasic_frag:Em,meshlambert_vert:Tm,meshlambert_frag:Am,meshmatcap_vert:wm,meshmatcap_frag:Rm,meshnormal_vert:km,meshnormal_frag:Cm,meshphong_vert:Im,meshphong_frag:Pm,meshphysical_vert:Lm,meshphysical_frag:Dm,meshtoon_vert:Um,meshtoon_frag:zm,points_vert:Nm,points_frag:Fm,shadow_vert:Om,shadow_frag:Bm,sprite_vert:Gm,sprite_frag:Vm},ht={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Hn={basic:{uniforms:Je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ht(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Je([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Je([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Je([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Ht(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Je([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Je([ht.points,ht.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Je([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Je([ht.common,ht.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Je([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Je([ht.sprite,ht.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Je([ht.common,ht.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Je([ht.lights,ht.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Hn.physical={uniforms:Je([Hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const na={r:0,b:0,g:0},Wi=new Jn,Hm=new Nt;function Wm(s,t,e,n,i,r,a){const o=new Ht(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const _=m(y);_===null?p(o,c):_&&_.isColor&&(p(_,1),x=!0);const A=s.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,a):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,x){const _=m(x);_&&(_.isCubeTexture||_.mapping===$a)?(u===void 0&&(u=new ve(new $s(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Ys(Hn.backgroundCube.uniforms),vertexShader:Hn.backgroundCube.vertexShader,fragmentShader:Hn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,w,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Wi.copy(x.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),u.material.uniforms.envMap.value=_,u.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(Wi)),u.material.toneMapped=ne.getTransfer(_.colorSpace)!==he,(h!==_||d!==_.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=_,d=_.version,f=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new ve(new Ur(2,2),new on({name:"BackgroundMaterial",uniforms:Ys(Hn.background.uniforms),vertexShader:Hn.background.vertexShader,fragmentShader:Hn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=ne.getTransfer(_.colorSpace)!==he,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(h!==_||d!==_.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=_,d=_.version,f=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(na,Vh(s)),n.buffers.color.setClear(na.r,na.g,na.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:v,addToRenderList:g}}function Xm(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(S,R,P,L,U){let H=!1;const O=h(L,P,R);r!==O&&(r=O,l(r.object)),H=f(S,L,P,U),H&&m(S,L,P,U),U!==null&&t.update(U,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,_(S,R,P,L),U!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,R,P){const L=P.wireframe===!0;let U=n[S.id];U===void 0&&(U={},n[S.id]=U);let H=U[R.id];H===void 0&&(H={},U[R.id]=H);let O=H[L];return O===void 0&&(O=d(c()),H[L]=O),O}function d(S){const R=[],P=[],L=[];for(let U=0;U<e;U++)R[U]=0,P[U]=0,L[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:L,object:S,attributes:{},index:null}}function f(S,R,P,L){const U=r.attributes,H=R.attributes;let O=0;const q=P.getAttributes();for(const X in q)if(q[X].location>=0){const at=U[X];let pt=H[X];if(pt===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(pt=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(pt=S.instanceColor)),at===void 0||at.attribute!==pt||pt&&at.data!==pt.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function m(S,R,P,L){const U={},H=R.attributes;let O=0;const q=P.getAttributes();for(const X in q)if(q[X].location>=0){let at=H[X];at===void 0&&(X==="instanceMatrix"&&S.instanceMatrix&&(at=S.instanceMatrix),X==="instanceColor"&&S.instanceColor&&(at=S.instanceColor));const pt={};pt.attribute=at,at&&at.data&&(pt.data=at.data),U[X]=pt,O++}r.attributes=U,r.attributesNum=O,r.index=L}function v(){const S=r.newAttributes;for(let R=0,P=S.length;R<P;R++)S[R]=0}function g(S){p(S,0)}function p(S,R){const P=r.newAttributes,L=r.enabledAttributes,U=r.attributeDivisors;P[S]=1,L[S]===0&&(s.enableVertexAttribArray(S),L[S]=1),U[S]!==R&&(s.vertexAttribDivisor(S,R),U[S]=R)}function y(){const S=r.newAttributes,R=r.enabledAttributes;for(let P=0,L=R.length;P<L;P++)R[P]!==S[P]&&(s.disableVertexAttribArray(P),R[P]=0)}function x(S,R,P,L,U,H,O){O===!0?s.vertexAttribIPointer(S,R,P,U,H):s.vertexAttribPointer(S,R,P,L,U,H)}function _(S,R,P,L){v();const U=L.attributes,H=P.getAttributes(),O=R.defaultAttributeValues;for(const q in H){const X=H[q];if(X.location>=0){let it=U[q];if(it===void 0&&(q==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),q==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),it!==void 0){const at=it.normalized,pt=it.itemSize,At=t.get(it);if(At===void 0)continue;const te=At.buffer,Z=At.type,nt=At.bytesPerElement,Q=Z===s.INT||Z===s.UNSIGNED_INT||it.gpuType===Qc;if(it.isInterleavedBufferAttribute){const et=it.data,ft=et.stride,gt=it.offset;if(et.isInstancedInterleavedBuffer){for(let St=0;St<X.locationSize;St++)p(X.location+St,et.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let St=0;St<X.locationSize;St++)g(X.location+St);s.bindBuffer(s.ARRAY_BUFFER,te);for(let St=0;St<X.locationSize;St++)x(X.location+St,pt/X.locationSize,Z,at,ft*nt,(gt+pt/X.locationSize*St)*nt,Q)}else{if(it.isInstancedBufferAttribute){for(let et=0;et<X.locationSize;et++)p(X.location+et,it.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let et=0;et<X.locationSize;et++)g(X.location+et);s.bindBuffer(s.ARRAY_BUFFER,te);for(let et=0;et<X.locationSize;et++)x(X.location+et,pt/X.locationSize,Z,at,pt*nt,pt/X.locationSize*et*nt,Q)}}else if(O!==void 0){const at=O[q];if(at!==void 0)switch(at.length){case 2:s.vertexAttrib2fv(X.location,at);break;case 3:s.vertexAttrib3fv(X.location,at);break;case 4:s.vertexAttrib4fv(X.location,at);break;default:s.vertexAttrib1fv(X.location,at)}}}}y()}function A(){D();for(const S in n){const R=n[S];for(const P in R){const L=R[P];for(const U in L)u(L[U].object),delete L[U];delete R[P]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const P in R){const L=R[P];for(const U in L)u(L[U].object),delete L[U];delete R[P]}delete n[S.id]}function k(S){for(const R in n){const P=n[R];if(P[S.id]===void 0)continue;const L=P[S.id];for(const U in L)u(L[U].object),delete L[U];delete P[S.id]}}function D(){b(),a=!0,r!==i&&(r=i,l(r.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:D,resetDefaultState:b,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfProgram:k,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function Ym(s,t,e){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*d[v];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Km(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const k=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(k){return!(k!==gn&&n.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(k){const D=k===os&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(k!==Zn&&n.convert(k)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Nn&&!D)}function c(k){if(k==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),_=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=m>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:_,vertexTextures:A,maxSamples:w}}function qm(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Zi,o=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{const y=r?0:n,x=y*4;let _=p.clippingState||null;c.value=_,_=u(m,d,x,f);for(let A=0;A!==x;++A)_[A]=e[A];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,m!==!0||g===null){const p=f+v*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)a.copy(h[x]).applyMatrix4(y,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function jm(s){let t=new WeakMap;function e(a,o){return o===dc?a.mapping=Bs:o===fc&&(a.mapping=Gs),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===dc||o===fc)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new ap(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class to extends cl{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ks=4,iu=[.125,.215,.35,.446,.526,.582],Qi=20,Ro=new to,su=new Ht;let ko=null,Co=0,Io=0,Po=!1;const $i=(1+Math.sqrt(5))/2,bs=1/$i,ru=[new z(-$i,bs,0),new z($i,bs,0),new z(-bs,0,$i),new z(bs,0,$i),new z(0,$i,-bs),new z(0,$i,bs),new z(-1,1,-1),new z(1,1,-1),new z(-1,1,1),new z(1,1,1)];class au{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ko=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ko,Co,Io),this._renderer.xr.enabled=Po,t.scissorTest=!1,ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===Gs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ko=this._renderer.getRenderTarget(),Co=this._renderer.getActiveCubeFace(),Io=this._renderer.getActiveMipmapLevel(),Po=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Fe,minFilter:Fe,generateMipmaps:!1,type:os,format:gn,colorSpace:en,depthBuffer:!1},i=ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ou(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zm(r)),this._blurMaterial=$m(r,t,e)}return i}_compileMaterial(t){const e=new ve(this._lodPlanes[0],t);this._renderer.compile(e,Ro)}_sceneToCubeUV(t,e,n,i){const o=new Qe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(su),u.toneMapping=Oi,u.autoClear=!1;const f=new es({name:"PMREM.Background",side:tn,depthWrite:!1,depthTest:!1}),m=new ve(new $s,f);let v=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,v=!0):(f.color.copy(su),v=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const x=this._cubeSize;ia(i,y*x,p>2?x:0,x,x),u.setRenderTarget(i),v&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Bs||t.mapping===Gs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=lu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cu());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new ve(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;ia(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ro)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=ru[(i-r-1)%ru.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new ve(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Qi-1),v=r/m,g=isFinite(r)?1+Math.floor(u*v):Qi;g>Qi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Qi}`);const p=[];let y=0;for(let k=0;k<Qi;++k){const D=k/v,b=Math.exp(-D*D/2);p.push(b),k===0?y+=b:k<g&&(y+=2*b)}for(let k=0;k<p.length;k++)p[k]=p[k]/y;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;const _=this._sizeLods[i],A=3*_*(i>x-ks?i-x+ks:0),w=4*(this._cubeSize-_);ia(e,A,w,3*_,2*_),c.setRenderTarget(e),c.render(h,Ro)}}function Zm(s){const t=[],e=[],n=[];let i=s;const r=s-ks+1+iu.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-ks?c=iu[a-s+ks-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,v=3,g=2,p=1,y=new Float32Array(v*m*f),x=new Float32Array(g*m*f),_=new Float32Array(p*m*f);for(let w=0;w<f;w++){const k=w%3*2/3-1,D=w>2?0:-1,b=[k,D,0,k+2/3,D,0,k+2/3,D+1,0,k,D,0,k+2/3,D+1,0,k,D+1,0];y.set(b,v*m*w),x.set(d,g*m*w);const S=[w,w,w,w,w,w];_.set(S,p*m*w)}const A=new Xe;A.setAttribute("position",new Te(y,v)),A.setAttribute("uv",new Te(x,g)),A.setAttribute("faceIndex",new Te(_,p)),t.push(A),i>ks&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function ou(s,t,e){const n=new $n(s,t,e);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ia(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function $m(s,t,e){const n=new Float32Array(Qi),i=new z(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:Qi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function cu(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function lu(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fi,depthTest:!1,depthWrite:!1})}function ul(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Jm(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===dc||c===fc,u=c===Bs||c===Gs;if(l||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new au(s)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new au(s)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Qm(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&xr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function tg(s,t,e,n){const i={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const v=d.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const m in d)t.update(d[m],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const m in f){const v=f[m];for(let g=0,p=v.length;g<p;g++)t.update(v[g],s.ARRAY_BUFFER)}}function l(h){const d=[],f=h.index,m=h.attributes.position;let v=0;if(f!==null){const y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){const A=y[x+0],w=y[x+1],k=y[x+2];d.push(A,w,w,k,k,A)}}else if(m!==void 0){const y=m.array;v=m.version;for(let x=0,_=y.length/3-1;x<_;x+=3){const A=x+0,w=x+1,k=x+2;d.push(A,w,w,k,k,A)}}else return;const g=new(Uh(d)?Gh:Bh)(d,1);g.version=v;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function eg(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function u(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function h(d,f,m,v){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,m);let p=0;for(let y=0;y<m;y++)p+=f[y]*v[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ng(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function ig(s,t,e){const n=new WeakMap,i=new Vt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let b=function(){k.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let _=o.attributes.position.count*x,A=1;_>t.maxTextureSize&&(A=Math.ceil(_/t.maxTextureSize),_=t.maxTextureSize);const w=new Float32Array(_*A*4*h),k=new Nh(w,_,A,h);k.type=Nn,k.needsUpdate=!0;const D=x*4;for(let S=0;S<h;S++){const R=g[S],P=p[S],L=y[S],U=_*A*4*S;for(let H=0;H<R.count;H++){const O=H*D;f===!0&&(i.fromBufferAttribute(R,H),w[U+O+0]=i.x,w[U+O+1]=i.y,w[U+O+2]=i.z,w[U+O+3]=0),m===!0&&(i.fromBufferAttribute(P,H),w[U+O+4]=i.x,w[U+O+5]=i.y,w[U+O+6]=i.z,w[U+O+7]=0),v===!0&&(i.fromBufferAttribute(L,H),w[U+O+8]=i.x,w[U+O+9]=i.y,w[U+O+10]=i.z,w[U+O+11]=L.itemSize===4?i.w:1)}}d={count:h,texture:k,size:new Jt(_,A)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function sg(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(i.get(h)!==l&&(t.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class hl extends Be{constructor(t,e,n,i,r,a,o,c,l,u=Ls){if(u!==Ls&&u!==Hs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ls&&(n=as),n===void 0&&u===Hs&&(n=Vs),super(null,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ze,this.minFilter=c!==void 0?c:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Xh=new Be,uu=new hl(1,1),Yh=new Nh,Kh=new Wf,qh=new Hh,hu=[],du=[],fu=new Float32Array(16),pu=new Float32Array(9),mu=new Float32Array(4);function Js(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=hu[i];if(r===void 0&&(r=new Float32Array(i),hu[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Le(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function eo(s,t){let e=du[t];e===void 0&&(e=new Int32Array(t),du[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function rg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function ag(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Le(e,t)}}function og(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Le(e,t)}}function cg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Le(e,t)}}function lg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;mu.set(n),s.uniformMatrix2fv(this.addr,!1,mu),Le(e,n)}}function ug(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;pu.set(n),s.uniformMatrix3fv(this.addr,!1,pu),Le(e,n)}}function hg(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,n))return;fu.set(n),s.uniformMatrix4fv(this.addr,!1,fu),Le(e,n)}}function dg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function fg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Le(e,t)}}function pg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Le(e,t)}}function mg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Le(e,t)}}function gg(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function vg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Le(e,t)}}function _g(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Le(e,t)}}function xg(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Le(e,t)}}function yg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(uu.compareFunction=Dh,r=uu):r=Xh,e.setTexture2D(t||r,i)}function Mg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Kh,i)}function Sg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||qh,i)}function bg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Yh,i)}function Eg(s){switch(s){case 5126:return rg;case 35664:return ag;case 35665:return og;case 35666:return cg;case 35674:return lg;case 35675:return ug;case 35676:return hg;case 5124:case 35670:return dg;case 35667:case 35671:return fg;case 35668:case 35672:return pg;case 35669:case 35673:return mg;case 5125:return gg;case 36294:return vg;case 36295:return _g;case 36296:return xg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return bg}}function Tg(s,t){s.uniform1fv(this.addr,t)}function Ag(s,t){const e=Js(t,this.size,2);s.uniform2fv(this.addr,e)}function wg(s,t){const e=Js(t,this.size,3);s.uniform3fv(this.addr,e)}function Rg(s,t){const e=Js(t,this.size,4);s.uniform4fv(this.addr,e)}function kg(s,t){const e=Js(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Cg(s,t){const e=Js(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Ig(s,t){const e=Js(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Pg(s,t){s.uniform1iv(this.addr,t)}function Lg(s,t){s.uniform2iv(this.addr,t)}function Dg(s,t){s.uniform3iv(this.addr,t)}function Ug(s,t){s.uniform4iv(this.addr,t)}function zg(s,t){s.uniform1uiv(this.addr,t)}function Ng(s,t){s.uniform2uiv(this.addr,t)}function Fg(s,t){s.uniform3uiv(this.addr,t)}function Og(s,t){s.uniform4uiv(this.addr,t)}function Bg(s,t,e){const n=this.cache,i=t.length,r=eo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||Xh,r[a])}function Gg(s,t,e){const n=this.cache,i=t.length,r=eo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Kh,r[a])}function Vg(s,t,e){const n=this.cache,i=t.length,r=eo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||qh,r[a])}function Hg(s,t,e){const n=this.cache,i=t.length,r=eo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Le(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||Yh,r[a])}function Wg(s){switch(s){case 5126:return Tg;case 35664:return Ag;case 35665:return wg;case 35666:return Rg;case 35674:return kg;case 35675:return Cg;case 35676:return Ig;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return zg;case 36294:return Ng;case 36295:return Fg;case 36296:return Og;case 35678:case 36198:case 36298:case 36306:case 35682:return Bg;case 35679:case 36299:case 36307:return Gg;case 35680:case 36300:case 36308:case 36293:return Vg;case 36289:case 36303:case 36311:case 36292:return Hg}}class Xg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Eg(e.type)}}class Yg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wg(e.type)}}class Kg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const Lo=/(\w+)(\])?(\[|\.)?/g;function gu(s,t){s.seq.push(t),s.map[t.id]=t}function qg(s,t,e){const n=s.name,i=n.length;for(Lo.lastIndex=0;;){const r=Lo.exec(n),a=Lo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){gu(e,l===void 0?new Xg(o,s,t):new Yg(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new Kg(o),gu(e,h)),e=h}}}class La{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);qg(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function vu(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const jg=37297;let Zg=0;function $g(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const _u=new Kt;function Jg(s){ne._getMatrix(_u,ne.workingColorSpace,s);const t=`mat3( ${_u.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(s)){case Ja:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function xu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+$g(s.getShaderSource(t),a)}else return i}function Qg(s,t){const e=Jg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tv(s,t){let e;switch(t){case $d:e="Linear";break;case Jd:e="Reinhard";break;case Qd:e="Cineon";break;case tf:e="ACESFilmic";break;case nf:e="AgX";break;case sf:e="Neutral";break;case ef:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const sa=new z;function ev(){ne.getLuminanceCoefficients(sa);const s=sa.x.toFixed(4),t=sa.y.toFixed(4),e=sa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(yr).join(`
`)}function iv(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sv(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function yr(s){return s!==""}function yu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const rv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vc(s){return s.replace(rv,ov)}const av=new Map;function ov(s,t){let e=qt[t];if(e===void 0){const n=av.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Vc(e)}const cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Su(s){return s.replace(cv,lv)}function lv(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function bu(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function uv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Dd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ui&&(t="SHADOWMAP_TYPE_VSM"),t}function hv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Bs:case Gs:t="ENVMAP_TYPE_CUBE";break;case $a:t="ENVMAP_TYPE_CUBE_UV";break}return t}function dv(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Gs&&(t="ENVMAP_MODE_REFRACTION"),t}function fv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case xh:t="ENVMAP_BLENDING_MULTIPLY";break;case jd:t="ENVMAP_BLENDING_MIX";break;case Zd:t="ENVMAP_BLENDING_ADD";break}return t}function pv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function mv(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=uv(e),l=hv(e),u=dv(e),h=fv(e),d=pv(e),f=nv(e),m=iv(r),v=i.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(yr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(yr).join(`
`),p.length>0&&(p+=`
`)):(g=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(yr).join(`
`),p=[bu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?tv("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Qg("linearToOutputTexel",e.outputColorSpace),ev(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(yr).join(`
`)),a=Vc(a),a=yu(a,e),a=Mu(a,e),o=Vc(o),o=yu(o,e),o=Mu(o,e),a=Su(a),o=Su(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Ga?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ga?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+a,_=y+p+o,A=vu(i,i.VERTEX_SHADER,x),w=vu(i,i.FRAGMENT_SHADER,_);i.attachShader(v,A),i.attachShader(v,w),e.index0AttributeName!==void 0?i.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function k(R){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(v).trim(),L=i.getShaderInfoLog(A).trim(),U=i.getShaderInfoLog(w).trim();let H=!0,O=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,v,A,w);else{const q=xu(i,A,"vertex"),X=xu(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+q+`
`+X)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(L===""||U==="")&&(O=!1);O&&(R.diagnostics={runnable:H,programLog:P,vertexShader:{log:L,prefix:g},fragmentShader:{log:U,prefix:p}})}i.deleteShader(A),i.deleteShader(w),D=new La(i,v),b=sv(i,v)}let D;this.getUniforms=function(){return D===void 0&&k(this),D};let b;this.getAttributes=function(){return b===void 0&&k(this),b};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(v,jg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=A,this.fragmentShader=w,this}let gv=0;class vv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new _v(t),e.set(t,n)),n}}class _v{constructor(t){this.id=gv++,this.code=t,this.usedTimes=0}}function xv(s,t,e,n,i,r,a){const o=new Fh,c=new vv,l=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return l.add(b),b===0?"uv":`uv${b}`}function g(b,S,R,P,L){const U=P.fog,H=L.geometry,O=b.isMeshStandardMaterial?P.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||O),X=q&&q.mapping===$a?q.image.height:null,it=m[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const at=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,pt=at!==void 0?at.length:0;let At=0;H.morphAttributes.position!==void 0&&(At=1),H.morphAttributes.normal!==void 0&&(At=2),H.morphAttributes.color!==void 0&&(At=3);let te,Z,nt,Q;if(it){const Ut=Hn[it];te=Ut.vertexShader,Z=Ut.fragmentShader}else te=b.vertexShader,Z=b.fragmentShader,c.update(b),nt=c.getVertexShaderID(b),Q=c.getFragmentShaderID(b);const et=s.getRenderTarget(),ft=s.state.buffers.depth.getReversed(),gt=L.isInstancedMesh===!0,St=L.isBatchedMesh===!0,jt=!!b.map,bt=!!b.matcap,Ot=!!q,N=!!b.aoMap,Re=!!b.lightMap,Wt=!!b.bumpMap,Xt=!!b.normalMap,Ct=!!b.displacementMap,Lt=!!b.emissiveMap,Pt=!!b.metalnessMap,C=!!b.roughnessMap,E=b.anisotropy>0,W=b.clearcoat>0,J=b.dispersion>0,tt=b.iridescence>0,$=b.sheen>0,Tt=b.transmission>0,lt=E&&!!b.anisotropyMap,vt=W&&!!b.clearcoatMap,Zt=W&&!!b.clearcoatNormalMap,st=W&&!!b.clearcoatRoughnessMap,_t=tt&&!!b.iridescenceMap,Dt=tt&&!!b.iridescenceThicknessMap,Ft=$&&!!b.sheenColorMap,xt=$&&!!b.sheenRoughnessMap,$t=!!b.specularMap,Bt=!!b.specularColorMap,le=!!b.specularIntensityMap,F=Tt&&!!b.transmissionMap,ut=Tt&&!!b.thicknessMap,I=!!b.gradientMap,G=!!b.alphaMap,j=b.alphaTest>0,rt=!!b.alphaHash,Et=!!b.extensions;let ot=Oi;b.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(ot=s.toneMapping);const yt={shaderID:it,shaderType:b.type,shaderName:b.name,vertexShader:te,fragmentShader:Z,defines:b.defines,customVertexShaderID:nt,customFragmentShaderID:Q,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:St,batchingColor:St&&L._colorsTexture!==null,instancing:gt,instancingColor:gt&&L.instanceColor!==null,instancingMorph:gt&&L.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:en,alphaToCoverage:!!b.alphaToCoverage,map:jt,matcap:bt,envMap:Ot,envMapMode:Ot&&q.mapping,envMapCubeUVHeight:X,aoMap:N,lightMap:Re,bumpMap:Wt,normalMap:Xt,displacementMap:d&&Ct,emissiveMap:Lt,normalMapObjectSpace:Xt&&b.normalMapType===df,normalMapTangentSpace:Xt&&b.normalMapType===Lh,metalnessMap:Pt,roughnessMap:C,anisotropy:E,anisotropyMap:lt,clearcoat:W,clearcoatMap:vt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:st,dispersion:J,iridescence:tt,iridescenceMap:_t,iridescenceThicknessMap:Dt,sheen:$,sheenColorMap:Ft,sheenRoughnessMap:xt,specularMap:$t,specularColorMap:Bt,specularIntensityMap:le,transmission:Tt,transmissionMap:F,thicknessMap:ut,gradientMap:I,opaque:b.transparent===!1&&b.blending===Ps&&b.alphaToCoverage===!1,alphaMap:G,alphaTest:j,alphaHash:rt,combine:b.combine,mapUv:jt&&v(b.map.channel),aoMapUv:N&&v(b.aoMap.channel),lightMapUv:Re&&v(b.lightMap.channel),bumpMapUv:Wt&&v(b.bumpMap.channel),normalMapUv:Xt&&v(b.normalMap.channel),displacementMapUv:Ct&&v(b.displacementMap.channel),emissiveMapUv:Lt&&v(b.emissiveMap.channel),metalnessMapUv:Pt&&v(b.metalnessMap.channel),roughnessMapUv:C&&v(b.roughnessMap.channel),anisotropyMapUv:lt&&v(b.anisotropyMap.channel),clearcoatMapUv:vt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Dt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:xt&&v(b.sheenRoughnessMap.channel),specularMapUv:$t&&v(b.specularMap.channel),specularColorMapUv:Bt&&v(b.specularColorMap.channel),specularIntensityMapUv:le&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:ut&&v(b.thicknessMap.channel),alphaMapUv:G&&v(b.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Xt||E),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(jt||G),fog:!!U,useFog:b.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ft,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:At,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,decodeVideoTexture:jt&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===he,decodeVideoTextureEmissive:Lt&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===he,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ln,flipSided:b.side===tn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Et&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Et&&b.extensions.multiDraw===!0||St)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return yt.vertexUv1s=l.has(1),yt.vertexUv2s=l.has(2),yt.vertexUv3s=l.has(3),l.clear(),yt}function p(b){const S=[];if(b.shaderID?S.push(b.shaderID):(S.push(b.customVertexShaderID),S.push(b.customFragmentShaderID)),b.defines!==void 0)for(const R in b.defines)S.push(R),S.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(y(S,b),x(S,b),S.push(s.outputColorSpace)),S.push(b.customProgramCacheKey),S.join()}function y(b,S){b.push(S.precision),b.push(S.outputColorSpace),b.push(S.envMapMode),b.push(S.envMapCubeUVHeight),b.push(S.mapUv),b.push(S.alphaMapUv),b.push(S.lightMapUv),b.push(S.aoMapUv),b.push(S.bumpMapUv),b.push(S.normalMapUv),b.push(S.displacementMapUv),b.push(S.emissiveMapUv),b.push(S.metalnessMapUv),b.push(S.roughnessMapUv),b.push(S.anisotropyMapUv),b.push(S.clearcoatMapUv),b.push(S.clearcoatNormalMapUv),b.push(S.clearcoatRoughnessMapUv),b.push(S.iridescenceMapUv),b.push(S.iridescenceThicknessMapUv),b.push(S.sheenColorMapUv),b.push(S.sheenRoughnessMapUv),b.push(S.specularMapUv),b.push(S.specularColorMapUv),b.push(S.specularIntensityMapUv),b.push(S.transmissionMapUv),b.push(S.thicknessMapUv),b.push(S.combine),b.push(S.fogExp2),b.push(S.sizeAttenuation),b.push(S.morphTargetsCount),b.push(S.morphAttributeCount),b.push(S.numDirLights),b.push(S.numPointLights),b.push(S.numSpotLights),b.push(S.numSpotLightMaps),b.push(S.numHemiLights),b.push(S.numRectAreaLights),b.push(S.numDirLightShadows),b.push(S.numPointLightShadows),b.push(S.numSpotLightShadows),b.push(S.numSpotLightShadowsWithMaps),b.push(S.numLightProbes),b.push(S.shadowMapType),b.push(S.toneMapping),b.push(S.numClippingPlanes),b.push(S.numClipIntersection),b.push(S.depthPacking)}function x(b,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),b.push(o.mask)}function _(b){const S=m[b.type];let R;if(S){const P=Hn[S];R=np.clone(P.uniforms)}else R=b.uniforms;return R}function A(b,S){let R;for(let P=0,L=u.length;P<L;P++){const U=u[P];if(U.cacheKey===S){R=U,++R.usedTimes;break}}return R===void 0&&(R=new mv(s,S,b,r),u.push(R)),R}function w(b){if(--b.usedTimes===0){const S=u.indexOf(b);u[S]=u[u.length-1],u.pop(),b.destroy()}}function k(b){c.remove(b)}function D(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:A,releaseProgram:w,releaseShaderCache:k,programs:u,dispose:D}}function yv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Mv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Eu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Tu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h,d,f,m,v,g){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:v,group:g},s[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=v,p.group=g),t++,p}function o(h,d,f,m,v,g){const p=a(h,d,f,m,v,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(h,d,f,m,v,g){const p=a(h,d,f,m,v,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||Mv),n.length>1&&n.sort(d||Eu),i.length>1&&i.sort(d||Eu)}function u(){for(let h=t,d=s.length;h<d;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:l}}function Sv(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new Tu,s.set(n,[a])):i>=r.length?(a=new Tu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function bv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new z,color:new Ht};break;case"SpotLight":e={position:new z,direction:new z,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new z,halfWidth:new z,halfHeight:new z};break}return s[t.id]=e,e}}}function Ev(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Tv=0;function Av(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function wv(s){const t=new bv,e=Ev(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new z);const i=new z,r=new Nt,a=new Nt;function o(l){let u=0,h=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,m=0,v=0,g=0,p=0,y=0,x=0,_=0,A=0,w=0,k=0;l.sort(Av);for(let b=0,S=l.length;b<S;b++){const R=l[b],P=R.color,L=R.intensity,U=R.distance,H=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=P.r*L,h+=P.g*L,d+=P.b*L;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],L);k++}else if(R.isDirectionalLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const q=R.shadow,X=e.get(R);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.directionalShadow[f]=X,n.directionalShadowMap[f]=H,n.directionalShadowMatrix[f]=R.shadow.matrix,y++}n.directional[f]=O,f++}else if(R.isSpotLight){const O=t.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(P).multiplyScalar(L),O.distance=U,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[v]=O;const q=R.shadow;if(R.map&&(n.spotLightMap[A]=R.map,A++,q.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[v]=q.matrix,R.castShadow){const X=e.get(R);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=H,_++}v++}else if(R.isRectAreaLight){const O=t.get(R);O.color.copy(P).multiplyScalar(L),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=O,g++}else if(R.isPointLight){const O=t.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){const q=R.shadow,X=e.get(R);X.shadowIntensity=q.intensity,X.shadowBias=q.bias,X.shadowNormalBias=q.normalBias,X.shadowRadius=q.radius,X.shadowMapSize=q.mapSize,X.shadowCameraNear=q.camera.near,X.shadowCameraFar=q.camera.far,n.pointShadow[m]=X,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=R.shadow.matrix,x++}n.point[m]=O,m++}else if(R.isHemisphereLight){const O=t.get(R);O.skyColor.copy(R.color).multiplyScalar(L),O.groundColor.copy(R.groundColor).multiplyScalar(L),n.hemi[p]=O,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const D=n.hash;(D.directionalLength!==f||D.pointLength!==m||D.spotLength!==v||D.rectAreaLength!==g||D.hemiLength!==p||D.numDirectionalShadows!==y||D.numPointShadows!==x||D.numSpotShadows!==_||D.numSpotMaps!==A||D.numLightProbes!==k)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=_,n.spotShadowMap.length=_,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=_+A-w,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=k,D.directionalLength=f,D.pointLength=m,D.spotLength=v,D.rectAreaLength=g,D.hemiLength=p,D.numDirectionalShadows=y,D.numPointShadows=x,D.numSpotShadows=_,D.numSpotMaps=A,D.numLightProbes=k,n.version=Tv++)}function c(l,u){let h=0,d=0,f=0,m=0,v=0;const g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const _=n.directional[h];_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),h++}else if(x.isSpotLight){const _=n.spot[f];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),_.direction.sub(i),_.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const _=n.rectArea[m];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(x.width*.5,0,0),_.halfHeight.set(0,x.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const _=n.point[d];_.position.setFromMatrixPosition(x.matrixWorld),_.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){const _=n.hemi[v];_.direction.setFromMatrixPosition(x.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:n}}function Au(s){const t=new wv(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Rv(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new Au(s),t.set(i,[o])):r>=a.length?(o=new Au(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class kv extends qn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=uf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Cv extends qn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Iv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Lv(s,t,e){let n=new ll;const i=new Jt,r=new Jt,a=new Vt,o=new kv({depthPacking:hf}),c=new Cv,l={},u=e.maxTextureSize,h={[jn]:tn,[tn]:jn,[Ln]:Ln},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:Iv,fragmentShader:Pv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Xe;m.setAttribute("position",new Te(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ve(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jc;let p=this.type;this.render=function(w,k,D){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const b=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Fi),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const L=p!==ui&&this.type===ui,U=p===ui&&this.type!==ui;for(let H=0,O=w.length;H<O;H++){const q=w[H],X=q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;i.copy(X.mapSize);const it=X.getFrameExtents();if(i.multiply(it),r.copy(X.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/it.x),i.x=r.x*it.x,X.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/it.y),i.y=r.y*it.y,X.mapSize.y=r.y)),X.map===null||L===!0||U===!0){const pt=this.type!==ui?{minFilter:Ze,magFilter:Ze}:{};X.map!==null&&X.map.dispose(),X.map=new $n(i.x,i.y,pt),X.map.texture.name=q.name+".shadowMap",X.camera.updateProjectionMatrix()}s.setRenderTarget(X.map),s.clear();const at=X.getViewportCount();for(let pt=0;pt<at;pt++){const At=X.getViewport(pt);a.set(r.x*At.x,r.y*At.y,r.x*At.z,r.y*At.w),P.viewport(a),X.updateMatrices(q,pt),n=X.getFrustum(),_(k,D,X.camera,q,this.type)}X.isPointLightShadow!==!0&&this.type===ui&&y(X,D),X.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(b,S,R)};function y(w,k){const D=t.update(v);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new $n(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(k,null,D,d,v,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(k,null,D,f,v,null)}function x(w,k,D,b){let S=null;const R=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)S=R;else if(S=D.isPointLight===!0?c:o,s.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0){const P=S.uuid,L=k.uuid;let U=l[P];U===void 0&&(U={},l[P]=U);let H=U[L];H===void 0&&(H=S.clone(),U[L]=H,k.addEventListener("dispose",A)),S=H}if(S.visible=k.visible,S.wireframe=k.wireframe,b===ui?S.side=k.shadowSide!==null?k.shadowSide:k.side:S.side=k.shadowSide!==null?k.shadowSide:h[k.side],S.alphaMap=k.alphaMap,S.alphaTest=k.alphaTest,S.map=k.map,S.clipShadows=k.clipShadows,S.clippingPlanes=k.clippingPlanes,S.clipIntersection=k.clipIntersection,S.displacementMap=k.displacementMap,S.displacementScale=k.displacementScale,S.displacementBias=k.displacementBias,S.wireframeLinewidth=k.wireframeLinewidth,S.linewidth=k.linewidth,D.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=s.properties.get(S);P.light=D}return S}function _(w,k,D,b,S){if(w.visible===!1)return;if(w.layers.test(k.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ui)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const L=t.update(w),U=w.material;if(Array.isArray(U)){const H=L.groups;for(let O=0,q=H.length;O<q;O++){const X=H[O],it=U[X.materialIndex];if(it&&it.visible){const at=x(w,it,b,S);w.onBeforeShadow(s,w,k,D,L,at,X),s.renderBufferDirect(D,null,L,at,w,X),w.onAfterShadow(s,w,k,D,L,at,X)}}}else if(U.visible){const H=x(w,U,b,S);w.onBeforeShadow(s,w,k,D,L,H,null),s.renderBufferDirect(D,null,L,H,w,null),w.onAfterShadow(s,w,k,D,L,H,null)}}const P=w.children;for(let L=0,U=P.length;L<U;L++)_(P[L],k,D,b,S)}function A(w){w.target.removeEventListener("dispose",A);for(const D in l){const b=l[D],S=w.target.uuid;S in b&&(b[S].dispose(),delete b[S])}}}const Dv={[rc]:ac,[oc]:uc,[cc]:hc,[Os]:lc,[ac]:rc,[uc]:oc,[hc]:cc,[lc]:Os};function Uv(s,t){function e(){let F=!1;const ut=new Vt;let I=null;const G=new Vt(0,0,0,0);return{setMask:function(j){I!==j&&!F&&(s.colorMask(j,j,j,j),I=j)},setLocked:function(j){F=j},setClear:function(j,rt,Et,ot,yt){yt===!0&&(j*=ot,rt*=ot,Et*=ot),ut.set(j,rt,Et,ot),G.equals(ut)===!1&&(s.clearColor(j,rt,Et,ot),G.copy(ut))},reset:function(){F=!1,I=null,G.set(-1,0,0,0)}}}function n(){let F=!1,ut=!1,I=null,G=null,j=null;return{setReversed:function(rt){if(ut!==rt){const Et=t.get("EXT_clip_control");ut?Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.ZERO_TO_ONE_EXT):Et.clipControlEXT(Et.LOWER_LEFT_EXT,Et.NEGATIVE_ONE_TO_ONE_EXT);const ot=j;j=null,this.setClear(ot)}ut=rt},getReversed:function(){return ut},setTest:function(rt){rt?et(s.DEPTH_TEST):ft(s.DEPTH_TEST)},setMask:function(rt){I!==rt&&!F&&(s.depthMask(rt),I=rt)},setFunc:function(rt){if(ut&&(rt=Dv[rt]),G!==rt){switch(rt){case rc:s.depthFunc(s.NEVER);break;case ac:s.depthFunc(s.ALWAYS);break;case oc:s.depthFunc(s.LESS);break;case Os:s.depthFunc(s.LEQUAL);break;case cc:s.depthFunc(s.EQUAL);break;case lc:s.depthFunc(s.GEQUAL);break;case uc:s.depthFunc(s.GREATER);break;case hc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}G=rt}},setLocked:function(rt){F=rt},setClear:function(rt){j!==rt&&(ut&&(rt=1-rt),s.clearDepth(rt),j=rt)},reset:function(){F=!1,I=null,G=null,j=null,ut=!1}}}function i(){let F=!1,ut=null,I=null,G=null,j=null,rt=null,Et=null,ot=null,yt=null;return{setTest:function(Ut){F||(Ut?et(s.STENCIL_TEST):ft(s.STENCIL_TEST))},setMask:function(Ut){ut!==Ut&&!F&&(s.stencilMask(Ut),ut=Ut)},setFunc:function(Ut,_e,se){(I!==Ut||G!==_e||j!==se)&&(s.stencilFunc(Ut,_e,se),I=Ut,G=_e,j=se)},setOp:function(Ut,_e,se){(rt!==Ut||Et!==_e||ot!==se)&&(s.stencilOp(Ut,_e,se),rt=Ut,Et=_e,ot=se)},setLocked:function(Ut){F=Ut},setClear:function(Ut){yt!==Ut&&(s.clearStencil(Ut),yt=Ut)},reset:function(){F=!1,ut=null,I=null,G=null,j=null,rt=null,Et=null,ot=null,yt=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,A=null,w=null,k=new Ht(0,0,0),D=0,b=!1,S=null,R=null,P=null,L=null,U=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,q=0;const X=s.getParameter(s.VERSION);X.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=q>=1):X.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=q>=2);let it=null,at={};const pt=s.getParameter(s.SCISSOR_BOX),At=s.getParameter(s.VIEWPORT),te=new Vt().fromArray(pt),Z=new Vt().fromArray(At);function nt(F,ut,I,G){const j=new Uint8Array(4),rt=s.createTexture();s.bindTexture(F,rt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Et=0;Et<I;Et++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ut,0,s.RGBA,1,1,G,0,s.RGBA,s.UNSIGNED_BYTE,j):s.texImage2D(ut+Et,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,j);return rt}const Q={};Q[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(s.DEPTH_TEST),a.setFunc(Os),Wt(!1),Xt(Cl),et(s.CULL_FACE),N(Fi);function et(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function ft(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function gt(F,ut){return h[F]!==ut?(s.bindFramebuffer(F,ut),h[F]=ut,F===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ut),F===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ut),!0):!1}function St(F,ut){let I=f,G=!1;if(F){I=d.get(ut),I===void 0&&(I=[],d.set(ut,I));const j=F.textures;if(I.length!==j.length||I[0]!==s.COLOR_ATTACHMENT0){for(let rt=0,Et=j.length;rt<Et;rt++)I[rt]=s.COLOR_ATTACHMENT0+rt;I.length=j.length,G=!0}}else I[0]!==s.BACK&&(I[0]=s.BACK,G=!0);G&&s.drawBuffers(I)}function jt(F){return m!==F?(s.useProgram(F),m=F,!0):!1}const bt={[mi]:s.FUNC_ADD,[Ud]:s.FUNC_SUBTRACT,[_h]:s.FUNC_REVERSE_SUBTRACT};bt[zd]=s.MIN,bt[Nd]=s.MAX;const Ot={[Aa]:s.ZERO,[Di]:s.ONE,[Fd]:s.SRC_COLOR,[Fa]:s.SRC_ALPHA,[Wd]:s.SRC_ALPHA_SATURATE,[Vd]:s.DST_COLOR,[Bd]:s.DST_ALPHA,[Od]:s.ONE_MINUS_SRC_COLOR,[Fs]:s.ONE_MINUS_SRC_ALPHA,[Hd]:s.ONE_MINUS_DST_COLOR,[Gd]:s.ONE_MINUS_DST_ALPHA,[Xd]:s.CONSTANT_COLOR,[Yd]:s.ONE_MINUS_CONSTANT_COLOR,[Kd]:s.CONSTANT_ALPHA,[qd]:s.ONE_MINUS_CONSTANT_ALPHA};function N(F,ut,I,G,j,rt,Et,ot,yt,Ut){if(F===Fi){v===!0&&(ft(s.BLEND),v=!1);return}if(v===!1&&(et(s.BLEND),v=!0),F!==Za){if(F!==g||Ut!==b){if((p!==mi||_!==mi)&&(s.blendEquation(s.FUNC_ADD),p=mi,_=mi),Ut)switch(F){case Ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Il:s.blendFunc(s.ONE,s.ONE);break;case Pl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ll:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case Ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Il:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Pl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ll:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}y=null,x=null,A=null,w=null,k.set(0,0,0),D=0,g=F,b=Ut}return}j=j||ut,rt=rt||I,Et=Et||G,(ut!==p||j!==_)&&(s.blendEquationSeparate(bt[ut],bt[j]),p=ut,_=j),(I!==y||G!==x||rt!==A||Et!==w)&&(s.blendFuncSeparate(Ot[I],Ot[G],Ot[rt],Ot[Et]),y=I,x=G,A=rt,w=Et),(ot.equals(k)===!1||yt!==D)&&(s.blendColor(ot.r,ot.g,ot.b,yt),k.copy(ot),D=yt),g=F,b=!1}function Re(F,ut){F.side===Ln?ft(s.CULL_FACE):et(s.CULL_FACE);let I=F.side===tn;ut&&(I=!I),Wt(I),F.blending===Ps&&F.transparent===!1?N(Fi):N(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const G=F.stencilWrite;o.setTest(G),G&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Lt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):ft(s.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(F){S!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),S=F)}function Xt(F){F!==Pd?(et(s.CULL_FACE),F!==R&&(F===Cl?s.cullFace(s.BACK):F===Ld?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ft(s.CULL_FACE),R=F}function Ct(F){F!==P&&(O&&s.lineWidth(F),P=F)}function Lt(F,ut,I){F?(et(s.POLYGON_OFFSET_FILL),(L!==ut||U!==I)&&(s.polygonOffset(ut,I),L=ut,U=I)):ft(s.POLYGON_OFFSET_FILL)}function Pt(F){F?et(s.SCISSOR_TEST):ft(s.SCISSOR_TEST)}function C(F){F===void 0&&(F=s.TEXTURE0+H-1),it!==F&&(s.activeTexture(F),it=F)}function E(F,ut,I){I===void 0&&(it===null?I=s.TEXTURE0+H-1:I=it);let G=at[I];G===void 0&&(G={type:void 0,texture:void 0},at[I]=G),(G.type!==F||G.texture!==ut)&&(it!==I&&(s.activeTexture(I),it=I),s.bindTexture(F,ut||Q[F]),G.type=F,G.texture=ut)}function W(){const F=at[it];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function vt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Zt(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function st(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function _t(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Dt(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ft(F){te.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),te.copy(F))}function xt(F){Z.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Z.copy(F))}function $t(F,ut){let I=l.get(ut);I===void 0&&(I=new WeakMap,l.set(ut,I));let G=I.get(F);G===void 0&&(G=s.getUniformBlockIndex(ut,F.name),I.set(F,G))}function Bt(F,ut){const G=l.get(ut).get(F);c.get(ut)!==G&&(s.uniformBlockBinding(ut,G,F.__bindingPointIndex),c.set(ut,G))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},it=null,at={},h={},d=new WeakMap,f=[],m=null,v=!1,g=null,p=null,y=null,x=null,_=null,A=null,w=null,k=new Ht(0,0,0),D=0,b=!1,S=null,R=null,P=null,L=null,U=null,te.set(0,0,s.canvas.width,s.canvas.height),Z.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:ft,bindFramebuffer:gt,drawBuffers:St,useProgram:jt,setBlending:N,setMaterial:Re,setFlipSided:Wt,setCullFace:Xt,setLineWidth:Ct,setPolygonOffset:Lt,setScissorTest:Pt,activeTexture:C,bindTexture:E,unbindTexture:W,compressedTexImage2D:J,compressedTexImage3D:tt,texImage2D:_t,texImage3D:Dt,updateUBOMapping:$t,uniformBlockBinding:Bt,texStorage2D:Zt,texStorage3D:st,texSubImage2D:$,texSubImage3D:Tt,compressedTexSubImage2D:lt,compressedTexSubImage3D:vt,scissor:Ft,viewport:xt,reset:le}}function wu(s,t,e,n){const i=zv(n);switch(e){case Th:return s*t;case wh:return s*t;case Rh:return s*t*2;case nl:return s*t/i.components*i.byteLength;case il:return s*t/i.components*i.byteLength;case kh:return s*t*2/i.components*i.byteLength;case sl:return s*t*2/i.components*i.byteLength;case Ah:return s*t*3/i.components*i.byteLength;case gn:return s*t*4/i.components*i.byteLength;case rl:return s*t*4/i.components*i.byteLength;case Ra:case ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ca:case Ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mc:case vc:return Math.max(s,16)*Math.max(t,8)/4;case pc:case gc:return Math.max(s,8)*Math.max(t,8)/2;case _c:case xc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Sc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case bc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Tc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ac:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Rc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case kc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Pc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Lc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Dc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Pa:case Uc:case zc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case Ch:case Nc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Fc:case Oc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function zv(s){switch(s){case Zn:case Sh:return{byteLength:1,components:1};case Ar:case bh:case os:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case as:case Qc:case Nn:return{byteLength:4,components:1};case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Nv(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Jt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(C,E){return f?new OffscreenCanvas(C,E):Cr("canvas")}function v(C,E,W){let J=1;const tt=Pt(C);if((tt.width>W||tt.height>W)&&(J=W/Math.max(tt.width,tt.height)),J<1)if(typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&C instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&C instanceof ImageBitmap||typeof VideoFrame<"u"&&C instanceof VideoFrame){const $=Math.floor(J*tt.width),Tt=Math.floor(J*tt.height);h===void 0&&(h=m($,Tt));const lt=E?m($,Tt):h;return lt.width=$,lt.height=Tt,lt.getContext("2d").drawImage(C,0,0,$,Tt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+$+"x"+Tt+")."),lt}else return"data"in C&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),C;return C}function g(C){return C.generateMipmaps}function p(C){s.generateMipmap(C)}function y(C){return C.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:C.isWebGL3DRenderTarget?s.TEXTURE_3D:C.isWebGLArrayRenderTarget||C.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(C,E,W,J,tt=!1){if(C!==null){if(s[C]!==void 0)return s[C];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+C+"'")}let $=E;if(E===s.RED&&(W===s.FLOAT&&($=s.R32F),W===s.HALF_FLOAT&&($=s.R16F),W===s.UNSIGNED_BYTE&&($=s.R8)),E===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.R8UI),W===s.UNSIGNED_SHORT&&($=s.R16UI),W===s.UNSIGNED_INT&&($=s.R32UI),W===s.BYTE&&($=s.R8I),W===s.SHORT&&($=s.R16I),W===s.INT&&($=s.R32I)),E===s.RG&&(W===s.FLOAT&&($=s.RG32F),W===s.HALF_FLOAT&&($=s.RG16F),W===s.UNSIGNED_BYTE&&($=s.RG8)),E===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.RG8UI),W===s.UNSIGNED_SHORT&&($=s.RG16UI),W===s.UNSIGNED_INT&&($=s.RG32UI),W===s.BYTE&&($=s.RG8I),W===s.SHORT&&($=s.RG16I),W===s.INT&&($=s.RG32I)),E===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.RGB8UI),W===s.UNSIGNED_SHORT&&($=s.RGB16UI),W===s.UNSIGNED_INT&&($=s.RGB32UI),W===s.BYTE&&($=s.RGB8I),W===s.SHORT&&($=s.RGB16I),W===s.INT&&($=s.RGB32I)),E===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&($=s.RGBA8UI),W===s.UNSIGNED_SHORT&&($=s.RGBA16UI),W===s.UNSIGNED_INT&&($=s.RGBA32UI),W===s.BYTE&&($=s.RGBA8I),W===s.SHORT&&($=s.RGBA16I),W===s.INT&&($=s.RGBA32I)),E===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&($=s.RGB9_E5),E===s.RGBA){const Tt=tt?Ja:ne.getTransfer(J);W===s.FLOAT&&($=s.RGBA32F),W===s.HALF_FLOAT&&($=s.RGBA16F),W===s.UNSIGNED_BYTE&&($=Tt===he?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&($=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&($=s.RGB5_A1)}return($===s.R16F||$===s.R32F||$===s.RG16F||$===s.RG32F||$===s.RGBA16F||$===s.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function _(C,E){let W;return C?E===null||E===as||E===Vs?W=s.DEPTH24_STENCIL8:E===Nn?W=s.DEPTH32F_STENCIL8:E===Ar&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===as||E===Vs?W=s.DEPTH_COMPONENT24:E===Nn?W=s.DEPTH_COMPONENT32F:E===Ar&&(W=s.DEPTH_COMPONENT16),W}function A(C,E){return g(C)===!0||C.isFramebufferTexture&&C.minFilter!==Ze&&C.minFilter!==Fe?Math.log2(Math.max(E.width,E.height))+1:C.mipmaps!==void 0&&C.mipmaps.length>0?C.mipmaps.length:C.isCompressedTexture&&Array.isArray(C.image)?E.mipmaps.length:1}function w(C){const E=C.target;E.removeEventListener("dispose",w),D(E),E.isVideoTexture&&u.delete(E)}function k(C){const E=C.target;E.removeEventListener("dispose",k),S(E)}function D(C){const E=n.get(C);if(E.__webglInit===void 0)return;const W=C.source,J=d.get(W);if(J){const tt=J[E.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&b(C),Object.keys(J).length===0&&d.delete(W)}n.remove(C)}function b(C){const E=n.get(C);s.deleteTexture(E.__webglTexture);const W=C.source,J=d.get(W);delete J[E.__cacheKey],a.memory.textures--}function S(C){const E=n.get(C);if(C.depthTexture&&(C.depthTexture.dispose(),n.remove(C.depthTexture)),C.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(E.__webglFramebuffer[J]))for(let tt=0;tt<E.__webglFramebuffer[J].length;tt++)s.deleteFramebuffer(E.__webglFramebuffer[J][tt]);else s.deleteFramebuffer(E.__webglFramebuffer[J]);E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer[J])}else{if(Array.isArray(E.__webglFramebuffer))for(let J=0;J<E.__webglFramebuffer.length;J++)s.deleteFramebuffer(E.__webglFramebuffer[J]);else s.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&s.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&s.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let J=0;J<E.__webglColorRenderbuffer.length;J++)E.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(E.__webglColorRenderbuffer[J]);E.__webglDepthRenderbuffer&&s.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const W=C.textures;for(let J=0,tt=W.length;J<tt;J++){const $=n.get(W[J]);$.__webglTexture&&(s.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(W[J])}n.remove(C)}let R=0;function P(){R=0}function L(){const C=R;return C>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+C+" texture units while this GPU supports only "+i.maxTextures),R+=1,C}function U(C){const E=[];return E.push(C.wrapS),E.push(C.wrapT),E.push(C.wrapR||0),E.push(C.magFilter),E.push(C.minFilter),E.push(C.anisotropy),E.push(C.internalFormat),E.push(C.format),E.push(C.type),E.push(C.generateMipmaps),E.push(C.premultiplyAlpha),E.push(C.flipY),E.push(C.unpackAlignment),E.push(C.colorSpace),E.join()}function H(C,E){const W=n.get(C);if(C.isVideoTexture&&Ct(C),C.isRenderTargetTexture===!1&&C.version>0&&W.__version!==C.version){const J=C.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(W,C,E);return}}e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+E)}function O(C,E){const W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,E);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+E)}function q(C,E){const W=n.get(C);if(C.version>0&&W.__version!==C.version){Z(W,C,E);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+E)}function X(C,E){const W=n.get(C);if(C.version>0&&W.__version!==C.version){nt(W,C,E);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+E)}const it={[rs]:s.REPEAT,[gi]:s.CLAMP_TO_EDGE,[Oa]:s.MIRRORED_REPEAT},at={[Ze]:s.NEAREST,[Mh]:s.NEAREST_MIPMAP_NEAREST,[_r]:s.NEAREST_MIPMAP_LINEAR,[Fe]:s.LINEAR,[wa]:s.LINEAR_MIPMAP_NEAREST,[Kn]:s.LINEAR_MIPMAP_LINEAR},pt={[ff]:s.NEVER,[xf]:s.ALWAYS,[pf]:s.LESS,[Dh]:s.LEQUAL,[mf]:s.EQUAL,[_f]:s.GEQUAL,[gf]:s.GREATER,[vf]:s.NOTEQUAL};function At(C,E){if(E.type===Nn&&t.has("OES_texture_float_linear")===!1&&(E.magFilter===Fe||E.magFilter===wa||E.magFilter===_r||E.magFilter===Kn||E.minFilter===Fe||E.minFilter===wa||E.minFilter===_r||E.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(C,s.TEXTURE_WRAP_S,it[E.wrapS]),s.texParameteri(C,s.TEXTURE_WRAP_T,it[E.wrapT]),(C===s.TEXTURE_3D||C===s.TEXTURE_2D_ARRAY)&&s.texParameteri(C,s.TEXTURE_WRAP_R,it[E.wrapR]),s.texParameteri(C,s.TEXTURE_MAG_FILTER,at[E.magFilter]),s.texParameteri(C,s.TEXTURE_MIN_FILTER,at[E.minFilter]),E.compareFunction&&(s.texParameteri(C,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(C,s.TEXTURE_COMPARE_FUNC,pt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Ze||E.minFilter!==_r&&E.minFilter!==Kn||E.type===Nn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(C,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function te(C,E){let W=!1;C.__webglInit===void 0&&(C.__webglInit=!0,E.addEventListener("dispose",w));const J=E.source;let tt=d.get(J);tt===void 0&&(tt={},d.set(J,tt));const $=U(E);if($!==C.__cacheKey){tt[$]===void 0&&(tt[$]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,W=!0),tt[$].usedTimes++;const Tt=tt[C.__cacheKey];Tt!==void 0&&(tt[C.__cacheKey].usedTimes--,Tt.usedTimes===0&&b(E)),C.__cacheKey=$,C.__webglTexture=tt[$].texture}return W}function Z(C,E,W){let J=s.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(J=s.TEXTURE_2D_ARRAY),E.isData3DTexture&&(J=s.TEXTURE_3D);const tt=te(C,E),$=E.source;e.bindTexture(J,C.__webglTexture,s.TEXTURE0+W);const Tt=n.get($);if($.version!==Tt.__version||tt===!0){e.activeTexture(s.TEXTURE0+W);const lt=ne.getPrimaries(ne.workingColorSpace),vt=E.colorSpace===Yn?null:ne.getPrimaries(E.colorSpace),Zt=E.colorSpace===Yn||lt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let st=v(E.image,!1,i.maxTextureSize);st=Lt(E,st);const _t=r.convert(E.format,E.colorSpace),Dt=r.convert(E.type);let Ft=x(E.internalFormat,_t,Dt,E.colorSpace,E.isVideoTexture);At(J,E);let xt;const $t=E.mipmaps,Bt=E.isVideoTexture!==!0,le=Tt.__version===void 0||tt===!0,F=$.dataReady,ut=A(E,st);if(E.isDepthTexture)Ft=_(E.format===Hs,E.type),le&&(Bt?e.texStorage2D(s.TEXTURE_2D,1,Ft,st.width,st.height):e.texImage2D(s.TEXTURE_2D,0,Ft,st.width,st.height,0,_t,Dt,null));else if(E.isDataTexture)if($t.length>0){Bt&&le&&e.texStorage2D(s.TEXTURE_2D,ut,Ft,$t[0].width,$t[0].height);for(let I=0,G=$t.length;I<G;I++)xt=$t[I],Bt?F&&e.texSubImage2D(s.TEXTURE_2D,I,0,0,xt.width,xt.height,_t,Dt,xt.data):e.texImage2D(s.TEXTURE_2D,I,Ft,xt.width,xt.height,0,_t,Dt,xt.data);E.generateMipmaps=!1}else Bt?(le&&e.texStorage2D(s.TEXTURE_2D,ut,Ft,st.width,st.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st.width,st.height,_t,Dt,st.data)):e.texImage2D(s.TEXTURE_2D,0,Ft,st.width,st.height,0,_t,Dt,st.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Bt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ft,$t[0].width,$t[0].height,st.depth);for(let I=0,G=$t.length;I<G;I++)if(xt=$t[I],E.format!==gn)if(_t!==null)if(Bt){if(F)if(E.layerUpdates.size>0){const j=wu(xt.width,xt.height,E.format,E.type);for(const rt of E.layerUpdates){const Et=xt.data.subarray(rt*j/xt.data.BYTES_PER_ELEMENT,(rt+1)*j/xt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,I,0,0,rt,xt.width,xt.height,1,_t,Et)}E.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,I,0,0,0,xt.width,xt.height,st.depth,_t,xt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,I,Ft,xt.width,xt.height,st.depth,0,xt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,I,0,0,0,xt.width,xt.height,st.depth,_t,Dt,xt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,I,Ft,xt.width,xt.height,st.depth,0,_t,Dt,xt.data)}else{Bt&&le&&e.texStorage2D(s.TEXTURE_2D,ut,Ft,$t[0].width,$t[0].height);for(let I=0,G=$t.length;I<G;I++)xt=$t[I],E.format!==gn?_t!==null?Bt?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,I,0,0,xt.width,xt.height,_t,xt.data):e.compressedTexImage2D(s.TEXTURE_2D,I,Ft,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?F&&e.texSubImage2D(s.TEXTURE_2D,I,0,0,xt.width,xt.height,_t,Dt,xt.data):e.texImage2D(s.TEXTURE_2D,I,Ft,xt.width,xt.height,0,_t,Dt,xt.data)}else if(E.isDataArrayTexture)if(Bt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ut,Ft,st.width,st.height,st.depth),F)if(E.layerUpdates.size>0){const I=wu(st.width,st.height,E.format,E.type);for(const G of E.layerUpdates){const j=st.data.subarray(G*I/st.data.BYTES_PER_ELEMENT,(G+1)*I/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,G,st.width,st.height,1,_t,Dt,j)}E.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,_t,Dt,st.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ft,st.width,st.height,st.depth,0,_t,Dt,st.data);else if(E.isData3DTexture)Bt?(le&&e.texStorage3D(s.TEXTURE_3D,ut,Ft,st.width,st.height,st.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,_t,Dt,st.data)):e.texImage3D(s.TEXTURE_3D,0,Ft,st.width,st.height,st.depth,0,_t,Dt,st.data);else if(E.isFramebufferTexture){if(le)if(Bt)e.texStorage2D(s.TEXTURE_2D,ut,Ft,st.width,st.height);else{let I=st.width,G=st.height;for(let j=0;j<ut;j++)e.texImage2D(s.TEXTURE_2D,j,Ft,I,G,0,_t,Dt,null),I>>=1,G>>=1}}else if($t.length>0){if(Bt&&le){const I=Pt($t[0]);e.texStorage2D(s.TEXTURE_2D,ut,Ft,I.width,I.height)}for(let I=0,G=$t.length;I<G;I++)xt=$t[I],Bt?F&&e.texSubImage2D(s.TEXTURE_2D,I,0,0,_t,Dt,xt):e.texImage2D(s.TEXTURE_2D,I,Ft,_t,Dt,xt);E.generateMipmaps=!1}else if(Bt){if(le){const I=Pt(st);e.texStorage2D(s.TEXTURE_2D,ut,Ft,I.width,I.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,_t,Dt,st)}else e.texImage2D(s.TEXTURE_2D,0,Ft,_t,Dt,st);g(E)&&p(J),Tt.__version=$.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function nt(C,E,W){if(E.image.length!==6)return;const J=te(C,E),tt=E.source;e.bindTexture(s.TEXTURE_CUBE_MAP,C.__webglTexture,s.TEXTURE0+W);const $=n.get(tt);if(tt.version!==$.__version||J===!0){e.activeTexture(s.TEXTURE0+W);const Tt=ne.getPrimaries(ne.workingColorSpace),lt=E.colorSpace===Yn?null:ne.getPrimaries(E.colorSpace),vt=E.colorSpace===Yn||Tt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,E.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,E.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);const Zt=E.isCompressedTexture||E.image[0].isCompressedTexture,st=E.image[0]&&E.image[0].isDataTexture,_t=[];for(let G=0;G<6;G++)!Zt&&!st?_t[G]=v(E.image[G],!0,i.maxCubemapSize):_t[G]=st?E.image[G].image:E.image[G],_t[G]=Lt(E,_t[G]);const Dt=_t[0],Ft=r.convert(E.format,E.colorSpace),xt=r.convert(E.type),$t=x(E.internalFormat,Ft,xt,E.colorSpace),Bt=E.isVideoTexture!==!0,le=$.__version===void 0||J===!0,F=tt.dataReady;let ut=A(E,Dt);At(s.TEXTURE_CUBE_MAP,E);let I;if(Zt){Bt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,$t,Dt.width,Dt.height);for(let G=0;G<6;G++){I=_t[G].mipmaps;for(let j=0;j<I.length;j++){const rt=I[j];E.format!==gn?Ft!==null?Bt?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,j,0,0,rt.width,rt.height,Ft,rt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,j,$t,rt.width,rt.height,0,rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Bt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,j,0,0,rt.width,rt.height,Ft,xt,rt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,j,$t,rt.width,rt.height,0,Ft,xt,rt.data)}}}else{if(I=E.mipmaps,Bt&&le){I.length>0&&ut++;const G=Pt(_t[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ut,$t,G.width,G.height)}for(let G=0;G<6;G++)if(st){Bt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,_t[G].width,_t[G].height,Ft,xt,_t[G].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,$t,_t[G].width,_t[G].height,0,Ft,xt,_t[G].data);for(let j=0;j<I.length;j++){const Et=I[j].image[G].image;Bt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,j+1,0,0,Et.width,Et.height,Ft,xt,Et.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,j+1,$t,Et.width,Et.height,0,Ft,xt,Et.data)}}else{Bt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,0,0,Ft,xt,_t[G]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,0,$t,Ft,xt,_t[G]);for(let j=0;j<I.length;j++){const rt=I[j];Bt?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,j+1,0,0,Ft,xt,rt.image[G]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+G,j+1,$t,Ft,xt,rt.image[G])}}}g(E)&&p(s.TEXTURE_CUBE_MAP),$.__version=tt.version,E.onUpdate&&E.onUpdate(E)}C.__version=E.version}function Q(C,E,W,J,tt,$){const Tt=r.convert(W.format,W.colorSpace),lt=r.convert(W.type),vt=x(W.internalFormat,Tt,lt,W.colorSpace),Zt=n.get(E),st=n.get(W);if(st.__renderTarget=E,!Zt.__hasExternalTextures){const _t=Math.max(1,E.width>>$),Dt=Math.max(1,E.height>>$);tt===s.TEXTURE_3D||tt===s.TEXTURE_2D_ARRAY?e.texImage3D(tt,$,vt,_t,Dt,E.depth,0,Tt,lt,null):e.texImage2D(tt,$,vt,_t,Dt,0,Tt,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,C),Xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,J,tt,st.__webglTexture,0,Wt(E)):(tt===s.TEXTURE_2D||tt>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,J,tt,st.__webglTexture,$),e.bindFramebuffer(s.FRAMEBUFFER,null)}function et(C,E,W){if(s.bindRenderbuffer(s.RENDERBUFFER,C),E.depthBuffer){const J=E.depthTexture,tt=J&&J.isDepthTexture?J.type:null,$=_(E.stencilBuffer,tt),Tt=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=Wt(E);Xt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,$,E.width,E.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,$,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,$,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Tt,s.RENDERBUFFER,C)}else{const J=E.textures;for(let tt=0;tt<J.length;tt++){const $=J[tt],Tt=r.convert($.format,$.colorSpace),lt=r.convert($.type),vt=x($.internalFormat,Tt,lt,$.colorSpace),Zt=Wt(E);W&&Xt(E)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,vt,E.width,E.height):Xt(E)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,vt,E.width,E.height):s.renderbufferStorage(s.RENDERBUFFER,vt,E.width,E.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ft(C,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,C),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const J=n.get(E.depthTexture);J.__renderTarget=E,(!J.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),H(E.depthTexture,0);const tt=J.__webglTexture,$=Wt(E);if(E.depthTexture.format===Ls)Xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,tt,0);else if(E.depthTexture.format===Hs)Xt(E)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,tt,0);else throw new Error("Unknown depthTexture format")}function gt(C){const E=n.get(C),W=C.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==C.depthTexture){const J=C.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),J){const tt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,J.removeEventListener("dispose",tt)};J.addEventListener("dispose",tt),E.__depthDisposeCallback=tt}E.__boundDepthTexture=J}if(C.depthTexture&&!E.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");ft(E.__webglFramebuffer,C)}else if(W){E.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer[J]),E.__webglDepthbuffer[J]===void 0)E.__webglDepthbuffer[J]=s.createRenderbuffer(),et(E.__webglDepthbuffer[J],C,!1);else{const tt=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,$=E.__webglDepthbuffer[J];s.bindRenderbuffer(s.RENDERBUFFER,$),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,$)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=s.createRenderbuffer(),et(E.__webglDepthbuffer,C,!1);else{const J=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,tt=E.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,tt),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,tt)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function St(C,E,W){const J=n.get(C);E!==void 0&&Q(J.__webglFramebuffer,C,C.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&gt(C)}function jt(C){const E=C.texture,W=n.get(C),J=n.get(E);C.addEventListener("dispose",k);const tt=C.textures,$=C.isWebGLCubeRenderTarget===!0,Tt=tt.length>1;if(Tt||(J.__webglTexture===void 0&&(J.__webglTexture=s.createTexture()),J.__version=E.version,a.memory.textures++),$){W.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer[lt]=[];for(let vt=0;vt<E.mipmaps.length;vt++)W.__webglFramebuffer[lt][vt]=s.createFramebuffer()}else W.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){W.__webglFramebuffer=[];for(let lt=0;lt<E.mipmaps.length;lt++)W.__webglFramebuffer[lt]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Tt)for(let lt=0,vt=tt.length;lt<vt;lt++){const Zt=n.get(tt[lt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),a.memory.textures++)}if(C.samples>0&&Xt(C)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let lt=0;lt<tt.length;lt++){const vt=tt[lt];W.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[lt]);const Zt=r.convert(vt.format,vt.colorSpace),st=r.convert(vt.type),_t=x(vt.internalFormat,Zt,st,vt.colorSpace,C.isXRRenderTarget===!0),Dt=Wt(C);s.renderbufferStorageMultisample(s.RENDERBUFFER,Dt,_t,C.width,C.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,W.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),C.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),et(W.__webglDepthRenderbuffer,C,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){e.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture),At(s.TEXTURE_CUBE_MAP,E);for(let lt=0;lt<6;lt++)if(E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)Q(W.__webglFramebuffer[lt][vt],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,vt);else Q(W.__webglFramebuffer[lt],C,E,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(E)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Tt){for(let lt=0,vt=tt.length;lt<vt;lt++){const Zt=tt[lt],st=n.get(Zt);e.bindTexture(s.TEXTURE_2D,st.__webglTexture),At(s.TEXTURE_2D,Zt),Q(W.__webglFramebuffer,C,Zt,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),g(Zt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((C.isWebGL3DRenderTarget||C.isWebGLArrayRenderTarget)&&(lt=C.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,J.__webglTexture),At(lt,E),E.mipmaps&&E.mipmaps.length>0)for(let vt=0;vt<E.mipmaps.length;vt++)Q(W.__webglFramebuffer[vt],C,E,s.COLOR_ATTACHMENT0,lt,vt);else Q(W.__webglFramebuffer,C,E,s.COLOR_ATTACHMENT0,lt,0);g(E)&&p(lt),e.unbindTexture()}C.depthBuffer&&gt(C)}function bt(C){const E=C.textures;for(let W=0,J=E.length;W<J;W++){const tt=E[W];if(g(tt)){const $=y(C),Tt=n.get(tt).__webglTexture;e.bindTexture($,Tt),p($),e.unbindTexture()}}}const Ot=[],N=[];function Re(C){if(C.samples>0){if(Xt(C)===!1){const E=C.textures,W=C.width,J=C.height;let tt=s.COLOR_BUFFER_BIT;const $=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Tt=n.get(C),lt=E.length>1;if(lt)for(let vt=0;vt<E.length;vt++)e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglFramebuffer);for(let vt=0;vt<E.length;vt++){if(C.resolveDepthBuffer&&(C.depthBuffer&&(tt|=s.DEPTH_BUFFER_BIT),C.stencilBuffer&&C.resolveStencilBuffer&&(tt|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);const Zt=n.get(E[vt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,W,J,0,0,W,J,tt,s.NEAREST),c===!0&&(Ot.length=0,N.length=0,Ot.push(s.COLOR_ATTACHMENT0+vt),C.depthBuffer&&C.resolveDepthBuffer===!1&&(Ot.push($),N.push($),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,N)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let vt=0;vt<E.length;vt++){e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,Tt.__webglColorRenderbuffer[vt]);const Zt=n.get(E[vt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Tt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Tt.__webglMultisampledFramebuffer)}else if(C.depthBuffer&&C.resolveDepthBuffer===!1&&c){const E=C.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[E])}}}function Wt(C){return Math.min(i.maxSamples,C.samples)}function Xt(C){const E=n.get(C);return C.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function Ct(C){const E=a.render.frame;u.get(C)!==E&&(u.set(C,E),C.update())}function Lt(C,E){const W=C.colorSpace,J=C.format,tt=C.type;return C.isCompressedTexture===!0||C.isVideoTexture===!0||W!==en&&W!==Yn&&(ne.getTransfer(W)===he?(J!==gn||tt!==Zn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),E}function Pt(C){return typeof HTMLImageElement<"u"&&C instanceof HTMLImageElement?(l.width=C.naturalWidth||C.width,l.height=C.naturalHeight||C.height):typeof VideoFrame<"u"&&C instanceof VideoFrame?(l.width=C.displayWidth,l.height=C.displayHeight):(l.width=C.width,l.height=C.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=P,this.setTexture2D=H,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=X,this.rebindTextures=St,this.setupRenderTarget=jt,this.updateRenderTargetMipmap=bt,this.updateMultisampleRenderTarget=Re,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Xt}function Fv(s,t){function e(n,i=Yn){let r;const a=ne.getTransfer(i);if(n===Zn)return s.UNSIGNED_BYTE;if(n===tl)return s.UNSIGNED_SHORT_4_4_4_4;if(n===el)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Sh)return s.BYTE;if(n===bh)return s.SHORT;if(n===Ar)return s.UNSIGNED_SHORT;if(n===Qc)return s.INT;if(n===as)return s.UNSIGNED_INT;if(n===Nn)return s.FLOAT;if(n===os)return s.HALF_FLOAT;if(n===Th)return s.ALPHA;if(n===Ah)return s.RGB;if(n===gn)return s.RGBA;if(n===wh)return s.LUMINANCE;if(n===Rh)return s.LUMINANCE_ALPHA;if(n===Ls)return s.DEPTH_COMPONENT;if(n===Hs)return s.DEPTH_STENCIL;if(n===nl)return s.RED;if(n===il)return s.RED_INTEGER;if(n===kh)return s.RG;if(n===sl)return s.RG_INTEGER;if(n===rl)return s.RGBA_INTEGER;if(n===Ra||n===ka||n===Ca||n===Ia)if(a===he)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===pc||n===mc||n===gc||n===vc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_c||n===xc||n===yc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_c||n===xc)return a===he?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mc||n===Sc||n===bc||n===Ec||n===Tc||n===Ac||n===wc||n===Rc||n===kc||n===Cc||n===Ic||n===Pc||n===Lc||n===Dc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ec)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ac)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===wc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Rc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===kc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Lc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dc)return a===he?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pa||n===Uc||n===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Pa)return a===he?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ch||n===Nc||n===Fc||n===Oc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Pa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Oc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Ov extends Qe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Se extends Ae{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bv={type:"move"};class Do{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Se,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Se,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Se,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const v of t.hand.values()){const g=e.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bv)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Se;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Vv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Hv{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Be,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new on({vertexShader:Gv,fragmentShader:Vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new Ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Wv extends cs{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null;const v=new Hv,g=e.getContextAttributes();let p=null,y=null;const x=[],_=[],A=new Jt;let w=null;const k=new Qe;k.viewport=new Vt;const D=new Qe;D.viewport=new Vt;const b=[k,D],S=new Ov;let R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let nt=x[Z];return nt===void 0&&(nt=new Do,x[Z]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Z){let nt=x[Z];return nt===void 0&&(nt=new Do,x[Z]=nt),nt.getGripSpace()},this.getHand=function(Z){let nt=x[Z];return nt===void 0&&(nt=new Do,x[Z]=nt),nt.getHandSpace()};function L(Z){const nt=_.indexOf(Z.inputSource);if(nt===-1)return;const Q=x[nt];Q!==void 0&&(Q.update(Z.inputSource,Z.frame,l||a),Q.dispatchEvent({type:Z.type,data:Z.inputSource}))}function U(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",U),i.removeEventListener("inputsourceschange",H);for(let Z=0;Z<x.length;Z++){const nt=_[Z];nt!==null&&(_[Z]=null,x[Z].disconnect(nt))}R=null,P=null,v.reset(),t.setRenderTarget(p),f=null,d=null,h=null,i=null,y=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Z){if(i=Z,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",U),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(A),i.renderState.layers===void 0){const nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new $n(f.framebufferWidth,f.framebufferHeight,{format:gn,type:Zn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,Q=null,et=null;g.depth&&(et=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Hs:Ls,Q=g.stencil?Vs:as);const ft={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};h=new XRWebGLBinding(i,e),d=h.createProjectionLayer(ft),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),y=new $n(d.textureWidth,d.textureHeight,{format:gn,type:Zn,depthTexture:new hl(d.textureWidth,d.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),te.setContext(i),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function H(Z){for(let nt=0;nt<Z.removed.length;nt++){const Q=Z.removed[nt],et=_.indexOf(Q);et>=0&&(_[et]=null,x[et].disconnect(Q))}for(let nt=0;nt<Z.added.length;nt++){const Q=Z.added[nt];let et=_.indexOf(Q);if(et===-1){for(let gt=0;gt<x.length;gt++)if(gt>=_.length){_.push(Q),et=gt;break}else if(_[gt]===null){_[gt]=Q,et=gt;break}if(et===-1)break}const ft=x[et];ft&&ft.connect(Q)}}const O=new z,q=new z;function X(Z,nt,Q){O.setFromMatrixPosition(nt.matrixWorld),q.setFromMatrixPosition(Q.matrixWorld);const et=O.distanceTo(q),ft=nt.projectionMatrix.elements,gt=Q.projectionMatrix.elements,St=ft[14]/(ft[10]-1),jt=ft[14]/(ft[10]+1),bt=(ft[9]+1)/ft[5],Ot=(ft[9]-1)/ft[5],N=(ft[8]-1)/ft[0],Re=(gt[8]+1)/gt[0],Wt=St*N,Xt=St*Re,Ct=et/(-N+Re),Lt=Ct*-N;if(nt.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(Lt),Z.translateZ(Ct),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),ft[10]===-1)Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Pt=St+Ct,C=jt+Ct,E=Wt-Lt,W=Xt+(et-Lt),J=bt*jt/C*Pt,tt=Ot*jt/C*Pt;Z.projectionMatrix.makePerspective(E,W,J,tt,Pt,C),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function it(Z,nt){nt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(nt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(i===null)return;let nt=Z.near,Q=Z.far;v.texture!==null&&(v.depthNear>0&&(nt=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),S.near=D.near=k.near=nt,S.far=D.far=k.far=Q,(R!==S.near||P!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,P=S.far),k.layers.mask=Z.layers.mask|2,D.layers.mask=Z.layers.mask|4,S.layers.mask=k.layers.mask|D.layers.mask;const et=Z.parent,ft=S.cameras;it(S,et);for(let gt=0;gt<ft.length;gt++)it(ft[gt],et);ft.length===2?X(S,k,D):S.projectionMatrix.copy(k.projectionMatrix),at(Z,S,et)};function at(Z,nt,Q){Q===null?Z.matrix.copy(nt.matrixWorld):(Z.matrix.copy(Q.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(nt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(nt.projectionMatrix),Z.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ws*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(S)};let pt=null;function At(Z,nt){if(u=nt.getViewerPose(l||a),m=nt,u!==null){const Q=u.views;f!==null&&(t.setRenderTargetFramebuffer(y,f.framebuffer),t.setRenderTarget(y));let et=!1;Q.length!==S.cameras.length&&(S.cameras.length=0,et=!0);for(let gt=0;gt<Q.length;gt++){const St=Q[gt];let jt=null;if(f!==null)jt=f.getViewport(St);else{const Ot=h.getViewSubImage(d,St);jt=Ot.viewport,gt===0&&(t.setRenderTargetTextures(y,Ot.colorTexture,d.ignoreDepthValues?void 0:Ot.depthStencilTexture),t.setRenderTarget(y))}let bt=b[gt];bt===void 0&&(bt=new Qe,bt.layers.enable(gt),bt.viewport=new Vt,b[gt]=bt),bt.matrix.fromArray(St.transform.matrix),bt.matrix.decompose(bt.position,bt.quaternion,bt.scale),bt.projectionMatrix.fromArray(St.projectionMatrix),bt.projectionMatrixInverse.copy(bt.projectionMatrix).invert(),bt.viewport.set(jt.x,jt.y,jt.width,jt.height),gt===0&&(S.matrix.copy(bt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),et===!0&&S.cameras.push(bt)}const ft=i.enabledFeatures;if(ft&&ft.includes("depth-sensing")){const gt=h.getDepthInformation(Q[0]);gt&&gt.isValid&&gt.texture&&v.init(t,gt,i.renderState)}}for(let Q=0;Q<x.length;Q++){const et=_[Q],ft=x[Q];et!==null&&ft!==void 0&&ft.update(et,nt,l||a)}pt&&pt(Z,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}const te=new Wh;te.setAnimationLoop(At),this.setAnimationLoop=function(Z){pt=Z},this.dispose=function(){}}}const Xi=new Jn,Xv=new Nt;function Yv(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Vh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,_=y.envMapRotation;x&&(g.envMap.value=x,Xi.copy(_),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),g.envMapRotation.value.setFromMatrix4(Xv.makeRotationFromEuler(Xi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Kv(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const _=x.program;n.uniformBlockBinding(y,_)}function l(y,x){let _=i[y.id];_===void 0&&(m(y),_=u(y),i[y.id]=_,y.addEventListener("dispose",g));const A=x.program;n.updateUBOMapping(y,A);const w=t.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function u(y){const x=h();y.__bindingPointIndex=x;const _=s.createBuffer(),A=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,A,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const x=i[y.id],_=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let w=0,k=_.length;w<k;w++){const D=Array.isArray(_[w])?_[w]:[_[w]];for(let b=0,S=D.length;b<S;b++){const R=D[b];if(f(R,w,b,A)===!0){const P=R.__offset,L=Array.isArray(R.value)?R.value:[R.value];let U=0;for(let H=0;H<L.length;H++){const O=L[H],q=v(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,P+U,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,U),U+=q.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,_,A){const w=y.value,k=x+"_"+_;if(A[k]===void 0)return typeof w=="number"||typeof w=="boolean"?A[k]=w:A[k]=w.clone(),!0;{const D=A[k];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return A[k]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function m(y){const x=y.uniforms;let _=0;const A=16;for(let k=0,D=x.length;k<D;k++){const b=Array.isArray(x[k])?x[k]:[x[k]];for(let S=0,R=b.length;S<R;S++){const P=b[S],L=Array.isArray(P.value)?P.value:[P.value];for(let U=0,H=L.length;U<H;U++){const O=L[U],q=v(O),X=_%A,it=X%q.boundary,at=X+it;_+=it,at!==0&&A-at<q.storage&&(_+=A-at),P.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=_,_+=q.storage}}}const w=_%A;return w>0&&(_+=A-w),y.__size=_,y.__cache={},this}function v(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const _=a.indexOf(x.__bindingPointIndex);a.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class qv{constructor(t={}){const{canvas:e=zf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=We,this.toneMapping=Oi,this.toneMappingExposure=1;const _=this;let A=!1,w=0,k=0,D=null,b=-1,S=null;const R=new Vt,P=new Vt;let L=null;const U=new Ht(0);let H=0,O=e.width,q=e.height,X=1,it=null,at=null;const pt=new Vt(0,0,O,q),At=new Vt(0,0,O,q);let te=!1;const Z=new ll;let nt=!1,Q=!1;const et=new Nt,ft=new Nt,gt=new z,St=new Vt,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let bt=!1;function Ot(){return D===null?X:1}let N=n;function Re(T,B){return e.getContext(T,B)}try{const T={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${$c}`),e.addEventListener("webglcontextlost",G,!1),e.addEventListener("webglcontextrestored",j,!1),e.addEventListener("webglcontextcreationerror",rt,!1),N===null){const B="webgl2";if(N=Re(B,T),N===null)throw Re(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Wt,Xt,Ct,Lt,Pt,C,E,W,J,tt,$,Tt,lt,vt,Zt,st,_t,Dt,Ft,xt,$t,Bt,le,F;function ut(){Wt=new Qm(N),Wt.init(),Bt=new Fv(N,Wt),Xt=new Km(N,Wt,t,Bt),Ct=new Uv(N,Wt),Xt.reverseDepthBuffer&&d&&Ct.buffers.depth.setReversed(!0),Lt=new ng(N),Pt=new yv,C=new Nv(N,Wt,Ct,Pt,Xt,Bt,Lt),E=new jm(_),W=new Jm(_),J=new lp(N),le=new Xm(N,J),tt=new tg(N,J,Lt,le),$=new sg(N,tt,J,Lt),Ft=new ig(N,Xt,C),st=new qm(Pt),Tt=new xv(_,E,W,Wt,Xt,le,st),lt=new Yv(_,Pt),vt=new Sv,Zt=new Rv(Wt),Dt=new Wm(_,E,W,Ct,$,f,c),_t=new Lv(_,$,Xt),F=new Kv(N,Lt,Xt,Ct),xt=new Ym(N,Wt,Lt),$t=new eg(N,Wt,Lt),Lt.programs=Tt.programs,_.capabilities=Xt,_.extensions=Wt,_.properties=Pt,_.renderLists=vt,_.shadowMap=_t,_.state=Ct,_.info=Lt}ut();const I=new Wv(_,N);this.xr=I,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const T=Wt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Wt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(T){T!==void 0&&(X=T,this.setSize(O,q,!1))},this.getSize=function(T){return T.set(O,q)},this.setSize=function(T,B,Y=!0){if(I.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,q=B,e.width=Math.floor(T*X),e.height=Math.floor(B*X),Y===!0&&(e.style.width=T+"px",e.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(O*X,q*X).floor()},this.setDrawingBufferSize=function(T,B,Y){O=T,q=B,X=Y,e.width=Math.floor(T*Y),e.height=Math.floor(B*Y),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(R)},this.getViewport=function(T){return T.copy(pt)},this.setViewport=function(T,B,Y,K){T.isVector4?pt.set(T.x,T.y,T.z,T.w):pt.set(T,B,Y,K),Ct.viewport(R.copy(pt).multiplyScalar(X).round())},this.getScissor=function(T){return T.copy(At)},this.setScissor=function(T,B,Y,K){T.isVector4?At.set(T.x,T.y,T.z,T.w):At.set(T,B,Y,K),Ct.scissor(P.copy(At).multiplyScalar(X).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(T){Ct.setScissorTest(te=T)},this.setOpaqueSort=function(T){it=T},this.setTransparentSort=function(T){at=T},this.getClearColor=function(T){return T.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(T=!0,B=!0,Y=!0){let K=0;if(T){let V=!1;if(D!==null){const ct=D.texture.format;V=ct===rl||ct===sl||ct===il}if(V){const ct=D.texture.type,mt=ct===Zn||ct===as||ct===Ar||ct===Vs||ct===tl||ct===el,wt=Dt.getClearColor(),Rt=Dt.getClearAlpha(),Gt=wt.r,Yt=wt.g,kt=wt.b;mt?(m[0]=Gt,m[1]=Yt,m[2]=kt,m[3]=Rt,N.clearBufferuiv(N.COLOR,0,m)):(v[0]=Gt,v[1]=Yt,v[2]=kt,v[3]=Rt,N.clearBufferiv(N.COLOR,0,v))}else K|=N.COLOR_BUFFER_BIT}B&&(K|=N.DEPTH_BUFFER_BIT),Y&&(K|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",G,!1),e.removeEventListener("webglcontextrestored",j,!1),e.removeEventListener("webglcontextcreationerror",rt,!1),vt.dispose(),Zt.dispose(),Pt.dispose(),E.dispose(),W.dispose(),$.dispose(),le.dispose(),F.dispose(),Tt.dispose(),I.dispose(),I.removeEventListener("sessionstart",Si),I.removeEventListener("sessionend",ei),ie.stop()};function G(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function j(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;const T=Lt.autoReset,B=_t.enabled,Y=_t.autoUpdate,K=_t.needsUpdate,V=_t.type;ut(),Lt.autoReset=T,_t.enabled=B,_t.autoUpdate=Y,_t.needsUpdate=K,_t.type=V}function rt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Et(T){const B=T.target;B.removeEventListener("dispose",Et),ot(B)}function ot(T){yt(T),Pt.remove(T)}function yt(T){const B=Pt.get(T).programs;B!==void 0&&(B.forEach(function(Y){Tt.releaseProgram(Y)}),T.isShaderMaterial&&Tt.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,Y,K,V,ct){B===null&&(B=jt);const mt=V.isMesh&&V.matrixWorld.determinant()<0,wt=Ad(T,B,Y,K,V);Ct.setMaterial(K,mt);let Rt=Y.index,Gt=1;if(K.wireframe===!0){if(Rt=tt.getWireframeAttribute(Y),Rt===void 0)return;Gt=2}const Yt=Y.drawRange,kt=Y.attributes.position;let re=Yt.start*Gt,ge=(Yt.start+Yt.count)*Gt;ct!==null&&(re=Math.max(re,ct.start*Gt),ge=Math.min(ge,(ct.start+ct.count)*Gt)),Rt!==null?(re=Math.max(re,0),ge=Math.min(ge,Rt.count)):kt!=null&&(re=Math.max(re,0),ge=Math.min(ge,kt.count));const xe=ge-re;if(xe<0||xe===1/0)return;le.setup(V,K,wt,Y,Rt);let nn,ae=xt;if(Rt!==null&&(nn=J.get(Rt),ae=$t,ae.setIndex(nn)),V.isMesh)K.wireframe===!0?(Ct.setLineWidth(K.wireframeLinewidth*Ot()),ae.setMode(N.LINES)):ae.setMode(N.TRIANGLES);else if(V.isLine){let It=K.linewidth;It===void 0&&(It=1),Ct.setLineWidth(It*Ot()),V.isLineSegments?ae.setMode(N.LINES):V.isLineLoop?ae.setMode(N.LINE_LOOP):ae.setMode(N.LINE_STRIP)}else V.isPoints?ae.setMode(N.POINTS):V.isSprite&&ae.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)ae.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(Wt.get("WEBGL_multi_draw"))ae.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const It=V._multiDrawStarts,ni=V._multiDrawCounts,oe=V._multiDrawCount,wn=Rt?J.get(Rt).bytesPerElement:1,ls=Pt.get(K).currentProgram.getUniforms();for(let cn=0;cn<oe;cn++)ls.setValue(N,"_gl_DrawID",cn),ae.render(It[cn]/wn,ni[cn])}else if(V.isInstancedMesh)ae.renderInstances(re,xe,V.count);else if(Y.isInstancedBufferGeometry){const It=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ni=Math.min(Y.instanceCount,It);ae.renderInstances(re,xe,ni)}else ae.render(re,xe)};function Ut(T,B,Y){T.transparent===!0&&T.side===Ln&&T.forceSinglePass===!1?(T.side=tn,T.needsUpdate=!0,Fr(T,B,Y),T.side=jn,T.needsUpdate=!0,Fr(T,B,Y),T.side=Ln):Fr(T,B,Y)}this.compile=function(T,B,Y=null){Y===null&&(Y=T),p=Zt.get(Y),p.init(B),x.push(p),Y.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),T!==Y&&T.traverseVisible(function(V){V.isLight&&V.layers.test(B.layers)&&(p.pushLight(V),V.castShadow&&p.pushShadow(V))}),p.setupLights();const K=new Set;return T.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ct=V.material;if(ct)if(Array.isArray(ct))for(let mt=0;mt<ct.length;mt++){const wt=ct[mt];Ut(wt,Y,V),K.add(wt)}else Ut(ct,Y,V),K.add(ct)}),x.pop(),p=null,K},this.compileAsync=function(T,B,Y=null){const K=this.compile(T,B,Y);return new Promise(V=>{function ct(){if(K.forEach(function(mt){Pt.get(mt).currentProgram.isReady()&&K.delete(mt)}),K.size===0){V(T);return}setTimeout(ct,10)}Wt.get("KHR_parallel_shader_compile")!==null?ct():setTimeout(ct,10)})};let _e=null;function se(T){_e&&_e(T)}function Si(){ie.stop()}function ei(){ie.start()}const ie=new Wh;ie.setAnimationLoop(se),typeof self<"u"&&ie.setContext(self),this.setAnimationLoop=function(T){_e=T,I.setAnimationLoop(T),T===null?ie.stop():ie.start()},I.addEventListener("sessionstart",Si),I.addEventListener("sessionend",ei),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),I.enabled===!0&&I.isPresenting===!0&&(I.cameraAutoUpdate===!0&&I.updateCamera(B),B=I.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,B,D),p=Zt.get(T,x.length),p.init(B),x.push(p),ft.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),Z.setFromProjectionMatrix(ft),Q=this.localClippingEnabled,nt=st.init(this.clippingPlanes,Q),g=vt.get(T,y.length),g.init(),y.push(g),I.enabled===!0&&I.isPresenting===!0){const ct=_.xr.getDepthSensingMesh();ct!==null&&De(ct,B,-1/0,_.sortObjects)}De(T,B,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(it,at),bt=I.enabled===!1||I.isPresenting===!1||I.hasDepthSensing()===!1,bt&&Dt.addToRenderList(g,T),this.info.render.frame++,nt===!0&&st.beginShadows();const Y=p.state.shadowsArray;_t.render(Y,T,B),nt===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();const K=g.opaque,V=g.transmissive;if(p.setupLights(),B.isArrayCamera){const ct=B.cameras;if(V.length>0)for(let mt=0,wt=ct.length;mt<wt;mt++){const Rt=ct[mt];El(K,V,T,Rt)}bt&&Dt.render(T);for(let mt=0,wt=ct.length;mt<wt;mt++){const Rt=ct[mt];An(g,T,Rt,Rt.viewport)}}else V.length>0&&El(K,V,T,B),bt&&Dt.render(T),An(g,T,B);D!==null&&(C.updateMultisampleRenderTarget(D),C.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(_,T,B),le.resetDefaultState(),b=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],nt===!0&&st.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function De(T,B,Y,K){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)Y=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Z.intersectsSprite(T)){K&&St.setFromMatrixPosition(T.matrixWorld).applyMatrix4(ft);const mt=$.update(T),wt=T.material;wt.visible&&g.push(T,mt,wt,Y,St.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Z.intersectsObject(T))){const mt=$.update(T),wt=T.material;if(K&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),St.copy(T.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),St.copy(mt.boundingSphere.center)),St.applyMatrix4(T.matrixWorld).applyMatrix4(ft)),Array.isArray(wt)){const Rt=mt.groups;for(let Gt=0,Yt=Rt.length;Gt<Yt;Gt++){const kt=Rt[Gt],re=wt[kt.materialIndex];re&&re.visible&&g.push(T,mt,re,Y,St.z,kt)}}else wt.visible&&g.push(T,mt,wt,Y,St.z,null)}}const ct=T.children;for(let mt=0,wt=ct.length;mt<wt;mt++)De(ct[mt],B,Y,K)}function An(T,B,Y,K){const V=T.opaque,ct=T.transmissive,mt=T.transparent;p.setupLightsView(Y),nt===!0&&st.setGlobalState(_.clippingPlanes,Y),K&&Ct.viewport(R.copy(K)),V.length>0&&Nr(V,B,Y),ct.length>0&&Nr(ct,B,Y),mt.length>0&&Nr(mt,B,Y),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function El(T,B,Y,K){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[K.id]===void 0&&(p.state.transmissionRenderTarget[K.id]=new $n(1,1,{generateMipmaps:!0,type:Wt.has("EXT_color_buffer_half_float")||Wt.has("EXT_color_buffer_float")?os:Zn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));const ct=p.state.transmissionRenderTarget[K.id],mt=K.viewport||R;ct.setSize(mt.z,mt.w);const wt=_.getRenderTarget();_.setRenderTarget(ct),_.getClearColor(U),H=_.getClearAlpha(),H<1&&_.setClearColor(16777215,.5),_.clear(),bt&&Dt.render(Y);const Rt=_.toneMapping;_.toneMapping=Oi;const Gt=K.viewport;if(K.viewport!==void 0&&(K.viewport=void 0),p.setupLightsView(K),nt===!0&&st.setGlobalState(_.clippingPlanes,K),Nr(T,Y,K),C.updateMultisampleRenderTarget(ct),C.updateRenderTargetMipmap(ct),Wt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let kt=0,re=B.length;kt<re;kt++){const ge=B[kt],xe=ge.object,nn=ge.geometry,ae=ge.material,It=ge.group;if(ae.side===Ln&&xe.layers.test(K.layers)){const ni=ae.side;ae.side=tn,ae.needsUpdate=!0,Tl(xe,Y,K,nn,ae,It),ae.side=ni,ae.needsUpdate=!0,Yt=!0}}Yt===!0&&(C.updateMultisampleRenderTarget(ct),C.updateRenderTargetMipmap(ct))}_.setRenderTarget(wt),_.setClearColor(U,H),Gt!==void 0&&(K.viewport=Gt),_.toneMapping=Rt}function Nr(T,B,Y){const K=B.isScene===!0?B.overrideMaterial:null;for(let V=0,ct=T.length;V<ct;V++){const mt=T[V],wt=mt.object,Rt=mt.geometry,Gt=K===null?mt.material:K,Yt=mt.group;wt.layers.test(Y.layers)&&Tl(wt,B,Y,Rt,Gt,Yt)}}function Tl(T,B,Y,K,V,ct){T.onBeforeRender(_,B,Y,K,V,ct),T.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),V.onBeforeRender(_,B,Y,K,T,ct),V.transparent===!0&&V.side===Ln&&V.forceSinglePass===!1?(V.side=tn,V.needsUpdate=!0,_.renderBufferDirect(Y,B,K,V,T,ct),V.side=jn,V.needsUpdate=!0,_.renderBufferDirect(Y,B,K,V,T,ct),V.side=Ln):_.renderBufferDirect(Y,B,K,V,T,ct),T.onAfterRender(_,B,Y,K,V,ct)}function Fr(T,B,Y){B.isScene!==!0&&(B=jt);const K=Pt.get(T),V=p.state.lights,ct=p.state.shadowsArray,mt=V.state.version,wt=Tt.getParameters(T,V.state,ct,B,Y),Rt=Tt.getProgramCacheKey(wt);let Gt=K.programs;K.environment=T.isMeshStandardMaterial?B.environment:null,K.fog=B.fog,K.envMap=(T.isMeshStandardMaterial?W:E).get(T.envMap||K.environment),K.envMapRotation=K.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Gt===void 0&&(T.addEventListener("dispose",Et),Gt=new Map,K.programs=Gt);let Yt=Gt.get(Rt);if(Yt!==void 0){if(K.currentProgram===Yt&&K.lightsStateVersion===mt)return wl(T,wt),Yt}else wt.uniforms=Tt.getUniforms(T),T.onBeforeCompile(wt,_),Yt=Tt.acquireProgram(wt,Rt),Gt.set(Rt,Yt),K.uniforms=wt.uniforms;const kt=K.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(kt.clippingPlanes=st.uniform),wl(T,wt),K.needsLights=Rd(T),K.lightsStateVersion=mt,K.needsLights&&(kt.ambientLightColor.value=V.state.ambient,kt.lightProbe.value=V.state.probe,kt.directionalLights.value=V.state.directional,kt.directionalLightShadows.value=V.state.directionalShadow,kt.spotLights.value=V.state.spot,kt.spotLightShadows.value=V.state.spotShadow,kt.rectAreaLights.value=V.state.rectArea,kt.ltc_1.value=V.state.rectAreaLTC1,kt.ltc_2.value=V.state.rectAreaLTC2,kt.pointLights.value=V.state.point,kt.pointLightShadows.value=V.state.pointShadow,kt.hemisphereLights.value=V.state.hemi,kt.directionalShadowMap.value=V.state.directionalShadowMap,kt.directionalShadowMatrix.value=V.state.directionalShadowMatrix,kt.spotShadowMap.value=V.state.spotShadowMap,kt.spotLightMatrix.value=V.state.spotLightMatrix,kt.spotLightMap.value=V.state.spotLightMap,kt.pointShadowMap.value=V.state.pointShadowMap,kt.pointShadowMatrix.value=V.state.pointShadowMatrix),K.currentProgram=Yt,K.uniformsList=null,Yt}function Al(T){if(T.uniformsList===null){const B=T.currentProgram.getUniforms();T.uniformsList=La.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function wl(T,B){const Y=Pt.get(T);Y.outputColorSpace=B.outputColorSpace,Y.batching=B.batching,Y.batchingColor=B.batchingColor,Y.instancing=B.instancing,Y.instancingColor=B.instancingColor,Y.instancingMorph=B.instancingMorph,Y.skinning=B.skinning,Y.morphTargets=B.morphTargets,Y.morphNormals=B.morphNormals,Y.morphColors=B.morphColors,Y.morphTargetsCount=B.morphTargetsCount,Y.numClippingPlanes=B.numClippingPlanes,Y.numIntersection=B.numClipIntersection,Y.vertexAlphas=B.vertexAlphas,Y.vertexTangents=B.vertexTangents,Y.toneMapping=B.toneMapping}function Ad(T,B,Y,K,V){B.isScene!==!0&&(B=jt),C.resetTextureUnits();const ct=B.fog,mt=K.isMeshStandardMaterial?B.environment:null,wt=D===null?_.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:en,Rt=(K.isMeshStandardMaterial?W:E).get(K.envMap||mt),Gt=K.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Yt=!!Y.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),kt=!!Y.morphAttributes.position,re=!!Y.morphAttributes.normal,ge=!!Y.morphAttributes.color;let xe=Oi;K.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(xe=_.toneMapping);const nn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ae=nn!==void 0?nn.length:0,It=Pt.get(K),ni=p.state.lights;if(nt===!0&&(Q===!0||T!==S)){const vn=T===S&&K.id===b;st.setState(K,T,vn)}let oe=!1;K.version===It.__version?(It.needsLights&&It.lightsStateVersion!==ni.state.version||It.outputColorSpace!==wt||V.isBatchedMesh&&It.batching===!1||!V.isBatchedMesh&&It.batching===!0||V.isBatchedMesh&&It.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&It.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&It.instancing===!1||!V.isInstancedMesh&&It.instancing===!0||V.isSkinnedMesh&&It.skinning===!1||!V.isSkinnedMesh&&It.skinning===!0||V.isInstancedMesh&&It.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&It.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&It.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&It.instancingMorph===!1&&V.morphTexture!==null||It.envMap!==Rt||K.fog===!0&&It.fog!==ct||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==st.numPlanes||It.numIntersection!==st.numIntersection)||It.vertexAlphas!==Gt||It.vertexTangents!==Yt||It.morphTargets!==kt||It.morphNormals!==re||It.morphColors!==ge||It.toneMapping!==xe||It.morphTargetsCount!==ae)&&(oe=!0):(oe=!0,It.__version=K.version);let wn=It.currentProgram;oe===!0&&(wn=Fr(K,B,V));let ls=!1,cn=!1,nr=!1;const ye=wn.getUniforms(),Vn=It.uniforms;if(Ct.useProgram(wn.program)&&(ls=!0,cn=!0,nr=!0),K.id!==b&&(b=K.id,cn=!0),ls||S!==T){Ct.buffers.depth.getReversed()?(et.copy(T.projectionMatrix),Ff(et),Of(et),ye.setValue(N,"projectionMatrix",et)):ye.setValue(N,"projectionMatrix",T.projectionMatrix),ye.setValue(N,"viewMatrix",T.matrixWorldInverse);const bi=ye.map.cameraPosition;bi!==void 0&&bi.setValue(N,gt.setFromMatrixPosition(T.matrixWorld)),Xt.logarithmicDepthBuffer&&ye.setValue(N,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&ye.setValue(N,"isOrthographic",T.isOrthographicCamera===!0),S!==T&&(S=T,cn=!0,nr=!0)}if(V.isSkinnedMesh){ye.setOptional(N,V,"bindMatrix"),ye.setOptional(N,V,"bindMatrixInverse");const vn=V.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),ye.setValue(N,"boneTexture",vn.boneTexture,C))}V.isBatchedMesh&&(ye.setOptional(N,V,"batchingTexture"),ye.setValue(N,"batchingTexture",V._matricesTexture,C),ye.setOptional(N,V,"batchingIdTexture"),ye.setValue(N,"batchingIdTexture",V._indirectTexture,C),ye.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&ye.setValue(N,"batchingColorTexture",V._colorsTexture,C));const ir=Y.morphAttributes;if((ir.position!==void 0||ir.normal!==void 0||ir.color!==void 0)&&Ft.update(V,Y,wn),(cn||It.receiveShadow!==V.receiveShadow)&&(It.receiveShadow=V.receiveShadow,ye.setValue(N,"receiveShadow",V.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Vn.envMap.value=Rt,Vn.flipEnvMap.value=Rt.isCubeTexture&&Rt.isRenderTargetTexture===!1?-1:1),K.isMeshStandardMaterial&&K.envMap===null&&B.environment!==null&&(Vn.envMapIntensity.value=B.environmentIntensity),cn&&(ye.setValue(N,"toneMappingExposure",_.toneMappingExposure),It.needsLights&&wd(Vn,nr),ct&&K.fog===!0&&lt.refreshFogUniforms(Vn,ct),lt.refreshMaterialUniforms(Vn,K,X,q,p.state.transmissionRenderTarget[T.id]),La.upload(N,Al(It),Vn,C)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(La.upload(N,Al(It),Vn,C),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&ye.setValue(N,"center",V.center),ye.setValue(N,"modelViewMatrix",V.modelViewMatrix),ye.setValue(N,"normalMatrix",V.normalMatrix),ye.setValue(N,"modelMatrix",V.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){const vn=K.uniformsGroups;for(let bi=0,Ei=vn.length;bi<Ei;bi++){const Rl=vn[bi];F.update(Rl,wn),F.bind(Rl,wn)}}return wn}function wd(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Rd(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,B,Y){Pt.get(T.texture).__webglTexture=B,Pt.get(T.depthTexture).__webglTexture=Y;const K=Pt.get(T);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Y===void 0,K.__autoAllocateDepthBuffer||Wt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){const Y=Pt.get(T);Y.__webglFramebuffer=B,Y.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,Y=0){D=T,w=B,k=Y;let K=!0,V=null,ct=!1,mt=!1;if(T){const Rt=Pt.get(T);if(Rt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(N.FRAMEBUFFER,null),K=!1;else if(Rt.__webglFramebuffer===void 0)C.setupRenderTarget(T);else if(Rt.__hasExternalTextures)C.rebindTextures(T,Pt.get(T.texture).__webglTexture,Pt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const kt=T.depthTexture;if(Rt.__boundDepthTexture!==kt){if(kt!==null&&Pt.has(kt)&&(T.width!==kt.image.width||T.height!==kt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");C.setupDepthRenderbuffer(T)}}const Gt=T.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(mt=!0);const Yt=Pt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[B])?V=Yt[B][Y]:V=Yt[B],ct=!0):T.samples>0&&C.useMultisampledRTT(T)===!1?V=Pt.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?V=Yt[Y]:V=Yt,R.copy(T.viewport),P.copy(T.scissor),L=T.scissorTest}else R.copy(pt).multiplyScalar(X).floor(),P.copy(At).multiplyScalar(X).floor(),L=te;if(Ct.bindFramebuffer(N.FRAMEBUFFER,V)&&K&&Ct.drawBuffers(T,V),Ct.viewport(R),Ct.scissor(P),Ct.setScissorTest(L),ct){const Rt=Pt.get(T.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+B,Rt.__webglTexture,Y)}else if(mt){const Rt=Pt.get(T.texture),Gt=B||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,Rt.__webglTexture,Y||0,Gt)}b=-1},this.readRenderTargetPixels=function(T,B,Y,K,V,ct,mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let wt=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(wt=wt[mt]),wt){Ct.bindFramebuffer(N.FRAMEBUFFER,wt);try{const Rt=T.texture,Gt=Rt.format,Yt=Rt.type;if(!Xt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-K&&Y>=0&&Y<=T.height-V&&N.readPixels(B,Y,K,V,Bt.convert(Gt),Bt.convert(Yt),ct)}finally{const Rt=D!==null?Pt.get(D).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(T,B,Y,K,V,ct,mt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let wt=Pt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&mt!==void 0&&(wt=wt[mt]),wt){const Rt=T.texture,Gt=Rt.format,Yt=Rt.type;if(!Xt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-K&&Y>=0&&Y<=T.height-V){Ct.bindFramebuffer(N.FRAMEBUFFER,wt);const kt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.bufferData(N.PIXEL_PACK_BUFFER,ct.byteLength,N.STREAM_READ),N.readPixels(B,Y,K,V,Bt.convert(Gt),Bt.convert(Yt),0);const re=D!==null?Pt.get(D).__webglFramebuffer:null;Ct.bindFramebuffer(N.FRAMEBUFFER,re);const ge=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Nf(N,ge,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,kt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ct),N.deleteBuffer(kt),N.deleteSync(ge),ct}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,Y=0){T.isTexture!==!0&&(xr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);const K=Math.pow(2,-Y),V=Math.floor(T.image.width*K),ct=Math.floor(T.image.height*K),mt=B!==null?B.x:0,wt=B!==null?B.y:0;C.setTexture2D(T,0),N.copyTexSubImage2D(N.TEXTURE_2D,Y,0,0,mt,wt,V,ct),Ct.unbindTexture()},this.copyTextureToTexture=function(T,B,Y=null,K=null,V=0){T.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture function signature has changed."),K=arguments[0]||null,T=arguments[1],B=arguments[2],V=arguments[3]||0,Y=null);let ct,mt,wt,Rt,Gt,Yt,kt,re,ge;const xe=T.isCompressedTexture?T.mipmaps[V]:T.image;Y!==null?(ct=Y.max.x-Y.min.x,mt=Y.max.y-Y.min.y,wt=Y.isBox3?Y.max.z-Y.min.z:1,Rt=Y.min.x,Gt=Y.min.y,Yt=Y.isBox3?Y.min.z:0):(ct=xe.width,mt=xe.height,wt=xe.depth||1,Rt=0,Gt=0,Yt=0),K!==null?(kt=K.x,re=K.y,ge=K.z):(kt=0,re=0,ge=0);const nn=Bt.convert(B.format),ae=Bt.convert(B.type);let It;B.isData3DTexture?(C.setTexture3D(B,0),It=N.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(C.setTexture2DArray(B,0),It=N.TEXTURE_2D_ARRAY):(C.setTexture2D(B,0),It=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,B.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,B.unpackAlignment);const ni=N.getParameter(N.UNPACK_ROW_LENGTH),oe=N.getParameter(N.UNPACK_IMAGE_HEIGHT),wn=N.getParameter(N.UNPACK_SKIP_PIXELS),ls=N.getParameter(N.UNPACK_SKIP_ROWS),cn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,xe.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xe.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Rt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Gt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Yt);const nr=T.isDataArrayTexture||T.isData3DTexture,ye=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Vn=Pt.get(T),ir=Pt.get(B),vn=Pt.get(Vn.__renderTarget),bi=Pt.get(ir.__renderTarget);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,vn.__webglFramebuffer),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,bi.__webglFramebuffer);for(let Ei=0;Ei<wt;Ei++)nr&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(T).__webglTexture,V,Yt+Ei),T.isDepthTexture?(ye&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(B).__webglTexture,V,ge+Ei),N.blitFramebuffer(Rt,Gt,ct,mt,kt,re,ct,mt,N.DEPTH_BUFFER_BIT,N.NEAREST)):ye?N.copyTexSubImage3D(It,V,kt,re,ge+Ei,Rt,Gt,ct,mt):N.copyTexSubImage2D(It,V,kt,re,ge+Ei,Rt,Gt,ct,mt);Ct.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ye?T.isDataTexture||T.isData3DTexture?N.texSubImage3D(It,V,kt,re,ge,ct,mt,wt,nn,ae,xe.data):B.isCompressedArrayTexture?N.compressedTexSubImage3D(It,V,kt,re,ge,ct,mt,wt,nn,xe.data):N.texSubImage3D(It,V,kt,re,ge,ct,mt,wt,nn,ae,xe):T.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,V,kt,re,ct,mt,nn,ae,xe.data):T.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,V,kt,re,xe.width,xe.height,nn,xe.data):N.texSubImage2D(N.TEXTURE_2D,V,kt,re,ct,mt,nn,ae,xe);N.pixelStorei(N.UNPACK_ROW_LENGTH,ni),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,oe),N.pixelStorei(N.UNPACK_SKIP_PIXELS,wn),N.pixelStorei(N.UNPACK_SKIP_ROWS,ls),N.pixelStorei(N.UNPACK_SKIP_IMAGES,cn),V===0&&B.generateMipmaps&&N.generateMipmap(It),Ct.unbindTexture()},this.copyTextureToTexture3D=function(T,B,Y=null,K=null,V=0){return T.isTexture!==!0&&(xr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,K=arguments[1]||null,T=arguments[2],B=arguments[3],V=arguments[4]||0),xr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,Y,K,V)},this.initRenderTarget=function(T){Pt.get(T).__webglFramebuffer===void 0&&C.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?C.setTextureCube(T,0):T.isData3DTexture?C.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?C.setTexture2DArray(T,0):C.setTexture2D(T,0),Ct.unbindTexture()},this.resetState=function(){w=0,k=0,D=null,Ct.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}}class no extends Ae{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class jv{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Gc,this.updateRanges=[],this.version=0,this.uuid=Bn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Bn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const $e=new z;class dl{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Dn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ue(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ue(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Dn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Dn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Dn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Dn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ue(e,this.array),n=ue(n,this.array),i=ue(i,this.array),r=ue(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Te(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new dl(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const Ru=new z,ku=new Vt,Cu=new Vt,Zv=new z,Iu=new Nt,ra=new z,Uo=new Gn,Pu=new Nt,zo=new Qa;class $v extends ve{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Dl,this.bindMatrix=new Nt,this.bindMatrixInverse=new Nt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new yi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ra),this.boundingBox.expandByPoint(ra)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Gn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,ra),this.boundingSphere.expandByPoint(ra)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Uo.copy(this.boundingSphere),Uo.applyMatrix4(i),t.ray.intersectsSphere(Uo)!==!1&&(Pu.copy(i).invert(),zo.copy(t.ray).applyMatrix4(Pu),!(this.boundingBox!==null&&zo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,zo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Vt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===Dl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===rf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;ku.fromBufferAttribute(i.attributes.skinIndex,t),Cu.fromBufferAttribute(i.attributes.skinWeight,t),Ru.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=Cu.getComponent(r);if(a!==0){const o=ku.getComponent(r);Iu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Zv.copy(Ru).applyMatrix4(Iu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class jh extends Ae{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Zh extends Be{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Ze,u=Ze,h,d){super(null,a,o,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Lu=new Nt,Jv=new Nt;class fl{constructor(t=[],e=[]){this.uuid=Bn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Nt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Nt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:Jv;Lu.multiplyMatrices(o,e[r]),Lu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new fl(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Zh(e,t,t,gn,Nn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new jh),this.bones.push(a),this.boneInverses.push(new Nt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Ks extends Te{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Es=new Nt,Du=new Nt,aa=[],Uu=new yi,Qv=new Nt,cr=new ve,lr=new Gn;class $h extends ve{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ks(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Qv)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),Uu.copy(t.boundingBox).applyMatrix4(Es),this.boundingBox.union(Uu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Es),lr.copy(t.boundingSphere).applyMatrix4(Es),this.boundingSphere.union(lr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(cr.geometry=this.geometry,cr.material=this.material,cr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),lr.copy(this.boundingSphere),lr.applyMatrix4(n),t.ray.intersectsSphere(lr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Es),Du.multiplyMatrices(n,Es),cr.matrixWorld=Du,cr.raycast(t,aa);for(let a=0,o=aa.length;a<o;a++){const c=aa[a];c.instanceId=r,c.object=this,e.push(c)}aa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ks(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Zh(new Float32Array(i*this.count),i,this.count,nl,Nn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Jh extends qn{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ht(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ha=new z,Wa=new z,zu=new Nt,ur=new Qa,oa=new Gn,No=new z,Nu=new z;class pl extends Ae{constructor(t=new Xe,e=new Jh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ha.fromBufferAttribute(e,i-1),Wa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ha.distanceTo(Wa);t.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oa.copy(n.boundingSphere),oa.applyMatrix4(i),oa.radius+=r,t.ray.intersectsSphere(oa)===!1)return;zu.copy(i).invert(),ur.copy(t.ray).applyMatrix4(zu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=l){const p=u.getX(v),y=u.getX(v+1),x=ca(this,t,ur,c,p,y);x&&e.push(x)}if(this.isLineLoop){const v=u.getX(m-1),g=u.getX(f),p=ca(this,t,ur,c,v,g);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let v=f,g=m-1;v<g;v+=l){const p=ca(this,t,ur,c,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=ca(this,t,ur,c,m-1,f);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function ca(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(Ha.fromBufferAttribute(a,i),Wa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ha,Wa,No,Nu)>n)return;No.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(No);if(!(c<t.near||c>t.far))return{distance:c,point:Nu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Fu=new z,Ou=new z;class t_ extends pl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Fu.fromBufferAttribute(e,i),Ou.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Fu.distanceTo(Ou);t.setAttribute("lineDistance",new Ie(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class e_ extends pl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Qh extends qn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Bu=new Nt,Hc=new Qa,la=new Gn,ua=new z;class n_ extends Ae{constructor(t=new Xe,e=new Qh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),la.copy(n.boundingSphere),la.applyMatrix4(i),la.radius+=r,t.ray.intersectsSphere(la)===!1)return;Bu.copy(i).invert(),Hc.copy(t.ray).applyMatrix4(Bu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,v=f;m<v;m++){const g=l.getX(m);ua.fromBufferAttribute(h,g),Gu(ua,g,c,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,v=f;m<v;m++)ua.fromBufferAttribute(h,m),Gu(ua,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Gu(s,t,e,n,i,r,a){const o=Hc.distanceSqToPoint(s);if(o<e){const c=new z;Hc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class i_{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(a-u)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new Jt:new z);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new z,i=[],r=[],a=[],o=new z,c=new Nt;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new z)}r[0]=new z,a[0]=new z;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Ne(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(Ne(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function ml(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const ha=new z,Fo=new ml,Oo=new ml,Bo=new ml;class s_ extends i_{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new z){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(ha.subVectors(i[0],i[1]).add(i[0]),l=ha);const h=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(ha.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=ha),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Fo.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,v,g),Oo.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,v,g),Bo.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,v,g)}else this.curveType==="catmullrom"&&(Fo.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Oo.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),Bo.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(Fo.calc(c),Oo.calc(c),Bo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new z().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class gl extends Xe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new z,d=new z,f=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let _=0;p===0&&a===0?_=.5/e:p===n&&c===Math.PI&&(_=-.5/e);for(let A=0;A<=e;A++){const w=A/e;h.x=-t*Math.cos(i+w*r)*Math.sin(a+x*o),h.y=t*Math.cos(a+x*o),h.z=t*Math.sin(i+w*r)*Math.sin(a+x*o),m.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),g.push(w+_,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=u[p][y+1],_=u[p][y],A=u[p+1][y],w=u[p+1][y+1];(p!==0||a>0)&&f.push(x,_,w),(p!==n-1||c<Math.PI)&&f.push(_,A,w)}this.setIndex(f),this.setAttribute("position",new Ie(m,3)),this.setAttribute("normal",new Ie(v,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gl(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class vl extends qn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Lh,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Qn extends vl{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Jt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Ne(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function da(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function r_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function a_(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Vu(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let c=0;c!==t;++c)i[a++]=s[o+c]}return i}function td(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}class zr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class o_ extends zr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ws,endingEnd:ws}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rs:r=t,o=2*e-n;break;case Ba:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Rs:a=t,c=2*n-e;break;case Ba:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}const l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),v=m*m,g=v*m,p=-d*g+2*d*v-d*m,y=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*m+1,x=(-1-f)*g+(1.5+f)*v+.5*m,_=f*g-f*v;for(let A=0;A!==o;++A)r[A]=p*a[u+A]+y*a[l+A]+x*a[c+A]+_*a[h+A];return r}}class ed extends zr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}}class c_ extends zr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class ti{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new c_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ed(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new o_(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wr:e=this.InterpolantFactoryMethodDiscrete;break;case Rr:e=this.InterpolantFactoryMethodLinear;break;case ao:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wr;case this.InterpolantFactoryMethodLinear:return Rr;case this.InterpolantFactoryMethodSmooth:return ao}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&r_(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===ao,r=t.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(i)c=!0;else{const h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){const v=e[h+m];if(v!==e[d+m]||v!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=Rr;class Qs extends ti{constructor(t,e,n){super(t,e,n)}}Qs.prototype.ValueTypeName="bool";Qs.prototype.ValueBufferType=Array;Qs.prototype.DefaultInterpolation=wr;Qs.prototype.InterpolantFactoryMethodLinear=void 0;Qs.prototype.InterpolantFactoryMethodSmooth=void 0;class nd extends ti{}nd.prototype.ValueTypeName="color";class qs extends ti{}qs.prototype.ValueTypeName="number";class l_ extends zr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e);let l=t*o;for(let u=l+o;l!==u;l+=4)Oe.slerpFlat(r,0,a,l-o,a,l,c);return r}}class js extends ti{InterpolantFactoryMethodLinear(t){return new l_(this.times,this.values,this.getValueSize(),t)}}js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;class tr extends ti{constructor(t,e,n){super(t,e,n)}}tr.prototype.ValueTypeName="string";tr.prototype.ValueBufferType=Array;tr.prototype.DefaultInterpolation=wr;tr.prototype.InterpolantFactoryMethodLinear=void 0;tr.prototype.InterpolantFactoryMethodSmooth=void 0;class Zs extends ti{}Zs.prototype.ValueTypeName="vector";class Wc{constructor(t="",e=-1,n=[],i=al){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Bn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(h_(n[a]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(ti.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=a_(c);c=Vu(c,1,u),l=Vu(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new qs(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,m,v){if(f.length!==0){const g=[],p=[];td(f,g,p,m),g.length!==0&&v.push(new h(d,g,p))}},i=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let v=0;v<d[m].morphTargets.length;v++)f[d[m].morphTargets[v]]=-1;for(const v in f){const g=[],p=[];for(let y=0;y!==d[m].morphTargets.length;++y){const x=d[m];g.push(x.time),p.push(x.morphTarget===v?1:0)}i.push(new qs(".morphTargetInfluence["+v+"]",g,p))}c=f.length*a}else{const f=".bones["+e[h].name+"]";n(Zs,f+".position",d,"pos",i),n(js,f+".quaternion",d,"rot",i),n(Zs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function u_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return qs;case"vector":case"vector2":case"vector3":case"vector4":return Zs;case"color":return nd;case"quaternion":return js;case"bool":case"boolean":return Qs;case"string":return tr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function h_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=u_(s.type);if(s.times===void 0){const e=[],n=[];td(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Ni={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class d_{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}}const f_=new d_;class er{constructor(t){this.manager=t!==void 0?t:f_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}er.DEFAULT_MATERIAL_NAME="__DEFAULT";const ci={};class p_ extends Error{constructor(t,e){super(t),this.response=e}}class id extends er{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ni.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ci[t]!==void 0){ci[t].push({onLoad:e,onProgress:n,onError:i});return}ci[t]=[],ci[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=ci[t],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let v=0;const g=new ReadableStream({start(p){y();function y(){h.read().then(({done:x,value:_})=>{if(x)p.close();else{v+=_.byteLength;const A=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:f});for(let w=0,k=u.length;w<k;w++){const D=u[w];D.onProgress&&D.onProgress(A)}p.enqueue(_),y()}},x=>{p.error(x)})}}});return new Response(g)}else throw new p_(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Ni.add(t,l);const u=ci[t];delete ci[t];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=ci[t];if(u===void 0)throw this.manager.itemError(t),l;delete ci[t];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class m_ extends er{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ni.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=Cr("img");function c(){u(),Ni.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){u(),i&&i(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class sd extends er{constructor(t){super(t)}load(t,e,n,i){const r=new Be,a=new m_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class _l extends Ae{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const Go=new Nt,Hu=new z,Wu=new z;class xl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ll,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new Vt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Hu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Hu),Wu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Wu),e.updateMatrixWorld(),Go.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Go)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class g_ extends xl{constructor(){super(new Qe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ws*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class v_ extends _l{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new g_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Xu=new Nt,hr=new z,Vo=new z;class __ extends xl{constructor(){super(new Qe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Jt(4,2),this._viewportCount=6,this._viewports=[new Vt(2,1,1,1),new Vt(0,1,1,1),new Vt(3,1,1,1),new Vt(1,1,1,1),new Vt(3,0,1,1),new Vt(1,0,1,1)],this._cubeDirections=[new z(1,0,0),new z(-1,0,0),new z(0,0,1),new z(0,0,-1),new z(0,1,0),new z(0,-1,0)],this._cubeUps=[new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,1,0),new z(0,0,1),new z(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),hr.setFromMatrixPosition(t.matrixWorld),n.position.copy(hr),Vo.copy(n.position),Vo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Vo),n.updateMatrixWorld(),i.makeTranslation(-hr.x,-hr.y,-hr.z),Xu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xu)}}class x_ extends _l{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new __}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class y_ extends xl{constructor(){super(new to(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class rd extends _l{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ae.DEFAULT_UP),this.updateMatrix(),this.target=new Ae,this.shadow=new y_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Er{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class ad extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class M_ extends er{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ni.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ni.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Ni.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Ni.add(t,c),r.manager.itemStart(t)}}class S_{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){o.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){Oe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const a=this._workIndex*r;Oe.multiplyQuaternionsFlat(t,a,t,e,t,n),Oe.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){const a=1-i;for(let o=0;o!==r;++o){const c=e+o;t[c]=t[c]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){const o=e+a;t[o]=t[o]+t[n+a]*i}}}const yl="\\[\\]\\.:\\/",b_=new RegExp("["+yl+"]","g"),Ml="[^"+yl+"]",E_="[^"+yl.replace("\\.","")+"]",T_=/((?:WC+[\/:])*)/.source.replace("WC",Ml),A_=/(WCOD+)?/.source.replace("WCOD",E_),w_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ml),R_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ml),k_=new RegExp("^"+T_+A_+w_+R_+"$"),C_=["material","materials","bones","map"];class I_{constructor(t,e,n){const i=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ce{constructor(t,e,n){this.path=e,this.parsedPath=n||ce.parseTrackName(e),this.node=ce.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ce.Composite(t,e,n):new ce(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(b_,"")}static parseTrackName(t){const e=k_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);C_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=ce.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[i];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ce.Composite=I_;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class P_{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,a=r.length,o=new Array(a),c={endingStart:ws,endingEnd:ws};for(let l=0;l!==a;++l){const u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=af,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=t/a,l[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const c=(t-r)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case cf:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case al:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const a=n===of;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===Ih){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){const o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Rs,i.endingEnd=Rs):(t?i.endingStart=this.zeroSlopeAtStart?Rs:ws:i.endingStart=Ba,e?i.endingEnd=this.zeroSlopeAtEnd?Rs:ws:i.endingEnd=Ba)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=e,o[1]=r+t,c[1]=n,this}}const L_=new Float32Array(1);class D_ extends cs{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){const d=i[h],f=d.name;let m=u[f];if(m!==void 0)++m.referenceCount,a[h]=m;else{if(m=a[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}const v=e&&e._propertyBindings[h].binding.parsedPath;m=new S_(ce.create(n,f,v),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),a[h]=m}o[h].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=t._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),t._byClipCacheIndex=null;const h=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete h[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new ed(new Float32Array(2),new Float32Array(2),1,L_),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let a=typeof t=="string"?Wc.findByName(i,t):t;const o=a!==null?a.uuid:t,c=this._actionsByClip[o];let l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=al),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;const u=new P_(this,a,e,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(t,e){const n=e||this._root,i=n.uuid,r=typeof t=="string"?Wc.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,r,a);const o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){const l=a[o];this._deactivateAction(l);const u=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,c=o[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:$c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=$c);const M={YAR:40,ZC:206,ZK:-200,SP:3.6,SPK:-55,SPG:196,SPY:1.5,YILANLI:38,ORME:74.6,BITIS:10,RY:20,POD:3.2,YURU:1.4,SIRA:25,BAS:.64,YUK:.42,GAL:3.6,SUT:5.2,NDUZ:34,NYAY:13,KATM:62};M.TEPE=M.POD+M.SIRA*M.YUK;M.DER=M.YURU+M.SIRA*M.BAS;M.MOD=(M.ZC-M.ZK)/M.NDUZ;M.NM=2*M.NDUZ+M.NYAY;M.KATG=M.MOD;M.KATZ=M.ZC-(M.KATM-M.NDUZ-M.NYAY+1)*M.MOD;M.BITIS=M.KATZ;M.LE1=M.BITIS-M.SPK;M.LN=Math.PI*M.RY;M.LW=M.SPG-M.SPK;M.LS=Math.PI*M.RY;M.LE2=M.SPG-M.BITIS;M.SN=M.LE1;M.SW=M.SN+M.LN;M.SS=M.SW+M.LW;M.SE=M.SS+M.LS;M.TUR=M.SE+M.LE2;M.TURLAR=7;M.KAPI=[-37,-31,-25,-19,-13,-7,7,13,19,25,31,37];M.KAPIEN=1.9;M.KAPIDER=9.4;const Pn=(s,t)=>(s-t+M.TUR*1.5)%M.TUR-M.TUR/2;function od(s,t,e,n){const i=M.SP+t;if(s=(s%M.TUR+M.TUR)%M.TUR,s<M.SN)e.set(i,0,M.BITIS-s);else if(s<M.SW){const r=(s-M.SN)/M.RY;e.set(Math.cos(r)*i,0,M.SPK-Math.sin(r)*i)}else if(s<M.SS)e.set(-i,0,M.SPK+(s-M.SW));else if(s<M.SE){const r=(s-M.SS)/M.RY;e.set(-Math.cos(r)*i,0,M.SPG+Math.sin(r)*i)}else e.set(i,0,M.SPG-(s-M.SE));return e}function Ir(s,t){return t<M.SPK?M.SN+Math.atan2(M.SPK-t,s)*M.RY:t>M.SPG?M.SS+Math.atan2(t-M.SPG,-s)*M.RY:s<0?M.SW+(t-M.SPK):t<=M.BITIS?M.BITIS-t:M.TUR-(t-M.BITIS)}function Fn(s,t,e){const n=Math.min(Math.max(t,M.SPK),M.SPG),i=s,r=t-n,a=Math.hypot(i,r);return e&&(a>1e-5?e.set(i/a,0,r/a):e.set(s<0?-1:1,0,0)),a-M.SP}function U_(s,t=0){for(const e of M.KAPI)if(Math.abs(s-e)<M.KAPIEN+t)return e;return null}function Pr(s,t,e){let n,i,r;if(t<=M.ZC){n=M.YAR-Math.abs(s),i=s>0?-1:1,r=0;const a=t-M.ZK,o=a<n?U_(s):null;o!==null&&a>-M.KAPIDER?a<0&&(n=M.KAPIEN-Math.abs(s-o),i=s>o?-1:1):a<n&&(n=a,i=0,r=1)}else{const a=Math.hypot(s,t-M.ZC);n=M.YAR-a,i=-s/Math.max(a,1e-5),r=-(t-M.ZC)/Math.max(a,1e-5)}return e&&e.set(i,0,r),n}const En=(s,t,e)=>new z(s,t,e),Ee={uZaman:{value:0},uRuzgar:{value:new Vt(0,0,0,.25)},uGunes:{value:En(.893,.407,-.19).normalize()},uIsik:{value:En(1.31,1.065,.785)},uGok:{value:En(.43,.425,.44)},uYer:{value:En(.345,.27,.2)},uSis:{value:new Vt(1.28,1.06,.78,8e-4)},uSisGunes:{value:En(2,1.5,.9)},uFirca:{value:null},uGY:{value:null},uGO:{value:null},uGU:{value:null},uGYM:{value:new Nt},uGOM:{value:new Nt},uGUM:{value:new Nt},uGolgeBoy:{value:new Vt(1/4096,1/2048,1/8192,1/2048)},uEkip:{value:[new Vt,new Vt,new Vt,new Vt]}},z_=`
#include <common>
#include <skinning_pars_vertex>
attribute vec4 aRenk;
#ifdef KALABALIK
attribute vec4 iYer; attribute vec4 iRenk; attribute vec4 iRenk2; attribute vec4 iEk; attribute vec3 aKol;
uniform vec4 uEkip[4];
#endif
uniform float uZaman; uniform vec4 uRuzgar; uniform float uEsnek;
varying vec3 vW; varying vec3 vN; varying vec3 vNd; varying vec4 vC; varying vec2 vUv; varying vec3 vDur;
float h1(float n) { return fract(sin(n) * 43758.5453); }
void main() {
  vec3 objectNormal = normal;
  vec3 transformed = position;
  vC = aRenk; vUv = uv;
  #ifdef RUZGAR
  {
    float e = uv.x * uEsnek; float f = dot(position, vec3(9.1, 7.3, 11.7));
    vec3 y = vec3(sin(uZaman * 7.1 + f) + 0.6 * sin(uZaman * 12.7 + f * 1.7), 0.55 * sin(uZaman * 9.3 + f * 1.3), sin(uZaman * 8.3 + f * 0.8));
    transformed += (y * 0.05 + uRuzgar.xyz) * e;
  }
  #endif
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <skinning_vertex>
  #ifdef KALABALIK
    float s = iRenk.a; float parca = aRenk.a;
    // en yakın arabalar: coşku (yakin) ve bakılan yön (enY). Seyirci gövdesini geçen arabalara çevirir.
    float yakin = 0.0, enW = 0.0; vec2 enY = vec2(0.0, 1.0);
    for (int i = 0; i < 4; i++) {
      vec2 dv = uEkip[i].xz - iYer.xz; float d = length(dv); yakin = max(yakin, uEkip[i].w * (1.0 - smoothstep(14.0, 60.0, d)));
      #ifndef UZAK
      float ww = uEkip[i].w * (1.0 - smoothstep(30.0, 170.0, d)); if (ww > enW) { enW = ww; enY = dv; }
      #endif
    }
    float istek = uRuzgar.w * 0.9 + yakin * 0.85;
    float dalga = 0.5 + 0.5 * sin(uZaman * (0.7 + s * 0.9) + s * 40.0 + (iYer.x + iYer.z) * 0.05);
    float kalk = smoothstep(0.35, 0.75, istek + (dalga - 0.5) * 0.5 - h1(s * 91.7) * 0.55 + 0.2);
    float zip = abs(sin(uZaman * (4.0 + s * 3.0) + s * 60.0)) * kalk * (0.03 + 0.10 * istek);
    float kol = max(kalk, 0.55 * smoothstep(0.80, 1.0, dalga) * step(h1(s * 61.3), 0.30)) * step(0.3, h1(s * 17.3)) * (0.6 + 0.4 * sin(uZaman * (5.0 + s * 4.0) + s * 30.0));   // otururken de ara sıra kol kalkar
    float tek = step(0.55, h1(s * 29.3));                                                        // yarısı tek kolunu sallar
    vec3 q = transformed + aKol * kol * mix(1.0, step(position.x, 0.0), tek);
    q.x += aKol.y * kol * 0.11 * sin(uZaman * (6.0 + s * 5.0) + s * 20.0);                       // kalkan kol sağa sola
    #ifndef UZAK
    if (parca > 3.5) {                                                                           // mendil: beşte birinde; kol kalkınca açılır, dalgalanır
      float gos = step(h1(s * 23.1), 0.22) * smoothstep(0.2, 0.6, kol);
      q += vec3(uv.x + 0.25 * uv.y * sin(uZaman * 11.0 + s * 9.0 + uv.x * 9.0), uv.y, 0.04 * sin(uZaman * 9.0 + uv.x * 20.0 + s * 4.0)) * gos;
    }
    #endif
    q.y *= iEk.y;
    q.x += sin(uZaman * (1.5 + s) + s * 50.0) * 0.03 * q.y;
    q.y += zip - iEk.z * (1.0 - kalk);
    float aci = iYer.w;
    #ifndef UZAK
    { float ah = atan(enY.x, enY.y), da = atan(sin(ah - aci), cos(ah - aci)); aci += clamp(da, -1.3, 1.3) * enW * (0.45 + 0.55 * h1(s * 5.1)); }   // yakındakiler arabaları izler
    #endif
    float c = cos(aci), si = sin(aci);
    vec3 wn = vec3(objectNormal.x * c + objectNormal.z * si, objectNormal.y, -objectNormal.x * si + objectNormal.z * c);
    vec4 w = vec4(iYer.xyz + vec3(q.x * c + q.z * si, q.y, -q.x * si + q.z * c), 1.0);
    vec3 ten = mix(vec3(0.50, 0.345, 0.255), vec3(0.31, 0.20, 0.14), iEk.x);
    vec3 sac = iRenk2.a > 0.5 ? iRenk2.rgb : mix(vec3(0.085, 0.06, 0.045), vec3(0.42, 0.34, 0.26), h1(s * 7.7) * h1(s * 3.1));     // örtülü baş ya da saç
    vec3 renk = parca < 0.5 ? iRenk.rgb : (parca < 1.5 ? ten : (parca < 2.5 ? sac : (parca < 3.5 ? iRenk2.rgb : mix(vec3(0.84, 0.81, 0.72), iRenk2.rgb, 0.45))));
    vC = vec4(renk * aRenk.rgb, 1.0);
  #else
    #ifdef USE_INSTANCING
      mat4 mm = modelMatrix * instanceMatrix;
    #else
      mat4 mm = modelMatrix;
    #endif
    vec4 w = mm * vec4(transformed, 1.0);
    vec3 wn = normalize(mat3(mm) * objectNormal);
  #endif
  #ifdef BAYRAK
    w.xyz += wn * (sin(uZaman * 2.3 + w.x * 0.4 + w.z * 0.4 + uv.y * 3.0) * 0.10 + sin(uZaman * 4.1 + uv.y * 5.0 + w.x) * 0.04) * aRenk.a;
  #endif
  vW = w.xyz; vN = wn;
  #ifdef DURUS
    vDur = position; vNd = normal;
  #else
    vDur = w.xyz; vNd = wn;
  #endif
  gl_Position = projectionMatrix * viewMatrix * w;
}`,N_=`
#include <common>
#include <packing>
layout(location = 0) out highp vec4 oRenk;
layout(location = 1) out highp vec4 oNormal;
uniform sampler2D uFirca; uniform sampler2D uYazi;
uniform sampler2D uGY; uniform sampler2D uGO; uniform sampler2D uGU;
uniform mat4 uGYM; uniform mat4 uGOM; uniform mat4 uGUM; uniform vec4 uGolgeBoy;
uniform vec3 uGunes; uniform vec3 uIsik; uniform vec3 uGok; uniform vec3 uYer; uniform vec4 uSis; uniform vec3 uSisGunes; uniform float uZaman;
uniform vec3 uRenk; uniform vec3 uRenk2; uniform float uBenek; uniform vec4 uBlok; uniform vec4 uParlak;
#ifdef IZ
uniform sampler2D uIz; uniform vec4 uIzAlan;
#endif
uniform float uFircaOlcek; uniform float uFircaGuc; uniform float uLekeGuc; uniform float uTarama; uniform float uYaziGuc; uniform float uCizgi;
varying vec3 vW; varying vec3 vN; varying vec3 vNd; varying vec4 vC; varying vec2 vUv; varying vec3 vDur;

float hash1(float n) { return fract(sin(n) * 43758.5453); }
float hash2(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
vec3 fir(vec2 u) { return texture(uFirca, u).rgb; }
vec3 ucYon(vec3 p, vec3 n) { vec3 w = pow(abs(n), vec3(4.0)); w /= (w.x + w.y + w.z); return fir(p.zy) * w.x + fir(p.xz + 0.37) * w.y + fir(p.xy + 0.71) * w.z; }
vec2 huc(vec2 p) {
  vec2 i = floor(p), f = fract(p); float a = 8.0, b = 8.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)); vec2 o = vec2(hash2(i + g), hash2(i + g + 17.3)); vec2 q = g + o - f; float d = dot(q, q);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return sqrt(vec2(a, b));
}
float golgeOku(sampler2D m, vec3 sc, vec2 tx) {
  float s = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) s += step(sc.z, unpackRGBAToDepth(texture(m, sc.xy + vec2(float(i), float(j)) * tx)));
  return s / 9.0;
}
// Üç harita: yakın ve orta her karede (at, araba, sürücü), uzak bir kez (yapılar).
float Golge(vec3 ws, vec3 n, float boz) {
  float egim = 1.0 + 2.0 * (1.0 - clamp(dot(n, uGunes), 0.0, 1.0));
  float su = 1.0;
  vec4 c = uGUM * vec4(ws + n * (0.09 * egim), 1.0);
  if (c.x > 0.002 && c.x < 0.998 && c.y > 0.002 && c.y < 0.998 && c.z < 1.0) su = golgeOku(uGU, vec3(c.xy + boz * uGolgeBoy.zw * 2.5, c.z - 0.0007), uGolgeBoy.zw);
  float sd = 1.0;
  vec4 a = uGYM * vec4(ws + n * (0.025 * egim), 1.0);
  vec2 k = abs(a.xy - 0.5) * 2.0; float ic = max(k.x, k.y);
  if (ic < 1.0 && a.z < 1.0 && a.z > 0.0) sd = golgeOku(uGY, vec3(a.xy + boz * uGolgeBoy.x * 2.0, a.z - 0.0004), vec2(uGolgeBoy.x));
  if (ic > 0.85) {
    float so = 1.0; vec4 b = uGOM * vec4(ws + n * (0.10 * egim), 1.0); vec2 kb = abs(b.xy - 0.5) * 2.0;
    if (max(kb.x, kb.y) < 1.0 && b.z < 1.0 && b.z > 0.0) so = golgeOku(uGO, vec3(b.xy, b.z - 0.0012), vec2(uGolgeBoy.y));
    sd = mix(sd, so, smoothstep(0.85, 1.0, ic));
  }
  return min(su, sd);
}
vec3 Aydinlat(vec3 alb, vec3 n, vec3 f1) {
  float boz = f1.r - 0.5;
  float gg = Golge(vW, n, boz);
  float ndl = dot(n, uGunes);
  float g2 = smoothstep(0.22, 0.78, gg + boz * 0.55);
  float is = smoothstep(-0.12, 0.62, ndl + boz * 0.42) * g2;
  vec3 cev = mix(uYer, uGok, n.y * 0.5 + 0.5); cev *= 1.0 + 0.25 * clamp(ndl * 0.5 + 0.5, 0.0, 1.0);
  #ifdef KALABALIK
  cev += vec3(0.36, 0.345, 0.32);                                        // pistin kumundan tribüne vuran ışık: gölgedeki kalabalık kararmasın
  #endif
  #ifdef KISI
  // At, sürücü, araba: boyalı biçim. Işıkta düz kalmaz (güneşe dönük yüz en açık), güneşe sırtı dönük yüzde çekirdek gölge, alttan kumun sıcak yansısı.
  is *= 0.64 + 0.36 * clamp(ndl * 1.2, 0.0, 1.0);
  cev *= mix(0.68, 1.0, smoothstep(-0.75, 0.30, ndl + boz * 0.3));
  cev += uIsik * vec3(0.46, 0.36, 0.24) * (max(0.0, -n.y) * 0.34 + 0.04);
  #endif
  vec3 r = alb * (cev + uIsik * is);
  #ifdef KALABALIK
  r = max(vec3(0.0), mix(vec3(dot(r, vec3(0.3, 0.56, 0.14))), r, 1.08));                    // giysi renkleri canlı kalsın
  #endif
  float kar = 1.0 - clamp(is * 1.6 + dot(cev, vec3(0.33)) * 0.25, 0.0, 1.0);
  r *= 1.0 - kar * smoothstep(0.52, 0.30, f1.b) * uTarama;               // gölgede çapraz tarama
  vec3 V = normalize(cameraPosition - vW);
  float fr = pow(1.0 - clamp(dot(n, V), 0.0, 1.0), 3.0); r += alb * uGok * fr * 0.35;
  if (uParlak.w > 0.0) {
    vec3 H = normalize(V + uGunes); float s = pow(clamp(dot(n, H) + boz * 0.10, 0.0, 1.0), uParlak.w);
    r += uParlak.rgb * smoothstep(0.25, 0.75, s) * (0.25 + 0.75 * g2);
    vec3 R = reflect(-V, n); r += uParlak.rgb * 0.28 * smoothstep(-0.1, 0.9, R.y + boz * 0.3);
  }
  return r;
}
vec3 Sisle(vec3 r) {
  vec3 d = vW - cameraPosition; float u = length(d); vec3 V = d / u;
  float k = 1.0 - exp(-pow(u * uSis.w, 1.15)); k *= exp(-max(0.0, vW.y - 10.0) * 0.006);
  float g = pow(clamp(dot(V, uGunes), 0.0, 1.0), 5.0);
  return mix(r, mix(uSis.rgb, uSisGunes, g), clamp(k, 0.0, 1.0));
}
#ifdef ZEMIN
// Kum: izler pist boyunca akar, virajda döner. Akış koordinatı x ekseninde simetriktir, hiçbir yerde kopmaz.
vec2 akis(vec3 w) { float zz = w.z - ${M.SPG.toFixed(1)}; if (zz <= 0.0) return vec2(w.z, abs(w.x)); return vec2(${M.SPG.toFixed(1)} + atan(zz, abs(w.x)) * 20.0, length(vec2(w.x, zz))); }
// Tarak izleri: yarıştan önce kum pist boyunca taranır. Her geçiş 2,2 m enindedir; dişler 13 cm arayla ince çizgi bırakır.
// Dönen: x diş çizgisi (−1…1), y geçişler arasındaki sınır çizgisi (0…1), z geçişten geçişe ton farkı (−1…1). Uzakta, piksel izden büyüdükçe silinir.
vec3 tarak(vec2 u) {
  float y = u.y + (fir(vec2(u.x * 0.004, 0.37)).g - 0.5) * 0.9 + (fir(vec2(u.x * 0.03, 0.71)).r - 0.5) * 0.12; float fw = fwidth(y);
  float g = y / 2.2; float gq = min(fract(g), 1.0 - fract(g)) * 2.2;
  float sinir = smoothstep(0.11 + fw, 0.02, gq) * clamp(1.6 - fw / 0.5, 0.0, 1.0);
  float d = y / 0.13 + hash1(floor(g)) * 3.0; float dis = abs(fract(d) - 0.5) * 4.0 - 1.0;
  return vec3(dis * clamp(1.0 - fw / 0.04, 0.0, 1.0), sinir, (hash1(floor(g) * 3.7 + 1.3) - 0.5) * 2.0 * clamp(1.5 - fw / 1.4, 0.0, 1.0));
}
#endif
vec3 Albedo(inout vec3 n, out vec3 f1) {
  vec3 nd = normalize(vNd);
  f1 = ucYon(vDur * uFircaOlcek, nd); vec3 f2 = ucYon(vDur * uFircaOlcek * 0.19 + 0.31, nd);
  vec3 a;
  #if defined(ZEMIN)
    vec2 u = akis(vW); float uz = length(vW - cameraPosition);
    vec3 a1 = fir(u * vec2(0.05, 0.16)), a2 = fir(u * vec2(0.012, 0.055) + 0.4), a3 = fir(vW.xz * 0.055), ince = fir(u * vec2(0.16, 0.62) + 0.2);
    float yak = clamp(1.3 - uz / 70.0, 0.0, 1.0); vec4 t0 = vec4(0.0, 0.0, 0.0, 1.0);
    #ifdef IZ
    vec2 iu = (vW.xz - uIzAlan.xy) * uIzAlan.zw; t0 = texture(uIz, iu);                // yarışın bıraktığı izler: r tekerlek oluğu, a eşelenmiş kum
    #endif
    float bz = smoothstep(0.06, 0.40, t0.a + t0.r);                                   // 0: taranmış, dokunulmamış kum; 1: atların ve tekerlerin bozduğu kum
    a = uRenk; a *= 1.0 + ((a1.r - 0.5) * 0.18 + (a2.g - 0.5) * 0.22 + (a3.g - 0.5) * 0.20) * mix(0.5, 1.0, bz) + (ince.b - 0.5) * 0.14 * yak;
    #ifdef IZ
    { vec3 tr = tarak(u) * (1.0 - bz); a *= (1.0 + tr.x * 0.11 + tr.z * 0.055) * (1.0 - 0.30 * tr.y); }   // taranmış kum: diş çizgileri, geçiş sınırları, geçişten geçişe ton
    #endif
    a = mix(a, a * vec3(1.12, 0.97, 0.80), clamp((a2.r - 0.5) * 1.4, 0.0, 1.0)); a = mix(a, a * vec3(0.92, 0.96, 1.0), clamp((0.48 - a3.b) * 1.2, 0.0, 1.0));
    vec2 h = huc(u * vec2(1.15, 1.5)); float na = smoothstep(0.16, 0.10, h.x) * smoothstep(0.03, 0.09, h.x) * yak * smoothstep(0.42, 0.62, a2.b) * smoothstep(0.10, 0.45, t0.a); a *= 1.0 - 0.38 * na;
    float zs = clamp(vW.z, ${M.SPK.toFixed(1)}, ${M.SPG.toFixed(1)}); float ds = length(vec2(vW.x, vW.z - zs)) - ${M.SP.toFixed(1)};
    float dw = vW.z <= ${M.ZC.toFixed(1)} ? ${M.YAR.toFixed(1)} - abs(vW.x) : ${M.YAR.toFixed(1)} - length(vec2(vW.x, vW.z - ${M.ZC.toFixed(1)}));
    a *= mix(0.66, 1.0, smoothstep(0.0, 1.5, ds + (a1.g - 0.5) * 0.5)) * mix(0.70, 1.0, smoothstep(0.0, 1.8, dw + (a1.b - 0.5) * 0.5));
    float cz = smoothstep(0.30, 0.16, abs(vW.z - ${M.BITIS.toFixed(1)} + (a3.r - 0.5) * 0.1)) * step(${M.SP.toFixed(1)}, vW.x) * smoothstep(0.2, 0.55, ince.r + 0.2);
    a = mix(a, vec3(0.88, 0.86, 0.80), cz * 0.85);                         // bitiş çizgisi: kireç
    #ifdef IZ
    {                                                                      // yarışın bıraktığı izler
      float tx = texture(uIz, iu + vec2(0.13 * uIzAlan.z, 0.0)).r, tz = texture(uIz, iu + vec2(0.0, 0.13 * uIzAlan.w)).r;
      float kab = clamp(((tx - t0.r) * uGunes.x + (tz - t0.r) * uGunes.z) * 3.0, -1.0, 1.0);
      float oluk = smoothstep(0.10, 0.90, t0.r);
      a *= 1.0 - 0.17 * t0.a * smoothstep(0.2, 0.75, ince.r + a1.b * 0.5);       // nalların eşelediği kum: koyu, benekli
      a *= mix(vec3(1.0), vec3(0.50, 0.455, 0.41) * (1.0 + (a1.g - 0.5) * 0.3), oluk * 0.92);   // tekerlek oluğu: aynı kumun gölgede kalan dibi
      a *= 1.0 + kab * 0.42;                                                     // oluğun güneşe bakan kenarı açık, öteki gölgede
    }
    #endif
    n = normalize(n + vec3((a1.r - 0.5) * 0.22, 0.0, (ince.g - 0.5) * 0.22) * yak);
    f1 = a1; f1.r = mix(a1.r, a3.r, 0.5);
    return clamp(a, 0.0, 1.0);
  #elif defined(AT)
    // köşe rengi: r koyuluk (bacak, burun, yele), g dip gölgesi, b benek maskesi, a eğrilik (çukur < 0.5 < tümsek)
    // Kır don: koyu ağın içinde açık benekler (10 cm), sağrıya doğru koyulaşır; iri lekeler tonu oynatır. Doru ve yağızda benek yok, ton oynar.
    vec2 h = huc(vec2(vDur.z * 9.0 + vDur.x * 3.0, vDur.y * 9.0) + (f2.rg - 0.5) * 1.1);
    float ben = smoothstep(0.46, 0.10, h.x) * smoothstep(0.30, 0.62, f2.r + (f1.g - 0.5) * 0.3);            // yumuşak açık benek, öbek öbek
    float k = clamp(vC.r + (f1.r - 0.5) * 0.22 + (f2.g - 0.5) * 0.18, 0.0, 1.0);
    float ton = 1.0 + uBenek * vC.b * (ben * 0.25 - 0.08 - 0.20 * smoothstep(0.15, -0.85, vDur.z)) + (f2.b - 0.5) * 0.24 * (1.0 - 0.4 * uBenek);
    ton *= mix(0.80, 1.0, smoothstep(0.72, 1.42, vDur.y));                                                  // karın ve bacak üstü bir ton koyu
    a = mix(uRenk * ton, uRenk2, k) * mix(0.46, 1.0, vC.g) * (1.0 + (vC.a - 0.5) * 0.80);
    a = mix(a, vec3(0.020, 0.015, 0.012), smoothstep(0.45, 0.80, vC.b) * step(1.14, vDur.z) * step(1.5, vDur.y));      // göz: her donda koyu
  #else
    a = vC.rgb * uRenk;
  #endif
  #ifdef BLOK
  {
    vec2 u = vUv / uBlok.xy; float ss = floor(u.y); u.x += fract(ss * 0.5) + hash1(ss * 3.1) * 0.23 * uBlok.w; vec2 id = vec2(floor(u.x), ss); vec2 q = fract(u);
    vec2 e = min(q, 1.0 - q) * uBlok.xy; float d = min(e.x, e.y) + (f1.g - 0.5) * 0.02; float w = fwidth(vUv.y) + fwidth(vUv.x);
    float ciz = smoothstep(uBlok.z + w * 0.6, uBlok.z * 0.3, d) * clamp(1.6 - w * 7.0, 0.0, 1.0); float t = hash2(id);
    a *= (1.0 + (t - 0.5) * 0.22 * clamp(1.5 - w * 2.0, 0.0, 1.0)) * (1.0 - 0.42 * ciz);
  }
  #endif
  a *= 1.0 + (f1.r - 0.5) * uFircaGuc + (f2.g - 0.5) * uLekeGuc;
  a = mix(a, a * vec3(1.10, 0.98, 0.84), clamp((f2.r - 0.5) * 1.6 * uLekeGuc, 0.0, 1.0));
  a = mix(a, a * vec3(0.90, 0.98, 1.08), clamp((0.5 - f2.b) * 1.4 * uLekeGuc, 0.0, 1.0));
  #ifdef YAZI
  { float y = texture(uYazi, vUv).r; float y2 = texture(uYazi, vUv + vec2(0.0022, -0.0014)).r; a *= 1.0 - uYaziGuc * y + uYaziGuc * 0.7 * clamp(y2 - y, 0.0, 1.0); }
  #endif
  #ifdef KABARTMA
  { float y0 = texture(uYazi, vUv).r, y1 = texture(uYazi, vUv + vec2(0.004)).r; a *= 0.80 + 0.28 * y0 + 1.1 * (y0 - y1); }
  #endif
  #ifdef AMBLEM
  { float am = texture(uYazi, vUv).r; a = mix(a, vec3(0.82, 0.60, 0.21) * (0.8 + 0.4 * f1.r), am); }
  #endif
  #ifdef SU
  n = normalize(n + vec3(fir(vW.xz * 0.31 + uZaman * 0.03).r - 0.5, 0.0, fir(vW.zx * 0.27 - uZaman * 0.025).g - 0.5) * 0.7);
  #endif
  return clamp(a, 0.0, 1.0);
}
void main() {
  vec3 n = normalize(vN);
  #ifdef CIFT
  if (!gl_FrontFacing) n = -n;
  #endif
  vec3 f1; vec3 a = Albedo(n, f1);
  oRenk = vec4(Sisle(Aydinlat(a, n, f1)), 1.0);
  oNormal = vec4(n * 0.5 + 0.5, uCizgi);
}`;function be(s={}){const t={};(s.tur||[]).forEach(i=>{t[i]=1}),s.cift===!0&&(t.CIFT=1);const e={...Ee,uYazi:{value:s.yazi||null},uRenk:{value:En(...s.renk||[1,1,1])},uRenk2:{value:En(...s.renk2||[.08,.07,.07])},uBenek:{value:s.benek??1},uBlok:{value:new Vt(...s.blok||[1.6,.7,.02,1])},uParlak:{value:new Vt(...s.parlak||[0,0,0,0])},uFircaOlcek:{value:s.olcek??.35},uFircaGuc:{value:s.firca??.35},uLekeGuc:{value:s.leke??.35},uTarama:{value:s.tarama??.35},uYaziGuc:{value:s.yaziGuc??.5},uCizgi:{value:s.cizgi??1},uEsnek:{value:s.esnek??1}};s.iz&&(t.IZ=1,e.uIz={value:s.iz.rt.texture},e.uIzAlan={value:s.iz.alan});const n=new on({glslVersion:Ga,defines:t,uniforms:e,vertexShader:z_,fragmentShader:N_,side:s.cift?Ln:jn});return n.name=s.ad||"boya",n}function F_(){return new on({glslVersion:Ga,side:tn,depthWrite:!1,uniforms:{uFirca:Ee.uFirca,uGunes:Ee.uGunes,uZaman:Ee.uZaman,uTepe:{value:En(1.5,1.3,.96)},uOrta:{value:En(1.95,1.5,.95)},uUfuk:{value:En(2.5,1.85,1.08)},uGunesR:{value:En(3,2.3,1.36)},uBulut:{value:En(1.35,1.22,1.05)}},vertexShader:"varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
layout(location = 0) out highp vec4 oRenk;
layout(location = 1) out highp vec4 oNormal;
uniform sampler2D uFirca; uniform vec3 uGunes; uniform float uZaman; uniform vec3 uTepe; uniform vec3 uOrta; uniform vec3 uUfuk; uniform vec3 uGunesR; uniform vec3 uBulut;
varying vec3 vD;
vec3 fir(vec2 u) { return texture(uFirca, u).rgb; }
void main() {
  vec3 d = normalize(vD); float y = max(d.y, 0.0); float s = clamp(dot(d, uGunes), 0.0, 1.0);
  vec2 u = d.xz / (y * 1.6 + 0.22);
  vec3 b1 = fir(u * 0.10 + uZaman * 0.0006), b2 = fir(u * vec2(0.23, 0.16) + 0.3 + uZaman * 0.001), b3 = fir(d.xz * 0.9 + y * 0.7);
  vec3 r = mix(uUfuk, uOrta, smoothstep(0.0, 0.20, y + (b3.r - 0.5) * 0.05)); r = mix(r, uTepe, smoothstep(0.12, 0.62, y + (b3.g - 0.5) * 0.12));
  float bl = smoothstep(0.46, 0.70, b1.g * 0.62 + b2.g * 0.38 + (b2.r - 0.5) * 0.18); float ic = smoothstep(0.50, 0.80, b1.g * 0.5 + b2.r * 0.5);
  vec3 bc = mix(mix(uOrta, uUfuk, 0.6) * 1.12, uBulut, ic * 0.75); bc += uGunesR * pow(s, 6.0) * 0.30 * (1.0 - ic * 0.6);
  r = mix(r, bc, bl * 0.80 * smoothstep(0.0, 0.10, y));
  r *= 1.0 + (b3.r - 0.5) * 0.10 + (b2.b - 0.5) * 0.07;
  r += uGunesR * (pow(s, 14.0) * 0.30 + pow(s, 220.0) * 0.7 + smoothstep(0.9988, 0.9993, s) * 1.4 * (1.0 - bl * 0.7));
  r = mix(r, uUfuk * 0.92, smoothstep(0.0, -0.05, d.y));
  oRenk = vec4(r, 1.0); oNormal = vec4(0.5, 0.5, 1.0, 0.0);
}`})}const Ts=new z;class O_{constructor(t,e={}){this.L=Ee.uGunes.value;const n=e.yakin||4096,i=e.orta||2048,r=e.uzak||[8192,2048],a=(o,c)=>{const l=new rd(16777215,0);return l.castShadow=!0,l.shadow.mapSize.set(o,c),t.add(l,l.target),l};this.yakin=a(n,n),this.orta=a(i,i),this.uzak=a(r[0],r[1]),this.uzak.shadow.autoUpdate=!1,this.z=this.L.clone(),this.x=new z(0,1,0).cross(this.z).normalize(),this.y=this.z.clone().cross(this.x),this._kur(this.yakin,34,n),this._kur(this.orta,150,i),this._uzakKur(),Ee.uGolgeBoy.value.set(1/n,1/i,1/r[0],1/r[1]),Ee.uGYM.value=this.yakin.shadow.matrix,Ee.uGOM.value=this.orta.shadow.matrix,Ee.uGUM.value=this.uzak.shadow.matrix}_kur(t,e,n){const i=t.shadow.camera;i.left=-e,i.right=e,i.top=e,i.bottom=-e,i.near=60,i.far=420,i.updateProjectionMatrix(),t.userData.piksel=2*e/n}_uzakKur(){const t=new z(0,10,28),e=t.clone().addScaledVector(this.L,420),n=[1e9,-1e9,1e9,-1e9,1e9,-1e9];for(const r of[-66,66])for(const a of[-1,38])for(const o of[-216,272]){const c=Ts.set(r,a,o).sub(e),l=c.dot(this.x),u=c.dot(this.y),h=-c.dot(this.z);n[0]=Math.min(n[0],l),n[1]=Math.max(n[1],l),n[2]=Math.min(n[2],u),n[3]=Math.max(n[3],u),n[4]=Math.min(n[4],h),n[5]=Math.max(n[5],h)}const i=this.uzak.shadow.camera;i.left=n[0]-2,i.right=n[1]+2,i.bottom=n[2]-2,i.top=n[3]+2,i.near=n[4]-5,i.far=n[5]+5,i.updateProjectionMatrix(),this.uzak.position.copy(e),this.uzak.target.position.copy(t),this.uzakOlcu=[(i.right-i.left)/this.uzak.shadow.mapSize.x,(i.top-i.bottom)/this.uzak.shadow.mapSize.y]}guncelle(t,e){const n=(i,r)=>{Ts.copy(t).addScaledVector(e,r),Ts.y=0;const a=i.userData.piksel,o=Math.round(Ts.dot(this.x)/a)*a,c=Math.round(Ts.dot(this.y)/a)*a,l=Ts.dot(this.z);i.target.position.set(0,0,0).addScaledVector(this.x,o).addScaledVector(this.y,c).addScaledVector(this.z,l),i.position.copy(i.target.position).addScaledVector(this.L,240)};n(this.yakin,12),n(this.orta,55),Ee.uGY.value=this.yakin.shadow.map?this.yakin.shadow.map.texture:null,Ee.uGO.value=this.orta.shadow.map?this.orta.shadow.map.texture:null,Ee.uGU.value=this.uzak.shadow.map?this.uzak.shadow.map.texture:null}pisir(t,e,n,i,r){i.traverse(o=>{o.isMesh&&!o.userData.golgesiz&&(o.castShadow=!0)});const a=r.visible;r.visible=!1,this.uzak.shadow.needsUpdate=!0,t.render(e,n),i.traverse(o=>{o.isMesh&&(o.castShadow=!1)}),r.visible=a,Ee.uGU.value=this.uzak.shadow.map?this.uzak.shadow.map.texture:null}}const cd=new Xe;cd.setAttribute("position",new Ie([-1,-1,0,3,-1,0,-1,3,0],3));const B_="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",G_=`
uniform sampler2D tRenk; uniform sampler2D tNormal; uniform sampler2D tDerin;
uniform vec2 uCoz; uniform vec2 uNF; uniform float uBoy; uniform float uCizgi; uniform float uKalin; uniform vec3 uCRenk; uniform float uHam;
varying vec2 vUv;
vec3 S(vec2 u) { return min(texture2D(tRenk, u).rgb, vec3(6.0)); }
float IZ(vec2 u) { float d = texture2D(tDerin, u).r; return (1.0 - d) * (1.0 - uNF.x / uNF.y) + uNF.x / uNF.y; }   // = yakın düzlem / uzaklık
void main() {
  vec2 px = 1.0 / uCoz; float ol = uCoz.y / 1080.0;
  float i0 = IZ(vUv); float z0 = uNF.x / i0;
  if (uHam > 0.5) { gl_FragColor = vec4(S(vUv), 1.0); return; }
  // Kuwahara: dört çeyrek; en düz olanın ortalaması ağır basar
  float yak = clamp(1.15 - z0 / 320.0, 0.0, 1.0); float R = uBoy * ol * mix(0.55, 1.0, yak); vec2 st = px * max(1.0, R / 2.0);
  vec3 top = vec3(0.0); float ag = 0.0;
  for (int k = 0; k < 4; k++) {
    vec2 y = vec2((k == 1 || k == 3) ? 1.0 : -1.0, (k >= 2) ? 1.0 : -1.0); vec3 m = vec3(0.0); float v = 0.0;
    for (int a = 0; a < 3; a++) for (int b = 0; b < 3; b++) { vec3 c = S(vUv + y * st * vec2(float(a), float(b))); m += c; float l = dot(c, vec3(0.3, 0.55, 0.15)); v += l * l; }
    m /= 9.0; float l2 = dot(m, vec3(0.3, 0.55, 0.15)); v = max(0.0, v / 9.0 - l2 * l2) / (l2 * l2 + 0.02);
    float w = 1.0 / (1.0 + pow(v * 260.0, 2.2)); top += m * w; ag += w;
  }
  vec3 r = top / ag;
  // Çizgi: düzlemde sıfır veren ikinci türev (siluet) + normal kırılması (iç kenar)
  vec2 e = px * uKalin * ol;
  float il = IZ(vUv - vec2(e.x, 0.0)), ir = IZ(vUv + vec2(e.x, 0.0)), it = IZ(vUv + vec2(0.0, e.y)), ib = IZ(vUv - vec2(0.0, e.y));
  float de = max(abs(il + ir - 2.0 * i0), abs(it + ib - 2.0 * i0)) / max(max(i0, max(max(il, ir), max(it, ib))), 1e-7);
  vec4 n0 = texture2D(tNormal, vUv);
  vec4 nl = texture2D(tNormal, vUv - vec2(e.x, 0.0)), nr = texture2D(tNormal, vUv + vec2(e.x, 0.0)), nt = texture2D(tNormal, vUv + vec2(0.0, e.y)), nb = texture2D(tNormal, vUv - vec2(0.0, e.y));
  float ne = max(length(nl.xyz - nr.xyz), length(nt.xyz - nb.xyz)) * 2.0;
  float zn = uNF.x / max(max(i0, max(il, ir)), max(it, ib));                      // en yakın komşunun uzaklığı
  // siluet çizgisinin kalınlığını öndeki yüzey belirler (ince dizgin, yele gibi şeyler çevresini karartmasın); iç kenarınkini yüzeyin kendisi
  float sa = n0.a, im = i0; if (il > im) { im = il; sa = nl.a; } if (ir > im) { im = ir; sa = nr.a; } if (it > im) { im = it; sa = nt.a; } if (ib > im) { im = ib; sa = nb.a; }
  float c = max(smoothstep(0.012, 0.05, de) * sa, smoothstep(0.45, 1.2, ne) * clamp(1.2 - zn / 95.0, 0.0, 1.0) * 0.85 * n0.a);
  c *= mix(1.0, 0.38, clamp(zn / 230.0, 0.0, 1.0));
  r = mix(r, uCRenk * (0.6 + 0.8 * dot(r, vec3(0.33))), clamp(c * uCizgi, 0.0, 1.0));
  gl_FragColor = vec4(r, 1.0);
}`,V_=`
uniform sampler2D tGirdi; uniform sampler2D tKagit; uniform float uDoy; uniform float uKon; uniform float uKose; uniform float uPoz; uniform float uOl; uniform float uKarart; uniform float uTaban; uniform float uKaldir;
uniform sampler2D tDerin; uniform vec2 uNF; uniform vec4 uHiz; uniform vec4 uKor1; uniform vec4 uKor2;
varying vec2 vUv;
// Hız bulanıklığı: görüntü, kameranın gittiği noktadan (uHiz.xy) dışa doğru akar; yakın yer çok, uzak az akar (derinlikten).
// Oyuncunun arabası ve atları kamerayla birlikte gittiği için korunur (uKor1, uKor2: merkez, yarıçap, ağırlık).
float koru(vec4 k) { return k.w * (1.0 - smoothstep(k.z * 0.8, k.z * 1.7, length((vUv - k.xy) * vec2(uHiz.w, 1.0)))); }
void main() {
  vec3 r;
  if (uHiz.z > 0.004) {
    float d = texture2D(tDerin, vUv).r; float z = uNF.x / ((1.0 - d) * (1.0 - uNF.x / uNF.y) + uNF.x / uNF.y);
    vec2 q = vUv - uHiz.xy; float uz = length(q * vec2(uHiz.w, 1.0));
    vec2 v = q * (uHiz.z * min(0.34 / z, 0.13) * (1.0 - max(koru(uKor1), koru(uKor2))) * smoothstep(0.10, 0.55, uz));
    float j = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5; r = vec3(0.0);
    for (int i = 0; i < TAP; i++) r += texture2D(tGirdi, vUv + v * ((float(i) + 0.5 + j) / float(TAP) - 0.5)).rgb;
    r *= uPoz / float(TAP);
  } else r = texture2D(tGirdi, vUv).rgb * uPoz;
  r = (r * (2.51 * r + 0.03)) / (r * (2.43 * r + 0.59) + 0.14);                // film eğrisi
  float g = dot(r, vec3(0.3, 0.56, 0.14)); r = mix(vec3(g) * vec3(1.05, 0.99, 0.90), r, uDoy);
  // Kontrast: ortanın üstü doğrusal, altı üs eğrisi. Doğrusal kontrast koyu renklerde zayıf kanalı sıfıra kırpıyordu;
  // koyu kırmızı, kahve, mavi o zaman saf renge dönüyor (deri kırmızı, doru at turuncu). Üs eğrisi hiçbir kanalı sıfırlamaz.
  r = mix(0.24 * pow(max(r, vec3(0.0)) / 0.24, vec3(uTaban)), (r - 0.24) * uKon + 0.24, step(vec3(0.24), r));
  r = mix(r, sqrt(r) * 0.42, uKaldir * (1.0 - smoothstep(0.0, 0.10, g)));    // koyular tıkanmasın
  float kagit = texture2D(tKagit, gl_FragCoord.xy / (512.0 * uOl)).r - 0.5; r *= 1.0 + kagit * 0.16;
  vec2 q = vUv - 0.5; r *= 1.0 - uKose * smoothstep(0.28, 0.85, dot(q, q) * 2.3);
  r = pow(clamp(r, 0.0, 1.0), vec3(1.0 / 2.2));
  r = r * 0.945 + vec3(0.058, 0.050, 0.042);                                   // boyada saf siyah olmaz: en koyu yer sıcak koyu kahve
  r *= 1.0 - uKarart;
  gl_FragColor = vec4(r, 1.0);
}`;class H_{constructor(t,e,n=!1){this.r=t,this.kam=new to(-1,1,1,-1,0,1),this.ic=1,this.rtA=new $n(4,4,{count:2,type:os,minFilter:Fe,magFilter:Fe,depthTexture:new hl(4,4)}),this.rtA.textures[1].minFilter=this.rtA.textures[1].magFilter=Ze,this.rtB=new $n(4,4,{type:os,minFilter:Fe,magFilter:Fe,depthBuffer:!1});const i=(a,o)=>new on({uniforms:o,vertexShader:B_,fragmentShader:a,depthTest:!1,depthWrite:!1});this.boyaM=i(G_,{tRenk:{value:this.rtA.textures[0]},tNormal:{value:this.rtA.textures[1]},tDerin:{value:this.rtA.depthTexture},uCoz:{value:new Jt(4,4)},uNF:{value:new Jt(.3,1500)},uBoy:{value:3.2},uCizgi:{value:1},uKalin:{value:1.3},uCRenk:{value:new z(.105,.068,.05)},uHam:{value:0}}),this.sonM=i(V_,{tGirdi:{value:this.rtB.texture},tKagit:{value:e},uDoy:{value:.99},uKon:{value:1.21},uKose:{value:.34},uPoz:{value:.375},uOl:{value:1},uKarart:{value:0},uTaban:{value:1.5},uKaldir:{value:.06},tDerin:{value:this.rtA.depthTexture},uNF:{value:new Jt(.3,1500)},uHiz:{value:new Vt(.5,.5,0,1.78)},uKor1:{value:new Vt(.5,.4,.1,0)},uKor2:{value:new Vt(.5,.4,.1,0)}}),this.sonM.defines={TAP:n?6:9};const r=a=>{const o=new no,c=new ve(cd,a);return c.frustumCulled=!1,o.add(c),o};this.sahB=r(this.boyaM),this.sahS=r(this.sonM)}boyut(t,e,n){this.ic=n;const i=Math.max(8,Math.round(t*n)),r=Math.max(8,Math.round(e*n));i===this.rtA.width&&r===this.rtA.height||(this.rtA.setSize(i,r),this.rtB.setSize(i,r),this.boyaM.uniforms.uCoz.value.set(i,r),this.sonM.uniforms.uOl.value=e/1080)}ciz(t,e,n){const i=this.r;i.setRenderTarget(this.rtA),i.render(t,e),this.boyaM.uniforms.uNF.value.set(e.near,e.far),this.sonM.uniforms.uNF.value.set(e.near,e.far),this.sonM.uniforms.uHiz.value.w=e.aspect,i.setRenderTarget(this.rtB),i.render(this.sahB,this.kam),n&&(i.autoClear=!1,i.render(n,e),i.autoClear=!0),i.setRenderTarget(null),i.render(this.sahS,this.kam)}}class qe{constructor(){this.p=[],this.c=[],this.u=[],this.i=[],this.n=0}v(t,e,n,i,r=0,a=0){return this.p.push(t,e,n),this.c.push(i[0],i[1],i[2],i[3]??1),this.u.push(r,a),this.n++}dort(t,e,n,i,r,a,o){const c=e[0]-t[0],l=e[1]-t[1],u=e[2]-t[2],h=i[0]-t[0],d=i[1]-t[1],f=i[2]-t[2];let m=l*f-u*d,v=u*h-c*f,g=c*d-l*h;if(m*m+v*v+g*g<1e-12){const A=n[0]-t[0],w=n[1]-t[1],k=n[2]-t[2];m=l*k-u*w,v=u*A-c*k,g=c*w-l*A}const p=a?m*a[0]+v*a[1]+g*a[2]<0:!1,y=Array.isArray(r[0])?r:[r,r,r,r],x=this.n,_=[t,e,n,i];for(let A=0;A<4;A++)this.v(_[A][0],_[A][1],_[A][2],y[A],o?o[A][0]:0,o?o[A][1]:0);return p?this.i.push(x,x+2,x+1,x,x+3,x+2):this.i.push(x,x+1,x+2,x,x+2,x+3),this}kutu(t,e,n,i,r,a,o,c={}){const l=Math.cos(c.ry||0),u=Math.sin(c.ry||0),h=i/2,d=r/2,f=a/2,m=c.alt!=null?[o[0]*c.alt,o[1]*c.alt,o[2]*c.alt,o[3]??1]:o,v=c.u0||0,g=(x,_,A)=>[t+x*l+A*u,e+_,n-x*u+A*l],p=(x,_)=>[x*l+_*u,0,-x*u+_*l],y=(x,_,A,w,k,D,b)=>this.dort(g(x,-d,_),g(A,-d,w),g(A,d,w),g(x,d,_),[m,m,o,o],p(k,D),[[v,e-d],[v+b,e-d],[v+b,e+d],[v,e+d]]);return y(-h,f,h,f,0,1,i),y(h,-f,-h,-f,0,-1,i),y(h,f,h,-f,1,0,a),y(-h,-f,-h,f,-1,0,a),c.ustYok||this.dort(g(-h,d,-f),g(h,d,-f),g(h,d,f),g(-h,d,f),c.ust?[o[0]*c.ust,o[1]*c.ust,o[2]*c.ust,o[3]??1]:o,[0,1,0],[[0,0],[i,0],[i,a],[0,a]]),c.altVar&&this.dort(g(-h,-d,-f),g(h,-d,-f),g(h,-d,f),g(-h,-d,f),m,[0,-1,0]),this}torna(t,e,n,i,r,a=16,o={}){const c=o.a0??0,l=o.a1??Math.PI*2,u=Array.isArray(r[0])?r:i.map(()=>r),h=o.duz!==!1,d=o.ur??1,f=(v,g,p)=>{const y=this.n;for(let x=0;x<=a;x++){const _=c+(l-c)*x/a;this.v(t+Math.cos(_)*v,e+g,n+Math.sin(_)*v,p,_*d,e+g)}return y};let m=h?-1:f(i[0][0],i[0][1],u[0]);for(let v=0;v<i.length-1;v++){const g=h?f(i[v][0],i[v][1],u[v]):m,p=f(i[v+1][0],i[v+1][1],u[v+1]);for(let y=0;y<a;y++)this.i.push(g+y,p+y,p+y+1,g+y,p+y+1,g+y+1);m=p}if(o.kapak){const[v,g]=i[i.length-1],p=u[u.length-1],y=this.v(t,e+g,n,p),x=f(v,g,p);for(let _=0;_<a;_++)this.i.push(y,x+_+1,x+_)}return this}kare(t,e,n,i,r,a,o,c={}){const l=[[-1,-1],[1,-1],[1,1],[-1,1]],u=c.k1||o,h=Math.cos(c.ry||0),d=Math.sin(c.ry||0),f=(m,v,g)=>[t+m*h+g*d,v,n-m*d+g*h];for(let m=0;m<4;m++){const v=l[m],g=l[(m+1)%4],p=i/2,y=a/2,x=(v[0]+g[0])/2,_=(v[1]+g[1])/2,A=c.yuzUv?[[(m+1)/4,0],[m/4,0],[m/4,1],[(m+1)/4,1]]:c.tekUv?[[1,0],[0,0],[0,1],[1,1]]:[[m*7.3,e],[m*7.3+i,e],[m*7.3+i,r],[m*7.3,r]];this.dort(f(v[0]*p,e,v[1]*p),f(g[0]*p,e,g[1]*p),f(g[0]*y,r,g[1]*y),f(v[0]*y,r,v[1]*y),[o,o,u,u],[x*h+_*d,.001,-x*d+_*h],A)}return c.ust!==!1&&this.dort(f(-a/2,r,-a/2),f(a/2,r,-a/2),f(a/2,r,a/2),f(-a/2,r,a/2),u,[0,1,0]),this}boru(t,e,n,i=8,r={}){const a=t.length,o=!!r.kapali,c=typeof e=="function"?e:()=>e,l=typeof n=="function"?n:()=>n,u=r.yass??1,h=new z,d=new z,f=new z,m=new z;let v=null;const g=[];for(let y=0;y<a;y++){const x=t[o?(y-1+a)%a:Math.max(y-1,0)],_=t[o?(y+1)%a:Math.min(y+1,a-1)];h.set(_[0]-x[0],_[1]-x[1],_[2]-x[2]).normalize(),v?d.copy(v):(d.set(0,1,0),Math.abs(h.y)>.9&&d.set(1,0,0)),d.addScaledVector(h,-d.dot(h)).normalize(),f.crossVectors(h,d),v=d.clone();const A=a>1?y/(a-1):0,w=c(A),k=l(A),D=this.n;for(let b=0;b<=i;b++){const S=b/i*Math.PI*2;m.set(0,0,0).addScaledVector(d,Math.cos(S)*w*u).addScaledVector(f,Math.sin(S)*w),this.v(t[y][0]+m.x,t[y][1]+m.y,t[y][2]+m.z,k,b/i,A)}g.push(D)}const p=o?a:a-1;for(let y=0;y<p;y++){const x=g[y],_=g[(y+1)%a];for(let A=0;A<i;A++)this.i.push(x+A,x+A+1,_+A+1,x+A,_+A+1,_+A)}if(!o&&r.uc!==!1)for(const[y,x]of[[0,!0],[a-1,!1]]){const _=this.v(t[y][0],t[y][1],t[y][2],l(y?1:0));for(let A=0;A<i;A++)x?this.i.push(_,g[y]+A+1,g[y]+A):this.i.push(_,g[y]+A,g[y]+A+1)}return this}kure(t,e,n,i,r,a=12,o={}){const c=o.halka||Math.max(4,a>>1),l=[];for(let u=0;u<=c;u++){const h=-Math.PI/2+Math.PI*u/c;l.push([Math.max(Math.cos(h),0)*i,Math.sin(h)*i*(o.sy??1)])}return this.torna(t,e,n,l,r,a,{duz:!1})}isaret(){return this.n}donustur(t,e){const n=new z;for(let i=t;i<this.n;i++)n.set(this.p[i*3],this.p[i*3+1],this.p[i*3+2]).applyMatrix4(e),this.p[i*3]=n.x,this.p[i*3+1]=n.y,this.p[i*3+2]=n.z;return this}ekle(t,e,n){const i=t.attributes.position,r=t.attributes.aRenk||t.attributes.color,a=t.index,o=new z,c=this.n;for(let l=0;l<i.count;l++){o.fromBufferAttribute(i,l).applyMatrix4(e);const u=r?r.getX(l):1;this.v(o.x,o.y,o.z,[n[0]*u,n[1]*u,n[2]*u,1])}if(a)for(let l=0;l<a.count;l++)this.i.push(c+a.getX(l));else for(let l=0;l<i.count;l++)this.i.push(c+l);return this}bitir(){const t=new Xe;return t.setAttribute("position",new Ie(this.p,3)),t.setAttribute("aRenk",new Ie(this.c,4)),t.setAttribute("uv",new Ie(this.u,2)),t.setIndex(this.i),t.computeVertexNormals(),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function W_(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Xa=-(M.YAR+1),ld=M.YAR+1,Ya=M.ZK-3,ud=M.ZC+M.YAR+1,X_=`attribute vec2 aP; attribute vec4 aK; varying vec4 vK;
void main() { vK = aK; gl_Position = vec4((aP - vec2(${Xa.toFixed(1)}, ${Ya.toFixed(1)})) * vec2(${(2/(ld-Xa)).toFixed(6)}, ${(2/(ud-Ya)).toFixed(6)}) - 1.0, 0.0, 1.0); }`,Y_=`varying vec4 vK;
void main() { float k = length(vK.xy); float t = 1.0 - smoothstep(vK.w * 0.44, vK.w, k); gl_FragColor = vec4(t, t, t, (1.0 - smoothstep(0.72, 1.0, k)) * vK.z); }`,K_="void main() { gl_FragColor = vec4(1.0 / 255.0); }",q_=`varying vec4 vK;
void main() { float k = length(vK.xy); gl_FragColor = vec4(0.0, 0.0, 0.0, (1.0 - smoothstep(0.3, 1.0, k)) * vK.z); }`;class Yu{constructor(t,e,n){this.en=n,this.n=0,this.P=new Float32Array(n*8),this.K=new Float32Array(n*16);const i=new Xe,r=new Uint16Array(n*6);for(let a=0;a<n;a++)r.set([a*4,a*4+1,a*4+2,a*4+2,a*4+1,a*4+3],a*6);this.aP=new Te(this.P,2).setUsage(kr),this.aK=new Te(this.K,4).setUsage(kr),i.setAttribute("aP",this.aP),i.setAttribute("aK",this.aK),i.setIndex(new Te(r,1)),i.setDrawRange(0,0),this.ag=new ve(i,new on({vertexShader:X_,fragmentShader:t,depthTest:!1,depthWrite:!1,transparent:!0,blending:Za,blendEquation:mi,...e})),this.ag.frustumCulled=!1}dortgen(t,e,n,i,r,a,o,c,l,u,h){if(this.n>=this.en)return;const d=this.n++,f=this.P,m=this.K,v=d*8,g=d*16,p=h?1:0;f[v]=t,f[v+1]=e,f[v+2]=n,f[v+3]=i,f[v+4]=r,f[v+5]=a,f[v+6]=o,f[v+7]=c,m[g]=-1,m[g+1]=-p,m[g+4]=1,m[g+5]=-p,m[g+8]=-1,m[g+9]=p,m[g+12]=1,m[g+13]=p;for(let y=0;y<4;y++)m[g+y*4+2]=l,m[g+y*4+3]=u}nokta(t,e,n,i,r){this.dortgen(t-n,e-n,t+n,e-n,t-n,e+n,t+n,e+n,i,r,!0)}yolla(){const t=this.n;this.ag.geometry.setDrawRange(0,t*6),t&&(this.aP.clearUpdateRanges(),this.aP.addUpdateRange(0,t*8),this.aP.needsUpdate=!0,this.aK.clearUpdateRanges(),this.aK.addUpdateRange(0,t*16),this.aK.needsUpdate=!0,this.n=0)}}class j_{constructor(t={}){const e=t.kucuk?512:1024,n=t.kucuk?2048:4096;this.rt=new $n(e,n,{format:gn,type:Zn,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:Kn,magFilter:Fe,colorSpace:Yn}),this.rt.texture.anisotropy=t.kucuk?4:8,this.rt.texture.name="izler",this.alan=new Vt(Xa,Ya,1/(ld-Xa),1/(ud-Ya)),this.oluk=new Yu(Y_,{blendSrc:Fa,blendDst:Fs,blendSrcAlpha:Aa,blendDstAlpha:Di},96),this.ez=new Yu(q_,{blendSrc:Aa,blendDst:Di,blendSrcAlpha:Di,blendDstAlpha:Fs},160),this.sol=new ve(new Ur(2,2),new on({vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:K_,depthTest:!1,depthWrite:!1,transparent:!0,blending:Za,blendEquation:_h,blendSrc:Di,blendDst:Di,blendEquationAlpha:mi,blendSrcAlpha:Aa,blendDstAlpha:Di})),this.sol.frustumCulled=!1,this.sol.renderOrder=-1,this.sol.visible=!1,this.solT=0,this.sahne=new no,this.sahne.add(this.sol,this.ez.ag,this.oluk.ag),this.ez.ag.renderOrder=0,this.oluk.ag.renderOrder=1,this.kam=new cl,this.atSon=new Float32Array(32).fill(NaN),this.son=new Float32Array(64).fill(NaN),this.temiz=!1,this.sayac=0,this._renk=new Ht}teker(t,e,n,i,r,a){this.parca(t*4,e,n,a),this.parca(t*4+2,i,r,a)}parca(t,e,n,i){const r=this.son,a=r[t],o=r[t+1];if(a!==a){r[t]=e,r[t+1]=n;return}const c=e-a,l=n-o,u=Math.hypot(c,l);if(u<.12||(r[t]=e,r[t+1]=n,u>4))return;const h=.21,d=-l/u*h,f=c/u*h;this.oluk.dortgen(a+d,o+f,a-d,o-f,e+d,n+f,e-d,n-f,Math.min(1,i)*.85,.5,!1)}kes(t){const e=this.son,n=t*4;e[n]=e[n+2]=NaN}serit(t,e,n){const i=this.atSon,r=t*2,a=i[r],o=i[r+1];if(a!==a){i[r]=e,i[r+1]=n;return}const c=e-a,l=n-o,u=Math.hypot(c,l);if(u<.35||(i[r]=e,i[r+1]=n,u>5))return;const h=2.15,d=-l/u*h,f=c/u*h;this.ez.dortgen(a+d,o+f,a-d,o-f,e+d,n+f,e-d,n-f,.34,1,!1)}seritKes(t){this.atSon[t*2]=NaN}nal(t,e){this.ez.nokta(t,e,.17,.5,1)}surt(t,e){this.oluk.nokta(t,e,.62,.3,.95),this.ez.nokta(t,e,.9,.25,1)}sil(){this.temiz=!1,this.solT=0,this.son.fill(NaN),this.atSon.fill(NaN),this.oluk.n=0,this.ez.n=0}guncelle(t,e=0){if(this.solT+=e,this.sol.visible=this.solT>.75,this.sol.visible&&(this.solT=0),this.temiz&&!this.oluk.n&&!this.ez.n&&!this.sol.visible)return;const n=t.getRenderTarget(),i=t.autoClear;if(t.autoClear=!1,t.setRenderTarget(this.rt),!this.temiz){const r=t.getClearAlpha();t.getClearColor(this._renk),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setClearColor(this._renk,r),this.temiz=!0}this.oluk.yolla(),this.ez.yolla(),t.render(this.sahne,this.kam),t.setRenderTarget(n),t.autoClear=i}}const Mt={mermer:[.8,.74,.6],tas:[.74,.66,.52],kizil:[.5,.085,.07],altin:[.8,.58,.2],kiremit:[.62,.3,.19],ahsap:[.34,.215,.12],bronz:[.3,.4,.33],granit:[.62,.37,.31],su:[.22,.46,.47],kum:[.625,.462,.322],koyu:[.115,.085,.065],mor:[.33,.1,.3],mavi:[.13,.27,.5],yesil:[.17,.38,.2],beyaz:[.86,.82,.72]},zt=(s,t)=>[s[0]*t,s[1]*t,s[2]*t];function Z_(s,t={}){const e=new j_({kucuk:t.mobil});return{izler:e,mermer:be({ad:"mermer",olcek:.3,firca:.26,leke:.4,tarama:.3}),tas:be({ad:"tas",tur:["BLOK"],blok:[1.9,.8,.022,1],olcek:.32,firca:.3,leke:.46,tarama:.35}),orme:be({ad:"orme",tur:["BLOK"],blok:[.92,.46,.03,1],olcek:.55,firca:.46,leke:.55,tarama:.4}),kiremit:be({ad:"kiremit",tur:["BLOK"],blok:[.36,.62,.045,0],olcek:.4,firca:.4,leke:.5}),granit:be({ad:"granit",tur:["YAZI"],yazi:s.hiyero,yaziGuc:.58,olcek:.9,firca:.3,leke:.42,tarama:.3}),kabartma:be({ad:"kabartma",tur:["KABARTMA"],yazi:s.kabartma,olcek:.5,firca:.24,leke:.3,tarama:.3}),altin:be({ad:"altin",olcek:.9,firca:.3,leke:.3,tarama:.3,parlak:[1.05,.74,.3,14]}),bronz:be({ad:"bronz",olcek:.9,firca:.45,leke:.6,parlak:[.42,.4,.22,18]}),bayrak:be({ad:"bayrak",tur:["BAYRAK","AMBLEM"],yazi:s.amblem,cift:!0,olcek:.7,firca:.3,leke:.35}),ahsap:be({ad:"ahsap",olcek:.8,firca:.5,leke:.4}),su:be({ad:"su",tur:["SU"],olcek:.3,firca:.2,leke:.2,tarama:0,parlak:[.9,.8,.6,40]}),kum:be({ad:"kum",tur:["ZEMIN"],renk:Mt.kum,renk2:[.38,.25,.145],tarama:.15,iz:e}),kalabalik:be({ad:"kalabalik",tur:["KALABALIK","UZAK"],olcek:.8,firca:.3,leke:.2,tarama:.35,cizgi:.5}),kalabalikYakin:be({ad:"kalabalikYakin",tur:["KALABALIK"],cift:"duz",olcek:.8,firca:.3,leke:.2,tarama:.35,cizgi:.6}),uzak:be({ad:"uzak",olcek:.05,firca:.3,leke:.4,tarama:.1,cizgi:.6})}}function Wn(s,t){if(s<M.NDUZ)return{x:-M.YAR,z:M.ZK+(s+t)*M.MOD,nx:-1,nz:0,yol:(s+t)*M.MOD};if(s<M.NDUZ+M.NYAY){const e=Math.PI-(s-M.NDUZ+t)*Math.PI/M.NYAY;return{x:Math.cos(e)*M.YAR,z:M.ZC+Math.sin(e)*M.YAR,nx:Math.cos(e),nz:Math.sin(e),yol:M.NDUZ*M.MOD+(s-M.NDUZ+t)*Math.PI*M.YAR/M.NYAY}}return{x:M.YAR,z:M.ZC-(s-M.NDUZ-M.NYAY+t)*M.MOD,nx:1,nz:0,yol:M.NDUZ*M.MOD+Math.PI*M.YAR+(s-M.NDUZ-M.NYAY+t)*M.MOD}}const _i=(s,t,e)=>[s.x+s.nx*t,e,s.z+s.nz*t],je=12,hd=s=>s===M.KATM||s===M.KATM+1,dd=s=>s>=M.NDUZ&&s<M.NDUZ+M.NYAY,$_=[10,24,M.NDUZ+6,M.NDUZ+M.NYAY+8,M.NDUZ+M.NYAY+27],me=s=>zt(Mt.mermer,s),hn=s=>zt(Mt.tas,s),J_=(()=>{const s=[[-.14,0,hn(.78),hn(.95),"tas"],[-.14,.45,hn(.98),null,"tas"],[0,.45,hn(.84),hn(1),"tas"],[0,M.POD-.3,hn(.74),null,"tas"],[-.16,M.POD-.3,hn(1),null,"tas"],[-.16,M.POD,hn(1.02),null,"tas"],[-.05,M.POD,hn(.95),hn(1.02),"tas"],[-.05,M.POD+.95,hn(1.04),null,"mer"],[.27,M.POD+.95,me(.84),me(.7),"mer"],[.27,M.POD,me(.8),me(.88),"mer"]];for(let t=0;t<M.SIRA;t++){const e=M.YURU+t*M.BAS,n=M.POD+t*M.YUK;if(!(t===je||t===je+1)){if(t===je+2){s.push([e,M.POD+je*M.YUK,me(.88),me(1),"mer"],[e,n+M.YUK,me(.8),me(.7),"mer"]);continue}s.push([e,n,me(.5),me(.62),"mer"],[e,n+M.YUK,me(.74),me(.66),"mer"])}}return s.push([M.DER,M.TEPE,me(.82),me(.76),"mer"],[M.DER+M.GAL-.35,M.TEPE,me(.72),me(.9),"mer"],[M.DER+M.GAL-.35,M.TEPE+1,me(1),null,"mer"],[M.DER+M.GAL,M.TEPE+1,hn(.95),hn(.6),"tas"],[M.DER+M.GAL,-14]),s})(),zn=M.TEPE+M.SUT,Ku=s=>[[s,zn,me(.7),me(.92),"mer"],[s,zn+.75,me(1),null,"mer"],[s+.6,zn+.75,me(.9),me(.78),"mer"],[s+.6,zn,me(.58),null,"mer"],[s,zn]],Q_=[[M.DER-.3,zn+.78,zt(Mt.ahsap,1.1),null,"ah"],[M.DER-.3,zn+.98,zt(Mt.kiremit,1.05),zt(Mt.kiremit,.92),"kir"],[M.DER+M.GAL+.45,zn+2.15,zt(Mt.ahsap,.9),null,"ah"],[M.DER+M.GAL+.45,zn+1.95,zt(Mt.ahsap,.55),zt(Mt.ahsap,.75),"ah"],[M.DER-.3,zn+.78]];function Mr(s,t,e,n){for(let i=0;i<n.length-1;i++){const[r,a,o,c,l]=n[i],[u,h]=n[i+1];if(!l)continue;const d=u-r,f=h-a,m=Math.hypot(d,f);if(m<1e-6)continue;const v=-f/m,g=d/m,p=(t.nx+e.nx)/2,y=(t.nz+e.nz)/2,x=Math.abs(f)<Math.abs(d),_=x?r:a,A=x?u:h,w=c||o;s[l].dort(_i(t,r,a),_i(e,r,a),_i(e,u,h),_i(t,u,h),[o,o,w,w],[p*v,g,y*v],[[t.yol,_],[e.yol,_],[e.yol,A],[t.yol,A]])}}function zi(s,t,e,n,i,r,a,o={}){const c=t.nz,l=-t.nx,u=4,h=7,d=[];for(let f=0;f<=h;f++){const m=[];for(let v=0;v<=u;v++){const g=(v/u-.5)*i,p=f/h*r,y=Math.pow(f/h,1.3)*(o.esnek??1),x=f===h?Mt.altin:a;m.push(s.v(t.x+t.nx*e+c*g,n-p,t.z+t.nz*e+l*g,[x[0],x[1],x[2],y],1-v/u,1-(p-(o.amblemUst??.25))/i))}d.push(m)}for(let f=0;f<h;f++)for(let m=0;m<u;m++)s.i.push(d[f][m],d[f+1][m],d[f+1][m+1],d[f][m],d[f+1][m+1],d[f][m+1])}function is(s,t,e,n,i,r={}){const a=[];for(let f=0;f<=12;f++){const m=Math.PI*f/12;a.push([Math.cos(m)*n,i+Math.sin(m)*n])}const o=[[n,0],...a,[-n,0]],c=r.d??.03,l=r.koyu||Mt.koyu,u=r.kalin??.19,h=r.tasRenk||me(1.04),d=f=>[f[0]*(1+u),f[1]<=0?0:i+(f[1]-i)*(1+u)];for(let f=0;f<o.length-1;f++){const m=o[f],v=o[f+1],g=t(0,i*.62,c),p=d(m),y=d(v);r.bos||s.tas.dort(g,t(m[0],m[1],c),t(v[0],v[1],c),g,[zt(l,.7),l,l,zt(l,.7)],e),s.mer.dort(t(m[0],m[1],c+.04),t(p[0],p[1],c+.04),t(y[0],y[1],c+.04),t(v[0],v[1],c+.04),h,e)}}function tx(s,t){const e=Wn(t,.5),n=e.nz,i=-e.nx;is(s,(r,a,o)=>[e.x-e.nx*o+n*r,a,e.z-e.nz*o+i*r],[-e.nx,0,-e.nz],1.4,1.45,{d:.17}),s.mer.kutu(e.x-e.nx*.24,1.45+1.4+.21,e.z-e.nz*.24,.34,.46,.12,me(1.08),{ry:Math.atan2(e.nx,e.nz)})}const Ho=[Mt.mavi,Mt.yesil,Mt.kizil,Mt.beyaz,[.62,.42,.12],[.5,.2,.1]],ex={13:0,14:0,15:0,16:0,17:2,18:3,19:1,20:1,21:1,22:1};function nx(s,t){const e=ex[t],n=e!==void 0?7:2;let i=t*12.9898;const r=()=>{i+=1.7;const a=Math.sin(i*43.3)*43758.5453;return a-Math.floor(a)};for(let a=0;a<n;a++){let o=2+Math.floor(r()*(M.SIRA-4));(o===je||o===je+1)&&(o+=2);const c=Wn(t,.1+.8*(a+r()*.7)/n),l=M.YURU+o*M.BAS+.3,u=M.POD+(o+1)*M.YUK+.9,h=2.5+r()*.9,d=c.nz,f=-c.nx,m=e!==void 0&&r()<.85?Ho[e]:Ho[Math.floor(r()*Ho.length)],v=zt(m,.85+r()*.3),g=r()<.5?1:-1,p=.85+r()*.4,y=.55+r()*.2,x=c.x+c.nx*l,_=c.z+c.nz*l,A=_i(c,l,u+h/2);s.ah.kutu(A[0],A[1],A[2],.045,h,.045,zt(Mt.ahsap,.8));const w=[],k=4,D=2;for(let b=0;b<=D;b++){const S=[];for(let R=0;R<=k;R++){const P=R/k*p*g,L=u+h-.04-b/D*y*(1-.25*R/k);S.push(s.bay.v(x+d*P,L,_+f*P,[v[0],v[1],v[2],Math.pow(R/k,1.2)*1.4],0,0))}w.push(S)}for(let b=0;b<D;b++)for(let S=0;S<k;S++)s.bay.i.push(w[b][S],w[b+1][S],w[b+1][S+1],w[b][S],w[b+1][S+1],w[b][S+1])}}const Lr=()=>({tas:new qe,mer:new qe,kir:new qe,ah:new qe,bay:new qe,alt:new qe,bro:new qe,su:new qe,gra:new qe,kab:new qe,orm:new qe}),ix={tas:"tas",mer:"mermer",kir:"kiremit",ah:"ahsap",bay:"bayrak",alt:"altin",bro:"bronz",su:"su",gra:"granit",kab:"kabartma",orm:"orme"};function io(s,t,e,n){for(const i in t){if(!t[i].n)continue;const r=new ve(t[i].bitir(),e[ix[i]]);r.name=n+"_"+i,(i==="bay"||i==="su")&&(r.userData.golgesiz=!0),s.add(r)}}function fd(s=M.SUT,t=.275){const e=new qe,n=r=>zt(Mt.mermer,r),i=t/.275;return e.kutu(0,.06,0,.74*i,.12,.74*i,n(.9),{alt:.7}),e.torna(0,0,0,[[.33*i,.12],[.35*i,.18],[.3*i,.24],[.33*i,.3],[t,.36]],[n(.8),n(.95),n(.8),n(.95),n(.9)],12),e.torna(0,0,0,[[t,.36],[t*.985,s*.45],[t*.855,s-.62]],[n(.88),n(1),n(.96)],12,{duz:!1}),e.torna(0,0,0,[[t*.855,s-.62],[.26*i,s-.56],[.25*i,s-.5],[.36*i,s-.22],[.4*i,s-.15]],[n(.8),n(1),n(.85),n(1),n(.9)],12),e.kutu(0,s-.075,0,.84*i,.15,.84*i,n(1),{alt:.75}),e.bitir()}function sx(s){const t=new Se;t.name="tribun";const e=[];let n=Lr();for(let l=0;l<M.NM;l++){const u=dd(l)?3:1,h=hd(l);for(let d=0;d<u;d++){const f=Wn(l,d/u),m=Wn(l,(d+1)/u);Mr(n,f,m,J_),h||(Mr(n,f,m,Ku(M.DER+.15)),Mr(n,f,m,Ku(M.DER+M.GAL-.75)),Mr(n,f,m,Q_))}if(!h){const d=Wn(l,0),f=Math.atan2(d.nx,d.nz);for(let m=0;m<M.SIRA;m++){if(m===je||m===je+1)continue;if(m===je+2){const g=M.POD+je*M.YUK,p=M.YURU+m*M.BAS;for(const[y,x]of[[.48,1],[.16,2]]){const _=_i(d,p-y,g+x*M.YUK/2);n.mer.kutu(_[0],_[1],_[2],.95,x*M.YUK,.32,me(.93),{ry:f,alt:.72})}continue}const v=_i(d,M.YURU+m*M.BAS-M.BAS/4,M.POD+m*M.YUK+M.YUK/4);n.mer.kutu(v[0],v[1],v[2],.95,M.YUK/2,M.BAS/2,me(.93),{ry:f,alt:.72})}for(const m of[.125,.375,.625,.875]){const v=Wn(l,m);e.push(_i(v,M.DER+.45,M.TEPE),_i(v,M.DER+M.GAL-.45,M.TEPE))}$_.includes(l)?tx(n,l):l%2===1&&zi(n.bay,Wn(l,.5),-.21,M.POD+.82,1.8,2.9,zt(Mt.kizil,.9+.2*(l*7%3)/2)),l%2===0&&zi(n.bay,Wn(l,.5),M.DER+.08,zn-.05,1.3,3.5,zt(Mt.kizil,1),{amblemUst:.6}),nx(n,l)}(l%4===3||l===M.NM-1)&&(io(t,n,s,"tribun"),n=Lr())}const i=fd(),r=new $h(i,s.mermer,e.length),a=new Nt;e.forEach((l,u)=>{a.makeTranslation(l[0],l[1],l[2]),r.setMatrixAt(u,a)}),r.instanceMatrix.needsUpdate=!0,r.name="sutunlar",r.computeBoundingSphere(),t.add(r);const o=new qe;o.dort([-M.YAR-1,0,M.ZK-1],[M.YAR+1,0,M.ZK-1],[M.YAR+1,0,M.ZC+M.YAR+1],[-M.YAR-1,0,M.ZC+M.YAR+1],[1,1,1],[0,1,0]);const c=new ve(o.bitir(),s.kum);return c.name="zemin",c.userData.golgesiz=!0,t.add(c),{grup:t,sutunlar:e}}const Xc=[],ns=(s,t,e)=>new z(s,t,e),rx=ns(0,1,0),Ka=(s,t,e,n=0,i=1)=>new Nt().compose(ns(s,t,e),new Oe().setFromAxisAngle(rx,n),ns(i,i,i)),pn=s=>zt(Mt.tas,s),de=s=>zt(Mt.mermer,s),ax=Mt.mermer.map(s=>s/Mt.mermer[0]);function ox(){const s=[],t=M.SP,e=16,n=M.SPG-M.SPK,i=Math.round(n/6);let r=0;const a=(o,c,l,u)=>{if(s.length){const h=s[s.length-1];r+=Math.hypot(o-h.x,c-h.z)}s.push({x:o,z:c,nx:l,nz:u,yol:r})};for(let o=0;o<=i;o++)a(-t,M.SPK+n*o/i,1,0);for(let o=1;o<=e;o++){const c=Math.PI*o/e;a(-Math.cos(c)*t,M.SPG+Math.sin(c)*t,Math.cos(c),-Math.sin(c))}for(let o=1;o<=i;o++)a(t,M.SPG-n*o/i,-1,0);for(let o=1;o<=e;o++){const c=Math.PI*o/e;a(Math.cos(c)*t,M.SPK-Math.sin(c)*t,-Math.cos(c),Math.sin(c))}return s}const cx=[[-.12,0,pn(.74),pn(.92),"tas"],[-.12,.32,pn(1),null,"tas"],[0,.32,pn(.82),pn(1),"tas"],[0,1.26,pn(.7),null,"tas"],[-.15,1.26,de(1.02),null,"mer"],[-.15,M.SPY,pn(.98),pn(.9),"tas"],[M.SP,M.SPY]];function li(s,t,e,n,i,r,a){return s.tas.kutu(t,n+.11,e,i+.5,.22,r+.5,pn(.96),{alt:.82}),s.mer.kutu(t,n+.22+a/2,e,i,a,r,de(1),{alt:.84}),s.mer.kutu(t,n+.22+a+.07,e,i+.18,.14,r+.18,de(1.04),{alt:.86}),n+a+.36}function Da(s,t,e,n,i,r=.3){return s.mer.kutu(t,n+.1,e,r*2.9,.2,r*2.9,de(.95),{alt:.8}),s.mer.torna(t,n+.2,e,[[r*1.15,0],[r*1.2,.08],[r,.2],[r*.97,i*.5],[r*.84,i-.4],[r*.9,i-.34],[r*1.3,i-.1],[r*1.35,i-.02]],de(1),14,{duz:!1}),s.mer.kutu(t,n+.2+i+.06,e,r*3,.16,r*3,de(1.03),{alt:.85}),n+.2+i+.14}const xn=(s,t,e,n,i,r,a,o,c)=>s[n].ekle(t[e],Ka(i,r,a,o,c),n==="alt"?zt(Mt.altin,1.2):n==="bro"?zt(Mt.bronz,1.25):ax);function lx(s){let t=M.SPY;s.tas.kutu(0,t+.16,0,4.7,.32,4.7,pn(.95),{alt:.8}),t+=.32,s.tas.kutu(0,t+.14,0,4.1,.28,4.1,pn(1),{alt:.85}),t+=.28,s.mer.kare(0,t,0,3.5,t+1.25,3.44,de(.86),{k1:de(1)}),t+=1.25,s.mer.kutu(0,t+.09,0,3.7,.18,3.7,de(1.04),{alt:.85}),t+=.18;for(const e of[-1,1])for(const n of[-1,1])s.mer.kutu(e*1.08,t+.24,n*1.08,.6,.48,.6,zt(Mt.granit,.9));t+=.48,s.kab.kare(0,t,0,2.9,t+2.45,2.86,de(.98),{tekUv:!0}),t+=2.45,s.mer.kutu(0,t+.1,0,3.1,.2,3.1,de(1.04),{alt:.85}),t+=.2;for(const e of[-1,1])for(const n of[-1,1])s.bro.kutu(e*.8,t+.2,n*.8,.46,.4,.46,zt(Mt.bronz,.9));t+=.4,s.gra.kare(0,t,0,2.06,t+17.6,1.42,zt(Mt.granit,.95),{yuzUv:!0,ust:!1,k1:zt(Mt.granit,1.05)}),t+=17.6,s.mer.kare(0,t,0,1.42,t+1.25,.03,zt(Mt.granit,1),{k1:zt(Mt.granit,1.15)})}function ux(s,t){let e=M.SPY;s.tas.kutu(0,e+.17,t,5,.34,5,pn(.95),{alt:.8}),e+=.34,s.tas.kutu(0,e+.17,t,4.3,.34,4.3,pn(1),{alt:.85}),e+=.34,s.mer.kare(0,e,t,3.5,e+1.9,3.4,de(.86),{k1:de(1)}),e+=1.9,s.mer.kutu(0,e+.1,t,3.7,.2,3.7,de(1.04),{alt:.85}),e+=.2,s.orm.kare(0,e,t,2.9,e+26.2,1.55,zt(Mt.tas,.86),{ust:!1,k1:zt(Mt.tas,.98)}),e+=26.2,s.orm.kare(0,e,t,1.55,e+1.5,.04,zt(Mt.tas,.95))}function hx(s,t){const e=M.SPY;s.mer.torna(0,e,t,[[.98,0],[.98,.24],[.8,.28],[.8,.5],[.72,.54]],de(.97),20,{kapak:!0,ur:.9});const n=e+.54,i=5.5,r=8.5,a=170,o=16;for(let c=0;c<3;c++){const l=c*2*Math.PI/3,u=[];let h=0;for(let A=0;A<=a;A++){const w=A/a,k=Math.max(0,(w-.85)/.15),D=w<.85?w:.85+.15*(k-k*k/2),b=.19-.035*w;h=l+D*r*2*Math.PI,u.push([Math.cos(h)*b,n+w*i,t+Math.sin(h)*b])}const d=Math.cos(h),f=Math.sin(h),m=new s_([[.155,0],[.19,.36],[.4,.74],[.78,.88],[1.08,.76]].map(A=>ns(d*A[0],n+i+A[1],t+f*A[0])));for(const A of m.getPoints(o).slice(1))u.push([A.x,A.y,A.z]);const v=a/(a+o);s.bro.boru(u,A=>A<v?.185-.035*A/v:.15-.05*(A-v)/(1-v),A=>zt(Mt.bronz,.82+.3*Math.abs(Math.sin(A*61+c))),7);const g=ns(d*1.08,n+i+.76,t+f*1.08),p=ns(d*.92,-.39,f*.92).normalize(),y=ns(-f,0,d),x=new z().crossVectors(y,p),_=(A,w,k,D,b,S,R)=>{const P=s.bro.isaret();s.bro.kure(0,0,0,R,zt(Mt.bronz,1.05),10);const L=p.clone().applyAxisAngle(y,S),U=new z().crossVectors(y,L);s.bro.donustur(P,new Nt().makeBasis(L.multiplyScalar(k),U.multiplyScalar(D),y.clone().multiplyScalar(b)).setPosition(g.clone().addScaledVector(p,A).addScaledVector(x,-w)))};_(.2,0,2.4,.62,1.15,0,.125),_(.16,.1,2,.36,.9,-.42,.115)}}function qu(s,t,e){const n=M.SPY,i=t+e*.5;s.mer.torna(0,n,i,[[2.75,0],[2.75,.34],[2.6,.4],[2.6,.62]],de(.97),28,{kapak:!0,ur:2.7});for(let r=0;r<3;r++){const a=Math.PI/2*e+r*2*Math.PI/3,o=Math.cos(a)*1.5,c=i+Math.sin(a)*1.5,l=n+.62;s.mer.torna(o,l,c,[[.66,0],[.7,.1],[.6,.22],[.62,.55],[.56,1.6],[.44,3],[.3,4.2],[.2,4.9]],[de(.85),de(.95),de(.85),de(1),de(1),de(1.02),de(1.04),de(1)],14,{duz:!1}),s.alt.torna(o,l,c,[[.2,4.9],[.27,5],[.24,5.2],[.12,5.5],[0,5.62]],Mt.altin,10,{duz:!1}),s.alt.torna(o,l,c,[[.615,.55],[.65,.62],[.61,.7]],Mt.altin,14),s.alt.torna(o,l,c,[[.445,2.95],[.48,3.02],[.44,3.1]],Mt.altin,14)}}function ju(s,t,e){const n=M.SPY,i=3.3;for(const o of[-2,2])Da(s,0,t+o,n,i,.22);const r=n+.2+i+.14,a=r+.26;s.mer.kutu(0,r+.13,t,.6,.26,4.9,de(1.02),{alt:.85});for(let o=0;o<7;o++){const c=t-1.8+o*.6,l=new qe;if(e==="yumurta")l.torna(0,0,0,[[.06,0],[.1,.05],[.05,.11]],de(.9),8),l.kure(0,.31,0,.16,de(1.1),10,{sy:1.3});else{const u=[];for(let h=0;h<=9;h++){const d=-.75+h/9*2.75;u.push([-Math.cos(d)*.3,.28+Math.sin(d)*.3,0])}l.boru(u,h=>.035+.085*Math.pow(Math.sin(Math.PI*(.1+.82*h)),.8),zt(Mt.altin,1.1),8),l.torna(0,0,0,[[.07,0],[.05,.16]],zt(Mt.altin,.9),8)}Xc.push({g:l,y:a,z:c,tur:e})}}function Zu(s,t,e){const n=M.SPY,i=4.6,r=.46,a=n+.3;for(const[o,c,l,u]of[[-i/2,t,.32,e+.32],[i/2,t,.32,e+.32],[0,t-e/2,i,.32],[0,t+e/2,i,.32]])s.mer.kutu(o,n+r/2,c,l,r,u,de(1),{alt:.82});s.su.dort([-i/2,a,t-e/2],[i/2,a,t-e/2],[i/2,a,t+e/2],[-i/2,a,t+e/2],Mt.su,[0,1,0])}function dx(s,t){const e=new Se;e.name="spina";const n=Lr(),i=ox(),r=M.SPY,a=-Math.PI/2,o=Math.PI/2;let c;for(let l=0;l<i.length-1;l++)Mr(n,i[l],i[l+1],cx);qu(n,M.SPK,-1),qu(n,M.SPG,1),lx(n),hx(n,M.YILANLI),ux(n,M.ORME),c=li(n,0,-45,r,1.5,4.6,1.5),xn(n,t,"At","bro",0,c,-45,Math.PI,1.3),ju(n,-31,"yumurta"),c=li(n,0,-17,r,1.5,1.5,1.7),xn(n,t,"Toga","bro",0,c,-17,a,1.4),c=Da(n,0,15,r,6.2,.36),xn(n,t,"Zafer","alt",0,c,15,a,1.3),Zu(n,25.5,8),c=li(n,0,50,r,1.5,1.5,1.7),xn(n,t,"Toga","alt",0,c,50,o,1.4),c=li(n,0,61,r,1.5,4.6,1.5),xn(n,t,"At","bro",0,c,61,0,1.3),c=li(n,0,88,r,1.5,1.5,1.9),xn(n,t,"Zafer","bro",0,c,88,a,1.45),Zu(n,101,10),c=Da(n,0,114,r,5.4,.34),xn(n,t,"Toga","bro",0,c,114,a,1.3),c=li(n,0,126,r,1.5,4.6,1.5),xn(n,t,"At","alt",0,c,126,0,1.3),ju(n,140,"yunus"),c=li(n,0,154,r,1.6,1.6,2),xn(n,t,"Zafer","alt",0,c,154,a,1.5),c=li(n,0,166,r,1.5,1.5,1.6),xn(n,t,"Toga","bro",0,c,166,o,1.35),c=Da(n,0,178,r,6,.36),xn(n,t,"Zafer","alt",0,c,178,a,1.25),c=li(n,0,187,r,1.4,1.4,1.4),xn(n,t,"Toga","bro",0,c,187,a,1.3),io(e,n,s,"spina"),e.userData.sayac={yumurta:[],yunus:[]};for(const l of Xc){const u=new ve(l.g.bitir(),l.tur==="yumurta"?s.mermer:s.altin);u.position.set(0,l.y,l.z),u.castShadow=!0,e.userData.sayac[l.tur].push(u)}return Xc.length=0,e}const Sn=s=>zt(Mt.tas,s),ke=s=>zt(Mt.mermer,s);function pd(s,t,e,n,i,r,a,o=.4){const c=i/2+o,l=r/2+o,u=zt(Mt.kiremit,.92),h=zt(Mt.kiremit,1.06),d=i>=r,f=Math.abs(c-l),m=Math.hypot(a,d?l:c),v=[t-c,e,n-l],g=[t+c,e,n-l],p=[t+c,e,n+l],y=[t-c,e,n+l],x=d?[t-f,e+a,n]:[t,e+a,n-f],_=d?[t+f,e+a,n]:[t,e+a,n+f],A=(w,k,D,b,S)=>{const R=Math.hypot(k[0]-w[0],k[2]-w[2]);s.kir.dort(w,k,D,b,[u,u,h,h],S,[[0,0],[R,0],[R,m],[0,m]])};d?(A(v,g,_,x,[0,1,-1]),A(p,y,x,_,[0,1,1]),A(g,p,_,_,[1,1,0]),A(y,v,x,x,[-1,1,0])):(A(g,p,_,x,[1,1,0]),A(y,v,x,_,[-1,1,0]),A(v,g,x,x,[0,1,-1]),A(p,y,_,_,[0,1,1])),s.ah.dort(v,g,p,y,zt(Mt.ahsap,.6),[0,-1,0])}function fx(s,t){const e=new Se;e.name="kathisma";const n=Lr(),i=M.YAR,r=M.KATZ,a=M.KATG,o=R=>i+R,c=[-1,0,0],l=7.2,u=7,h=M.TEPE+.2,d=M.DER+M.GAL+.3,f=(R,P=0)=>({x:o(P),z:R,nx:1,nz:0});n.tas.kutu(o((l-.25)/2),u/2,r,l+.25,u,2*a,Sn(.95),{alt:.8}),n.mer.kutu(o(-.33),u-.18,r,.36,.36,2*a+.2,ke(1.04),{alt:.85}),n.mer.kutu(o(-.12),u+.48,r,.24,.96,2*a,ke(1),{alt:.85});const m=(2*a-1)/5;for(let R=0;R<6;R++)n.mer.kutu(o(-.36),u/2-.2,r-a+.5+R*m,.26,u-.4,.62,ke(1),{alt:.8});const v=(R,P,L)=>[o(-.25)-L,P,r+R];is(n,v,c,1.25,2.5,{d:.02}),n.bro.dort(v(-1.15,0,.05),v(1.15,0,.05),v(1.15,2.7,.05),v(-1.15,2.7,.05),zt(Mt.bronz,.8),c);for(const R of[0,1,3,4])zi(n.bay,f(r-a+.5+(R+.5)*m,-.25),-.07,u-.7,2.3,3.7,Mt.mor,{amblemUst:.55});for(const R of[-1,1])n.ah.torna(o(1.2),u,r+R*4.2,[[.05,0],[.04,4.4]],zt(Mt.ahsap,1),6),n.alt.kure(o(1.2),u+4.5,r+R*4.2,.12,Mt.altin,8),zi(n.bay,f(r+R*4.2,1.2),-.08,u+4.2,1.2,1.6,Mt.kizil,{amblemUst:.1});n.tas.kutu(o((l+d)/2),(u+h)/2,r,d-l,h-u,2*a,Sn(.98),{alt:.86});for(const R of[-5.6,0,5.6])is(n,(P,L,U)=>[o(l)-U,u+1.2+L,r+R+P],c,.95,2.6,{d:.02});n.mer.kutu(o(l-.1),h-.2,r,.5,.4,2*a+.2,ke(1.04),{alt:.85}),n.mer.kutu(o(l+.05),h+.5,r,.22,1,2*a-6.6,ke(1)),zi(n.bay,f(r,l),-.2,h+1.02,7.5,2.6,Mt.mor,{amblemUst:-99,esnek:.35});for(const R of[-1,1]){const P=r+R*(a-1.7);n.tas.kutu(o(l+1.7),12.6,P,3.4,25.2,3.4,Sn(.97),{alt:.8}),n.mer.kutu(o(l+1.7),25.3,P,3.8,.3,3.8,ke(1.03),{alt:.85}),pd(n,o(l+1.7),25.45,P,3.4,3.4,2,.3),is(n,(L,U,H)=>[o(l)-H,19.5+U,P+L],c,.55,1.6,{d:.02})}const g=fd(5,.3),p=[.62,.17,.3],y=a-3.4,x=h+5.8,_=o(l+.1),A=o(d);for(let R=0;R<6;R++)n.mer.ekle(g,Ka(o(l+.6),h,r-(a-4)+R*2*(a-4)/5),p);n.mer.kutu(o(l+.6),h+5.4,r,1,.8,2*a-6.8,ke(1.03),{alt:.85}),n.mer.dort([_,x,r-y],[_,x,r+y],[_,x+2.6,r],[_,x+2.6,r],[ke(.9),ke(.9),ke(1.04),ke(1.04)],c),n.alt.kure(_-.05,x+1,r,.55,Mt.altin,12,{sy:1});const w=[zt(Mt.kiremit,.92),zt(Mt.kiremit,.92),zt(Mt.kiremit,1.06),zt(Mt.kiremit,1.06)],k=A-_+.3,D=Math.hypot(2.7,y+.3),b=[[0,0],[k,0],[k,D],[0,D]];n.kir.dort([_-.3,x,r-y-.3],[A,x,r-y-.3],[A,x+2.7,r],[_-.3,x+2.7,r],w,[0,1,-1],b),n.kir.dort([_-.3,x,r+y+.3],[A,x,r+y+.3],[A,x+2.7,r],[_-.3,x+2.7,r],w,[0,1,1],b),n.tas.kutu(o((l+6+d)/2),h+2.9,r,d-l-6,5.8,2*a-6.8,Sn(.9),{alt:.8}),zi(n.bay,f(r,l+6),-.06,h+5.3,4.4,4.6,zt(Mt.mor,.9),{amblemUst:.1,esnek:.2});for(const R of[-1,1])zi(n.bay,f(r+R*5,l+6),-.06,h+5.3,3.6,4.6,zt(Mt.kizil,.8),{amblemUst:-99,esnek:.2});const S=(R,P,L=1.05,U=1.3)=>n.mer.ekle(t.Toga,Ka(o(l+U),h,R,-Math.PI/2,L),P);return S(r,[.46,.1,.38],1.12,1),S(r-1.6,[.92,.86,.72]),S(r+1.7,[.86,.74,.46]),S(r-3.6,[.6,.13,.1],1,1.6),S(r+3.9,[.92,.88,.78],1,1.6),io(e,n,s,"kathisma"),e}function px(s,t){const e=new qe,n=i=>zt(Mt.ahsap,i);for(let i=0;i<5;i++)e.kutu(.07+i*(s-.14)/4,t/2+.05,0,.13,t,.07,n(i%2?.95:1.15),{altVar:!0});for(const i of[.35,t*.52,t-.25])e.kutu(s/2,i,0,s,.16,.1,n(.7),{altVar:!0});return e.bitir()}function mx(s,t){const e=new Se;e.name="carceres";const n=Lr(),i=M.ZK,r=10,a=9.2,o=[0,0,1],c=i-r/2,l=5.5,u=.9,h=M.KAPIEN,d=3.3,f=Sn(.42);n.tas.kutu(0,a/2,i-r+.2,2*M.YAR,a,.4,Sn(.9),{alt:.8}),n.tas.kutu(0,(l+a)/2,c,2*M.YAR,a-l,r,Sn(.96),{altVar:!0}),n.tas.dort([-M.YAR,.01,i-r],[M.YAR,.01,i-r],[M.YAR,.01,i],[-M.YAR,.01,i],zt(Mt.kum,.7),[0,1,0]);const m=[-M.YAR,...M.KAPI.flatMap(x=>[x-h,x+h]),M.YAR];for(let x=0;x<m.length;x+=2){const _=m[x],A=m[x+1],w=(_+A)/2;n.tas.kutu(w,l/2,i-u/2,A-_,l,u,Sn(.96),{alt:.8}),n.tas.kutu(w,l/2,c-u/2,A-_,l,r-u,f,{alt:.8})}n.mer.kutu(0,a+.2,c,2*M.YAR+.4,.4,r+.7,ke(1.04),{alt:.85}),n.mer.kutu(0,a+.85,i+.1,2*M.YAR,.9,.24,ke(1),{alt:.85}),n.mer.kutu(0,7.95,i+.22,2*M.YAR,.5,.5,ke(1.02),{alt:.85});const v=[],g=px(h-.03,d-.1);for(let x=0;x<12;x++){const _=M.KAPI[x],A=(S,R,P)=>[_+S,R,i+P];is(n,A,o,h,d,{d:.02,bos:!0});for(let S=0;S<12;S++){const R=Math.PI*S/12,P=Math.PI*(S+1)/12,L=Math.cos(P)*h,U=d+Math.sin(P)*h,H=Math.cos(R)*h,O=d+Math.sin(R)*h;n.tas.dort(A(L,U,0),A(H,O,0),A(H,l,0),A(L,l,0),Sn(.96),o),n.tas.dort(A(L,U,-u),A(H,O,-u),A(H,l,-u),A(L,l,-u),f,[0,0,-1]),n.tas.dort(A(L,U,0),A(H,O,0),A(H,O,-u),A(L,U,-u),Sn(.7),[-(L+H)/2,d-(U+O)/2,0])}const w=new Se,k=new Se;w.position.set(_+h-.02,0,i+.06),k.position.set(_-h+.02,0,i+.06);const D=new ve(g,s.ahsap),b=new ve(g,s.ahsap);D.scale.x=-1,D.castShadow=b.castShadow=!0,w.add(D),k.add(b),v.push({L:w,R:k,cx:_})}e.userData.kapilar=v;for(let x=0;x<14;x++){const _=(x<7?-1:1)*(4+6*(x%7));n.mer.torna(_,0,i+.1,[[.4,0],[.42,.15],[.34,.3],[.33,3.5],[.29,7],[.42,7.3],[.44,7.45]],ke(1),10,{duz:!1}),n.mer.kutu(_,7.57,i+.1,1,.24,1,ke(1.03),{alt:.85})}n.tas.kutu(0,8,c,9.4,16,r+1.4,Sn(.98),{alt:.8});const p=(x,_,A)=>[x,_,i+.7+A];is(n,p,o,2.5,5.2,{d:.02});for(let x=0;x<8;x++){const _=-2.4+x*.6;n.ah.dort(p(_,0,.06),p(_+.56,0,.06),p(_+.56,4.8,.06),p(_,4.8,.06),zt(Mt.ahsap,x%2?.95:1.15),o)}n.mer.kutu(0,16.2,c,9.9,.4,r+1.9,ke(1.04),{alt:.85}),n.mer.kutu(0,16.6,c+.4,7.4,.4,5.6,ke(1),{alt:.85});for(let x=0;x<4;x++)n.alt.ekle(t.At,Ka(-2.1+x*1.4,16.8,c+.2,0,1.3),zt(Mt.altin,1.2));const y=M.DER+M.GAL+.6;for(const x of[-1,1]){const _=x*(M.YAR-.2+y/2+.1);n.tas.kutu(_,11.6,i-5.6,y+.2,23.2,12.4,Sn(.97),{alt:.8}),n.mer.kutu(_,23.4,i-5.6,y+.8,.4,13,ke(1.04),{alt:.85}),pd(n,_,23.6,i-5.6,y+.2,12.4,3.2,.5);for(const A of[-5.5,0,5.5])is(n,(w,k,D)=>[_+A+w,13.5+k,i+.6+D],o,.9,2.6,{d:.02});zi(n.bay,{x:_,z:i+.6,nx:0,nz:-1},-.08,11.5,3,6,Mt.kizil,{amblemUst:.6})}return io(e,n,s,"carceres"),e}function $u(s,t){if(t===lf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Bc||t===Ph){let e=s.getIndex();if(e===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Bc)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class gx extends er{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Mx(e)}),this.register(function(e){return new Sx(e)}),this.register(function(e){return new Ix(e)}),this.register(function(e){return new Px(e)}),this.register(function(e){return new Lx(e)}),this.register(function(e){return new Ex(e)}),this.register(function(e){return new Tx(e)}),this.register(function(e){return new Ax(e)}),this.register(function(e){return new wx(e)}),this.register(function(e){return new yx(e)}),this.register(function(e){return new Rx(e)}),this.register(function(e){return new bx(e)}),this.register(function(e){return new Cx(e)}),this.register(function(e){return new kx(e)}),this.register(function(e){return new _x(e)}),this.register(function(e){return new Dx(e)}),this.register(function(e){return new Ux(e)})}load(t,e,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=Er.extractUrlBase(t);a=Er.resolveURL(l,this.path)}else a=Er.extractUrlBase(t);this.manager.itemStart(t);const o=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new id(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,a,function(u){e(u),r.manager.itemEnd(t)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===md){try{a[Qt.KHR_BINARY_GLTF]=new zx(t)}catch(h){i&&i(h);return}r=JSON.parse(a[Qt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new jx(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case Qt.KHR_MATERIALS_UNLIT:a[h]=new xx;break;case Qt.KHR_DRACO_MESH_COMPRESSION:a[h]=new Nx(r,this.dracoLoader);break;case Qt.KHR_TEXTURE_TRANSFORM:a[h]=new Fx;break;case Qt.KHR_MESH_QUANTIZATION:a[h]=new Ox;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function vx(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const Qt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class _x{constructor(t){this.parser=t,this.name=Qt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let l;const u=new Ht(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],en);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new rd(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new x_(u),l.distance=h;break;case"spot":l=new v_(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,di(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}}class xx{constructor(){this.name=Qt.KHR_MATERIALS_UNLIT}getMaterialType(){return es}extendParams(t,e,n){const i=[];t.color=new Ht(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],en),t.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,We))}return Promise.all(i)}}class yx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class Mx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Jt(o,o)}return Promise.all(r)}}class Sx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class bx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Ex{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Ht(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],en)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,We)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Tx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Ax{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return e.attenuationColor=new Ht().setRGB(o[0],o[1],o[2],en),Promise.all(r)}}class wx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class Rx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return e.specularColor=new Ht().setRGB(o[0],o[1],o[2],en),a.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,We)),Promise.all(r)}}class kx{constructor(t){this.parser=t,this.name=Qt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Cx{constructor(t){this.parser=t,this.name=Qt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Qn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class Ix{constructor(t){this.parser=t,this.name=Qt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}}class Px{constructor(t){this.parser=t,this.name=Qt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Lx{constructor(t){this.parser=t,this.name=Qt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Dx{constructor(t){this.name=Qt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}}class Ux{constructor(t){this.name=Qt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==Mn.TRIANGLES&&l.mode!==Mn.TRIANGLE_STRIP&&l.mode!==Mn.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(const m of h){const v=new Nt,g=new z,p=new Oe,y=new z(1,1,1),x=new $h(m.geometry,m.material,d);for(let _=0;_<d;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&y.fromBufferAttribute(c.SCALE,_),x.setMatrixAt(_,v.compose(g,p,y));for(const _ in c)if(_==="_COLOR_0"){const A=c[_];x.instanceColor=new Ks(A.array,A.itemSize,A.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);Ae.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),f.push(x)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const md="glTF",dr=12,Ju={JSON:1313821514,BIN:5130562};class zx{constructor(t){this.name=Qt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,dr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==md)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-dr,r=new DataView(t,dr);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Ju.JSON){const l=new Uint8Array(t,dr+a,o);this.content=n.decode(l)}else if(c===Ju.BIN){const l=dr+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class Nx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Qt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const h=Yc[u]||u.toLowerCase();o[h]=a[u]}for(const u in t.attributes){const h=Yc[u]||u.toLowerCase();if(a[u]!==void 0){const d=n.accessors[t.attributes[u]],f=Us[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(const m in f.attributes){const v=f.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}h(f)},o,l,en,d)})})}}class Fx{constructor(){this.name=Qt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class Ox{constructor(){this.name=Qt.KHR_MESH_QUANTIZATION}}class gd extends zr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-e,h=(n-e)/u,d=h*h,f=d*h,m=t*l,v=m-l,g=-2*f+3*d,p=f-d,y=1-g,x=p-d+h;for(let _=0;_!==o;_++){const A=a[v+_+o],w=a[v+_+c]*u,k=a[m+_+o],D=a[m+_]*u;r[_]=y*A+x*w+g*k+p*D}return r}}const Bx=new Oe;class Gx extends gd{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return Bx.fromArray(r).normalize().toArray(r),r}}const Mn={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Us={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Qu={9728:Ze,9729:Fe,9984:Mh,9985:wa,9986:_r,9987:Kn},th={33071:gi,33648:Oa,10497:rs},Wo={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Yc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ii={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Vx={CUBICSPLINE:void 0,LINEAR:Rr,STEP:wr},Xo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Hx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new vl({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:jn})),s.DefaultMaterial}function Yi(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function di(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Wx(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,u=t.length;l<u;l++){const h=t[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];if(n){const d=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){const d=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Xx(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Yx(s){let t;const e=s.extensions&&s.extensions[Qt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Yo(e.attributes):t=s.indices+":"+Yo(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Yo(s.targets[n]);return t}function Yo(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Kc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const qx=new Nt;class jx{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new vx,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new sd(this.options.manager):this.textureLoader=new M_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new id(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Yi(r,o,i),di(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const a=e[i].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Qt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(Er.resolveURL(e.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=Wo[i.type],o=Us[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new Te(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=Wo[i.type],l=Us[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let v,g;if(f&&f!==h){const p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=e.cache.get(y);x||(v=new l(o,p*f,i.count*f/u),x=new jv(v,f/u),e.cache.add(y,x)),g=new dl(x,c,d%f/u,m)}else o===null?v=new l(i.count*c):v=new l(o,d,i.count*c),g=new Te(v,c,m);if(i.sparse!==void 0){const p=Wo.SCALAR,y=Us[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,A=new y(a[1],x,i.sparse.count*p),w=new l(a[2],_,i.sparse.count*c);o!==null&&(g=new Te(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let k=0,D=A.length;k<D;k++){const b=A[k];if(g.setX(b,w[k*c]),c>=2&&g.setY(b,w[k*c+1]),c>=3&&g.setZ(b,w[k*c+2]),c>=4&&g.setW(b,w[k*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){const i=this,r=this.json,a=r.textures[t],o=r.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Qu[d.magFilter]||Fe,u.minFilter=Qu[d.minFilter]||Kn,u.wrapS=th[d.wrapS]||rs,u.wrapT=th[d.wrapT]||rs,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ze&&u.minFilter!==Fe,i.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());const a=i.images[t],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;const d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let m=d;e.isImageBitmapLoader===!0&&(m=function(v){const g=new Be(v);g.needsUpdate=!0,d(g)}),e.load(Er.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),di(h,a),h.userData.mimeType=a.mimeType||Kx(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Qt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Qt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[Qt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Qh,qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Jh,qn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return vl}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let a;const o={},c=r.extensions||{},l=[];if(c[Qt.KHR_MATERIALS_UNLIT]){const h=i[Qt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,e))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Ht(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],en),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",h.baseColorTexture,We)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=Ln);const u=r.alphaMode||Xo.OPAQUE;if(u===Xo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Xo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==es&&(l.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Jt(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==es&&(l.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==es){const h=r.emissiveFactor;o.emissive=new Ht().setRGB(h[0],h[1],h[2],en)}return r.emissiveTexture!==void 0&&a!==es&&l.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,We)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),di(h,r),e.associations.set(h,{materials:t}),r.extensions&&Yi(i,h,r),h})}createUniqueName(t){const e=ce.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Qt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return eh(c,o,e)})}const a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o],u=Yx(l),h=i[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[Qt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=eh(new Xe,l,e),i[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?Hx(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,m=u.length;f<m;f++){const v=u[f],g=a[f];let p;const y=l[f];if(g.mode===Mn.TRIANGLES||g.mode===Mn.TRIANGLE_STRIP||g.mode===Mn.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new $v(v,y):new ve(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===Mn.TRIANGLE_STRIP?p.geometry=$u(p.geometry,Ph):g.mode===Mn.TRIANGLE_FAN&&(p.geometry=$u(p.geometry,Bc));else if(g.mode===Mn.LINES)p=new t_(v,y);else if(g.mode===Mn.LINE_STRIP)p=new pl(v,y);else if(g.mode===Mn.LINE_LOOP)p=new e_(v,y);else if(g.mode===Mn.POINTS)p=new n_(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Xx(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),di(p,r),g.extensions&&Yi(i,p,g),e.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)e.associations.set(h[f],{meshes:t,primitives:f});if(h.length===1)return r.extensions&&Yi(i,h[0],r),h[0];const d=new Se;r.extensions&&Yi(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Qe(Xs.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new to(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),di(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const h=a[l];if(h){o.push(h);const d=new Nt;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new fl(o,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const f=i.channels[h],m=i.samplers[f.sampler],v=f.target,g=v.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),u.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],m=h[2],v=h[3],g=h[4],p=[];for(let y=0,x=d.length;y<x;y++){const _=d[y],A=f[y],w=m[y],k=v[y],D=g[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();const b=n._createAnimationTracks(_,A,w,k,D);if(b)for(let S=0;S<b.length;S++)p.push(b[S])}return new Wc(r,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,qx)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new jh:l.length>1?u=new Se:l.length===1?u=l[0]:u=new Ae,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),di(u,r),r.extensions&&Yi(n,u,r),r.matrix!==void 0){const h=new Nt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new Se;n.name&&(r.name=i.createUniqueName(n.name)),di(r,n),n.extensions&&Yi(e,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[d,f]of i.associations)(d instanceof qn||d instanceof Be)&&h.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){const a=[],o=t.name?t.name:t.uuid,c=[];Ii[r.path]===Ii.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Ii[r.path]){case Ii.weights:l=qs;break;case Ii.rotation:l=js;break;case Ii.position:case Ii.scale:l=Zs;break;default:n.itemSize===1?l=qs:l=Zs;break}const u=i.interpolation!==void 0?Vx[i.interpolation]:Rr,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const m=new l(c[d]+"."+Ii[r.path],e.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Kc(e.constructor),i=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof js?Gx:gd;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Zx(s,t,e){const n=t.attributes,i=new yi;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new z(c[0],c[1],c[2]),new z(l[0],l[1],l[2])),o.normalized){const u=Kc(Us[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const o=new z,c=new z;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const d=e.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const v=Kc(Us[d.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Gn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function eh(s,t,e){const n=t.attributes,i=[];function r(a,o){return e.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=Yc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(t.indices!==void 0&&!s.index){const a=e.getDependency("accessor",t.indices).then(function(o){s.setIndex(o)});i.push(a)}return ne.workingColorSpace!==en&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ne.workingColorSpace}" not supported.`),di(s,t),Zx(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Wx(s,t.targets,e):s})}const Dr="?s=5";async function $x(){const s=new gx,[t,e,n,i]=await Promise.all(["at","surucu","araba","heykel"].map(a=>s.loadAsync("model/"+a+".glb"+Dr))),r={};for(const a of[t,e,n,i])a.scene.traverse(o=>{o.isMesh&&(o.geometry.attributes.color&&!o.geometry.attributes.aRenk&&o.geometry.setAttribute("aRenk",o.geometry.attributes.color),r[o.name]=o)});for(const a of t.animations){a.tracks=a.tracks.filter(o=>!o.name.endsWith(".scale"));for(const o of a.tracks){const c=o.times[0];if(c>0)for(let l=0;l<o.times.length;l++)o.times[l]-=c}a.resetDuration()}return{at:t,surucu:e,araba:n,heykel:i,ag:r,H:{At:r.HeykelAt.geometry,Toga:r.HeykelToga.geometry,Zafer:r.HeykelZafer.geometry}}}function Jx(){const s=new sd,t=(e,n={})=>new Promise((i,r)=>s.load("doku/"+e+Dr,a=>{a.colorSpace=Yn,a.wrapS=a.wrapT=n.kenar?gi:rs,a.anisotropy=8,i(a)},void 0,r));return Promise.all([t("firca.jpg"),t("kagit.jpg"),t("hiyero.png"),t("kabartma.png"),t("amblem.png",{kenar:!0}),t("toz.webp",{kenar:!0})]).then(([e,n,i,r,a,o])=>({firca:e,kagit:n,hiyero:i,kabartma:r,amblem:a,toz:o}))}function nh(s){const t=new qe,e=(u,h)=>[u,u,u,h],n=new Nt().makeScale(1,1,.62);let i=0,r=0,a=0;if(s===0){const u=t.isaret();t.torna(0,0,0,[[.17,.4],[.2,.62],[.168,.9],[.212,1.12],[.245,1.335],[.15,1.44],[.07,1.485]],[e(.5,0),e(.6,0),e(.7,0),e(.88,0),e(1,0),e(1,0),e(.95,0)],7,{duz:!1}),t.torna(0,0,0,[[.19,.84],[.232,1.12],[.262,1.345],[.16,1.455]],[e(.62,3),e(.85,3),e(1,3),e(.95,3)],5,{duz:!1,a0:-.5,a1:2.3}),t.donustur(u,n),t.kutu(0,.21,.02,.26,.42,.17,e(.72,1),{alt:.8}),t.kure(0,1.585,.008,.112,e(1,1),6,{sy:1.16,halka:3}),t.kure(0,1.618,-.032,.121,e(1,2),5,{sy:1.05,halka:3}),i=t.isaret();for(const h of[-1,1])t.kare(h*.268,1.07,0,.085,1.36,.105,e(.86,0),{ust:!1}),t.kare(h*.272,.8,.02,.062,1.07,.078,e(.92,1),{ust:!1});r=t.isaret(),a=t.isaret();for(const[h,d]of[[-.02,0],[.24,.02],[.26,.2],[0,.17]])t.v(-.272,.82,.02,e(1,4),h,d);t.i.push(a,a+1,a+2,a,a+2,a+3)}else return Qx();const o=t.bitir(),c=o.attributes.position,l=new Float32Array(c.count*3);for(let u=i;u<c.count;u++){if(u>=r&&u<a)continue;const h=u>=a?1:Xs.clamp((1.4-c.getY(u))/.56,0,1);l[u*3]=Math.sign(c.getX(u))*.1*h,l[u*3+1]=1.12*h,l[u*3+2]=.06*h}o.setAttribute("aKol",new Ie(l,3));for(let u=a;u<c.count;u++)o.attributes.normal.setXYZ(u,0,.35,.94);return o}function Qx(){const s=[],t=[],e=[],n=[],i=[],r=new z,a=(y,x,_,A,w,k,D,b,S)=>(r.set(D,b,S).normalize(),s.push(y,x,_),t.push(A,A,A,w),e.push(r.x,r.y,r.z),n.push(Math.sign(y)*.1*k,1.12*k,.06*k),s.length/3-1),o=(y,x,_,A,w,k)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([D,b])=>a(D*y,_,b*x,A,w,0,D*y,k,b*x*1.7)),c=(y,x)=>{for(let _=0;_<4;_++){const A=(_+1)%4;i.push(y[_],x[_],x[A],y[_],x[A],y[A])}},l=o(.18,.112,.04,.55,0,.04),u=o(.23,.143,1.36,1,0,.1),h=o(.08,.05,1.47,1,0,.3);c(l,u),c(u,h);const d=o(.095,.095,1.47,.95,1,-.1),f=o(.095,.095,1.69,.95,1,.06);c(d,f);const m=o(.108,.108,1.685,1,2,.02),v=o(.09,.09,1.765,1,2,.22);c(m,v),i.push(v[0],v[2],v[1],v[0],v[3],v[2]);for(const y of[-1,1]){const x=a(y*.215,.82,.1,.9,1,1,0,.2,1),_=a(y*.305,.82,.1,.9,1,1,0,.2,1),A=a(y*.31,1.34,.06,.9,0,.107,0,.2,1),w=a(y*.225,1.34,.06,.9,0,.107,0,.2,1);y>0?i.push(x,_,A,x,A,w):i.push(x,A,_,x,w,A)}const g=new Xe,p=(y,x)=>new Ie(y,x);return g.setAttribute("position",p(s,3)),g.setAttribute("normal",p(e,3)),g.setAttribute("aRenk",p(t,4)),g.setAttribute("aKol",p(n,3)),g.setAttribute("uv",p(new Array(s.length/3*2).fill(0),2)),g.setIndex(i),g}const fa=[[.6,.55,.44],[.7,.67,.58],[.52,.44,.32],[.42,.33,.23],[.3,.215,.14],[.36,.34,.31],[.55,.4,.16],[.6,.39,.11],[.48,.22,.12],[.46,.11,.085],[.33,.065,.07],[.52,.31,.27],[.27,.4,.52],[.12,.185,.36],[.15,.33,.31],[.2,.35,.17],[.31,.33,.16],[.28,.15,.29]],vd=[6,6,4,3,2,1.6,2.2,1.2,2.2,2,1,1,1.7,1.1,.7,1.4,1,.35],ty=vd.reduce((s,t)=>s+t,0),ih=[1,1,0,6,7,8,9,9,10,11,12,12,13,14,15,16],ey={13:0,14:0,15:0,16:0,17:2,18:3,19:1,20:1,21:1,22:1},sh=[[.1,.205,.43],[.12,.32,.15],[.45,.08,.06],[.76,.73,.64]];function ny(s){const t=W_(11),e=new Se;e.name="kalabalik";const n=nh(0),i=nh(1),r=[],a=.5;let o=0;const c=()=>{let u=t()*ty;for(let h=0;h<fa.length;h++)if(u-=vd[h],u<=0)return fa[h];return fa[0]};for(let u=0;u<M.NM;u++){if(hd(u))continue;const h=[],d=[],f=[],m=[],v=dd(u),g=ey[u],p=(P,L,U,H)=>{const O=Wn(u,P),q=g!==void 0,X=q&&t()<.22?sh[g]:c(),it=.8+t()*.4,at=.85+t()*.3,pt=q&&t()<.34?sh[g]:t()<.42?fa[ih[Math.floor(t()*ih.length)]]:X;h.push(O.x+O.nx*L,U,O.z+O.nz*L,Math.atan2(-O.nx,-O.nz)+(t()-.5)*.6),d.push(X[0]*it,X[1]*it,X[2]*it,t());const At=t()<.06,te=H>0&&t()<.05;f.push(pt[0]*at,pt[1]*at,pt[2]*at,t()<.3?1:0),m.push(t()*t(),At?.66+t()*.14:.9+t()*.18,te?.18:At?H*.72:H,0)},y=P=>v?Math.PI*(M.YAR+P)/M.NYAY:M.MOD;for(let P=0;P<M.SIRA;P++){if(P===je||P===je+1)continue;const L=M.YURU+P*M.BAS+.17,U=M.POD+(P+1)*M.YUK,H=y(L),O=Math.floor((H-1.1)/a);for(let q=0;q<O;q++)t()>.09&&p((.55+(q+.5+(t()-.5)*.3)*(H-1.1)/O)/H,L+(t()-.5)*.06,U,.8)}for(const[P,L,U,H]of[[M.DER+1.15,M.TEPE,.8,.6],[M.DER+2.05,M.TEPE,.6,.6],[.68,M.POD,.4,.6],[M.YURU+(je+.9)*M.BAS,M.POD+je*M.YUK,.22,.7],[M.YURU+(je+1.6)*M.BAS,M.POD+je*M.YUK,.16,.7]]){const O=y(P),q=Math.floor(O/H);for(let X=0;X<q;X++)t()<U&&p((X+.5+(t()-.5)*.4)/q,P+(t()-.5)*.2,L,0)}const x=h.length/4,_=P=>new Ks(new Float32Array(P),4),A=_(h),w=_(d),k=_(f),D=_(m),b=Wn(u,.5),S=new Gn(new z(b.x+b.nx*10,9,b.z+b.nz*10),17),R=(P,L)=>{const U=new ad;U.index=P.index;for(const O of["position","normal","aRenk","aKol","uv"])U.setAttribute(O,P.attributes[O]);U.setAttribute("iYer",A),U.setAttribute("iRenk",w),U.setAttribute("iRenk2",k),U.setAttribute("iEk",D),U.instanceCount=x,U.boundingSphere=S;const H=new ve(U,L);return H.userData.golgesiz=!0,H.matrixAutoUpdate=!1,e.add(H),H};r.push({m:S.center,yakin:R(n,s.kalabalikYakin),uzak:R(i,s.kalabalik)}),o+=x}return{grup:e,guncelle:(u,h=70)=>{for(const d of r){const f=d.m.distanceToSquared(u)<h*h;d.yakin.visible=f,d.uzak.visible=!f}},toplam:o}}function _d(s){const t=new Map,e=new Map,n=s.clone();return xd(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=t.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function xd(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)xd(s.children[n],t.children[n],e)}const dt={L:2.78,VMAX:16.5,A0:4.6,R0:1.25,AH0:8,AH2:6.6,GRIP:6.8,GRIPK:.9,GRIPU:8.45,IZ:.8,CG:.9,K2:1.15,DEVRIL:.74,G:9.81,AB:1.45,AE:1.72,AK:.1,KB:.6,KE:.98,KO:.1,TEKER:.6,MA:1900,MK:150,E:.22,MU:.5,BASKI:26e3,KR:.34,HASAR:.05,OGUT:.02,META:2.2,TOKEZ:2.3,DUS:5,NEFES:.105,DOLUM:.11,ESIK:.52,YORGUN:10.4,DINC:.3},On=(s,t,e)=>Math.min(Math.max(s,t),e),Tn=s=>(s=(s+Math.PI)%(2*Math.PI),(s<0?s+2*Math.PI:s)-Math.PI),iy=s=>dt.AH0-(dt.AH0-dt.AH2)*On((s-9.5)/3.5,0,1),yd=(s,t=1)=>Math.min(dt.R0,iy(s)/Math.max(s,1))*t*Math.min(1,s/2.5),sy={hiz:1,esik:dt.ESIK,harca:1,dolum:1,don:1,kuv:1},pi={x:0,z:0,set(s,t,e){this.x=s,this.z=e}},Ko={x:0,z:0,set(s,t,e){this.x=s,this.z=e}};function ry(s,t,e,n={}){const i=n.th??0;return{i:s,x:t,z:e,th:i,psi:i,v:0,u:0,fi:0,om:0,dir:0,nefes:1,yorgun:!1,yorulma:0,turT:0,enTur:0,kamci:0,kamciBekle:0,guc:n.guc??1,k:n.k||sy,takim:n.takim??s%4,dortlu:n.dortlu??0,durum:"bekle",s:Ir(t,e),tur:0,P:0,sure:0,yan:0,donus:0,surt:0,olay:[],vurus:[],kaza:null,ax:t-dt.L*Math.sin(i),az:e-dt.L*Math.cos(i),teker:[1,1],kasa:1,tokez:0,hop:0,hopV:0,kay:0,at:"kosum",atT:0,sicra:0,sonTemas:"",sonTemasT:9,yv:0}}function ay(s,t,e){if(s.kay=Math.max(0,s.kay-e*5),s.sicra>0&&(s.sicra-=e),s.sonTemasT+=e,s.durum==="kaza")return oy(s,e);if(s.durum==="bekle"){s.s=Ir(s.x,s.z);return}let n=t.gaz,i=t.fren,r=t.don;const a=s.k;s.tokez>0&&(s.tokez-=e,n=0,r*=.35);const o=On(r,-1,1),c=Math.abs(o)>Math.abs(s.dir)&&o*s.dir>=0?3.4-1.3*On((s.v-10)/5,0,1):5.5;s.dir+=On(o-s.dir,-c*e,c*e);const l=Math.pow(s.v/(dt.VMAX*a.hiz),3);s.nefes+=(l>a.esik?-.105*a.harca*(l-a.esik):dt.DOLUM*a.dolum*(a.esik-l))*e,t.kamci&&s.kamciBekle<=0&&!s.yorgun&&s.durum==="yaris"&&s.v>1&&s.tokez<=0&&(s.kamci=1.3,s.kamciBekle=.9,s.nefes-=.06,s.olay.push("kamci")),s.kamci=Math.max(0,s.kamci-e),s.kamciBekle=Math.max(0,s.kamciBekle-e),s.nefes=On(s.nefes,0,1),s.nefes<=0?(s.yorgun||(s.olay.push("yorgun"),s.yorulma++),s.yorgun=!0):s.yorgun&&s.nefes>=dt.DINC&&(s.yorgun=!1);const u=Math.max(0,.55-s.teker[0]),h=Math.max(0,.55-s.teker[1]),d=u+h,f=(s.yorgun?dt.YORGUN:dt.VMAX*s.guc)*a.hiz+(s.kamci>0?1.5:0)-d*3.5;let m;i>0?m=-7*i:n>0?m=dt.A0*a.kuv*s.guc*(s.kamci>0?1.6:1)*n*Math.max(-.5,1-Math.pow(s.v/f,1.6)):m=-(.9+.03*s.v),s.tokez>0&&(m-=3);const v=s.dir*yd(s.v,a.don)+(u-h)*.22*Math.min(1,s.v/6);s.th+=v*e,s.donus=v;const g=Tn(s.th-s.psi),p=Math.sin(g),y=s.v*Math.cos(g),x=s.v*p/dt.L*y,_=Math.max(1,a.don),A=(Math.min(dt.GRIPU*Math.min(_,1.018),dt.GRIP*_+dt.GRIPK*Math.abs(s.u))+Math.max(0,Math.abs(s.u)-3.6)*.55)*(s.hop>.04?.25:1);let w;if(s.u===0&&Math.abs(x)<=A)w=x;else{w=(s.u!==0?-Math.sign(s.u):Math.sign(x))*A;const S=s.u+(w-(s.v*p-s.u)/dt.L*y)*e;s.u=s.u!==0&&S*s.u<=0&&Math.abs(x)<=dt.GRIP*_?0:S}s.psi+=(s.v*p-s.u)/dt.L*e;const k=Tn(s.th-s.psi);if(Math.abs(k)>1){if(s.v>5.5){ss(s,"devrildi",{yon:k>0?1:-1,neden:s.sonTemasT<1.5?s.sonTemas+" makas":"makas"});return}s.psi=s.th-Math.sign(k)*1,s.u*=.6}m-=.4*Math.abs(s.u)+.1*Math.abs(v)*s.v+s.surt+d*2.4,s.surt=0,s.v=Math.max(0,s.v+m*e),s.x+=Math.sin(s.th)*s.v*e,s.z+=Math.cos(s.th)*s.v*e,s.yv!==0&&(s.x+=Math.cos(s.th)*s.yv*e,s.z-=Math.sin(s.th)*s.yv*e,s.th+=s.yv/Math.max(s.v,8)*e*1.2,s.yv*=Math.exp(-e*4.5),Math.abs(s.yv)<.02&&(s.yv=0)),(s.hop>0||s.hopV>0)&&(s.hopV-=22*e,s.hop+=s.hopV*e,s.hop<=0&&(s.hopV<-2&&s.vurus.push(["inis",-s.hopV*.6,s.ax,s.az]),s.hop=0,s.hopV=0));const D=w;s.yan=D;const b=s.fi!==0?Math.sign(s.fi):s.om!==0?Math.sign(s.om):Math.sign(D);if(b!==0){let S=s.fi*b,R=s.om*b;const P=b*D*(dt.CG*Math.cos(S)+dt.IZ*Math.sin(S))-dt.G*(dt.IZ*Math.cos(S)-dt.CG*Math.sin(S));(S>0||R>0||P>0)&&(R+=P/dt.K2*e,R*=1-.5*e,S+=R*e,S<=0&&(R<-1&&s.vurus.push(["inis",-R*.8,s.ax,s.az]),S=0,R=0),s.fi=S*b,s.om=R*b,S>dt.DEVRIL&&ss(s,"devrildi"))}s.ax=s.x-dt.L*Math.sin(s.psi),s.az=s.z-dt.L*Math.cos(s.psi),s.s=Ir(s.x,s.z)}function ss(s,t,e={}){if(s.durum==="kaza"||s.durum==="bekle")return;const n=e.yon??(s.fi!==0?Math.sign(s.fi):s.om!==0?Math.sign(s.om):s.donus>=0?1:-1),i=Tn(s.th-s.psi),r=s.v*Math.cos(i),a=Math.sin(s.psi),o=Math.cos(s.psi);s.kaza={t:0,tur:t,yon:n,hiz0:s.v,psi:s.psi,fi:s.fi,om:s.om,donus:s.donus,hop:s.hop,x:s.ax,z:s.az,vx:a*r+o*s.u,vz:o*r-a*s.u,kopuk:e.teker??-1,parcala:!!e.parcala||s.v>14.5&&t!=="devrildi",bitti:s.durum==="bitti",yeni:!0,neden:e.neden||(s.sonTemasT<1.2?s.sonTemas:"savrulma"),s:s.s},s.at=t==="cakildi"||t==="enkaz"||t==="atdustu"?"dustu":"bosta",s.atT=0,s.at==="dustu"&&(s.v*=.55),s.durum="kaza",s.olay.push("kaza"),s.kamci=0,s.u=0,s.fi=0,s.om=0,s.hop=0,s.hopV=0,s.tokez=0,s.yv=0}function oy(s,t){const e=s.kaza;if(e.t+=t,s.atT+=t,s.at==="dustu")s.v=Math.max(0,s.v-12*t),s.atT>9&&s.v===0&&(s.at="bosta",s.atT=6);else if(s.at==="bosta"){const i=s.s>M.SN-20&&s.s<M.SW+10||s.s>M.SS-20&&s.s<M.SE+10,r=Fn(s.x,s.z);od(s.s+9*(i?M.RY/(M.SP+r):1),33.2,Ko);const a=Math.atan2(Ko.x-s.x,Ko.z-s.z);s.th+=On(Tn(a-s.th),-1*t,1*t),r>31.2&&!i&&s.atT>5||s.atT>60?(s.v=Math.max(0,s.v-3*t),s.v===0&&(s.at="durdu",s.atT=0)):s.v>3.2?s.v=Math.max(3.2,s.v-(s.atT<1.5?.8:2.2)*t):s.v=Math.min(3.2,s.v+1.6*t)}else s.v=0;s.x+=Math.sin(s.th)*s.v*t,s.z+=Math.cos(s.th)*s.v*t;let n=Fn(s.x,s.z,pi)-dt.AE;n<0&&(s.x-=pi.x*n,s.z-=pi.z*n),n=Pr(s.x,s.z,pi)-dt.AE,n<0&&(s.x-=pi.x*n,s.z-=pi.z*n),s.psi=s.th,s.s=Ir(s.x,s.z),s.ax=e.x,s.az=e.z,s.donus=0}const pa=[{},{}],ma=[{},{}],ee={nx:0,nz:0,g:0,px:0,pz:0},bn={j:0,jt:0,vn:0,vt:0},cy={me:1/0,vx:0,vz:0,b:null,k:-1},ga={me:1,vx:0,vz:0,b:null,k:2};function va(s,t){const e=Math.sin(s.th),n=Math.cos(s.th);return t.fx=e,t.fz=n,t.cx=s.x-e*dt.AK,t.cz=s.z-n*dt.AK,t.hl=dt.AB,t.hw=dt.AE,t.vx=e*s.v+n*(s.yv||0),t.vz=n*s.v-e*(s.yv||0),t.b=s,t.k=0,t.agir=s.durum==="kaza"&&s.at!=="bosta",t}function _a(s,t){const e=Math.sin(s.psi),n=Math.cos(s.psi),i=s.v*Math.cos(Tn(s.th-s.psi));return t.fx=e,t.fz=n,t.cx=s.ax+e*dt.KO,t.cz=s.az+n*dt.KO,t.hl=dt.KB,t.hw=dt.KE,t.vx=e*i+n*s.u,t.vz=n*i-e*s.u,t.b=s,t.k=1,t.agir=!1,t}const As=(s,t,e)=>s.hl*Math.abs(s.fx*t+s.fz*e)+s.hw*Math.abs(s.fz*t-s.fx*e);function ly(s,t,e){let n=1e9,i=0,r=0;const a=s.cx-t.cx,o=s.cz-t.cz;for(let g=0;g<4;g++){const p=g===0?s.fx:g===1?s.fz:g===2?t.fx:t.fz,y=g===0?s.fz:g===1?-s.fx:g===2?t.fz:-t.fx,x=a*p+o*y,_=As(s,p,y)+As(t,p,y)-Math.abs(x);if(_<=0)return!1;if(_<n){n=_;const A=x>=0?1:-1;i=p*A,r=y*A}}const c=-r,l=i,u=s.cx*c+s.cz*l,h=As(s,c,l),d=t.cx*c+t.cz*l,f=As(t,c,l),m=(Math.max(u-h,d-f)+Math.min(u+h,d+f))/2,v=(s.cx*i+s.cz*r-As(s,i,r)+t.cx*i+t.cz*r+As(t,i,r))/2;return e.nx=i,e.nz=r,e.g=n,e.px=i*v+c*m,e.pz=r*v+l*m,!0}function uy(s,t,e,n,i){const r=t-s.cx,a=e-s.cz,o=On(r*s.fx+a*s.fz,-s.hl,s.hl),c=On(r*s.fz-a*s.fx,-s.hw,s.hw),l=s.cx+s.fx*o+s.fz*c,u=s.cz+s.fz*o-s.fx*c;let h=l-t,d=u-e;const f=Math.hypot(h,d);if(f>=n)return!1;if(f<1e-4){h=s.cx-t,d=s.cz-e;const m=Math.hypot(h,d)||1;h/=m,d/=m}else h/=f,d/=f;return i.nx=h,i.nz=d,i.g=n-f,i.px=l,i.pz=u,!0}function rh(s,t,e){const n=dt.MA*s.b.k.kuv;if(s.k===0)return s.agir?6*dt.MA:n+dt.MK;const i=t*s.fx+e*s.fz;return dt.MK+n*.55*i*i}function ah(s,t,e,n){const i=s.b;if(!(!i||n===0))if(s.k===0){if(s.agir)return;i.x+=t*n,i.z+=e*n,i.durum!=="kaza"&&(i.ax+=t*n,i.az+=e*n)}else{const r=t*s.fz-e*s.fx,a=t*s.fx+e*s.fz;i.psi-=r*n/dt.L,i.x+=s.fx*a*n*.6,i.z+=s.fz*a*n*.6,i.ax=i.x-dt.L*Math.sin(i.psi),i.az=i.z-dt.L*Math.cos(i.psi)}}function oh(s,t,e){const n=s.b;if(n)if(s.k===0){if(s.agir)return;const i=t/s.me,r=e/s.me,a=i*s.fx+r*s.fz,o=i*s.fz-r*s.fx;n.v=Math.max(0,n.v+a),n.yv=On((n.yv||0)+o,-4.5,4.5)}else{const i=t/s.me,r=e/s.me,a=i*s.fx+r*s.fz,o=i*s.fz-r*s.fx;n.u=On(n.u+o,-9,9),n.v=Math.max(0,n.v+a),n.om+=dt.KR*o*(s.yum||1)}}function qo(s,t,e,n){s.me=rh(s,e.nx,e.nz),t.k>=0&&t.k<2&&(t.me=rh(t,e.nx,e.nz));const i=1/s.me,r=t.me===1/0?0:1/t.me,a=i+r;ah(s,e.nx,e.nz,e.g*.85*i/a),r&&t.k<2&&ah(t,-e.nx,-e.nz,e.g*.85*r/a);const o=s.vx-t.vx,c=s.vz-t.vz,l=o*e.nx+c*e.nz;let u=-e.nz,h=e.nx,d=o*u+c*h;d<0&&(u=-u,h=-h,d=-d);const f=l<0?-(1+(l<-1?dt.E:0))*l/a:0,m=Math.min(dt.MU*(f+Math.min(e.g,.25)*dt.BASKI*n),d/a),v=e.nx*f-u*m,g=e.nz*f-h*m;return oh(s,v,g),t.k<2&&oh(t,-v,-g),bn.j=f,bn.jt=m,bn.vn=l,bn.vt=d,bn.jx=v,bn.jz=g,bn}function xa(s,t,e,n,i){const r=s.b;if(!r||r.durum==="kaza")return;const a=n.j/s.me;if((a>.3||n.jt>0)&&(r.sonTemas=t+(s.k?">araba":">at"),r.sonTemasT=0),s.k===0){a>.5&&r.vurus.push(["at",a,e.px,e.pz]);const d=r.k.kuv;a>dt.DUS*d||(t==="yatan"||t==="enkaz")&&a>2.6*d?ss(r,t==="at"||t==="araba"||t==="teker"?"atdustu":"enkaz",{neden:t+" "+a.toFixed(1)}):a>dt.TOKEZ*d||t==="enkaz"&&a>.8*d?(r.tokez<=0&&r.olay.push("tokezle"),r.tokez=.75):t==="enkaz"&&r.sicra<=0&&(r.sicra=.9);return}const o=(e.px-s.cx)*s.fz-(e.pz-s.cz)*s.fx,c=Math.abs(o)>dt.TEKER,l=o>0?0:1,u=t==="meta"?dt.META:t==="teker"?1.5:t==="enkaz"?.8:1,h=(Math.max(0,a-.7)*dt.HASAR+n.vt*i*dt.OGUT*(n.jt>0?1:0)*(t==="at"?.15:1))*u;r.kay=Math.max(r.kay,Math.min(1,n.vt/9)*(n.jt>0?1:0)),a>.45&&r.vurus.push([t==="at"||t==="araba"?"araba":t,a,e.px,e.pz]),(a>2.4||t==="enkaz"&&a>1)&&(r.hopV=Math.max(r.hopV,Math.min(4.2,1.2+a*.45))),c?((t==="teker"||t==="enkaz")&&(r.om+=(l===0?1:-1)*(Math.min(1.5,Math.max(0,a-.8)*.3)+(t==="teker"?n.vt*.55*i:0))),r.teker[l]-=h,r.teker[l]<=0&&(r.teker[l]=0,r.olay.push("tekerKoptu"),ss(r,"teker",{teker:l,yon:l===0?-1:1,neden:t+" "+a.toFixed(1)}))):(a>1&&(r.kasa-=(a-1)*.05*u),r.kasa<=0&&ss(r,"ezildi",{parcala:!0,neden:t+" "+a.toFixed(1)}))}const ya=[1,1,1,-1,-1,-1,-1,1];function ch(s,t,e){let n=0,i=!1;for(let r=0;r<8;r+=2){const a=s.cx+s.fx*s.hl*ya[r]+s.fz*s.hw*ya[r+1],o=s.cz+s.fz*s.hl*ya[r]-s.fx*s.hw*ya[r+1],c=t(a,o,pi);c<n&&(n=c,e.nx=pi.x,e.nz=pi.z,e.g=-c,e.px=a,e.pz=o,i=!0)}return i}function hy(s,t,e){for(const n of s)if(!(n.durum==="kaza"||n.durum==="bekle"))for(const i of[Fn,Pr]){const r=va(n,pa[0]);if(ch(r,i,ee)){const o=n.v*(r.fx*ee.nx+r.fz*ee.nz);if(n.x+=ee.nx*ee.g,n.z+=ee.nz*ee.g,o<-7){n.vurus.push(["duvar",-o,ee.px,ee.pz]),ss(n,"cakildi",{neden:(i===Fn?"spina ":"duvar ")+(-o).toFixed(1)});break}if(o<0){const c=r.fx*ee.nx+r.fz*ee.nz,l=Math.atan2(r.fx-ee.nx*c,r.fz-ee.nz*c);n.th+=On(Tn(l-n.th),-3*e,3*e),n.v=Math.max(0,n.v+o*.5*Math.min(1,e*12)),n.surt+=2.5,n.kay=Math.max(n.kay,Math.min(1,n.v/12)*.6),o<-1.2&&n.vurus.push(["at",-o*.6,ee.px,ee.pz])}n.ax=n.x-dt.L*Math.sin(n.psi),n.az=n.z-dt.L*Math.cos(n.psi)}const a=_a(n,ma[0]);if(ch(a,i,ee)){const o=i===Fn&&(ee.pz<M.SPK||ee.pz>M.SPG);if(a.yum=1,xa(a,o?"meta":"duvar",ee,qo(a,cy,ee,e),e),n.surt+=1.5,n.durum==="kaza")break}}for(let n=0;n<s.length;n++)for(let i=n+1;i<s.length;i++){const r=s[n],a=s[i];if(r.durum==="bekle"||a.durum==="bekle")continue;const o=r.durum==="kaza",c=a.durum==="kaza";if(!(o&&c)&&!(Math.abs(r.x-a.x)+Math.abs(r.z-a.z)>16))for(let l=0;l<2;l++)for(let u=0;u<2;u++){if(r.durum==="kaza"&&l===1||a.durum==="kaza"&&u===1||r.durum==="kaza"&&a.durum==="kaza")continue;const h=l===0?va(r,pa[0]):_a(r,ma[0]),d=u===0?va(a,pa[1]):_a(a,ma[1]);if(!ly(h,d,ee))continue;const f=(ee.px-h.cx)*h.fz-(ee.pz-h.cz)*h.fx,m=(ee.px-d.cx)*d.fz-(ee.pz-d.cz)*d.fx;h.yum=u===0?.45:1,d.yum=l===0?.45:1;const v=l===1&&Math.abs(f)>dt.TEKER,g=u===1&&Math.abs(m)>dt.TEKER,p=qo(h,d,ee,e);v&&g&&(p.vt=Math.max(p.vt,.3*(r.v+a.v)/2));const y=p.j,x=p.jt,_=p.vt,A=p.vn;xa(h,d.agir?"yatan":u===0?"at":g&&v?"teker":"araba",ee,p,e),bn.j=y,bn.jt=x,bn.vt=_,bn.vn=A,ee.nx=-ee.nx,ee.nz=-ee.nz,xa(d,h.agir?"yatan":l===0?"at":g&&v?"teker":"araba",ee,bn,e)}}if(t){for(const n of s)if(!(n.durum==="kaza"||n.durum==="bekle")){for(const i of t)if(!(i.i===n.i&&i.t<1.2||i.tip==="surucu")&&!(Math.abs(i.x-n.x)+Math.abs(i.z-n.z)>9)){for(let r=0;r<2;r++){if(r===0&&!i.buyuk&&i.tip!=="teker")continue;const a=r===0?va(n,pa[0]):_a(n,ma[0]);if(!uy(a,i.x,i.z,i.r,ee))continue;ga.me=i.m,ga.vx=i.vx,ga.vz=i.vz,a.yum=1;const o=qo(a,ga,ee,e);if(i.body&&i.itki(-o.jx,Math.min(i.m*2.5,o.j*.3),-o.jz),xa(a,i.buyuk&&r===0?"yatan":"enkaz",ee,o,e),n.durum==="kaza")break}if(n.durum==="kaza")break}}}}const Ma=.78,jo=[.55,.3,.55],Zo=(s,t)=>(t.x=0,t.y=Math.sin(s/2),t.z=0,t.w=Math.cos(s/2),t),dy=(s,t,e)=>{const n=s.w*t.x+s.x*t.w+s.y*t.z-s.z*t.y,i=s.w*t.y-s.x*t.z+s.y*t.w+s.z*t.x,r=s.w*t.z+s.x*t.y-s.y*t.x+s.z*t.w,a=s.w*t.w-s.x*t.x-s.y*t.y-s.z*t.z;return e.x=n,e.y=i,e.z=r,e.w=a,e},fy=(s,t,e)=>{const{x:n,y:i,z:r,w:a}=s,o=2*(i*t.z-r*t.y),c=2*(r*t.x-n*t.z),l=2*(n*t.y-i*t.x);return e.x=t.x+a*o+(i*l-r*c),e.y=t.y+a*c+(r*o-n*l),e.z=t.z+a*l+(n*c-i*o),e};class py{constructor(t,e=1){this.R=t,this.w=new t.World({x:0,y:-9.81,z:0}),this.w.timestep=1/120,this.parca=[],this.engel=[],this.birim={},this.tohum=e*9301+49297;const n=this.w,i=r=>n.createCollider(r.setFriction(.9).setRestitution(.05));i(t.ColliderDesc.cuboid(400,1,400).setTranslation(0,-1,0)),i(t.ColliderDesc.cuboid(M.SP,1.2,(M.SPG-M.SPK)/2).setTranslation(0,1.2,(M.SPG+M.SPK)/2));for(const r of[M.SPK,M.SPG])i(t.ColliderDesc.cylinder(2.6,M.SP).setTranslation(0,2.6,r));for(const r of[-1,1])i(t.ColliderDesc.cuboid(1,2,(M.ZC-M.ZK)/2).setTranslation(r*(M.YAR+1),2,(M.ZC+M.ZK)/2));i(t.ColliderDesc.cuboid(M.YAR+2,3,1).setTranslation(0,3,M.ZK-1));for(let r=0;r<24;r++){const a=Math.PI*(r+.5)/24,o=M.YAR+1;i(t.ColliderDesc.cuboid(1,2,2.9).setTranslation(Math.cos(a)*o,2,M.ZC+Math.sin(a)*o).setRotation(Zo(Math.PI/2-a+Math.PI/2,{})))}}rast(){return this.tohum=(this.tohum*1103515245+12345)%2147483648,this.tohum/2147483648}cisim(t,e,n,i,r,a,o,c,l={}){const u=this.R,h=u.RigidBodyDesc.dynamic().setTranslation(n,i,r).setRotation(a).setLinvel(o.x,o.y,o.z).setAngvel(c).setLinearDamping(l.sonum??.05).setAngularDamping(l.donSonum??.25).setCcdEnabled(!!l.ccd),d=this.w.createRigidBody(h),f={tip:t,i:e,body:d,t:0,yan:l.yan??0,r:l.r??.5,buyuk:!!l.buyuk,olcu:l.olcu||null,vur:0,vy:0};return this.parca.push(f),f}kaza(t){const e=this.R,n=t.kaza,i=()=>this.rast(),r=Math.sin(n.psi),a=Math.cos(n.psi),o={x:r,z:a},c={x:a,z:-r},l=dy(Zo(n.psi,{}),{x:0,y:0,z:Math.sin(n.fi/2),w:Math.cos(n.fi/2)},{}),u=this.birim[t.i]={govde:null,teker:[null,null],tahta:[],surucu:null,ip:null,capa:null,ipT:0};let h=1.2+Math.abs(n.om)*.5,d=0,f=n.donus||0,m=0,v=.9;n.tur==="devrildi"?d=n.yon*Math.max(Math.abs(n.om),2.6+n.hiz0*.12):n.tur==="teker"?(d=n.yon*3.2,f+=-n.yon*2.4,h=.6):n.tur==="cakildi"||n.tur==="enkaz"||n.tur==="atdustu"?(m=3.6+n.hiz0*.12,h=3.2+n.hiz0*.1,v=.75,d=(i()-.5)*3):(d=(i()-.5)*5,m=(i()-.3)*4,h=2.5,f+=(i()-.5)*4);const g={x:n.vx*v,y:h,z:n.vz*v},p={x:o.x*d+c.x*m,y:f,z:o.z*d+c.z*m},y=this.cisim("govde",t.i,n.x,Ma+(n.hop||0)+.05,n.z,l,g,p,{r:.95,buyuk:!0,ccd:!0,donSonum:.35});u.govde=y,this.w.createCollider(e.ColliderDesc.cuboid(jo[0],jo[1],jo[2]).setDensity(70).setFriction(.75).setRestitution(.12),y.body),this.w.createCollider(e.ColliderDesc.cuboid(.05,.05,1.15).setTranslation(0,-.12,1.55).setDensity(60).setFriction(.7),y.body),this.w.createCollider(e.ColliderDesc.cuboid(.42,.05,.05).setTranslation(0,-.1,2.66).setDensity(1100).setFriction(.8),y.body);const x=[n.kopuk===0||n.parcala,n.kopuk===1||n.parcala],_={x:0,y:0,z:Math.SQRT1_2,w:Math.SQRT1_2},A={};for(let S=0;S<2;S++){const R=S===0?dt.IZ:-.8;if(!x[S]){this.w.createCollider(e.ColliderDesc.cylinder(.04,.5).setTranslation(R,.5-Ma,0).setRotation(_).setDensity(180).setFriction(.8).setRestitution(.15),y.body);continue}const P=fy(l,{x:R*1.05,y:.5-Ma,z:0},A),L=S===0?1:-1,U=Math.hypot(n.vx,n.vz),H=.85+i()*.3,O=this.cisim("teker",t.i,n.x+P.x,Math.max(.52,Ma+P.y),n.z+P.z,l,{x:n.vx*H+c.x*L*(1.5+i()*2.5),y:1.5+i()*2.5,z:n.vz*H+c.z*L*(1.5+i()*2.5)},{x:c.x*U/.5,y:(i()-.5)*2,z:c.z*U/.5},{yan:S,r:.52,ccd:!0,sonum:.28,donSonum:.3});this.w.createCollider(e.ColliderDesc.cylinder(.045,.5).setRotation(_).setDensity(260).setFriction(.85).setRestitution(.25),O.body),u.teker[S]=O}const w=n.parcala?6:n.tur==="teker"?2:3;for(let S=0;S<w;S++){const R=[.28+i()*.3,.02,.05+i()*.05],P=i()*6.28,L=this.cisim("tahta",t.i,n.x+(i()-.5)*.8,.6+i()*.5,n.z+(i()-.5)*.8,Zo(P,{}),{x:n.vx*(.5+i()*.5)+(i()-.5)*6,y:2+i()*4,z:n.vz*(.5+i()*.5)+(i()-.5)*6},{x:(i()-.5)*20,y:(i()-.5)*20,z:(i()-.5)*20},{r:.3,olcu:R,donSonum:.6});this.w.createCollider(e.ColliderDesc.cuboid(R[0],R[1],R[2]).setDensity(500).setFriction(.8).setRestitution(.2),L.body),u.tahta.push(L)}const k=n.tur==="devrildi"||n.tur==="teker"?-n.yon*2.4:(i()-.5)*2,D=m>0?2.5:0,b=this.cisim("surucu",t.i,n.x+o.x*.05,1.5+(n.hop||0),n.z+o.z*.05,l,{x:n.vx*.92+c.x*k+o.x*D,y:3+(m>0?1.5:0),z:n.vz*.92+c.z*k+o.z*D},{x:c.x*(2+i()*3)+o.x*d*.5,y:(i()-.5)*3,z:c.z*(2+i()*3)+o.z*d*.5},{r:.45,sonum:.15,donSonum:.9,ccd:!0});this.w.createCollider(e.ColliderDesc.capsule(.52,.21).setDensity(140).setFriction(.95).setRestitution(.05),b.body),u.surucu=b,t.at==="bosta"&&n.hiz0>6&&i()<.6&&(u.capa=this.w.createRigidBody(e.RigidBodyDesc.kinematicPositionBased().setTranslation(t.x-Math.sin(t.th)*1.3,1,t.z-Math.cos(t.th)*1.3)),u.ip=this.w.createImpulseJoint(e.JointData.rope(3.4,{x:0,y:0,z:0},{x:0,y:.1,z:0}),u.capa,b.body,!0),u.ipT=2.2+i()*2.6),n.yeni=!1}adim(t,e){if(!this.parca.length){this.engel.length=0;return}for(const i of t){const r=this.birim[i.i];r&&r.ip&&(r.ipT-=e,r.capa.setNextKinematicTranslation({x:i.x-Math.sin(i.th)*1.3,y:1,z:i.z-Math.cos(i.th)*1.3}),(r.ipT<=0||i.v<2.5)&&(this.w.removeImpulseJoint(r.ip,!0),this.w.removeRigidBody(r.capa),r.ip=null,r.capa=null))}this.w.timestep=e,this.w.step();const n=this.engel;n.length=0;for(const i of this.parca){i.t+=e;const r=i.body.translation(),a=i.body.linvel();if(!(r.y>-5&&r.y<60)||Math.abs(r.x)>80||r.z<M.ZK-30||r.z>M.ZC+80){i.body.setTranslation({x:Math.max(-38,Math.min(38,r.x||0)),y:.5,z:Math.max(M.ZK+3,Math.min(M.ZC+30,r.z||0))},!0),i.body.setLinvel({x:0,y:0,z:0},!0);continue}i.vy<-2.2&&a.y>i.vy+2&&(i.vur=-i.vy),i.vy=a.y,!(i.tip==="tahta"&&i.t>2.5)&&(r.y>1.9||n.push({i:i.i,t:i.t,tip:i.tip,x:r.x,z:r.z,r:i.r,m:i.body.mass(),vx:a.x,vz:a.z,buyuk:i.buyuk,body:i.body,itki:(o,c,l)=>i.body.applyImpulse({x:o,y:c,z:l},!0)}))}for(const i of t){const r=this.birim[i.i];if(r&&r.govde&&i.kaza){const a=r.govde.body.translation();i.kaza.x=a.x,i.kaza.z=a.z}}}temizle(){for(const t of this.parca)this.w.removeRigidBody(t.body);for(const t in this.birim){const e=this.birim[t];e.capa&&this.w.removeRigidBody(e.capa)}this.parca.length=0,this.engel.length=0,this.birim={}}}const zs=[{id:"kapadokya",ad:["KAPADOKYA","CAPPADOCIA"],huy:["Dengeli","Balanced"],goster:[3,3,3,3],k:{hiz:1,esik:.52,harca:1,dolum:1,don:1,kuv:1},don:{g:[.455,.455,.48],k:[.105,.1,.108],b:1,y:[1.55,1.5,1.6]}},{id:"ispanya",ad:["İSPANYA","SPAIN"],huy:["Hızlı, nefesi kısa","Fast, short of breath"],goster:[5,1,3,3],k:{hiz:1.04,esik:.465,harca:1.15,dolum:.88,don:1,kuv:1.02},don:{g:[.168,.089,.052],k:[.04,.032,.029],b:0,y:[.75,.62,.58]}},{id:"magrip",ad:["MAĞRİP","MAURETANIA"],huy:["Dayanıklı","Enduring"],goster:[3,5,2,2],k:{hiz:.985,esik:.535,harca:.87,dolum:1.18,don:.985,kuv:.95},don:{g:[.62,.6,.55],k:[.17,.155,.145],b:1.7,y:[3.6,3.4,3.2]}},{id:"nisa",ad:["NİSA","NISAEA"],huy:["Uysal, iyi döner","Obedient, turns well"],goster:[2,3,5,2],k:{hiz:.975,esik:.583,harca:1,dolum:1,don:1.06,kuv:.95},don:{g:[.52,.365,.205],k:[.37,.255,.145],b:.35,y:[10.5,9,6.5]}},{id:"libya",ad:["LİBYA","LIBYA"],huy:["Güçlü, ağır","Strong, heavy"],goster:[2,4,1,5],k:{hiz:.98,esik:.524,harca:.9,dolum:1.1,don:.955,kuv:1.14},don:{g:[.075,.056,.047],k:[.03,.026,.026],b:.2,y:[.6,.55,.55]}},{id:"sicilya",ad:["SİCİLYA","SICILY"],huy:["Çevik, atak","Nimble, bold"],goster:[4,2,4,2],k:{hiz:1.03,esik:.48,harca:1.12,dolum:.95,don:1.03,kuv:.96},don:{g:[.305,.14,.07],k:[.17,.08,.042],b:0,y:[7,4.1,2.1]}}],Mi=(s=0,t=0,e=0)=>new z(s,t,e),my=Mi(1,0,0),gy=Mi(0,0,1),vy=new Oe,Ji=Mi(),Ki=Mi(),mn=Mi(),qc=Mi(),lh=new Oe,Cs=(s,t,e)=>{const n=Math.min(Math.max((e-s)/(t-s),0),1);return n*n*(3-2*n)},uh=[{ad:"kirmizi",renk:[.32,.064,.05],at:[[.455,.455,.48],[.105,.1,.108],1],yele:[1.55,1.5,1.6]},{ad:"mavi",renk:[.068,.132,.3],at:[[.215,.102,.055],[.042,.033,.03],0],yele:[.75,.62,.58]},{ad:"yesil",renk:[.085,.195,.096],at:[[.118,.074,.049],[.04,.033,.03],0],yele:[.7,.62,.6]},{ad:"beyaz",renk:[.7,.66,.555],at:[[.585,.57,.525],[.27,.255,.24],.5],yele:[6.4,6.1,5.8]}],_y=[1.35,.45,-.45,-1.35],$o=[-.14,0,0,-.14],hh=[0,.33,.61,.17];function xy(){return{kosum:be({ad:"kosum",tur:["DURUS","KISI"],olcek:2.4,firca:.3,leke:.3,tarama:.15,parlak:[.26,.19,.08,16]}),kasa:be({ad:"kasa",tur:["DURUS","KISI"],olcek:1.8,firca:.4,leke:.36,tarama:.2,parlak:[.2,.15,.06,14]}),deri:be({ad:"deri",tur:["DURUS","KISI"],olcek:2.6,firca:.3,leke:.3,tarama:.15}),kayis:be({ad:"kayis",cift:!0,renk:[.2,.135,.085],olcek:3,firca:.2,leke:.2,tarama:0,cizgi:.16})}}function yy(s){const[t,e,n]=s.at;return{govde:be({ad:"at_"+s.ad,tur:["AT","DURUS","KISI"],renk:t,renk2:e,benek:n,olcek:1.3,firca:.26,leke:.24,tarama:.14}),sac:be({ad:"yele_"+s.ad,tur:["RUZGAR","DURUS","KISI"],cift:!0,renk:s.yele,olcek:2,firca:.4,leke:.3,tarama:.1,esnek:.45,cizgi:.5}),takim:be({ad:"kasa_"+s.ad,tur:["DURUS","KISI"],cift:!0,renk:s.renk,olcek:1.6,firca:.36,leke:.36,tarama:.2}),tunik:be({ad:"tunik_"+s.ad,tur:["RUZGAR","DURUS","KISI"],renk:s.renk,olcek:2.2,firca:.36,leke:.3,tarama:.18,esnek:.6})}}function My(s,t,e,n){const i=_d(s.at.scene);let r=null;i.traverse(d=>{d.isSkinnedMesh&&(d.frustumCulled=!1,r=d.skeleton,d.name==="AtGovde"?(d.material=t.govde,d.visible=n,d.castShadow=n):d.name==="AtGovde_1"?(d.material=t.govde,d.visible=!n,d.castShadow=!n):d.name==="AtKosum"?(d.material=e.kosum,d.visible=n):d.name==="AtKosum_1"?(d.material=e.kosum,d.visible=!n):d.name==="AtSac"&&(d.material=t.sac))});const a=new D_(i),o={};for(const d of s.at.animations)o[d.name]=a.clipAction(d),d.name==="Dusme"||d.name==="Sicra"?(o[d.name].setLoop(Ih,1),o[d.name].clampWhenFinished=d.name==="Dusme"):o[d.name].play(),o[d.name].setEffectiveWeight(0);const c=d=>r.bones.find(f=>f.name===d),l=(d,f,m,v)=>Mi(f,m,v).applyMatrix4(r.boneInverses[r.bones.indexOf(d)]),u=c("Head"),h=c("Torso2");return{kok:i,mikser:a,h:o,bas:u,govde:h,gemL:l(u,.088,1.565,1.555),gemR:l(u,-.088,1.565,1.555),kolanL:l(h,.405,1.08,.36),kolanR:l(h,-.405,1.08,.36),ayak:["FFL","FFR","FFBL","FFBR"].map(c),havada:[!0,!0,!0,!0],sure:s.at.animations.find(d=>d.name==="Dortnala").duration}}function Sy(s,t,e){const n=_d(s.surucu.scene),i={},r=[];n.traverse(o=>{o.isSkinnedMesh&&(o.frustumCulled=!1,o.castShadow=!0,o.material=o.name==="SurucuTunik"?t.tunik:e.deri)}),n.updateMatrixWorld(!0),n.traverse(o=>{if(!o.isBone)return;const c=o.parent.isBone?i[o.parent.name]:null,l=new Oe;o.parent.getWorldQuaternion(l),i[o.name]={b:o,e:c,ust:l,rest:o.getWorldQuaternion(new Oe),p:o.getWorldPosition(Mi()),D:new Oe,W:new Oe,y0:o.position.clone(),ayar:!1,yon:null},r.push(i[o.name])});const a=(o,c)=>i[c].p.clone().sub(i[o].p).normalize();for(const o of["L","R"])i["UstKol"+o].yon=a("UstKol"+o,"OnKol"+o),i["OnKol"+o].yon=a("OnKol"+o,"El"+o),i["El"+o].yon=a("El"+o,"Parmak"+o),i["Parmak"+o].yon=i["El"+o].yon.clone(),i["Uyluk"+o].yon=a("Uyluk"+o,"Baldir"+o),i["Baldir"+o].yon=a("Baldir"+o,"Ayak"+o);return{kok:n,k:i,sira:r}}function Md(s){for(const t of s.sira)t.ayar||t.D.copy(t.e?t.e.D:vy),t.W.copy(t.D).multiply(t.rest),t.b.quaternion.copy(t.e?t.e.W:t.ust).invert().multiply(t.W),t.ayar=!1}const Xn=(s,t,e,n)=>{s.D.setFromUnitVectors(s.yon,Ji.set(t,e,n).normalize()),s.ayar=!0},ts=(s,t,e)=>{lh.setFromAxisAngle(gy,e),s.D.setFromAxisAngle(my,t).premultiply(lh),s.ayar=!0};function by(s,t){const e=s.k,n=t.egil,i=t.on;ts(e.Kalca,.06+.05*i,-n*.22),e.Kalca.b.position.copy(e.Kalca.y0),e.Kalca.b.position.y-=.07+.02*i-t.zip,ts(e.Bel,.14+.1*i,-n*.34),ts(e.Gogus,.24+.14*i,-n*.42),ts(e.Boyun,.14+.08*i,-n*.3),ts(e.Kafa,-.02,-n*.15);for(const[r,a]of[["L",1],["R",-1]]){Xn(e["Uyluk"+r],a*.1+n*.05,-.9,.42),Xn(e["Baldir"+r],a*.02,-.93,-.36),e["Ayak"+r].D.identity(),e["Ayak"+r].ayar=!0;const o=a*n*.5;let c=a*.2,l=-.66-o*.1,u=.72-o*.5,h=-a*.1,d=.06,f=.99-Math.max(0,o)*.3;if(r==="R"&&t.kamci>=0){const m=t.kamci,v=Cs(0,.26,m)*(1-Cs(.3,.48,m)),g=Cs(.3,.48,m)*(1-Cs(.55,1,m)),p=1-v-g;c=c*p-.3*v-.28*g,l=l*p+.35*v-.2*g,u=u*p-.35*v+.9*g,h=h*p-.15*v-.12*g,d=d*p+.9*v-.35*g,f=f*p-.3*v+.93*g}Xn(e["UstKol"+r],c,l,u),Xn(e["OnKol"+r],h,d,f),Xn(e["El"+r],h,d-.08,f),Xn(e["Parmak"+r],-a*.3,-.8,-.35)}Md(s)}const qi=10,Sd=new $s(1,1,1);Sd.setAttribute("aRenk",new Te(new Float32Array(96).map((s,t)=>[.4,.26,.15,1][t%4]),4));class Ey{constructor(t,e){const n=t*(qi+1)*2,i=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*4).fill(1),o=[];for(let u=0;u<n;u++)r[u*3+1]=1;for(let u=0;u<t;u++)for(let h=0;h<qi;h++){const d=(u*(qi+1)+h)*2;o.push(d,d+1,d+2,d+1,d+3,d+2)}const c=new Xe,l=new Te(i,3);l.setUsage(kr),c.setAttribute("position",l),c.setAttribute("normal",new Te(r,3)),c.setAttribute("aRenk",new Te(a,4)),c.setAttribute("uv",new Te(new Float32Array(n*2),2)),c.setIndex(o),this.P=i,this.g=c,this.ag=new ve(c,e),this.ag.frustumCulled=!1,this.k=0}koy(t,e,n,i,r){const a=this.P;let o=this.k++*(qi+1)*6;for(let c=0;c<=qi;c++){const l=c/qi,u=t.x+(e.x-t.x)*l,h=t.y+(e.y-t.y)*l-n*4*l*(1-l),d=t.z+(e.z-t.z)*l;mn.set(e.x-t.x,e.y-t.y-n*4*(1-2*l),e.z-t.z),qc.set(r.x-u,r.y-h,r.z-d),mn.cross(qc).normalize().multiplyScalar(i/2),a[o++]=u+mn.x,a[o++]=h+mn.y,a[o++]=d+mn.z,a[o++]=u-mn.x,a[o++]=h-mn.y,a[o++]=d-mn.z}}bitir(){this.P.fill(0,this.k*(qi+1)*6),this.k=0,this.g.attributes.position.needsUpdate=!0}}class Ty{constructor(t,e,n,i){const r=uh[e%4],a=e>=4?.8:1,o={...r,at:[r.at[0].map(l=>l*a),r.at[1].map(l=>l*a),r.at[2]]};this.t=o,this.i=e,this.mal=yy(o),this.kok=new Se,this.atlar=new Se,this.araba=new Se,this.yalpa=new Se,this.ic=new Se,this.kok.add(this.atlar,this.araba),this.araba.add(this.yalpa),this.yalpa.add(this.ic),this.at=_y.map((l,u)=>{const h=My(t,this.mal,n,i);return h.kok.position.set(l,0,-.446+$o[u]),h.h.Dortnala.time=hh[u]*h.sure,h.h.Yuru.time=hh[u]*1.2,h.h.Dur.time=u*.8,this.atlar.add(h.kok),h});const c=t.araba.scene.clone(!0);c.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.material=l.name==="KasaTakim"?this.mal.takim:n.kasa)}),this.tekerL=c.getObjectByName("TekerL"),this.tekerR=c.getObjectByName("TekerR"),this.ic.add(c),this.model=c,this.ev={model:[c.position.clone(),c.quaternion.clone()],teker:[this.tekerL,this.tekerR].map(l=>[l.position.clone(),l.quaternion.clone(),l.parent])},this.gG=new Se,this.sG=new Se,this.tG=[new Se,new Se],this.kok.add(this.gG,this.sG,this.tG[0],this.tG[1]),this.tahta=[0,1,2,3,4,5].map(()=>{const l=new ve(Sd,n.kasa);return l.visible=!1,l.castShadow=!0,this.kok.add(l),l}),this.surucu=Sy(t,this.mal,n),this.surucu.kok.position.set(0,.575,.03),this.ic.add(this.surucu.kok),this.kayis=new Ey(12,n.kayis),this.kok.add(this.kayis.ag),this.nal=[],this.psi0=0,this.kamciT=-1,this.uc=Mi(),this.kz=null,this.zip=0,this.egil=0,this.dusW=0,this.dusBas=!1,this.sicW=0}giydir(t,e,n=1){const i=uh[t].renk,r=zs[e].don,a=this.mal,o=(c,l,u=1)=>c.value.set(l[0]*u,l[1]*u,l[2]*u);o(a.takim.uniforms.uRenk,i),o(a.tunik.uniforms.uRenk,i),o(a.govde.uniforms.uRenk,r.g,n),o(a.govde.uniforms.uRenk2,r.k,n),a.govde.uniforms.uBenek.value=r.b,o(a.sac.uniforms.uRenk,r.y,n)}guncelle(t,e,n,i,r){const a=Math.min(1,t.v/dt.VMAX),o=t.durum==="kaza",c=t.at==="dustu";this.atlar.position.set(t.x,0,t.z),this.atlar.rotation.y=t.th;const l=Cs(2.2,5.5,t.v),u=Cs(.15,1.2,t.v)*(1-l),h=1-l-u,d=1.55+.95*a,f=Xs.clamp(-t.donus*t.v*.012,-.14,.14);if(c&&!this.dusBas&&(this.dusBas=!0,this.at.forEach((p,y)=>{p.h.Dusme.reset().play(),p.h.Dusme.time=0,p.h.Dusme.setEffectiveTimeScale(.75+.6*((y*7+this.i*3)%4)/4),p.kok.rotation.y=((y*5+this.i)%5-2)*.3,p.kok.scale.x=(y+this.i)%2?-1:1,p.dz=((y*3+this.i*2)%4-1.5)*.42})),this.dusW+=((c?1:0)-this.dusW)*(1-Math.exp(-e*(c?14:1.1))),!c&&this.dusBas&&this.dusW<.02){this.dusBas=!1;for(const p of this.at)p.h.Dusme.stop(),p.kok.rotation.y=0,p.kok.scale.x=1,p.dz=0}this.dusBas&&this.at.forEach((p,y)=>{p.kok.position.z=-.446+$o[y]+(p.dz||0)*this.dusW});const m=t.sicra>.02&&!o;if(m&&this.sicW===0)for(const p of this.at)p.h.Sicra.reset().play();this.sicW=m?Math.min(1,this.sicW+e*8):Math.max(0,this.sicW-e*6);const v=(1-this.dusW)*(1-this.sicW*.85);for(const p of this.at)p.h.Dortnala.setEffectiveWeight(l*v),p.h.Yuru.setEffectiveWeight(u*v),p.h.Dur.setEffectiveWeight(h*v),p.h.Dusme.setEffectiveWeight(this.dusW),p.h.Sicra.setEffectiveWeight(this.sicW*.85*(1-this.dusW)),p.h.Dortnala.setEffectiveTimeScale(d*p.sure),p.h.Yuru.setEffectiveTimeScale(.7+t.v*.4),p.mikser.update(e),p.kok.rotation.z=f;if(this.atlar.rotation.x=t.tokez>0?Math.sin(Math.min(1,t.tokez/.75)*Math.PI)*.09:0,t.olay.includes("kamci")&&(this.kamciT=0),this.kamciT>=0&&(this.kamciT+=e/.55,this.kamciT>=1&&(this.kamciT=-1)),o)this.kazaGuncelle(t,e,r,n);else{this.araba.position.set(t.ax,0,t.az),this.araba.rotation.y=t.psi;const p=t.fi>=0?-1:1;this.yalpa.position.set(p*dt.IZ,0,0),this.yalpa.rotation.z=t.fi,this.ic.position.set(-p*dt.IZ,0,0);const y=a*(.017+.035*Math.min(1,Math.abs(t.u)/3)),x=i+this.i*3.7;this.zip=Math.sin(x*23)*y+Math.sin(x*37.1+1.3)*y*.6+Math.sin(x*15.7+.4)*y*.8,this.ic.position.y=Math.abs(this.zip)*1.1+.012*a*(1+Math.sin(x*16.3))+t.hop,this.ic.rotation.x=this.zip*.75-t.hopV*.03,this.ic.rotation.z=Math.sin(x*19.3+2)*y*.5,this.tekerL.rotation.z=t.teker[0]<.55?Math.sin(this.tekerL.rotation.x)*(.55-t.teker[0])*.32:0,this.tekerR.rotation.z=t.teker[1]<.55?Math.sin(this.tekerR.rotation.x)*(.55-t.teker[1])*.32:0;const _=e>0?Tn(t.psi-this.psi0)/e:0,A=t.v*Math.cos(Tn(t.th-t.psi));this.psi0=t.psi,this.tekerL.rotation.x+=(A-_*dt.IZ)*e/.5,this.tekerR.rotation.x+=(A+_*dt.IZ)*e/.5,this.egil+=(Xs.clamp(t.dir*.6+t.yan*.06,-1,1)-this.egil)*(1-Math.exp(-e*6)),by(this.surucu,{egil:this.egil,on:.3+.7*a,kamci:this.kamciT,zip:this.zip*.5})}if(this.kok.updateMatrixWorld(!0),this.nal.length=0,t.v>1.5)for(const p of this.at)for(let y=0;y<4;y++){const x=p.ayak[y].matrixWorld.elements,_=x[13],A=_>.17;!A&&p.havada[y]&&this.nal.push(x[12],x[14]),p.havada[y]=A}const g=this.kayis;if(o||(g.ag.visible=!0),!o){const p=this.surucu.k,y=p.ElL.b.getWorldPosition(Ji).clone(),x=p.ElR.b.getWorldPosition(Ji).clone();this.at.forEach((w,k)=>{const D=k<2?y:x,b=.1+.1*(1-a);g.koy(Ji.copy(w.gemL).applyMatrix4(w.bas.matrixWorld),D,b,.017,n),g.koy(Ki.copy(w.gemR).applyMatrix4(w.bas.matrixWorld),D,b,.017,n),(k===0||k===3)&&g.koy(Ji.copy(k===0?w.kolanR:w.kolanL).applyMatrix4(w.govde.matrixWorld),Ki.set(k===0?.42:-.42,.66,.5).applyMatrix4(this.ic.matrixWorld),.05,.03,n)}),p.ParmakR.b.getWorldPosition(Ki),mn.copy(Ki).sub(x).normalize();const _=qc.copy(Ki).addScaledVector(mn,.55).clone(),A=Ji.copy(_).addScaledVector(mn,.5);A.y-=.35,mn.set(-Math.sin(t.psi),0,-Math.cos(t.psi)),A.addScaledVector(mn,.5*a),this.uc.lengthSq()===0&&this.uc.copy(A),this.uc.lerp(A,1-Math.exp(-e*14)),g.koy(Ki,_,0,.022,n),g.koy(_,this.uc,.06,.012,n),g.bitir()}}sifirla(){const t=this.surucu;this.kz&&(this.ic.add(this.model),this.model.position.copy(this.ev.model[0]),this.model.quaternion.copy(this.ev.model[1]),this.model.scale.set(1,1,1),[this.tekerL,this.tekerR].forEach((e,n)=>{this.ev.teker[n][2].add(e),e.position.copy(this.ev.teker[n][0]),e.quaternion.copy(this.ev.teker[n][1]),e.scale.set(1,1,1)}),this.ic.add(t.kok),t.kok.position.set(0,.575,.03),t.kok.quaternion.identity(),t.kok.scale.set(1,1,1),this.tahta.forEach(e=>{e.visible=!1}),this.kz=null),this.uc.set(0,0,0),this.kamciT=-1,this.psi0=0,this.egil=0,this.ic.rotation.set(0,0,0),this.dusW=0,this.dusBas=!1,this.atlar.rotation.x=0,this.at.forEach((e,n)=>{e.h.Dusme.stop(),e.h.Dusme.setEffectiveWeight(0),e.kok.rotation.y=0,e.kok.scale.x=1,e.dz=0,e.kok.position.z=-.446+$o[n]})}tekerYer(t,e){const n=Math.cos(t.psi)*dt.IZ,i=Math.sin(t.psi)*dt.IZ;return e[0]=t.ax+n,e[1]=t.az-i,e[2]=t.ax-n,e[3]=t.az+i,e}kazaGuncelle(t,e,n,i){const r=this.surucu,a=n&&n.birim[t.i];if(!a||!a.govde)return;const o=(m,v)=>{const g=v.translation(),p=v.rotation();m.position.set(g.x,g.y,g.z),m.quaternion.set(p.x,p.y,p.z,p.w)};this.kz||(this.kok.updateMatrixWorld(!0),this.kz={t:0},o(this.gG,a.govde.body),this.gG.updateMatrixWorld(!0),this.gG.attach(this.model),[this.tekerL,this.tekerR].forEach((m,v)=>{a.teker[v]&&(o(this.tG[v],a.teker[v].body),this.tG[v].updateMatrixWorld(!0),this.tG[v].attach(m))}),o(this.sG,a.surucu.body),this.sG.updateMatrixWorld(!0),this.sG.attach(r.kok),r.kok.position.set(0,-.92,0),r.kok.quaternion.identity(),a.tahta.forEach((m,v)=>{const g=this.tahta[v];g&&(g.visible=!0,g.scale.set(m.olcu[0]*2,m.olcu[1]*2,m.olcu[2]*2))})),this.kz.t+=e,o(this.gG,a.govde.body);for(let m=0;m<2;m++)a.teker[m]&&o(this.tG[m],a.teker[m].body);a.tahta.forEach((m,v)=>{this.tahta[v]&&o(this.tahta[v],m.body)}),o(this.sG,a.surucu.body);const c=a.surucu.body.linvel(),l=Math.hypot(c.x,c.y,c.z),u=r.k,h=Math.min(1,l/5),d=this.kz.t*9+this.i;ts(u.Kalca,-.15*h,0),ts(u.Gogus,-.3*h+.1,.1*Math.sin(d));for(const[m,v]of[["L",1],["R",-1]])Xn(u["UstKol"+m],v*(.9-.3*h),.25+.5*h*Math.sin(d+v),.2*h),Xn(u["OnKol"+m],v*.6,.5+.4*h*Math.sin(d*1.3+v*2),.3),Xn(u["Uyluk"+m],v*.22,-.95,.25*h*Math.sin(d*.8+v)),Xn(u["Baldir"+m],v*.1,-.85,-.45*h-.1);Md(r);const f=this.kayis;if(f.ag.visible=!!a.ip,a.ip){const m=a.surucu.body.translation();f.koy(Ji.set(t.x-Math.sin(t.th)*1.3,1.05,t.z-Math.cos(t.th)*1.3),Ki.set(m.x,m.y+.1,m.z),.05,.035,i),f.bitir()}}}const fn=(s,t,e)=>Math.min(Math.max(s,t),e),dh=(s,t,e)=>s+(t-s)*e,Sa=(s,t,e)=>{const n=fn((e-s)/(t-s),0,1);return n*n*(3-2*n)},so=()=>({x:0,z:0,set(s,t,e){return this.x=s,this.z=e,this}}),fr=so(),pr=so(),mr=so(),gr=so(),Ay={gaz:0,fren:0,don:0,kamci:!1},Ve=Math.PI*M.RY/2,Jo=M.SN+Ve,ba=M.SS+Ve;function wy(s,t,e,n=.02){const i=s.k,r=Math.max(0,s.nefes-n+.13*i.dolum*e)/(dt.NEFES*i.harca*Math.max(20,t*.74));let a=13.3;for(let o=0;o<7;o++)a=dt.VMAX*i.hiz*Math.cbrt(i.esik+r*a);return a}class Ry{constructor(t={},e=1){this.o={duz:10,giris:14,apeks:4.5,cikis:12,cesaret:1,tempo:1,stil:0,hata:.4,tepki:.2,bas:12,sald:.3,...t},this.saldT=0,this.saldKim=-1,this.sikT=0,this.bitT=0,this.yanSt=0,this.gx=null,this.saldBekle=6+e*.37%1*10,this.kay=0,this.bas0=0,this.girdi=!1,this.ar=[],this.yon=0,this.kacis=!1,this.vo={...this.o},this.ces=this.o.cesaret,this.virajNo=-1,this.th=e*16807%2147483647,this.faz=e*2.39,this.kamciT=1.5+e*.618%1*2.5,this.g={gaz:0,fren:0,don:0,kamci:!1}}vir(t){const e=this.vo;return t<-(Ve+85)||t>Ve+95?0:t<-(Ve+10)?(e.giris-e.duz)*Sa(-(Ve+85),-(Ve+10),t):t<0?dh(e.giris,e.apeks,Sa(-(Ve+10),0,t))-e.duz:t<Ve+22?dh(e.apeks,e.cikis,Sa(0,Ve+22,t))-e.duz:(e.cikis-e.duz)*(1-Sa(Ve+22,Ve+95,t))}serit(t){return this.o.duz+this.vir(Pn(t,Jo))+this.vir(Pn(t,ba))}u(t){const e=Math.abs(Pn(t,ba))<Ve+6;return fn(this.serit(t)+this.kay+this.bas0,2.1,e?30:34)}ileri(t,e){const n=(t%M.TUR+M.TUR)%M.TUR;return n>M.SN&&n<M.SW||n>M.SS&&n<M.SE?t+e*M.RY/(M.SP+this.u(t)):t+e}yol(t,e){return od(t,this.u(t),e)}egrilik(t){const e=this.ileri(t,2.5),n=this.ileri(e,2.5);this.yol(t,fr),this.yol(e,pr),this.yol(n,mr);const i=pr.x-fr.x,r=pr.z-fr.z,a=mr.x-pr.x,o=mr.z-pr.z,c=mr.x-fr.x,l=mr.z-fr.z;return 2*Math.abs(i*o-r*a)/Math.max(1e-6,Math.hypot(i,r)*Math.hypot(a,o)*Math.hypot(c,l))}karar(t,e,n,i,r){const a=this.o,o=this.g,c=Math.sin(t.th),l=Math.cos(t.th),u=i.t;if(t.durum==="kaza"||t.durum==="bekle")return Ay;const h=!this.girdi,d=Math.floor((t.P+M.TUR-(Jo-Ve-90))/(M.TUR/2));if(d!==this.virajNo){this.virajNo=d;const Q=()=>(this.th=this.th*16807%2147483647,this.th/2147483647),et=t.tur>=i.turlar-1,ft=Q()<a.hata*.13*(1+.3*t.tur)*(et?1.6:1);this.ces=a.cesaret*(1+(Q()-.5)*.1+(ft?.13+.04*t.tur:0)),this.vo.apeks=Math.max(ft?1.9:2.3,a.apeks+(Q()-.5)*.8-(ft?1.3:0))}h&&t.z>M.SPK-6&&t.x<0&&(this.girdi=!0,this.kay=0,this.bas0=-t.x-M.SP-this.serit(t.s)),this.bas0-=fn(this.bas0,-1.7*r,1.7*r);let f=99,m=99,v=!1;const g=this.ar;g.length=0;const p=h?-t.x-M.SP:Fn(t.x,t.z),y=Math.abs(Pn(t.s,ba))<Ve+6?30:34,x=h?a.bas:this.serit(t.s)+this.bas0,_=(t.s%M.TUR+M.TUR)%M.TUR,A=_>M.SN&&_<M.SW||_>M.SS&&_<M.SE?(M.SP+p)/M.RY:1,w=(Q,et,ft,gt,St,jt)=>{let bt,Ot;const N=St?0:ft*Math.cos(gt-t.th);if(h){const Wt=Q-t.x,Xt=et-t.z;bt=Wt*c+Xt*l,Ot=Wt*l-Xt*c}else bt=Pn(Ir(Q,et),t.s)*A,Ot=p-Fn(Q,et);if(bt<-7.5||bt>(St?46:9+Math.max(0,t.v-N)*2)||!St&&bt>1&&t.v<N-.3)return;g.push(Ot-jt,Ot+jt,bt<11+Math.max(0,t.v-N)*1.2?Ot:1e9),St?v=!0:bt>0&&(m=Math.min(m,N));const Re=Math.max(0,t.v-N);bt>0&&bt<(St?7+t.v*.6:6.4+Re*Re*.11)&&Math.abs(Ot)<jt-.9&&(f=Math.min(f,St?4.5:Math.max(0,N-.4+Math.max(0,bt-6.4)*.5)))};this.saldBekle-=r;let k=null;if(this.saldT>0){this.saldT-=r;const Q=e[this.saldKim],et=Pn(Q.s,t.s)*A,ft=p-Fn(Q.x,Q.z);Q.durum!=="yaris"||et<-4||et>4.5||Math.abs(ft)>7||Math.abs(t.u)>.8||Math.abs(t.fi)>.03?this.saldT=0:k=ft-Math.sign(ft)*2.95,this.saldT<=0&&(this.saldBekle=9+this.faz%7,this.saldKim=-1)}else if(!h&&this.saldBekle<=0&&t.durum==="yaris"&&t.v>9&&Math.abs(Pn(t.s,Jo))>Ve+25&&Math.abs(Pn(t.s,ba))>Ve+25)for(const Q of e){if(Q===t||Q.durum!=="yaris"||Q.takim===t.takim)continue;const et=Pn(Q.s,t.s)*A,ft=p-Fn(Q.x,Q.z);if(et>-2.5&&et<3.5&&Math.abs(ft)>3.2&&Math.abs(ft)<6&&Math.sin(u*1.7+this.faz+Q.i)<a.sald*2-1){this.saldT=1.4+this.faz%1,this.saldKim=Q.i;break}}for(const Q of e){if(Q===t||Q.durum==="bekle"||Q.i===this.saldKim&&this.saldT>0)continue;const et=Q.durum==="kaza";w(Q.x,Q.z,Q.v,Q.th,et&&Q.v<1.5,3.9)}if(n)for(const Q of n)Q.tip!=="tahta"&&w(Q.x,Q.z,0,0,!0,Q.buyuk?3.4:2.5);let D=k!==null?p-k-x:Math.sin(u*.6+this.faz)*a.hata;if(g.length){const Q=h?0:fn(p-(x+D),-6,6),et=h?-37.5-t.x:p-(y-.3),ft=h?37.5-t.x:p-2.4,gt=bt=>{if(bt<et||bt>ft)return!1;for(let Ot=0;Ot<g.length;Ot+=3){if(bt>g[Ot]+.01&&bt<g[Ot+1]-.01)return!1;const N=g[Ot+2];if(N!==1e9&&(N>0?bt>N:bt<N))return!1}return!0};let St=null,jt=1e9;if(this.kacis=!gt(Q),!this.kacis)St=Q;else for(let bt=0;bt<g.length;bt++){if(bt%3===2)continue;const Ot=g[bt];if(!gt(Ot))continue;const N=Math.abs(Ot-Q)+(this.yon&&Math.sign(Ot)!==this.yon?1.5:0);N<jt&&(jt=N,St=Ot)}St===null&&(St=0,f=Math.min(f,v?3.5:Math.max(6.5,m-.6))),this.yon=Math.abs(St)<.2?0:Math.sign(St),h?this.yanSt+=fn(St-this.yanSt,-6*r,6*r):D=p-St-x}else this.yon=0,this.kacis=!1,h&&(this.yanSt-=fn(this.yanSt,-3*r,3*r));h&&(D=0);const b=f<90||this.kacis?6:2.4,S=(fn(D,-24,24)-this.kay)*(1-Math.exp(-r*2.6));this.kay+=fn(S,-b*r,b*r);const R=Math.min(11,4.5+.42*t.v);if(h){const Q=-(M.SP+a.bas),et=M.SPK-24;this.gx===null&&(this.gx=t.x);let ft=Q-this.gx,gt=et-M.ZK;const St=Math.hypot(ft,gt);ft/=St,gt/=St;const jt=(t.x-this.gx)*ft+(t.z-M.ZK)*gt+R;jt<St?gr.set(this.gx+ft*jt+gt*this.yanSt,0,M.ZK+gt*jt-ft*this.yanSt):gr.set(Q+this.yanSt,0,Math.max(et,t.z)+R)}else this.yol(this.ileri(t.s,R),gr);const P=gr.x-t.x,L=gr.z-t.z,U=P*c+L*l,H=P*l-L*c,O=2*H/Math.max(1,U*U+H*H);o.don=fn(t.v*O/Math.max(yd(t.v,t.k.don),.05),-1,1);let q=99;if(!h)for(const Q of[2,6,11,17,25,35,47]){const et=this.egrilik(this.ileri(t.s,Q));if(et>1e-4){const ft=Math.sqrt(this.ces*6.1*t.k.don/et);q=Math.min(q,Math.sqrt(ft*ft+2*5.2*Math.max(0,Q-3)))}}if(t.durum==="bitti"){this.bitT+=r;const Q=Math.min(q,f,Math.max(5,13.5-.9*this.bitT));return o.gaz=t.v<Q-.3?.6:0,o.fren=t.v>Q+.5?fn((t.v-Q)/4,.1,.9):0,o.kamci=!1,o}const X=i.turlar-t.tur,it=(X-1)*M.TUR+(M.TUR-t.s),at=h&&t.z<M.SPK-30||it<30+t.nefes*600,pt=1-it/(i.turlar*M.TUR);this.sikT=fn(this.sikT+(this.kacis||f<90?r:-1.5*r),0,5);const At=this.sikT>.8&&t.nefes>.2+.25*(1-pt)?1.07:1,te=i.onde===t.i&&it>M.TUR*1.2?1-.035*fn((i.ondeFark-9)/26,0,1):1,Z=at?99:wy(t,it,X)*a.tempo*(1+a.stil*(1-2*pt))*At*te,nt=Math.min(q,f,Z);return this.vIzin=q,this.vEng=f,o.gaz=0,o.fren=0,t.v>nt+.6?o.fren=fn((t.v-nt)/2.5,.15,1):t.v<nt-.2?o.gaz=1:o.gaz=.35,(Math.abs(t.u)>.9||Math.abs(t.fi)>.04)&&(o.gaz=0,o.fren=Math.max(o.fren,.35),o.don*=.55),this.kamciT-=r,o.kamci=!1,this.kamciT<=0&&Math.abs(o.don)<.3&&o.gaz===1&&t.v>8&&!t.yorgun&&t.nefes>(at?.1:.6)&&(o.kamci=!0,this.kamciT=at?1.4:4+this.faz%1*4),o}}const qa=[{duz:7,giris:10,apeks:3.5,cikis:8,cesaret:1,hata:.2},{duz:6.5,giris:10,apeks:3.3,cikis:8,cesaret:.98,tempo:.99,stil:.02,hata:.6,tepki:.2,sald:.7},{duz:8,giris:13,apeks:3.4,cikis:10,cesaret:1.05,tempo:1.01,hata:.6,tepki:.24,sald:.45},{duz:7.5,giris:11,apeks:3.9,cikis:10,cesaret:1,stil:.06,hata:.7,tepki:.15},{duz:8.5,giris:13,apeks:4.2,cikis:11,cesaret:.97,tempo:1,hata:.5,tepki:.32},{duz:7,giris:11,apeks:3.5,cikis:9,cesaret:.99,tempo:1.005,stil:-.04,hata:.6,tepki:.28,sald:.55},{duz:13,giris:18,apeks:6.5,cikis:16,cesaret:.97,tempo:1,hata:.6,tepki:.4},{duz:17,giris:22,apeks:10,cikis:20,cesaret:.95,tempo:1,hata:.7,tepki:.32}],an=qa.length,ky=.99,fh={gaz:0,fren:1,don:0,kamci:!1},ph=[2,3,4,5,6,7,8,9],Cy=[33.6,29.4,25.2,21,16.8,12.6,8.4,4.4];class mh{constructor(t={}){this.oto=!!t.oto,this.t=0,this.geri=t.geri??5.6,this.durum="geri",this.t0=0,this.bitis=[],this.sonT=0,this.turlar=t.tur??M.TURLAR,this.E=t.enkaz||null,this.lider=0,this.onde=-1,this.ondeFark=0;let e=(t.tohum??1)*7919+13;const n=()=>(e=(e*1103515245+12345)%2147483648,e/2147483648),i=ph.slice();for(let l=i.length-1;l>0;l--){const u=Math.floor(n()*(l+1));[i[l],i[u]]=[i[u],i[l]]}this.kapi=i;const r=zs.map(()=>0),a=t.dortlu??0,o=[a];r[a]++;for(let l=1;l<8;l++){let u;do u=Math.floor(n()*zs.length);while(r[u]>1);r[u]++,o.push(u)}this.B=qa.map((l,u)=>ry(u,M.KAPI[i[u]],M.ZK-2.2,{k:zs[o[u]].k,dortlu:o[u],takim:(u+(t.takim??0))%4}));const c=[1,2,3,4,5,6,7];for(let l=6;l>0;l--){const u=Math.floor(n()*(l+1));[c[l],c[u]]=[c[u],c[l]]}c.length=3,this.S=this.B.map((l,u)=>{const h=qa[u],d=u===0?0:n()+n()-1-(c.includes(u)?1.7:0),f=u===0?0:n()+n()-1;return new Ry({...h,tempo:(h.tempo??1)*(u===0?1:ky)*(1+.013*d),duz:h.duz+f*1.4,giris:h.giris+f*1.6,apeks:Math.max(2.8,h.apeks+f*.7),cikis:h.cikis+f*1.4,bas:Cy[ph.indexOf(i[u])]},(t.tohum??1)*7+u*3+1)}),this.E&&this.E.temizle()}get sure(){return this.durum==="geri"?0:this.t-this.t0}adim(t,e){this.t+=t,this.durum==="geri"&&(this.geri-=t,this.geri<=0&&(this.durum="kos",this.t0=this.t,this.B.forEach(u=>{u.durum="yaris",u.olay.push("basla")})));const n=this.durum!=="geri",i=this.E,r=i?i.engel:null;for(const u of this.B){let h=fh;n&&(h=u.i===0&&!this.oto&&u.durum==="yaris"?e:u.i!==0&&this.sure<this.S[u.i].o.tepki?fh:this.S[u.i].karar(u,this.B,r,this,t));const d=u.s;if(ay(u,h,t),n&&u.durum!=="kaza"){if(u.x>0&&d>M.TUR-30&&u.s<30){if(u.tur++,u.olay.push("tur"),u.durum==="yaris"){if(u.tur>1){const f=this.sure-u.turT;(!u.enTur||f<u.enTur)&&(u.enTur=f)}u.turT=this.sure}u.durum==="yaris"&&u.tur>=this.turlar&&(u.durum="bitti",u.yer=this.bitis.push(u.i),u.sure=this.sure,u.olay.push("bitis"))}else u.x>0&&d<30&&u.s>M.TUR-30&&u.tur--;u.durum==="yaris"&&(u.sure=this.sure),u.P=u.tur*M.TUR+u.s}}if(hy(this.B,r,t),i){for(const u of this.B)u.kaza&&u.kaza.yeni&&i.kaza(u);i.adim(this.B,t)}let a=0,o=-1e9,c=-1e9,l=-1;for(const u of this.B)u.tur>a&&(a=u.tur),u.durum==="yaris"&&(u.P>o?(c=o,o=u.P,l=u.i):u.P>c&&(c=u.P));this.lider=a,this.onde=l,this.ondeFark=c>-1e8?o-c:0,n&&this.B[0].durum!=="yaris"&&(this.sonT+=t,this.durum="son")}sira(){const t=e=>e.yer?1e7-e.yer:e.durum==="kaza"?-1e7+e.P:e.P;return this.B.slice().sort((e,n)=>t(n)-t(e)).map(e=>e.i)}}const Qo=[{geri:3.25,yan:1.05,yuk:2.55,ileri:7.5,bakYan:-.7,bakYuk:1.25,fov:52,sars:1,sert:7.5},{geri:1.15,yan:.75,yuk:2.35,ileri:9,bakYan:-.2,bakYuk:1.5,fov:58,sars:1.2,sert:26},{geri:13,yan:.5,yuk:8.5,ileri:13,bakYan:0,bakYuk:.4,fov:54,sars:.45,sert:6}],Pi={x:0,z:0,set(s,t,e){this.x=s,this.z=e}},ze=new z,ji=new z,Is=Math.PI*M.RY/2,Iy=M.SN+Is,Py=M.SS+Is,Ly=Math.PI*2,tc=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},ec=(s,t,e)=>Math.min(e,Math.max(t,s)),Tr=s=>{const t=Math.sin(s*127.1)*43758.5453;return(t-Math.floor(t))*2-1},Li=(s,t)=>{const e=Math.floor(s),n=s-e,i=n*n*(3-2*n);return Tr(e+t*57)*(1-i)+Tr(e+1+t*57)*i};class Dy{constructor(t){this.kam=t,this.mod=0,this.p=new z,this.b=new z,this.kp=new z,this.t=0,this.sars=0,this.fov=54,this.M=Qo,this.bulanik=0,this.sifirla()}sifirla(){this.th=null,this.p.set(0,0,0),this.viraj=0,this.kalk=0,this.cekim="",this.cekT=0,this.kazaA=0,this.bitT=0,this.faz=0,this.yay=0,this.yayV=0,this.tumT=.5,this.yat=0,this.gerU=0,this.v0=0,this.ivme=0,this.rs=1}degis(){this.mod=(this.mod+1)%Qo.length,this.cekim=""}kes(t){return this.cekim===t?!1:(this.cekim=t,this.cekT=0,!0)}guncelle(t,e,n,i=null){this.t+=e,this.cekT+=e;const r=Qo[this.mod],a=Math.min(1,t.v/dt.VMAX),o=this.kam,c=n.durum==="geri"?n.geri:0,l=this.t;let u=r.fov+7*a*a+(t.kamci>0?3:0),h=r.sars,d=!1,f=0;if(this.ivme+=((e>0?(t.v-this.v0)/e:0)-this.ivme)*(1-Math.exp(-e*5)),this.v0=t.v,this.bitT=t.durum==="bitti"?this.bitT+e:0,c>3.55){d=this.kes("kapi");const w=ec((5.6-c)/2.05,0,1),k=t.x<0?1:-1;this.p.set(t.x+k*(11-3*w),1.9+.4*w,M.ZK+27-6*w),this.b.set(t.x,2.3,M.ZK-1),this.th=null,u=52,h=.12}else if(c>2.1){d=this.kes("parmak");const w=(3.55-c)/1.45;this.p.set(t.x+1.7-.5*w,1.2,M.ZK+5.4-.8*w),this.b.set(t.x-.15,1.6,M.ZK-2.6),this.th=null,u=34,h=.1}else if(t.durum==="kaza"){if(this.kes("kaza")){d=!0;const w=t.kaza,k=Math.sin(w.psi),D=Math.cos(w.psi),b=Fn(t.ax,t.az,Pi),S=Pr(t.ax,t.az,Pi),R=b>7.5?1:-1,P=Math.min(10,(R>0?b:S)-1.7),L=2.5+w.hiz0*.5;this.kp.set(t.ax+k*L+D*R*P,1.15,t.az+D*L-k*R*P),this.p.copy(this.kp),this.b.set(t.ax,.9,t.az)}if(this.cekT<2.6)this.b.lerp(ji.set(t.ax,.85,t.az),1-Math.exp(-e*9)),u=40-5*this.cekT/2.6,h=.18;else{this.kazaA===0&&(this.kazaA=Math.atan2(this.p.x-t.ax,this.p.z-t.az)+.9,d=!0),this.kazaA+=e*.2;const w=8.2;ze.set(t.ax+Math.sin(this.kazaA)*w,2.9,t.az+Math.cos(this.kazaA)*w),ji.set(t.ax,.8,t.az),d?(this.p.copy(ze),this.b.copy(ji)):(this.p.lerp(ze,1-Math.exp(-e*1.6)),this.b.lerp(ji,1-Math.exp(-e*4))),u=50,h=.1}}else if(t.durum==="bitti"&&this.bitT<4.6){d=this.kes("bitis");const w=Math.sin(t.th),k=Math.cos(t.th),D=this.bitT/4.6,b=12.5-3.5*D,S=2.6;ze.set(t.x+w*b+k*S,1.25+.3*D,t.z+k*b-w*S);let R=0;if(i)for(const P of i)P!==t&&(R=Math.max(R,4.6-Math.hypot(P.x-ze.x,P.z-ze.z),P.durum==="kaza"?0:3.6-Math.hypot(P.ax-ze.x,P.az-ze.z)));this.kalk+=(Math.max(0,R)*.8-this.kalk)*(1-Math.exp(-e*5)),ze.y+=this.kalk,this.p.copy(ze),this.b.set(t.x+w*1.2,1.55,t.z+k*1.2),u=38,h=.55,f=.5*a*a,this.th=null}else{d=this.kes("surus");const w=t.th+Tn(t.psi-t.th)*.5,k=this.th===null;k&&(this.th=w,this.gerU=0),this.th+=Tn(w-this.th)*(1-Math.exp(-e*2.7));const D=t.tur===0&&t.z<M.SPK&&t.P<M.SW,b=Pn(t.s,Iy),S=Pn(t.s,Py),R=!D&&(b>-(Is+34)&&b<Is+8||S>-(Is+34)&&S<Is+8)?1:0;this.viraj+=(R-this.viraj)*(1-Math.exp(-e*1.5)),this.gerU+=(ec(this.ivme*.11,-.7,1.1)-this.gerU)*(1-Math.exp(-e*2.2));const P=t.z<M.ZK+1.5,L=Math.sin(this.th),U=Math.cos(this.th),H=tc(M.ZK+1.5,M.ZK+14,t.z),O=r.geri+(this.mod===0?.65*(1-tc(3,11,t.v)):0),q=Math.min(O,3.9)+(O-Math.min(O,3.9))*H+this.gerU*(.4+.6*H),X=Math.min(r.yuk,2.5)+(r.yuk-Math.min(r.yuk,2.5))*H+this.viraj*.35+Li(l*.17,8)*.07,it=r.yan*(1-2.1*this.viraj)+Li(l*.21,7)*.16*H,at=r.bakYan*(1-2.4*this.viraj);ze.set(t.ax-L*q+U*it,X+t.hop*.5,t.az-U*q-L*it),ji.set(t.ax+L*r.ileri+U*at,r.bakYuk,t.az+U*r.ileri-L*at);let pt=0;if(i&&!P)for(const At of i)At!==t&&(pt=Math.max(pt,4.2-Math.hypot(At.x-ze.x,At.z-ze.z),At.durum==="kaza"?0:3.4-Math.hypot(At.ax-ze.x,At.az-ze.z)));this.kalk+=(Math.max(0,pt)*.75-this.kalk)*(1-Math.exp(-e*5)),ze.y+=this.kalk,k||d?(this.p.copy(ze),this.b.copy(ji)):(this.p.lerp(ze,1-Math.exp(-e*r.sert)),this.b.lerp(ji,1-Math.exp(-e*(r.sert+1.5)))),f=a*a*(this.mod===2?.5:1)}let m=Fn(this.p.x,this.p.z,Pi)-1.4;m<0&&(this.p.x-=Pi.x*m,this.p.z-=Pi.z*m),m=Pr(this.p.x,this.p.z,Pi)-1,m<0&&(this.p.x-=Pi.x*m,this.p.z-=Pi.z*m),this.sars=Math.max(0,this.sars-e*2.2);const v=tc(1.5,9,t.v)*(t.durum==="kaza"?0:1),g=this.sars;this.faz+=e*(1.55+.95*a)*(t.v>1?1:0);const p=this.faz*Ly;this.tumT-=e*(.4+1.6*a),this.tumT<=0&&(this.tumT=.3+(Tr(l*3.1)*.5+.5)*1.2,this.yayV+=(.13+.26*Math.abs(Tr(l*7.7)))*v*(Tr(l*5.3)>-.3?-1:1)),this.yayV+=(-this.yay*900-this.yayV*22)*Math.min(e,.03),this.yay+=this.yayV*Math.min(e,.03),this.rs+=((d?0:1)-this.rs)*(d?1:1-Math.exp(-e*6));const y=h*this.rs;let x=((.008*Math.sin(p)+.0045*Math.sin(2*p+.9))*v+Li(l*9.3,1)*.0045*a+this.yay)*y+Li(l*23,4)*.03*g,_=(.003*Math.sin(p*.5+.6)*v+Li(l*7.1,2)*.003*a)*y+Li(l*19,5)*.022*g,A=(.004*Math.sin(p*.5+2.1)*v+Li(l*8.2,3)*.004*a)*y+Li(l*17,6)*.03*g;this.yat+=(ec(t.donus*.06*a,-.055,.055)*(this.cekim==="surus"?1:0)-this.yat)*(1-Math.exp(-e*3)),o.position.set(this.p.x,this.p.y+.03*Math.sin(p)*v*y,this.p.z),o.lookAt(this.b),o.rotateX(x),o.rotateY(_),o.rotateZ(A+this.yat),this.son=x,d?this.fov=u:this.fov+=(u-this.fov)*(1-Math.exp(-e*3)),o.fov=this.fov,o.updateProjectionMatrix(),this.bulanik+=(f-this.bulanik)*(d?1:1-Math.exp(-e*4))}}const Ea=1e3,Uy=`
#include <packing>
attribute vec4 iYer; attribute vec4 iEk;
uniform sampler2D uGU; uniform mat4 uGUM;
varying vec2 vUv; varying float vA; varying float vDerin; varying float vIsik; varying float vTon;
void main() {
  float c = cos(iEk.x), s = sin(iEk.x); vec2 q = vec2(position.x * c - position.y * s, position.x * s + position.y * c) * iYer.w;
  vec4 mv = viewMatrix * vec4(iYer.xyz, 1.0); mv.xy += q;
  vUv = (position.xy * 0.5 + 0.5) * 0.5 + vec2(mod(iEk.z, 2.0), floor(iEk.z / 2.0)) * 0.5;
  vA = iEk.y; vTon = iEk.w; vDerin = -mv.z;
  vec4 g = uGUM * vec4(iYer.xyz + vec3(0.0, 0.5, 0.0), 1.0);
  vIsik = (g.x > 0.0 && g.x < 1.0 && g.y > 0.0 && g.y < 1.0) ? step(g.z - 0.0015, unpackRGBAToDepth(texture2D(uGU, g.xy))) : 1.0;
  gl_Position = projectionMatrix * mv;
}`,zy=`
uniform sampler2D tToz; uniform sampler2D tDerin; uniform vec2 uCoz; uniform vec2 uNF; uniform vec3 uRenk; uniform vec3 uGolge;
varying vec2 vUv; varying float vA; varying float vDerin; varying float vIsik; varying float vTon;
void main() {
  vec4 t = texture2D(tToz, vUv);
  float d = texture2D(tDerin, gl_FragCoord.xy / uCoz).r, zs = uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x));
  float a = t.a * min(vA, 1.0) * clamp((zs - vDerin) / 0.9, 0.0, 1.0) * clamp((vDerin - 2.2) / 5.5, 0.0, 1.0);
  gl_FragColor = vec4(mix(uGolge, uRenk, vIsik * 0.85 + 0.15) * (0.80 + 0.40 * t.r) * vTon * a, a);
}`;class Ny{constructor(t,e){this.sahne=new no,this.n=0,this.p=[];for(let r=0;r<Ea;r++)this.p.push({});const n=new ad;n.setAttribute("position",new Ie([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.aYer=new Ks(new Float32Array(Ea*4),4),this.aEk=new Ks(new Float32Array(Ea*4),4),this.aYer.setUsage(kr),this.aEk.setUsage(kr),n.setAttribute("iYer",this.aYer),n.setAttribute("iEk",this.aEk),n.instanceCount=0,this.g=n,this.mal=new on({vertexShader:Uy,fragmentShader:zy,transparent:!0,depthTest:!1,depthWrite:!1,blending:Za,blendSrc:Di,blendDst:Fs,uniforms:{tToz:{value:t},tDerin:{value:e.rtA.depthTexture},uCoz:e.boyaM.uniforms.uCoz,uNF:e.boyaM.uniforms.uNF,uGU:Ee.uGU,uGUM:Ee.uGUM,uRenk:{value:new z(1.14,.84,.52)},uGolge:{value:new z(.4,.29,.19)}}});const i=new ve(n,this.mal);i.frustumCulled=!1,this.sahne.add(i)}ekle(t,e,n,i,r,a,o,c,l,u){if(this.n>=Ea)return;const h=this.p[this.n++];h.x=t,h.y=e,h.z=n,h.vx=i,h.vy=r,h.vz=a,h.b0=o,h.b1=c,h.omur=l,h.alfa=u,h.t=0,h.rot=Math.random()*6.28,h.rv=(Math.random()-.5)*1.2,h.kare=Math.floor(Math.random()*4),h.ton=.85+Math.random()*.3}nal(t,e,n,i){const r=Math.random;this.ekle(t,.12,e,n*.18+(r()-.5)*.8,.5+r()*.7,i*.18+(r()-.5)*.8,.25,.9+r()*.6,.6+r()*.5,.8)}teker(t,e,n,i,r){const a=Math.random;this.ekle(t+(a()-.5)*.3,.18,e+(a()-.5)*.3,n*.22+(a()-.5),.5+a()*.8+r*.5,i*.22+(a()-.5),.4,1.6+r*1.5+a()*.8,1+a()*.7+r*.4,.85+r*.2)}bulut(t,e,n,i,r){const a=Math.random;this.ekle(t+(a()-.5)*1.6,.5+a()*.5,e+(a()-.5)*1.6,n*.12+(a()-.5)*.6,.35+a()*.5,i*.12+(a()-.5)*.6,1,3+a()*1.9,2.2+a()*1.4,.66*r)}patla(t,e,n,i,r=1){const a=Math.random;for(let o=0;o<34*r;o++)this.ekle(t+(a()-.5)*2.5,.3+a()*1.2,e+(a()-.5)*2.5,n*.5*a()+(a()-.5)*5,1+a()*3,i*.5*a()+(a()-.5)*5,.7,2.5+a()*2.5,1.4+a()*1.6,.9)}guncelle(t){const e=this.aYer.array,n=this.aEk.array,i=Math.exp(-t*1.6);let r=0;for(let a=0;a<this.n;a++){const o=this.p[a];if(o.t+=t,o.t>=o.omur)continue;o.vx*=i,o.vz*=i,o.vy=o.vy*i+.1*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.rot+=o.rv*t;const c=o.t/o.omur,l=1-(1-c)*(1-c),u=r*4;e[u]=o.x,e[u+1]=o.y+(o.b0+(o.b1-o.b0)*l)*.35,e[u+2]=o.z,e[u+3]=o.b0+(o.b1-o.b0)*l,n[u]=o.rot,n[u+1]=o.alfa*Math.min(1,c*9)*(1-c)*(1-c*.4),n[u+2]=o.kare,n[u+3]=o.ton,a!==r&&(this.p[a]=this.p[r],this.p[r]=o),r++}this.n=r,this.g.instanceCount=r,this.aYer.needsUpdate=!0,this.aEk.needsUpdate=!0}}const Fy={k:[-6.4,2.6,2.5],b:[6,1.5,1.45],fov:50,en:1.78},Oy={k:[-6.4,2.6,2.5],b:[6,1.9,1.3],fov:42,en:2.1},By=.42,Gy=[[[41,12.7,26.8],[276,12.4,26.2],[123,12.6,26.5],[74,12.6,26.3]],[[123,12.5,26.7],[286,12.4,26.6],[267,12.4,26.6],[291,12.1,26.3]],[[132,12.7,26.7],[231,12.7,28],[41,12.9,27.1],[37,12.7,26.6]],[[286,12.8,26.7],[41,12.9,27.2],[139,12.9,26.7],[225,12.8,26.9]],[[141,12.3,25.9],[21,12.3,25.8],[267,12.4,26.2],[55,12.4,26.6]],[[41,12.7,26.9],[4,12.5,26.7],[37,12.6,26.7],[13,12.7,26.7]]],Vy=(s,t,e,n)=>{const i=new s({oto:!0,geri:.05,tohum:t,takim:e,dortlu:n,tur:7});return Object.assign(i.S[0].o,{duz:12,giris:14,tempo:.985/i.B[0].k.hiz}),i},Ua=1.62,Sl=5,bd=M.ZK-Sl,Ed=M.ZC+M.YAR+Sl-bd,Hy=(2*M.YAR+2*Sl)*Ua,jc=Hy/Ed;class Wy{constructor(t){this.k=t,this.c=document.createElement("canvas"),t.appendChild(this.c),this.g=this.c.getContext("2d"),this.w=0,this.h=0,this.taban=document.createElement("canvas"),this.sn=0}boyutla(){const t=this.k.getBoundingClientRect(),e=Math.min(3,window.devicePixelRatio||1),n=Math.round(t.height*e),i=Math.round(t.height*jc*e);if(n<8||n===this.h&&i===this.w)return n>=8;this.w=i,this.h=n;for(const r of[this.c,this.taban])r.width=i,r.height=n;return this.olcek=n/Ed,this.d=e,this.tabanCiz(),!0}X(t){return this.w/2+t*this.olcek*Ua}Z(t){return(t-bd)*this.olcek}tabanCiz(){const t=this.taban.getContext("2d"),e=this.olcek,n=c=>this.X(c),i=c=>this.Z(c),r=Math.max(1,this.h*.0045),a=()=>{t.beginPath(),t.moveTo(n(-M.YAR),i(M.ZK)),t.lineTo(n(M.YAR),i(M.ZK)),t.lineTo(n(M.YAR),i(M.ZC)),t.ellipse(n(0),i(M.ZC),M.YAR*e*Ua,M.YAR*e,0,0,Math.PI),t.closePath()};t.clearRect(0,0,this.w,this.h),t.save(),t.shadowColor="rgba(30,18,8,.55)",t.shadowBlur=r*3,a(),t.fillStyle="rgba(58,38,20,.46)",t.fill(),t.restore(),a(),t.lineWidth=r*1.35,t.strokeStyle="rgba(246,232,196,.88)",t.stroke();const o=M.SP*e*Ua;t.beginPath(),t.moveTo(n(0)-o,i(M.SPK)),t.arc(n(0),i(M.SPK),o,Math.PI,0),t.lineTo(n(0)+o,i(M.SPG)),t.arc(n(0),i(M.SPG),o,0,Math.PI),t.closePath(),t.fillStyle="rgba(246,232,196,.82)",t.fill(),t.fillStyle="rgba(120,52,30,.95)";for(const c of[0,M.YILANLI,M.ORME])t.beginPath(),t.arc(n(0),i(c),o*.52,0,7),t.fill();t.strokeStyle="#f0cf79",t.lineWidth=r*1.7,t.beginPath(),t.moveTo(n(M.SP),i(M.BITIS)),t.lineTo(n(M.YAR),i(M.BITIS)),t.stroke()}ciz(t,e,n){if(this.sn-=n,this.sn>0||(this.sn=1/31,!this.boyutla()))return;const i=this.g,r=t.B,a=Math.max(2.4*this.d,this.h*.0128);i.clearRect(0,0,this.w,this.h),i.drawImage(this.taban,0,0);for(let o=r.length-1;o>=0;o--){const c=r[o],l=this.X(c.x),u=this.Z(c.z);if(c.durum==="kaza"){const f=a*.8;i.strokeStyle="rgba(246,232,196,.6)",i.lineWidth=a*.42,i.beginPath(),i.moveTo(l-f,u-f),i.lineTo(l+f,u+f),i.moveTo(l+f,u-f),i.lineTo(l-f,u+f),i.stroke();continue}const h=o===0,d=h?a*1.35:a;i.beginPath(),i.arc(l,u,d,0,7),i.fillStyle=e[c.takim],i.fill(),i.lineWidth=h?a*.62:a*.34,i.strokeStyle=h?"#f7d983":"rgba(35,22,10,.9)",i.stroke()}}}const za={tr:{kod:"tr",baslik:"HİPODROM",alt:"KONSTANTİNOPOLİS · 540",liste:["YARIŞ","AHIR","DERECELER","NASIL OYNANIR","AYARLAR"],geri:"Geri",renk:["Kırmızı","Mavi","Yeşil","Beyaz"],sesAd:"SES",dilAd:"DİL",acik:"AÇIK",kapali:"KAPALI",yuk:"hazırlanıyor…",kos:"KOŞ!",nefes:"NEFES",yorgun:"Atlar yoruldu",tur:"TUR",sonTur:"SON TUR",sessiz:"ses kapalı",tus:[["W","hızlan"],["S","dizginle"],["A D","yön"],["Boşluk","kamçı"],["C","kamera"]],sira:["BİRİNCİ","İKİNCİ","ÜÇÜNCÜ","DÖRDÜNCÜ","BEŞİNCİ","ALTINCI","YEDİNCİ","SEKİZİNCİ"],devrildi:"DEVRİLDİN",carpti:"ÇARPTIN",teker:"TEKERİN KIRILDI",ipucu:"Viraja girmeden yavaşla, içeriden dön.",ipucu2:"Tekerini duvara, metaya ve rakiplere sürtme.",ipucu3:"Duvara, enkaza ve rakiplerin atlarına hızla çarpma.",ipucu4:"Hep son hız koşma: nefesi yarışa yay.",yeniEn:"En iyi süren!",yeniden:"YENİDEN",menu:"MENÜ",devam:"DEVAM",durdu:"DURAKLADI",hizlan:"HIZLAN",dizgin:"DİZGİN",kamci:"KAMÇI",cevir:"Telefonu yan çevir",basla:"BAŞLA",takim:"TAKIM",turlar:"TUR",huy:["HIZ","NEFES","DÖNÜŞ","GÜÇ"],dereceler:"EN İYİ SÜRELERİM",enTur:"En iyi tur",zafer:"Zafer",nasil:"NASIL OYNANIR",nMasa:[["W ↑","hızlan"],["S ↓","dizginle"],["A D ← →","yön"],["Boşluk","kamçı"],["C","kamera"],["P","duraklat"],["R","yeniden"]],nTel:[["◀ ▶","yön: sol başparmak"],["HIZLAN","basılı tut"],["DİZGİN","yavaşla"],["KAMÇI","kısa atak, nefes yer"]],nKural:["Hep son hız koşarsan atlar yorulur. Nefesi bütün turlara yay.","Viraja girmeden yavaşla, metanın dibinden dön.","Tekerini duvara, metaya ve rakiplere sürtme."]},en:{kod:"en",baslik:"HIPPODROME",alt:"CONSTANTINOPLE · 540",liste:["RACE","STABLE","BEST TIMES","HOW TO PLAY","SETTINGS"],geri:"Back",renk:["Red","Blue","Green","White"],sesAd:"SOUND",dilAd:"LANGUAGE",acik:"ON",kapali:"OFF",yuk:"getting ready…",kos:"GO!",nefes:"STAMINA",yorgun:"The horses are spent",tur:"LAP",sonTur:"FINAL LAP",sessiz:"sound off",tus:[["W","speed up"],["S","rein in"],["A D","steer"],["Space","whip"],["C","camera"]],sira:["FIRST","SECOND","THIRD","FOURTH","FIFTH","SIXTH","SEVENTH","EIGHTH"],devrildi:"OVERTURNED",carpti:"CRASHED",teker:"WHEEL BROKEN",ipucu:"Slow down before the turn, take it on the inside.",ipucu2:"Keep your wheels off the wall, the turning posts and your rivals.",ipucu3:"Do not run hard into the wall, a wreck or a rival team.",ipucu4:"Do not gallop flat out all the time: spread the stamina over the race.",yeniEn:"Your best time!",yeniden:"AGAIN",menu:"MENU",devam:"RESUME",durdu:"PAUSED",hizlan:"GO",dizgin:"REIN",kamci:"WHIP",cevir:"Rotate your phone",basla:"START",takim:"TEAM",turlar:"LAPS",huy:["SPEED","STAMINA","TURNING","POWER"],dereceler:"MY BEST TIMES",enTur:"Best lap",zafer:"Victories",nasil:"HOW TO PLAY",nMasa:[["W ↑","speed up"],["S ↓","rein in"],["A D ← →","steer"],["Space","whip"],["C","camera"],["P","pause"],["R","restart"]],nTel:[["◀ ▶","steer: left thumb"],["GO","hold down"],["REIN","slow down"],["WHIP","short burst, costs stamina"]],nKural:["Galloping flat out tires the horses. Spread their stamina over every lap.","Slow down before the turn and pass close round the post.","Keep your wheels off the wall, the posts and your rivals."]}},Xy=(...s)=>za[s.find(t=>za[t])]||za[(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en"],fi=["I","II","III","IV","V","VI","VII","VIII","IX","X"],Zc=["#b3271d","#2c5cae","#2f8040","#f1ead8"],ja=s=>{const t=Math.floor(s/60),e=s-t*60;return t+":"+(e<9.95?"0":"")+e.toFixed(1)},ro=()=>{const s=document.documentElement.style;s.setProperty("--vh",innerHeight/100+"px"),s.setProperty("--vw",innerWidth/100+"px")};ro();addEventListener("resize",ro);addEventListener("orientationchange",()=>setTimeout(ro,300));window.visualViewport&&visualViewport.addEventListener("resize",ro);const bl=s=>s.replace(/(-?\d*\.?\d+)(vh|vw)\b/g,"calc($1*var(--$2))"),Yy=`
@font-face{font-family:Cinzel;src:url(yazi/Cinzel.ttf);font-weight:400 900}
@font-face{font-family:Spectral;src:url(yazi/Spectral-Regular.ttf);font-weight:400}
@font-face{font-family:Spectral;src:url(yazi/Spectral-SemiBold.ttf);font-weight:600}
#ar{position:fixed;inset:0;z-index:7;pointer-events:none;font-family:Spectral,Georgia,serif;color:#f6ecd2;text-shadow:0 1px 2px rgba(30,18,8,.9),0 0 14px rgba(30,18,8,.55);user-select:none;overflow:hidden}
#ar .c{font-family:Cinzel,'Times New Roman',serif;letter-spacing:.06em}
#ar .ust{position:absolute;top:3.2vh;left:max(3.4vh,env(safe-area-inset-left));display:flex;align-items:flex-end;gap:1.6vh;opacity:0;transition:opacity .6s}
#ar .yer{font-size:8.6vh;line-height:.9;font-weight:700;color:#f0cf79}
#ar .dort{font-size:2.5vh;opacity:.8;padding-bottom:.7vh}
#ar .dizi{display:flex;gap:.8vh;padding-bottom:1.2vh;margin-left:.8vh}
#ar .dizi i{width:1.9vh;height:1.9vh;border-radius:50%;border:.25vh solid rgba(35,22,10,.85);box-shadow:0 0 .6vh rgba(30,18,8,.6);transition:transform .3s}
#ar .dizi i.ben{transform:scale(1.35);border-color:#f0cf79}
@media (max-aspect-ratio:3/4){#ar .ust{flex-wrap:wrap;max-width:58vw}#ar .dizi{flex-basis:100%;margin-left:0;padding:.9vh 0 0 .4vh}}
#ar .hrt{position:absolute;top:15.5vh;left:calc(max(3vh,env(safe-area-inset-left)) - .4vh);height:47vh;width:calc(47vh*${jc.toFixed(4)});opacity:0;transition:opacity .6s}
#ar .hrt canvas{position:absolute;inset:0;width:100%;height:100%}
#ar.dk .hrt{height:42vh;width:calc(42vh*${jc.toFixed(4)})}
#ar .sure{position:absolute;top:3.6vh;right:max(3.6vh,env(safe-area-inset-right));font-size:3.6vh;font-weight:600;font-variant-numeric:tabular-nums;opacity:0;transition:opacity .6s;text-align:right}
#ar .sure small{display:block;font-size:2.1vh;letter-spacing:.18em;opacity:.9;margin-top:.3vh}
#ar .alt{position:absolute;left:50%;bottom:4.2vh;transform:translateX(-50%);width:min(44vh,70vw);opacity:0;transition:opacity .6s}
#ar .alt .ad{font-size:1.55vh;letter-spacing:.3em;text-align:center;margin-bottom:.7vh;opacity:.9}
#ar .cubuk{height:1.5vh;border:.22vh solid #e6c66e;border-radius:1vh;background:rgba(40,26,12,.55);box-shadow:0 0 1vh rgba(30,18,8,.5);overflow:hidden;position:relative}
#ar .dolu{position:absolute;inset:0;transform-origin:left;background:linear-gradient(#f3dc94,#c99a3a);transition:background .3s}
#ar .cubuk.y .dolu{background:linear-gradient(#d9614a,#8e2418)}
#ar .esik{position:absolute;top:0;bottom:0;width:.22vh;background:rgba(40,26,12,.6)}
#ar .not{position:absolute;left:50%;bottom:9.8vh;transform:translateX(-50%);font-size:2.2vh;font-style:italic;opacity:0;transition:opacity .5s;white-space:nowrap}
#ar .sayi{position:absolute;left:50%;top:27%;transform:translate(-50%,-50%);font-size:24vh;font-weight:700;color:#f0cf79;opacity:0}
#ar .sayi.v{animation:vur .95s ease-out both}
@keyframes vur{0%{opacity:0;transform:translate(-50%,-50%) scale(1.5)}18%{opacity:1;transform:translate(-50%,-50%) scale(1)}75%{opacity:1}100%{opacity:0;transform:translate(-50%,-50%) scale(.92)}}
#ar .tus{position:absolute;left:50%;bottom:13.5vh;transform:translateX(-50%);display:flex;gap:2.8vh;font-size:2.3vh;opacity:0;transition:opacity .8s;white-space:nowrap}
#ar .tus b{font-family:Cinzel,serif;font-weight:700;border:.2vh solid rgba(246,236,210,.85);border-radius:.6vh;padding:.15vh .9vh;margin-right:.7vh;background:rgba(40,26,12,.45)}
#ar .son,#ar .bek{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.2vh;opacity:0;transition:opacity .9s;background:radial-gradient(ellipse at center,rgba(30,18,8,.62),rgba(30,18,8,0) 66%)}
#ar .bek{transition:opacity .25s;background:rgba(24,14,7,.5);gap:2.4vh}
#ar .son .b{font-size:17vh;line-height:1;font-weight:700;color:#f0cf79}
#ar .son .a,#ar .bek .a{font-size:4.6vh;letter-spacing:.2em;margin-right:-.2em}
#ar .son .s{font-size:3vh;font-variant-numeric:tabular-nums;opacity:.92}
#ar .son .i{font-size:2.3vh;font-style:italic;opacity:.9;max-width:70vw;text-align:center;min-height:1.3em}
#ar .son .i.en{color:#f0cf79;font-style:normal;font-weight:600;font-size:2.7vh}
#ar .dg{display:flex;gap:2.4vh;margin-top:1.6vh}#ar .bek .dg{flex-direction:column;align-items:stretch;margin-top:0;gap:1.8vh}
#ar .dg button{font:700 2.9vh/1 Cinzel,serif;letter-spacing:.14em;color:#f6e3a6;text-shadow:inherit;padding:1.7vh 4.4vh;border:.3vh solid rgba(240,207,121,.8);border-radius:1.2vh;background:rgba(40,26,12,.62);cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation;transition:background .15s}
#ar .dg button:hover{background:rgba(120,84,34,.8)}#ar .dg button:focus{outline:none}#ar .dg button:focus-visible{outline:2px solid #fff3cc;outline-offset:3px}
#ar .dg .ana{color:#2a190c;text-shadow:none;background:linear-gradient(#f8e3a0,#d9ac48);border-color:#fff0bf}#ar .dg .ana:hover{background:linear-gradient(#fdeab0,#e2b856)}
#ar.dk .dg button{font-size:3.6vh;padding:2.4vh 5.2vh}
#ar .gor .dg{pointer-events:auto}
#ar .kose{position:absolute;right:max(3.6vh,env(safe-area-inset-right));bottom:3.4vh;font-size:1.7vh;opacity:0;transition:opacity .4s}
#ar.men .kose{display:none}
#ar .yuk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#231810;transition:opacity 1.1s;gap:1.4vh}
#ar .yuk .c{font-size:min(9vh,9.4vw);color:#f0cf79;font-weight:700;letter-spacing:.16em;margin-right:-.16em;white-space:nowrap}
#ar .yuk .c.en{font-size:min(9vh,7.6vw)}
#ar .yuk span{font-size:max(2.2vh,2.6vmin);font-style:italic;opacity:.8}
#ar .yuk.bit .c,#ar .yuk.bit span{opacity:0;transition:opacity .25s}
#ar .perde{position:absolute;inset:0;background:#1a100a;opacity:0;transition:opacity .32s}
#ar .gor{opacity:1!important}`;class Ky{constructor(t,e,n){this.dk=e,this.olay=n,this.sus=!1,this.dur=!1;const i=document.createElement("style");i.textContent=bl(Yy),document.head.appendChild(i);const r=this.k=document.createElement("div");r.id="ar",r.classList.toggle("dk",e),document.body.appendChild(r),this.kur(t),r.addEventListener("click",a=>{const o=a.target.closest("[data-o]");o&&o.closest(".gor")&&this.olay[o.dataset.o]()})}kur(t){this.d=t;const e=this.e&&this.e.yuk.style.display==="none",n=(r,a,o)=>`<button data-o="${r}"${o?' class="ana"':""}>${a}</button>`;this.k.innerHTML=`<div class="ust"><div class="yer c">I</div><div class="dort c">/ VIII</div><div class="dizi">${"<i></i>".repeat(8)}</div></div>
<div class="hrt"></div><div class="sure c"><span>0:00.0</span><small></small></div><div class="not"></div>
<div class="alt"><div class="ad c">${t.nefes}</div><div class="cubuk"><div class="dolu"></div><div class="esik" style="left:${dt.DINC*100}%"></div></div></div>
<div class="sayi c"></div><div class="tus">${this.dk?"":t.tus.map(r=>`<span><b>${r[0]}</b>${r[1]}</span>`).join("")}</div>
<div class="son"><div class="b c"></div><div class="a c"></div><div class="s c"></div><div class="i"></div><div class="dg">${n("yeniden",t.yeniden,1)}${n("menu",t.menu)}</div></div>
<div class="bek"><div class="a c">${t.durdu}</div><div class="dg">${n("devam",t.devam,1)}${n("yeniden",t.yeniden)}${n("menu",t.menu)}</div></div>
<div class="kose"></div><div class="perde"></div><div class="yuk"${e?' style="display:none"':""}><div class="c ${t.kod}">${t.baslik}</div><span>${t.yuk}</span></div>`;const i=r=>this.k.querySelector(r);this.harita=new Wy(i(".hrt")),this.e={hrt:i(".hrt"),ust:i(".ust"),yer:i(".yer"),dizi:[...this.k.querySelectorAll(".dizi i")],sure:i(".sure"),sureY:i(".sure span"),turY:i(".sure small"),alt:i(".alt"),cubuk:i(".cubuk"),dolu:i(".dolu"),not:i(".not"),sayi:i(".sayi"),tus:i(".tus"),son:i(".son"),sb:i(".son .b"),sa:i(".son .a"),ss:i(".son .s"),si:i(".son .i"),bek:i(".bek"),kose:i(".kose"),perde:i(".perde"),yuk:i(".yuk")},this.sifirla(),this.sessiz(this.sus)}hazir(t){const e=this.e.yuk;e.classList.add("bit"),setTimeout(()=>{e.style.opacity=0,t()},260),setTimeout(()=>{this.e.yuk.style.display="none"},1500)}gecis(t,e=340){this.e.perde.style.transitionDuration=e-20+"ms",this.e.perde.classList.add("gor"),setTimeout(()=>{t(),setTimeout(()=>this.e.perde.classList.remove("gor"),60)},e)}sifirla(){this.sn=9,this.notT=0,this.sonGor=!1,this.yer=-1,this.tur=-1,this.e.son.classList.remove("gor"),this.e.bek.classList.remove("gor"),this.e.sayi.classList.remove("v"),this.dizi="",this.dur=!1;for(const t of["ust","hrt","sure","alt","tus","not"])this.e[t].classList.remove("gor")}sessiz(t){this.sus=t,this.e.kose.textContent=t?this.d.sessiz:"",this.e.kose.classList.toggle("gor",t&&!this.dk)}durdu(t){this.dur=t,this.e.bek.classList.toggle("gor",t)}guncelle(t,e,n){const i=this.e,r=this.d,a=t.B[0],o=t.durum!=="geri",c=o?0:Math.ceil(t.geri);c!==this.sn&&c<=3&&(this.sn=c,i.sayi.textContent=c>0?fi[c-1]:r.kos,i.sayi.classList.remove("v"),i.sayi.offsetWidth,i.sayi.classList.add("v"));const l=o&&a.durum==="yaris";if(i.ust.classList.toggle("gor",o&&!this.sonGor),i.hrt.classList.toggle("gor",o&&!this.sonGor),o&&!this.sonGor&&this.harita.ciz(t,Zc,e),i.sure.classList.toggle("gor",o&&!this.sonGor),i.alt.classList.toggle("gor",l),i.tus.classList.toggle("gor",!this.dk&&(!o||l&&t.sure<5)),o){const u=t.sira(),h=u.indexOf(0),d=u.join("");h!==this.yer&&(this.yer=h,i.yer.textContent=fi[h]),d!==this.dizi&&(this.dizi=d,u.forEach((m,v)=>{i.dizi[v].style.background=Zc[t.B[m].takim],i.dizi[v].style.opacity=t.B[m].durum==="kaza"?.3:1,i.dizi[v].classList.toggle("ben",m===0)})),a.durum==="yaris"&&(i.sureY.textContent=ja(t.sure));const f=Math.min(t.turlar,a.tur+1);f!==this.tur&&(this.tur=f,i.turY.textContent=r.tur+" "+fi[f-1]+" / "+fi[t.turlar-1]),a.olay.includes("tur")&&a.tur===t.turlar-1&&a.durum==="yaris"&&(i.not.textContent=r.sonTur,this.notT=3),i.dolu.style.transform=`scaleX(${Math.max(.004,a.nefes).toFixed(3)})`,i.cubuk.classList.toggle("y",a.yorgun),a.olay.includes("yorgun")&&(i.not.textContent=r.yorgun,this.notT=2.6)}if(this.notT-=e,i.not.classList.toggle("gor",this.notT>0&&l),!this.sonGor&&o&&a.durum!=="yaris"&&t.sonT>(a.durum==="kaza"?2.6:.9)){this.sonGor=!0;const u=!!a.yer&&n();if(i.si.classList.toggle("en",u),a.yer)i.sb.textContent=fi[a.yer-1],i.sa.textContent=r.sira[a.yer-1],i.ss.textContent=ja(a.sure),i.si.textContent=u?r.yeniEn:a.yer>1?a.yorulma>1?r.ipucu4:r.ipucu:"";else{const h=a.kaza.tur;i.sb.textContent="",i.sa.textContent=h==="devrildi"?r.devrildi:h==="teker"?r.teker:r.carpti,i.ss.textContent=r.tur+" "+fi[Math.min(t.turlar,a.tur+1)-1]+" / "+fi[t.turlar-1],i.si.textContent=h==="teker"?r.ipucu2:h==="devrildi"?r.ipucu:r.ipucu3}i.son.classList.add("gor")}}}const Td="hipodrom",Ce={takim:0,dortlu:0,tur:7,dil:"",sessiz:!1,en:{},enTur:0,zafer:0};try{const s=JSON.parse(localStorage.getItem(Td)||"{}");for(const t in Ce)typeof s[t]==typeof Ce[t]&&s[t]!==null&&(Ce[t]=s[t])}catch{}[3,5,7].includes(Ce.tur)||(Ce.tur=7);Ce.takim=(Ce.takim|0)&3;Ce.dortlu=Math.min(5,Math.max(0,Ce.dortlu|0));["","tr","en"].includes(Ce.dil)||(Ce.dil="");const Me=Ce,Ns=()=>{try{localStorage.setItem(Td,JSON.stringify(Ce))}catch{}};function qy(s){const t=s.B[0],e=s.turlar;if(s.oto||t.durum!=="bitti"||!t.yer)return!1;const n=Ce.en[e],i=!n||t.sure<n.t;return i&&(Ce.en[e]={t:+t.sure.toFixed(2),y:t.yer}),t.enTur&&(!Ce.enTur||t.enTur<Ce.enTur)&&(Ce.enTur=+t.enTur.toFixed(2)),t.yer===1&&Ce.zafer++,Ns(),i&&!!n}const vr=(s,t=7)=>`<svg viewBox="0 0 100 100" style="stroke-width:${t}"><path d="${s}"/></svg>`,nc={geri:vr("M62 18L30 50L62 82",11),kapat:vr("M24 24L76 76 M76 24L24 76",10),nefes:vr("M12 36H88Q96 36 96 44V58Q96 66 88 66H12Q4 66 4 58V44Q4 36 12 36Z M16 51H56 M33 26V76"),viraj:vr("M88 88V46C88 22 70 12 50 12C30 12 12 24 12 46V88 M50 88V50 M40 50C40 38 60 38 60 50"),teker:vr("M50 12A38 38 0 1 0 50.1 12Z M50 12V88 M12 50H88 M23 23L77 77 M77 23L23 77 M50 42A8 8 0 1 0 50.1 42Z")},Ta=["yaris","ahir","sure","nasil","ayar"],jy=`
#mn{--b:min(1vh,.56vw);--k:var(--b);position:fixed;inset:0;z-index:8;font-family:Spectral,Georgia,serif;color:#f6ecd2;user-select:none;-webkit-user-select:none;opacity:0;pointer-events:none;transition:opacity .45s;overflow:hidden;--sol:max(calc(8*var(--b)),calc(env(safe-area-inset-left) + 5*var(--b)));--bos:max(0px,calc(100vh - 100*var(--k)))}
#mn.gor{opacity:1;pointer-events:auto}
#mn.tel{--b:min(1.16vh,.56vw);--k:min(1.10vh,.505vw);--bos:max(0px,calc(100vh - 91*var(--k)));--cz:max(0px,calc(env(safe-area-inset-bottom) - 3*var(--k) - .2*var(--bos)))}      /* cz: iPhone'un alt çizgisi için pay */
#mn svg{fill:none;stroke:currentColor;stroke-linecap:round;stroke-linejoin:round;display:block}
#mn button{font:inherit;color:inherit;background:none;border:0;padding:0;margin:0;cursor:pointer;text-align:inherit;-webkit-tap-highlight-color:transparent;touch-action:manipulation}
#mn button:focus{outline:none}#mn button:focus-visible{outline:2px solid #fff3cc;outline-offset:3px}
#mn .say{position:absolute;inset:0;opacity:0;visibility:hidden;transition:opacity .35s,visibility .35s}#mn .say.gor{opacity:1;visibility:visible}
/* ana sayfa */
#mn .ana{text-shadow:0 1px 3px rgba(20,10,4,.95),0 0 18px rgba(20,10,4,.7)}
#mn .ana:before{content:'';position:absolute;inset:0;background:linear-gradient(90deg,rgba(26,15,8,.93) 0,rgba(26,15,8,.82) 24%,rgba(26,15,8,.28) 46%,transparent 62%)}
#mn .ana h1{position:absolute;left:var(--sol);top:calc(12*var(--b) + .3*var(--bos));margin:0;font:700 calc(10*var(--b))/1 Cinzel,serif;letter-spacing:.05em;color:#f0cf79;white-space:nowrap}#mn.en .ana h1{font-size:calc(8.6*var(--b))}
#mn .ana h1 small{display:block;font:600 calc(2.1*var(--b))/1 Cinzel,serif;letter-spacing:.3em;color:#f6ecd2;margin-top:calc(1.7*var(--b))}
#mn .ana nav{position:absolute;left:var(--sol);top:calc(33*var(--b) + .4*var(--bos));display:flex;flex-direction:column;min-width:calc(44*var(--b))}
#mn .ana nav button{position:relative;font:600 calc(4*var(--b))/1 Cinzel,serif;letter-spacing:.1em;padding:calc(1.95*var(--b)) calc(4*var(--b)) calc(1.95*var(--b)) 0;opacity:.88;transition:color .15s,opacity .15s,transform .18s}
#mn .ana nav button:before{content:'';position:absolute;left:calc(-3.5*var(--b));top:50%;width:calc(1.5*var(--b));height:calc(1.5*var(--b));background:#e9c765;transform:translateY(-50%) rotate(45deg) scale(0);transition:transform .18s}
#mn .ana nav button.s{color:#f0cf79;opacity:1;font-weight:700;transform:translateX(calc(.6*var(--b)))}#mn .ana nav button.s:before{transform:translateY(-50%) rotate(45deg) scale(1)}
/* ahır: b yerine k birimi (telefonda altı kart yan yana sığsın) */
#mn .ahir{background:radial-gradient(ellipse at 50% 38%,#5a3a2a 0,#33211a 46%,#1b120e 100%)}
#mn .ahir h2{position:absolute;left:0;right:0;top:calc(3.8*var(--k) + .15*var(--bos));margin:0;text-align:center;font:700 calc(4.6*var(--k))/1 Cinzel,serif;letter-spacing:.14em;color:#f0cf79}
#mn .yv{width:calc(7*var(--k));height:calc(7*var(--k));border-radius:50%;border:calc(.24*var(--k)) solid rgba(240,207,121,.75)!important;background:rgba(36,23,13,.55)!important;display:grid;place-items:center;color:#f6e3a6!important;transition:background .15s}#mn .yv:hover{background:rgba(120,84,34,.75)!important}#mn .yv svg{width:46%}
#mn .ahir .yv{position:absolute;z-index:2;top:calc(2.8*var(--k));left:max(calc(4*var(--k)),calc(env(safe-area-inset-left) + 1*var(--k)))}
#mn .kr{position:absolute;left:0;right:0;top:calc(12.5*var(--k) + .4*var(--bos));display:flex;justify-content:center;align-items:flex-start;gap:calc(2*var(--k))}
#mn .kr button{display:block;width:calc(24.5*var(--k));padding-top:calc(6.2*var(--k));text-align:center;opacity:.86;transition:width .22s,padding .22s,opacity .22s}
#mn .kr button:hover{opacity:1}
#mn .kr i{display:block;aspect-ratio:3/4;border-radius:calc(.5*var(--k));background:#d9ccae center/cover;box-shadow:0 calc(.8*var(--k)) calc(2.6*var(--k)) rgba(0,0,0,.55)}
#mn .kr b{display:block;font:600 calc(2.1*var(--k))/1.15 Cinzel,serif;letter-spacing:.08em;margin-top:calc(1.4*var(--k))}
#mn .kr small{display:block;font:italic 400 calc(1.95*var(--k))/1.2 Spectral,serif;opacity:.85;margin-top:calc(.3*var(--k))}
#mn .kr .s{width:calc(37*var(--k));padding-top:0;opacity:1}#mn .kr .s i{box-shadow:0 0 0 calc(.55*var(--k)) #f0cf79,0 0 calc(5*var(--k)) rgba(240,207,121,.45),0 calc(1*var(--k)) calc(3*var(--k)) rgba(0,0,0,.6)}
#mn .kr .s b{font-size:calc(2.9*var(--k));color:#f0cf79}#mn .kr .s small{font-size:calc(2.3*var(--k));opacity:1}
#mn .hz{position:absolute;left:0;right:0;bottom:calc(18.8*var(--k) + .3*var(--bos));display:flex;justify-content:center;gap:calc(3.6*var(--k))}
#mn .hz div{font:600 calc(1.75*var(--k))/1 Cinzel,serif;letter-spacing:.14em}#mn .hz span{display:flex;gap:calc(.95*var(--k));margin-top:calc(1.2*var(--k));padding-left:calc(.3*var(--k))}
#mn .hz u{width:calc(1.55*var(--k));height:calc(1.55*var(--k));border:calc(.2*var(--k)) solid #e9c765;transform:rotate(45deg);box-sizing:border-box;transition:background .2s}#mn .hz u.d{background:#e9c765}
#mn .alt{position:absolute;left:0;right:0;bottom:calc(4*var(--k) + .2*var(--bos));display:flex;justify-content:center;align-items:flex-end;gap:calc(7.4*var(--k))}
#mn .et{font:600 calc(1.7*var(--k))/1 Cinzel,serif;letter-spacing:.24em;margin-bottom:calc(1.3*var(--k));opacity:.92}
#mn .tk{display:flex;gap:calc(1.9*var(--k));height:calc(6.4*var(--k));align-items:center}
#mn .tk button{width:calc(5.4*var(--k));height:calc(5.4*var(--k));border-radius:50%;border:calc(.42*var(--k)) solid rgba(35,22,10,.85);box-shadow:0 2px 8px rgba(20,10,4,.55);transition:transform .15s}
#mn .tk button.s{box-shadow:0 0 0 calc(.42*var(--k)) #f0cf79,0 2px 10px rgba(20,10,4,.6);transform:scale(1.1)}
#mn .sg{display:inline-flex;height:calc(6.4*var(--k));border:calc(.24*var(--k)) solid rgba(240,207,121,.75);border-radius:calc(1*var(--k));overflow:hidden;background:rgba(36,23,13,.58);box-sizing:border-box}
#mn .sg button{min-width:calc(7.6*var(--k));padding:0 calc(1.6*var(--k));text-align:center;font:600 calc(2.6*var(--k))/1 Cinzel,serif;color:#f0dfb4}#mn .sg button+button{border-left:calc(.2*var(--k)) solid rgba(240,207,121,.5)}#mn .sg button.s{background:#e9c765;color:#2a190c;font-weight:700}
#mn .bas{font:700 calc(4.5*var(--k))/1 Cinzel,serif;letter-spacing:.12em;color:#2a190c;background:linear-gradient(#f8e3a0,#d9ac48);border:calc(.35*var(--k)) solid #fff0bf;border-radius:calc(1.4*var(--k));padding:calc(2.1*var(--k)) calc(5.2*var(--k));box-shadow:0 calc(.5*var(--k)) calc(2.4*var(--k)) rgba(20,10,4,.6);transition:transform .12s,filter .12s}
#mn .bas:hover{filter:brightness(1.07)}#mn .bas:active{transform:scale(.97)}
/* telefon: seçili kart biraz küçük, yazılar ve dokunma alanları büyük */
#mn.tel .ana nav button{padding-top:calc(2.3*var(--b));padding-bottom:calc(2.3*var(--b))}#mn.tel .ana nav{top:calc(31.5*var(--b) + .4*var(--bos))}
#mn.tel .kr{top:calc(11.5*var(--k) + .4*var(--bos));gap:calc(1.6*var(--k))}#mn.tel .kr button{width:calc(25.5*var(--k));padding-top:calc(3.2*var(--k))}#mn.tel .kr .s{width:calc(32*var(--k));padding-top:0}
#mn.tel .kr b{font-size:calc(2.5*var(--k));letter-spacing:.05em}#mn.tel .kr small{font-size:calc(2.35*var(--k))}#mn.tel .kr .s b{font-size:calc(3.2*var(--k))}#mn.tel .kr .s small{font-size:calc(2.7*var(--k))}
#mn.tel .hz{bottom:calc(17.8*var(--k) + .3*var(--bos) + .7*var(--cz));gap:calc(4.4*var(--k))}#mn.tel .hz div{font-size:calc(2.3*var(--k));letter-spacing:.1em}#mn.tel .hz span{margin-top:calc(1.1*var(--k))}#mn.tel .hz u{width:calc(1.7*var(--k));height:calc(1.7*var(--k))}
#mn.tel .alt{bottom:calc(3*var(--k) + .2*var(--bos) + var(--cz))}#mn.tel .et{font-size:calc(2.3*var(--k));letter-spacing:.18em}#mn.tel .tk{height:calc(7.4*var(--k));gap:calc(2.6*var(--k))}#mn.tel .tk button{position:relative;width:calc(6.2*var(--k));height:calc(6.2*var(--k))}
#mn.tel .alt .sg{height:calc(7.4*var(--k))}#mn.tel .alt .sg button{min-width:calc(9.4*var(--k));font-size:calc(3*var(--k))}#mn .kt .x:after,#mn.tel .tk button:after{content:'';position:absolute;inset:calc(-1.4*var(--b))}
/* küçük kartlar */
#mn .pnl{position:absolute;inset:0;display:none;place-items:center;background:rgba(18,10,5,.55)}#mn .pnl.gor{display:grid}
#mn .kt{position:relative;box-sizing:border-box;padding:calc(4.4*var(--b)) calc(5.4*var(--b)) calc(4.6*var(--b));max-width:92vw;background:radial-gradient(ellipse at 50% 20%,#4a3022,#2b1b12 78%);border:calc(.3*var(--b)) solid rgba(240,207,121,.75);border-radius:calc(1.4*var(--b));box-shadow:0 calc(1.4*var(--b)) calc(6*var(--b)) rgba(0,0,0,.6);--k:calc(1.1*var(--b))}
#mn .kt h3{margin:0 calc(8*var(--b)) calc(3*var(--b)) 0;font:700 calc(3.6*var(--b))/1 Cinzel,serif;letter-spacing:.1em;color:#f0cf79}
#mn .kt .x{position:absolute;top:calc(2.6*var(--b));right:calc(2.8*var(--b));width:calc(6*var(--b));height:calc(6*var(--b));border-radius:50%;border:calc(.2*var(--b)) solid rgba(240,207,121,.6);display:grid;place-items:center;color:#f6e3a6}#mn .kt .x svg{width:46%}
#mn table{border-collapse:collapse;font-size:calc(3*var(--b));min-width:calc(56*var(--b))}#mn td{padding:calc(1.5*var(--b)) 0;border-top:1px solid rgba(240,207,121,.28);font-variant-numeric:tabular-nums}#mn tr:first-child td{border-top:0}
#mn td:first-child{font-family:Cinzel,serif;font-weight:600;letter-spacing:.06em}#mn td:nth-child(2){text-align:right;font-weight:600;color:#f0cf79;padding-left:calc(6*var(--b))}#mn td:nth-child(3){text-align:right;padding-left:calc(4*var(--b));opacity:.85;font-style:italic;font-size:calc(2.5*var(--b))}
#mn .ay{min-width:calc(46*var(--b))}#mn .ay td{padding:calc(1.9*var(--b)) 0}#mn .ay td:nth-child(2){padding-left:calc(5*var(--b))}
#mn .no{display:grid;grid-template-columns:auto 1fr;gap:calc(4.6*var(--b)) calc(6*var(--b));align-items:start}
#mn .ts{display:grid;grid-template-columns:auto auto;gap:calc(1.35*var(--b)) calc(1.8*var(--b));align-items:center;font-size:calc(2.5*var(--b));line-height:1.1}
#mn .ts b{justify-self:start;font:700 calc(2.1*var(--b))/1 Cinzel,serif;border:calc(.2*var(--b)) solid rgba(246,236,210,.8);border-radius:calc(.7*var(--b));padding:calc(.7*var(--b)) calc(1.1*var(--b));background:rgba(20,12,6,.5);white-space:nowrap}
#mn .ku{display:grid;gap:calc(2.6*var(--b));width:calc(52*var(--b));max-width:46vw}#mn .ku div{display:grid;grid-template-columns:calc(7*var(--b)) 1fr;gap:calc(2.4*var(--b));align-items:center;font-size:calc(2.75*var(--b));line-height:1.28}#mn .ku svg{width:100%;color:#f0cf79}`;class Zy{constructor(t){this.o=t,this.acik=!1,this.panel="",this.yer="ana",this.sira=0;const e=document.createElement("style");e.textContent=bl(jy),document.head.appendChild(e);const n=this.k=document.createElement("div");n.id="mn",n.classList.toggle("tel",t.tel),document.body.appendChild(n),this.kur(t.d),n.addEventListener("click",i=>{const r=i.target.closest("[data-e]");r&&Ta.includes(r.dataset.e)&&r.closest("nav")&&this.isaret(Ta.indexOf(r.dataset.e)),r?this.yap(r.dataset.e,r.dataset.v):i.target.classList.contains("pnl")&&this.yap("kapat")}),n.addEventListener("pointerover",i=>{const r=i.target.closest("nav button");r&&i.pointerType==="mouse"&&this.isaret([...r.parentNode.children].indexOf(r))}),addEventListener("keydown",i=>{if(!this.acik||i.repeat||i.metaKey||i.ctrlKey)return;const r=i.code,a=r==="Enter"||r==="NumpadEnter"||r==="Space";if(this.panel){(r==="Escape"||a&&!i.target.closest?.(".kt"))&&(this.yap("kapat"),i.preventDefault());return}if(this.yer==="ana")if(r==="ArrowDown"||r==="KeyS")this.isaret((this.sira+1)%5);else if(r==="ArrowUp"||r==="KeyW")this.isaret((this.sira+4)%5);else if(a)this.yap(Ta[this.sira]);else return;else if(r==="ArrowRight"||r==="KeyD")this.yap("at",(Me.dortlu+1)%6);else if(r==="ArrowLeft"||r==="KeyA")this.yap("at",(Me.dortlu+5)%6);else if(a)this.yap("yaris");else if(r==="Escape"||r==="Backspace")this.yap("ana");else if(r>="Digit1"&&r<="Digit4")this.yap("takim",[1,2,0,3][+r[5]-1]);else return;i.preventDefault()})}kur(t){this.d=t;const e=t.kod==="tr"?0:1;this.k.classList.toggle("en",t.kod==="en"),this.k.innerHTML=`<div class="say ana"><h1>${t.baslik}<small>${t.alt}</small></h1><nav>${Ta.map((n,i)=>`<button data-e="${n}">${t.liste[i]}</button>`).join("")}</nav></div>
<div class="say ahir"><button class="yv" data-e="ana" aria-label="${t.geri}">${nc.geri}</button><h2>${t.liste[1]}</h2>
<div class="kr">${zs.map((n,i)=>`<button data-e="at" data-v="${i}"><i style="background-image:url(dortlu/${n.id}.jpg${Dr})"></i><b>${n.ad[e]}</b><small>${n.huy[e]}</small></button>`).join("")}</div>
<div class="hz">${t.huy.map(n=>`<div>${n}<span>${"<u></u>".repeat(5)}</span></div>`).join("")}</div>
<div class="alt"><div><div class="et">${t.takim}</div><div class="tk">${[1,2,0,3].map(n=>`<button data-e="takim" data-v="${n}" aria-label="${t.renk[n]}" style="background:${Zc[n]}"></button>`).join("")}</div></div>
<div><div class="et">${t.turlar}</div><div class="sg tr">${[3,5,7].map(n=>`<button data-e="tur" data-v="${n}">${fi[n-1]}</button>`).join("")}</div></div><button class="bas" data-e="yaris">${t.basla}</button></div></div><div class="pnl"></div>`,this.git(this.yer),this.isaret(this.sira),this.yenile(),this.panel&&this.yap(this.panel)}isaret(t){this.sira=t,[...this.k.querySelectorAll("nav button")].forEach((e,n)=>e.classList.toggle("s",n===t))}git(t){this.yer=t;for(const e of["ana","ahir"])this.k.querySelector("."+e).classList.toggle("gor",e===t)}yenile(){const t=zs[Me.dortlu],e=n=>[...this.k.querySelectorAll(n)];e(".kr button").forEach((n,i)=>n.classList.toggle("s",i===Me.dortlu)),e(".tk button").forEach(n=>n.classList.toggle("s",+n.dataset.v===Me.takim)),e(".tr button").forEach(n=>n.classList.toggle("s",+n.dataset.v===Me.tur)),this.panel==="ayar"&&this.yap("ayar"),e(".hz span").forEach((n,i)=>[...n.children].forEach((r,a)=>r.classList.toggle("d",a<t.goster[i])))}yap(t,e){const n=this.o;if(t==="yaris")this.acik&&(this.acik=!1,n.basla());else if(t==="ahir"||t==="ana")this.git(t),n.sayfa(t);else if(t==="at")Me.dortlu=+e,Ns(),this.yenile(),n.degis();else if(t==="takim")Me.takim=+e,Ns(),this.yenile(),n.degis();else if(t==="tur")Me.tur=+e,Ns(),this.yenile();else if(t==="ses")Me.sessiz!==(e==="1")&&n.ses(),this.yap("ayar");else if(t==="dil")e!==this.d.kod&&n.dil(e);else if(t==="sure"||t==="nasil"||t==="ayar"){this.panel=t;const i=this.k.querySelector(".pnl");i.innerHTML=`<div class="kt">${this[t]()}<button class="x" data-e="kapat" aria-label="${this.d.geri}">${nc.kapat}</button></div>`,i.classList.add("gor")}else t==="kapat"&&(this.panel="",this.k.querySelector(".pnl").classList.remove("gor"))}sure(){const t=this.d,e=n=>{const i=Me.en[n];return`<tr><td>${fi[n-1]} ${t.tur}</td><td>${i?ja(i.t):"–"}</td><td>${i?t.sira[i.y-1].toLocaleLowerCase(t.kod):""}</td></tr>`};return`<h3>${t.dereceler}</h3><table>${[3,5,7].map(e).join("")}<tr><td>${t.enTur}</td><td>${Me.enTur?ja(Me.enTur):"–"}</td><td></td></tr><tr><td>${t.zafer}</td><td>${Me.zafer}</td><td></td></tr></table>`}nasil(){const t=this.d,e=this.o.tel?t.nTel:t.nMasa;return`<h3>${t.nasil}</h3><div class="no"><div class="ts">${e.map(n=>`<b>${n[0]}</b><span>${n[1]}</span>`).join("")}</div><div class="ku">${["nefes","viraj","teker"].map((n,i)=>`<div>${nc[n]}<span>${t.nKural[i]}</span></div>`).join("")}</div></div>`}ayar(){const t=this.d,e=(n,i,r)=>`<div class="sg">${i.map(([a,o])=>`<button data-e="${n}" data-v="${a}"${a===r?' class="s"':""}>${o}</button>`).join("")}</div>`;return`<h3>${t.liste[4]}</h3><table class="ay"><tr><td>${t.sesAd}</td><td>${e("ses",[["0",t.acik],["1",t.kapali]],Me.sessiz?"1":"0")}</td></tr><tr><td>${t.dilAd}</td><td>${e("dil",[["tr","TÜRKÇE"],["en","ENGLISH"]],t.kod)}</td></tr></table>`}goster(t){this.acik=t,this.k.classList.toggle("gor",t),t?(this.git("ana"),this.isaret(0),this.yenile()):this.yap("kapat")}}const hi=(s,t,e)=>Math.min(Math.max(s,t),e),ic=(s,t,e)=>{const n=hi((e-s)/(t-s),0,1);return n*n*(3-2*n)},sn=Math.random,fe=s=>s[Math.floor(sn()*s.length)],gh=.85,pe={kamci:["kamci1","kamci2","kamci3"],kir:["kir1","kir2","kir3","kir4","kir5"],vur:["vur1","vur3","vur4"],tahta:["tahta1","tahta2","tahta3","tahta4","catir1","catir2"],kisne:["kisne1","kisne3","kisne4"],pufla:["pufla1","pufla2","pufla3"],dusme:["dusme1","dusme2","dusme3"],gicirti:["gicirti1","gicirti2","gicirti3","gicirti4"],ooo:["ooo1","ooo2"],dalga:["dalga1","dalga2","dalga3","dalga4","dalga5"]},sc={x:0,z:0,set(s,t,e){this.x=s,this.z=e}},vh=s=>{const t=Math.sin(s*127.1)*43758.5453;return t-Math.floor(t)},$y=s=>{const t=Math.floor(s),e=s-t,n=e*e*(3-2*e);return vh(t)*(1-n)+vh(t+1)*n};class Jy{constructor(t){this.acik=!t,this.ctx=null,this.dur=!1,this.T={},this.L=null,this.hazir=!1,this.d=null,this.bekle=new Float32Array(an),this.sn=9,this.atT=1,this.cosT=0,this.kayit=null,this.sonDalga=-1,this.sifirla()}async yukle(){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}const e=this.ctx=new t({latencyHint:"interactive"});this.L=await(await fetch("ses/liste.json"+Dr)).json(),await Promise.all(Object.keys(this.L).map(async o=>{const c=await(await fetch("ses/"+o+".mp3"+Dr)).arrayBuffer();this.T[o]=await new Promise((l,u)=>e.decodeAudioData(c,l,u))})),this.ana=e.createGain(),this.ana.gain.value=this.acik?gh:0;const n=e.createDynamicsCompressor();n.threshold.value=-9,n.knee.value=6,n.ratio.value=8,n.attack.value=.003,n.release.value=.22,this.olcer=e.createAnalyser(),this.olcer.fftSize=8192,this.ana.connect(n),n.connect(e.destination),n.connect(this.olcer),this.cikis=n;const i=o=>{const c=e.createGain();return c.gain.value=o,c.connect(this.ana),c};this.g={kal:i(1),at:i(1),arb:i(1),vur:i(1.25),isr:i(1)};const r=(o,c,l={})=>{const u=e.createBufferSource(),h=e.createGain(),d=this.L[o];u.buffer=this.T[o],u.loop=!0,u.loopStart=d.bas,u.loopEnd=d.son,h.gain.value=0;let f=h;const m={k:u,g:h,p:null,f:null,kz:Math.pow(10,(-22-d.rms)/20)};return l.suz&&(m.f=e.createBiquadFilter(),m.f.type="lowpass",m.f.frequency.value=18e3,f.connect(m.f),f=m.f),l.pan!==void 0&&(m.p=e.createStereoPanner(),m.p.pan.value=l.pan,f.connect(m.p),f=m.p),u.connect(h),f.connect(c),u.start(0,d.bas+sn()*(d.son-d.bas)),m},a=this.d={ugultu:r("ugultu",this.g.kal),cosku:r("cosku",this.g.kal),tribun:r("tribun",this.g.kal,{pan:0,suz:!0}),tribun2:r("tribun2",this.g.kal,{pan:0,suz:!0}),tempo:r("tempo",this.g.kal,{pan:0}),nalL:r("nal",this.g.at,{pan:-.25}),nalR:r("nal3",this.g.at,{pan:.3}),suru:r("suru",this.g.at),teker:r("teker",this.g.arb,{suz:!0}),kayma:r("kayma",this.g.arb),surukle:r("surukle",this.g.arb),rakip:[]};for(let o=1;o<an;o++)a.rakip.push(r(o%2?"nal2":"nal3",this.g.at,{pan:0,suz:!0}));a.tempo.k.playbackRate.value=.76,this.hazir=!0,e.state==="suspended"&&!this.dur&&e.resume().catch(()=>{})}uyan(){this.ctx&&this.ctx.state!=="running"&&!this.dur&&this.ctx.resume().catch(()=>{})}sifirla(){this.sn=9,this.bekle.fill(0),this.yer=-1,this.aday=-1,this.adayT=0,this.srT=0,this.gecT=0,this.on=-1,this.canT=14}dalga(t,e=0,n=.4){let i;do i=Math.floor(sn()*5);while(i===this.sonDalga);this.sonDalga=i,this.cal(pe.dalga[i],{g:t,grup:"kal",hiz:.95+sn()*.1,sonra:e}),this.cosT=Math.min(1,this.cosT+n)}seviye(){if(!this.hazir)return null;const t=new Float32Array(8192);this.olcer.getFloatTimeDomainData(t);let e=0,n=0;for(const i of t)e+=i*i,n=Math.max(n,Math.abs(i));return{rms:+(10*Math.log10(e/t.length+1e-12)).toFixed(1),tepe:+(20*Math.log10(n+1e-9)).toFixed(1),durum:this.ctx.state}}sessizDegis(){return this.acik=!this.acik,this.ana&&this.ana.gain.setTargetAtTime(this.acik?gh:0,this.ctx.currentTime,.05),!this.acik}durdur(t){this.dur=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume()).catch(()=>{})}kaydet(t){const e=this.ctx,n=e.createScriptProcessor(4096,2,1),i=[],r=e.createGain();r.gain.value=0;let a=0;return this.cikis.connect(n),n.connect(r),r.connect(e.destination),new Promise(o=>{n.onaudioprocess=c=>{const l=c.inputBuffer.getChannelData(0),u=c.inputBuffer.getChannelData(1),h=new Float32Array(l.length);for(let d=0;d<l.length;d++)h[d]=(l[d]+u[d])/2;if(i.push(h),a+=h.length,a>=t*e.sampleRate){n.onaudioprocess=null,this.cikis.disconnect(n),n.disconnect();const d=new Float32Array(a);let f=0;for(const m of i)d.set(m,f),f+=m.length;o({hiz:e.sampleRate,veri:Array.from(d.subarray(0,Math.floor(t*e.sampleRate)),m=>Math.round(m*32767))})}}})}cal(t,e={}){if(!this.hazir||!this.T[t])return;const n=this.ctx,i=n.createBufferSource(),r=n.createGain(),a=this.L[t];let o=(e.g??1)*hi(Math.pow(10,(-21-a.rms)/20),.2,1.5),c=0;if(e.x!==void 0&&this.kam){const l=e.x-this.kam.x,u=e.z-this.kam.z,h=Math.hypot(l,u);o*=9/(9+h),c=hi((l*this.sag.x+u*this.sag.z)/Math.max(h,4)*.8,-.8,.8)}if(!(o<.012)){if(i.buffer=this.T[t],i.playbackRate.value=e.hiz??.94+sn()*.12,r.gain.value=o,i.connect(r),c!==0){const l=n.createStereoPanner();l.pan.value=c,r.connect(l),l.connect(this.g[e.grup||"vur"])}else r.connect(this.g[e.grup||"vur"]);i.start(n.currentTime+(e.sonra||0))}}guncelle(t,e,n,i,r,a=!1){if(!this.hazir||this.dur)return;const o=this.ctx,c=o.currentTime,l=this.d,u=t.B,h=u[0],d=r.position,f=(P,L,U=.08)=>P.setTargetAtTime(L,c,U),m=r.matrixWorld.elements;this.kam=d,this.sag={x:m[0],z:m[2]};const v=t.durum!=="geri",g=!a&&h.durum!=="kaza";this.cosT=Math.max(0,this.cosT-i*.16);const p=hi(n+this.cosT,0,1);f(l.ugultu.g.gain,.42-.12*p,.4),f(l.cosku.g.gain,.1+.95*Math.pow(p,1.25),.4);{const P=Math.max(2,Pr(d.x,d.z,sc)),L=hi(-(sc.x*this.sag.x+sc.z*this.sag.z),-1,1),U=.7+.6*$y(d.z/24+(d.x>0?40:0)),H=11/(11+P),O=11/(11+Math.max(10,80-P)),q=.35+.9*p;f(l.tribun.g.gain,1.15*q*H*U,.15),f(l.tribun.p.pan,L*.7,.15),f(l.tribun.f.frequency,3500+14e3*H,.2),f(l.tribun2.g.gain,1.6*q*O,.2),f(l.tribun2.p.pan,-L*.7,.15),f(l.tribun2.f.frequency,2600+6e3*O,.2),f(l.tempo.g.gain,!v&&t.geri<9?.55:v&&g&&h.durum==="yaris"&&t.lider>=t.turlar-1?.3*(.5+U):0,.5),f(l.tempo.p.pan,L*.35,.3)}if(this.gecT-=i,this.srT-=i,this.canT-=i,v&&this.canT<=0&&(this.canT=8+sn()*8,this.gecT<-4&&h.durum!=="kaza"&&this.dalga(.3+.25*sn(),0,.12)),v&&!a&&this.srT<=0){this.srT=.2;const P=t.sira(),L=P.indexOf(0);L!==this.aday?(this.aday=L,this.adayT=0):this.adayT+=.2,this.adayT>=.8&&L!==this.yer&&(this.yer>=0&&L<this.yer&&h.durum==="yaris"&&t.sure>7&&this.gecT<=0&&(this.dalga(L===0?1:.72,0,L===0?.6:.4),this.gecT=3.5),this.yer=L),this.on>=0&&P[0]!==this.on&&P[0]!==0&&t.sure>14&&this.gecT<=0&&t.bitis.length===0&&(this.dalga(.42,0,.2),this.gecT=5),this.on=P[0]}const y=Math.min(1,h.v/dt.VMAX),x=g?ic(1,7.5,h.v):0,_=(1.55+.95*y)/2.13;f(l.nalL.g.gain,.85*x*l.nalL.kz),f(l.nalR.g.gain,.5*x*l.nalR.kz),f(l.nalL.k.playbackRate,_),f(l.nalR.k.playbackRate,_*1.07),f(l.suru.k.playbackRate,.97+.05*y);const A=g?Math.min(1,Math.abs(h.u)/3.2):0;f(l.teker.g.gain,g?.1*ic(.5,11,h.v):0),f(l.teker.k.playbackRate,.72+.4*y),f(l.teker.f.frequency,1500+2500*y),f(l.kayma.g.gain,g?.07*y+.55*A:0,.05);let w=0;const k=e&&e.birim[0];if(k&&k.govde){const P=k.govde.body.linvel();k.govde.body.translation().y<1.3&&(w=Math.min(1,Math.hypot(P.x,P.z)/8))}const D=g?h.kay:0;f(l.surukle.g.gain,Math.max(.7*w,.65*D),.04),f(l.surukle.k.playbackRate,D>.05?1.2+.25*y:1,.05),D>.3&&sn()<i*5&&this.cal(fe(pe.gicirti),{g:.3+.3*D});let b=0;for(let P=1;P<an;P++){const L=u[P],U=l.rakip[P-1],H=L.x-d.x,O=L.z-d.z,q=Math.hypot(H,O),X=!a&&L.durum!=="bekle"&&(L.durum!=="kaza"||L.at==="bosta")?ic(1,7.5,L.v):0,it=7/(7+q),at=X*it,pt=hi((H*this.sag.x+O*this.sag.z)/Math.max(q,4)*.85,-.85,.85);U.hedef=at,f(U.k.playbackRate,(1.55+.95*Math.min(1,L.v/dt.VMAX))/2.13*(.9+.035*P)),f(U.p.pan,pt,.1),f(U.f.frequency,hi(14e3*it*2.2,900,16e3),.1),b+=at}const S=l.rakip.map(P=>P.hedef).sort((P,L)=>L-P),R=S[2]??0;for(const P of l.rakip)f(P.g.gain,P.hedef>=R?.85*P.hedef*P.kz:0,.15);if(f(l.suru.g.gain,Math.min(.6,.38*x*(.6+.4*y)+.2*b),.15),!a){if(!v){const P=Math.ceil(t.geri);if(P!==this.sn&&(this.sn=P,P===3&&this.cal("boru2",{g:.55,grup:"isr",hiz:1})),this.atT-=i,this.atT<=0){this.atT=.7+sn()*1.6;const L=u[Math.floor(sn()*an)];this.cal(sn()<.3?fe(pe.kisne):sn()<.6?"soluk":fe(pe.pufla),{g:.5,x:L.x,z:L.z})}}for(let P=0;P<an;P++){const L=u[P],U=P===0,H={x:L.x,z:L.z};this.bekle[P]-=i;for(const O of L.olay)if(O==="kamci")this.cal(fe(pe.kamci),{g:U?.75:.9,...U?{}:H});else if(O==="basla"&&U){this.cal("boru1",{g:.8,grup:"isr",hiz:1}),this.cal("kukreme",{g:.8,grup:"kal",hiz:1,sonra:.15}),this.cal("sevinc1",{g:.7,grup:"kal",hiz:1,sonra:.5}),this.cosT=.8;for(let q=0;q<4;q++)this.cal("kapi",{g:.9,x:L.x+(q-1.5)*6,z:L.z,sonra:q*.03,hiz:.9+q*.05});this.cal("mandal",{g:.7}),this.cal(fe(pe.kisne),{g:.6,sonra:.25})}else if(O==="kaza"){const q={x:L.ax,z:L.az},X=L.kaza.tur;this.cal("buyukkir",{g:1,...q,hiz:.9+sn()*.2}),this.cal(fe(pe.kir),{g:1,...q}),this.cal(fe(pe.kir),{g:.8,...q,sonra:.09}),this.cal("yikim",{g:.8,...q,sonra:.28}),this.cal(fe(pe.dusme),{g:.8,...q,sonra:.55}),this.cal(fe(pe.kisne),{g:.9,...H,sonra:.15}),(X==="cakildi"||X==="enkaz"||X==="atdustu")&&(this.cal("vur1",{g:1,...H,hiz:.7}),this.cal(fe(pe.kisne),{g:.8,...H,sonra:.5,hiz:.9}));const it=Math.hypot(L.ax-d.x,L.az-d.z),at=U?1:30/(30+it);this.cal(fe(pe.ooo),{g:.9*at,grup:"kal",hiz:1,sonra:.35}),this.dalga(.85*at,.9,.7*at)}else O==="tekerKoptu"?(this.cal("kir4",{g:1,...H}),this.cal("catir2",{g:1,...H,sonra:.05})):O==="tokezle"?(this.cal(fe(pe.pufla),{g:.8,...H}),this.cal("vur4",{g:.5,...H})):O==="tur"&&L.tur===t.lider&&t.bitis.length===0&&L.tur>0&&t.B.every(q=>q===L||q.tur<L.tur)?(this.dalga(U?.8:.5,0,U?.45:.3),L.tur===t.turlar-1&&(this.cal("boru2",{g:.6,grup:"isr",hiz:1}),this.cosT=Math.min(1,this.cosT+.4))):O==="bitis"?(L.yer===1&&(this.cal("boru3",{g:.5,grup:"isr",hiz:1}),this.cal("kukreme",{g:.9,grup:"kal",hiz:1}),this.cosT=1),U&&(L.yer===1?(this.cal("sevinc1",{g:1,grup:"kal",hiz:1,sonra:.2}),this.cal("sevinc2",{g:.8,grup:"kal",hiz:1,sonra:1.6})):L.yer<=3&&this.dalga(.8,.1,.5),this.cal("alkis",{g:L.yer<=3?.8:.5,grup:"kal",hiz:1,sonra:.6}))):O==="yorgun"&&U&&this.cal(fe(pe.pufla),{g:.9});for(const O of L.vurus){if(this.bekle[P]>0&&O[1]<2.5)continue;this.bekle[P]=.11;const q=hi(O[1]/3.5,.15,1.3)*(U?1:1.2),X={x:O[2],z:O[3]};O[0]==="at"?(this.cal(fe(pe.dusme),{g:q*.6,...X,hiz:1.1}),O[1]>1.6&&this.cal(fe(pe.pufla),{g:.6,...X})):O[0]==="teker"?(this.cal(fe(pe.tahta),{g:q,...X}),this.cal(fe(pe.kir),{g:q*.5,...X,sonra:.03})):O[0]==="duvar"||O[0]==="meta"?(this.cal(fe(["vur2","vur1"]),{g:q,...X}),this.cal(fe(pe.tahta),{g:q*.8,...X,sonra:.02})):O[0]==="inis"?(this.cal("vur3",{g:q*.8,...X,hiz:.8}),this.cal(fe(pe.gicirti),{g:q*.7,...X,sonra:.04})):(this.cal(fe(pe.vur),{g:q,...X}),O[1]>1.5&&this.cal(fe(pe.tahta),{g:q*.7,...X,sonra:.03}))}U&&g&&h.v>6&&sn()<i*(.35+Math.abs(h.u)*.5)&&this.cal(fe(pe.gicirti),{g:.22+.2*A})}if(e){for(const P of e.parca)if(P.vur>0){const L=P.body.translation(),U=hi(P.vur/6,.12,1),H={x:L.x,z:L.z};P.tip==="govde"?(this.cal(fe(pe.vur),{g:U,...H,hiz:.8}),this.cal(fe(pe.kir),{g:U*.7,...H,sonra:.02})):P.tip==="surucu"?this.cal(fe(pe.dusme),{g:U,...H}):this.cal(fe(pe.tahta),{g:U*(P.tip==="teker"?1:.6),...H})}}}}}const Qy=`
#dk{position:fixed;inset:0;pointer-events:none;z-index:6;font-family:Cinzel,'Times New Roman',serif;color:#f6ecd2;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;touch-action:none;opacity:0;transition:opacity .5s}
#dk.gor{opacity:1}
#dk .b{position:absolute;pointer-events:auto;touch-action:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.4vh;border-radius:50%;border:.55vh solid rgba(240,207,121,.72);background:rgba(40,26,12,.34);box-shadow:0 0 2.2vh rgba(30,18,8,.45);-webkit-tap-highlight-color:transparent;transition:background .08s,transform .08s;font-size:2.7vh;font-weight:700;letter-spacing:.08em;text-shadow:0 1px 2px rgba(30,18,8,.9)}
#dk .b.bas{background:rgba(240,207,121,.46);transform:scale(.95)}
#dk svg{width:42%;height:42%;fill:none;stroke:#f6e3a6;stroke-width:9;stroke-linecap:round;stroke-linejoin:round;filter:drop-shadow(0 1px 2px rgba(30,18,8,.8))}
#dk .dumen{left:calc(env(safe-area-inset-left) + 4vh);bottom:calc(env(safe-area-inset-bottom) + 6vh);width:56vh;height:26vh;border-radius:13vh;flex-direction:row;gap:0;padding:0;overflow:hidden}
#dk .dumen i{flex:1;height:100%;display:flex;align-items:center;justify-content:center;transition:background .08s}
#dk .dumen i+i{border-left:.3vh solid rgba(240,207,121,.4)}
#dk .dumen i.bas{background:rgba(240,207,121,.46)}
#dk .dumen svg{width:38%;height:60%}
#dk .gaz{right:calc(env(safe-area-inset-right) + 4vh);bottom:calc(env(safe-area-inset-bottom) + 5vh);width:28vh;height:28vh}
#dk .kamci{right:calc(env(safe-area-inset-right) + 7vh);bottom:calc(env(safe-area-inset-bottom) + 37vh);width:21vh;height:21vh}
#dk .fren{right:calc(env(safe-area-inset-right) + 36vh);bottom:calc(env(safe-area-inset-bottom) + 5vh);width:21vh;height:21vh}
#dk .ust{position:absolute;left:50%;top:calc(env(safe-area-inset-top) + 2.2vh);transform:translateX(-50%);display:flex;gap:3vh;opacity:.62}
#dk .ust .b{position:static;width:10.5vh;height:10.5vh;border-width:.35vh}
#dk .ust svg{width:50%;height:50%;stroke-width:10}
#cv{position:fixed;inset:0;z-index:20;display:none;font-family:Cinzel,'Times New Roman',serif;color:#f6ecd2;flex-direction:column;align-items:center;justify-content:center;gap:3vh;background:#231810;pointer-events:auto;font-size:2.6vh;letter-spacing:.12em;text-align:center}
#cv svg{width:22vw;height:22vw;fill:none;stroke:#f6e3a6;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}
#cv.dik{display:flex}
#dk.dik .b,#dk.dik .ust{display:none}`,In=s=>`<svg viewBox="0 0 100 100"><path d="${s}"/></svg>`,dn={sol:In("M62 18 L30 50 L62 82"),sag:In("M38 18 L70 50 L38 82"),gaz:In("M20 52 L50 22 L80 52 M20 82 L50 52 L80 82"),fren:In("M20 18 L50 48 L80 18 M20 48 L50 78 L80 48"),kamci:In("M14 86 L44 56 M44 56 C58 42 46 22 64 16 C82 10 90 28 78 38"),dur:In("M36 22 L36 78 M64 22 L64 78"),oyna:In("M34 20 L76 50 L34 80 Z"),kam:In("M12 34 H60 V74 H12 Z M60 46 L88 32 V76 L60 62"),ses:In("M14 40 H32 L54 22 V78 L32 60 H14 Z M68 38 C76 46 76 54 68 62 M78 28 C92 42 92 58 78 72"),sus:In("M14 40 H32 L54 22 V78 L32 60 H14 Z M68 38 L90 62 M90 38 L68 62"),cevir:In("M30 12 H70 Q76 12 76 18 V82 Q76 88 70 88 H30 Q24 88 24 82 V18 Q24 12 30 12 Z M6 40 C2 60 8 76 20 84 M20 84 L8 84 M20 84 L18 72")};class t1{constructor(t,e){this.gaz=!1,this.fren=!1,this.don=0,this.kamciIstek=!1,this.dik=!1,this.P=new Map;const n=document.createElement("style");n.textContent=bl(Qy),document.head.appendChild(n);const i=this.kok=document.createElement("div");i.id="dk",document.body.appendChild(i),i.innerHTML=`<div class="b dumen"><i>${dn.sol}</i><i>${dn.sag}</i></div>
<div class="b gaz">${dn.gaz}<span></span></div><div class="b fren">${dn.fren}<span></span></div><div class="b kamci">${dn.kamci}<span></span></div>
<div class="ust"><div class="b dur">${dn.dur}</div><div class="b kam">${dn.kam}</div><div class="b ses">${dn.ses}</div></div>`,this.cv=document.createElement("div"),this.cv.id="cv",this.cv.innerHTML=dn.cevir+"<div></div>",document.body.appendChild(this.cv);const r=f=>i.querySelector(f);this.e={dumen:r(".dumen"),yon:[...i.querySelectorAll(".dumen i")],gaz:r(".gaz"),fren:r(".fren"),kamci:r(".kamci"),dur:r(".dur"),kam:r(".kam"),ses:r(".ses")};const a=f=>{f.preventDefault(),f.stopPropagation()},o=f=>{const m=this.e.dumen.getBoundingClientRect();this.P.set(f.pointerId,{tur:"d",yon:f.clientX<m.left+m.width/2?1:-1}),this.topla()};this.e.dumen.addEventListener("pointerdown",f=>{a(f);try{this.e.dumen.setPointerCapture(f.pointerId)}catch{}o(f)}),this.e.dumen.addEventListener("pointermove",f=>{this.P.has(f.pointerId)&&(a(f),o(f))});const c=["gaz","fren","kamci"],l=f=>{let m=null,v=1e9;for(const g of c){const p=this.e[g].getBoundingClientRect(),y=Math.hypot(f.clientX-(p.left+p.width/2),f.clientY-(p.top+p.height/2))/(p.width/2);y<1.3&&y<v&&(m=g,v=y)}return m},u=(f,m)=>{const v=this.P.get(f.pointerId)||{tur:"s",bas:m,simdi:null},g=l(f);g==="kamci"&&v.simdi!=="kamci"&&(this.kamciIstek=!0),v.simdi=g,this.P.set(f.pointerId,v),this.topla()};for(const f of c)this.e[f].addEventListener("pointerdown",m=>{a(m);try{this.e[f].setPointerCapture(m.pointerId)}catch{}u(m,f)}),this.e[f].addEventListener("pointermove",m=>{this.P.has(m.pointerId)&&(a(m),u(m))});const h=f=>{this.P.delete(f.pointerId)&&this.topla()};for(const f of["dumen",...c])for(const m of["pointerup","pointercancel","lostpointercapture"])this.e[f].addEventListener(m,h);const d=(f,m)=>f.addEventListener("pointerdown",v=>{a(v),f.classList.add("bas"),setTimeout(()=>f.classList.remove("bas"),160),m()});d(this.e.dur,()=>e.duraklat()),d(this.e.kam,()=>e.kamera()),d(this.e.ses,()=>e.ses()),this.yazi(t);for(const f of["touchmove","gesturestart","gesturechange","dblclick","contextmenu"])document.addEventListener(f,m=>m.preventDefault(),{passive:!1});addEventListener("blur",()=>this.bosalt()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.bosalt()}),this.yon()}yazi(t){this.e.gaz.lastChild.textContent=t.hizlan,this.e.fren.lastChild.textContent=t.dizgin,this.e.kamci.lastChild.textContent=t.kamci,this.cv.lastChild.textContent=t.cevir}simge(t,e){this.e.dur.innerHTML=t?dn.oyna:dn.dur,this.e.ses.innerHTML=e?dn.sus:dn.ses}bosalt(){this.P.clear(),this.topla()}topla(){let t=!1,e=!1,n=0;for(const a of this.P.values())a.tur==="d"?n+=a.yon:((a.simdi==="gaz"||a.bas==="gaz"&&a.simdi==="kamci")&&(t=!0),a.simdi==="fren"&&(e=!0));this.gaz=t&&!e,this.fren=e,this.don=Math.max(-1,Math.min(1,n));const i=this.e;i.gaz.classList.toggle("bas",this.gaz),i.fren.classList.toggle("bas",e),i.yon[0].classList.toggle("bas",this.don>0),i.yon[1].classList.toggle("bas",this.don<0);let r=!1;for(const a of this.P.values())a.simdi==="kamci"&&(r=!0);i.kamci.classList.toggle("bas",r)}kamciAl(){const t=this.kamciIstek;return this.kamciIstek=!1,t}yon(){return this.dik=innerHeight>innerWidth*1.05,this.kok.classList.toggle("dik",this.dik),this.cv.classList.toggle("dik",this.dik),this.dik&&this.bosalt(),this.dik}goster(t){this.kok.classList.toggle("gor",t),this.kok.style.visibility=t?"visible":"hidden",t||this.bosalt()}}const He=new URLSearchParams(location.search),e1=document.getElementById("c"),rn=new qv({canvas:e1,antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!1,stencil:!1});rn.shadowMap.enabled=!0;rn.shadowMap.type=Jc;rn.setPixelRatio(1);rn.info.autoReset=!1;const yn=He.has("mobil")||matchMedia("(pointer: coarse)").matches&&!matchMedia("(hover: hover)").matches;let Ui=Xy(He.get("dil"),Me.dil);document.documentElement.lang=Ui.kod;const Na={},Ge=new Ky(Ui,yn,{yeniden:()=>Na.yeniden(),menu:()=>Na.menu(),devam:()=>Na.devam()});async function n1(){const[s,t,e]=await Promise.all([Jx(),$x(),Id(()=>import("./rapier-Dr7-2af2.js"),[],import.meta.url).then(async I=>(await I.default.init(),I.default))]);Ee.uFirca.value=s.firca;const n=Z_(s,{mobil:yn}),i=new no,r=new Se,a=new Se;i.add(r,a);const o=new Qe(58,1,.3,1600),c=new ve(new gl(50,24,12),F_());c.frustumCulled=!1,c.renderOrder=999,i.add(c);const l=dx(n,t.H),u=mx(n,t.H);r.add(sx(n).grup,l,fx(n,t.H),u);const h=u.userData.kapilar||[],d=l.userData.sayac||null;for(const I of h)a.add(I.L,I.R);if(d)for(const I of[...d.yumurta,...d.yunus])a.add(I);const f=ny(n);r.add(f.grup);const m=xy(),v=qa.map((I,G)=>{const j=new Ty(t,G,m,G===0&&!yn);return a.add(j.kok),j}),g=new O_(i,yn?{yakin:2048,orta:1024,uzak:[4096,1024]}:{}),p=new H_(rn,s.kagit,yn),y=new Ny(s.toz,p),x=new Dy(o),_=new Jy(He.has("sessiz")||Me.sessiz),A=new py(e,1),w=n.izler||null,k=He.has("oto"),D=()=>new mh({oto:k,geri:He.has("hizli")?.4:5.6,tohum:He.get("tohum")?+He.get("tohum"):1+Math.floor(Math.random()*500),tur:+(He.get("tur")||Me.tur),takim:+(He.get("renk")??Me.takim),dortlu:+(He.get("at")??Me.dortlu),enkaz:A}),b=()=>U.B.forEach((I,G)=>v[G].giydir(I.takim,I.dortlu,U.B.slice(0,G).some(j=>j.dortlu===I.dortlu)?.78:1)),S=1/120;let R=!["oto","hizli","tohum","menusuz"].some(I=>He.has(I));const P={n:Math.floor(Math.random()*4),bit:0,th:null,gec:!1,eski:!1,orten:0},L=()=>{const I=Gy[Me.dortlu],[G,j,rt]=I[P.n++%I.length],Et=Vy(mh,G,Me.takim,Me.dortlu);for(;Et.t<j;){Et.adim(S,null);for(const ot of Et.B)ot.olay.length=0,ot.vurus.length=0}return Object.assign(P,{bit:rt,th:null,gec:!1,eski:!1}),Et};let U=R?L():D(),H=He.get("kam")?He.get("kam").split(",").map(Number):null,O=!1,q=0,X=-1,it=yn?14e5:32e5;const at=()=>{const I=Math.min(window.devicePixelRatio||1,2),G=Math.floor(innerWidth*I),j=Math.floor(innerHeight*I);rn.setSize(G,j,!1),o.aspect=G/j,o.updateProjectionMatrix(),p.boyut(G,j,He.get("ic")?+He.get("ic"):Math.min(1,Math.sqrt(it/(G*j))))};addEventListener("resize",at),at();const pt=["x","z","ax","az","hop","fi","th","psi"],At=pt.length,te=new Float64Array(an*At),Z=new Float64Array(an*At);let nt=0;const Q=I=>{for(let G=0;G<an;G++)for(let j=0;j<At;j++)I[G*At+j]=U.B[G][pt[j]]},et=I=>{Q(Z);for(let G=0;G<an;G++)for(let j=0;j<At;j++){const rt=G*At+j,Et=Z[rt]-te[rt];U.B[G][pt[j]]=te[rt]+(j>5?Tn(Et):Et)*I}},ft=()=>{for(let I=0;I<an;I++)for(let G=0;G<At;G++)U.B[I][pt[G]]=Z[I*At+G]},gt={},St={gaz:0,fren:0,don:0,kamci:!1};let jt=!1;const bt=()=>{Ge.k.classList.toggle("men",R),A&&A.temizle(),b();for(const I of v)I.sifirla();Q(te),nt=0,x.sifirla(),x.bulanik=0,y.n=0,Ge.sifirla(),_.sifirla(),q=0,X=-1,w&&w.sil(),O&&Re(!1),Lt&&(Lt.goster(!R),Lt.yon())},Ot=()=>{R=!1,Ct.goster(!1),U=D(),bt()},N=()=>Ge.gecis(()=>{R=!0,U=L(),bt(),Ct.goster(!0)}),Re=I=>{O=I,Ge.durdu(I),_.durdur(I),Lt&&Lt.simge(I,!_.acik)},Wt=()=>{!R&&(O||!Ge.sonGor)&&Re(!O)},Xt=()=>{const I=_.sessizDegis();return He.has("sessiz")||(Me.sessiz=I,Ns()),Ge.sessiz(I),Lt&&Lt.simge(O,I),I},Ct=new Zy({d:Ui,tel:yn,basla:()=>Ge.gecis(Ot),degis:()=>{P.eski=!0},sayfa:I=>{I==="ana"&&P.eski&&(U=L(),bt())},ses:Xt,dil:I=>{Me.dil=I,Ns(),Ui=za[I],document.documentElement.lang=I,Ge.kur(Ui),Ct.kur(Ui),Lt&&Lt.yazi(Ui)}});Object.assign(Na,{yeniden:Ot,menu:N,devam:Wt});const Lt=yn?new t1(Ui,{duraklat:Wt,kamera:()=>x.degis(),ses:Xt}):null;if(Lt){Lt.simge(!1,!_.acik);const I=()=>{at(),Lt.yon()};addEventListener("resize",I),addEventListener("orientationchange",()=>setTimeout(I,300)),window.visualViewport&&visualViewport.addEventListener("resize",I)}let Pt=!1;addEventListener("keydown",I=>{I.repeat||(_.uyan(),I.code==="KeyM"&&(Xt(),Ct.yenile()),!R&&(gt[I.code]=!0,I.code==="Space"?(jt=!0,I.preventDefault()):I.code==="KeyR"?Ot():I.code==="KeyF"?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}):I.code==="KeyC"?x.degis():Ge.sonGor&&I.code==="Escape"?N():Ge.sonGor&&I.code==="Enter"?Ot():(I.code==="Escape"||I.code==="KeyP")&&Wt(),I.code.startsWith("Arrow")&&I.preventDefault()))}),addEventListener("keyup",I=>{gt[I.code]=!1}),addEventListener("pointerdown",()=>{if(_.uyan(),yn&&!Pt){Pt=!0;const I=document.documentElement;I.requestFullscreen&&!document.fullscreenElement&&I.requestFullscreen({navigationUI:"hide"}).then(()=>{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}).catch(()=>{})}}),addEventListener("blur",()=>{for(const I in gt)gt[I]=!1});for(const I of["touchend","pointerup","click"])addEventListener(I,()=>_.uyan(),{capture:!0,passive:!0});document.addEventListener("visibilitychange",()=>{document.hidden?R||O||Ge.sonGor?_.durdur(!0):Re(!0):O||_.durdur(!1)});const C=()=>{St.gaz=gt.KeyW||gt.ArrowUp||Lt&&Lt.gaz?1:0,St.fren=gt.KeyS||gt.ArrowDown||Lt&&Lt.fren?1:0,St.don=Math.max(-1,Math.min(1,(gt.KeyA||gt.ArrowLeft?1:0)-(gt.KeyD||gt.ArrowRight?1:0)+(Lt?Lt.don:0))),St.kamci=jt||Lt!==null&&Lt.kamciAl(),jt=!1},E=new z,W=new z,J=[0,0,0,0],tt=new Float32Array(an),$=new Float32Array(an),Tt=new Float32Array(an);let lt=.3,vt=performance.now(),Zt=[],st={};const _t=I=>{const G=yn?Oy:Fy,j=U.B[0],rt=Ee.uZaman.value;P.th=P.th===null?j.th:P.th+Tn(j.th-P.th)*(1-Math.exp(-I*1.6));const Et=Math.sin(P.th),ot=Math.cos(P.th),yt=(Ut,_e)=>[j.x+Et*Ut[0]+ot*Ut[1],Ut[2]+_e,j.z+ot*Ut[0]-Et*Ut[1]];o.position.set(...yt(G.k,.05*Math.sin(rt*1.1))),o.lookAt(...yt([G.b[0],G.b[1]-3*Math.max(0,G.en-o.aspect),G.b[2]],.03*Math.sin(rt*1.7+1))),o.fov=G.fov,o.updateProjectionMatrix()},Dt=()=>{o.position.set(H[0],H[1],H[2]),o.lookAt(H[3],H[4],H[5]),o.fov=H[6]||58,o.updateProjectionMatrix()};o.position.set(-20,5,-120),o.lookAt(0,0,0),rn.setRenderTarget(p.rtA),g.guncelle(o.position,new z(0,0,1)),g.pisir(rn,i,o,r,a);const Ft=I=>{const G=U.B,j=G[0];q+=((U.durum==="geri"?0:1)-q)*(1-Math.exp(-I*7));for(const ot of h)ot.L.rotation.y=q*1.95,ot.R.rotation.y=-q*1.95;d&&X!==U.lider&&(X=U.lider,d.yumurta.forEach((ot,yt)=>{ot.visible=yt>=X}),d.yunus.forEach((ot,yt)=>{ot.rotation.z=yt<X?-1.2:0}));for(let ot=0;ot<an;ot++){const yt=G[ot],Ut=v[ot],_e=Math.sin(yt.th)*yt.v,se=Math.cos(yt.th)*yt.v,Si=Math.abs(yt.x-j.x)+Math.abs(yt.z-j.z)<60;Ut.guncelle(yt,I,o.position,Ee.uZaman.value,A),w&&((yt.durum!=="kaza"||yt.at==="bosta")&&yt.v>1?w.serit(ot,yt.x,yt.z):w.seritKes(ot));for(let ie=0;ie<Ut.nal.length;ie+=2)(ot===0||Math.random()<(Si?.6:.25))&&y.nal(Ut.nal[ie],Ut.nal[ie+1],_e,se),w&&Si&&w.nal(Ut.nal[ie],Ut.nal[ie+1]);if(yt.durum!=="kaza"&&yt.v>2){const ie=Math.min(1.5,Math.abs(yt.u)/2);for(tt[ot]+=I*(yt.v*.35+ie*14),Ut.tekerYer(yt,J);tt[ot]>1;){tt[ot]-=1;const De=Math.random()<.5?0:2;y.teker(J[De],J[De+1],_e,se,ie)}for($[ot]+=I*yt.v*.42;$[ot]>1;)$[ot]-=1,y.bulut(yt.ax-Math.sin(yt.psi)*1.6,yt.az-Math.cos(yt.psi)*1.6,_e,se,(ot===0?.35:1)*(.6+.4*Math.min(1,yt.v/12)));w&&yt.hop<.03&&w.teker(ot,J[0],J[1],J[2],J[3],.55+.45*ie)}else w&&w.kes(ot);yt.olay.includes("kaza")&&(y.patla(yt.ax,yt.az,_e,se,.4),lt=1,Si&&(x.sars=Math.max(x.sars,ot===0?1:.6)));for(const ie of yt.vurus){const De=Math.min(3,ie[1]);for(let An=0;An<1+De;An++)y.teker(ie[2],ie[3],_e,se,.6+De*.4);De>2.2&&y.patla(ie[2],ie[3],_e*.3,se*.3,.2),ot===0&&(x.sars=Math.max(x.sars,Math.min(1,.2+De*.22)))}const ei=A.birim[ot];if(ei&&ei.govde){const ie=ei.govde.body.translation(),De=ei.govde.body.linvel(),An=Math.hypot(De.x,De.z);for(Tt[ot]+=I*An*.7;Tt[ot]>1;)Tt[ot]-=1,ie.y<1.6&&y.bulut(ie.x,ie.z,De.x,De.z,.4);w&&An>1&&ie.y<1&&w.surt(ie.x,ie.z)}}for(const ot of A.parca)if(ot.vur>0){const yt=ot.body.translation();for(let Ut=0;Ut<2+Math.min(4,ot.vur);Ut++)y.teker(yt.x,yt.z,0,0,1.2)}const rt=U.sira(),Et=[0,...rt.filter(ot=>ot!==0).slice(0,3)];for(let ot=0;ot<4;ot++){const yt=G[Et[ot]];Ee.uEkip.value[ot].set(yt.x,0,yt.z,yt.durum==="kaza"?.7:Math.min(1,yt.v/6))}y.guncelle(I),w&&w.guncelle(rn,I)},xt=I=>{const G=p.sonM.uniforms,j=H||He.has("net")?0:x.bulanik;if(G.uHiz.value.z=j,j<=.004)return;o.updateMatrixWorld();const rt=Math.sin(I.th),Et=Math.cos(I.th),ot=o.position.x,yt=o.position.z,Ut=2*Math.tan(o.fov*Math.PI/360);W.set(ot+rt*200,1.2,yt+Et*200).applyMatrix4(o.matrixWorldInverse),W.z>0&&W.set(ot-rt*200,1.2,yt-Et*200).applyMatrix4(o.matrixWorldInverse),W.applyMatrix4(o.projectionMatrix),G.uHiz.value.x=Xs.clamp(W.x*.5+.5,-.6,1.6),G.uHiz.value.y=Xs.clamp(W.y*.5+.5,-.6,1.6);const _e=(se,Si,ei,ie,De)=>{W.set(Si,ei,ie).applyMatrix4(o.matrixWorldInverse);const An=-W.z;if(An<.6){se.value.w=0;return}W.applyMatrix4(o.projectionMatrix),se.value.set(W.x*.5+.5,W.y*.5+.5,De/(An*Ut),1)};_e(G.uKor1,I.ax,1.25,I.az,1.7),_e(G.uKor2,I.x,1.2,I.z,2.5)},$t=I=>{const G=O||Lt!==null&&Lt.dik;if(P.orten=R&&Ct.yer==="ahir"?P.orten+I:0,P.orten>.5){_.guncelle(U,A,lt,I,o,!0);return}const j=G?0:R?I*By:I;nt+=j;let rt=0;for(;nt>=S&&rt<10;)Q(te),R||C(),U.adim(S,St),nt-=S,rt++;rt===10&&(nt=0);const Et=U.B,ot=Et[0];et(nt/S),R&&!P.gec&&U.t>P.bit-.45&&(P.gec=!0,Ge.gecis(()=>{R&&(U=L(),bt())},900)),Ee.uZaman.value+=j,H?Dt():R?_t(j):x.guncelle(ot,j,U,Et),xt(ot),Ft(j);const yt=U.lider>=U.turlar-1,Ut=ot.durum==="yaris"&&ot.v>6&&Et.some(se=>se!==ot&&se.durum==="yaris"&&Math.abs(se.P-ot.P)<6&&Math.abs(se.x-ot.x)+Math.abs(se.z-ot.z)<11),_e=R?.34:U.durum==="geri"?.5:ot.durum==="bitti"?.95:(yt?.66:.36)+(Ut?.16:0);if(lt+=(_e-lt)*(1-Math.exp(-j*.8)),Ee.uRuzgar.value.set(0,.02,-.1*Math.min(1,ot.v/dt.VMAX),lt),!R){const se=Ge.sonGor;Ge.guncelle(U,j,()=>qy(U)),Lt&&Ge.sonGor&&!se&&Lt.goster(!1)}_.guncelle(U,A,lt,R?I:j,o,R);for(const se of Et)se.olay.length=0,se.vurus.length=0;for(const se of A.parca)se.vur=0;f.guncelle(o.position,yn?45:70),o.getWorldDirection(E),g.guncelle(W.set(ot.ax,0,ot.az),E),rn.info.reset(),p.ciz(i,o,y.sahne),st={cizim:rn.info.render.calls,ucgen:rn.info.render.triangles},ft(),k&&yn&&U.sonT>9&&Ot()};let Bt=0;const le=()=>{const I=performance.now(),G=(I-vt)/1e3,j=Math.min(.05,G);vt=I,Zt.push(G*1e3),Zt.length>300&&Zt.shift(),G>.0215&&G<.2?++Bt>45&&it>9e5&&(it*=.75,Bt=0,at()):Bt>0&&(Bt-=.5),$t(j),requestAnimationFrame(le)};_.yukle().catch(I=>console.warn("ses yuklenemedi",I)),bt(),Ge.sessiz(!_.acik),Ge.hazir(()=>Ct.goster(R)),le();const F=rn.getContext(),ut=new Uint8Array(4);window.__H={hazir:!0,sayac:d,izler:w,dok:Lt,G:Ee,tuval:p,renderer:rn,sahne:i,ekipler:v,kam:x,toz:y,ses:_,tus:gt,enkaz:A,O:M,get yaris(){return U},get menude(){return R},menu:Ct,menuyeDon:N,menuKam:_t,kam2(I){H=I},yeniden:Ot,kaza(I,G,j){ss(U.B[I],G,j)},ileri(I){for(let G=0;G<I*120;G++){U.adim(S,St),G%2===0&&(Ee.uZaman.value+=1/60,R?_t(1/60):H||x.guncelle(U.B[0],1/60,U,U.B),Ft(1/60));for(const j of U.B)j.olay.length=0,j.vurus.length=0}return U.sira().map(G=>"KMYBkmyb"[G]+U.B[G].durum[0]+U.B[G].tur+":"+U.B[G].s.toFixed(0)).join(" ")},afis:P,afisKur(){U=L(),bt()},olc(){const I=Zt.slice().sort((G,j)=>G-j);return{ort:+(I.reduce((G,j)=>G+j,0)/I.length).toFixed(2),p95:+I[Math.floor(I.length*.95)].toFixed(2),enk:+I[I.length-1].toFixed(1),...st}},yuk(I=60){$t(1/60),F.readPixels(0,0,1,1,F.RGBA,F.UNSIGNED_BYTE,ut);const G=performance.now();for(let j=0;j<I;j++)$t(1/60);return F.readPixels(0,0,1,1,F.RGBA,F.UNSIGNED_BYTE,ut),{ms:+((performance.now()-G)/I).toFixed(2),...st}}}}n1().catch(s=>{console.error("BASLAMA HATASI",s&&(s.stack||s)),document.body.insertAdjacentHTML("beforeend",'<pre style="position:fixed;top:0;left:0;color:#fff;background:#900;padding:8px;z-index:9;white-space:pre-wrap">'+(s.stack||s)+"</pre>")});
