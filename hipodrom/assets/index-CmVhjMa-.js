(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const $h="modulepreload",Jh=function(s,t){return new URL(s,t).href},sl={},Qh=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let l=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");i=l(e.map(u=>{if(u=Jh(u,n),u in sl)return;sl[u]=!0;const h=u.endsWith(".css"),f=h?'[rel="stylesheet"]':"";if(n)for(let m=a.length-1;m>=0;m--){const _=a[m];if(_.href===u&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const d=document.createElement("link");if(d.rel=h?"stylesheet":$h,h||(d.as="script"),d.crossOrigin="",d.href=u,c&&d.setAttribute("nonce",c),document.head.appendChild(d),h)return new Promise((m,_)=>{d.addEventListener("load",m),d.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})};const Tc="170",tf=0,rl=1,ef=2,Ac=1,nf=2,Zn=3,Dn=0,We=1,_n=2,Si=0,ys=1,al=2,ol=3,cl=4,Ca=5,ti=100,sf=101,Hu=102,rf=103,af=104,aa=200,xi=201,of=202,cf=203,ma=204,Ts=205,lf=206,uf=207,hf=208,ff=209,df=210,pf=211,mf=212,gf=213,_f=214,Do=0,Uo=1,No=2,As=3,zo=4,Fo=5,Oo=6,Bo=7,Wu=0,vf=1,xf=2,Ei=0,yf=1,Mf=2,Sf=3,Ef=4,Tf=5,Af=6,bf=7,ll="attached",wf="detached",Xu=300,bs=301,ws=302,Go=303,Vo=304,Pa=306,Yi=1e3,ii=1001,ga=1002,Oe=1003,Yu=1004,ir=1005,Ce=1006,oa=1007,In=1008,Un=1009,Ku=1010,qu=1011,ur=1012,bc=1013,Ki=1014,Mn=1015,qi=1016,wc=1017,Rc=1018,Rs=1020,ju=35902,Zu=1021,$u=1022,nn=1023,Ju=1024,Qu=1025,Ms=1026,Cs=1027,Cc=1028,Pc=1029,th=1030,Ic=1031,kc=1033,ca=33776,la=33777,ua=33778,ha=33779,Ho=35840,Wo=35841,Xo=35842,Yo=35843,Ko=36196,qo=37492,jo=37496,Zo=37808,$o=37809,Jo=37810,Qo=37811,tc=37812,ec=37813,nc=37814,ic=37815,sc=37816,rc=37817,ac=37818,oc=37819,cc=37820,lc=37821,fa=36492,uc=36494,hc=36495,eh=36283,fc=36284,dc=36285,pc=36286,nh=2200,Rf=2201,Cf=2202,hr=2300,fr=2301,Oa=2302,ms=2400,gs=2401,_a=2402,Lc=2500,Pf=2501,If=0,ih=1,mc=2,kf=3200,Lf=3201,sh=0,Df=1,Pn="",De="srgb",Xe="srgb-linear",Ia="linear",ae="srgb",$i=7680,ul=519,Uf=512,Nf=513,zf=514,rh=515,Ff=516,Of=517,Bf=518,Gf=519,gc=35044,dr=35048,va="300 es",si=2e3,xa=2001;class ji{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Ne=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let hl=1234567;const or=Math.PI/180,Ps=180/Math.PI;function En(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ne[s&255]+Ne[s>>8&255]+Ne[s>>16&255]+Ne[s>>24&255]+"-"+Ne[t&255]+Ne[t>>8&255]+"-"+Ne[t>>16&15|64]+Ne[t>>24&255]+"-"+Ne[e&63|128]+Ne[e>>8&255]+"-"+Ne[e>>16&255]+Ne[e>>24&255]+Ne[n&255]+Ne[n>>8&255]+Ne[n>>16&255]+Ne[n>>24&255]).toLowerCase()}function Re(s,t,e){return Math.max(t,Math.min(e,s))}function Dc(s,t){return(s%t+t)%t}function Vf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Hf(s,t,e){return s!==t?(e-s)/(t-s):0}function cr(s,t,e){return(1-e)*s+e*t}function Wf(s,t,e,n){return cr(s,t,1-Math.exp(-e*n))}function Xf(s,t=1){return t-Math.abs(Dc(s,t*2)-t)}function Yf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function Kf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function qf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function jf(s,t){return s+Math.random()*(t-s)}function Zf(s){return s*(.5-Math.random())}function $f(s){s!==void 0&&(hl=s);let t=hl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Jf(s){return s*or}function Qf(s){return s*Ps}function td(s){return(s&s-1)===0&&s!==0}function ed(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function nd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function id(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*u,c*h,c*f,o*l);break;case"YZY":s.set(c*f,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*f,o*u,o*l);break;case"XZX":s.set(o*u,c*m,c*d,o*l);break;case"YXY":s.set(c*d,o*u,c*m,o*l);break;case"ZYZ":s.set(c*m,c*d,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function vn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function se(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ya={DEG2RAD:or,RAD2DEG:Ps,generateUUID:En,clamp:Re,euclideanModulo:Dc,mapLinear:Vf,inverseLerp:Hf,lerp:cr,damp:Wf,pingpong:Xf,smoothstep:Yf,smootherstep:Kf,randInt:qf,randFloat:jf,randFloatSpread:Zf,seededRandom:$f,degToRad:Jf,radToDeg:Qf,isPowerOfTwo:td,ceilPowerOfTwo:ed,floorPowerOfTwo:nd,setQuaternionFromProperEuler:id,normalize:se,denormalize:vn};class qt{constructor(t=0,e=0){qt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(t,e,n,i,r,a,o,c,l){Bt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],d=n[5],m=n[8],_=i[0],g=i[3],p=i[6],y=i[1],x=i[4],v=i[7],R=i[2],C=i[5],P=i[8];return r[0]=a*_+o*y+c*R,r[3]=a*g+o*x+c*C,r[6]=a*p+o*v+c*P,r[1]=l*_+u*y+h*R,r[4]=l*g+u*x+h*C,r[7]=l*p+u*v+h*P,r[2]=f*_+d*y+m*R,r[5]=f*g+d*x+m*C,r[8]=f*p+d*v+m*P,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,f=o*c-u*r,d=l*r-a*c,m=e*h+n*f+i*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(i*l-u*n)*_,t[2]=(o*n-i*a)*_,t[3]=f*_,t[4]=(u*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=d*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ba=new Bt;function ah(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sd(){const s=pr("canvas");return s.style.display="block",s}const fl={};function sr(s){s in fl||(fl[s]=!0,console.warn(s))}function rd(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ad(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function od(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Zt={enabled:!0,workingColorSpace:Xe,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ae&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ae&&(s.r=Ss(s.r),s.g=Ss(s.g),s.b=Ss(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Ia:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const dl=[.64,.33,.3,.6,.15,.06],pl=[.2126,.7152,.0722],ml=[.3127,.329],gl=new Bt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_l=new Bt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Zt.define({[Xe]:{primaries:dl,whitePoint:ml,transfer:Ia,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:pl,workingColorSpaceConfig:{unpackColorSpace:De},outputColorSpaceConfig:{drawingBufferColorSpace:De}},[De]:{primaries:dl,whitePoint:ml,transfer:ae,toXYZ:gl,fromXYZ:_l,luminanceCoefficients:pl,outputColorSpaceConfig:{drawingBufferColorSpace:De}}});let Ji;class cd{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=pr("canvas")),Ji.width=t.width,Ji.height=t.height;const n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=pr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ri(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let ld=0;class oh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=En(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ga(i[a].image)):r.push(Ga(i[a]))}else r=Ga(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Ga(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?cd.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ud=0;class Ie extends ji{constructor(t=Ie.DEFAULT_IMAGE,e=Ie.DEFAULT_MAPPING,n=ii,i=ii,r=Ce,a=In,o=nn,c=Un,l=Ie.DEFAULT_ANISOTROPY,u=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=En(),this.name="",this.source=new oh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case ga:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case ga:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ie.DEFAULT_IMAGE=null;Ie.DEFAULT_MAPPING=Xu;Ie.DEFAULT_ANISOTROPY=1;class Gt{constructor(t=0,e=0,n=0,i=1){Gt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],u=c[4],h=c[8],f=c[1],d=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(l+1)/2,v=(d+1)/2,R=(p+1)/2,C=(u+f)/4,P=(h+_)/4,I=(m+g)/4;return x>v&&x>R?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=C/n,r=P/n):v>R?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=C/i,r=I/i):R<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(R),n=P/r,i=I/r),this.set(n,i,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(f-u)*(f-u));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(h-_)/y,this.z=(f-u)/y,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class hd extends ji{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Gt(0,0,t,e),this.scissorTest=!1,this.viewport=new Gt(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Ie(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new oh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Nn extends hd{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class ch extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class fd extends Ie{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const f=r[a+0],d=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=m,t[e+3]=_;return}if(h!==_||c!==f||l!==d||u!==m){let g=1-o;const p=c*f+l*d+u*m+h*_,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const R=Math.sqrt(x),C=Math.atan2(R,p*y);g=Math.sin(g*C)/R,o=Math.sin(o*C)/R}const v=o*y;if(c=c*g+f*v,l=l*g+d*v,u=u*g+m*v,h=h*g+_*v,g===1-o){const R=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=R,l*=R,u*=R,h*=R}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+u*h+c*d-l*f,t[e+1]=c*m+u*f+l*h-o*d,t[e+2]=l*m+u*d+o*f-c*h,t[e+3]=u*m-o*h-c*f-l*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),f=c(n/2),d=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"YXZ":this._x=f*u*h+l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"ZXY":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h-f*d*m;break;case"ZYX":this._x=f*u*h-l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h+f*d*m;break;case"YZX":this._x=f*u*h+l*d*m,this._y=l*d*h+f*u*m,this._z=l*u*m-f*d*h,this._w=l*u*h-f*d*m;break;case"XZY":this._x=f*u*h-l*d*m,this._y=l*d*h-f*u*m,this._z=l*u*m+f*d*h,this._w=l*u*h+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],f=n+o+h;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(u-c)*d,this._y=(r-l)*d,this._z=(a-i)*d}else if(n>o&&n>h){const d=2*Math.sqrt(1+n-o-h);this._w=(u-c)/d,this._x=.25*d,this._y=(i+a)/d,this._z=(r+l)/d}else if(o>h){const d=2*Math.sqrt(1+o-n-h);this._w=(r-l)/d,this._x=(i+a)/d,this._y=.25*d,this._z=(c+u)/d}else{const d=2*Math.sqrt(1+h-n-o);this._w=(a-i)/d,this._x=(r+l)/d,this._y=(c+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Re(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*i+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,f=Math.sin(e*u)/l;return this._w=a*h+this._w*f,this._x=n*h+this._x*f,this._y=i*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(t=0,e=0,n=0){k.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),u=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Va.copy(this).projectOnVector(t),this.sub(Va)}reflect(t){return this.sub(Va.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Re(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Va=new k,vl=new Pe;class ai{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,dn):dn.fromBufferAttribute(r,a),dn.applyMatrix4(t.matrixWorld),this.expandByPoint(dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mr.copy(n.boundingBox)),Mr.applyMatrix4(t.matrixWorld),this.union(Mr)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,dn),dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Vs),Sr.subVectors(this.max,Vs),Qi.subVectors(t.a,Vs),ts.subVectors(t.b,Vs),es.subVectors(t.c,Vs),ui.subVectors(ts,Qi),hi.subVectors(es,ts),bi.subVectors(Qi,es);let e=[0,-ui.z,ui.y,0,-hi.z,hi.y,0,-bi.z,bi.y,ui.z,0,-ui.x,hi.z,0,-hi.x,bi.z,0,-bi.x,-ui.y,ui.x,0,-hi.y,hi.x,0,-bi.y,bi.x,0];return!Ha(e,Qi,ts,es,Sr)||(e=[1,0,0,0,1,0,0,0,1],!Ha(e,Qi,ts,es,Sr))?!1:(Er.crossVectors(ui,hi),e=[Er.x,Er.y,Er.z],Ha(e,Qi,ts,es,Sr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Hn=[new k,new k,new k,new k,new k,new k,new k,new k],dn=new k,Mr=new ai,Qi=new k,ts=new k,es=new k,ui=new k,hi=new k,bi=new k,Vs=new k,Sr=new k,Er=new k,wi=new k;function Ha(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){wi.fromArray(s,r);const o=i.x*Math.abs(wi.x)+i.y*Math.abs(wi.y)+i.z*Math.abs(wi.z),c=t.dot(wi),l=e.dot(wi),u=n.dot(wi);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const dd=new ai,Hs=new k,Wa=new k;class Tn{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):dd.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hs.subVectors(t,this.center);const e=Hs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hs.copy(t.center).add(Wa)),this.expandByPoint(Hs.copy(t.center).sub(Wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Wn=new k,Xa=new k,Tr=new k,fi=new k,Ya=new k,Ar=new k,Ka=new k;class ka{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Wn.copy(this.origin).addScaledVector(this.direction,e),Wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Xa.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(Xa);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Tr),o=fi.dot(this.direction),c=-fi.dot(Tr),l=fi.lengthSq(),u=Math.abs(1-a*a);let h,f,d,m;if(u>0)if(h=a*c-o,f=a*o-c,m=r*u,h>=0)if(f>=-m)if(f<=m){const _=1/u;h*=_,f*=_,d=h*(h+a*f+2*o)+f*(a*h+f+2*c)+l}else f=r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;else f<=-m?(h=Math.max(0,-(-a*r+o)),f=h>0?-r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l):f<=m?(h=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(h=Math.max(0,-(a*r+o)),f=h>0?r:Math.min(Math.max(-r,-c),r),d=-h*h+f*(f+2*c)+l);else f=a>0?-r:r,h=Math.max(0,-(a*f+o)),d=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Xa).addScaledVector(Tr,f),d}intersectSphere(t,e){Wn.subVectors(t.center,this.origin);const n=Wn.dot(this.direction),i=Wn.dot(Wn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-f.z)*h,c=(t.max.z-f.z)*h):(o=(t.max.z-f.z)*h,c=(t.min.z-f.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Wn)!==null}intersectTriangle(t,e,n,i,r){Ya.subVectors(e,t),Ar.subVectors(n,t),Ka.crossVectors(Ya,Ar);let a=this.direction.dot(Ka),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;fi.subVectors(this.origin,t);const c=o*this.direction.dot(Ar.crossVectors(fi,Ar));if(c<0)return null;const l=o*this.direction.dot(Ya.cross(fi));if(l<0||c+l>a)return null;const u=-o*fi.dot(Ka);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class It{constructor(t,e,n,i,r,a,o,c,l,u,h,f,d,m,_,g){It.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,u,h,f,d,m,_,g)}set(t,e,n,i,r,a,o,c,l,u,h,f,d,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=f,p[3]=d,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new It().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=a*u,d=a*h,m=o*u,_=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=d+m*l,e[5]=f-_*l,e[9]=-o*c,e[2]=_-f*l,e[6]=m+d*l,e[10]=a*c}else if(t.order==="YXZ"){const f=c*u,d=c*h,m=l*u,_=l*h;e[0]=f+_*o,e[4]=m*o-d,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=d*o-m,e[6]=_+f*o,e[10]=a*c}else if(t.order==="ZXY"){const f=c*u,d=c*h,m=l*u,_=l*h;e[0]=f-_*o,e[4]=-a*h,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*u,e[9]=_-f*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const f=a*u,d=a*h,m=o*u,_=o*h;e[0]=c*u,e[4]=m*l-d,e[8]=f*l+_,e[1]=c*h,e[5]=_*l+f,e[9]=d*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const f=a*c,d=a*l,m=o*c,_=o*l;e[0]=c*u,e[4]=_-f*h,e[8]=m*h+d,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=d*h+m,e[10]=f-_*h}else if(t.order==="XZY"){const f=a*c,d=a*l,m=o*c,_=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=f*h+_,e[5]=a*u,e[9]=d*h-m,e[2]=m*h-d,e[6]=o*u,e[10]=_*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(pd,t,md)}lookAt(t,e,n){const i=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),di.crossVectors(n,Ze),di.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),di.crossVectors(n,Ze)),di.normalize(),br.crossVectors(Ze,di),i[0]=di.x,i[4]=br.x,i[8]=Ze.x,i[1]=di.y,i[5]=br.y,i[9]=Ze.y,i[2]=di.z,i[6]=br.z,i[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],d=n[13],m=n[2],_=n[6],g=n[10],p=n[14],y=n[3],x=n[7],v=n[11],R=n[15],C=i[0],P=i[4],I=i[8],T=i[12],S=i[1],b=i[5],D=i[9],L=i[13],B=i[2],H=i[6],O=i[10],J=i[14],K=i[3],rt=i[7],ht=i[11],yt=i[15];return r[0]=a*C+o*S+c*B+l*K,r[4]=a*P+o*b+c*H+l*rt,r[8]=a*I+o*D+c*O+l*ht,r[12]=a*T+o*L+c*J+l*yt,r[1]=u*C+h*S+f*B+d*K,r[5]=u*P+h*b+f*H+d*rt,r[9]=u*I+h*D+f*O+d*ht,r[13]=u*T+h*L+f*J+d*yt,r[2]=m*C+_*S+g*B+p*K,r[6]=m*P+_*b+g*H+p*rt,r[10]=m*I+_*D+g*O+p*ht,r[14]=m*T+_*L+g*J+p*yt,r[3]=y*C+x*S+v*B+R*K,r[7]=y*P+x*b+v*H+R*rt,r[11]=y*I+x*D+v*O+R*ht,r[15]=y*T+x*L+v*J+R*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],f=t[10],d=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*h-i*l*h-r*o*f+n*l*f+i*o*d-n*c*d)+_*(+e*c*d-e*l*f+r*a*f-i*a*d+i*l*u-r*c*u)+g*(+e*l*h-e*o*d-r*a*h+n*a*d+r*o*u-n*l*u)+p*(-i*o*u-e*c*h+e*o*f+i*a*h-n*a*f+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],f=t[10],d=t[11],m=t[12],_=t[13],g=t[14],p=t[15],y=h*g*l-_*f*l+_*c*d-o*g*d-h*c*p+o*f*p,x=m*f*l-u*g*l-m*c*d+a*g*d+u*c*p-a*f*p,v=u*_*l-m*h*l+m*o*d-a*_*d-u*o*p+a*h*p,R=m*h*c-u*_*c-m*o*f+a*_*f+u*o*g-a*h*g,C=e*y+n*x+i*v+r*R;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/C;return t[0]=y*P,t[1]=(_*f*r-h*g*r-_*i*d+n*g*d+h*i*p-n*f*p)*P,t[2]=(o*g*r-_*c*r+_*i*l-n*g*l-o*i*p+n*c*p)*P,t[3]=(h*c*r-o*f*r-h*i*l+n*f*l+o*i*d-n*c*d)*P,t[4]=x*P,t[5]=(u*g*r-m*f*r+m*i*d-e*g*d-u*i*p+e*f*p)*P,t[6]=(m*c*r-a*g*r-m*i*l+e*g*l+a*i*p-e*c*p)*P,t[7]=(a*f*r-u*c*r+u*i*l-e*f*l-a*i*d+e*c*d)*P,t[8]=v*P,t[9]=(m*h*r-u*_*r-m*n*d+e*_*d+u*n*p-e*h*p)*P,t[10]=(a*_*r-m*o*r+m*n*l-e*_*l-a*n*p+e*o*p)*P,t[11]=(u*o*r-a*h*r-u*n*l+e*h*l+a*n*d-e*o*d)*P,t[12]=R*P,t[13]=(u*_*i-m*h*i+m*n*f-e*_*f-u*n*g+e*h*g)*P,t[14]=(m*o*i-a*_*i-m*n*c+e*_*c+a*n*g-e*o*g)*P,t[15]=(a*h*i-u*o*i+u*n*c-e*h*c-a*n*f+e*o*f)*P,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,f=r*l,d=r*u,m=r*h,_=a*u,g=a*h,p=o*h,y=c*l,x=c*u,v=c*h,R=n.x,C=n.y,P=n.z;return i[0]=(1-(_+p))*R,i[1]=(d+v)*R,i[2]=(m-x)*R,i[3]=0,i[4]=(d-v)*C,i[5]=(1-(f+p))*C,i[6]=(g+y)*C,i[7]=0,i[8]=(m+x)*P,i[9]=(g-y)*P,i[10]=(1-(f+_))*P,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ns.set(i[0],i[1],i[2]).length();const a=ns.set(i[4],i[5],i[6]).length(),o=ns.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],pn.copy(this);const l=1/r,u=1/a,h=1/o;return pn.elements[0]*=l,pn.elements[1]*=l,pn.elements[2]*=l,pn.elements[4]*=u,pn.elements[5]*=u,pn.elements[6]*=u,pn.elements[8]*=h,pn.elements[9]*=h,pn.elements[10]*=h,e.setFromRotationMatrix(pn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=si){const c=this.elements,l=2*r/(e-t),u=2*r/(n-i),h=(e+t)/(e-t),f=(n+i)/(n-i);let d,m;if(o===si)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===xa)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=si){const c=this.elements,l=1/(e-t),u=1/(n-i),h=1/(a-r),f=(e+t)*l,d=(n+i)*u;let m,_;if(o===si)m=(a+r)*h,_=-2*h;else if(o===xa)m=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ns=new k,pn=new It,pd=new k(0,0,0),md=new k(1,1,1),di=new k,br=new k,Ze=new k,xl=new It,yl=new Pe;class zn{constructor(t=0,e=0,n=0,i=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],f=i[6],d=i[10];switch(e){case"XYZ":this._y=Math.asin(Re(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Re(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Re(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Re(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Re(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Re(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return xl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(xl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return yl.setFromEuler(this),this.setFromQuaternion(yl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class lh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let gd=0;const Ml=new k,is=new Pe,Xn=new It,wr=new k,Ws=new k,_d=new k,vd=new Pe,Sl=new k(1,0,0),El=new k(0,1,0),Tl=new k(0,0,1),Al={type:"added"},xd={type:"removed"},ss={type:"childadded",child:null},qa={type:"childremoved",child:null};class ve extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=En(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new k,e=new zn,n=new Pe,i=new k(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new It},normalMatrix:{value:new Bt}}),this.matrix=new It,this.matrixWorld=new It,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(Sl,t)}rotateY(t){return this.rotateOnAxis(El,t)}rotateZ(t){return this.rotateOnAxis(Tl,t)}translateOnAxis(t,e){return Ml.copy(t).applyQuaternion(this.quaternion),this.position.add(Ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Sl,t)}translateY(t){return this.translateOnAxis(El,t)}translateZ(t){return this.translateOnAxis(Tl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Ws,wr,this.up):Xn.lookAt(wr,Ws,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),is.setFromRotationMatrix(Xn),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Al),ss.child=t,this.dispatchEvent(ss),ss.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xd),qa.child=t,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Al),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,_d),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,vd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}ve.DEFAULT_UP=new k(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const mn=new k,Yn=new k,ja=new k,Kn=new k,rs=new k,as=new k,bl=new k,Za=new k,$a=new k,Ja=new k,Qa=new Gt,to=new Gt,eo=new Gt;class xn{constructor(t=new k,e=new k,n=new k){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),mn.subVectors(t,e),i.cross(mn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){mn.subVectors(i,e),Yn.subVectors(n,e),ja.subVectors(t,e);const a=mn.dot(mn),o=mn.dot(Yn),c=mn.dot(ja),l=Yn.dot(Yn),u=Yn.dot(ja),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const f=1/h,d=(l*c-o*u)*f,m=(a*u-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(a,Kn.y),c.addScaledVector(o,Kn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Qa.setScalar(0),to.setScalar(0),eo.setScalar(0),Qa.fromBufferAttribute(t,e),to.fromBufferAttribute(t,n),eo.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Qa,r.x),a.addScaledVector(to,r.y),a.addScaledVector(eo,r.z),a}static isFrontFacing(t,e,n,i){return mn.subVectors(n,e),Yn.subVectors(t,e),mn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),mn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return xn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return xn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return xn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return xn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return xn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;rs.subVectors(i,n),as.subVectors(r,n),Za.subVectors(t,n);const c=rs.dot(Za),l=as.dot(Za);if(c<=0&&l<=0)return e.copy(n);$a.subVectors(t,i);const u=rs.dot($a),h=as.dot($a);if(u>=0&&h<=u)return e.copy(i);const f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(rs,a);Ja.subVectors(t,r);const d=rs.dot(Ja),m=as.dot(Ja);if(m>=0&&d<=m)return e.copy(r);const _=d*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(as,o);const g=u*m-d*h;if(g<=0&&h-u>=0&&d-m>=0)return bl.subVectors(r,i),o=(h-u)/(h-u+(d-m)),e.copy(i).addScaledVector(bl,o);const p=1/(g+_+f);return a=_*p,o=f*p,e.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},Rr={h:0,s:0,l:0};function no(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=De){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Zt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Zt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Zt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Zt.workingColorSpace){if(t=Dc(t,1),e=Re(e,0,1),n=Re(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=no(a,r,t+1/3),this.g=no(a,r,t),this.b=no(a,r,t-1/3)}return Zt.toWorkingColorSpace(this,i),this}setStyle(t,e=De){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=De){const n=uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Ss(t.r),this.g=Ss(t.g),this.b=Ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=De){return Zt.fromWorkingColorSpace(ze.copy(this),t),Math.round(Re(ze.r*255,0,255))*65536+Math.round(Re(ze.g*255,0,255))*256+Math.round(Re(ze.b*255,0,255))}getHexString(t=De){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Zt.workingColorSpace){Zt.fromWorkingColorSpace(ze.copy(this),e);const n=ze.r,i=ze.g,r=ze.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Zt.workingColorSpace){return Zt.fromWorkingColorSpace(ze.copy(this),e),t.r=ze.r,t.g=ze.g,t.b=ze.b,t}getStyle(t=De){Zt.fromWorkingColorSpace(ze.copy(this),t);const e=ze.r,n=ze.g,i=ze.b;return t!==De?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(Rr);const n=cr(pi.h,Rr.h,e),i=cr(pi.s,Rr.s,e),r=cr(pi.l,Rr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ze=new Ut;Ut.NAMES=uh;let yd=0;class Ln extends ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yd++}),this.uuid=En(),this.name="",this.blending=ys,this.side=Dn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ma,this.blendDst=Ts,this.blendEquation=ti,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ut(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ul,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$i,this.stencilZFail=$i,this.stencilZPass=$i,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ys&&(n.blending=this.blending),this.side!==Dn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ma&&(n.blendSrc=this.blendSrc),this.blendDst!==Ts&&(n.blendDst=this.blendDst),this.blendEquation!==ti&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==As&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ul&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$i&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$i&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$i&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Gi extends Ln{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Wu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new k,Cr=new qt;class _e{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=gc,this.updateRanges=[],this.gpuType=Mn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Cr.fromBufferAttribute(this,e),Cr.applyMatrix3(t),this.setXY(e,Cr.x,Cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=vn(e,this.array)),e}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=vn(e,this.array)),e}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=vn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=vn(e,this.array)),e}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array),r=se(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==gc&&(t.usage=this.usage),t}}class hh extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class fh extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ke extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}}let Md=0;const rn=new It,io=new ve,os=new k,$e=new ai,Xs=new ai,we=new k;class Be extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Md++}),this.uuid=En(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ah(t)?fh:hh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return rn.makeRotationFromQuaternion(t),this.applyMatrix4(rn),this}rotateX(t){return rn.makeRotationX(t),this.applyMatrix4(rn),this}rotateY(t){return rn.makeRotationY(t),this.applyMatrix4(rn),this}rotateZ(t){return rn.makeRotationZ(t),this.applyMatrix4(rn),this}translate(t,e,n){return rn.makeTranslation(t,e,n),this.applyMatrix4(rn),this}scale(t,e,n){return rn.makeScale(t,e,n),this.applyMatrix4(rn),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ke(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ai);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Tn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){const n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Xs.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors($e.min,Xs.min),$e.expandByPoint(we),we.addVectors($e.max,Xs.max),$e.expandByPoint(we)):($e.expandByPoint(Xs.min),$e.expandByPoint(Xs.max))}$e.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)we.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(we));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)we.fromBufferAttribute(o,l),c&&(os.fromBufferAttribute(t,l),we.add(os)),i=Math.max(i,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new k,c[I]=new k;const l=new k,u=new k,h=new k,f=new qt,d=new qt,m=new qt,_=new k,g=new k;function p(I,T,S){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,T),h.fromBufferAttribute(n,S),f.fromBufferAttribute(r,I),d.fromBufferAttribute(r,T),m.fromBufferAttribute(r,S),u.sub(l),h.sub(l),d.sub(f),m.sub(f);const b=1/(d.x*m.y-m.x*d.y);isFinite(b)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-d.y).multiplyScalar(b),g.copy(h).multiplyScalar(d.x).addScaledVector(u,-m.x).multiplyScalar(b),o[I].add(_),o[T].add(_),o[S].add(_),c[I].add(g),c[T].add(g),c[S].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let I=0,T=y.length;I<T;++I){const S=y[I],b=S.start,D=S.count;for(let L=b,B=b+D;L<B;L+=3)p(t.getX(L+0),t.getX(L+1),t.getX(L+2))}const x=new k,v=new k,R=new k,C=new k;function P(I){R.fromBufferAttribute(i,I),C.copy(R);const T=o[I];x.copy(T),x.sub(R.multiplyScalar(R.dot(T))).normalize(),v.crossVectors(C,T);const b=v.dot(c[I])<0?-1:1;a.setXYZW(I,x.x,x.y,x.z,b)}for(let I=0,T=y.length;I<T;++I){const S=y[I],b=S.start,D=S.count;for(let L=b,B=b+D;L<B;L+=3)P(t.getX(L+0)),P(t.getX(L+1)),P(t.getX(L+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);const i=new k,r=new k,a=new k,o=new k,c=new k,l=new k,u=new k,h=new k;if(t)for(let f=0,d=t.count;f<d;f+=3){const m=t.getX(f+0),_=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=e.count;f<d;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,h=o.normalized,f=new l.constructor(c.length*u);let d=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?d=c[_]*o.data.stride+o.offset:d=c[_]*u;for(let p=0;p<u;p++)f[m++]=l[d++]}return new _e(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Be,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const f=l[u],d=t(f,n);c.push(d)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){const d=l[h];u.push(d.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let f=0,d=h.length;f<d;f++)u.push(h[f].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const wl=new It,Ri=new ka,Pr=new Tn,Rl=new k,Ir=new k,kr=new k,Lr=new k,so=new k,Dr=new k,Cl=new k,Ur=new k;class fe extends ve{constructor(t=new Be,e=new Gi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(so.fromBufferAttribute(h,t),a?Dr.addScaledVector(so,u):Dr.addScaledVector(so.sub(e),u))}e.add(Dr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Pr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Pr,Rl)===null||Ri.origin.distanceToSquared(Rl)>(t.far-t.near)**2))&&(wl.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(wl),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,R=x;v<R;v+=3){const C=o.getX(v),P=o.getX(v+1),I=o.getX(v+2);i=Nr(this,p,t,n,l,u,h,C,P,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const y=o.getX(g),x=o.getX(g+1),v=o.getX(g+2);i=Nr(this,a,t,n,l,u,h,y,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=f.length;m<_;m++){const g=f[m],p=a[g.materialIndex],y=Math.max(g.start,d.start),x=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let v=y,R=x;v<R;v+=3){const C=v,P=v+1,I=v+2;i=Nr(this,p,t,n,l,u,h,C,P,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,d.start),_=Math.min(c.count,d.start+d.count);for(let g=m,p=_;g<p;g+=3){const y=g,x=g+1,v=g+2;i=Nr(this,a,t,n,l,u,h,y,x,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Sd(s,t,e,n,i,r,a,o){let c;if(t.side===We?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===Dn,o),c===null)return null;Ur.copy(o),Ur.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Ur);return l<e.near||l>e.far?null:{distance:l,point:Ur.clone(),object:s}}function Nr(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Ir),s.getVertexPosition(c,kr),s.getVertexPosition(l,Lr);const u=Sd(s,t,e,n,Ir,kr,Lr,Cl);if(u){const h=new k;xn.getBarycoord(Cl,Ir,kr,Lr,h),i&&(u.uv=xn.getInterpolatedAttribute(i,o,c,l,h,new qt)),r&&(u.uv1=xn.getInterpolatedAttribute(r,o,c,l,h,new qt)),a&&(u.normal=xn.getInterpolatedAttribute(a,o,c,l,h,new k),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:c,c:l,normal:new k,materialIndex:0};xn.getNormal(Ir,kr,Lr,f.normal),u.face=f,u.barycoord=h}return u}class Us extends Be{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new ke(l,3)),this.setAttribute("normal",new ke(u,3)),this.setAttribute("uv",new ke(h,2));function m(_,g,p,y,x,v,R,C,P,I,T){const S=v/P,b=R/I,D=v/2,L=R/2,B=C/2,H=P+1,O=I+1;let J=0,K=0;const rt=new k;for(let ht=0;ht<O;ht++){const yt=ht*b-L;for(let Lt=0;Lt<H;Lt++){const Jt=Lt*S-D;rt[_]=Jt*y,rt[g]=yt*x,rt[p]=B,l.push(rt.x,rt.y,rt.z),rt[_]=0,rt[g]=0,rt[p]=C>0?1:-1,u.push(rt.x,rt.y,rt.z),h.push(Lt/P),h.push(1-ht/I),J+=1}}for(let ht=0;ht<I;ht++)for(let yt=0;yt<P;yt++){const Lt=f+yt+H*ht,Jt=f+yt+H*(ht+1),j=f+(yt+1)+H*(ht+1),nt=f+(yt+1)+H*ht;c.push(Lt,Jt,nt),c.push(Jt,j,nt),K+=6}o.addGroup(d,K,T),d+=K,f+=J}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Us(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Is(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ve(s){const t={};for(let e=0;e<s.length;e++){const n=Is(s[e]);for(const i in n)t[i]=n[i]}return t}function Ed(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function dh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Zt.workingColorSpace}const Td={clone:Is,merge:Ve};var Ad=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class qe extends Ln{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ad,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Is(t.uniforms),this.uniformsGroups=Ed(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Uc extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new It,this.projectionMatrix=new It,this.projectionMatrixInverse=new It,this.coordinateSystem=si}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const mi=new k,Pl=new qt,Il=new qt;class He extends Uc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ps*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(or*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ps*2*Math.atan(Math.tan(or*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(mi.x,mi.y).multiplyScalar(-t/mi.z),mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(mi.x,mi.y).multiplyScalar(-t/mi.z)}getViewSize(t,e){return this.getViewBounds(t,Pl,Il),e.subVectors(Il,Pl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(or*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const cs=-90,ls=1;class wd extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new He(cs,ls,t,e);i.layers=this.layers,this.add(i);const r=new He(cs,ls,t,e);r.layers=this.layers,this.add(r);const a=new He(cs,ls,t,e);a.layers=this.layers,this.add(a);const o=new He(cs,ls,t,e);o.layers=this.layers,this.add(o);const c=new He(cs,ls,t,e);c.layers=this.layers,this.add(c);const l=new He(cs,ls,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===si)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class ph extends Ie{constructor(t,e,n,i,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:bs,super(t,e,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Rd extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new ph(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ce}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Us(5,5,5),r=new qe({name:"CubemapFromEquirect",uniforms:Is(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:Si});r.uniforms.tEquirect.value=e;const a=new fe(i,r),o=e.minFilter;return e.minFilter===In&&(e.minFilter=Ce),new wd(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const ro=new k,Cd=new k,Pd=new Bt;class Ni{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ro.subVectors(n,e).cross(Cd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ro),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Pd.getNormalMatrix(t),i=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new Tn,zr=new k;class Nc{constructor(t=new Ni,e=new Ni,n=new Ni,i=new Ni,r=new Ni,a=new Ni){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=si){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],u=i[5],h=i[6],f=i[7],d=i[8],m=i[9],_=i[10],g=i[11],p=i[12],y=i[13],x=i[14],v=i[15];if(n[0].setComponents(c-r,f-l,g-d,v-p).normalize(),n[1].setComponents(c+r,f+l,g+d,v+p).normalize(),n[2].setComponents(c+a,f+u,g+m,v+y).normalize(),n[3].setComponents(c-a,f-u,g-m,v-y).normalize(),n[4].setComponents(c-o,f-h,g-_,v-x).normalize(),e===si)n[5].setComponents(c+o,f+h,g+_,v+x).normalize();else if(e===xa)n[5].setComponents(o,h,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(zr.x=i.normal.x>0?t.max.x:t.min.x,zr.y=i.normal.y>0?t.max.y:t.min.y,zr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mh(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Id(s){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,h=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,u),o.onUploadCallback();let d;if(l instanceof Float32Array)d=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=s.HALF_FLOAT:d=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=s.SHORT;else if(l instanceof Uint32Array)d=s.UNSIGNED_INT;else if(l instanceof Int32Array)d=s.INT;else if(l instanceof Int8Array)d=s.BYTE;else if(l instanceof Uint8Array)d=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,u);else{h.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<h.length;d++){const m=h[f],_=h[d];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++f,h[f]=_)}h.length=f+1;for(let d=0,m=h.length;d<m;d++){const _=h[d];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class _r extends Be{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=t/o,f=e/c,d=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const y=p*f-a;for(let x=0;x<l;x++){const v=x*h-r;m.push(v,-y,0),_.push(0,0,1),g.push(x/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let y=0;y<o;y++){const x=y+l*p,v=y+l*(p+1),R=y+1+l*(p+1),C=y+1+l*p;d.push(x,v,C),d.push(v,R,C)}this.setIndex(d),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _r(t.width,t.height,t.widthSegments,t.heightSegments)}}var kd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ld=`#ifdef USE_ALPHAHASH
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
#endif`,Dd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ud=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Fd=`#ifdef USE_AOMAP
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
#endif`,Od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Bd=`#ifdef USE_BATCHING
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
#endif`,Gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Vd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xd=`#ifdef USE_IRIDESCENCE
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
#endif`,Yd=`#ifdef USE_BUMPMAP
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Jd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tp=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ep=`#define PI 3.141592653589793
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
} // validated`,np=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ip=`vec3 transformedNormal = objectNormal;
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
#endif`,sp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ap=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,op=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cp="gl_FragColor = linearToOutputTexel( gl_FragColor );",lp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,up=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fp=`#ifdef USE_ENVMAP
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
#endif`,dp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,_p=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xp=`#ifdef USE_GRADIENTMAP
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
}`,yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Ep=`uniform bool receiveShadow;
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
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,wp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cp=`PhysicalMaterial material;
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
#endif`,Pp=`struct PhysicalMaterial {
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
}`,Ip=`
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Up=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Np=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Op=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gp=`#if defined( USE_POINTS_UV )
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
#endif`,Vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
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
#endif`,qp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$p=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tm=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,om=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,um=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gm=`float getShadowMask() {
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
}`,_m=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ym=`#ifdef USE_SKINNING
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
#endif`,Mm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Am=`#ifdef USE_TRANSMISSION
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
#endif`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Im=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,km=`uniform sampler2D t2D;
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
}`,Lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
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
}`,Fm=`#if DEPTH_PACKING == 3200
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
}`,Om=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,Gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hm=`uniform float scale;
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
}`,Wm=`uniform vec3 diffuse;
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
}`,Xm=`#include <common>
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
}`,Ym=`uniform vec3 diffuse;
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
}`,Km=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,jm=`#define MATCAP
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
}`,Zm=`#define MATCAP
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
}`,$m=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Qm=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,e0=`#define STANDARD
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
}`,n0=`#define STANDARD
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
}`,i0=`#define TOON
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
}`,s0=`#define TOON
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
}`,r0=`uniform float size;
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
}`,a0=`uniform vec3 diffuse;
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
}`,o0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,l0=`uniform float rotation;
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
}`,u0=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:kd,alphahash_pars_fragment:Ld,alphamap_fragment:Dd,alphamap_pars_fragment:Ud,alphatest_fragment:Nd,alphatest_pars_fragment:zd,aomap_fragment:Fd,aomap_pars_fragment:Od,batching_pars_vertex:Bd,batching_vertex:Gd,begin_vertex:Vd,beginnormal_vertex:Hd,bsdfs:Wd,iridescence_fragment:Xd,bumpmap_pars_fragment:Yd,clipping_planes_fragment:Kd,clipping_planes_pars_fragment:qd,clipping_planes_pars_vertex:jd,clipping_planes_vertex:Zd,color_fragment:$d,color_pars_fragment:Jd,color_pars_vertex:Qd,color_vertex:tp,common:ep,cube_uv_reflection_fragment:np,defaultnormal_vertex:ip,displacementmap_pars_vertex:sp,displacementmap_vertex:rp,emissivemap_fragment:ap,emissivemap_pars_fragment:op,colorspace_fragment:cp,colorspace_pars_fragment:lp,envmap_fragment:up,envmap_common_pars_fragment:hp,envmap_pars_fragment:fp,envmap_pars_vertex:dp,envmap_physical_pars_fragment:Tp,envmap_vertex:pp,fog_vertex:mp,fog_pars_vertex:gp,fog_fragment:_p,fog_pars_fragment:vp,gradientmap_pars_fragment:xp,lightmap_pars_fragment:yp,lights_lambert_fragment:Mp,lights_lambert_pars_fragment:Sp,lights_pars_begin:Ep,lights_toon_fragment:Ap,lights_toon_pars_fragment:bp,lights_phong_fragment:wp,lights_phong_pars_fragment:Rp,lights_physical_fragment:Cp,lights_physical_pars_fragment:Pp,lights_fragment_begin:Ip,lights_fragment_maps:kp,lights_fragment_end:Lp,logdepthbuf_fragment:Dp,logdepthbuf_pars_fragment:Up,logdepthbuf_pars_vertex:Np,logdepthbuf_vertex:zp,map_fragment:Fp,map_pars_fragment:Op,map_particle_fragment:Bp,map_particle_pars_fragment:Gp,metalnessmap_fragment:Vp,metalnessmap_pars_fragment:Hp,morphinstance_vertex:Wp,morphcolor_vertex:Xp,morphnormal_vertex:Yp,morphtarget_pars_vertex:Kp,morphtarget_vertex:qp,normal_fragment_begin:jp,normal_fragment_maps:Zp,normal_pars_fragment:$p,normal_pars_vertex:Jp,normal_vertex:Qp,normalmap_pars_fragment:tm,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:nm,clearcoat_pars_fragment:im,iridescence_pars_fragment:sm,opaque_fragment:rm,packing:am,premultiplied_alpha_fragment:om,project_vertex:cm,dithering_fragment:lm,dithering_pars_fragment:um,roughnessmap_fragment:hm,roughnessmap_pars_fragment:fm,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:pm,shadowmap_vertex:mm,shadowmask_pars_fragment:gm,skinbase_vertex:_m,skinning_pars_vertex:vm,skinning_vertex:xm,skinnormal_vertex:ym,specularmap_fragment:Mm,specularmap_pars_fragment:Sm,tonemapping_fragment:Em,tonemapping_pars_fragment:Tm,transmission_fragment:Am,transmission_pars_fragment:bm,uv_pars_fragment:wm,uv_pars_vertex:Rm,uv_vertex:Cm,worldpos_vertex:Pm,background_vert:Im,background_frag:km,backgroundCube_vert:Lm,backgroundCube_frag:Dm,cube_vert:Um,cube_frag:Nm,depth_vert:zm,depth_frag:Fm,distanceRGBA_vert:Om,distanceRGBA_frag:Bm,equirect_vert:Gm,equirect_frag:Vm,linedashed_vert:Hm,linedashed_frag:Wm,meshbasic_vert:Xm,meshbasic_frag:Ym,meshlambert_vert:Km,meshlambert_frag:qm,meshmatcap_vert:jm,meshmatcap_frag:Zm,meshnormal_vert:$m,meshnormal_frag:Jm,meshphong_vert:Qm,meshphong_frag:t0,meshphysical_vert:e0,meshphysical_frag:n0,meshtoon_vert:i0,meshtoon_frag:s0,points_vert:r0,points_frag:a0,shadow_vert:o0,shadow_frag:c0,sprite_vert:l0,sprite_frag:u0},lt={common:{diffuse:{value:new Ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},envMapRotation:{value:new Bt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Ut(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Cn={basic:{uniforms:Ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Ve([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ut(0)},specular:{value:new Ut(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Ve([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Ve([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Ut(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Ve([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Ve([lt.points,lt.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Ve([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Ve([lt.common,lt.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Ve([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Ve([lt.sprite,lt.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Bt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Ve([lt.common,lt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Ve([lt.lights,lt.fog,{color:{value:new Ut(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};Cn.physical={uniforms:Ve([Cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Ut(0)},specularColor:{value:new Ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};const Fr={r:0,b:0,g:0},Pi=new zn,h0=new It;function f0(s,t,e,n,i,r,a){const o=new Ut(0);let c=r===!0?0:1,l,u,h=null,f=0,d=null;function m(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function _(y){let x=!1;const v=m(y);v===null?p(o,c):v&&v.isColor&&(p(v,1),x=!0);const R=s.xr.getEnvironmentBlendMode();R==="additive"?n.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,x){const v=m(x);v&&(v.isCubeTexture||v.mapping===Pa)?(u===void 0&&(u=new fe(new Us(1,1,1),new qe({name:"BackgroundCubeMaterial",uniforms:Is(Cn.backgroundCube.uniforms),vertexShader:Cn.backgroundCube.vertexShader,fragmentShader:Cn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,C,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Pi.copy(x.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(h0.makeRotationFromEuler(Pi)),u.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ae,(h!==v||f!==v.version||d!==s.toneMapping)&&(u.material.needsUpdate=!0,h=v,f=v.version,d=s.toneMapping),u.layers.enableAll(),y.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new fe(new _r(2,2),new qe({name:"BackgroundMaterial",uniforms:Is(Cn.background.uniforms),vertexShader:Cn.background.vertexShader,fragmentShader:Cn.background.fragmentShader,side:Dn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,l.material.toneMapped=Zt.getTransfer(v.colorSpace)!==ae,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||f!==v.version||d!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,f=v.version,d=s.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function p(y,x){y.getRGB(Fr,dh(s)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),c=x,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(y){c=y,p(o,c)},render:_,addToRenderList:g}}function d0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,a=!1;function o(S,b,D,L,B){let H=!1;const O=h(L,D,b);r!==O&&(r=O,l(r.object)),H=d(S,L,D,B),H&&m(S,L,D,B),B!==null&&t.update(B,s.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,v(S,b,D,L),B!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,b,D){const L=D.wireframe===!0;let B=n[S.id];B===void 0&&(B={},n[S.id]=B);let H=B[b.id];H===void 0&&(H={},B[b.id]=H);let O=H[L];return O===void 0&&(O=f(c()),H[L]=O),O}function f(S){const b=[],D=[],L=[];for(let B=0;B<e;B++)b[B]=0,D[B]=0,L[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:D,attributeDivisors:L,object:S,attributes:{},index:null}}function d(S,b,D,L){const B=r.attributes,H=b.attributes;let O=0;const J=D.getAttributes();for(const K in J)if(J[K].location>=0){const ht=B[K];let yt=H[K];if(yt===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(yt=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(yt=S.instanceColor)),ht===void 0||ht.attribute!==yt||yt&&ht.data!==yt.data)return!0;O++}return r.attributesNum!==O||r.index!==L}function m(S,b,D,L){const B={},H=b.attributes;let O=0;const J=D.getAttributes();for(const K in J)if(J[K].location>=0){let ht=H[K];ht===void 0&&(K==="instanceMatrix"&&S.instanceMatrix&&(ht=S.instanceMatrix),K==="instanceColor"&&S.instanceColor&&(ht=S.instanceColor));const yt={};yt.attribute=ht,ht&&ht.data&&(yt.data=ht.data),B[K]=yt,O++}r.attributes=B,r.attributesNum=O,r.index=L}function _(){const S=r.newAttributes;for(let b=0,D=S.length;b<D;b++)S[b]=0}function g(S){p(S,0)}function p(S,b){const D=r.newAttributes,L=r.enabledAttributes,B=r.attributeDivisors;D[S]=1,L[S]===0&&(s.enableVertexAttribArray(S),L[S]=1),B[S]!==b&&(s.vertexAttribDivisor(S,b),B[S]=b)}function y(){const S=r.newAttributes,b=r.enabledAttributes;for(let D=0,L=b.length;D<L;D++)b[D]!==S[D]&&(s.disableVertexAttribArray(D),b[D]=0)}function x(S,b,D,L,B,H,O){O===!0?s.vertexAttribIPointer(S,b,D,B,H):s.vertexAttribPointer(S,b,D,L,B,H)}function v(S,b,D,L){_();const B=L.attributes,H=D.getAttributes(),O=b.defaultAttributeValues;for(const J in H){const K=H[J];if(K.location>=0){let rt=B[J];if(rt===void 0&&(J==="instanceMatrix"&&S.instanceMatrix&&(rt=S.instanceMatrix),J==="instanceColor"&&S.instanceColor&&(rt=S.instanceColor)),rt!==void 0){const ht=rt.normalized,yt=rt.itemSize,Lt=t.get(rt);if(Lt===void 0)continue;const Jt=Lt.buffer,j=Lt.type,nt=Lt.bytesPerElement,Q=j===s.INT||j===s.UNSIGNED_INT||rt.gpuType===bc;if(rt.isInterleavedBufferAttribute){const et=rt.data,ct=et.stride,St=rt.offset;if(et.isInstancedInterleavedBuffer){for(let Et=0;Et<K.locationSize;Et++)p(K.location+Et,et.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Et=0;Et<K.locationSize;Et++)g(K.location+Et);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let Et=0;Et<K.locationSize;Et++)x(K.location+Et,yt/K.locationSize,j,ht,ct*nt,(St+yt/K.locationSize*Et)*nt,Q)}else{if(rt.isInstancedBufferAttribute){for(let et=0;et<K.locationSize;et++)p(K.location+et,rt.meshPerAttribute);S.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let et=0;et<K.locationSize;et++)g(K.location+et);s.bindBuffer(s.ARRAY_BUFFER,Jt);for(let et=0;et<K.locationSize;et++)x(K.location+et,yt/K.locationSize,j,ht,yt*nt,yt/K.locationSize*et*nt,Q)}}else if(O!==void 0){const ht=O[J];if(ht!==void 0)switch(ht.length){case 2:s.vertexAttrib2fv(K.location,ht);break;case 3:s.vertexAttrib3fv(K.location,ht);break;case 4:s.vertexAttrib4fv(K.location,ht);break;default:s.vertexAttrib1fv(K.location,ht)}}}}y()}function R(){I();for(const S in n){const b=n[S];for(const D in b){const L=b[D];for(const B in L)u(L[B].object),delete L[B];delete b[D]}delete n[S]}}function C(S){if(n[S.id]===void 0)return;const b=n[S.id];for(const D in b){const L=b[D];for(const B in L)u(L[B].object),delete L[B];delete b[D]}delete n[S.id]}function P(S){for(const b in n){const D=n[b];if(D[S.id]===void 0)continue;const L=D[S.id];for(const B in L)u(L[B].object),delete L[B];delete D[S.id]}}function I(){T(),a=!0,r!==i&&(r=i,l(r.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:T,dispose:R,releaseStatesOfGeometry:C,releaseStatesOfProgram:P,initAttributes:_,enableAttribute:g,disableUnusedAttributes:y}}function p0(s,t,e){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let d=0;for(let m=0;m<h;m++)d+=u[m];e.update(d,n,1)}function c(l,u,h,f){if(h===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],u[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*f[_];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function m0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const P=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(P){return!(P!==nn&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(P){const I=P===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Un&&n.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==Mn&&!I)}function c(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),x=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),R=m>0,C=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:y,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:R,maxSamples:C}}function g0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Ni,o=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const d=h.length!==0||f||n!==0||i;return i=f,n=h.length,d},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,d){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{const y=r?0:n,x=y*4;let v=p.clippingState||null;c.value=v,v=u(m,f,x,d);for(let R=0;R!==x;++R)v[R]=e[R];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,f,d,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=d+_*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=d;x!==_;++x,v+=4)a.copy(h[x]).applyMatrix4(y,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function _0(s){let t=new WeakMap;function e(a,o){return o===Go?a.mapping=bs:o===Vo&&(a.mapping=ws),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===Go||o===Vo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Rd(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class La extends Uc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const _s=4,kl=[.125,.215,.35,.446,.526,.582],Oi=20,ao=new La,Ll=new Ut;let oo=null,co=0,lo=0,uo=!1;const zi=(1+Math.sqrt(5))/2,us=1/zi,Dl=[new k(-zi,us,0),new k(zi,us,0),new k(-us,0,zi),new k(us,0,zi),new k(0,zi,-us),new k(0,zi,us),new k(-1,1,-1),new k(1,1,-1),new k(-1,1,1),new k(1,1,1)];class Ul{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){oo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oo,co,lo),this._renderer.xr.enabled=uo,t.scissorTest=!1,Or(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===bs||t.mapping===ws?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ce,minFilter:Ce,generateMipmaps:!1,type:qi,format:nn,colorSpace:Xe,depthBuffer:!1},i=Nl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Nl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=v0(r)),this._blurMaterial=x0(r,t,e)}return i}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,ao)}_sceneToCubeUV(t,e,n,i){const o=new He(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(Ll),u.toneMapping=Ei,u.autoClear=!1;const d=new Gi({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),m=new fe(new Us,d);let _=!1;const g=t.background;g?g.isColor&&(d.color.copy(g),t.background=null,_=!0):(d.color.copy(Ll),_=!0);for(let p=0;p<6;p++){const y=p%3;y===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):y===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const x=this._cubeSize;Or(i,y*x,p>2?x:0,x,x),u.setRenderTarget(i),_&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===bs||t.mapping===ws;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zl());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Or(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,ao)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Dl[(i-r-1)%Dl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new fe(this._lodPlanes[i],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Oi-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):Oi;g>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Oi}`);const p=[];let y=0;for(let P=0;P<Oi;++P){const I=P/_,T=Math.exp(-I*I/2);p.push(T),P===0?y+=T:P<g&&(y+=2*T)}for(let P=0;P<p.length;P++)p[P]=p[P]/y;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:x}=this;f.dTheta.value=m,f.mipInt.value=x-n;const v=this._sizeLods[i],R=3*v*(i>x-_s?i-x+_s:0),C=4*(this._cubeSize-v);Or(e,R,C,3*v,2*v),c.setRenderTarget(e),c.render(h,ao)}}function v0(s){const t=[],e=[],n=[];let i=s;const r=s-_s+1+kl.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-_s?c=kl[a-s+_s-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],d=6,m=6,_=3,g=2,p=1,y=new Float32Array(_*m*d),x=new Float32Array(g*m*d),v=new Float32Array(p*m*d);for(let C=0;C<d;C++){const P=C%3*2/3-1,I=C>2?0:-1,T=[P,I,0,P+2/3,I,0,P+2/3,I+1,0,P,I,0,P+2/3,I+1,0,P,I+1,0];y.set(T,_*m*C),x.set(f,g*m*C);const S=[C,C,C,C,C,C];v.set(S,p*m*C)}const R=new Be;R.setAttribute("position",new _e(y,_)),R.setAttribute("uv",new _e(x,g)),R.setAttribute("faceIndex",new _e(v,p)),t.push(R),i>_s&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Nl(s,t,e){const n=new Nn(s,t,e);return n.texture.mapping=Pa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Or(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function x0(s,t,e){const n=new Float32Array(Oi),i=new k(0,1,0);return new qe({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function zl(){return new qe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zc(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Fl(){return new qe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function zc(){return`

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
	`}function y0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===Go||c===Vo,u=c===bs||c===ws;if(l||u){let h=t.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Ul(s)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const d=o.image;return l&&d&&d.height>0||u&&d&&i(d)?(e===null&&(e=new Ul(s)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function M0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&sr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function S0(s,t,e,n){const i={},r=new WeakMap;function a(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const m in f.attributes)t.remove(f.attributes[m]);for(const m in f.morphAttributes){const _=f.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}f.removeEventListener("dispose",a),delete i[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(h,f){return i[f.id]===!0||(f.addEventListener("dispose",a),i[f.id]=!0,e.memory.geometries++),f}function c(h){const f=h.attributes;for(const m in f)t.update(f[m],s.ARRAY_BUFFER);const d=h.morphAttributes;for(const m in d){const _=d[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],s.ARRAY_BUFFER)}}function l(h){const f=[],d=h.index,m=h.attributes.position;let _=0;if(d!==null){const y=d.array;_=d.version;for(let x=0,v=y.length;x<v;x+=3){const R=y[x+0],C=y[x+1],P=y[x+2];f.push(R,C,C,P,P,R)}}else if(m!==void 0){const y=m.array;_=m.version;for(let x=0,v=y.length/3-1;x<v;x+=3){const R=x+0,C=x+1,P=x+2;f.push(R,C,C,P,P,R)}}else return;const g=new(ah(f)?fh:hh)(f,1);g.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const f=r.get(h);if(f){const d=h.index;d!==null&&f.version<d.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function E0(s,t,e){let n;function i(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){s.drawElements(n,d,r,f*a),e.update(d,n,1)}function l(f,d,m){m!==0&&(s.drawElementsInstanced(n,d,r,f*a,m),e.update(d,n,m))}function u(f,d,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];e.update(g,n,1)}function h(f,d,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,_,0,m);let p=0;for(let y=0;y<m;y++)p+=d[y]*_[y];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function T0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function A0(s,t,e){const n=new WeakMap,i=new Gt;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=n.get(o);if(f===void 0||f.count!==h){let T=function(){P.dispose(),n.delete(o),o.removeEventListener("dispose",T)};f!==void 0&&f.texture.dispose();const d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;d===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const C=new Float32Array(v*R*4*h),P=new ch(C,v,R,h);P.type=Mn,P.needsUpdate=!0;const I=x*4;for(let S=0;S<h;S++){const b=g[S],D=p[S],L=y[S],B=v*R*4*S;for(let H=0;H<b.count;H++){const O=H*I;d===!0&&(i.fromBufferAttribute(b,H),C[B+O+0]=i.x,C[B+O+1]=i.y,C[B+O+2]=i.z,C[B+O+3]=0),m===!0&&(i.fromBufferAttribute(D,H),C[B+O+4]=i.x,C[B+O+5]=i.y,C[B+O+6]=i.z,C[B+O+7]=0),_===!0&&(i.fromBufferAttribute(L,H),C[B+O+8]=i.x,C[B+O+9]=i.y,C[B+O+10]=i.z,C[B+O+11]=L.itemSize===4?i.w:1)}}f={count:h,texture:P,size:new qt(v,R)},n.set(o,f),o.addEventListener("dispose",T)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<l.length;_++)d+=l[_];const m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function b0(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(i.get(h)!==l&&(t.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return h}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class Fc extends Ie{constructor(t,e,n,i,r,a,o,c,l,u=Ms){if(u!==Ms&&u!==Cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Ms&&(n=Ki),n===void 0&&u===Cs&&(n=Rs),super(null,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Oe,this.minFilter=c!==void 0?c:Oe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const gh=new Ie,Ol=new Fc(1,1),_h=new ch,vh=new fd,xh=new ph,Bl=[],Gl=[],Vl=new Float32Array(16),Hl=new Float32Array(9),Wl=new Float32Array(4);function Ns(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Bl[i];if(r===void 0&&(r=new Float32Array(i),Bl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Ae(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function be(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Da(s,t){let e=Gl[t];e===void 0&&(e=new Int32Array(t),Gl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function w0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2fv(this.addr,t),be(e,t)}}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ae(e,t))return;s.uniform3fv(this.addr,t),be(e,t)}}function P0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4fv(this.addr,t),be(e,t)}}function I0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),be(e,t)}else{if(Ae(e,n))return;Wl.set(n),s.uniformMatrix2fv(this.addr,!1,Wl),be(e,n)}}function k0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),be(e,t)}else{if(Ae(e,n))return;Hl.set(n),s.uniformMatrix3fv(this.addr,!1,Hl),be(e,n)}}function L0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ae(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),be(e,t)}else{if(Ae(e,n))return;Vl.set(n),s.uniformMatrix4fv(this.addr,!1,Vl),be(e,n)}}function D0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function U0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2iv(this.addr,t),be(e,t)}}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3iv(this.addr,t),be(e,t)}}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4iv(this.addr,t),be(e,t)}}function F0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function O0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ae(e,t))return;s.uniform2uiv(this.addr,t),be(e,t)}}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ae(e,t))return;s.uniform3uiv(this.addr,t),be(e,t)}}function G0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ae(e,t))return;s.uniform4uiv(this.addr,t),be(e,t)}}function V0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Ol.compareFunction=rh,r=Ol):r=gh,e.setTexture2D(t||r,i)}function H0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vh,i)}function W0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xh,i)}function X0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||_h,i)}function Y0(s){switch(s){case 5126:return w0;case 35664:return R0;case 35665:return C0;case 35666:return P0;case 35674:return I0;case 35675:return k0;case 35676:return L0;case 5124:case 35670:return D0;case 35667:case 35671:return U0;case 35668:case 35672:return N0;case 35669:case 35673:return z0;case 5125:return F0;case 36294:return O0;case 36295:return B0;case 36296:return G0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return W0;case 36289:case 36303:case 36311:case 36292:return X0}}function K0(s,t){s.uniform1fv(this.addr,t)}function q0(s,t){const e=Ns(t,this.size,2);s.uniform2fv(this.addr,e)}function j0(s,t){const e=Ns(t,this.size,3);s.uniform3fv(this.addr,e)}function Z0(s,t){const e=Ns(t,this.size,4);s.uniform4fv(this.addr,e)}function $0(s,t){const e=Ns(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function J0(s,t){const e=Ns(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Q0(s,t){const e=Ns(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function tg(s,t){s.uniform1iv(this.addr,t)}function eg(s,t){s.uniform2iv(this.addr,t)}function ng(s,t){s.uniform3iv(this.addr,t)}function ig(s,t){s.uniform4iv(this.addr,t)}function sg(s,t){s.uniform1uiv(this.addr,t)}function rg(s,t){s.uniform2uiv(this.addr,t)}function ag(s,t){s.uniform3uiv(this.addr,t)}function og(s,t){s.uniform4uiv(this.addr,t)}function cg(s,t,e){const n=this.cache,i=t.length,r=Da(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||gh,r[a])}function lg(s,t,e){const n=this.cache,i=t.length,r=Da(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||vh,r[a])}function ug(s,t,e){const n=this.cache,i=t.length,r=Da(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||xh,r[a])}function hg(s,t,e){const n=this.cache,i=t.length,r=Da(e,i);Ae(n,r)||(s.uniform1iv(this.addr,r),be(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||_h,r[a])}function fg(s){switch(s){case 5126:return K0;case 35664:return q0;case 35665:return j0;case 35666:return Z0;case 35674:return $0;case 35675:return J0;case 35676:return Q0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return cg;case 35679:case 36299:case 36307:return lg;case 35680:case 36300:case 36308:case 36293:return ug;case 36289:case 36303:case 36311:case 36292:return hg}}class dg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Y0(e.type)}}class pg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=fg(e.type)}}class mg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const ho=/(\w+)(\])?(\[|\.)?/g;function Xl(s,t){s.seq.push(t),s.map[t.id]=t}function gg(s,t,e){const n=s.name,i=n.length;for(ho.lastIndex=0;;){const r=ho.exec(n),a=ho.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Xl(e,l===void 0?new dg(o,s,t):new pg(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new mg(o),Xl(e,h)),e=h}}}class da{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);gg(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Yl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const _g=37297;let vg=0;function xg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const Kl=new Bt;function yg(s){Zt._getMatrix(Kl,Zt.workingColorSpace,s);const t=`mat3( ${Kl.elements.map(e=>e.toFixed(4))} )`;switch(Zt.getTransfer(s)){case Ia:return[t,"LinearTransferOETF"];case ae:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function ql(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+xg(s.getShaderSource(t),a)}else return i}function Mg(s,t){const e=yg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sg(s,t){let e;switch(t){case yf:e="Linear";break;case Mf:e="Reinhard";break;case Sf:e="Cineon";break;case Ef:e="ACESFilmic";break;case Af:e="AgX";break;case bf:e="Neutral";break;case Tf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Br=new k;function Eg(){Zt.getLuminanceCoefficients(Br);const s=Br.x.toFixed(4),t=Br.y.toFixed(4),e=Br.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rr).join(`
`)}function Ag(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function bg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function rr(s){return s!==""}function jl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Zl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const wg=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(s){return s.replace(wg,Cg)}const Rg=new Map;function Cg(s,t){let e=Ht[t];if(e===void 0){const n=Rg.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}const Pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $l(s){return s.replace(Pg,Ig)}function Ig(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Jl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function kg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Ac?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===nf?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Lg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case bs:case ws:t="ENVMAP_TYPE_CUBE";break;case Pa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Dg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===ws&&(t="ENVMAP_MODE_REFRACTION"),t}function Ug(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Wu:t="ENVMAP_BLENDING_MULTIPLY";break;case vf:t="ENVMAP_BLENDING_MIX";break;case xf:t="ENVMAP_BLENDING_ADD";break}return t}function Ng(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function zg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=kg(e),l=Lg(e),u=Dg(e),h=Ug(e),f=Ng(e),d=Tg(e),m=Ag(r),_=i.createProgram();let g,p,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(rr).join(`
`),p.length>0&&(p+=`
`)):(g=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rr).join(`
`),p=[Jl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ei?"#define TONE_MAPPING":"",e.toneMapping!==Ei?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Ei?Sg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Mg("linearToOutputTexel",e.outputColorSpace),Eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(rr).join(`
`)),a=_c(a),a=jl(a,e),a=Zl(a,e),o=_c(o),o=jl(o,e),o=Zl(o,e),a=$l(a),o=$l(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===va?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===va?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=y+g+a,v=y+p+o,R=Yl(i,i.VERTEX_SHADER,x),C=Yl(i,i.FRAGMENT_SHADER,v);i.attachShader(_,R),i.attachShader(_,C),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function P(b){if(s.debug.checkShaderErrors){const D=i.getProgramInfoLog(_).trim(),L=i.getShaderInfoLog(R).trim(),B=i.getShaderInfoLog(C).trim();let H=!0,O=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,R,C);else{const J=ql(i,R,"vertex"),K=ql(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+D+`
`+J+`
`+K)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(L===""||B==="")&&(O=!1);O&&(b.diagnostics={runnable:H,programLog:D,vertexShader:{log:L,prefix:g},fragmentShader:{log:B,prefix:p}})}i.deleteShader(R),i.deleteShader(C),I=new da(i,_),T=bg(i,_)}let I;this.getUniforms=function(){return I===void 0&&P(this),I};let T;this.getAttributes=function(){return T===void 0&&P(this),T};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,_g)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=vg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=R,this.fragmentShader=C,this}let Fg=0;class Og{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Bg(t),e.set(t,n)),n}}class Bg{constructor(t){this.id=Fg++,this.code=t,this.usedTimes=0}}function Gg(s,t,e,n,i,r,a){const o=new lh,c=new Og,l=new Set,u=[],h=i.logarithmicDepthBuffer,f=i.vertexTextures;let d=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(T){return l.add(T),T===0?"uv":`uv${T}`}function g(T,S,b,D,L){const B=D.fog,H=L.geometry,O=T.isMeshStandardMaterial?D.environment:null,J=(T.isMeshStandardMaterial?e:t).get(T.envMap||O),K=J&&J.mapping===Pa?J.image.height:null,rt=m[T.type];T.precision!==null&&(d=i.getMaxPrecision(T.precision),d!==T.precision&&console.warn("THREE.WebGLProgram.getParameters:",T.precision,"not supported, using",d,"instead."));const ht=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,yt=ht!==void 0?ht.length:0;let Lt=0;H.morphAttributes.position!==void 0&&(Lt=1),H.morphAttributes.normal!==void 0&&(Lt=2),H.morphAttributes.color!==void 0&&(Lt=3);let Jt,j,nt,Q;if(rt){const ie=Cn[rt];Jt=ie.vertexShader,j=ie.fragmentShader}else Jt=T.vertexShader,j=T.fragmentShader,c.update(T),nt=c.getVertexShaderID(T),Q=c.getFragmentShaderID(T);const et=s.getRenderTarget(),ct=s.state.buffers.depth.getReversed(),St=L.isInstancedMesh===!0,Et=L.isBatchedMesh===!0,Wt=!!T.map,Tt=!!T.matcap,zt=!!J,U=!!T.aoMap,Ee=!!T.lightMap,Nt=!!T.bumpMap,Xt=!!T.normalMap,Rt=!!T.displacementMap,re=!!T.emissiveMap,Z=!!T.metalnessMap,w=!!T.roughnessMap,M=T.anisotropy>0,G=T.clearcoat>0,$=T.dispersion>0,Y=T.iridescence>0,V=T.sheen>0,_t=T.transmission>0,ot=M&&!!T.anisotropyMap,dt=G&&!!T.clearcoatMap,Yt=G&&!!T.clearcoatNormalMap,it=G&&!!T.clearcoatRoughnessMap,st=Y&&!!T.iridescenceMap,xt=Y&&!!T.iridescenceThicknessMap,Pt=V&&!!T.sheenColorMap,vt=V&&!!T.sheenRoughnessMap,$t=!!T.specularMap,Vt=!!T.specularColorMap,le=!!T.specularIntensityMap,N=_t&&!!T.transmissionMap,ft=_t&&!!T.thicknessMap,q=!!T.gradientMap,tt=!!T.alphaMap,gt=T.alphaTest>0,pt=!!T.alphaHash,Ft=!!T.extensions;let xe=Ei;T.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(xe=s.toneMapping);const Ue={shaderID:rt,shaderType:T.type,shaderName:T.name,vertexShader:Jt,fragmentShader:j,defines:T.defines,customVertexShaderID:nt,customFragmentShaderID:Q,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:d,batching:Et,batchingColor:Et&&L._colorsTexture!==null,instancing:St,instancingColor:St&&L.instanceColor!==null,instancingMorph:St&&L.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:et===null?s.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Xe,alphaToCoverage:!!T.alphaToCoverage,map:Wt,matcap:Tt,envMap:zt,envMapMode:zt&&J.mapping,envMapCubeUVHeight:K,aoMap:U,lightMap:Ee,bumpMap:Nt,normalMap:Xt,displacementMap:f&&Rt,emissiveMap:re,normalMapObjectSpace:Xt&&T.normalMapType===Df,normalMapTangentSpace:Xt&&T.normalMapType===sh,metalnessMap:Z,roughnessMap:w,anisotropy:M,anisotropyMap:ot,clearcoat:G,clearcoatMap:dt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:it,dispersion:$,iridescence:Y,iridescenceMap:st,iridescenceThicknessMap:xt,sheen:V,sheenColorMap:Pt,sheenRoughnessMap:vt,specularMap:$t,specularColorMap:Vt,specularIntensityMap:le,transmission:_t,transmissionMap:N,thicknessMap:ft,gradientMap:q,opaque:T.transparent===!1&&T.blending===ys&&T.alphaToCoverage===!1,alphaMap:tt,alphaTest:gt,alphaHash:pt,combine:T.combine,mapUv:Wt&&_(T.map.channel),aoMapUv:U&&_(T.aoMap.channel),lightMapUv:Ee&&_(T.lightMap.channel),bumpMapUv:Nt&&_(T.bumpMap.channel),normalMapUv:Xt&&_(T.normalMap.channel),displacementMapUv:Rt&&_(T.displacementMap.channel),emissiveMapUv:re&&_(T.emissiveMap.channel),metalnessMapUv:Z&&_(T.metalnessMap.channel),roughnessMapUv:w&&_(T.roughnessMap.channel),anisotropyMapUv:ot&&_(T.anisotropyMap.channel),clearcoatMapUv:dt&&_(T.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&_(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&_(T.clearcoatRoughnessMap.channel),iridescenceMapUv:st&&_(T.iridescenceMap.channel),iridescenceThicknessMapUv:xt&&_(T.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&_(T.sheenColorMap.channel),sheenRoughnessMapUv:vt&&_(T.sheenRoughnessMap.channel),specularMapUv:$t&&_(T.specularMap.channel),specularColorMapUv:Vt&&_(T.specularColorMap.channel),specularIntensityMapUv:le&&_(T.specularIntensityMap.channel),transmissionMapUv:N&&_(T.transmissionMap.channel),thicknessMapUv:ft&&_(T.thicknessMap.channel),alphaMapUv:tt&&_(T.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(Xt||M),vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!H.attributes.uv&&(Wt||tt),fog:!!B,useFog:T.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:T.flatShading===!0,sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ct,skinning:L.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Lt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:T.dithering,shadowMapEnabled:s.shadowMap.enabled&&b.length>0,shadowMapType:s.shadowMap.type,toneMapping:xe,decodeVideoTexture:Wt&&T.map.isVideoTexture===!0&&Zt.getTransfer(T.map.colorSpace)===ae,decodeVideoTextureEmissive:re&&T.emissiveMap.isVideoTexture===!0&&Zt.getTransfer(T.emissiveMap.colorSpace)===ae,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===_n,flipSided:T.side===We,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Ft&&T.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ft&&T.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ue.vertexUv1s=l.has(1),Ue.vertexUv2s=l.has(2),Ue.vertexUv3s=l.has(3),l.clear(),Ue}function p(T){const S=[];if(T.shaderID?S.push(T.shaderID):(S.push(T.customVertexShaderID),S.push(T.customFragmentShaderID)),T.defines!==void 0)for(const b in T.defines)S.push(b),S.push(T.defines[b]);return T.isRawShaderMaterial===!1&&(y(S,T),x(S,T),S.push(s.outputColorSpace)),S.push(T.customProgramCacheKey),S.join()}function y(T,S){T.push(S.precision),T.push(S.outputColorSpace),T.push(S.envMapMode),T.push(S.envMapCubeUVHeight),T.push(S.mapUv),T.push(S.alphaMapUv),T.push(S.lightMapUv),T.push(S.aoMapUv),T.push(S.bumpMapUv),T.push(S.normalMapUv),T.push(S.displacementMapUv),T.push(S.emissiveMapUv),T.push(S.metalnessMapUv),T.push(S.roughnessMapUv),T.push(S.anisotropyMapUv),T.push(S.clearcoatMapUv),T.push(S.clearcoatNormalMapUv),T.push(S.clearcoatRoughnessMapUv),T.push(S.iridescenceMapUv),T.push(S.iridescenceThicknessMapUv),T.push(S.sheenColorMapUv),T.push(S.sheenRoughnessMapUv),T.push(S.specularMapUv),T.push(S.specularColorMapUv),T.push(S.specularIntensityMapUv),T.push(S.transmissionMapUv),T.push(S.thicknessMapUv),T.push(S.combine),T.push(S.fogExp2),T.push(S.sizeAttenuation),T.push(S.morphTargetsCount),T.push(S.morphAttributeCount),T.push(S.numDirLights),T.push(S.numPointLights),T.push(S.numSpotLights),T.push(S.numSpotLightMaps),T.push(S.numHemiLights),T.push(S.numRectAreaLights),T.push(S.numDirLightShadows),T.push(S.numPointLightShadows),T.push(S.numSpotLightShadows),T.push(S.numSpotLightShadowsWithMaps),T.push(S.numLightProbes),T.push(S.shadowMapType),T.push(S.toneMapping),T.push(S.numClippingPlanes),T.push(S.numClipIntersection),T.push(S.depthPacking)}function x(T,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),T.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),T.push(o.mask)}function v(T){const S=m[T.type];let b;if(S){const D=Cn[S];b=Td.clone(D.uniforms)}else b=T.uniforms;return b}function R(T,S){let b;for(let D=0,L=u.length;D<L;D++){const B=u[D];if(B.cacheKey===S){b=B,++b.usedTimes;break}}return b===void 0&&(b=new zg(s,S,T,r),u.push(b)),b}function C(T){if(--T.usedTimes===0){const S=u.indexOf(T);u[S]=u[u.length-1],u.pop(),T.destroy()}}function P(T){c.remove(T)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:R,releaseProgram:C,releaseShaderCache:P,programs:u,dispose:I}}function Vg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Hg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ql(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function tu(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h,f,d,m,_,g){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:f,material:d,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},s[t]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),t++,p}function o(h,f,d,m,_,g){const p=a(h,f,d,m,_,g);d.transmission>0?n.push(p):d.transparent===!0?i.push(p):e.push(p)}function c(h,f,d,m,_,g){const p=a(h,f,d,m,_,g);d.transmission>0?n.unshift(p):d.transparent===!0?i.unshift(p):e.unshift(p)}function l(h,f){e.length>1&&e.sort(h||Hg),n.length>1&&n.sort(f||Ql),i.length>1&&i.sort(f||Ql)}function u(){for(let h=t,f=s.length;h<f;h++){const d=s[h];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:l}}function Wg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new tu,s.set(n,[a])):i>=r.length?(a=new tu,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Xg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Ut};break;case"SpotLight":e={position:new k,direction:new k,color:new Ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Ut,groundColor:new Ut};break;case"RectAreaLight":e={color:new Ut,position:new k,halfWidth:new k,halfHeight:new k};break}return s[t.id]=e,e}}}function Yg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Kg=0;function qg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function jg(s){const t=new Xg,e=Yg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new k);const i=new k,r=new It,a=new It;function o(l){let u=0,h=0,f=0;for(let T=0;T<9;T++)n.probe[T].set(0,0,0);let d=0,m=0,_=0,g=0,p=0,y=0,x=0,v=0,R=0,C=0,P=0;l.sort(qg);for(let T=0,S=l.length;T<S;T++){const b=l[T],D=b.color,L=b.intensity,B=b.distance,H=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)u+=D.r*L,h+=D.g*L,f+=D.b*L;else if(b.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(b.sh.coefficients[O],L);P++}else if(b.isDirectionalLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const J=b.shadow,K=e.get(b);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=H,n.directionalShadowMatrix[d]=b.shadow.matrix,y++}n.directional[d]=O,d++}else if(b.isSpotLight){const O=t.get(b);O.position.setFromMatrixPosition(b.matrixWorld),O.color.copy(D).multiplyScalar(L),O.distance=B,O.coneCos=Math.cos(b.angle),O.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),O.decay=b.decay,n.spot[_]=O;const J=b.shadow;if(b.map&&(n.spotLightMap[R]=b.map,R++,J.updateMatrices(b),b.castShadow&&C++),n.spotLightMatrix[_]=J.matrix,b.castShadow){const K=e.get(b);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=H,v++}_++}else if(b.isRectAreaLight){const O=t.get(b);O.color.copy(D).multiplyScalar(L),O.halfWidth.set(b.width*.5,0,0),O.halfHeight.set(0,b.height*.5,0),n.rectArea[g]=O,g++}else if(b.isPointLight){const O=t.get(b);if(O.color.copy(b.color).multiplyScalar(b.intensity),O.distance=b.distance,O.decay=b.decay,b.castShadow){const J=b.shadow,K=e.get(b);K.shadowIntensity=J.intensity,K.shadowBias=J.bias,K.shadowNormalBias=J.normalBias,K.shadowRadius=J.radius,K.shadowMapSize=J.mapSize,K.shadowCameraNear=J.camera.near,K.shadowCameraFar=J.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=H,n.pointShadowMatrix[m]=b.shadow.matrix,x++}n.point[m]=O,m++}else if(b.isHemisphereLight){const O=t.get(b);O.skyColor.copy(b.color).multiplyScalar(L),O.groundColor.copy(b.groundColor).multiplyScalar(L),n.hemi[p]=O,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;const I=n.hash;(I.directionalLength!==d||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==y||I.numPointShadows!==x||I.numSpotShadows!==v||I.numSpotMaps!==R||I.numLightProbes!==P)&&(n.directional.length=d,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=v+R-C,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=P,I.directionalLength=d,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=y,I.numPointShadows=x,I.numSpotShadows=v,I.numSpotMaps=R,I.numLightProbes=P,n.version=Kg++)}function c(l,u){let h=0,f=0,d=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,y=l.length;p<y;p++){const x=l[p];if(x.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),h++}else if(x.isSpotLight){const v=n.spot[d];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),d++}else if(x.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const v=n.point[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function eu(s){const t=new jg(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Zg(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new eu(s),t.set(i,[o])):r>=a.length?(o=new eu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class $g extends Ln{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Jg extends Ln{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Qg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t_=`uniform sampler2D shadow_pass;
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
}`;function e_(s,t,e){let n=new Nc;const i=new qt,r=new qt,a=new Gt,o=new $g({depthPacking:Lf}),c=new Jg,l={},u=e.maxTextureSize,h={[Dn]:We,[We]:Dn,[_n]:_n},f=new qe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Qg,fragmentShader:t_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const m=new Be;m.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new fe(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ac;let p=this.type;this.render=function(C,P,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const T=s.getRenderTarget(),S=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),D=s.state;D.setBlending(Si),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);const L=p!==Zn&&this.type===Zn,B=p===Zn&&this.type!==Zn;for(let H=0,O=C.length;H<O;H++){const J=C[H],K=J.shadow;if(K===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(K.autoUpdate===!1&&K.needsUpdate===!1)continue;i.copy(K.mapSize);const rt=K.getFrameExtents();if(i.multiply(rt),r.copy(K.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/rt.x),i.x=r.x*rt.x,K.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/rt.y),i.y=r.y*rt.y,K.mapSize.y=r.y)),K.map===null||L===!0||B===!0){const yt=this.type!==Zn?{minFilter:Oe,magFilter:Oe}:{};K.map!==null&&K.map.dispose(),K.map=new Nn(i.x,i.y,yt),K.map.texture.name=J.name+".shadowMap",K.camera.updateProjectionMatrix()}s.setRenderTarget(K.map),s.clear();const ht=K.getViewportCount();for(let yt=0;yt<ht;yt++){const Lt=K.getViewport(yt);a.set(r.x*Lt.x,r.y*Lt.y,r.x*Lt.z,r.y*Lt.w),D.viewport(a),K.updateMatrices(J,yt),n=K.getFrustum(),v(P,I,K.camera,J,this.type)}K.isPointLightShadow!==!0&&this.type===Zn&&y(K,I),K.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(T,S,b)};function y(C,P){const I=t.update(_);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,d.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new Nn(i.x,i.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,s.setRenderTarget(C.mapPass),s.clear(),s.renderBufferDirect(P,null,I,f,_,null),d.uniforms.shadow_pass.value=C.mapPass.texture,d.uniforms.resolution.value=C.mapSize,d.uniforms.radius.value=C.radius,s.setRenderTarget(C.map),s.clear(),s.renderBufferDirect(P,null,I,d,_,null)}function x(C,P,I,T){let S=null;const b=I.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(b!==void 0)S=b;else if(S=I.isPointLight===!0?c:o,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const D=S.uuid,L=P.uuid;let B=l[D];B===void 0&&(B={},l[D]=B);let H=B[L];H===void 0&&(H=S.clone(),B[L]=H,P.addEventListener("dispose",R)),S=H}if(S.visible=P.visible,S.wireframe=P.wireframe,T===Zn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:h[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const D=s.properties.get(S);D.light=I}return S}function v(C,P,I,T,S){if(C.visible===!1)return;if(C.layers.test(P.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&S===Zn)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,C.matrixWorld);const L=t.update(C),B=C.material;if(Array.isArray(B)){const H=L.groups;for(let O=0,J=H.length;O<J;O++){const K=H[O],rt=B[K.materialIndex];if(rt&&rt.visible){const ht=x(C,rt,T,S);C.onBeforeShadow(s,C,P,I,L,ht,K),s.renderBufferDirect(I,null,L,ht,C,K),C.onAfterShadow(s,C,P,I,L,ht,K)}}}else if(B.visible){const H=x(C,B,T,S);C.onBeforeShadow(s,C,P,I,L,H,null),s.renderBufferDirect(I,null,L,H,C,null),C.onAfterShadow(s,C,P,I,L,H,null)}}const D=C.children;for(let L=0,B=D.length;L<B;L++)v(D[L],P,I,T,S)}function R(C){C.target.removeEventListener("dispose",R);for(const I in l){const T=l[I],S=C.target.uuid;S in T&&(T[S].dispose(),delete T[S])}}}const n_={[Do]:Uo,[No]:Oo,[zo]:Bo,[As]:Fo,[Uo]:Do,[Oo]:No,[Bo]:zo,[Fo]:As};function i_(s,t){function e(){let N=!1;const ft=new Gt;let q=null;const tt=new Gt(0,0,0,0);return{setMask:function(gt){q!==gt&&!N&&(s.colorMask(gt,gt,gt,gt),q=gt)},setLocked:function(gt){N=gt},setClear:function(gt,pt,Ft,xe,Ue){Ue===!0&&(gt*=xe,pt*=xe,Ft*=xe),ft.set(gt,pt,Ft,xe),tt.equals(ft)===!1&&(s.clearColor(gt,pt,Ft,xe),tt.copy(ft))},reset:function(){N=!1,q=null,tt.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,q=null,tt=null,gt=null;return{setReversed:function(pt){if(ft!==pt){const Ft=t.get("EXT_clip_control");ft?Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.ZERO_TO_ONE_EXT):Ft.clipControlEXT(Ft.LOWER_LEFT_EXT,Ft.NEGATIVE_ONE_TO_ONE_EXT);const xe=gt;gt=null,this.setClear(xe)}ft=pt},getReversed:function(){return ft},setTest:function(pt){pt?et(s.DEPTH_TEST):ct(s.DEPTH_TEST)},setMask:function(pt){q!==pt&&!N&&(s.depthMask(pt),q=pt)},setFunc:function(pt){if(ft&&(pt=n_[pt]),tt!==pt){switch(pt){case Do:s.depthFunc(s.NEVER);break;case Uo:s.depthFunc(s.ALWAYS);break;case No:s.depthFunc(s.LESS);break;case As:s.depthFunc(s.LEQUAL);break;case zo:s.depthFunc(s.EQUAL);break;case Fo:s.depthFunc(s.GEQUAL);break;case Oo:s.depthFunc(s.GREATER);break;case Bo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}tt=pt}},setLocked:function(pt){N=pt},setClear:function(pt){gt!==pt&&(ft&&(pt=1-pt),s.clearDepth(pt),gt=pt)},reset:function(){N=!1,q=null,tt=null,gt=null,ft=!1}}}function i(){let N=!1,ft=null,q=null,tt=null,gt=null,pt=null,Ft=null,xe=null,Ue=null;return{setTest:function(ie){N||(ie?et(s.STENCIL_TEST):ct(s.STENCIL_TEST))},setMask:function(ie){ft!==ie&&!N&&(s.stencilMask(ie),ft=ie)},setFunc:function(ie,hn,Gn){(q!==ie||tt!==hn||gt!==Gn)&&(s.stencilFunc(ie,hn,Gn),q=ie,tt=hn,gt=Gn)},setOp:function(ie,hn,Gn){(pt!==ie||Ft!==hn||xe!==Gn)&&(s.stencilOp(ie,hn,Gn),pt=ie,Ft=hn,xe=Gn)},setLocked:function(ie){N=ie},setClear:function(ie){Ue!==ie&&(s.clearStencil(ie),Ue=ie)},reset:function(){N=!1,ft=null,q=null,tt=null,gt=null,pt=null,Ft=null,xe=null,Ue=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let u={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,R=null,C=null,P=new Ut(0,0,0),I=0,T=!1,S=null,b=null,D=null,L=null,B=null;const H=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let O=!1,J=0;const K=s.getParameter(s.VERSION);K.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(K)[1]),O=J>=1):K.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(K)[1]),O=J>=2);let rt=null,ht={};const yt=s.getParameter(s.SCISSOR_BOX),Lt=s.getParameter(s.VIEWPORT),Jt=new Gt().fromArray(yt),j=new Gt().fromArray(Lt);function nt(N,ft,q,tt){const gt=new Uint8Array(4),pt=s.createTexture();s.bindTexture(N,pt),s.texParameteri(N,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(N,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ft=0;Ft<q;Ft++)N===s.TEXTURE_3D||N===s.TEXTURE_2D_ARRAY?s.texImage3D(ft,0,s.RGBA,1,1,tt,0,s.RGBA,s.UNSIGNED_BYTE,gt):s.texImage2D(ft+Ft,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,gt);return pt}const Q={};Q[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),Q[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Q[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(s.DEPTH_TEST),a.setFunc(As),Nt(!1),Xt(rl),et(s.CULL_FACE),U(Si);function et(N){u[N]!==!0&&(s.enable(N),u[N]=!0)}function ct(N){u[N]!==!1&&(s.disable(N),u[N]=!1)}function St(N,ft){return h[N]!==ft?(s.bindFramebuffer(N,ft),h[N]=ft,N===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=ft),N===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=ft),!0):!1}function Et(N,ft){let q=d,tt=!1;if(N){q=f.get(ft),q===void 0&&(q=[],f.set(ft,q));const gt=N.textures;if(q.length!==gt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let pt=0,Ft=gt.length;pt<Ft;pt++)q[pt]=s.COLOR_ATTACHMENT0+pt;q.length=gt.length,tt=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,tt=!0);tt&&s.drawBuffers(q)}function Wt(N){return m!==N?(s.useProgram(N),m=N,!0):!1}const Tt={[ti]:s.FUNC_ADD,[sf]:s.FUNC_SUBTRACT,[Hu]:s.FUNC_REVERSE_SUBTRACT};Tt[rf]=s.MIN,Tt[af]=s.MAX;const zt={[aa]:s.ZERO,[xi]:s.ONE,[of]:s.SRC_COLOR,[ma]:s.SRC_ALPHA,[df]:s.SRC_ALPHA_SATURATE,[hf]:s.DST_COLOR,[lf]:s.DST_ALPHA,[cf]:s.ONE_MINUS_SRC_COLOR,[Ts]:s.ONE_MINUS_SRC_ALPHA,[ff]:s.ONE_MINUS_DST_COLOR,[uf]:s.ONE_MINUS_DST_ALPHA,[pf]:s.CONSTANT_COLOR,[mf]:s.ONE_MINUS_CONSTANT_COLOR,[gf]:s.CONSTANT_ALPHA,[_f]:s.ONE_MINUS_CONSTANT_ALPHA};function U(N,ft,q,tt,gt,pt,Ft,xe,Ue,ie){if(N===Si){_===!0&&(ct(s.BLEND),_=!1);return}if(_===!1&&(et(s.BLEND),_=!0),N!==Ca){if(N!==g||ie!==T){if((p!==ti||v!==ti)&&(s.blendEquation(s.FUNC_ADD),p=ti,v=ti),ie)switch(N){case ys:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case al:s.blendFunc(s.ONE,s.ONE);break;case ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case ys:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case al:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case ol:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case cl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,x=null,R=null,C=null,P.set(0,0,0),I=0,g=N,T=ie}return}gt=gt||ft,pt=pt||q,Ft=Ft||tt,(ft!==p||gt!==v)&&(s.blendEquationSeparate(Tt[ft],Tt[gt]),p=ft,v=gt),(q!==y||tt!==x||pt!==R||Ft!==C)&&(s.blendFuncSeparate(zt[q],zt[tt],zt[pt],zt[Ft]),y=q,x=tt,R=pt,C=Ft),(xe.equals(P)===!1||Ue!==I)&&(s.blendColor(xe.r,xe.g,xe.b,Ue),P.copy(xe),I=Ue),g=N,T=!1}function Ee(N,ft){N.side===_n?ct(s.CULL_FACE):et(s.CULL_FACE);let q=N.side===We;ft&&(q=!q),Nt(q),N.blending===ys&&N.transparent===!1?U(Si):U(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);const tt=N.stencilWrite;o.setTest(tt),tt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),re(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?et(s.SAMPLE_ALPHA_TO_COVERAGE):ct(s.SAMPLE_ALPHA_TO_COVERAGE)}function Nt(N){S!==N&&(N?s.frontFace(s.CW):s.frontFace(s.CCW),S=N)}function Xt(N){N!==tf?(et(s.CULL_FACE),N!==b&&(N===rl?s.cullFace(s.BACK):N===ef?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ct(s.CULL_FACE),b=N}function Rt(N){N!==D&&(O&&s.lineWidth(N),D=N)}function re(N,ft,q){N?(et(s.POLYGON_OFFSET_FILL),(L!==ft||B!==q)&&(s.polygonOffset(ft,q),L=ft,B=q)):ct(s.POLYGON_OFFSET_FILL)}function Z(N){N?et(s.SCISSOR_TEST):ct(s.SCISSOR_TEST)}function w(N){N===void 0&&(N=s.TEXTURE0+H-1),rt!==N&&(s.activeTexture(N),rt=N)}function M(N,ft,q){q===void 0&&(rt===null?q=s.TEXTURE0+H-1:q=rt);let tt=ht[q];tt===void 0&&(tt={type:void 0,texture:void 0},ht[q]=tt),(tt.type!==N||tt.texture!==ft)&&(rt!==q&&(s.activeTexture(q),rt=q),s.bindTexture(N,ft||Q[N]),tt.type=N,tt.texture=ft)}function G(){const N=ht[rt];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Y(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function V(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _t(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Yt(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function st(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xt(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Pt(N){Jt.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),Jt.copy(N))}function vt(N){j.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),j.copy(N))}function $t(N,ft){let q=l.get(ft);q===void 0&&(q=new WeakMap,l.set(ft,q));let tt=q.get(N);tt===void 0&&(tt=s.getUniformBlockIndex(ft,N.name),q.set(N,tt))}function Vt(N,ft){const tt=l.get(ft).get(N);c.get(ft)!==tt&&(s.uniformBlockBinding(ft,tt,N.__bindingPointIndex),c.set(ft,tt))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},rt=null,ht={},h={},f=new WeakMap,d=[],m=null,_=!1,g=null,p=null,y=null,x=null,v=null,R=null,C=null,P=new Ut(0,0,0),I=0,T=!1,S=null,b=null,D=null,L=null,B=null,Jt.set(0,0,s.canvas.width,s.canvas.height),j.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:ct,bindFramebuffer:St,drawBuffers:Et,useProgram:Wt,setBlending:U,setMaterial:Ee,setFlipSided:Nt,setCullFace:Xt,setLineWidth:Rt,setPolygonOffset:re,setScissorTest:Z,activeTexture:w,bindTexture:M,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:Y,texImage2D:st,texImage3D:xt,updateUBOMapping:$t,uniformBlockBinding:Vt,texStorage2D:Yt,texStorage3D:it,texSubImage2D:V,texSubImage3D:_t,compressedTexSubImage2D:ot,compressedTexSubImage3D:dt,scissor:Pt,viewport:vt,reset:le}}function nu(s,t,e,n){const i=s_(n);switch(e){case Zu:return s*t;case Ju:return s*t;case Qu:return s*t*2;case Cc:return s*t/i.components*i.byteLength;case Pc:return s*t/i.components*i.byteLength;case th:return s*t*2/i.components*i.byteLength;case Ic:return s*t*2/i.components*i.byteLength;case $u:return s*t*3/i.components*i.byteLength;case nn:return s*t*4/i.components*i.byteLength;case kc:return s*t*4/i.components*i.byteLength;case ca:case la:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ua:case ha:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wo:case Yo:return Math.max(s,16)*Math.max(t,8)/4;case Ho:case Xo:return Math.max(s,8)*Math.max(t,8)/2;case Ko:case qo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case jo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Zo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $o:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Jo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Qo:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case tc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ec:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case nc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case ic:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case sc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case rc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case cc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case lc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fa:case uc:case hc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case eh:case fc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case dc:case pc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function s_(s){switch(s){case Un:case Ku:return{byteLength:1,components:1};case ur:case qu:case qi:return{byteLength:2,components:1};case wc:case Rc:return{byteLength:2,components:4};case Ki:case bc:case Mn:return{byteLength:4,components:1};case ju:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function r_(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,u=new WeakMap;let h;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,M){return d?new OffscreenCanvas(w,M):pr("canvas")}function _(w,M,G){let $=1;const Y=Z(w);if((Y.width>G||Y.height>G)&&($=G/Math.max(Y.width,Y.height)),$<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const V=Math.floor($*Y.width),_t=Math.floor($*Y.height);h===void 0&&(h=m(V,_t));const ot=M?m(V,_t):h;return ot.width=V,ot.height=_t,ot.getContext("2d").drawImage(w,0,0,V,_t),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+V+"x"+_t+")."),ot}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),w;return w}function g(w){return w.generateMipmaps}function p(w){s.generateMipmap(w)}function y(w){return w.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?s.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(w,M,G,$,Y=!1){if(w!==null){if(s[w]!==void 0)return s[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let V=M;if(M===s.RED&&(G===s.FLOAT&&(V=s.R32F),G===s.HALF_FLOAT&&(V=s.R16F),G===s.UNSIGNED_BYTE&&(V=s.R8)),M===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(V=s.R8UI),G===s.UNSIGNED_SHORT&&(V=s.R16UI),G===s.UNSIGNED_INT&&(V=s.R32UI),G===s.BYTE&&(V=s.R8I),G===s.SHORT&&(V=s.R16I),G===s.INT&&(V=s.R32I)),M===s.RG&&(G===s.FLOAT&&(V=s.RG32F),G===s.HALF_FLOAT&&(V=s.RG16F),G===s.UNSIGNED_BYTE&&(V=s.RG8)),M===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(V=s.RG8UI),G===s.UNSIGNED_SHORT&&(V=s.RG16UI),G===s.UNSIGNED_INT&&(V=s.RG32UI),G===s.BYTE&&(V=s.RG8I),G===s.SHORT&&(V=s.RG16I),G===s.INT&&(V=s.RG32I)),M===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(V=s.RGB8UI),G===s.UNSIGNED_SHORT&&(V=s.RGB16UI),G===s.UNSIGNED_INT&&(V=s.RGB32UI),G===s.BYTE&&(V=s.RGB8I),G===s.SHORT&&(V=s.RGB16I),G===s.INT&&(V=s.RGB32I)),M===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(V=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(V=s.RGBA16UI),G===s.UNSIGNED_INT&&(V=s.RGBA32UI),G===s.BYTE&&(V=s.RGBA8I),G===s.SHORT&&(V=s.RGBA16I),G===s.INT&&(V=s.RGBA32I)),M===s.RGB&&G===s.UNSIGNED_INT_5_9_9_9_REV&&(V=s.RGB9_E5),M===s.RGBA){const _t=Y?Ia:Zt.getTransfer($);G===s.FLOAT&&(V=s.RGBA32F),G===s.HALF_FLOAT&&(V=s.RGBA16F),G===s.UNSIGNED_BYTE&&(V=_t===ae?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT_4_4_4_4&&(V=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(V=s.RGB5_A1)}return(V===s.R16F||V===s.R32F||V===s.RG16F||V===s.RG32F||V===s.RGBA16F||V===s.RGBA32F)&&t.get("EXT_color_buffer_float"),V}function v(w,M){let G;return w?M===null||M===Ki||M===Rs?G=s.DEPTH24_STENCIL8:M===Mn?G=s.DEPTH32F_STENCIL8:M===ur&&(G=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Ki||M===Rs?G=s.DEPTH_COMPONENT24:M===Mn?G=s.DEPTH_COMPONENT32F:M===ur&&(G=s.DEPTH_COMPONENT16),G}function R(w,M){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Oe&&w.minFilter!==Ce?Math.log2(Math.max(M.width,M.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?M.mipmaps.length:1}function C(w){const M=w.target;M.removeEventListener("dispose",C),I(M),M.isVideoTexture&&u.delete(M)}function P(w){const M=w.target;M.removeEventListener("dispose",P),S(M)}function I(w){const M=n.get(w);if(M.__webglInit===void 0)return;const G=w.source,$=f.get(G);if($){const Y=$[M.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&T(w),Object.keys($).length===0&&f.delete(G)}n.remove(w)}function T(w){const M=n.get(w);s.deleteTexture(M.__webglTexture);const G=w.source,$=f.get(G);delete $[M.__cacheKey],a.memory.textures--}function S(w){const M=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let Y=0;Y<M.__webglFramebuffer[$].length;Y++)s.deleteFramebuffer(M.__webglFramebuffer[$][Y]);else s.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)s.deleteFramebuffer(M.__webglFramebuffer[$]);else s.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&s.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&s.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&s.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const G=w.textures;for(let $=0,Y=G.length;$<Y;$++){const V=n.get(G[$]);V.__webglTexture&&(s.deleteTexture(V.__webglTexture),a.memory.textures--),n.remove(G[$])}n.remove(w)}let b=0;function D(){b=0}function L(){const w=b;return w>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+i.maxTextures),b+=1,w}function B(w){const M=[];return M.push(w.wrapS),M.push(w.wrapT),M.push(w.wrapR||0),M.push(w.magFilter),M.push(w.minFilter),M.push(w.anisotropy),M.push(w.internalFormat),M.push(w.format),M.push(w.type),M.push(w.generateMipmaps),M.push(w.premultiplyAlpha),M.push(w.flipY),M.push(w.unpackAlignment),M.push(w.colorSpace),M.join()}function H(w,M){const G=n.get(w);if(w.isVideoTexture&&Rt(w),w.isRenderTargetTexture===!1&&w.version>0&&G.__version!==w.version){const $=w.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(G,w,M);return}}e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+M)}function O(w,M){const G=n.get(w);if(w.version>0&&G.__version!==w.version){j(G,w,M);return}e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+M)}function J(w,M){const G=n.get(w);if(w.version>0&&G.__version!==w.version){j(G,w,M);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+M)}function K(w,M){const G=n.get(w);if(w.version>0&&G.__version!==w.version){nt(G,w,M);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+M)}const rt={[Yi]:s.REPEAT,[ii]:s.CLAMP_TO_EDGE,[ga]:s.MIRRORED_REPEAT},ht={[Oe]:s.NEAREST,[Yu]:s.NEAREST_MIPMAP_NEAREST,[ir]:s.NEAREST_MIPMAP_LINEAR,[Ce]:s.LINEAR,[oa]:s.LINEAR_MIPMAP_NEAREST,[In]:s.LINEAR_MIPMAP_LINEAR},yt={[Uf]:s.NEVER,[Gf]:s.ALWAYS,[Nf]:s.LESS,[rh]:s.LEQUAL,[zf]:s.EQUAL,[Bf]:s.GEQUAL,[Ff]:s.GREATER,[Of]:s.NOTEQUAL};function Lt(w,M){if(M.type===Mn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ce||M.magFilter===oa||M.magFilter===ir||M.magFilter===In||M.minFilter===Ce||M.minFilter===oa||M.minFilter===ir||M.minFilter===In)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(w,s.TEXTURE_WRAP_S,rt[M.wrapS]),s.texParameteri(w,s.TEXTURE_WRAP_T,rt[M.wrapT]),(w===s.TEXTURE_3D||w===s.TEXTURE_2D_ARRAY)&&s.texParameteri(w,s.TEXTURE_WRAP_R,rt[M.wrapR]),s.texParameteri(w,s.TEXTURE_MAG_FILTER,ht[M.magFilter]),s.texParameteri(w,s.TEXTURE_MIN_FILTER,ht[M.minFilter]),M.compareFunction&&(s.texParameteri(w,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(w,s.TEXTURE_COMPARE_FUNC,yt[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Oe||M.minFilter!==ir&&M.minFilter!==In||M.type===Mn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");s.texParameterf(w,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Jt(w,M){let G=!1;w.__webglInit===void 0&&(w.__webglInit=!0,M.addEventListener("dispose",C));const $=M.source;let Y=f.get($);Y===void 0&&(Y={},f.set($,Y));const V=B(M);if(V!==w.__cacheKey){Y[V]===void 0&&(Y[V]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),Y[V].usedTimes++;const _t=Y[w.__cacheKey];_t!==void 0&&(Y[w.__cacheKey].usedTimes--,_t.usedTimes===0&&T(M)),w.__cacheKey=V,w.__webglTexture=Y[V].texture}return G}function j(w,M,G){let $=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=s.TEXTURE_3D);const Y=Jt(w,M),V=M.source;e.bindTexture($,w.__webglTexture,s.TEXTURE0+G);const _t=n.get(V);if(V.version!==_t.__version||Y===!0){e.activeTexture(s.TEXTURE0+G);const ot=Zt.getPrimaries(Zt.workingColorSpace),dt=M.colorSpace===Pn?null:Zt.getPrimaries(M.colorSpace),Yt=M.colorSpace===Pn||ot===dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let it=_(M.image,!1,i.maxTextureSize);it=re(M,it);const st=r.convert(M.format,M.colorSpace),xt=r.convert(M.type);let Pt=x(M.internalFormat,st,xt,M.colorSpace,M.isVideoTexture);Lt($,M);let vt;const $t=M.mipmaps,Vt=M.isVideoTexture!==!0,le=_t.__version===void 0||Y===!0,N=V.dataReady,ft=R(M,it);if(M.isDepthTexture)Pt=v(M.format===Cs,M.type),le&&(Vt?e.texStorage2D(s.TEXTURE_2D,1,Pt,it.width,it.height):e.texImage2D(s.TEXTURE_2D,0,Pt,it.width,it.height,0,st,xt,null));else if(M.isDataTexture)if($t.length>0){Vt&&le&&e.texStorage2D(s.TEXTURE_2D,ft,Pt,$t[0].width,$t[0].height);for(let q=0,tt=$t.length;q<tt;q++)vt=$t[q],Vt?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,vt.width,vt.height,st,xt,vt.data):e.texImage2D(s.TEXTURE_2D,q,Pt,vt.width,vt.height,0,st,xt,vt.data);M.generateMipmaps=!1}else Vt?(le&&e.texStorage2D(s.TEXTURE_2D,ft,Pt,it.width,it.height),N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,it.width,it.height,st,xt,it.data)):e.texImage2D(s.TEXTURE_2D,0,Pt,it.width,it.height,0,st,xt,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Vt&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Pt,$t[0].width,$t[0].height,it.depth);for(let q=0,tt=$t.length;q<tt;q++)if(vt=$t[q],M.format!==nn)if(st!==null)if(Vt){if(N)if(M.layerUpdates.size>0){const gt=nu(vt.width,vt.height,M.format,M.type);for(const pt of M.layerUpdates){const Ft=vt.data.subarray(pt*gt/vt.data.BYTES_PER_ELEMENT,(pt+1)*gt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,pt,vt.width,vt.height,1,st,Ft)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,vt.width,vt.height,it.depth,st,vt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,Pt,vt.width,vt.height,it.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?N&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,vt.width,vt.height,it.depth,st,xt,vt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,Pt,vt.width,vt.height,it.depth,0,st,xt,vt.data)}else{Vt&&le&&e.texStorage2D(s.TEXTURE_2D,ft,Pt,$t[0].width,$t[0].height);for(let q=0,tt=$t.length;q<tt;q++)vt=$t[q],M.format!==nn?st!==null?Vt?N&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,vt.width,vt.height,st,vt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,Pt,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,vt.width,vt.height,st,xt,vt.data):e.texImage2D(s.TEXTURE_2D,q,Pt,vt.width,vt.height,0,st,xt,vt.data)}else if(M.isDataArrayTexture)if(Vt){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ft,Pt,it.width,it.height,it.depth),N)if(M.layerUpdates.size>0){const q=nu(it.width,it.height,M.format,M.type);for(const tt of M.layerUpdates){const gt=it.data.subarray(tt*q/it.data.BYTES_PER_ELEMENT,(tt+1)*q/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,st,xt,gt)}M.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,st,xt,it.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Pt,it.width,it.height,it.depth,0,st,xt,it.data);else if(M.isData3DTexture)Vt?(le&&e.texStorage3D(s.TEXTURE_3D,ft,Pt,it.width,it.height,it.depth),N&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,st,xt,it.data)):e.texImage3D(s.TEXTURE_3D,0,Pt,it.width,it.height,it.depth,0,st,xt,it.data);else if(M.isFramebufferTexture){if(le)if(Vt)e.texStorage2D(s.TEXTURE_2D,ft,Pt,it.width,it.height);else{let q=it.width,tt=it.height;for(let gt=0;gt<ft;gt++)e.texImage2D(s.TEXTURE_2D,gt,Pt,q,tt,0,st,xt,null),q>>=1,tt>>=1}}else if($t.length>0){if(Vt&&le){const q=Z($t[0]);e.texStorage2D(s.TEXTURE_2D,ft,Pt,q.width,q.height)}for(let q=0,tt=$t.length;q<tt;q++)vt=$t[q],Vt?N&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,st,xt,vt):e.texImage2D(s.TEXTURE_2D,q,Pt,st,xt,vt);M.generateMipmaps=!1}else if(Vt){if(le){const q=Z(it);e.texStorage2D(s.TEXTURE_2D,ft,Pt,q.width,q.height)}N&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,st,xt,it)}else e.texImage2D(s.TEXTURE_2D,0,Pt,st,xt,it);g(M)&&p($),_t.__version=V.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function nt(w,M,G){if(M.image.length!==6)return;const $=Jt(w,M),Y=M.source;e.bindTexture(s.TEXTURE_CUBE_MAP,w.__webglTexture,s.TEXTURE0+G);const V=n.get(Y);if(Y.version!==V.__version||$===!0){e.activeTexture(s.TEXTURE0+G);const _t=Zt.getPrimaries(Zt.workingColorSpace),ot=M.colorSpace===Pn?null:Zt.getPrimaries(M.colorSpace),dt=M.colorSpace===Pn||_t===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);const Yt=M.isCompressedTexture||M.image[0].isCompressedTexture,it=M.image[0]&&M.image[0].isDataTexture,st=[];for(let tt=0;tt<6;tt++)!Yt&&!it?st[tt]=_(M.image[tt],!0,i.maxCubemapSize):st[tt]=it?M.image[tt].image:M.image[tt],st[tt]=re(M,st[tt]);const xt=st[0],Pt=r.convert(M.format,M.colorSpace),vt=r.convert(M.type),$t=x(M.internalFormat,Pt,vt,M.colorSpace),Vt=M.isVideoTexture!==!0,le=V.__version===void 0||$===!0,N=Y.dataReady;let ft=R(M,xt);Lt(s.TEXTURE_CUBE_MAP,M);let q;if(Yt){Vt&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,$t,xt.width,xt.height);for(let tt=0;tt<6;tt++){q=st[tt].mipmaps;for(let gt=0;gt<q.length;gt++){const pt=q[gt];M.format!==nn?Pt!==null?Vt?N&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,0,0,pt.width,pt.height,Pt,pt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,$t,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,0,0,pt.width,pt.height,Pt,vt,pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt,$t,pt.width,pt.height,0,Pt,vt,pt.data)}}}else{if(q=M.mipmaps,Vt&&le){q.length>0&&ft++;const tt=Z(st[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ft,$t,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){Vt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,st[tt].width,st[tt].height,Pt,vt,st[tt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,$t,st[tt].width,st[tt].height,0,Pt,vt,st[tt].data);for(let gt=0;gt<q.length;gt++){const Ft=q[gt].image[tt].image;Vt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,0,0,Ft.width,Ft.height,Pt,vt,Ft.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,$t,Ft.width,Ft.height,0,Pt,vt,Ft.data)}}else{Vt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Pt,vt,st[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,$t,Pt,vt,st[tt]);for(let gt=0;gt<q.length;gt++){const pt=q[gt];Vt?N&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,0,0,Pt,vt,pt.image[tt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+tt,gt+1,$t,Pt,vt,pt.image[tt])}}}g(M)&&p(s.TEXTURE_CUBE_MAP),V.__version=Y.version,M.onUpdate&&M.onUpdate(M)}w.__version=M.version}function Q(w,M,G,$,Y,V){const _t=r.convert(G.format,G.colorSpace),ot=r.convert(G.type),dt=x(G.internalFormat,_t,ot,G.colorSpace),Yt=n.get(M),it=n.get(G);if(it.__renderTarget=M,!Yt.__hasExternalTextures){const st=Math.max(1,M.width>>V),xt=Math.max(1,M.height>>V);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?e.texImage3D(Y,V,dt,st,xt,M.depth,0,_t,ot,null):e.texImage2D(Y,V,dt,st,xt,0,_t,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,w),Xt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,Y,it.__webglTexture,0,Nt(M)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,Y,it.__webglTexture,V),e.bindFramebuffer(s.FRAMEBUFFER,null)}function et(w,M,G){if(s.bindRenderbuffer(s.RENDERBUFFER,w),M.depthBuffer){const $=M.depthTexture,Y=$&&$.isDepthTexture?$.type:null,V=v(M.stencilBuffer,Y),_t=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=Nt(M);Xt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,V,M.width,M.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,V,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,V,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,_t,s.RENDERBUFFER,w)}else{const $=M.textures;for(let Y=0;Y<$.length;Y++){const V=$[Y],_t=r.convert(V.format,V.colorSpace),ot=r.convert(V.type),dt=x(V.internalFormat,_t,ot,V.colorSpace),Yt=Nt(M);G&&Xt(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,dt,M.width,M.height):Xt(M)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt,dt,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,dt,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ct(w,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,w),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(M.depthTexture);$.__renderTarget=M,(!$.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),H(M.depthTexture,0);const Y=$.__webglTexture,V=Nt(M);if(M.depthTexture.format===Ms)Xt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,Y,0);else if(M.depthTexture.format===Cs)Xt(M)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0,V):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,Y,0);else throw new Error("Unknown depthTexture format")}function St(w){const M=n.get(w),G=w.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==w.depthTexture){const $=w.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const Y=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",Y)};$.addEventListener("dispose",Y),M.__depthDisposeCallback=Y}M.__boundDepthTexture=$}if(w.depthTexture&&!M.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ct(M.__webglFramebuffer,w)}else if(G){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=s.createRenderbuffer(),et(M.__webglDepthbuffer[$],w,!1);else{const Y=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,V=M.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,V),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,V)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=s.createRenderbuffer(),et(M.__webglDepthbuffer,w,!1);else{const $=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Y=M.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,Y),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,Y)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(w,M,G){const $=n.get(w);M!==void 0&&Q($.__webglFramebuffer,w,w.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&St(w)}function Wt(w){const M=w.texture,G=n.get(w),$=n.get(M);w.addEventListener("dispose",P);const Y=w.textures,V=w.isWebGLCubeRenderTarget===!0,_t=Y.length>1;if(_t||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=M.version,a.memory.textures++),V){G.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[ot]=[];for(let dt=0;dt<M.mipmaps.length;dt++)G.__webglFramebuffer[ot][dt]=s.createFramebuffer()}else G.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let ot=0;ot<M.mipmaps.length;ot++)G.__webglFramebuffer[ot]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(_t)for(let ot=0,dt=Y.length;ot<dt;ot++){const Yt=n.get(Y[ot]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),a.memory.textures++)}if(w.samples>0&&Xt(w)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let ot=0;ot<Y.length;ot++){const dt=Y[ot];G.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[ot]);const Yt=r.convert(dt.format,dt.colorSpace),it=r.convert(dt.type),st=x(dt.internalFormat,Yt,it,dt.colorSpace,w.isXRRenderTarget===!0),xt=Nt(w);s.renderbufferStorageMultisample(s.RENDERBUFFER,xt,st,w.width,w.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,G.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),w.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),et(G.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(V){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),Lt(s.TEXTURE_CUBE_MAP,M);for(let ot=0;ot<6;ot++)if(M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)Q(G.__webglFramebuffer[ot][dt],w,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,dt);else Q(G.__webglFramebuffer[ot],w,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(M)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(_t){for(let ot=0,dt=Y.length;ot<dt;ot++){const Yt=Y[ot],it=n.get(Yt);e.bindTexture(s.TEXTURE_2D,it.__webglTexture),Lt(s.TEXTURE_2D,Yt),Q(G.__webglFramebuffer,w,Yt,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,0),g(Yt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ot=w.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,$.__webglTexture),Lt(ot,M),M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)Q(G.__webglFramebuffer[dt],w,M,s.COLOR_ATTACHMENT0,ot,dt);else Q(G.__webglFramebuffer,w,M,s.COLOR_ATTACHMENT0,ot,0);g(M)&&p(ot),e.unbindTexture()}w.depthBuffer&&St(w)}function Tt(w){const M=w.textures;for(let G=0,$=M.length;G<$;G++){const Y=M[G];if(g(Y)){const V=y(w),_t=n.get(Y).__webglTexture;e.bindTexture(V,_t),p(V),e.unbindTexture()}}}const zt=[],U=[];function Ee(w){if(w.samples>0){if(Xt(w)===!1){const M=w.textures,G=w.width,$=w.height;let Y=s.COLOR_BUFFER_BIT;const V=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,_t=n.get(w),ot=M.length>1;if(ot)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,_t.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);const Yt=n.get(M[dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Yt,0)}s.blitFramebuffer(0,0,G,$,0,0,G,$,Y,s.NEAREST),c===!0&&(zt.length=0,U.length=0,zt.push(s.COLOR_ATTACHMENT0+dt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(zt.push(V),U.push(V),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.RENDERBUFFER,_t.__webglColorRenderbuffer[dt]);const Yt=n.get(M[dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,_t.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+dt,s.TEXTURE_2D,Yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,_t.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const M=w.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[M])}}}function Nt(w){return Math.min(i.maxSamples,w.samples)}function Xt(w){const M=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function Rt(w){const M=a.render.frame;u.get(w)!==M&&(u.set(w,M),w.update())}function re(w,M){const G=w.colorSpace,$=w.format,Y=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||G!==Xe&&G!==Pn&&(Zt.getTransfer(G)===ae?($!==nn||Y!==Un)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),M}function Z(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(l.width=w.naturalWidth||w.width,l.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(l.width=w.displayWidth,l.height=w.displayHeight):(l.width=w.width,l.height=w.height),l}this.allocateTextureUnit=L,this.resetTextureUnits=D,this.setTexture2D=H,this.setTexture2DArray=O,this.setTexture3D=J,this.setTextureCube=K,this.rebindTextures=Et,this.setupRenderTarget=Wt,this.updateRenderTargetMipmap=Tt,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=St,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=Xt}function a_(s,t){function e(n,i=Pn){let r;const a=Zt.getTransfer(i);if(n===Un)return s.UNSIGNED_BYTE;if(n===wc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Rc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===ju)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===Ku)return s.BYTE;if(n===qu)return s.SHORT;if(n===ur)return s.UNSIGNED_SHORT;if(n===bc)return s.INT;if(n===Ki)return s.UNSIGNED_INT;if(n===Mn)return s.FLOAT;if(n===qi)return s.HALF_FLOAT;if(n===Zu)return s.ALPHA;if(n===$u)return s.RGB;if(n===nn)return s.RGBA;if(n===Ju)return s.LUMINANCE;if(n===Qu)return s.LUMINANCE_ALPHA;if(n===Ms)return s.DEPTH_COMPONENT;if(n===Cs)return s.DEPTH_STENCIL;if(n===Cc)return s.RED;if(n===Pc)return s.RED_INTEGER;if(n===th)return s.RG;if(n===Ic)return s.RG_INTEGER;if(n===kc)return s.RGBA_INTEGER;if(n===ca||n===la||n===ua||n===ha)if(a===ae)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ca)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ca)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===la)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ho||n===Wo||n===Xo||n===Yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ho)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ko||n===qo||n===jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ko||n===qo)return a===ae?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===jo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zo||n===$o||n===Jo||n===Qo||n===tc||n===ec||n===nc||n===ic||n===sc||n===rc||n===ac||n===oc||n===cc||n===lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Zo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$o)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Qo)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===tc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ec)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===nc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ic)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===sc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===rc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===cc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return a===ae?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fa||n===uc||n===hc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fa)return a===ae?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===hc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===eh||n===fc||n===dc||n===pc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Rs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class o_ extends He{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class me extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const c_={type:"move"};class fo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c_)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const l_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,u_=`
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

}`;class h_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Ie,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new qe({vertexShader:l_,fragmentShader:u_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new _r(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class f_ extends ji{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,f=null,d=null,m=null;const _=new h_,g=e.getContextAttributes();let p=null,y=null;const x=[],v=[],R=new qt;let C=null;const P=new He;P.viewport=new Gt;const I=new He;I.viewport=new Gt;const T=[P,I],S=new o_;let b=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let nt=x[j];return nt===void 0&&(nt=new fo,x[j]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(j){let nt=x[j];return nt===void 0&&(nt=new fo,x[j]=nt),nt.getGripSpace()},this.getHand=function(j){let nt=x[j];return nt===void 0&&(nt=new fo,x[j]=nt),nt.getHandSpace()};function L(j){const nt=v.indexOf(j.inputSource);if(nt===-1)return;const Q=x[nt];Q!==void 0&&(Q.update(j.inputSource,j.frame,l||a),Q.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){i.removeEventListener("select",L),i.removeEventListener("selectstart",L),i.removeEventListener("selectend",L),i.removeEventListener("squeeze",L),i.removeEventListener("squeezestart",L),i.removeEventListener("squeezeend",L),i.removeEventListener("end",B),i.removeEventListener("inputsourceschange",H);for(let j=0;j<x.length;j++){const nt=v[j];nt!==null&&(v[j]=null,x[j].disconnect(nt))}b=null,D=null,_.reset(),t.setRenderTarget(p),d=null,f=null,h=null,i=null,y=null,Jt.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(R.width,R.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(j){l=j},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(j){if(i=j,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",L),i.addEventListener("selectstart",L),i.addEventListener("selectend",L),i.addEventListener("squeeze",L),i.addEventListener("squeezestart",L),i.addEventListener("squeezeend",L),i.addEventListener("end",B),i.addEventListener("inputsourceschange",H),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(R),i.renderState.layers===void 0){const nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new Nn(d.framebufferWidth,d.framebufferHeight,{format:nn,type:Un,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,Q=null,et=null;g.depth&&(et=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Cs:Ms,Q=g.stencil?Rs:Ki);const ct={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:r};h=new XRWebGLBinding(i,e),f=h.createProjectionLayer(ct),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Nn(f.textureWidth,f.textureHeight,{format:nn,type:Un,depthTexture:new Fc(f.textureWidth,f.textureHeight,Q,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Jt.setContext(i),Jt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function H(j){for(let nt=0;nt<j.removed.length;nt++){const Q=j.removed[nt],et=v.indexOf(Q);et>=0&&(v[et]=null,x[et].disconnect(Q))}for(let nt=0;nt<j.added.length;nt++){const Q=j.added[nt];let et=v.indexOf(Q);if(et===-1){for(let St=0;St<x.length;St++)if(St>=v.length){v.push(Q),et=St;break}else if(v[St]===null){v[St]=Q,et=St;break}if(et===-1)break}const ct=x[et];ct&&ct.connect(Q)}}const O=new k,J=new k;function K(j,nt,Q){O.setFromMatrixPosition(nt.matrixWorld),J.setFromMatrixPosition(Q.matrixWorld);const et=O.distanceTo(J),ct=nt.projectionMatrix.elements,St=Q.projectionMatrix.elements,Et=ct[14]/(ct[10]-1),Wt=ct[14]/(ct[10]+1),Tt=(ct[9]+1)/ct[5],zt=(ct[9]-1)/ct[5],U=(ct[8]-1)/ct[0],Ee=(St[8]+1)/St[0],Nt=Et*U,Xt=Et*Ee,Rt=et/(-U+Ee),re=Rt*-U;if(nt.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(re),j.translateZ(Rt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ct[10]===-1)j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Z=Et+Rt,w=Wt+Rt,M=Nt-re,G=Xt+(et-re),$=Tt*Wt/w*Z,Y=zt*Wt/w*Z;j.projectionMatrix.makePerspective(M,G,$,Y,Z,w),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function rt(j,nt){nt===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(nt.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(i===null)return;let nt=j.near,Q=j.far;_.texture!==null&&(_.depthNear>0&&(nt=_.depthNear),_.depthFar>0&&(Q=_.depthFar)),S.near=I.near=P.near=nt,S.far=I.far=P.far=Q,(b!==S.near||D!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),b=S.near,D=S.far),P.layers.mask=j.layers.mask|2,I.layers.mask=j.layers.mask|4,S.layers.mask=P.layers.mask|I.layers.mask;const et=j.parent,ct=S.cameras;rt(S,et);for(let St=0;St<ct.length;St++)rt(ct[St],et);ct.length===2?K(S,P,I):S.projectionMatrix.copy(P.projectionMatrix),ht(j,S,et)};function ht(j,nt,Q){Q===null?j.matrix.copy(nt.matrixWorld):(j.matrix.copy(Q.matrixWorld),j.matrix.invert(),j.matrix.multiply(nt.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(nt.projectionMatrix),j.projectionMatrixInverse.copy(nt.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Ps*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let yt=null;function Lt(j,nt){if(u=nt.getViewerPose(l||a),m=nt,u!==null){const Q=u.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let et=!1;Q.length!==S.cameras.length&&(S.cameras.length=0,et=!0);for(let St=0;St<Q.length;St++){const Et=Q[St];let Wt=null;if(d!==null)Wt=d.getViewport(Et);else{const zt=h.getViewSubImage(f,Et);Wt=zt.viewport,St===0&&(t.setRenderTargetTextures(y,zt.colorTexture,f.ignoreDepthValues?void 0:zt.depthStencilTexture),t.setRenderTarget(y))}let Tt=T[St];Tt===void 0&&(Tt=new He,Tt.layers.enable(St),Tt.viewport=new Gt,T[St]=Tt),Tt.matrix.fromArray(Et.transform.matrix),Tt.matrix.decompose(Tt.position,Tt.quaternion,Tt.scale),Tt.projectionMatrix.fromArray(Et.projectionMatrix),Tt.projectionMatrixInverse.copy(Tt.projectionMatrix).invert(),Tt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),St===0&&(S.matrix.copy(Tt.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),et===!0&&S.cameras.push(Tt)}const ct=i.enabledFeatures;if(ct&&ct.includes("depth-sensing")){const St=h.getDepthInformation(Q[0]);St&&St.isValid&&St.texture&&_.init(t,St,i.renderState)}}for(let Q=0;Q<x.length;Q++){const et=v[Q],ct=x[Q];et!==null&&ct!==void 0&&ct.update(et,nt,l||a)}yt&&yt(j,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}const Jt=new mh;Jt.setAnimationLoop(Lt),this.setAnimationLoop=function(j){yt=j},this.dispose=function(){}}}const Ii=new zn,d_=new It;function p_(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,dh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,y,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,y,x):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===We&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===We&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const y=t.get(p),x=y.envMap,v=y.envMapRotation;x&&(g.envMap.value=x,Ii.copy(v),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),g.envMapRotation.value.setFromMatrix4(d_.makeRotationFromEuler(Ii)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,y,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*y,g.scale.value=x*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,y){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===We&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const y=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function m_(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(y,x){const v=x.program;n.uniformBlockBinding(y,v)}function l(y,x){let v=i[y.id];v===void 0&&(m(y),v=u(y),i[y.id]=v,y.addEventListener("dispose",g));const R=x.program;n.updateUBOMapping(y,R);const C=t.render.frame;r[y.id]!==C&&(f(y),r[y.id]=C)}function u(y){const x=h();y.__bindingPointIndex=x;const v=s.createBuffer(),R=y.__size,C=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,R,C),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,v),v}function h(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){const x=i[y.id],v=y.uniforms,R=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let C=0,P=v.length;C<P;C++){const I=Array.isArray(v[C])?v[C]:[v[C]];for(let T=0,S=I.length;T<S;T++){const b=I[T];if(d(b,C,T,R)===!0){const D=b.__offset,L=Array.isArray(b.value)?b.value:[b.value];let B=0;for(let H=0;H<L.length;H++){const O=L[H],J=_(O);typeof O=="number"||typeof O=="boolean"?(b.__data[0]=O,s.bufferSubData(s.UNIFORM_BUFFER,D+B,b.__data)):O.isMatrix3?(b.__data[0]=O.elements[0],b.__data[1]=O.elements[1],b.__data[2]=O.elements[2],b.__data[3]=0,b.__data[4]=O.elements[3],b.__data[5]=O.elements[4],b.__data[6]=O.elements[5],b.__data[7]=0,b.__data[8]=O.elements[6],b.__data[9]=O.elements[7],b.__data[10]=O.elements[8],b.__data[11]=0):(O.toArray(b.__data,B),B+=J.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,D,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function d(y,x,v,R){const C=y.value,P=x+"_"+v;if(R[P]===void 0)return typeof C=="number"||typeof C=="boolean"?R[P]=C:R[P]=C.clone(),!0;{const I=R[P];if(typeof C=="number"||typeof C=="boolean"){if(I!==C)return R[P]=C,!0}else if(I.equals(C)===!1)return I.copy(C),!0}return!1}function m(y){const x=y.uniforms;let v=0;const R=16;for(let P=0,I=x.length;P<I;P++){const T=Array.isArray(x[P])?x[P]:[x[P]];for(let S=0,b=T.length;S<b;S++){const D=T[S],L=Array.isArray(D.value)?D.value:[D.value];for(let B=0,H=L.length;B<H;B++){const O=L[B],J=_(O),K=v%R,rt=K%J.boundary,ht=K+rt;v+=rt,ht!==0&&R-ht<J.storage&&(v+=R-ht),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=v,v+=J.storage}}}const C=v%R;return C>0&&(v+=R-C),y.__size=v,y.__cache={},this}function _(y){const x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function g(y){const x=y.target;x.removeEventListener("dispose",g);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(const y in i)s.deleteBuffer(i[y]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class g_{constructor(t={}){const{canvas:e=sd(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const y=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=De,this.toneMapping=Ei,this.toneMappingExposure=1;const v=this;let R=!1,C=0,P=0,I=null,T=-1,S=null;const b=new Gt,D=new Gt;let L=null;const B=new Ut(0);let H=0,O=e.width,J=e.height,K=1,rt=null,ht=null;const yt=new Gt(0,0,O,J),Lt=new Gt(0,0,O,J);let Jt=!1;const j=new Nc;let nt=!1,Q=!1;const et=new It,ct=new It,St=new k,Et=new Gt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Tt=!1;function zt(){return I===null?K:1}let U=n;function Ee(A,z){return e.getContext(A,z)}try{const A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Tc}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),U===null){const z="webgl2";if(U=Ee(z,A),U===null)throw Ee(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Nt,Xt,Rt,re,Z,w,M,G,$,Y,V,_t,ot,dt,Yt,it,st,xt,Pt,vt,$t,Vt,le,N;function ft(){Nt=new M0(U),Nt.init(),Vt=new a_(U,Nt),Xt=new m0(U,Nt,t,Vt),Rt=new i_(U,Nt),Xt.reverseDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),re=new T0(U),Z=new Vg,w=new r_(U,Nt,Rt,Z,Xt,Vt,re),M=new _0(v),G=new y0(v),$=new Id(U),le=new d0(U,$),Y=new S0(U,$,re,le),V=new b0(U,Y,$,re),Pt=new A0(U,Xt,w),it=new g0(Z),_t=new Gg(v,M,G,Nt,Xt,le,it),ot=new p_(v,Z),dt=new Wg,Yt=new Zg(Nt),xt=new f0(v,M,G,Rt,V,d,c),st=new e_(v,V,Xt),N=new m_(U,re,Xt,Rt),vt=new p0(U,Nt,re),$t=new E0(U,Nt,re),re.programs=_t.programs,v.capabilities=Xt,v.extensions=Nt,v.properties=Z,v.renderLists=dt,v.shadowMap=st,v.state=Rt,v.info=re}ft();const q=new f_(v,U);this.xr=q,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=Nt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Nt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(A){A!==void 0&&(K=A,this.setSize(O,J,!1))},this.getSize=function(A){return A.set(O,J)},this.setSize=function(A,z,W=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,J=z,e.width=Math.floor(A*K),e.height=Math.floor(z*K),W===!0&&(e.style.width=A+"px",e.style.height=z+"px"),this.setViewport(0,0,A,z)},this.getDrawingBufferSize=function(A){return A.set(O*K,J*K).floor()},this.setDrawingBufferSize=function(A,z,W){O=A,J=z,K=W,e.width=Math.floor(A*W),e.height=Math.floor(z*W),this.setViewport(0,0,A,z)},this.getCurrentViewport=function(A){return A.copy(b)},this.getViewport=function(A){return A.copy(yt)},this.setViewport=function(A,z,W,X){A.isVector4?yt.set(A.x,A.y,A.z,A.w):yt.set(A,z,W,X),Rt.viewport(b.copy(yt).multiplyScalar(K).round())},this.getScissor=function(A){return A.copy(Lt)},this.setScissor=function(A,z,W,X){A.isVector4?Lt.set(A.x,A.y,A.z,A.w):Lt.set(A,z,W,X),Rt.scissor(D.copy(Lt).multiplyScalar(K).round())},this.getScissorTest=function(){return Jt},this.setScissorTest=function(A){Rt.setScissorTest(Jt=A)},this.setOpaqueSort=function(A){rt=A},this.setTransparentSort=function(A){ht=A},this.getClearColor=function(A){return A.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor.apply(xt,arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha.apply(xt,arguments)},this.clear=function(A=!0,z=!0,W=!0){let X=0;if(A){let F=!1;if(I!==null){const at=I.texture.format;F=at===kc||at===Ic||at===Pc}if(F){const at=I.texture.type,mt=at===Un||at===Ki||at===ur||at===Rs||at===wc||at===Rc,At=xt.getClearColor(),bt=xt.getClearAlpha(),Dt=At.r,Ot=At.g,wt=At.b;mt?(m[0]=Dt,m[1]=Ot,m[2]=wt,m[3]=bt,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=Dt,_[1]=Ot,_[2]=wt,_[3]=bt,U.clearBufferiv(U.COLOR,0,_))}else X|=U.COLOR_BUFFER_BIT}z&&(X|=U.DEPTH_BUFFER_BIT),W&&(X|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),dt.dispose(),Yt.dispose(),Z.dispose(),M.dispose(),G.dispose(),V.dispose(),le.dispose(),N.dispose(),_t.dispose(),q.dispose(),q.removeEventListener("sessionstart",Zc),q.removeEventListener("sessionend",$c),Ai.stop()};function tt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const A=re.autoReset,z=st.enabled,W=st.autoUpdate,X=st.needsUpdate,F=st.type;ft(),re.autoReset=A,st.enabled=z,st.autoUpdate=W,st.needsUpdate=X,st.type=F}function pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ft(A){const z=A.target;z.removeEventListener("dispose",Ft),xe(z)}function xe(A){Ue(A),Z.remove(A)}function Ue(A){const z=Z.get(A).programs;z!==void 0&&(z.forEach(function(W){_t.releaseProgram(W)}),A.isShaderMaterial&&_t.releaseShaderCache(A))}this.renderBufferDirect=function(A,z,W,X,F,at){z===null&&(z=Wt);const mt=F.isMesh&&F.matrixWorld.determinant()<0,At=qh(A,z,W,X,F);Rt.setMaterial(X,mt);let bt=W.index,Dt=1;if(X.wireframe===!0){if(bt=Y.getWireframeAttribute(W),bt===void 0)return;Dt=2}const Ot=W.drawRange,wt=W.attributes.position;let Qt=Ot.start*Dt,ue=(Ot.start+Ot.count)*Dt;at!==null&&(Qt=Math.max(Qt,at.start*Dt),ue=Math.min(ue,(at.start+at.count)*Dt)),bt!==null?(Qt=Math.max(Qt,0),ue=Math.min(ue,bt.count)):wt!=null&&(Qt=Math.max(Qt,0),ue=Math.min(ue,wt.count));const de=ue-Qt;if(de<0||de===1/0)return;le.setup(F,X,At,W,bt);let Ye,te=vt;if(bt!==null&&(Ye=$.get(bt),te=$t,te.setIndex(Ye)),F.isMesh)X.wireframe===!0?(Rt.setLineWidth(X.wireframeLinewidth*zt()),te.setMode(U.LINES)):te.setMode(U.TRIANGLES);else if(F.isLine){let Ct=X.linewidth;Ct===void 0&&(Ct=1),Rt.setLineWidth(Ct*zt()),F.isLineSegments?te.setMode(U.LINES):F.isLineLoop?te.setMode(U.LINE_LOOP):te.setMode(U.LINE_STRIP)}else F.isPoints?te.setMode(U.POINTS):F.isSprite&&te.setMode(U.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)te.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(Nt.get("WEBGL_multi_draw"))te.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{const Ct=F._multiDrawStarts,Vn=F._multiDrawCounts,ee=F._multiDrawCount,fn=bt?$.get(bt).bytesPerElement:1,Zi=Z.get(X).currentProgram.getUniforms();for(let je=0;je<ee;je++)Zi.setValue(U,"_gl_DrawID",je),te.render(Ct[je]/fn,Vn[je])}else if(F.isInstancedMesh)te.renderInstances(Qt,de,F.count);else if(W.isInstancedBufferGeometry){const Ct=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Vn=Math.min(W.instanceCount,Ct);te.renderInstances(Qt,de,Vn)}else te.render(Qt,de)};function ie(A,z,W){A.transparent===!0&&A.side===_n&&A.forceSinglePass===!1?(A.side=We,A.needsUpdate=!0,yr(A,z,W),A.side=Dn,A.needsUpdate=!0,yr(A,z,W),A.side=_n):yr(A,z,W)}this.compile=function(A,z,W=null){W===null&&(W=A),p=Yt.get(W),p.init(z),x.push(p),W.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),A!==W&&A.traverseVisible(function(F){F.isLight&&F.layers.test(z.layers)&&(p.pushLight(F),F.castShadow&&p.pushShadow(F))}),p.setupLights();const X=new Set;return A.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;const at=F.material;if(at)if(Array.isArray(at))for(let mt=0;mt<at.length;mt++){const At=at[mt];ie(At,W,F),X.add(At)}else ie(at,W,F),X.add(at)}),x.pop(),p=null,X},this.compileAsync=function(A,z,W=null){const X=this.compile(A,z,W);return new Promise(F=>{function at(){if(X.forEach(function(mt){Z.get(mt).currentProgram.isReady()&&X.delete(mt)}),X.size===0){F(A);return}setTimeout(at,10)}Nt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let hn=null;function Gn(A){hn&&hn(A)}function Zc(){Ai.stop()}function $c(){Ai.start()}const Ai=new mh;Ai.setAnimationLoop(Gn),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(A){hn=A,q.setAnimationLoop(A),A===null?Ai.stop():Ai.start()},q.addEventListener("sessionstart",Zc),q.addEventListener("sessionend",$c),this.render=function(A,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(z),z=q.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,z,I),p=Yt.get(A,x.length),p.init(z),x.push(p),ct.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),j.setFromProjectionMatrix(ct),Q=this.localClippingEnabled,nt=it.init(this.clippingPlanes,Q),g=dt.get(A,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){const at=v.xr.getDepthSensingMesh();at!==null&&Fa(at,z,-1/0,v.sortObjects)}Fa(A,z,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(rt,ht),Tt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,Tt&&xt.addToRenderList(g,A),this.info.render.frame++,nt===!0&&it.beginShadows();const W=p.state.shadowsArray;st.render(W,A,z),nt===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,F=g.transmissive;if(p.setupLights(),z.isArrayCamera){const at=z.cameras;if(F.length>0)for(let mt=0,At=at.length;mt<At;mt++){const bt=at[mt];Qc(X,F,A,bt)}Tt&&xt.render(A);for(let mt=0,At=at.length;mt<At;mt++){const bt=at[mt];Jc(g,A,bt,bt.viewport)}}else F.length>0&&Qc(X,F,A,z),Tt&&xt.render(A),Jc(g,A,z);I!==null&&(w.updateMultisampleRenderTarget(I),w.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(v,A,z),le.resetDefaultState(),T=-1,S=null,x.pop(),x.length>0?(p=x[x.length-1],nt===!0&&it.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function Fa(A,z,W,X){if(A.visible===!1)return;if(A.layers.test(z.layers)){if(A.isGroup)W=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(z);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||j.intersectsSprite(A)){X&&Et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ct);const mt=V.update(A),At=A.material;At.visible&&g.push(A,mt,At,W,Et.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||j.intersectsObject(A))){const mt=V.update(A),At=A.material;if(X&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Et.copy(A.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),Et.copy(mt.boundingSphere.center)),Et.applyMatrix4(A.matrixWorld).applyMatrix4(ct)),Array.isArray(At)){const bt=mt.groups;for(let Dt=0,Ot=bt.length;Dt<Ot;Dt++){const wt=bt[Dt],Qt=At[wt.materialIndex];Qt&&Qt.visible&&g.push(A,mt,Qt,W,Et.z,wt)}}else At.visible&&g.push(A,mt,At,W,Et.z,null)}}const at=A.children;for(let mt=0,At=at.length;mt<At;mt++)Fa(at[mt],z,W,X)}function Jc(A,z,W,X){const F=A.opaque,at=A.transmissive,mt=A.transparent;p.setupLightsView(W),nt===!0&&it.setGlobalState(v.clippingPlanes,W),X&&Rt.viewport(b.copy(X)),F.length>0&&xr(F,z,W),at.length>0&&xr(at,z,W),mt.length>0&&xr(mt,z,W),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function Qc(A,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Nn(1,1,{generateMipmaps:!0,type:Nt.has("EXT_color_buffer_half_float")||Nt.has("EXT_color_buffer_float")?qi:Un,minFilter:In,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Zt.workingColorSpace}));const at=p.state.transmissionRenderTarget[X.id],mt=X.viewport||b;at.setSize(mt.z,mt.w);const At=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(B),H=v.getClearAlpha(),H<1&&v.setClearColor(16777215,.5),v.clear(),Tt&&xt.render(W);const bt=v.toneMapping;v.toneMapping=Ei;const Dt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),nt===!0&&it.setGlobalState(v.clippingPlanes,X),xr(A,W,X),w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at),Nt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let wt=0,Qt=z.length;wt<Qt;wt++){const ue=z[wt],de=ue.object,Ye=ue.geometry,te=ue.material,Ct=ue.group;if(te.side===_n&&de.layers.test(X.layers)){const Vn=te.side;te.side=We,te.needsUpdate=!0,tl(de,W,X,Ye,te,Ct),te.side=Vn,te.needsUpdate=!0,Ot=!0}}Ot===!0&&(w.updateMultisampleRenderTarget(at),w.updateRenderTargetMipmap(at))}v.setRenderTarget(At),v.setClearColor(B,H),Dt!==void 0&&(X.viewport=Dt),v.toneMapping=bt}function xr(A,z,W){const X=z.isScene===!0?z.overrideMaterial:null;for(let F=0,at=A.length;F<at;F++){const mt=A[F],At=mt.object,bt=mt.geometry,Dt=X===null?mt.material:X,Ot=mt.group;At.layers.test(W.layers)&&tl(At,z,W,bt,Dt,Ot)}}function tl(A,z,W,X,F,at){A.onBeforeRender(v,z,W,X,F,at),A.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),F.onBeforeRender(v,z,W,X,A,at),F.transparent===!0&&F.side===_n&&F.forceSinglePass===!1?(F.side=We,F.needsUpdate=!0,v.renderBufferDirect(W,z,X,F,A,at),F.side=Dn,F.needsUpdate=!0,v.renderBufferDirect(W,z,X,F,A,at),F.side=_n):v.renderBufferDirect(W,z,X,F,A,at),A.onAfterRender(v,z,W,X,F,at)}function yr(A,z,W){z.isScene!==!0&&(z=Wt);const X=Z.get(A),F=p.state.lights,at=p.state.shadowsArray,mt=F.state.version,At=_t.getParameters(A,F.state,at,z,W),bt=_t.getProgramCacheKey(At);let Dt=X.programs;X.environment=A.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(A.isMeshStandardMaterial?G:M).get(A.envMap||X.environment),X.envMapRotation=X.environment!==null&&A.envMap===null?z.environmentRotation:A.envMapRotation,Dt===void 0&&(A.addEventListener("dispose",Ft),Dt=new Map,X.programs=Dt);let Ot=Dt.get(bt);if(Ot!==void 0){if(X.currentProgram===Ot&&X.lightsStateVersion===mt)return nl(A,At),Ot}else At.uniforms=_t.getUniforms(A),A.onBeforeCompile(At,v),Ot=_t.acquireProgram(At,bt),Dt.set(bt,Ot),X.uniforms=At.uniforms;const wt=X.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(wt.clippingPlanes=it.uniform),nl(A,At),X.needsLights=Zh(A),X.lightsStateVersion=mt,X.needsLights&&(wt.ambientLightColor.value=F.state.ambient,wt.lightProbe.value=F.state.probe,wt.directionalLights.value=F.state.directional,wt.directionalLightShadows.value=F.state.directionalShadow,wt.spotLights.value=F.state.spot,wt.spotLightShadows.value=F.state.spotShadow,wt.rectAreaLights.value=F.state.rectArea,wt.ltc_1.value=F.state.rectAreaLTC1,wt.ltc_2.value=F.state.rectAreaLTC2,wt.pointLights.value=F.state.point,wt.pointLightShadows.value=F.state.pointShadow,wt.hemisphereLights.value=F.state.hemi,wt.directionalShadowMap.value=F.state.directionalShadowMap,wt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,wt.spotShadowMap.value=F.state.spotShadowMap,wt.spotLightMatrix.value=F.state.spotLightMatrix,wt.spotLightMap.value=F.state.spotLightMap,wt.pointShadowMap.value=F.state.pointShadowMap,wt.pointShadowMatrix.value=F.state.pointShadowMatrix),X.currentProgram=Ot,X.uniformsList=null,Ot}function el(A){if(A.uniformsList===null){const z=A.currentProgram.getUniforms();A.uniformsList=da.seqWithValue(z.seq,A.uniforms)}return A.uniformsList}function nl(A,z){const W=Z.get(A);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function qh(A,z,W,X,F){z.isScene!==!0&&(z=Wt),w.resetTextureUnits();const at=z.fog,mt=X.isMeshStandardMaterial?z.environment:null,At=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Xe,bt=(X.isMeshStandardMaterial?G:M).get(X.envMap||mt),Dt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ot=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),wt=!!W.morphAttributes.position,Qt=!!W.morphAttributes.normal,ue=!!W.morphAttributes.color;let de=Ei;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(de=v.toneMapping);const Ye=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,te=Ye!==void 0?Ye.length:0,Ct=Z.get(X),Vn=p.state.lights;if(nt===!0&&(Q===!0||A!==S)){const sn=A===S&&X.id===T;it.setState(X,A,sn)}let ee=!1;X.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==Vn.state.version||Ct.outputColorSpace!==At||F.isBatchedMesh&&Ct.batching===!1||!F.isBatchedMesh&&Ct.batching===!0||F.isBatchedMesh&&Ct.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Ct.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Ct.instancing===!1||!F.isInstancedMesh&&Ct.instancing===!0||F.isSkinnedMesh&&Ct.skinning===!1||!F.isSkinnedMesh&&Ct.skinning===!0||F.isInstancedMesh&&Ct.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Ct.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Ct.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Ct.instancingMorph===!1&&F.morphTexture!==null||Ct.envMap!==bt||X.fog===!0&&Ct.fog!==at||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==it.numPlanes||Ct.numIntersection!==it.numIntersection)||Ct.vertexAlphas!==Dt||Ct.vertexTangents!==Ot||Ct.morphTargets!==wt||Ct.morphNormals!==Qt||Ct.morphColors!==ue||Ct.toneMapping!==de||Ct.morphTargetsCount!==te)&&(ee=!0):(ee=!0,Ct.__version=X.version);let fn=Ct.currentProgram;ee===!0&&(fn=yr(X,z,F));let Zi=!1,je=!1,Bs=!1;const pe=fn.getUniforms(),An=Ct.uniforms;if(Rt.useProgram(fn.program)&&(Zi=!0,je=!0,Bs=!0),X.id!==T&&(T=X.id,je=!0),Zi||S!==A){Rt.buffers.depth.getReversed()?(et.copy(A.projectionMatrix),ad(et),od(et),pe.setValue(U,"projectionMatrix",et)):pe.setValue(U,"projectionMatrix",A.projectionMatrix),pe.setValue(U,"viewMatrix",A.matrixWorldInverse);const ci=pe.map.cameraPosition;ci!==void 0&&ci.setValue(U,St.setFromMatrixPosition(A.matrixWorld)),Xt.logarithmicDepthBuffer&&pe.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&pe.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,je=!0,Bs=!0)}if(F.isSkinnedMesh){pe.setOptional(U,F,"bindMatrix"),pe.setOptional(U,F,"bindMatrixInverse");const sn=F.skeleton;sn&&(sn.boneTexture===null&&sn.computeBoneTexture(),pe.setValue(U,"boneTexture",sn.boneTexture,w))}F.isBatchedMesh&&(pe.setOptional(U,F,"batchingTexture"),pe.setValue(U,"batchingTexture",F._matricesTexture,w),pe.setOptional(U,F,"batchingIdTexture"),pe.setValue(U,"batchingIdTexture",F._indirectTexture,w),pe.setOptional(U,F,"batchingColorTexture"),F._colorsTexture!==null&&pe.setValue(U,"batchingColorTexture",F._colorsTexture,w));const Gs=W.morphAttributes;if((Gs.position!==void 0||Gs.normal!==void 0||Gs.color!==void 0)&&Pt.update(F,W,fn),(je||Ct.receiveShadow!==F.receiveShadow)&&(Ct.receiveShadow=F.receiveShadow,pe.setValue(U,"receiveShadow",F.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(An.envMap.value=bt,An.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(An.envMapIntensity.value=z.environmentIntensity),je&&(pe.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ct.needsLights&&jh(An,Bs),at&&X.fog===!0&&ot.refreshFogUniforms(An,at),ot.refreshMaterialUniforms(An,X,K,J,p.state.transmissionRenderTarget[A.id]),da.upload(U,el(Ct),An,w)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(da.upload(U,el(Ct),An,w),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&pe.setValue(U,"center",F.center),pe.setValue(U,"modelViewMatrix",F.modelViewMatrix),pe.setValue(U,"normalMatrix",F.normalMatrix),pe.setValue(U,"modelMatrix",F.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const sn=X.uniformsGroups;for(let ci=0,li=sn.length;ci<li;ci++){const il=sn[ci];N.update(il,fn),N.bind(il,fn)}}return fn}function jh(A,z){A.ambientLightColor.needsUpdate=z,A.lightProbe.needsUpdate=z,A.directionalLights.needsUpdate=z,A.directionalLightShadows.needsUpdate=z,A.pointLights.needsUpdate=z,A.pointLightShadows.needsUpdate=z,A.spotLights.needsUpdate=z,A.spotLightShadows.needsUpdate=z,A.rectAreaLights.needsUpdate=z,A.hemisphereLights.needsUpdate=z}function Zh(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,z,W){Z.get(A.texture).__webglTexture=z,Z.get(A.depthTexture).__webglTexture=W;const X=Z.get(A);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||Nt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,z){const W=Z.get(A);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(A,z=0,W=0){I=A,C=z,P=W;let X=!0,F=null,at=!1,mt=!1;if(A){const bt=Z.get(A);if(bt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(U.FRAMEBUFFER,null),X=!1;else if(bt.__webglFramebuffer===void 0)w.setupRenderTarget(A);else if(bt.__hasExternalTextures)w.rebindTextures(A,Z.get(A.texture).__webglTexture,Z.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const wt=A.depthTexture;if(bt.__boundDepthTexture!==wt){if(wt!==null&&Z.has(wt)&&(A.width!==wt.image.width||A.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(A)}}const Dt=A.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(mt=!0);const Ot=Z.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ot[z])?F=Ot[z][W]:F=Ot[z],at=!0):A.samples>0&&w.useMultisampledRTT(A)===!1?F=Z.get(A).__webglMultisampledFramebuffer:Array.isArray(Ot)?F=Ot[W]:F=Ot,b.copy(A.viewport),D.copy(A.scissor),L=A.scissorTest}else b.copy(yt).multiplyScalar(K).floor(),D.copy(Lt).multiplyScalar(K).floor(),L=Jt;if(Rt.bindFramebuffer(U.FRAMEBUFFER,F)&&X&&Rt.drawBuffers(A,F),Rt.viewport(b),Rt.scissor(D),Rt.setScissorTest(L),at){const bt=Z.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+z,bt.__webglTexture,W)}else if(mt){const bt=Z.get(A.texture),Dt=z||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.__webglTexture,W||0,Dt)}T=-1},this.readRenderTargetPixels=function(A,z,W,X,F,at,mt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(At=At[mt]),At){Rt.bindFramebuffer(U.FRAMEBUFFER,At);try{const bt=A.texture,Dt=bt.format,Ot=bt.type;if(!Xt.textureFormatReadable(Dt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Xt.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=A.width-X&&W>=0&&W<=A.height-F&&U.readPixels(z,W,X,F,Vt.convert(Dt),Vt.convert(Ot),at)}finally{const bt=I!==null?Z.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(A,z,W,X,F,at,mt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Z.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&mt!==void 0&&(At=At[mt]),At){const bt=A.texture,Dt=bt.format,Ot=bt.type;if(!Xt.textureFormatReadable(Dt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Xt.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=A.width-X&&W>=0&&W<=A.height-F){Rt.bindFramebuffer(U.FRAMEBUFFER,At);const wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.bufferData(U.PIXEL_PACK_BUFFER,at.byteLength,U.STREAM_READ),U.readPixels(z,W,X,F,Vt.convert(Dt),Vt.convert(Ot),0);const Qt=I!==null?Z.get(I).__webglFramebuffer:null;Rt.bindFramebuffer(U.FRAMEBUFFER,Qt);const ue=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await rd(U,ue,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,at),U.deleteBuffer(wt),U.deleteSync(ue),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,z=null,W=0){A.isTexture!==!0&&(sr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,A=arguments[1]);const X=Math.pow(2,-W),F=Math.floor(A.image.width*X),at=Math.floor(A.image.height*X),mt=z!==null?z.x:0,At=z!==null?z.y:0;w.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,W,0,0,mt,At,F,at),Rt.unbindTexture()},this.copyTextureToTexture=function(A,z,W=null,X=null,F=0){A.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,A=arguments[1],z=arguments[2],F=arguments[3]||0,W=null);let at,mt,At,bt,Dt,Ot,wt,Qt,ue;const de=A.isCompressedTexture?A.mipmaps[F]:A.image;W!==null?(at=W.max.x-W.min.x,mt=W.max.y-W.min.y,At=W.isBox3?W.max.z-W.min.z:1,bt=W.min.x,Dt=W.min.y,Ot=W.isBox3?W.min.z:0):(at=de.width,mt=de.height,At=de.depth||1,bt=0,Dt=0,Ot=0),X!==null?(wt=X.x,Qt=X.y,ue=X.z):(wt=0,Qt=0,ue=0);const Ye=Vt.convert(z.format),te=Vt.convert(z.type);let Ct;z.isData3DTexture?(w.setTexture3D(z,0),Ct=U.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(w.setTexture2DArray(z,0),Ct=U.TEXTURE_2D_ARRAY):(w.setTexture2D(z,0),Ct=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,z.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,z.unpackAlignment);const Vn=U.getParameter(U.UNPACK_ROW_LENGTH),ee=U.getParameter(U.UNPACK_IMAGE_HEIGHT),fn=U.getParameter(U.UNPACK_SKIP_PIXELS),Zi=U.getParameter(U.UNPACK_SKIP_ROWS),je=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,de.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,de.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Dt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Ot);const Bs=A.isDataArrayTexture||A.isData3DTexture,pe=z.isDataArrayTexture||z.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const An=Z.get(A),Gs=Z.get(z),sn=Z.get(An.__renderTarget),ci=Z.get(Gs.__renderTarget);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,sn.__webglFramebuffer),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,ci.__webglFramebuffer);for(let li=0;li<At;li++)Bs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Z.get(A).__webglTexture,F,Ot+li),A.isDepthTexture?(pe&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Z.get(z).__webglTexture,F,ue+li),U.blitFramebuffer(bt,Dt,at,mt,wt,Qt,at,mt,U.DEPTH_BUFFER_BIT,U.NEAREST)):pe?U.copyTexSubImage3D(Ct,F,wt,Qt,ue+li,bt,Dt,at,mt):U.copyTexSubImage2D(Ct,F,wt,Qt,ue+li,bt,Dt,at,mt);Rt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else pe?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ct,F,wt,Qt,ue,at,mt,At,Ye,te,de.data):z.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,F,wt,Qt,ue,at,mt,At,Ye,de.data):U.texSubImage3D(Ct,F,wt,Qt,ue,at,mt,At,Ye,te,de):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,F,wt,Qt,at,mt,Ye,te,de.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,F,wt,Qt,de.width,de.height,Ye,de.data):U.texSubImage2D(U.TEXTURE_2D,F,wt,Qt,at,mt,Ye,te,de);U.pixelStorei(U.UNPACK_ROW_LENGTH,Vn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ee),U.pixelStorei(U.UNPACK_SKIP_PIXELS,fn),U.pixelStorei(U.UNPACK_SKIP_ROWS,Zi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,je),F===0&&z.generateMipmaps&&U.generateMipmap(Ct),Rt.unbindTexture()},this.copyTextureToTexture3D=function(A,z,W=null,X=null,F=0){return A.isTexture!==!0&&(sr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,A=arguments[2],z=arguments[3],F=arguments[4]||0),sr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,z,W,X,F)},this.initRenderTarget=function(A){Z.get(A).__webglFramebuffer===void 0&&w.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?w.setTextureCube(A,0):A.isData3DTexture?w.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?w.setTexture2DArray(A,0):w.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){C=0,P=0,I=null,Rt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return si}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Zt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Zt._getUnpackColorSpace()}}class Ua extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class __{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=gc,this.updateRanges=[],this.version=0,this.uuid=En()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=En()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Ge=new k;class Oc{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyMatrix4(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.applyNormalMatrix(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ge.fromBufferAttribute(this,e),Ge.transformDirection(t),this.setXYZ(e,Ge.x,Ge.y,Ge.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=vn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=se(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=se(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=vn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=vn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=vn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=vn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=se(e,this.array),n=se(n,this.array),i=se(i,this.array),r=se(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Oc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const iu=new k,su=new Gt,ru=new Gt,v_=new k,au=new It,Gr=new k,po=new Tn,ou=new It,mo=new ka;class x_ extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=ll,this.bindMatrix=new It,this.bindMatrixInverse=new It,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new ai),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Gr),this.boundingBox.expandByPoint(Gr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Tn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Gr),this.boundingSphere.expandByPoint(Gr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),po.copy(this.boundingSphere),po.applyMatrix4(i),t.ray.intersectsSphere(po)!==!1&&(ou.copy(i).invert(),mo.copy(t.ray).applyMatrix4(ou),!(this.boundingBox!==null&&mo.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,mo)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Gt,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===ll?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===wf?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;su.fromBufferAttribute(i.attributes.skinIndex,t),ru.fromBufferAttribute(i.attributes.skinWeight,t),iu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=ru.getComponent(r);if(a!==0){const o=su.getComponent(r);au.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(v_.copy(iu).applyMatrix4(au),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class yh extends ve{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Mh extends Ie{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Oe,u=Oe,h,f){super(null,a,o,c,l,u,i,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const cu=new It,y_=new It;class Bc{constructor(t=[],e=[]){this.uuid=En(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new It)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new It;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:y_;cu.multiplyMatrices(o,e[r]),cu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new Bc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Mh(e,t,t,nn,Mn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new yh),this.bones.push(a),this.boneInverses.push(new It().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Ti extends _e{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const hs=new It,lu=new It,Vr=[],uu=new ai,M_=new It,Ys=new fe,Ks=new Tn;class Sh extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ti(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,M_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ai),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),uu.copy(t.boundingBox).applyMatrix4(hs),this.boundingBox.union(uu)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Tn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,hs),Ks.copy(t.boundingSphere).applyMatrix4(hs),this.boundingSphere.union(Ks)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ks.copy(this.boundingSphere),Ks.applyMatrix4(n),t.ray.intersectsSphere(Ks)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,hs),lu.multiplyMatrices(n,hs),Ys.matrixWorld=lu,Ys.raycast(t,Vr);for(let a=0,o=Vr.length;a<o;a++){const c=Vr[a];c.instanceId=r,c.object=this,e.push(c)}Vr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Ti(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Mh(new Float32Array(i*this.count),i,this.count,Cc,Mn));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Eh extends Ln{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ut(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Ma=new k,Sa=new k,hu=new It,qs=new ka,Hr=new Tn,go=new k,fu=new k;class Gc extends ve{constructor(t=new Be,e=new Eh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Ma.fromBufferAttribute(e,i-1),Sa.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Ma.distanceTo(Sa);t.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(i),Hr.radius+=r,t.ray.intersectsSphere(Hr)===!1)return;hu.copy(i).invert(),qs.copy(t.ray).applyMatrix4(hu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){const d=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=l){const p=u.getX(_),y=u.getX(_+1),x=Wr(this,t,qs,c,p,y);x&&e.push(x)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(d),p=Wr(this,t,qs,c,_,g);p&&e.push(p)}}else{const d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let _=d,g=m-1;_<g;_+=l){const p=Wr(this,t,qs,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Wr(this,t,qs,c,m-1,d);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Wr(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(Ma.fromBufferAttribute(a,i),Sa.fromBufferAttribute(a,r),e.distanceSqToSegment(Ma,Sa,go,fu)>n)return;go.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(go);if(!(c<t.near||c>t.far))return{distance:c,point:fu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const du=new k,pu=new k;class S_ extends Gc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)du.fromBufferAttribute(e,i),pu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+du.distanceTo(pu);t.setAttribute("lineDistance",new ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class E_ extends Gc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Th extends Ln{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const mu=new It,vc=new ka,Xr=new Tn,Yr=new k;class T_ extends ve{constructor(t=new Be,e=new Th){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xr.copy(n.boundingSphere),Xr.applyMatrix4(i),Xr.radius+=r,t.ray.intersectsSphere(Xr)===!1)return;mu.copy(i).invert(),vc.copy(t.ray).applyMatrix4(mu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,_=d;m<_;m++){const g=l.getX(m);Yr.fromBufferAttribute(h,g),gu(Yr,g,c,i,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(h.count,a.start+a.count);for(let m=f,_=d;m<_;m++)Yr.fromBufferAttribute(h,m),gu(Yr,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gu(s,t,e,n,i,r,a){const o=vc.distanceSqToPoint(s);if(o<e){const c=new k;vc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class A_{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const u=n[i],f=n[i+1]-u,d=(a-u)/f;return(i+d)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new qt:new k);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new k,i=[],r=[],a=[],o=new k,c=new It;for(let d=0;d<=t;d++){const m=d/t;i[d]=this.getTangentAt(m,new k)}r[0]=new k,a[0]=new k;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),f=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),f<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(i[d-1],i[d]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(Re(i[d-1].dot(i[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(i[d],r[d])}if(e===!0){let d=Math.acos(Re(r[0].dot(r[t]),-1,1));d/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],d*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Vc(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let f=(a-r)/l-(o-r)/(l+u)+(o-a)/u,d=(o-a)/u-(c-a)/(u+h)+(c-o)/h;f*=u,d*=u,i(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Kr=new k,_o=new Vc,vo=new Vc,xo=new Vc;class b_ extends A_{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new k){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(Kr.subVectors(i[0],i[1]).add(i[0]),l=Kr);const h=i[o%r],f=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Kr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(u),d);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),_o.initNonuniformCatmullRom(l.x,h.x,f.x,u.x,m,_,g),vo.initNonuniformCatmullRom(l.y,h.y,f.y,u.y,m,_,g),xo.initNonuniformCatmullRom(l.z,h.z,f.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(_o.initCatmullRom(l.x,h.x,f.x,u.x,this.tension),vo.initCatmullRom(l.y,h.y,f.y,u.y,this.tension),xo.initCatmullRom(l.z,h.z,f.z,u.z,this.tension));return n.set(_o.calc(c),vo.calc(c),xo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new k().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Hc extends Be{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new k,f=new k,d=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const y=[],x=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let R=0;R<=e;R++){const C=R/e;h.x=-t*Math.cos(i+C*r)*Math.sin(a+x*o),h.y=t*Math.cos(a+x*o),h.z=t*Math.sin(i+C*r)*Math.sin(a+x*o),m.push(h.x,h.y,h.z),f.copy(h).normalize(),_.push(f.x,f.y,f.z),g.push(C+v,1-x),y.push(l++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){const x=u[p][y+1],v=u[p][y],R=u[p+1][y],C=u[p+1][y+1];(p!==0||a>0)&&d.push(x,v,C),(p!==n-1||c<Math.PI)&&d.push(v,R,C)}this.setIndex(d),this.setAttribute("position",new ke(m,3)),this.setAttribute("normal",new ke(_,3)),this.setAttribute("uv",new ke(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hc(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Wc extends Ln{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=sh,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class On extends Wc{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Re(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function qr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function w_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function R_(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function _u(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let c=0;c!==t;++c)i[a++]=s[o+c]}return i}function Ah(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}class vr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class C_ extends vr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ms,endingEnd:ms}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case gs:r=t,o=2*e-n;break;case _a:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case gs:a=t,c=2*n-e;break;case _a:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}const l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,p=-f*g+2*f*_-f*m,y=(1+f)*g+(-1.5-2*f)*_+(-.5+f)*m+1,x=(-1-d)*g+(1.5+d)*_+.5*m,v=d*g-d*_;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+y*a[l+R]+x*a[c+R]+v*a[h+R];return r}}class bh extends vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(i-e),h=1-u;for(let f=0;f!==o;++f)r[f]=a[l+f]*h+a[c+f]*u;return r}}class P_ extends vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Bn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=qr(e,this.TimeBufferType),this.values=qr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:qr(t.times,Array),values:qr(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new P_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new C_(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case hr:e=this.InterpolantFactoryMethodDiscrete;break;case fr:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return hr;case this.InterpolantFactoryMethodLinear:return fr;case this.InterpolantFactoryMethodSmooth:return Oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&w_(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Oa,r=t.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(i)c=!0;else{const h=o*n,f=h-n,d=h+n;for(let m=0;m!==n;++m){const _=e[h+m];if(_!==e[f+m]||_!==e[d+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const h=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Bn.prototype.TimeBufferType=Float32Array;Bn.prototype.ValueBufferType=Float32Array;Bn.prototype.DefaultInterpolation=fr;class zs extends Bn{constructor(t,e,n){super(t,e,n)}}zs.prototype.ValueTypeName="bool";zs.prototype.ValueBufferType=Array;zs.prototype.DefaultInterpolation=hr;zs.prototype.InterpolantFactoryMethodLinear=void 0;zs.prototype.InterpolantFactoryMethodSmooth=void 0;class wh extends Bn{}wh.prototype.ValueTypeName="color";class ks extends Bn{}ks.prototype.ValueTypeName="number";class I_ extends vr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e);let l=t*o;for(let u=l+o;l!==u;l+=4)Pe.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Ls extends Bn{InterpolantFactoryMethodLinear(t){return new I_(this.times,this.values,this.getValueSize(),t)}}Ls.prototype.ValueTypeName="quaternion";Ls.prototype.InterpolantFactoryMethodSmooth=void 0;class Fs extends Bn{constructor(t,e,n){super(t,e,n)}}Fs.prototype.ValueTypeName="string";Fs.prototype.ValueBufferType=Array;Fs.prototype.DefaultInterpolation=hr;Fs.prototype.InterpolantFactoryMethodLinear=void 0;Fs.prototype.InterpolantFactoryMethodSmooth=void 0;class Ds extends Bn{}Ds.prototype.ValueTypeName="vector";class xc{constructor(t="",e=-1,n=[],i=Lc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=En(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(L_(n[a]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(Bn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=R_(c);c=_u(c,1,u),l=_u(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ks(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let f=i[h];f||(i[h]=f=[]),f.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,f,d,m,_){if(d.length!==0){const g=[],p=[];Ah(d,g,p,m),g.length!==0&&_.push(new h(f,g,p))}},i=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){const d={};let m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let _=0;_<f[m].morphTargets.length;_++)d[f[m].morphTargets[_]]=-1;for(const _ in d){const g=[],p=[];for(let y=0;y!==f[m].morphTargets.length;++y){const x=f[m];g.push(x.time),p.push(x.morphTarget===_?1:0)}i.push(new ks(".morphTargetInfluence["+_+"]",g,p))}c=d.length*a}else{const d=".bones["+e[h].name+"]";n(Ds,d+".position",f,"pos",i),n(Ls,d+".quaternion",f,"rot",i),n(Ds,d+".scale",f,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function k_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ks;case"vector":case"vector2":case"vector3":case"vector4":return Ds;case"color":return wh;case"quaternion":return Ls;case"bool":case"boolean":return zs;case"string":return Fs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function L_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=k_(s.type);if(s.times===void 0){const e=[],n=[];Ah(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Mi={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class D_{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){const d=l[h],m=l[h+1];if(d.global&&(d.lastIndex=0),d.test(u))return m}return null}}}const U_=new D_;class Os{constructor(t){this.manager=t!==void 0?t:U_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Os.DEFAULT_MATERIAL_NAME="__DEFAULT";const qn={};class N_ extends Error{constructor(t,e){super(t),this.response=e}}class Rh extends Os{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Mi.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(qn[t]!==void 0){qn[t].push({onLoad:e,onProgress:n,onError:i});return}qn[t]=[],qn[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=qn[t],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0;let _=0;const g=new ReadableStream({start(p){y();function y(){h.read().then(({done:x,value:v})=>{if(x)p.close();else{_+=v.byteLength;const R=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:d});for(let C=0,P=u.length;C<P;C++){const I=u[C];I.onProgress&&I.onProgress(R)}p.enqueue(v),y()}},x=>{p.error(x)})}}});return new Response(g)}else throw new N_(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Mi.add(t,l);const u=qn[t];delete qn[t];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onLoad&&d.onLoad(l)}}).catch(l=>{const u=qn[t];if(u===void 0)throw this.manager.itemError(t),l;delete qn[t];for(let h=0,f=u.length;h<f;h++){const d=u[h];d.onError&&d.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class z_ extends Os{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Mi.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=pr("img");function c(){u(),Mi.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){u(),i&&i(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Ch extends Os{constructor(t){super(t)}load(t,e,n,i){const r=new Ie,a=new z_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Xc extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const yo=new It,vu=new k,xu=new k;class Yc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new It,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nc,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;vu.setFromMatrixPosition(t.matrixWorld),e.position.copy(vu),xu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(xu),e.updateMatrixWorld(),yo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(yo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class F_ extends Yc{constructor(){super(new He(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Ps*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class O_ extends Xc{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new F_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const yu=new It,js=new k,Mo=new k;class B_ extends Yc{constructor(){super(new He(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new qt(4,2),this._viewportCount=6,this._viewports=[new Gt(2,1,1,1),new Gt(0,1,1,1),new Gt(3,1,1,1),new Gt(1,1,1,1),new Gt(3,0,1,1),new Gt(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),js.setFromMatrixPosition(t.matrixWorld),n.position.copy(js),Mo.copy(n.position),Mo.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Mo),n.updateMatrixWorld(),i.makeTranslation(-js.x,-js.y,-js.z),yu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yu)}}class G_ extends Xc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new B_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class V_ extends Yc{constructor(){super(new La(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Ph extends Xc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new V_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class lr{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Ih extends Be{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class H_ extends Os{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Mi.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Mi.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Mi.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Mi.add(t,c),r.manager.itemStart(t)}}class W_{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){o.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){Pe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const a=this._workIndex*r;Pe.multiplyQuaternionsFlat(t,a,t,e,t,n),Pe.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){const a=1-i;for(let o=0;o!==r;++o){const c=e+o;t[c]=t[c]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){const o=e+a;t[o]=t[o]+t[n+a]*i}}}const Kc="\\[\\]\\.:\\/",X_=new RegExp("["+Kc+"]","g"),qc="[^"+Kc+"]",Y_="[^"+Kc.replace("\\.","")+"]",K_=/((?:WC+[\/:])*)/.source.replace("WC",qc),q_=/(WCOD+)?/.source.replace("WCOD",Y_),j_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qc),Z_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qc),$_=new RegExp("^"+K_+q_+j_+Z_+"$"),J_=["material","materials","bones","map"];class Q_{constructor(t,e,n){const i=n||ne.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ne{constructor(t,e,n){this.path=e,this.parsedPath=n||ne.parseTrackName(e),this.node=ne.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ne.Composite(t,e,n):new ne(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(X_,"")}static parseTrackName(t){const e=$_.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);J_.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=ne.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[i];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ne.Composite=Q_;ne.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ne.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ne.prototype.GetterByBindingType=[ne.prototype._getValue_direct,ne.prototype._getValue_array,ne.prototype._getValue_arrayElement,ne.prototype._getValue_toArray];ne.prototype.SetterByBindingTypeAndVersioning=[[ne.prototype._setValue_direct,ne.prototype._setValue_direct_setNeedsUpdate,ne.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_array,ne.prototype._setValue_array_setNeedsUpdate,ne.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_arrayElement,ne.prototype._setValue_arrayElement_setNeedsUpdate,ne.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ne.prototype._setValue_fromArray,ne.prototype._setValue_fromArray_setNeedsUpdate,ne.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class tv{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,a=r.length,o=new Array(a),c={endingStart:ms,endingEnd:ms};for(let l=0;l!==a;++l){const u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Rf,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=t/a,l[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const c=(t-r)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Pf:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Lc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const a=n===Cf;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===nh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){const o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=gs,i.endingEnd=gs):(t?i.endingStart=this.zeroSlopeAtStart?gs:ms:i.endingStart=_a,e?i.endingEnd=this.zeroSlopeAtEnd?gs:ms:i.endingEnd=_a)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=e,o[1]=r+t,c[1]=n,this}}const ev=new Float32Array(1);class nv extends ji{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){const f=i[h],d=f.name;let m=u[d];if(m!==void 0)++m.referenceCount,a[h]=m;else{if(m=a[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}const _=e&&e._propertyBindings[h].binding.parsedPath;m=new W_(ne.create(n,d,_),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),a[h]=m}o[h].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=t._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),t._byClipCacheIndex=null;const h=o.actionByRoot,f=(t._localRoot||this._root).uuid;delete h[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new bh(new Float32Array(2),new Float32Array(2),1,ev),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let a=typeof t=="string"?xc.findByName(i,t):t;const o=a!==null?a.uuid:t,c=this._actionsByClip[o];let l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Lc),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;const u=new tv(this,a,e,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(t,e){const n=e||this._root,i=n.uuid,r=typeof t=="string"?xc.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,r,a);const o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){const l=a[o];this._deactivateAction(l);const u=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,c=o[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Tc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Tc);const E={YAR:40,ZC:206,ZK:-200,SP:3.6,SPK:-55,SPG:196,SPY:1.5,YILANLI:38,ORME:74.6,BITIS:10,RY:20,POD:3.2,YURU:1.4,SIRA:25,BAS:.64,YUK:.42,GAL:3.6,SUT:5.2,NDUZ:34,NYAY:13,KATM:62};E.TEPE=E.POD+E.SIRA*E.YUK;E.DER=E.YURU+E.SIRA*E.BAS;E.MOD=(E.ZC-E.ZK)/E.NDUZ;E.NM=2*E.NDUZ+E.NYAY;E.KATG=E.MOD;E.KATZ=E.ZC-(E.KATM-E.NDUZ-E.NYAY+1)*E.MOD;E.BITIS=E.KATZ;E.LE1=E.BITIS-E.SPK;E.LN=Math.PI*E.RY;E.LW=E.SPG-E.SPK;E.LS=Math.PI*E.RY;E.LE2=E.SPG-E.BITIS;E.SN=E.LE1;E.SW=E.SN+E.LN;E.SS=E.SW+E.LW;E.SE=E.SS+E.LS;E.TUR=E.SE+E.LE2;E.TURLAR=7;E.KAPI=[-37,-31,-25,-19,-13,-7,7,13,19,25,31,37];E.KAPIEN=1.9;E.KAPIDER=9.4;const gn=(s,t)=>(s-t+E.TUR*1.5)%E.TUR-E.TUR/2;function kh(s,t,e,n){const i=E.SP+t;if(s=(s%E.TUR+E.TUR)%E.TUR,s<E.SN)e.set(i,0,E.BITIS-s);else if(s<E.SW){const r=(s-E.SN)/E.RY;e.set(Math.cos(r)*i,0,E.SPK-Math.sin(r)*i)}else if(s<E.SS)e.set(-i,0,E.SPK+(s-E.SW));else if(s<E.SE){const r=(s-E.SS)/E.RY;e.set(-Math.cos(r)*i,0,E.SPG+Math.sin(r)*i)}else e.set(i,0,E.SPG-(s-E.SE));return e}function mr(s,t){return t<E.SPK?E.SN+Math.atan2(E.SPK-t,s)*E.RY:t>E.SPG?E.SS+Math.atan2(t-E.SPG,-s)*E.RY:s<0?E.SW+(t-E.SPK):t<=E.BITIS?E.BITIS-t:E.TUR-(t-E.BITIS)}function kn(s,t,e){const n=Math.min(Math.max(t,E.SPK),E.SPG),i=s,r=t-n,a=Math.hypot(i,r);return e&&(a>1e-5?e.set(i/a,0,r/a):e.set(s<0?-1:1,0,0)),a-E.SP}function iv(s,t=0){for(const e of E.KAPI)if(Math.abs(s-e)<E.KAPIEN+t)return e;return null}function jc(s,t,e){let n,i,r;if(t<=E.ZC){n=E.YAR-Math.abs(s),i=s>0?-1:1,r=0;const a=t-E.ZK,o=a<n?iv(s):null;o!==null&&a>-E.KAPIDER?a<0&&(n=E.KAPIEN-Math.abs(s-o),i=s>o?-1:1):a<n&&(n=a,i=0,r=1)}else{const a=Math.hypot(s,t-E.ZC);n=E.YAR-a,i=-s/Math.max(a,1e-5),r=-(t-E.ZC)/Math.max(a,1e-5)}return e&&e.set(i,0,r),n}const un=(s,t,e)=>new k(s,t,e),Me={uZaman:{value:0},uRuzgar:{value:new Gt(0,0,0,.25)},uGunes:{value:un(.893,.407,-.19).normalize()},uIsik:{value:un(1.31,1.065,.785)},uGok:{value:un(.43,.425,.44)},uYer:{value:un(.345,.27,.2)},uSis:{value:new Gt(1.45,1.22,.9,.0011)},uSisGunes:{value:un(2,1.5,.9)},uFirca:{value:null},uGY:{value:null},uGO:{value:null},uGU:{value:null},uGYM:{value:new It},uGOM:{value:new It},uGUM:{value:new It},uGolgeBoy:{value:new Gt(1/4096,1/2048,1/8192,1/2048)},uEkip:{value:[new Gt,new Gt,new Gt,new Gt]}},sv=`
#include <common>
#include <skinning_pars_vertex>
attribute vec4 aRenk;
#ifdef KALABALIK
attribute vec4 iYer; attribute vec4 iRenk; attribute vec4 iEk; attribute vec3 aKol;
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
    float s = iRenk.a;
    float yakin = 0.0;
    for (int i = 0; i < 4; i++) { float d = distance(iYer.xz, uEkip[i].xz); yakin = max(yakin, uEkip[i].w * (1.0 - smoothstep(14.0, 60.0, d))); }
    float istek = uRuzgar.w * 0.9 + yakin * 0.85;
    float dalga = 0.5 + 0.5 * sin(uZaman * (0.7 + s * 0.9) + s * 40.0 + (iYer.x + iYer.z) * 0.05);
    float kalk = smoothstep(0.35, 0.75, istek + (dalga - 0.5) * 0.5 - h1(s * 91.7) * 0.55 + 0.2);
    float zip = abs(sin(uZaman * (4.0 + s * 3.0) + s * 60.0)) * kalk * (0.03 + 0.10 * istek);
    float kol = kalk * step(0.3, h1(s * 17.3)) * (0.6 + 0.4 * sin(uZaman * (5.0 + s * 4.0) + s * 30.0));
    vec3 q = transformed + aKol * kol;
    q.y *= iEk.y;
    q.x += sin(uZaman * (1.5 + s) + s * 50.0) * 0.03 * q.y;
    q.y += zip - iEk.z * (1.0 - kalk);
    float c = cos(iYer.w), si = sin(iYer.w);
    vec3 wn = vec3(objectNormal.x * c + objectNormal.z * si, objectNormal.y, -objectNormal.x * si + objectNormal.z * c);
    vec4 w = vec4(iYer.xyz + vec3(q.x * c + q.z * si, q.y, -q.x * si + q.z * c), 1.0);
    float parca = aRenk.a;
    vec3 ten = mix(vec3(0.60, 0.40, 0.28), vec3(0.36, 0.23, 0.15), iEk.x);
    vec3 sac = mix(vec3(0.09, 0.065, 0.05), vec3(0.40, 0.31, 0.22), h1(s * 7.7) * h1(s * 3.1));
    vC = vec4(parca < 0.5 ? iRenk.rgb * aRenk.rgb : (parca < 1.5 ? ten * aRenk.rgb : sac), 1.0);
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
}`,rv=`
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
  vec3 r = alb * (cev + uIsik * is);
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
vec2 akis(vec3 w) { float zz = w.z - ${E.SPG.toFixed(1)}; if (zz <= 0.0) return vec2(w.z, abs(w.x)); return vec2(${E.SPG.toFixed(1)} + atan(zz, abs(w.x)) * 20.0, length(vec2(w.x, zz))); }
float izler(vec2 u, float sik, float en, float tohum, out float kab) {
  float x = u.y * sik + (fir(vec2(u.x * 0.0045, tohum)).g - 0.5) * 5.0 * sik * 0.55; float id = floor(x); float q = fract(x) - 0.5;
  float acik = step(0.42, hash1(id * 7.7 + tohum * 31.0)); float k = smoothstep(en, en * 0.25, abs(q)); kab = (q > 0.0 ? 1.0 : -1.0) * k * acik;
  return k * acik * smoothstep(0.15, 0.6, fir(vec2(u.x * 0.011 + id * 0.37, id * 0.13)).r);
}
#endif
vec3 Albedo(inout vec3 n, out vec3 f1) {
  vec3 nd = normalize(vNd);
  f1 = ucYon(vDur * uFircaOlcek, nd); vec3 f2 = ucYon(vDur * uFircaOlcek * 0.19 + 0.31, nd);
  vec3 a;
  #if defined(ZEMIN)
    vec2 u = akis(vW); float uz = length(vW - cameraPosition);
    vec3 a1 = fir(u * vec2(0.05, 0.16)), a2 = fir(u * vec2(0.012, 0.055) + 0.4), a3 = fir(vW.xz * 0.055), ince = fir(u * vec2(0.16, 0.62) + 0.2);
    float k1, k2; float z1 = izler(u, 1.15, 0.15, 0.13, k1), z2 = izler(u + vec2(0.0, 0.31), 0.72, 0.10, 0.57, k2);
    float yak = clamp(1.3 - uz / 70.0, 0.0, 1.0); float iz = clamp(z1 * 0.8 + z2 * 0.7, 0.0, 1.0) * mix(0.35, 1.0, yak);
    a = uRenk; a *= 1.0 + (a1.r - 0.5) * 0.18 + (a2.g - 0.5) * 0.22 + (a3.g - 0.5) * 0.20 + (ince.b - 0.5) * 0.14 * yak;
    a = mix(a, uRenk2 * (1.0 + (a1.g - 0.5) * 0.5), iz * 0.72); a += uRenk * 0.30 * clamp(-(k1 + k2), 0.0, 1.0) * yak * iz * 2.0;
    a = mix(a, a * vec3(1.12, 0.97, 0.80), clamp((a2.r - 0.5) * 1.4, 0.0, 1.0)); a = mix(a, a * vec3(0.92, 0.96, 1.0), clamp((0.48 - a3.b) * 1.2, 0.0, 1.0));
    vec2 h = huc(u * vec2(1.15, 1.5)); float na = smoothstep(0.16, 0.10, h.x) * smoothstep(0.03, 0.09, h.x) * yak * smoothstep(0.42, 0.62, a2.b); a *= 1.0 - 0.38 * na;
    float zs = clamp(vW.z, ${E.SPK.toFixed(1)}, ${E.SPG.toFixed(1)}); float ds = length(vec2(vW.x, vW.z - zs)) - ${E.SP.toFixed(1)};
    float dw = vW.z <= ${E.ZC.toFixed(1)} ? ${E.YAR.toFixed(1)} - abs(vW.x) : ${E.YAR.toFixed(1)} - length(vec2(vW.x, vW.z - ${E.ZC.toFixed(1)}));
    a *= mix(0.66, 1.0, smoothstep(0.0, 1.5, ds + (a1.g - 0.5) * 0.5)) * mix(0.70, 1.0, smoothstep(0.0, 1.8, dw + (a1.b - 0.5) * 0.5));
    float cz = smoothstep(0.30, 0.16, abs(vW.z - ${E.BITIS.toFixed(1)} + (a3.r - 0.5) * 0.1)) * step(${E.SP.toFixed(1)}, vW.x) * smoothstep(0.2, 0.55, ince.r + 0.2);
    a = mix(a, vec3(0.88, 0.86, 0.80), cz * 0.85);                         // bitiş çizgisi: kireç
    #ifdef IZ
    {                                                                      // yarışın bıraktığı izler
      vec2 iu = (vW.xz - uIzAlan.xy) * uIzAlan.zw; vec4 t0 = texture(uIz, iu);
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
    // köşe rengi: r koyuluk (bacak, burun, yele), g dip gölgesi, b benek
    vec2 h = huc(vec2(vDur.z * 13.0 + vDur.x * 4.0, vDur.y * 13.0) + f1.rg * 0.7); float ben = smoothstep(0.12, 0.44, h.y - h.x) * vC.b;
    float k = clamp(vC.r + (f1.r - 0.5) * 0.22 + (f2.g - 0.5) * 0.18, 0.0, 1.0);
    a = mix(uRenk * mix(1.0, 0.86 + 0.26 * ben, uBenek), uRenk2, k) * mix(0.42, 1.0, vC.g);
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
}`;function ge(s={}){const t={};(s.tur||[]).forEach(i=>{t[i]=1}),s.cift===!0&&(t.CIFT=1);const e={...Me,uYazi:{value:s.yazi||null},uRenk:{value:un(...s.renk||[1,1,1])},uRenk2:{value:un(...s.renk2||[.08,.07,.07])},uBenek:{value:s.benek??1},uBlok:{value:new Gt(...s.blok||[1.6,.7,.02,1])},uParlak:{value:new Gt(...s.parlak||[0,0,0,0])},uFircaOlcek:{value:s.olcek??.35},uFircaGuc:{value:s.firca??.35},uLekeGuc:{value:s.leke??.35},uTarama:{value:s.tarama??.35},uYaziGuc:{value:s.yaziGuc??.5},uCizgi:{value:s.cizgi??1},uEsnek:{value:s.esnek??1}};s.iz&&(t.IZ=1,e.uIz={value:s.iz.rt.texture},e.uIzAlan={value:s.iz.alan});const n=new qe({glslVersion:va,defines:t,uniforms:e,vertexShader:sv,fragmentShader:rv,side:s.cift?_n:Dn});return n.name=s.ad||"boya",n}function av(){return new qe({glslVersion:va,side:We,depthWrite:!1,uniforms:{uFirca:Me.uFirca,uGunes:Me.uGunes,uZaman:Me.uZaman,uTepe:{value:un(1.5,1.3,.96)},uOrta:{value:un(1.95,1.5,.95)},uUfuk:{value:un(2.5,1.85,1.08)},uGunesR:{value:un(3,2.3,1.36)},uBulut:{value:un(1.35,1.22,1.05)}},vertexShader:"varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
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
}`})}const fs=new k;class ov{constructor(t,e={}){this.L=Me.uGunes.value;const n=e.yakin||4096,i=e.orta||2048,r=e.uzak||[8192,2048],a=(o,c)=>{const l=new Ph(16777215,0);return l.castShadow=!0,l.shadow.mapSize.set(o,c),t.add(l,l.target),l};this.yakin=a(n,n),this.orta=a(i,i),this.uzak=a(r[0],r[1]),this.uzak.shadow.autoUpdate=!1,this.z=this.L.clone(),this.x=new k(0,1,0).cross(this.z).normalize(),this.y=this.z.clone().cross(this.x),this._kur(this.yakin,34,n),this._kur(this.orta,150,i),this._uzakKur(),Me.uGolgeBoy.value.set(1/n,1/i,1/r[0],1/r[1]),Me.uGYM.value=this.yakin.shadow.matrix,Me.uGOM.value=this.orta.shadow.matrix,Me.uGUM.value=this.uzak.shadow.matrix}_kur(t,e,n){const i=t.shadow.camera;i.left=-e,i.right=e,i.top=e,i.bottom=-e,i.near=60,i.far=420,i.updateProjectionMatrix(),t.userData.piksel=2*e/n}_uzakKur(){const t=new k(0,10,28),e=t.clone().addScaledVector(this.L,420),n=[1e9,-1e9,1e9,-1e9,1e9,-1e9];for(const r of[-66,66])for(const a of[-1,38])for(const o of[-216,272]){const c=fs.set(r,a,o).sub(e),l=c.dot(this.x),u=c.dot(this.y),h=-c.dot(this.z);n[0]=Math.min(n[0],l),n[1]=Math.max(n[1],l),n[2]=Math.min(n[2],u),n[3]=Math.max(n[3],u),n[4]=Math.min(n[4],h),n[5]=Math.max(n[5],h)}const i=this.uzak.shadow.camera;i.left=n[0]-2,i.right=n[1]+2,i.bottom=n[2]-2,i.top=n[3]+2,i.near=n[4]-5,i.far=n[5]+5,i.updateProjectionMatrix(),this.uzak.position.copy(e),this.uzak.target.position.copy(t),this.uzakOlcu=[(i.right-i.left)/this.uzak.shadow.mapSize.x,(i.top-i.bottom)/this.uzak.shadow.mapSize.y]}guncelle(t,e){const n=(i,r)=>{fs.copy(t).addScaledVector(e,r),fs.y=0;const a=i.userData.piksel,o=Math.round(fs.dot(this.x)/a)*a,c=Math.round(fs.dot(this.y)/a)*a,l=fs.dot(this.z);i.target.position.set(0,0,0).addScaledVector(this.x,o).addScaledVector(this.y,c).addScaledVector(this.z,l),i.position.copy(i.target.position).addScaledVector(this.L,240)};n(this.yakin,12),n(this.orta,55),Me.uGY.value=this.yakin.shadow.map?this.yakin.shadow.map.texture:null,Me.uGO.value=this.orta.shadow.map?this.orta.shadow.map.texture:null,Me.uGU.value=this.uzak.shadow.map?this.uzak.shadow.map.texture:null}pisir(t,e,n,i,r){i.traverse(o=>{o.isMesh&&!o.userData.golgesiz&&(o.castShadow=!0)});const a=r.visible;r.visible=!1,this.uzak.shadow.needsUpdate=!0,t.render(e,n),i.traverse(o=>{o.isMesh&&(o.castShadow=!1)}),r.visible=a,Me.uGU.value=this.uzak.shadow.map?this.uzak.shadow.map.texture:null}}const Lh=new Be;Lh.setAttribute("position",new ke([-1,-1,0,3,-1,0,-1,3,0],3));const cv="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",lv=`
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
  vec3 nl = texture2D(tNormal, vUv - vec2(e.x, 0.0)).xyz, nr = texture2D(tNormal, vUv + vec2(e.x, 0.0)).xyz, nt = texture2D(tNormal, vUv + vec2(0.0, e.y)).xyz, nb = texture2D(tNormal, vUv - vec2(0.0, e.y)).xyz;
  float ne = max(length(nl - nr), length(nt - nb)) * 2.0;
  float zn = uNF.x / max(max(i0, max(il, ir)), max(it, ib));                      // en yakın komşunun uzaklığı
  float c = max(smoothstep(0.012, 0.05, de), smoothstep(0.45, 1.2, ne) * clamp(1.2 - zn / 95.0, 0.0, 1.0) * 0.85);
  c *= mix(1.0, 0.38, clamp(zn / 230.0, 0.0, 1.0)) * max(n0.a, step(0.02, de) * 0.6);
  r = mix(r, uCRenk * (0.6 + 0.8 * dot(r, vec3(0.33))), clamp(c * uCizgi, 0.0, 1.0));
  gl_FragColor = vec4(r, 1.0);
}`,uv=`
uniform sampler2D tGirdi; uniform sampler2D tKagit; uniform float uDoy; uniform float uKon; uniform float uKose; uniform float uPoz; uniform float uOl; uniform float uKarart;
varying vec2 vUv;
void main() {
  vec3 r = texture2D(tGirdi, vUv).rgb * uPoz;
  r = (r * (2.51 * r + 0.03)) / (r * (2.43 * r + 0.59) + 0.14);                // film eğrisi
  float g = dot(r, vec3(0.3, 0.56, 0.14)); r = mix(vec3(g) * vec3(1.05, 0.99, 0.90), r, uDoy); r = max(vec3(0.0), (r - 0.24) * uKon + 0.24); r = mix(r, sqrt(r) * 0.42, 0.22 * (1.0 - smoothstep(0.0, 0.10, g)));    // koyular tıkanmasın
  float kagit = texture2D(tKagit, gl_FragCoord.xy / (512.0 * uOl)).r - 0.5; r *= 1.0 + kagit * 0.16;
  vec2 q = vUv - 0.5; r *= 1.0 - uKose * smoothstep(0.28, 0.85, dot(q, q) * 2.3);
  r = pow(clamp(r, 0.0, 1.0), vec3(1.0 / 2.2)) * (1.0 - uKarart);
  gl_FragColor = vec4(r, 1.0);
}`;class hv{constructor(t,e){this.r=t,this.kam=new La(-1,1,1,-1,0,1),this.ic=1,this.rtA=new Nn(4,4,{count:2,type:qi,minFilter:Ce,magFilter:Ce,depthTexture:new Fc(4,4)}),this.rtA.textures[1].minFilter=this.rtA.textures[1].magFilter=Oe,this.rtB=new Nn(4,4,{type:qi,minFilter:Ce,magFilter:Ce,depthBuffer:!1});const n=(r,a)=>new qe({uniforms:a,vertexShader:cv,fragmentShader:r,depthTest:!1,depthWrite:!1});this.boyaM=n(lv,{tRenk:{value:this.rtA.textures[0]},tNormal:{value:this.rtA.textures[1]},tDerin:{value:this.rtA.depthTexture},uCoz:{value:new qt(4,4)},uNF:{value:new qt(.3,1500)},uBoy:{value:3.2},uCizgi:{value:1},uKalin:{value:1.3},uCRenk:{value:new k(.105,.068,.05)},uHam:{value:0}}),this.sonM=n(uv,{tGirdi:{value:this.rtB.texture},tKagit:{value:e},uDoy:{value:.97},uKon:{value:1.15},uKose:{value:.34},uPoz:{value:.41},uOl:{value:1},uKarart:{value:0}});const i=r=>{const a=new Ua,o=new fe(Lh,r);return o.frustumCulled=!1,a.add(o),a};this.sahB=i(this.boyaM),this.sahS=i(this.sonM)}boyut(t,e,n){this.ic=n;const i=Math.max(8,Math.round(t*n)),r=Math.max(8,Math.round(e*n));i===this.rtA.width&&r===this.rtA.height||(this.rtA.setSize(i,r),this.rtB.setSize(i,r),this.boyaM.uniforms.uCoz.value.set(i,r),this.sonM.uniforms.uOl.value=e/1080)}ciz(t,e,n){const i=this.r;i.setRenderTarget(this.rtA),i.render(t,e),this.boyaM.uniforms.uNF.value.set(e.near,e.far),i.setRenderTarget(this.rtB),i.render(this.sahB,this.kam),n&&(i.autoClear=!1,i.render(n,e),i.autoClear=!0),i.setRenderTarget(null),i.render(this.sahS,this.kam)}}class Fe{constructor(){this.p=[],this.c=[],this.u=[],this.i=[],this.n=0}v(t,e,n,i,r=0,a=0){return this.p.push(t,e,n),this.c.push(i[0],i[1],i[2],i[3]??1),this.u.push(r,a),this.n++}dort(t,e,n,i,r,a,o){const c=e[0]-t[0],l=e[1]-t[1],u=e[2]-t[2],h=i[0]-t[0],f=i[1]-t[1],d=i[2]-t[2];let m=l*d-u*f,_=u*h-c*d,g=c*f-l*h;if(m*m+_*_+g*g<1e-12){const R=n[0]-t[0],C=n[1]-t[1],P=n[2]-t[2];m=l*P-u*C,_=u*R-c*P,g=c*C-l*R}const p=a?m*a[0]+_*a[1]+g*a[2]<0:!1,y=Array.isArray(r[0])?r:[r,r,r,r],x=this.n,v=[t,e,n,i];for(let R=0;R<4;R++)this.v(v[R][0],v[R][1],v[R][2],y[R],o?o[R][0]:0,o?o[R][1]:0);return p?this.i.push(x,x+2,x+1,x,x+3,x+2):this.i.push(x,x+1,x+2,x,x+2,x+3),this}kutu(t,e,n,i,r,a,o,c={}){const l=Math.cos(c.ry||0),u=Math.sin(c.ry||0),h=i/2,f=r/2,d=a/2,m=c.alt!=null?[o[0]*c.alt,o[1]*c.alt,o[2]*c.alt,o[3]??1]:o,_=c.u0||0,g=(x,v,R)=>[t+x*l+R*u,e+v,n-x*u+R*l],p=(x,v)=>[x*l+v*u,0,-x*u+v*l],y=(x,v,R,C,P,I,T)=>this.dort(g(x,-f,v),g(R,-f,C),g(R,f,C),g(x,f,v),[m,m,o,o],p(P,I),[[_,e-f],[_+T,e-f],[_+T,e+f],[_,e+f]]);return y(-h,d,h,d,0,1,i),y(h,-d,-h,-d,0,-1,i),y(h,d,h,-d,1,0,a),y(-h,-d,-h,d,-1,0,a),c.ustYok||this.dort(g(-h,f,-d),g(h,f,-d),g(h,f,d),g(-h,f,d),c.ust?[o[0]*c.ust,o[1]*c.ust,o[2]*c.ust,o[3]??1]:o,[0,1,0],[[0,0],[i,0],[i,a],[0,a]]),c.altVar&&this.dort(g(-h,-f,-d),g(h,-f,-d),g(h,-f,d),g(-h,-f,d),m,[0,-1,0]),this}torna(t,e,n,i,r,a=16,o={}){const c=o.a0??0,l=o.a1??Math.PI*2,u=Array.isArray(r[0])?r:i.map(()=>r),h=o.duz!==!1,f=o.ur??1,d=(_,g,p)=>{const y=this.n;for(let x=0;x<=a;x++){const v=c+(l-c)*x/a;this.v(t+Math.cos(v)*_,e+g,n+Math.sin(v)*_,p,v*f,e+g)}return y};let m=h?-1:d(i[0][0],i[0][1],u[0]);for(let _=0;_<i.length-1;_++){const g=h?d(i[_][0],i[_][1],u[_]):m,p=d(i[_+1][0],i[_+1][1],u[_+1]);for(let y=0;y<a;y++)this.i.push(g+y,p+y,p+y+1,g+y,p+y+1,g+y+1);m=p}if(o.kapak){const[_,g]=i[i.length-1],p=u[u.length-1],y=this.v(t,e+g,n,p),x=d(_,g,p);for(let v=0;v<a;v++)this.i.push(y,x+v+1,x+v)}return this}kare(t,e,n,i,r,a,o,c={}){const l=[[-1,-1],[1,-1],[1,1],[-1,1]],u=c.k1||o,h=Math.cos(c.ry||0),f=Math.sin(c.ry||0),d=(m,_,g)=>[t+m*h+g*f,_,n-m*f+g*h];for(let m=0;m<4;m++){const _=l[m],g=l[(m+1)%4],p=i/2,y=a/2,x=(_[0]+g[0])/2,v=(_[1]+g[1])/2,R=c.yuzUv?[[(m+1)/4,0],[m/4,0],[m/4,1],[(m+1)/4,1]]:c.tekUv?[[1,0],[0,0],[0,1],[1,1]]:[[m*7.3,e],[m*7.3+i,e],[m*7.3+i,r],[m*7.3,r]];this.dort(d(_[0]*p,e,_[1]*p),d(g[0]*p,e,g[1]*p),d(g[0]*y,r,g[1]*y),d(_[0]*y,r,_[1]*y),[o,o,u,u],[x*h+v*f,.001,-x*f+v*h],R)}return c.ust!==!1&&this.dort(d(-a/2,r,-a/2),d(a/2,r,-a/2),d(a/2,r,a/2),d(-a/2,r,a/2),u,[0,1,0]),this}boru(t,e,n,i=8,r={}){const a=t.length,o=!!r.kapali,c=typeof e=="function"?e:()=>e,l=typeof n=="function"?n:()=>n,u=r.yass??1,h=new k,f=new k,d=new k,m=new k;let _=null;const g=[];for(let y=0;y<a;y++){const x=t[o?(y-1+a)%a:Math.max(y-1,0)],v=t[o?(y+1)%a:Math.min(y+1,a-1)];h.set(v[0]-x[0],v[1]-x[1],v[2]-x[2]).normalize(),_?f.copy(_):(f.set(0,1,0),Math.abs(h.y)>.9&&f.set(1,0,0)),f.addScaledVector(h,-f.dot(h)).normalize(),d.crossVectors(h,f),_=f.clone();const R=a>1?y/(a-1):0,C=c(R),P=l(R),I=this.n;for(let T=0;T<=i;T++){const S=T/i*Math.PI*2;m.set(0,0,0).addScaledVector(f,Math.cos(S)*C*u).addScaledVector(d,Math.sin(S)*C),this.v(t[y][0]+m.x,t[y][1]+m.y,t[y][2]+m.z,P,T/i,R)}g.push(I)}const p=o?a:a-1;for(let y=0;y<p;y++){const x=g[y],v=g[(y+1)%a];for(let R=0;R<i;R++)this.i.push(x+R,x+R+1,v+R+1,x+R,v+R+1,v+R)}if(!o&&r.uc!==!1)for(const[y,x]of[[0,!0],[a-1,!1]]){const v=this.v(t[y][0],t[y][1],t[y][2],l(y?1:0));for(let R=0;R<i;R++)x?this.i.push(v,g[y]+R+1,g[y]+R):this.i.push(v,g[y]+R,g[y]+R+1)}return this}kure(t,e,n,i,r,a=12,o={}){const c=o.halka||Math.max(4,a>>1),l=[];for(let u=0;u<=c;u++){const h=-Math.PI/2+Math.PI*u/c;l.push([Math.max(Math.cos(h),0)*i,Math.sin(h)*i*(o.sy??1)])}return this.torna(t,e,n,l,r,a,{duz:!1})}isaret(){return this.n}donustur(t,e){const n=new k;for(let i=t;i<this.n;i++)n.set(this.p[i*3],this.p[i*3+1],this.p[i*3+2]).applyMatrix4(e),this.p[i*3]=n.x,this.p[i*3+1]=n.y,this.p[i*3+2]=n.z;return this}ekle(t,e,n){const i=t.attributes.position,r=t.attributes.aRenk||t.attributes.color,a=t.index,o=new k,c=this.n;for(let l=0;l<i.count;l++){o.fromBufferAttribute(i,l).applyMatrix4(e);const u=r?r.getX(l):1;this.v(o.x,o.y,o.z,[n[0]*u,n[1]*u,n[2]*u,1])}if(a)for(let l=0;l<a.count;l++)this.i.push(c+a.getX(l));else for(let l=0;l<i.count;l++)this.i.push(c+l);return this}bitir(){const t=new Be;return t.setAttribute("position",new ke(this.p,3)),t.setAttribute("aRenk",new ke(this.c,4)),t.setAttribute("uv",new ke(this.u,2)),t.setIndex(this.i),t.computeVertexNormals(),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function fv(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const Ea=-(E.YAR+1),Dh=E.YAR+1,Ta=E.ZK-3,Uh=E.ZC+E.YAR+1,dv=`attribute vec2 aP; attribute vec4 aK; varying vec4 vK;
void main() { vK = aK; gl_Position = vec4((aP - vec2(${Ea.toFixed(1)}, ${Ta.toFixed(1)})) * vec2(${(2/(Dh-Ea)).toFixed(6)}, ${(2/(Uh-Ta)).toFixed(6)}) - 1.0, 0.0, 1.0); }`,pv=`varying vec4 vK;
void main() { float k = length(vK.xy); float t = 1.0 - smoothstep(vK.w * 0.44, vK.w, k); gl_FragColor = vec4(t, t, t, (1.0 - smoothstep(0.72, 1.0, k)) * vK.z); }`,mv="void main() { gl_FragColor = vec4(1.0 / 255.0); }",gv=`varying vec4 vK;
void main() { float k = length(vK.xy); gl_FragColor = vec4(0.0, 0.0, 0.0, (1.0 - smoothstep(0.3, 1.0, k)) * vK.z); }`;class Mu{constructor(t,e,n){this.en=n,this.n=0,this.P=new Float32Array(n*8),this.K=new Float32Array(n*16);const i=new Be,r=new Uint16Array(n*6);for(let a=0;a<n;a++)r.set([a*4,a*4+1,a*4+2,a*4+2,a*4+1,a*4+3],a*6);this.aP=new _e(this.P,2).setUsage(dr),this.aK=new _e(this.K,4).setUsage(dr),i.setAttribute("aP",this.aP),i.setAttribute("aK",this.aK),i.setIndex(new _e(r,1)),i.setDrawRange(0,0),this.ag=new fe(i,new qe({vertexShader:dv,fragmentShader:t,depthTest:!1,depthWrite:!1,transparent:!0,blending:Ca,blendEquation:ti,...e})),this.ag.frustumCulled=!1}dortgen(t,e,n,i,r,a,o,c,l,u,h){if(this.n>=this.en)return;const f=this.n++,d=this.P,m=this.K,_=f*8,g=f*16,p=h?1:0;d[_]=t,d[_+1]=e,d[_+2]=n,d[_+3]=i,d[_+4]=r,d[_+5]=a,d[_+6]=o,d[_+7]=c,m[g]=-1,m[g+1]=-p,m[g+4]=1,m[g+5]=-p,m[g+8]=-1,m[g+9]=p,m[g+12]=1,m[g+13]=p;for(let y=0;y<4;y++)m[g+y*4+2]=l,m[g+y*4+3]=u}nokta(t,e,n,i,r){this.dortgen(t-n,e-n,t+n,e-n,t-n,e+n,t+n,e+n,i,r,!0)}yolla(){const t=this.n;this.ag.geometry.setDrawRange(0,t*6),t&&(this.aP.clearUpdateRanges(),this.aP.addUpdateRange(0,t*8),this.aP.needsUpdate=!0,this.aK.clearUpdateRanges(),this.aK.addUpdateRange(0,t*16),this.aK.needsUpdate=!0,this.n=0)}}class _v{constructor(t={}){const e=t.kucuk?512:1024,n=t.kucuk?2048:4096;this.rt=new Nn(e,n,{format:nn,type:Un,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:In,magFilter:Ce,colorSpace:Pn}),this.rt.texture.anisotropy=t.kucuk?4:8,this.rt.texture.name="izler",this.alan=new Gt(Ea,Ta,1/(Dh-Ea),1/(Uh-Ta)),this.oluk=new Mu(pv,{blendSrc:ma,blendDst:Ts,blendSrcAlpha:aa,blendDstAlpha:xi},96),this.ez=new Mu(gv,{blendSrc:aa,blendDst:xi,blendSrcAlpha:xi,blendDstAlpha:Ts},160),this.sol=new fe(new _r(2,2),new qe({vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:mv,depthTest:!1,depthWrite:!1,transparent:!0,blending:Ca,blendEquation:Hu,blendSrc:xi,blendDst:xi,blendEquationAlpha:ti,blendSrcAlpha:aa,blendDstAlpha:xi})),this.sol.frustumCulled=!1,this.sol.renderOrder=-1,this.sol.visible=!1,this.solT=0,this.sahne=new Ua,this.sahne.add(this.sol,this.ez.ag,this.oluk.ag),this.ez.ag.renderOrder=0,this.oluk.ag.renderOrder=1,this.kam=new Uc,this.son=new Float32Array(64).fill(NaN),this.temiz=!1,this.sayac=0,this._renk=new Ut}teker(t,e,n,i,r,a){this.parca(t*4,e,n,a),this.parca(t*4+2,i,r,a)}parca(t,e,n,i){const r=this.son,a=r[t],o=r[t+1];if(a!==a){r[t]=e,r[t+1]=n;return}const c=e-a,l=n-o,u=Math.hypot(c,l);if(u<.12||(r[t]=e,r[t+1]=n,u>4))return;const h=.21,f=-l/u*h,d=c/u*h;this.oluk.dortgen(a+f,o+d,a-f,o-d,e+f,n+d,e-f,n-d,Math.min(1,i)*.85,.5,!1)}kes(t){const e=this.son,n=t*4;e[n]=e[n+2]=NaN}nal(t,e){this.ez.nokta(t,e,.17,.5,1)}surt(t,e){this.oluk.nokta(t,e,.62,.3,.95),this.ez.nokta(t,e,.9,.25,1)}sil(){this.temiz=!1,this.solT=0,this.son.fill(NaN),this.oluk.n=0,this.ez.n=0}guncelle(t,e=0){if(this.solT+=e,this.sol.visible=this.solT>.75,this.sol.visible&&(this.solT=0),this.temiz&&!this.oluk.n&&!this.ez.n&&!this.sol.visible)return;const n=t.getRenderTarget(),i=t.autoClear;if(t.autoClear=!1,t.setRenderTarget(this.rt),!this.temiz){const r=t.getClearAlpha();t.getClearColor(this._renk),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setClearColor(this._renk,r),this.temiz=!0}this.oluk.yolla(),this.ez.yolla(),t.render(this.sahne,this.kam),t.setRenderTarget(n),t.autoClear=i}}const Mt={mermer:[.8,.74,.6],tas:[.74,.66,.52],kizil:[.5,.085,.07],altin:[.8,.58,.2],kiremit:[.62,.3,.19],ahsap:[.34,.215,.12],bronz:[.3,.4,.33],granit:[.62,.37,.31],su:[.22,.46,.47],kum:[.625,.462,.322],koyu:[.115,.085,.065],mor:[.33,.1,.3]},kt=(s,t)=>[s[0]*t,s[1]*t,s[2]*t];function vv(s,t={}){const e=new _v({kucuk:t.mobil});return{izler:e,mermer:ge({ad:"mermer",olcek:.3,firca:.26,leke:.4,tarama:.3}),tas:ge({ad:"tas",tur:["BLOK"],blok:[1.9,.8,.022,1],olcek:.32,firca:.3,leke:.46,tarama:.35}),orme:ge({ad:"orme",tur:["BLOK"],blok:[.92,.46,.03,1],olcek:.55,firca:.46,leke:.55,tarama:.4}),kiremit:ge({ad:"kiremit",tur:["BLOK"],blok:[.36,.62,.045,0],olcek:.4,firca:.4,leke:.5}),granit:ge({ad:"granit",tur:["YAZI"],yazi:s.hiyero,yaziGuc:.58,olcek:.9,firca:.3,leke:.42,tarama:.3}),kabartma:ge({ad:"kabartma",tur:["KABARTMA"],yazi:s.kabartma,olcek:.5,firca:.24,leke:.3,tarama:.3}),altin:ge({ad:"altin",olcek:.9,firca:.3,leke:.3,tarama:.3,parlak:[1.05,.74,.3,14]}),bronz:ge({ad:"bronz",olcek:.9,firca:.45,leke:.6,parlak:[.42,.4,.22,18]}),bayrak:ge({ad:"bayrak",tur:["BAYRAK","AMBLEM"],yazi:s.amblem,cift:!0,olcek:.7,firca:.3,leke:.35}),ahsap:ge({ad:"ahsap",olcek:.8,firca:.5,leke:.4}),su:ge({ad:"su",tur:["SU"],olcek:.3,firca:.2,leke:.2,tarama:0,parlak:[.9,.8,.6,40]}),kum:ge({ad:"kum",tur:["ZEMIN"],renk:Mt.kum,renk2:[.38,.25,.145],tarama:.15,iz:e}),kalabalik:ge({ad:"kalabalik",tur:["KALABALIK"],olcek:.8,firca:.3,leke:.2,tarama:.35,cizgi:.5}),kalabalikYakin:ge({ad:"kalabalikYakin",tur:["KALABALIK"],cift:"duz",olcek:.8,firca:.3,leke:.2,tarama:.35,cizgi:.6}),uzak:ge({ad:"uzak",olcek:.05,firca:.3,leke:.4,tarama:.1,cizgi:.6})}}function Jn(s,t){if(s<E.NDUZ)return{x:-E.YAR,z:E.ZK+(s+t)*E.MOD,nx:-1,nz:0,yol:(s+t)*E.MOD};if(s<E.NDUZ+E.NYAY){const e=Math.PI-(s-E.NDUZ+t)*Math.PI/E.NYAY;return{x:Math.cos(e)*E.YAR,z:E.ZC+Math.sin(e)*E.YAR,nx:Math.cos(e),nz:Math.sin(e),yol:E.NDUZ*E.MOD+(s-E.NDUZ+t)*Math.PI*E.YAR/E.NYAY}}return{x:E.YAR,z:E.ZC-(s-E.NDUZ-E.NYAY+t)*E.MOD,nx:1,nz:0,yol:E.NDUZ*E.MOD+Math.PI*E.YAR+(s-E.NDUZ-E.NYAY+t)*E.MOD}}const Vi=(s,t,e)=>[s.x+s.nx*t,e,s.z+s.nz*t],Nh=s=>s===E.KATM||s===E.KATM+1,zh=s=>s>=E.NDUZ&&s<E.NDUZ+E.NYAY,xv=[10,24,E.NDUZ+6,E.NDUZ+E.NYAY+8,E.NDUZ+E.NYAY+27],ye=s=>kt(Mt.mermer,s),Je=s=>kt(Mt.tas,s),yv=(()=>{const s=[[-.14,0,Je(.78),Je(.95),"tas"],[-.14,.45,Je(.98),null,"tas"],[0,.45,Je(.84),Je(1),"tas"],[0,E.POD-.3,Je(.74),null,"tas"],[-.16,E.POD-.3,Je(1),null,"tas"],[-.16,E.POD,Je(1.02),null,"tas"],[-.05,E.POD,Je(.95),Je(1.02),"tas"],[-.05,E.POD+.95,Je(1.04),null,"mer"],[.27,E.POD+.95,ye(.84),ye(.7),"mer"],[.27,E.POD,ye(.8),ye(.88),"mer"]];for(let t=0;t<E.SIRA;t++){const e=E.YURU+t*E.BAS,n=E.POD+t*E.YUK;s.push([e,n,ye(.5),ye(.62),"mer"],[e,n+E.YUK,ye(.74),ye(.66),"mer"])}return s.push([E.DER,E.TEPE,ye(.82),ye(.76),"mer"],[E.DER+E.GAL-.35,E.TEPE,ye(.72),ye(.9),"mer"],[E.DER+E.GAL-.35,E.TEPE+1,ye(1),null,"mer"],[E.DER+E.GAL,E.TEPE+1,Je(.95),Je(.6),"tas"],[E.DER+E.GAL,-14]),s})(),yn=E.TEPE+E.SUT,Su=s=>[[s,yn,ye(.7),ye(.92),"mer"],[s,yn+.75,ye(1),null,"mer"],[s+.6,yn+.75,ye(.9),ye(.78),"mer"],[s+.6,yn,ye(.58),null,"mer"],[s,yn]],Mv=[[E.DER-.3,yn+.78,kt(Mt.ahsap,1.1),null,"ah"],[E.DER-.3,yn+.98,kt(Mt.kiremit,1.05),kt(Mt.kiremit,.92),"kir"],[E.DER+E.GAL+.45,yn+2.15,kt(Mt.ahsap,.9),null,"ah"],[E.DER+E.GAL+.45,yn+1.95,kt(Mt.ahsap,.55),kt(Mt.ahsap,.75),"ah"],[E.DER-.3,yn+.78]];function ar(s,t,e,n){for(let i=0;i<n.length-1;i++){const[r,a,o,c,l]=n[i],[u,h]=n[i+1];if(!l)continue;const f=u-r,d=h-a,m=Math.hypot(f,d);if(m<1e-6)continue;const _=-d/m,g=f/m,p=(t.nx+e.nx)/2,y=(t.nz+e.nz)/2,x=Math.abs(d)<Math.abs(f),v=x?r:a,R=x?u:h,C=c||o;s[l].dort(Vi(t,r,a),Vi(e,r,a),Vi(e,u,h),Vi(t,u,h),[o,o,C,C],[p*_,g,y*_],[[t.yol,v],[e.yol,v],[e.yol,R],[t.yol,R]])}}function yi(s,t,e,n,i,r,a,o={}){const c=t.nz,l=-t.nx,u=4,h=7,f=[];for(let d=0;d<=h;d++){const m=[];for(let _=0;_<=u;_++){const g=(_/u-.5)*i,p=d/h*r,y=Math.pow(d/h,1.3)*(o.esnek??1),x=d===h?Mt.altin:a;m.push(s.v(t.x+t.nx*e+c*g,n-p,t.z+t.nz*e+l*g,[x[0],x[1],x[2],y],1-_/u,1-(p-(o.amblemUst??.25))/i))}f.push(m)}for(let d=0;d<h;d++)for(let m=0;m<u;m++)s.i.push(f[d][m],f[d+1][m],f[d+1][m+1],f[d][m],f[d+1][m+1],f[d][m+1])}function Wi(s,t,e,n,i,r={}){const a=[];for(let d=0;d<=12;d++){const m=Math.PI*d/12;a.push([Math.cos(m)*n,i+Math.sin(m)*n])}const o=[[n,0],...a,[-n,0]],c=r.d??.03,l=r.koyu||Mt.koyu,u=r.kalin??.19,h=r.tasRenk||ye(1.04),f=d=>[d[0]*(1+u),d[1]<=0?0:i+(d[1]-i)*(1+u)];for(let d=0;d<o.length-1;d++){const m=o[d],_=o[d+1],g=t(0,i*.62,c),p=f(m),y=f(_);r.bos||s.tas.dort(g,t(m[0],m[1],c),t(_[0],_[1],c),g,[kt(l,.7),l,l,kt(l,.7)],e),s.mer.dort(t(m[0],m[1],c+.04),t(p[0],p[1],c+.04),t(y[0],y[1],c+.04),t(_[0],_[1],c+.04),h,e)}}function Sv(s,t){const e=Jn(t,.5),n=e.nz,i=-e.nx;Wi(s,(r,a,o)=>[e.x-e.nx*o+n*r,a,e.z-e.nz*o+i*r],[-e.nx,0,-e.nz],1.4,1.45,{d:.17}),s.mer.kutu(e.x-e.nx*.24,1.45+1.4+.21,e.z-e.nz*.24,.34,.46,.12,ye(1.08),{ry:Math.atan2(e.nx,e.nz)})}const gr=()=>({tas:new Fe,mer:new Fe,kir:new Fe,ah:new Fe,bay:new Fe,alt:new Fe,bro:new Fe,su:new Fe,gra:new Fe,kab:new Fe,orm:new Fe}),Ev={tas:"tas",mer:"mermer",kir:"kiremit",ah:"ahsap",bay:"bayrak",alt:"altin",bro:"bronz",su:"su",gra:"granit",kab:"kabartma",orm:"orme"};function Na(s,t,e,n){for(const i in t){if(!t[i].n)continue;const r=new fe(t[i].bitir(),e[Ev[i]]);r.name=n+"_"+i,(i==="bay"||i==="su")&&(r.userData.golgesiz=!0),s.add(r)}}function Fh(s=E.SUT,t=.275){const e=new Fe,n=r=>kt(Mt.mermer,r),i=t/.275;return e.kutu(0,.06,0,.74*i,.12,.74*i,n(.9),{alt:.7}),e.torna(0,0,0,[[.33*i,.12],[.35*i,.18],[.3*i,.24],[.33*i,.3],[t,.36]],[n(.8),n(.95),n(.8),n(.95),n(.9)],12),e.torna(0,0,0,[[t,.36],[t*.985,s*.45],[t*.855,s-.62]],[n(.88),n(1),n(.96)],12,{duz:!1}),e.torna(0,0,0,[[t*.855,s-.62],[.26*i,s-.56],[.25*i,s-.5],[.36*i,s-.22],[.4*i,s-.15]],[n(.8),n(1),n(.85),n(1),n(.9)],12),e.kutu(0,s-.075,0,.84*i,.15,.84*i,n(1),{alt:.75}),e.bitir()}function Tv(s){const t=new me;t.name="tribun";const e=[];let n=gr();for(let l=0;l<E.NM;l++){const u=zh(l)?3:1,h=Nh(l);for(let f=0;f<u;f++){const d=Jn(l,f/u),m=Jn(l,(f+1)/u);ar(n,d,m,yv),h||(ar(n,d,m,Su(E.DER+.15)),ar(n,d,m,Su(E.DER+E.GAL-.75)),ar(n,d,m,Mv))}if(!h){const f=Jn(l,0),d=Math.atan2(f.nx,f.nz);for(let m=0;m<E.SIRA;m++){const _=Vi(f,E.YURU+m*E.BAS-E.BAS/4,E.POD+m*E.YUK+E.YUK/4);n.mer.kutu(_[0],_[1],_[2],.95,E.YUK/2,E.BAS/2,ye(.93),{ry:d,alt:.72})}for(const m of[.125,.375,.625,.875]){const _=Jn(l,m);e.push(Vi(_,E.DER+.45,E.TEPE),Vi(_,E.DER+E.GAL-.45,E.TEPE))}xv.includes(l)?Sv(n,l):l%2===1&&yi(n.bay,Jn(l,.5),-.21,E.POD+.82,1.8,2.9,kt(Mt.kizil,.9+.2*(l*7%3)/2)),l%2===0&&yi(n.bay,Jn(l,.5),E.DER+.08,yn-.05,1.3,3.5,kt(Mt.kizil,1),{amblemUst:.6})}(l%4===3||l===E.NM-1)&&(Na(t,n,s,"tribun"),n=gr())}const i=Fh(),r=new Sh(i,s.mermer,e.length),a=new It;e.forEach((l,u)=>{a.makeTranslation(l[0],l[1],l[2]),r.setMatrixAt(u,a)}),r.instanceMatrix.needsUpdate=!0,r.name="sutunlar",r.computeBoundingSphere(),t.add(r);const o=new Fe;o.dort([-E.YAR-1,0,E.ZK-1],[E.YAR+1,0,E.ZK-1],[E.YAR+1,0,E.ZC+E.YAR+1],[-E.YAR-1,0,E.ZC+E.YAR+1],[1,1,1],[0,1,0]);const c=new fe(o.bitir(),s.kum);return c.name="zemin",c.userData.golgesiz=!0,t.add(c),{grup:t,sutunlar:e}}const yc=[],Hi=(s,t,e)=>new k(s,t,e),Av=Hi(0,1,0),Aa=(s,t,e,n=0,i=1)=>new It().compose(Hi(s,t,e),new Pe().setFromAxisAngle(Av,n),Hi(i,i,i)),tn=s=>kt(Mt.tas,s),oe=s=>kt(Mt.mermer,s),bv=Mt.mermer.map(s=>s/Mt.mermer[0]);function wv(){const s=[],t=E.SP,e=16,n=E.SPG-E.SPK,i=Math.round(n/6);let r=0;const a=(o,c,l,u)=>{if(s.length){const h=s[s.length-1];r+=Math.hypot(o-h.x,c-h.z)}s.push({x:o,z:c,nx:l,nz:u,yol:r})};for(let o=0;o<=i;o++)a(-t,E.SPK+n*o/i,1,0);for(let o=1;o<=e;o++){const c=Math.PI*o/e;a(-Math.cos(c)*t,E.SPG+Math.sin(c)*t,Math.cos(c),-Math.sin(c))}for(let o=1;o<=i;o++)a(t,E.SPG-n*o/i,-1,0);for(let o=1;o<=e;o++){const c=Math.PI*o/e;a(Math.cos(c)*t,E.SPK-Math.sin(c)*t,-Math.cos(c),Math.sin(c))}return s}const Rv=[[-.12,0,tn(.74),tn(.92),"tas"],[-.12,.32,tn(1),null,"tas"],[0,.32,tn(.82),tn(1),"tas"],[0,1.26,tn(.7),null,"tas"],[-.15,1.26,oe(1.02),null,"mer"],[-.15,E.SPY,tn(.98),tn(.9),"tas"],[E.SP,E.SPY]];function jn(s,t,e,n,i,r,a){return s.tas.kutu(t,n+.11,e,i+.5,.22,r+.5,tn(.96),{alt:.82}),s.mer.kutu(t,n+.22+a/2,e,i,a,r,oe(1),{alt:.84}),s.mer.kutu(t,n+.22+a+.07,e,i+.18,.14,r+.18,oe(1.04),{alt:.86}),n+a+.36}function pa(s,t,e,n,i,r=.3){return s.mer.kutu(t,n+.1,e,r*2.9,.2,r*2.9,oe(.95),{alt:.8}),s.mer.torna(t,n+.2,e,[[r*1.15,0],[r*1.2,.08],[r,.2],[r*.97,i*.5],[r*.84,i-.4],[r*.9,i-.34],[r*1.3,i-.1],[r*1.35,i-.02]],oe(1),14,{duz:!1}),s.mer.kutu(t,n+.2+i+.06,e,r*3,.16,r*3,oe(1.03),{alt:.85}),n+.2+i+.14}const an=(s,t,e,n,i,r,a,o,c)=>s[n].ekle(t[e],Aa(i,r,a,o,c),n==="alt"?kt(Mt.altin,1.2):n==="bro"?kt(Mt.bronz,1.25):bv);function Cv(s){let t=E.SPY;s.tas.kutu(0,t+.16,0,4.7,.32,4.7,tn(.95),{alt:.8}),t+=.32,s.tas.kutu(0,t+.14,0,4.1,.28,4.1,tn(1),{alt:.85}),t+=.28,s.mer.kare(0,t,0,3.5,t+1.25,3.44,oe(.86),{k1:oe(1)}),t+=1.25,s.mer.kutu(0,t+.09,0,3.7,.18,3.7,oe(1.04),{alt:.85}),t+=.18;for(const e of[-1,1])for(const n of[-1,1])s.mer.kutu(e*1.08,t+.24,n*1.08,.6,.48,.6,kt(Mt.granit,.9));t+=.48,s.kab.kare(0,t,0,2.9,t+2.45,2.86,oe(.98),{tekUv:!0}),t+=2.45,s.mer.kutu(0,t+.1,0,3.1,.2,3.1,oe(1.04),{alt:.85}),t+=.2;for(const e of[-1,1])for(const n of[-1,1])s.bro.kutu(e*.8,t+.2,n*.8,.46,.4,.46,kt(Mt.bronz,.9));t+=.4,s.gra.kare(0,t,0,2.06,t+17.6,1.42,kt(Mt.granit,.95),{yuzUv:!0,ust:!1,k1:kt(Mt.granit,1.05)}),t+=17.6,s.mer.kare(0,t,0,1.42,t+1.25,.03,kt(Mt.granit,1),{k1:kt(Mt.granit,1.15)})}function Pv(s,t){let e=E.SPY;s.tas.kutu(0,e+.17,t,5,.34,5,tn(.95),{alt:.8}),e+=.34,s.tas.kutu(0,e+.17,t,4.3,.34,4.3,tn(1),{alt:.85}),e+=.34,s.mer.kare(0,e,t,3.5,e+1.9,3.4,oe(.86),{k1:oe(1)}),e+=1.9,s.mer.kutu(0,e+.1,t,3.7,.2,3.7,oe(1.04),{alt:.85}),e+=.2,s.orm.kare(0,e,t,2.9,e+26.2,1.55,kt(Mt.tas,.86),{ust:!1,k1:kt(Mt.tas,.98)}),e+=26.2,s.orm.kare(0,e,t,1.55,e+1.5,.04,kt(Mt.tas,.95))}function Iv(s,t){const e=E.SPY;s.mer.torna(0,e,t,[[.98,0],[.98,.24],[.8,.28],[.8,.5],[.72,.54]],oe(.97),20,{kapak:!0,ur:.9});const n=e+.54,i=5.5,r=8.5,a=170,o=16;for(let c=0;c<3;c++){const l=c*2*Math.PI/3,u=[];let h=0;for(let R=0;R<=a;R++){const C=R/a,P=Math.max(0,(C-.85)/.15),I=C<.85?C:.85+.15*(P-P*P/2),T=.19-.035*C;h=l+I*r*2*Math.PI,u.push([Math.cos(h)*T,n+C*i,t+Math.sin(h)*T])}const f=Math.cos(h),d=Math.sin(h),m=new b_([[.155,0],[.19,.36],[.4,.74],[.78,.88],[1.08,.76]].map(R=>Hi(f*R[0],n+i+R[1],t+d*R[0])));for(const R of m.getPoints(o).slice(1))u.push([R.x,R.y,R.z]);const _=a/(a+o);s.bro.boru(u,R=>R<_?.185-.035*R/_:.15-.05*(R-_)/(1-_),R=>kt(Mt.bronz,.82+.3*Math.abs(Math.sin(R*61+c))),7);const g=Hi(f*1.08,n+i+.76,t+d*1.08),p=Hi(f*.92,-.39,d*.92).normalize(),y=Hi(-d,0,f),x=new k().crossVectors(y,p),v=(R,C,P,I,T,S,b)=>{const D=s.bro.isaret();s.bro.kure(0,0,0,b,kt(Mt.bronz,1.05),10);const L=p.clone().applyAxisAngle(y,S),B=new k().crossVectors(y,L);s.bro.donustur(D,new It().makeBasis(L.multiplyScalar(P),B.multiplyScalar(I),y.clone().multiplyScalar(T)).setPosition(g.clone().addScaledVector(p,R).addScaledVector(x,-C)))};v(.2,0,2.4,.62,1.15,0,.125),v(.16,.1,2,.36,.9,-.42,.115)}}function Eu(s,t,e){const n=E.SPY,i=t+e*.5;s.mer.torna(0,n,i,[[2.75,0],[2.75,.34],[2.6,.4],[2.6,.62]],oe(.97),28,{kapak:!0,ur:2.7});for(let r=0;r<3;r++){const a=Math.PI/2*e+r*2*Math.PI/3,o=Math.cos(a)*1.5,c=i+Math.sin(a)*1.5,l=n+.62;s.mer.torna(o,l,c,[[.66,0],[.7,.1],[.6,.22],[.62,.55],[.56,1.6],[.44,3],[.3,4.2],[.2,4.9]],[oe(.85),oe(.95),oe(.85),oe(1),oe(1),oe(1.02),oe(1.04),oe(1)],14,{duz:!1}),s.alt.torna(o,l,c,[[.2,4.9],[.27,5],[.24,5.2],[.12,5.5],[0,5.62]],Mt.altin,10,{duz:!1}),s.alt.torna(o,l,c,[[.615,.55],[.65,.62],[.61,.7]],Mt.altin,14),s.alt.torna(o,l,c,[[.445,2.95],[.48,3.02],[.44,3.1]],Mt.altin,14)}}function Tu(s,t,e){const n=E.SPY,i=3.3;for(const o of[-2,2])pa(s,0,t+o,n,i,.22);const r=n+.2+i+.14,a=r+.26;s.mer.kutu(0,r+.13,t,.6,.26,4.9,oe(1.02),{alt:.85});for(let o=0;o<7;o++){const c=t-1.8+o*.6,l=new Fe;if(e==="yumurta")l.torna(0,0,0,[[.06,0],[.1,.05],[.05,.11]],oe(.9),8),l.kure(0,.31,0,.16,oe(1.1),10,{sy:1.3});else{const u=[];for(let h=0;h<=9;h++){const f=-.75+h/9*2.75;u.push([-Math.cos(f)*.3,.28+Math.sin(f)*.3,0])}l.boru(u,h=>.035+.085*Math.pow(Math.sin(Math.PI*(.1+.82*h)),.8),kt(Mt.altin,1.1),8),l.torna(0,0,0,[[.07,0],[.05,.16]],kt(Mt.altin,.9),8)}yc.push({g:l,y:a,z:c,tur:e})}}function Au(s,t,e){const n=E.SPY,i=4.6,r=.46,a=n+.3;for(const[o,c,l,u]of[[-i/2,t,.32,e+.32],[i/2,t,.32,e+.32],[0,t-e/2,i,.32],[0,t+e/2,i,.32]])s.mer.kutu(o,n+r/2,c,l,r,u,oe(1),{alt:.82});s.su.dort([-i/2,a,t-e/2],[i/2,a,t-e/2],[i/2,a,t+e/2],[-i/2,a,t+e/2],Mt.su,[0,1,0])}function kv(s,t){const e=new me;e.name="spina";const n=gr(),i=wv(),r=E.SPY,a=-Math.PI/2,o=Math.PI/2;let c;for(let l=0;l<i.length-1;l++)ar(n,i[l],i[l+1],Rv);Eu(n,E.SPK,-1),Eu(n,E.SPG,1),Cv(n),Iv(n,E.YILANLI),Pv(n,E.ORME),c=jn(n,0,-45,r,1.5,4.6,1.5),an(n,t,"At","bro",0,c,-45,Math.PI,1.3),Tu(n,-31,"yumurta"),c=jn(n,0,-17,r,1.5,1.5,1.7),an(n,t,"Toga","bro",0,c,-17,a,1.4),c=pa(n,0,15,r,6.2,.36),an(n,t,"Zafer","alt",0,c,15,a,1.3),Au(n,25.5,8),c=jn(n,0,50,r,1.5,1.5,1.7),an(n,t,"Toga","alt",0,c,50,o,1.4),c=jn(n,0,61,r,1.5,4.6,1.5),an(n,t,"At","bro",0,c,61,0,1.3),c=jn(n,0,88,r,1.5,1.5,1.9),an(n,t,"Zafer","bro",0,c,88,a,1.45),Au(n,101,10),c=pa(n,0,114,r,5.4,.34),an(n,t,"Toga","bro",0,c,114,a,1.3),c=jn(n,0,126,r,1.5,4.6,1.5),an(n,t,"At","alt",0,c,126,0,1.3),Tu(n,140,"yunus"),c=jn(n,0,154,r,1.6,1.6,2),an(n,t,"Zafer","alt",0,c,154,a,1.5),c=jn(n,0,166,r,1.5,1.5,1.6),an(n,t,"Toga","bro",0,c,166,o,1.35),c=pa(n,0,178,r,6,.36),an(n,t,"Zafer","alt",0,c,178,a,1.25),c=jn(n,0,187,r,1.4,1.4,1.4),an(n,t,"Toga","bro",0,c,187,a,1.3),Na(e,n,s,"spina"),e.userData.sayac={yumurta:[],yunus:[]};for(const l of yc){const u=new fe(l.g.bitir(),l.tur==="yumurta"?s.mermer:s.altin);u.position.set(0,l.y,l.z),u.castShadow=!0,e.userData.sayac[l.tur].push(u)}return yc.length=0,e}const cn=s=>kt(Mt.tas,s),Te=s=>kt(Mt.mermer,s);function Oh(s,t,e,n,i,r,a,o=.4){const c=i/2+o,l=r/2+o,u=kt(Mt.kiremit,.92),h=kt(Mt.kiremit,1.06),f=i>=r,d=Math.abs(c-l),m=Math.hypot(a,f?l:c),_=[t-c,e,n-l],g=[t+c,e,n-l],p=[t+c,e,n+l],y=[t-c,e,n+l],x=f?[t-d,e+a,n]:[t,e+a,n-d],v=f?[t+d,e+a,n]:[t,e+a,n+d],R=(C,P,I,T,S)=>{const b=Math.hypot(P[0]-C[0],P[2]-C[2]);s.kir.dort(C,P,I,T,[u,u,h,h],S,[[0,0],[b,0],[b,m],[0,m]])};f?(R(_,g,v,x,[0,1,-1]),R(p,y,x,v,[0,1,1]),R(g,p,v,v,[1,1,0]),R(y,_,x,x,[-1,1,0])):(R(g,p,v,x,[1,1,0]),R(y,_,x,v,[-1,1,0]),R(_,g,x,x,[0,1,-1]),R(p,y,v,v,[0,1,1])),s.ah.dort(_,g,p,y,kt(Mt.ahsap,.6),[0,-1,0])}function Lv(s,t){const e=new me;e.name="kathisma";const n=gr(),i=E.YAR,r=E.KATZ,a=E.KATG,o=b=>i+b,c=[-1,0,0],l=7.2,u=7,h=E.TEPE+.2,f=E.DER+E.GAL+.3,d=(b,D=0)=>({x:o(D),z:b,nx:1,nz:0});n.tas.kutu(o((l-.25)/2),u/2,r,l+.25,u,2*a,cn(.95),{alt:.8}),n.mer.kutu(o(-.33),u-.18,r,.36,.36,2*a+.2,Te(1.04),{alt:.85}),n.mer.kutu(o(-.12),u+.48,r,.24,.96,2*a,Te(1),{alt:.85});const m=(2*a-1)/5;for(let b=0;b<6;b++)n.mer.kutu(o(-.36),u/2-.2,r-a+.5+b*m,.26,u-.4,.62,Te(1),{alt:.8});const _=(b,D,L)=>[o(-.25)-L,D,r+b];Wi(n,_,c,1.25,2.5,{d:.02}),n.bro.dort(_(-1.15,0,.05),_(1.15,0,.05),_(1.15,2.7,.05),_(-1.15,2.7,.05),kt(Mt.bronz,.8),c);for(const b of[0,1,3,4])yi(n.bay,d(r-a+.5+(b+.5)*m,-.25),-.07,u-.7,2.3,3.7,Mt.mor,{amblemUst:.55});for(const b of[-1,1])n.ah.torna(o(1.2),u,r+b*4.2,[[.05,0],[.04,4.4]],kt(Mt.ahsap,1),6),n.alt.kure(o(1.2),u+4.5,r+b*4.2,.12,Mt.altin,8),yi(n.bay,d(r+b*4.2,1.2),-.08,u+4.2,1.2,1.6,Mt.kizil,{amblemUst:.1});n.tas.kutu(o((l+f)/2),(u+h)/2,r,f-l,h-u,2*a,cn(.98),{alt:.86});for(const b of[-5.6,0,5.6])Wi(n,(D,L,B)=>[o(l)-B,u+1.2+L,r+b+D],c,.95,2.6,{d:.02});n.mer.kutu(o(l-.1),h-.2,r,.5,.4,2*a+.2,Te(1.04),{alt:.85}),n.mer.kutu(o(l+.05),h+.5,r,.22,1,2*a-6.6,Te(1)),yi(n.bay,d(r,l),-.2,h+1.02,7.5,2.6,Mt.mor,{amblemUst:-99,esnek:.35});for(const b of[-1,1]){const D=r+b*(a-1.7);n.tas.kutu(o(l+1.7),12.6,D,3.4,25.2,3.4,cn(.97),{alt:.8}),n.mer.kutu(o(l+1.7),25.3,D,3.8,.3,3.8,Te(1.03),{alt:.85}),Oh(n,o(l+1.7),25.45,D,3.4,3.4,2,.3),Wi(n,(L,B,H)=>[o(l)-H,19.5+B,D+L],c,.55,1.6,{d:.02})}const g=Fh(5,.3),p=[.62,.17,.3],y=a-3.4,x=h+5.8,v=o(l+.1),R=o(f);for(let b=0;b<6;b++)n.mer.ekle(g,Aa(o(l+.6),h,r-(a-4)+b*2*(a-4)/5),p);n.mer.kutu(o(l+.6),h+5.4,r,1,.8,2*a-6.8,Te(1.03),{alt:.85}),n.mer.dort([v,x,r-y],[v,x,r+y],[v,x+2.6,r],[v,x+2.6,r],[Te(.9),Te(.9),Te(1.04),Te(1.04)],c),n.alt.kure(v-.05,x+1,r,.55,Mt.altin,12,{sy:1});const C=[kt(Mt.kiremit,.92),kt(Mt.kiremit,.92),kt(Mt.kiremit,1.06),kt(Mt.kiremit,1.06)],P=R-v+.3,I=Math.hypot(2.7,y+.3),T=[[0,0],[P,0],[P,I],[0,I]];n.kir.dort([v-.3,x,r-y-.3],[R,x,r-y-.3],[R,x+2.7,r],[v-.3,x+2.7,r],C,[0,1,-1],T),n.kir.dort([v-.3,x,r+y+.3],[R,x,r+y+.3],[R,x+2.7,r],[v-.3,x+2.7,r],C,[0,1,1],T),n.tas.kutu(o((l+6+f)/2),h+2.9,r,f-l-6,5.8,2*a-6.8,cn(.9),{alt:.8}),yi(n.bay,d(r,l+6),-.06,h+5.3,4.4,4.6,kt(Mt.mor,.9),{amblemUst:.1,esnek:.2});for(const b of[-1,1])yi(n.bay,d(r+b*5,l+6),-.06,h+5.3,3.6,4.6,kt(Mt.kizil,.8),{amblemUst:-99,esnek:.2});const S=(b,D,L=1.05,B=1.3)=>n.mer.ekle(t.Toga,Aa(o(l+B),h,b,-Math.PI/2,L),D);return S(r,[.46,.1,.38],1.12,1),S(r-1.6,[.92,.86,.72]),S(r+1.7,[.86,.74,.46]),S(r-3.6,[.6,.13,.1],1,1.6),S(r+3.9,[.92,.88,.78],1,1.6),Na(e,n,s,"kathisma"),e}function Dv(s,t){const e=new Fe,n=i=>kt(Mt.ahsap,i);for(let i=0;i<5;i++)e.kutu(.07+i*(s-.14)/4,t/2+.05,0,.13,t,.07,n(i%2?.95:1.15),{altVar:!0});for(const i of[.35,t*.52,t-.25])e.kutu(s/2,i,0,s,.16,.1,n(.7),{altVar:!0});return e.bitir()}function Uv(s,t){const e=new me;e.name="carceres";const n=gr(),i=E.ZK,r=10,a=9.2,o=[0,0,1],c=i-r/2,l=5.5,u=.9,h=E.KAPIEN,f=3.3,d=cn(.42);n.tas.kutu(0,a/2,i-r+.2,2*E.YAR,a,.4,cn(.9),{alt:.8}),n.tas.kutu(0,(l+a)/2,c,2*E.YAR,a-l,r,cn(.96),{altVar:!0}),n.tas.dort([-E.YAR,.01,i-r],[E.YAR,.01,i-r],[E.YAR,.01,i],[-E.YAR,.01,i],kt(Mt.kum,.7),[0,1,0]);const m=[-E.YAR,...E.KAPI.flatMap(x=>[x-h,x+h]),E.YAR];for(let x=0;x<m.length;x+=2){const v=m[x],R=m[x+1],C=(v+R)/2;n.tas.kutu(C,l/2,i-u/2,R-v,l,u,cn(.96),{alt:.8}),n.tas.kutu(C,l/2,c-u/2,R-v,l,r-u,d,{alt:.8})}n.mer.kutu(0,a+.2,c,2*E.YAR+.4,.4,r+.7,Te(1.04),{alt:.85}),n.mer.kutu(0,a+.85,i+.1,2*E.YAR,.9,.24,Te(1),{alt:.85}),n.mer.kutu(0,7.95,i+.22,2*E.YAR,.5,.5,Te(1.02),{alt:.85});const _=[],g=Dv(h-.03,f-.1);for(let x=0;x<12;x++){const v=E.KAPI[x],R=(S,b,D)=>[v+S,b,i+D];Wi(n,R,o,h,f,{d:.02,bos:!0});for(let S=0;S<12;S++){const b=Math.PI*S/12,D=Math.PI*(S+1)/12,L=Math.cos(D)*h,B=f+Math.sin(D)*h,H=Math.cos(b)*h,O=f+Math.sin(b)*h;n.tas.dort(R(L,B,0),R(H,O,0),R(H,l,0),R(L,l,0),cn(.96),o),n.tas.dort(R(L,B,-u),R(H,O,-u),R(H,l,-u),R(L,l,-u),d,[0,0,-1]),n.tas.dort(R(L,B,0),R(H,O,0),R(H,O,-u),R(L,B,-u),cn(.7),[-(L+H)/2,f-(B+O)/2,0])}const C=new me,P=new me;C.position.set(v+h-.02,0,i+.06),P.position.set(v-h+.02,0,i+.06);const I=new fe(g,s.ahsap),T=new fe(g,s.ahsap);I.scale.x=-1,I.castShadow=T.castShadow=!0,C.add(I),P.add(T),_.push({L:C,R:P,cx:v})}e.userData.kapilar=_;for(let x=0;x<14;x++){const v=(x<7?-1:1)*(4+6*(x%7));n.mer.torna(v,0,i+.1,[[.4,0],[.42,.15],[.34,.3],[.33,3.5],[.29,7],[.42,7.3],[.44,7.45]],Te(1),10,{duz:!1}),n.mer.kutu(v,7.57,i+.1,1,.24,1,Te(1.03),{alt:.85})}n.tas.kutu(0,8,c,9.4,16,r+1.4,cn(.98),{alt:.8});const p=(x,v,R)=>[x,v,i+.7+R];Wi(n,p,o,2.5,5.2,{d:.02});for(let x=0;x<8;x++){const v=-2.4+x*.6;n.ah.dort(p(v,0,.06),p(v+.56,0,.06),p(v+.56,4.8,.06),p(v,4.8,.06),kt(Mt.ahsap,x%2?.95:1.15),o)}n.mer.kutu(0,16.2,c,9.9,.4,r+1.9,Te(1.04),{alt:.85}),n.mer.kutu(0,16.6,c+.4,7.4,.4,5.6,Te(1),{alt:.85});for(let x=0;x<4;x++)n.alt.ekle(t.At,Aa(-2.1+x*1.4,16.8,c+.2,0,1.3),kt(Mt.altin,1.2));const y=E.DER+E.GAL+.6;for(const x of[-1,1]){const v=x*(E.YAR-.2+y/2+.1);n.tas.kutu(v,11.6,i-5.6,y+.2,23.2,12.4,cn(.97),{alt:.8}),n.mer.kutu(v,23.4,i-5.6,y+.8,.4,13,Te(1.04),{alt:.85}),Oh(n,v,23.6,i-5.6,y+.2,12.4,3.2,.5);for(const R of[-5.5,0,5.5])Wi(n,(C,P,I)=>[v+R+C,13.5+P,i+.6+I],o,.9,2.6,{d:.02});yi(n.bay,{x:v,z:i+.6,nx:0,nz:-1},-.08,11.5,3,6,Mt.kizil,{amblemUst:.6})}return Na(e,n,s,"carceres"),e}function bu(s,t){if(t===If)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===mc||t===ih){let e=s.getIndex();if(e===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===mc)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class Nv extends Os{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Gv(e)}),this.register(function(e){return new Vv(e)}),this.register(function(e){return new $v(e)}),this.register(function(e){return new Jv(e)}),this.register(function(e){return new Qv(e)}),this.register(function(e){return new Wv(e)}),this.register(function(e){return new Xv(e)}),this.register(function(e){return new Yv(e)}),this.register(function(e){return new Kv(e)}),this.register(function(e){return new Bv(e)}),this.register(function(e){return new qv(e)}),this.register(function(e){return new Hv(e)}),this.register(function(e){return new Zv(e)}),this.register(function(e){return new jv(e)}),this.register(function(e){return new Fv(e)}),this.register(function(e){return new tx(e)}),this.register(function(e){return new ex(e)})}load(t,e,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=lr.extractUrlBase(t);a=lr.resolveURL(l,this.path)}else a=lr.extractUrlBase(t);this.manager.itemStart(t);const o=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Rh(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,a,function(u){e(u),r.manager.itemEnd(t)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Bh){try{a[Kt.KHR_BINARY_GLTF]=new nx(t)}catch(h){i&&i(h);return}r=JSON.parse(a[Kt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new mx(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Kt.KHR_MATERIALS_UNLIT:a[h]=new Ov;break;case Kt.KHR_DRACO_MESH_COMPRESSION:a[h]=new ix(r,this.dracoLoader);break;case Kt.KHR_TEXTURE_TRANSFORM:a[h]=new sx;break;case Kt.KHR_MESH_QUANTIZATION:a[h]=new rx;break;default:f.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function zv(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const Kt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Fv{constructor(t){this.parser=t,this.name=Kt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let l;const u=new Ut(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Xe);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Ph(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new G_(u),l.distance=h;break;case"spot":l=new O_(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,$n(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}}class Ov{constructor(){this.name=Kt.KHR_MATERIALS_UNLIT}getMaterialType(){return Gi}extendParams(t,e,n){const i=[];t.color=new Ut(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Xe),t.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,De))}return Promise.all(i)}}class Bv{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class Gv{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new qt(o,o)}return Promise.all(r)}}class Vv{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class Hv{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class Wv{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Ut(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],Xe)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,De)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class Xv{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class Yv{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return e.attenuationColor=new Ut().setRGB(o[0],o[1],o[2],Xe),Promise.all(r)}}class Kv{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class qv{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return e.specularColor=new Ut().setRGB(o[0],o[1],o[2],Xe),a.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,De)),Promise.all(r)}}class jv{constructor(t){this.parser=t,this.name=Kt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(r)}}class Zv{constructor(t){this.parser=t,this.name=Kt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:On}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class $v{constructor(t){this.parser=t,this.name=Kt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}}class Jv{constructor(t){this.parser=t,this.name=Kt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class Qv{constructor(t){this.parser=t,this.name=Kt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class tx{constructor(t){this.name=Kt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,f,i.mode,i.filter).then(function(d){return d.buffer}):a.ready.then(function(){const d=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(d),u,h,f,i.mode,i.filter),d})})}else return null}}class ex{constructor(t){this.name=Kt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==on.TRIANGLES&&l.mode!==on.TRIANGLE_STRIP&&l.mode!==on.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,d=[];for(const m of h){const _=new It,g=new k,p=new Pe,y=new k(1,1,1),x=new Sh(m.geometry,m.material,f);for(let v=0;v<f;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&y.fromBufferAttribute(c.SCALE,v),x.setMatrixAt(v,_.compose(g,p,y));for(const v in c)if(v==="_COLOR_0"){const R=c[v];x.instanceColor=new Ti(R.array,R.itemSize,R.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);ve.prototype.copy.call(x,m),this.parser.assignFinalMaterial(x),d.push(x)}return u.isGroup?(u.clear(),u.add(...d),u):d[0]}))}}const Bh="glTF",Zs=12,wu={JSON:1313821514,BIN:5130562};class nx{constructor(t){this.name=Kt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Zs),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Bh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-Zs,r=new DataView(t,Zs);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===wu.JSON){const l=new Uint8Array(t,Zs+a,o);this.content=n.decode(l)}else if(c===wu.BIN){const l=Zs+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class ix{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Kt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const h=Mc[u]||u.toLowerCase();o[h]=a[u]}for(const u in t.attributes){const h=Mc[u]||u.toLowerCase();if(a[u]!==void 0){const f=n.accessors[t.attributes[u]],d=Es[f.componentType];l[h]=d.name,c[h]=f.normalized===!0}}return e.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){i.decodeDracoFile(u,function(d){for(const m in d.attributes){const _=d.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}h(d)},o,l,Xe,f)})})}}class sx{constructor(){this.name=Kt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class rx{constructor(){this.name=Kt.KHR_MESH_QUANTIZATION}}class Gh extends vr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-e,h=(n-e)/u,f=h*h,d=f*h,m=t*l,_=m-l,g=-2*d+3*f,p=d-f,y=1-g,x=p-f+h;for(let v=0;v!==o;v++){const R=a[_+v+o],C=a[_+v+c]*u,P=a[m+v+o],I=a[m+v]*u;r[v]=y*R+x*C+g*P+p*I}return r}}const ax=new Pe;class ox extends Gh{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return ax.fromArray(r).normalize().toArray(r),r}}const on={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Es={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Ru={9728:Oe,9729:Ce,9984:Yu,9985:oa,9986:ir,9987:In},Cu={33071:ii,33648:ga,10497:Yi},So={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Mc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},gi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cx={CUBICSPLINE:void 0,LINEAR:fr,STEP:hr},Eo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function lx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Wc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Dn})),s.DefaultMaterial}function ki(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function $n(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function ux(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,u=t.length;l<u;l++){const h=t[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];if(n){const f=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):s.attributes.position;a.push(f)}if(i){const f=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(f)}if(r){const f=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],f=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=f),s.morphTargetsRelative=!0,s})}function hx(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fx(s){let t;const e=s.extensions&&s.extensions[Kt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+To(e.attributes):t=s.indices+":"+To(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+To(s.targets[n]);return t}function To(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function Sc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function dx(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const px=new It;class mx{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new zv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Ch(this.options.manager):this.textureLoader=new H_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Rh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return ki(r,o,i),$n(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const a=e[i].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Kt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(lr.resolveURL(e.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=So[i.type],o=Es[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new _e(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=So[i.type],l=Es[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=i.byteOffset||0,d=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(d&&d!==h){const p=Math.floor(f/d),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let x=e.cache.get(y);x||(_=new l(o,p*d,i.count*d/u),x=new __(_,d/u),e.cache.add(y,x)),g=new Oc(x,c,f%d/u,m)}else o===null?_=new l(i.count*c):_=new l(o,f,i.count*c),g=new _e(_,c,m);if(i.sparse!==void 0){const p=So.SCALAR,y=Es[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,R=new y(a[1],x,i.sparse.count*p),C=new l(a[2],v,i.sparse.count*c);o!==null&&(g=new _e(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let P=0,I=R.length;P<I;P++){const T=R[P];if(g.setX(T,C[P*c]),c>=2&&g.setY(T,C[P*c+1]),c>=3&&g.setZ(T,C[P*c+2]),c>=4&&g.setW(T,C[P*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){const i=this,r=this.json,a=r.textures[t],o=r.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const f=(r.samplers||{})[a.sampler]||{};return u.magFilter=Ru[f.magFilter]||Ce,u.minFilter=Ru[f.minFilter]||In,u.wrapS=Cu[f.wrapS]||Yi,u.wrapT=Cu[f.wrapT]||Yi,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Oe&&u.minFilter!==Ce,i.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());const a=i.images[t],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;const f=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(f,d){let m=f;e.isImageBitmapLoader===!0&&(m=function(_){const g=new Ie(_);g.needsUpdate=!0,f(g)}),e.load(lr.resolveURL(h,r.path),m,void 0,d)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),$n(h,a),h.userData.mimeType=a.mimeType||dx(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[Kt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[Kt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[Kt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Th,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Eh,Ln.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Wc}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let a;const o={},c=r.extensions||{},l=[];if(c[Kt.KHR_MATERIALS_UNLIT]){const h=i[Kt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,e))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Ut(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const f=h.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],Xe),o.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",h.baseColorTexture,De)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=_n);const u=r.alphaMode||Eo.OPAQUE;if(u===Eo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Eo.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Gi&&(l.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new qt(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==Gi&&(l.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Gi){const h=r.emissiveFactor;o.emissive=new Ut().setRGB(h[0],h[1],h[2],Xe)}return r.emissiveTexture!==void 0&&a!==Gi&&l.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,De)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),$n(h,r),e.associations.set(h,{materials:t}),r.extensions&&ki(i,h,r),h})}createUniqueName(t){const e=ne.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[Kt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return Pu(c,o,e)})}const a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o],u=fx(l),h=i[u];if(h)a.push(h.promise);else{let f;l.extensions&&l.extensions[Kt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=Pu(new Be,l,e),i[u]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?lx(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let d=0,m=u.length;d<m;d++){const _=u[d],g=a[d];let p;const y=l[d];if(g.mode===on.TRIANGLES||g.mode===on.TRIANGLE_STRIP||g.mode===on.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new x_(_,y):new fe(_,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===on.TRIANGLE_STRIP?p.geometry=bu(p.geometry,ih):g.mode===on.TRIANGLE_FAN&&(p.geometry=bu(p.geometry,mc));else if(g.mode===on.LINES)p=new S_(_,y);else if(g.mode===on.LINE_STRIP)p=new Gc(_,y);else if(g.mode===on.LINE_LOOP)p=new E_(_,y);else if(g.mode===on.POINTS)p=new T_(_,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&hx(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),$n(p,r),g.extensions&&ki(i,p,g),e.assignFinalMaterial(p),h.push(p)}for(let d=0,m=h.length;d<m;d++)e.associations.set(h[d],{meshes:t,primitives:d});if(h.length===1)return r.extensions&&ki(i,h[0],r),h[0];const f=new me;r.extensions&&ki(i,f,r),e.associations.set(f,{meshes:t});for(let d=0,m=h.length;d<m;d++)f.add(h[d]);return f})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new He(ya.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new La(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),$n(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const h=a[l];if(h){o.push(h);const f=new It;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new Bc(o,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,a=[],o=[],c=[],l=[],u=[];for(let h=0,f=i.channels.length;h<f;h++){const d=i.channels[h],m=i.samplers[d.sampler],_=d.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,y=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",y)),l.push(m),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const f=h[0],d=h[1],m=h[2],_=h[3],g=h[4],p=[];for(let y=0,x=f.length;y<x;y++){const v=f[y],R=d[y],C=m[y],P=_[y],I=g[y];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const T=n._createAnimationTracks(v,R,C,P,I);if(T)for(let S=0;S<T.length;S++)p.push(T[S])}return new xc(r,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(d){d.isSkinnedMesh&&d.bind(f,px)});for(let d=0,m=h.length;d<m;d++)u.add(h[d]);return u})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new yh:l.length>1?u=new me:l.length===1?u=l[0]:u=new ve,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),$n(u,r),r.extensions&&ki(n,u,r),r.matrix!==void 0){const h=new It;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new me;n.name&&(r.name=i.createUniqueName(n.name)),$n(r,n),n.extensions&&ki(e,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[f,d]of i.associations)(f instanceof Ln||f instanceof Ie)&&h.set(f,d);return u.traverse(f=>{const d=i.associations.get(f);d!=null&&h.set(f,d)}),h};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){const a=[],o=t.name?t.name:t.uuid,c=[];gi[r.path]===gi.weights?t.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(gi[r.path]){case gi.weights:l=ks;break;case gi.rotation:l=Ls;break;case gi.position:case gi.scale:l=Ds;break;default:n.itemSize===1?l=ks:l=Ds;break}const u=i.interpolation!==void 0?cx[i.interpolation]:fr,h=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){const m=new l(c[f]+"."+gi[r.path],e.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=Sc(e.constructor),i=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Ls?ox:Gh;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function gx(s,t,e){const n=t.attributes,i=new ai;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new k(c[0],c[1],c[2]),new k(l[0],l[1],l[2])),o.normalized){const u=Sc(Es[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const o=new k,c=new k;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const f=e.json.accessors[h.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){const _=Sc(Es[f.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Tn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function Pu(s,t,e){const n=t.attributes,i=[];function r(a,o){return e.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=Mc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(t.indices!==void 0&&!s.index){const a=e.getDependency("accessor",t.indices).then(function(o){s.setIndex(o)});i.push(a)}return Zt.workingColorSpace!==Xe&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Zt.workingColorSpace}" not supported.`),$n(s,t),gx(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?ux(s,t.targets,e):s})}const ba="?s=2";async function _x(){const s=new Nv,[t,e,n,i]=await Promise.all(["at","surucu","araba","heykel"].map(a=>s.loadAsync("model/"+a+".glb"+ba))),r={};for(const a of[t,e,n,i])a.scene.traverse(o=>{o.isMesh&&(o.geometry.attributes.color&&!o.geometry.attributes.aRenk&&o.geometry.setAttribute("aRenk",o.geometry.attributes.color),r[o.name]=o)});for(const a of t.animations){a.tracks=a.tracks.filter(o=>!o.name.endsWith(".scale"));for(const o of a.tracks){const c=o.times[0];if(c>0)for(let l=0;l<o.times.length;l++)o.times[l]-=c}a.resetDuration()}return{at:t,surucu:e,araba:n,heykel:i,ag:r,H:{At:r.HeykelAt.geometry,Toga:r.HeykelToga.geometry,Zafer:r.HeykelZafer.geometry}}}function vx(){const s=new Ch,t=(e,n={})=>new Promise((i,r)=>s.load("doku/"+e+ba,a=>{a.colorSpace=Pn,a.wrapS=a.wrapT=n.kenar?ii:Yi,a.anisotropy=8,i(a)},void 0,r));return Promise.all([t("firca.jpg"),t("kagit.jpg"),t("hiyero.png"),t("kabartma.png"),t("amblem.png",{kenar:!0}),t("toz.webp",{kenar:!0})]).then(([e,n,i,r,a,o])=>({firca:e,kagit:n,hiyero:i,kabartma:r,amblem:a,toz:o}))}function Iu(s){const t=new Fe,e=h=>[h,h,h,0],n=h=>[h,h,h,1],i=[1,1,1,2],r=new It().makeScale(1,1,.62);let a=0,o=0;if(s===0){t.kutu(0,.225,0,.24,.45,.15,n(.7),{alt:.8});const h=t.isaret();t.torna(0,0,0,[[.19,.42],[.21,.62],[.165,.9],[.205,1.12],[.235,1.33],[.15,1.44],[.06,1.48]],[e(.5),e(.6),e(.68),e(.86),e(1),e(1),e(.95)],6,{duz:!1}),t.donustur(h,r),t.kure(0,1.585,.005,.118,n(1),6,{sy:1.15,halka:3}),t.kure(0,1.62,-.035,.124,i,6,{halka:3}),a=t.isaret();for(const f of[-1,1])t.kutu(f*.275,1.12,0,.085,.56,.095,n(.9),{alt:.9});o=t.isaret()}else{const h=t.isaret();t.kare(0,.04,0,.36,1.36,.46,e(.55),{k1:e(1),ust:!1}),t.kare(0,1.36,0,.46,1.47,.16,e(1)),t.donustur(h,r),t.kutu(0,1.59,0,.2,.25,.2,n(.95)),t.kutu(0,1.735,-.012,.22,.06,.22,i)}const c=t.bitir(),l=c.attributes.position,u=new Float32Array(l.count*3);for(let h=a;h<o;h++){const f=ya.clamp((1.4-l.getY(h))/.56,0,1);u[h*3]=Math.sign(l.getX(h))*.1*f,u[h*3+1]=1.12*f,u[h*3+2]=.06*f}return c.setAttribute("aKol",new ke(u,3)),c}const Ao=[[.55,.5,.4],[.47,.4,.3],[.4,.31,.21],[.32,.22,.14],[.4,.19,.12],[.28,.13,.09],[.46,.36,.2],[.21,.195,.17],[.3,.32,.25],[.25,.27,.34]],Vh=[5,5,4,3,2.2,1.2,2,1.5,1.2,.9],xx=Vh.reduce((s,t)=>s+t,0),yx={13:0,14:0,15:0,16:0,17:2,18:3,19:1,20:1,21:1,22:1},Mx=[[.11,.22,.44],[.14,.33,.17],[.46,.09,.07],[.74,.7,.6]];function Sx(s){const t=fv(11),e=new me;e.name="kalabalik";const n=Iu(0),i=Iu(1),r=[],a=.5;let o=0;const c=()=>{let u=t()*xx;for(let h=0;h<Ao.length;h++)if(u-=Vh[h],u<=0)return Ao[h];return Ao[0]};for(let u=0;u<E.NM;u++){if(Nh(u))continue;const h=[],f=[],d=[],m=zh(u),_=yx[u],g=(T,S,b,D)=>{const L=Jn(u,T),B=_!==void 0&&t()<.72?Mx[_]:c(),H=.78+t()*.44;h.push(L.x+L.nx*S,b,L.z+L.nz*S,Math.atan2(-L.nx,-L.nz)+(t()-.5)*.6),f.push(B[0]*H,B[1]*H,B[2]*H,t()),d.push(t()*t(),.92+t()*.16,D,0)},p=T=>m?Math.PI*(E.YAR+T)/E.NYAY:E.MOD;for(let T=0;T<E.SIRA;T++){const S=E.YURU+T*E.BAS+.17,b=E.POD+(T+1)*E.YUK,D=p(S),L=Math.floor((D-1.1)/a);for(let B=0;B<L;B++)t()>.06&&g((.55+(B+.5+(t()-.5)*.3)*(D-1.1)/L)/D,S+(t()-.5)*.06,b,.8)}for(const[T,S,b,D]of[[E.DER+1.15,E.TEPE,.8,.6],[E.DER+2.05,E.TEPE,.6,.6],[.68,E.POD,.4,.6]]){const L=p(T),B=Math.floor(L/D);for(let H=0;H<B;H++)t()<b&&g((H+.5+(t()-.5)*.4)/B,T+(t()-.5)*.2,S,0)}const y=h.length/4,x=new Ti(new Float32Array(h),4),v=new Ti(new Float32Array(f),4),R=new Ti(new Float32Array(d),4),C=Jn(u,.5),P=new Tn(new k(C.x+C.nx*10,9,C.z+C.nz*10),17),I=(T,S)=>{const b=new Ih;b.index=T.index;for(const L of["position","normal","aRenk","aKol","uv"])b.setAttribute(L,T.attributes[L]);b.setAttribute("iYer",x),b.setAttribute("iRenk",v),b.setAttribute("iEk",R),b.instanceCount=y,b.boundingSphere=P;const D=new fe(b,S);return D.userData.golgesiz=!0,D.matrixAutoUpdate=!1,e.add(D),D};r.push({m:P.center,yakin:I(n,s.kalabalikYakin),uzak:I(i,s.kalabalik)}),o+=y}return{grup:e,guncelle:(u,h=70)=>{for(const f of r){const d=f.m.distanceToSquared(u)<h*h;f.yakin.visible=d,f.uzak.visible=!d}},toplam:o}}function Hh(s){const t=new Map,e=new Map,n=s.clone();return Wh(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=t.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function Wh(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)Wh(s.children[n],t.children[n],e)}const ut={L:2.78,VMAX:16.5,A0:4.6,R0:1.25,AH0:8,AH2:6.6,GRIP:6.8,GRIPK:.9,GRIPU:8.45,IZ:.8,CG:.9,K2:1.15,DEVRIL:.74,G:9.81,AB:1.45,AE:1.72,AK:.1,KB:.6,KE:.98,KO:.1,TEKER:.6,MA:1900,MK:150,E:.22,MU:.5,BASKI:26e3,KR:.34,HASAR:.05,OGUT:.02,META:2.2,TOKEZ:2.3,DUS:5,DOLUM:.11,ESIK:.52,YORGUN:12},Sn=(s,t,e)=>Math.min(Math.max(s,t),e),Fn=s=>(s=(s+Math.PI)%(2*Math.PI),(s<0?s+2*Math.PI:s)-Math.PI),Ex=s=>ut.AH0-(ut.AH0-ut.AH2)*Sn((s-9.5)/3.5,0,1),Xh=s=>Math.min(ut.R0,Ex(s)/Math.max(s,1))*Math.min(1,s/2.5),Qn={x:0,z:0,set(s,t,e){this.x=s,this.z=e}},bo={x:0,z:0,set(s,t,e){this.x=s,this.z=e}};function Tx(s,t,e,n={}){const i=n.th??0;return{i:s,x:t,z:e,th:i,psi:i,v:0,u:0,fi:0,om:0,dir:0,nefes:1,yorgun:!1,kamci:0,kamciBekle:0,guc:n.guc??1,durum:"bekle",s:mr(t,e),tur:0,P:0,sure:0,yan:0,donus:0,surt:0,olay:[],vurus:[],kaza:null,ax:t-ut.L*Math.sin(i),az:e-ut.L*Math.cos(i),teker:[1,1],kasa:1,tokez:0,hop:0,hopV:0,kay:0,at:"kosum",atT:0,sicra:0,sonTemas:"",sonTemasT:9,yv:0}}function Ax(s,t,e){if(s.kay=Math.max(0,s.kay-e*5),s.sicra>0&&(s.sicra-=e),s.sonTemasT+=e,s.durum==="kaza")return bx(s,e);if(s.durum==="bekle"){s.s=mr(s.x,s.z);return}let n=t.gaz,i=t.fren,r=t.don;s.tokez>0&&(s.tokez-=e,n=0,r*=.35);const a=Sn(r,-1,1),o=Math.abs(a)>Math.abs(s.dir)&&a*s.dir>=0?3.4-1.3*Sn((s.v-10)/5,0,1):5.5;s.dir+=Sn(a-s.dir,-o*e,o*e);const c=Math.pow(s.v/ut.VMAX,3);s.nefes+=(c>ut.ESIK?-.105*(c-ut.ESIK):ut.DOLUM*(ut.ESIK-c))*e,t.kamci&&s.kamciBekle<=0&&!s.yorgun&&s.durum==="yaris"&&s.v>1&&s.tokez<=0&&(s.kamci=1.3,s.kamciBekle=.9,s.nefes-=.06,s.olay.push("kamci")),s.kamci=Math.max(0,s.kamci-e),s.kamciBekle=Math.max(0,s.kamciBekle-e),s.nefes=Sn(s.nefes,0,1),s.nefes<=0?(s.yorgun||s.olay.push("yorgun"),s.yorgun=!0):s.yorgun&&s.nefes>=.22&&(s.yorgun=!1);const l=Math.max(0,.55-s.teker[0]),u=Math.max(0,.55-s.teker[1]),h=l+u,f=(s.yorgun?ut.YORGUN:ut.VMAX*s.guc)+(s.kamci>0?1.5:0)-h*3.5;let d;i>0?d=-7*i:n>0?d=ut.A0*s.guc*(s.kamci>0?1.6:1)*n*Math.max(-.5,1-Math.pow(s.v/f,1.6)):d=-(.9+.03*s.v),s.tokez>0&&(d-=3);const m=s.dir*Xh(s.v)+(l-u)*.22*Math.min(1,s.v/6);s.th+=m*e,s.donus=m;const _=Fn(s.th-s.psi),g=Math.sin(_),p=s.v*Math.cos(_),y=s.v*g/ut.L*p,x=(Math.min(ut.GRIPU,ut.GRIP+ut.GRIPK*Math.abs(s.u))+Math.max(0,Math.abs(s.u)-3.6)*.55)*(s.hop>.04?.25:1);let v;if(s.u===0&&Math.abs(y)<=x)v=y;else{v=(s.u!==0?-Math.sign(s.u):Math.sign(y))*x;const I=s.u+(v-(s.v*g-s.u)/ut.L*p)*e;s.u=s.u!==0&&I*s.u<=0&&Math.abs(y)<=ut.GRIP?0:I}s.psi+=(s.v*g-s.u)/ut.L*e;const R=Fn(s.th-s.psi);if(Math.abs(R)>1){if(s.v>5.5){Xi(s,"devrildi",{yon:R>0?1:-1,neden:s.sonTemasT<1.5?s.sonTemas+" makas":"makas"});return}s.psi=s.th-Math.sign(R)*1,s.u*=.6}d-=.4*Math.abs(s.u)+.1*Math.abs(m)*s.v+s.surt+h*2.4,s.surt=0,s.v=Math.max(0,s.v+d*e),s.x+=Math.sin(s.th)*s.v*e,s.z+=Math.cos(s.th)*s.v*e,s.yv!==0&&(s.x+=Math.cos(s.th)*s.yv*e,s.z-=Math.sin(s.th)*s.yv*e,s.th+=s.yv/Math.max(s.v,8)*e*1.2,s.yv*=Math.exp(-e*4.5),Math.abs(s.yv)<.02&&(s.yv=0)),(s.hop>0||s.hopV>0)&&(s.hopV-=22*e,s.hop+=s.hopV*e,s.hop<=0&&(s.hopV<-2&&s.vurus.push(["inis",-s.hopV*.6,s.ax,s.az]),s.hop=0,s.hopV=0));const C=v;s.yan=C;const P=s.fi!==0?Math.sign(s.fi):s.om!==0?Math.sign(s.om):Math.sign(C);if(P!==0){let I=s.fi*P,T=s.om*P;const S=P*C*(ut.CG*Math.cos(I)+ut.IZ*Math.sin(I))-ut.G*(ut.IZ*Math.cos(I)-ut.CG*Math.sin(I));(I>0||T>0||S>0)&&(T+=S/ut.K2*e,T*=1-.5*e,I+=T*e,I<=0&&(T<-1&&s.vurus.push(["inis",-T*.8,s.ax,s.az]),I=0,T=0),s.fi=I*P,s.om=T*P,I>ut.DEVRIL&&Xi(s,"devrildi"))}s.ax=s.x-ut.L*Math.sin(s.psi),s.az=s.z-ut.L*Math.cos(s.psi),s.s=mr(s.x,s.z)}function Xi(s,t,e={}){if(s.durum==="kaza"||s.durum==="bekle")return;const n=e.yon??(s.fi!==0?Math.sign(s.fi):s.om!==0?Math.sign(s.om):s.donus>=0?1:-1),i=Fn(s.th-s.psi),r=s.v*Math.cos(i),a=Math.sin(s.psi),o=Math.cos(s.psi);s.kaza={t:0,tur:t,yon:n,hiz0:s.v,psi:s.psi,fi:s.fi,om:s.om,donus:s.donus,hop:s.hop,x:s.ax,z:s.az,vx:a*r+o*s.u,vz:o*r-a*s.u,kopuk:e.teker??-1,parcala:!!e.parcala||s.v>14.5&&t!=="devrildi",bitti:s.durum==="bitti",yeni:!0,neden:e.neden||(s.sonTemasT<1.2?s.sonTemas:"savrulma"),s:s.s},s.at=t==="cakildi"||t==="enkaz"||t==="atdustu"?"dustu":"bosta",s.atT=0,s.at==="dustu"&&(s.v*=.55),s.durum="kaza",s.olay.push("kaza"),s.kamci=0,s.u=0,s.fi=0,s.om=0,s.hop=0,s.hopV=0,s.tokez=0,s.yv=0}function bx(s,t){const e=s.kaza;if(e.t+=t,s.atT+=t,s.at==="dustu")s.v=Math.max(0,s.v-12*t),s.atT>9&&s.v===0&&(s.at="bosta",s.atT=6);else if(s.at==="bosta"){const i=s.s>E.SN-20&&s.s<E.SW+10||s.s>E.SS-20&&s.s<E.SE+10,r=kn(s.x,s.z);kh(s.s+9*(i?E.RY/(E.SP+r):1),33.2,bo);const a=Math.atan2(bo.x-s.x,bo.z-s.z);s.th+=Sn(Fn(a-s.th),-1*t,1*t),r>31.2&&!i&&s.atT>5||s.atT>60?(s.v=Math.max(0,s.v-3*t),s.v===0&&(s.at="durdu",s.atT=0)):s.v>3.2?s.v=Math.max(3.2,s.v-(s.atT<1.5?.8:2.2)*t):s.v=Math.min(3.2,s.v+1.6*t)}else s.v=0;s.x+=Math.sin(s.th)*s.v*t,s.z+=Math.cos(s.th)*s.v*t;let n=kn(s.x,s.z,Qn)-ut.AE;n<0&&(s.x-=Qn.x*n,s.z-=Qn.z*n),n=jc(s.x,s.z,Qn)-ut.AE,n<0&&(s.x-=Qn.x*n,s.z-=Qn.z*n),s.psi=s.th,s.s=mr(s.x,s.z),s.ax=e.x,s.az=e.z,s.donus=0}const jr=[{},{}],Zr=[{},{}],jt={nx:0,nz:0,g:0,px:0,pz:0},ln={j:0,jt:0,vn:0,vt:0},wx={me:1/0,vx:0,vz:0,b:null,k:-1},$r={me:1,vx:0,vz:0,b:null,k:2};function Jr(s,t){const e=Math.sin(s.th),n=Math.cos(s.th);return t.fx=e,t.fz=n,t.cx=s.x-e*ut.AK,t.cz=s.z-n*ut.AK,t.hl=ut.AB,t.hw=ut.AE,t.vx=e*s.v+n*(s.yv||0),t.vz=n*s.v-e*(s.yv||0),t.b=s,t.k=0,t.agir=s.durum==="kaza"&&s.at!=="bosta",t}function Qr(s,t){const e=Math.sin(s.psi),n=Math.cos(s.psi),i=s.v*Math.cos(Fn(s.th-s.psi));return t.fx=e,t.fz=n,t.cx=s.ax+e*ut.KO,t.cz=s.az+n*ut.KO,t.hl=ut.KB,t.hw=ut.KE,t.vx=e*i+n*s.u,t.vz=n*i-e*s.u,t.b=s,t.k=1,t.agir=!1,t}const ds=(s,t,e)=>s.hl*Math.abs(s.fx*t+s.fz*e)+s.hw*Math.abs(s.fz*t-s.fx*e);function Rx(s,t,e){let n=1e9,i=0,r=0;const a=s.cx-t.cx,o=s.cz-t.cz;for(let g=0;g<4;g++){const p=g===0?s.fx:g===1?s.fz:g===2?t.fx:t.fz,y=g===0?s.fz:g===1?-s.fx:g===2?t.fz:-t.fx,x=a*p+o*y,v=ds(s,p,y)+ds(t,p,y)-Math.abs(x);if(v<=0)return!1;if(v<n){n=v;const R=x>=0?1:-1;i=p*R,r=y*R}}const c=-r,l=i,u=s.cx*c+s.cz*l,h=ds(s,c,l),f=t.cx*c+t.cz*l,d=ds(t,c,l),m=(Math.max(u-h,f-d)+Math.min(u+h,f+d))/2,_=(s.cx*i+s.cz*r-ds(s,i,r)+t.cx*i+t.cz*r+ds(t,i,r))/2;return e.nx=i,e.nz=r,e.g=n,e.px=i*_+c*m,e.pz=r*_+l*m,!0}function Cx(s,t,e,n,i){const r=t-s.cx,a=e-s.cz,o=Sn(r*s.fx+a*s.fz,-s.hl,s.hl),c=Sn(r*s.fz-a*s.fx,-s.hw,s.hw),l=s.cx+s.fx*o+s.fz*c,u=s.cz+s.fz*o-s.fx*c;let h=l-t,f=u-e;const d=Math.hypot(h,f);if(d>=n)return!1;if(d<1e-4){h=s.cx-t,f=s.cz-e;const m=Math.hypot(h,f)||1;h/=m,f/=m}else h/=d,f/=d;return i.nx=h,i.nz=f,i.g=n-d,i.px=l,i.pz=u,!0}function ku(s,t,e){if(s.k===0)return s.agir?6*ut.MA:ut.MA+ut.MK;const n=t*s.fx+e*s.fz;return ut.MK+ut.MA*.55*n*n}function Lu(s,t,e,n){const i=s.b;if(!(!i||n===0))if(s.k===0){if(s.agir)return;i.x+=t*n,i.z+=e*n,i.durum!=="kaza"&&(i.ax+=t*n,i.az+=e*n)}else{const r=t*s.fz-e*s.fx,a=t*s.fx+e*s.fz;i.psi-=r*n/ut.L,i.x+=s.fx*a*n*.6,i.z+=s.fz*a*n*.6,i.ax=i.x-ut.L*Math.sin(i.psi),i.az=i.z-ut.L*Math.cos(i.psi)}}function Du(s,t,e){const n=s.b;if(n)if(s.k===0){if(s.agir)return;const i=t/s.me,r=e/s.me,a=i*s.fx+r*s.fz,o=i*s.fz-r*s.fx;n.v=Math.max(0,n.v+a),n.yv=Sn((n.yv||0)+o,-4.5,4.5)}else{const i=t/s.me,r=e/s.me,a=i*s.fx+r*s.fz,o=i*s.fz-r*s.fx;n.u=Sn(n.u+o,-9,9),n.v=Math.max(0,n.v+a),n.om+=ut.KR*o*(s.yum||1)}}function wo(s,t,e,n){s.me=ku(s,e.nx,e.nz),t.k>=0&&t.k<2&&(t.me=ku(t,e.nx,e.nz));const i=1/s.me,r=t.me===1/0?0:1/t.me,a=i+r;Lu(s,e.nx,e.nz,e.g*.85*i/a),r&&t.k<2&&Lu(t,-e.nx,-e.nz,e.g*.85*r/a);const o=s.vx-t.vx,c=s.vz-t.vz,l=o*e.nx+c*e.nz;let u=-e.nz,h=e.nx,f=o*u+c*h;f<0&&(u=-u,h=-h,f=-f);const d=l<0?-(1+(l<-1?ut.E:0))*l/a:0,m=Math.min(ut.MU*(d+Math.min(e.g,.25)*ut.BASKI*n),f/a),_=e.nx*d-u*m,g=e.nz*d-h*m;return Du(s,_,g),t.k<2&&Du(t,-_,-g),ln.j=d,ln.jt=m,ln.vn=l,ln.vt=f,ln.jx=_,ln.jz=g,ln}function ta(s,t,e,n,i){const r=s.b;if(!r||r.durum==="kaza")return;const a=n.j/s.me;if((a>.3||n.jt>0)&&(r.sonTemas=t+(s.k?">araba":">at"),r.sonTemasT=0),s.k===0){a>.5&&r.vurus.push(["at",a,e.px,e.pz]),a>ut.DUS||(t==="yatan"||t==="enkaz")&&a>2.6?Xi(r,t==="at"||t==="araba"||t==="teker"?"atdustu":"enkaz",{neden:t+" "+a.toFixed(1)}):a>ut.TOKEZ||t==="enkaz"&&a>.8?(r.tokez<=0&&r.olay.push("tokezle"),r.tokez=.75):t==="enkaz"&&r.sicra<=0&&(r.sicra=.9);return}const o=(e.px-s.cx)*s.fz-(e.pz-s.cz)*s.fx,c=Math.abs(o)>ut.TEKER,l=o>0?0:1,u=t==="meta"?ut.META:t==="teker"?1.5:t==="enkaz"?.8:1,h=(Math.max(0,a-.7)*ut.HASAR+n.vt*i*ut.OGUT*(n.jt>0?1:0)*(t==="at"?.15:1))*u;r.kay=Math.max(r.kay,Math.min(1,n.vt/9)*(n.jt>0?1:0)),a>.45&&r.vurus.push([t==="at"||t==="araba"?"araba":t,a,e.px,e.pz]),(a>2.4||t==="enkaz"&&a>1)&&(r.hopV=Math.max(r.hopV,Math.min(4.2,1.2+a*.45))),c?((t==="teker"||t==="enkaz")&&(r.om+=(l===0?1:-1)*(Math.min(1.5,Math.max(0,a-.8)*.3)+(t==="teker"?n.vt*.55*i:0))),r.teker[l]-=h,r.teker[l]<=0&&(r.teker[l]=0,r.olay.push("tekerKoptu"),Xi(r,"teker",{teker:l,yon:l===0?-1:1,neden:t+" "+a.toFixed(1)}))):(a>1&&(r.kasa-=(a-1)*.05*u),r.kasa<=0&&Xi(r,"ezildi",{parcala:!0,neden:t+" "+a.toFixed(1)}))}const ea=[1,1,1,-1,-1,-1,-1,1];function Uu(s,t,e){let n=0,i=!1;for(let r=0;r<8;r+=2){const a=s.cx+s.fx*s.hl*ea[r]+s.fz*s.hw*ea[r+1],o=s.cz+s.fz*s.hl*ea[r]-s.fx*s.hw*ea[r+1],c=t(a,o,Qn);c<n&&(n=c,e.nx=Qn.x,e.nz=Qn.z,e.g=-c,e.px=a,e.pz=o,i=!0)}return i}function Px(s,t,e){for(const n of s)if(!(n.durum==="kaza"||n.durum==="bekle"))for(const i of[kn,jc]){const r=Jr(n,jr[0]);if(Uu(r,i,jt)){const o=n.v*(r.fx*jt.nx+r.fz*jt.nz);if(n.x+=jt.nx*jt.g,n.z+=jt.nz*jt.g,o<-7){n.vurus.push(["duvar",-o,jt.px,jt.pz]),Xi(n,"cakildi",{neden:(i===kn?"spina ":"duvar ")+(-o).toFixed(1)});break}if(o<0){const c=r.fx*jt.nx+r.fz*jt.nz,l=Math.atan2(r.fx-jt.nx*c,r.fz-jt.nz*c);n.th+=Sn(Fn(l-n.th),-3*e,3*e),n.v=Math.max(0,n.v+o*.5*Math.min(1,e*12)),n.surt+=2.5,n.kay=Math.max(n.kay,Math.min(1,n.v/12)*.6),o<-1.2&&n.vurus.push(["at",-o*.6,jt.px,jt.pz])}n.ax=n.x-ut.L*Math.sin(n.psi),n.az=n.z-ut.L*Math.cos(n.psi)}const a=Qr(n,Zr[0]);if(Uu(a,i,jt)){const o=i===kn&&(jt.pz<E.SPK||jt.pz>E.SPG);if(a.yum=1,ta(a,o?"meta":"duvar",jt,wo(a,wx,jt,e),e),n.surt+=1.5,n.durum==="kaza")break}}for(let n=0;n<s.length;n++)for(let i=n+1;i<s.length;i++){const r=s[n],a=s[i];if(r.durum==="bekle"||a.durum==="bekle")continue;const o=r.durum==="kaza",c=a.durum==="kaza";if(!(o&&c)&&!(Math.abs(r.x-a.x)+Math.abs(r.z-a.z)>16))for(let l=0;l<2;l++)for(let u=0;u<2;u++){if(r.durum==="kaza"&&l===1||a.durum==="kaza"&&u===1||r.durum==="kaza"&&a.durum==="kaza")continue;const h=l===0?Jr(r,jr[0]):Qr(r,Zr[0]),f=u===0?Jr(a,jr[1]):Qr(a,Zr[1]);if(!Rx(h,f,jt))continue;const d=(jt.px-h.cx)*h.fz-(jt.pz-h.cz)*h.fx,m=(jt.px-f.cx)*f.fz-(jt.pz-f.cz)*f.fx;h.yum=u===0?.45:1,f.yum=l===0?.45:1;const _=l===1&&Math.abs(d)>ut.TEKER,g=u===1&&Math.abs(m)>ut.TEKER,p=wo(h,f,jt,e);_&&g&&(p.vt=Math.max(p.vt,.3*(r.v+a.v)/2));const y=p.j,x=p.jt,v=p.vt,R=p.vn;ta(h,f.agir?"yatan":u===0?"at":g&&_?"teker":"araba",jt,p,e),ln.j=y,ln.jt=x,ln.vt=v,ln.vn=R,jt.nx=-jt.nx,jt.nz=-jt.nz,ta(f,h.agir?"yatan":l===0?"at":g&&_?"teker":"araba",jt,ln,e)}}if(t){for(const n of s)if(!(n.durum==="kaza"||n.durum==="bekle")){for(const i of t)if(!(i.i===n.i&&i.t<1.2||i.tip==="surucu")&&!(Math.abs(i.x-n.x)+Math.abs(i.z-n.z)>9)){for(let r=0;r<2;r++){if(r===0&&!i.buyuk&&i.tip!=="teker")continue;const a=r===0?Jr(n,jr[0]):Qr(n,Zr[0]);if(!Cx(a,i.x,i.z,i.r,jt))continue;$r.me=i.m,$r.vx=i.vx,$r.vz=i.vz,a.yum=1;const o=wo(a,$r,jt,e);if(i.body&&i.itki(-o.jx,Math.min(i.m*2.5,o.j*.3),-o.jz),ta(a,i.buyuk&&r===0?"yatan":"enkaz",jt,o,e),n.durum==="kaza")break}if(n.durum==="kaza")break}}}}const na=.78,Ro=[.55,.3,.55],Co=(s,t)=>(t.x=0,t.y=Math.sin(s/2),t.z=0,t.w=Math.cos(s/2),t),Ix=(s,t,e)=>{const n=s.w*t.x+s.x*t.w+s.y*t.z-s.z*t.y,i=s.w*t.y-s.x*t.z+s.y*t.w+s.z*t.x,r=s.w*t.z+s.x*t.y-s.y*t.x+s.z*t.w,a=s.w*t.w-s.x*t.x-s.y*t.y-s.z*t.z;return e.x=n,e.y=i,e.z=r,e.w=a,e},kx=(s,t,e)=>{const{x:n,y:i,z:r,w:a}=s,o=2*(i*t.z-r*t.y),c=2*(r*t.x-n*t.z),l=2*(n*t.y-i*t.x);return e.x=t.x+a*o+(i*l-r*c),e.y=t.y+a*c+(r*o-n*l),e.z=t.z+a*l+(n*c-i*o),e};class Lx{constructor(t,e=1){this.R=t,this.w=new t.World({x:0,y:-9.81,z:0}),this.w.timestep=1/120,this.parca=[],this.engel=[],this.birim={},this.tohum=e*9301+49297;const n=this.w,i=r=>n.createCollider(r.setFriction(.9).setRestitution(.05));i(t.ColliderDesc.cuboid(400,1,400).setTranslation(0,-1,0)),i(t.ColliderDesc.cuboid(E.SP,1.2,(E.SPG-E.SPK)/2).setTranslation(0,1.2,(E.SPG+E.SPK)/2));for(const r of[E.SPK,E.SPG])i(t.ColliderDesc.cylinder(2.6,E.SP).setTranslation(0,2.6,r));for(const r of[-1,1])i(t.ColliderDesc.cuboid(1,2,(E.ZC-E.ZK)/2).setTranslation(r*(E.YAR+1),2,(E.ZC+E.ZK)/2));i(t.ColliderDesc.cuboid(E.YAR+2,3,1).setTranslation(0,3,E.ZK-1));for(let r=0;r<24;r++){const a=Math.PI*(r+.5)/24,o=E.YAR+1;i(t.ColliderDesc.cuboid(1,2,2.9).setTranslation(Math.cos(a)*o,2,E.ZC+Math.sin(a)*o).setRotation(Co(Math.PI/2-a+Math.PI/2,{})))}}rast(){return this.tohum=(this.tohum*1103515245+12345)%2147483648,this.tohum/2147483648}cisim(t,e,n,i,r,a,o,c,l={}){const u=this.R,h=u.RigidBodyDesc.dynamic().setTranslation(n,i,r).setRotation(a).setLinvel(o.x,o.y,o.z).setAngvel(c).setLinearDamping(l.sonum??.05).setAngularDamping(l.donSonum??.25).setCcdEnabled(!!l.ccd),f=this.w.createRigidBody(h),d={tip:t,i:e,body:f,t:0,yan:l.yan??0,r:l.r??.5,buyuk:!!l.buyuk,olcu:l.olcu||null,vur:0,vy:0};return this.parca.push(d),d}kaza(t){const e=this.R,n=t.kaza,i=()=>this.rast(),r=Math.sin(n.psi),a=Math.cos(n.psi),o={x:r,z:a},c={x:a,z:-r},l=Ix(Co(n.psi,{}),{x:0,y:0,z:Math.sin(n.fi/2),w:Math.cos(n.fi/2)},{}),u=this.birim[t.i]={govde:null,teker:[null,null],tahta:[],surucu:null,ip:null,capa:null,ipT:0};let h=1.2+Math.abs(n.om)*.5,f=0,d=n.donus||0,m=0,_=.9;n.tur==="devrildi"?f=n.yon*Math.max(Math.abs(n.om),2.6+n.hiz0*.12):n.tur==="teker"?(f=n.yon*3.2,d+=-n.yon*2.4,h=.6):n.tur==="cakildi"||n.tur==="enkaz"||n.tur==="atdustu"?(m=3.6+n.hiz0*.12,h=3.2+n.hiz0*.1,_=.75,f=(i()-.5)*3):(f=(i()-.5)*5,m=(i()-.3)*4,h=2.5,d+=(i()-.5)*4);const g={x:n.vx*_,y:h,z:n.vz*_},p={x:o.x*f+c.x*m,y:d,z:o.z*f+c.z*m},y=this.cisim("govde",t.i,n.x,na+(n.hop||0)+.05,n.z,l,g,p,{r:.95,buyuk:!0,ccd:!0,donSonum:.35});u.govde=y,this.w.createCollider(e.ColliderDesc.cuboid(Ro[0],Ro[1],Ro[2]).setDensity(70).setFriction(.75).setRestitution(.12),y.body),this.w.createCollider(e.ColliderDesc.cuboid(.05,.05,1.15).setTranslation(0,-.12,1.55).setDensity(60).setFriction(.7),y.body),this.w.createCollider(e.ColliderDesc.cuboid(.42,.05,.05).setTranslation(0,-.1,2.66).setDensity(1100).setFriction(.8),y.body);const x=[n.kopuk===0||n.parcala,n.kopuk===1||n.parcala],v={x:0,y:0,z:Math.SQRT1_2,w:Math.SQRT1_2},R={};for(let S=0;S<2;S++){const b=S===0?ut.IZ:-.8;if(!x[S]){this.w.createCollider(e.ColliderDesc.cylinder(.04,.5).setTranslation(b,.5-na,0).setRotation(v).setDensity(180).setFriction(.8).setRestitution(.15),y.body);continue}const D=kx(l,{x:b*1.05,y:.5-na,z:0},R),L=S===0?1:-1,B=Math.hypot(n.vx,n.vz),H=.85+i()*.3,O=this.cisim("teker",t.i,n.x+D.x,Math.max(.52,na+D.y),n.z+D.z,l,{x:n.vx*H+c.x*L*(1.5+i()*2.5),y:1.5+i()*2.5,z:n.vz*H+c.z*L*(1.5+i()*2.5)},{x:c.x*B/.5,y:(i()-.5)*2,z:c.z*B/.5},{yan:S,r:.52,ccd:!0,sonum:.28,donSonum:.3});this.w.createCollider(e.ColliderDesc.cylinder(.045,.5).setRotation(v).setDensity(260).setFriction(.85).setRestitution(.25),O.body),u.teker[S]=O}const C=n.parcala?6:n.tur==="teker"?2:3;for(let S=0;S<C;S++){const b=[.28+i()*.3,.02,.05+i()*.05],D=i()*6.28,L=this.cisim("tahta",t.i,n.x+(i()-.5)*.8,.6+i()*.5,n.z+(i()-.5)*.8,Co(D,{}),{x:n.vx*(.5+i()*.5)+(i()-.5)*6,y:2+i()*4,z:n.vz*(.5+i()*.5)+(i()-.5)*6},{x:(i()-.5)*20,y:(i()-.5)*20,z:(i()-.5)*20},{r:.3,olcu:b,donSonum:.6});this.w.createCollider(e.ColliderDesc.cuboid(b[0],b[1],b[2]).setDensity(500).setFriction(.8).setRestitution(.2),L.body),u.tahta.push(L)}const P=n.tur==="devrildi"||n.tur==="teker"?-n.yon*2.4:(i()-.5)*2,I=m>0?2.5:0,T=this.cisim("surucu",t.i,n.x+o.x*.05,1.5+(n.hop||0),n.z+o.z*.05,l,{x:n.vx*.92+c.x*P+o.x*I,y:3+(m>0?1.5:0),z:n.vz*.92+c.z*P+o.z*I},{x:c.x*(2+i()*3)+o.x*f*.5,y:(i()-.5)*3,z:c.z*(2+i()*3)+o.z*f*.5},{r:.45,sonum:.15,donSonum:.9,ccd:!0});this.w.createCollider(e.ColliderDesc.capsule(.52,.21).setDensity(140).setFriction(.95).setRestitution(.05),T.body),u.surucu=T,t.at==="bosta"&&n.hiz0>6&&i()<.6&&(u.capa=this.w.createRigidBody(e.RigidBodyDesc.kinematicPositionBased().setTranslation(t.x-Math.sin(t.th)*1.3,1,t.z-Math.cos(t.th)*1.3)),u.ip=this.w.createImpulseJoint(e.JointData.rope(3.4,{x:0,y:0,z:0},{x:0,y:.1,z:0}),u.capa,T.body,!0),u.ipT=2.2+i()*2.6),n.yeni=!1}adim(t,e){if(!this.parca.length){this.engel.length=0;return}for(const i of t){const r=this.birim[i.i];r&&r.ip&&(r.ipT-=e,r.capa.setNextKinematicTranslation({x:i.x-Math.sin(i.th)*1.3,y:1,z:i.z-Math.cos(i.th)*1.3}),(r.ipT<=0||i.v<2.5)&&(this.w.removeImpulseJoint(r.ip,!0),this.w.removeRigidBody(r.capa),r.ip=null,r.capa=null))}this.w.timestep=e,this.w.step();const n=this.engel;n.length=0;for(const i of this.parca){i.t+=e;const r=i.body.translation(),a=i.body.linvel();if(!(r.y>-5&&r.y<60)||Math.abs(r.x)>80||r.z<E.ZK-30||r.z>E.ZC+80){i.body.setTranslation({x:Math.max(-38,Math.min(38,r.x||0)),y:.5,z:Math.max(E.ZK+3,Math.min(E.ZC+30,r.z||0))},!0),i.body.setLinvel({x:0,y:0,z:0},!0);continue}i.vy<-2.2&&a.y>i.vy+2&&(i.vur=-i.vy),i.vy=a.y,!(i.tip==="tahta"&&i.t>2.5)&&(r.y>1.9||n.push({i:i.i,t:i.t,tip:i.tip,x:r.x,z:r.z,r:i.r,m:i.body.mass(),vx:a.x,vz:a.z,buyuk:i.buyuk,body:i.body,itki:(o,c,l)=>i.body.applyImpulse({x:o,y:c,z:l},!0)}))}for(const i of t){const r=this.birim[i.i];if(r&&r.govde&&i.kaza){const a=r.govde.body.translation();i.kaza.x=a.x,i.kaza.z=a.z}}}temizle(){for(const t of this.parca)this.w.removeRigidBody(t.body);for(const t in this.birim){const e=this.birim[t];e.capa&&this.w.removeRigidBody(e.capa)}this.parca.length=0,this.engel.length=0,this.birim={}}}const oi=(s=0,t=0,e=0)=>new k(s,t,e),Dx=oi(1,0,0),Ux=oi(0,0,1),Nx=new Pe,Fi=oi(),Li=oi(),en=oi(),Ec=oi(),Nu=new Pe,vs=(s,t,e)=>{const n=Math.min(Math.max((e-s)/(t-s),0),1);return n*n*(3-2*n)},zx=[{ad:"kirmizi",renk:[.5,.075,.06],at:[[.6,.6,.62],[.15,.145,.15],1],yele:[3,3,3.2]},{ad:"mavi",renk:[.1,.2,.44],at:[[.4,.21,.11],[.06,.045,.04],0],yele:[1,.85,.8]},{ad:"yesil",renk:[.13,.33,.16],at:[[.25,.155,.1],[.055,.045,.04],0],yele:[.9,.8,.8]},{ad:"beyaz",renk:[.84,.8,.7],at:[[.8,.78,.73],[.4,.38,.36],.3],yele:[11,10.5,10]}],Fx=[1.35,.45,-.45,-1.35],Po=[-.14,0,0,-.14],zu=[0,.33,.61,.17];function Ox(){return{kosum:ge({ad:"kosum",tur:["DURUS"],olcek:2.4,firca:.3,leke:.3,tarama:.3,parlak:[.26,.19,.08,16]}),kasa:ge({ad:"kasa",tur:["DURUS"],olcek:1.8,firca:.4,leke:.36,tarama:.4,parlak:[.2,.15,.06,14]}),deri:ge({ad:"deri",tur:["DURUS"],olcek:2.6,firca:.3,leke:.3,tarama:.4}),kayis:ge({ad:"kayis",cift:!0,renk:[.15,.09,.055],olcek:3,firca:.2,leke:.2,tarama:0})}}function Bx(s){const[t,e,n]=s.at;return{govde:ge({ad:"at_"+s.ad,tur:["AT","DURUS"],renk:t,renk2:e,benek:n,olcek:1.3,firca:.34,leke:.3,tarama:.4}),sac:ge({ad:"yele_"+s.ad,tur:["RUZGAR","DURUS"],cift:!0,renk:s.yele,olcek:2,firca:.4,leke:.3,tarama:.3,esnek:.45}),takim:ge({ad:"kasa_"+s.ad,tur:["DURUS"],renk:s.renk,olcek:1.6,firca:.36,leke:.36,tarama:.35}),tunik:ge({ad:"tunik_"+s.ad,tur:["RUZGAR","DURUS"],renk:s.renk,olcek:2.2,firca:.36,leke:.3,tarama:.35,esnek:.6})}}function Gx(s,t,e,n){const i=Hh(s.at.scene);let r=null;i.traverse(f=>{f.isSkinnedMesh&&(f.frustumCulled=!1,r=f.skeleton,f.name==="AtGovde"?(f.material=t.govde,f.visible=n,f.castShadow=n):f.name==="AtGovde_1"?(f.material=t.govde,f.visible=!n,f.castShadow=!n):f.name==="AtKosum"?f.material=e.kosum:f.name==="AtSac"&&(f.material=t.sac))});const a=new nv(i),o={};for(const f of s.at.animations)o[f.name]=a.clipAction(f),f.name==="Dusme"||f.name==="Sicra"?(o[f.name].setLoop(nh,1),o[f.name].clampWhenFinished=f.name==="Dusme"):o[f.name].play(),o[f.name].setEffectiveWeight(0);const c=f=>r.bones.find(d=>d.name===f),l=(f,d,m,_)=>oi(d,m,_).applyMatrix4(r.boneInverses[r.bones.indexOf(f)]),u=c("Head"),h=c("Torso2");return{kok:i,mikser:a,h:o,bas:u,govde:h,gemL:l(u,.075,1.6,1.47),gemR:l(u,-.075,1.6,1.47),kolanL:l(h,.33,1.05,.3),kolanR:l(h,-.33,1.05,.3),ayak:["FFL","FFR","FFBL","FFBR"].map(c),havada:[!0,!0,!0,!0],sure:s.at.animations.find(f=>f.name==="Dortnala").duration}}function Vx(s,t,e){const n=Hh(s.surucu.scene),i={},r=[];n.traverse(o=>{o.isSkinnedMesh&&(o.frustumCulled=!1,o.castShadow=!0,o.material=o.name==="SurucuTunik"?t.tunik:e.deri)}),n.updateMatrixWorld(!0),n.traverse(o=>{if(!o.isBone)return;const c=o.parent.isBone?i[o.parent.name]:null,l=new Pe;o.parent.getWorldQuaternion(l),i[o.name]={b:o,e:c,ust:l,rest:o.getWorldQuaternion(new Pe),p:o.getWorldPosition(oi()),D:new Pe,W:new Pe,y0:o.position.clone(),ayar:!1,yon:null},r.push(i[o.name])});const a=(o,c)=>i[c].p.clone().sub(i[o].p).normalize();for(const o of["L","R"])i["UstKol"+o].yon=a("UstKol"+o,"OnKol"+o),i["OnKol"+o].yon=a("OnKol"+o,"El"+o),i["El"+o].yon=a("El"+o,"Parmak"+o),i["Uyluk"+o].yon=a("Uyluk"+o,"Baldir"+o),i["Baldir"+o].yon=a("Baldir"+o,"Ayak"+o);return{kok:n,k:i,sira:r}}function Yh(s){for(const t of s.sira)t.ayar||t.D.copy(t.e?t.e.D:Nx),t.W.copy(t.D).multiply(t.rest),t.b.quaternion.copy(t.e?t.e.W:t.ust).invert().multiply(t.W),t.ayar=!1}const ei=(s,t,e,n)=>{s.D.setFromUnitVectors(s.yon,Fi.set(t,e,n).normalize()),s.ayar=!0},Bi=(s,t,e)=>{Nu.setFromAxisAngle(Ux,e),s.D.setFromAxisAngle(Dx,t).premultiply(Nu),s.ayar=!0};function Hx(s,t){const e=s.k,n=t.egil,i=t.on;Bi(e.Kalca,.06+.05*i,-n*.22),e.Kalca.b.position.copy(e.Kalca.y0),e.Kalca.b.position.y-=.07+.02*i-t.zip,Bi(e.Bel,.14+.1*i,-n*.34),Bi(e.Gogus,.24+.14*i,-n*.42),Bi(e.Boyun,.14+.08*i,-n*.3),Bi(e.Kafa,-.02,-n*.15);for(const[r,a]of[["L",1],["R",-1]]){ei(e["Uyluk"+r],a*.1+n*.05,-.9,.42),ei(e["Baldir"+r],a*.02,-.93,-.36),e["Ayak"+r].D.identity(),e["Ayak"+r].ayar=!0;const o=a*n*.5;let c=a*.2,l=-.66-o*.1,u=.72-o*.5,h=-a*.1,f=.06,d=.99-Math.max(0,o)*.3;if(r==="R"&&t.kamci>=0){const m=t.kamci,_=vs(0,.26,m)*(1-vs(.3,.48,m)),g=vs(.3,.48,m)*(1-vs(.55,1,m)),p=1-_-g;c=c*p-.3*_-.28*g,l=l*p+.35*_-.2*g,u=u*p-.35*_+.9*g,h=h*p-.15*_-.12*g,f=f*p+.9*_-.35*g,d=d*p-.3*_+.93*g}ei(e["UstKol"+r],c,l,u),ei(e["OnKol"+r],h,f,d),ei(e["El"+r],h,f-.08,d)}Yh(s)}const Di=10,Kh=new Us(1,1,1);Kh.setAttribute("aRenk",new _e(new Float32Array(96).map((s,t)=>[.4,.26,.15,1][t%4]),4));class Wx{constructor(t,e){const n=t*(Di+1)*2,i=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*4).fill(1),o=[];for(let u=0;u<n;u++)r[u*3+1]=1;for(let u=0;u<t;u++)for(let h=0;h<Di;h++){const f=(u*(Di+1)+h)*2;o.push(f,f+1,f+2,f+1,f+3,f+2)}const c=new Be,l=new _e(i,3);l.setUsage(dr),c.setAttribute("position",l),c.setAttribute("normal",new _e(r,3)),c.setAttribute("aRenk",new _e(a,4)),c.setAttribute("uv",new _e(new Float32Array(n*2),2)),c.setIndex(o),this.P=i,this.g=c,this.ag=new fe(c,e),this.ag.frustumCulled=!1,this.k=0}koy(t,e,n,i,r){const a=this.P;let o=this.k++*(Di+1)*6;for(let c=0;c<=Di;c++){const l=c/Di,u=t.x+(e.x-t.x)*l,h=t.y+(e.y-t.y)*l-n*4*l*(1-l),f=t.z+(e.z-t.z)*l;en.set(e.x-t.x,e.y-t.y-n*4*(1-2*l),e.z-t.z),Ec.set(r.x-u,r.y-h,r.z-f),en.cross(Ec).normalize().multiplyScalar(i/2),a[o++]=u+en.x,a[o++]=h+en.y,a[o++]=f+en.z,a[o++]=u-en.x,a[o++]=h-en.y,a[o++]=f-en.z}}bitir(){this.P.fill(0,this.k*(Di+1)*6),this.k=0,this.g.attributes.position.needsUpdate=!0}}class Xx{constructor(t,e,n,i){const r=zx[e%4],a=e>=4?.8:1,o={...r,at:[r.at[0].map(l=>l*a),r.at[1].map(l=>l*a),r.at[2]]};this.t=o,this.i=e,this.mal=Bx(o),this.kok=new me,this.atlar=new me,this.araba=new me,this.yalpa=new me,this.ic=new me,this.kok.add(this.atlar,this.araba),this.araba.add(this.yalpa),this.yalpa.add(this.ic),this.at=Fx.map((l,u)=>{const h=Gx(t,this.mal,n,i);return h.kok.position.set(l,0,-.446+Po[u]),h.h.Dortnala.time=zu[u]*h.sure,h.h.Yuru.time=zu[u]*1.2,h.h.Dur.time=u*.8,this.atlar.add(h.kok),h});const c=t.araba.scene.clone(!0);c.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.material=l.name==="KasaTakim"?this.mal.takim:n.kasa)}),this.tekerL=c.getObjectByName("TekerL"),this.tekerR=c.getObjectByName("TekerR"),this.ic.add(c),this.model=c,this.ev={model:[c.position.clone(),c.quaternion.clone()],teker:[this.tekerL,this.tekerR].map(l=>[l.position.clone(),l.quaternion.clone(),l.parent])},this.gG=new me,this.sG=new me,this.tG=[new me,new me],this.kok.add(this.gG,this.sG,this.tG[0],this.tG[1]),this.tahta=[0,1,2,3,4,5].map(()=>{const l=new fe(Kh,n.kasa);return l.visible=!1,l.castShadow=!0,this.kok.add(l),l}),this.surucu=Vx(t,this.mal,n),this.surucu.kok.position.set(0,.575,.03),this.ic.add(this.surucu.kok),this.kayis=new Wx(14,n.kayis),this.kok.add(this.kayis.ag),this.nal=[],this.psi0=0,this.kamciT=-1,this.uc=oi(),this.kz=null,this.zip=0,this.egil=0,this.dusW=0,this.dusBas=!1,this.sicW=0}guncelle(t,e,n,i,r){const a=Math.min(1,t.v/ut.VMAX),o=t.durum==="kaza",c=t.at==="dustu";this.atlar.position.set(t.x,0,t.z),this.atlar.rotation.y=t.th;const l=vs(2.2,5.5,t.v),u=vs(.15,1.2,t.v)*(1-l),h=1-l-u,f=1.55+.95*a,d=ya.clamp(-t.donus*t.v*.012,-.14,.14);if(c&&!this.dusBas&&(this.dusBas=!0,this.at.forEach((p,y)=>{p.h.Dusme.reset().play(),p.h.Dusme.time=0,p.h.Dusme.setEffectiveTimeScale(.75+.6*((y*7+this.i*3)%4)/4),p.kok.rotation.y=((y*5+this.i)%5-2)*.3,p.kok.scale.x=(y+this.i)%2?-1:1,p.dz=((y*3+this.i*2)%4-1.5)*.42})),this.dusW+=((c?1:0)-this.dusW)*(1-Math.exp(-e*(c?14:1.1))),!c&&this.dusBas&&this.dusW<.02){this.dusBas=!1;for(const p of this.at)p.h.Dusme.stop(),p.kok.rotation.y=0,p.kok.scale.x=1,p.dz=0}this.dusBas&&this.at.forEach((p,y)=>{p.kok.position.z=-.446+Po[y]+(p.dz||0)*this.dusW});const m=t.sicra>.02&&!o;if(m&&this.sicW===0)for(const p of this.at)p.h.Sicra.reset().play();this.sicW=m?Math.min(1,this.sicW+e*8):Math.max(0,this.sicW-e*6);const _=(1-this.dusW)*(1-this.sicW*.85);for(const p of this.at)p.h.Dortnala.setEffectiveWeight(l*_),p.h.Yuru.setEffectiveWeight(u*_),p.h.Dur.setEffectiveWeight(h*_),p.h.Dusme.setEffectiveWeight(this.dusW),p.h.Sicra.setEffectiveWeight(this.sicW*.85*(1-this.dusW)),p.h.Dortnala.setEffectiveTimeScale(f*p.sure),p.h.Yuru.setEffectiveTimeScale(.7+t.v*.4),p.mikser.update(e),p.kok.rotation.z=d;if(this.atlar.rotation.x=t.tokez>0?Math.sin(Math.min(1,t.tokez/.75)*Math.PI)*.09:0,t.olay.includes("kamci")&&(this.kamciT=0),this.kamciT>=0&&(this.kamciT+=e/.55,this.kamciT>=1&&(this.kamciT=-1)),o)this.kazaGuncelle(t,e,r,n);else{this.araba.position.set(t.ax,0,t.az),this.araba.rotation.y=t.psi;const p=t.fi>=0?-1:1;this.yalpa.position.set(p*ut.IZ,0,0),this.yalpa.rotation.z=t.fi,this.ic.position.set(-p*ut.IZ,0,0);const y=a*(.012+.03*Math.min(1,Math.abs(t.u)/3));this.zip=Math.sin(i*23+this.i)*y+Math.sin(i*37.1+this.i*2)*y*.6,this.ic.position.y=Math.abs(this.zip)*.8+t.hop,this.ic.rotation.x=this.zip*.6-t.hopV*.03,this.tekerL.rotation.z=t.teker[0]<.55?Math.sin(this.tekerL.rotation.x)*(.55-t.teker[0])*.32:0,this.tekerR.rotation.z=t.teker[1]<.55?Math.sin(this.tekerR.rotation.x)*(.55-t.teker[1])*.32:0;const x=e>0?Fn(t.psi-this.psi0)/e:0,v=t.v*Math.cos(Fn(t.th-t.psi));this.psi0=t.psi,this.tekerL.rotation.x+=(v-x*ut.IZ)*e/.5,this.tekerR.rotation.x+=(v+x*ut.IZ)*e/.5,this.egil+=(ya.clamp(t.dir*.6+t.yan*.06,-1,1)-this.egil)*(1-Math.exp(-e*6)),Hx(this.surucu,{egil:this.egil,on:.3+.7*a,kamci:this.kamciT,zip:this.zip*.5})}if(this.kok.updateMatrixWorld(!0),this.nal.length=0,t.v>1.5)for(const p of this.at)for(let y=0;y<4;y++){const x=p.ayak[y].matrixWorld.elements,v=x[13],R=v>.17;!R&&p.havada[y]&&this.nal.push(x[12],x[14]),p.havada[y]=R}const g=this.kayis;if(o||(g.ag.visible=!0),!o){const p=this.surucu.k,y=p.ElL.b.getWorldPosition(Fi).clone(),x=p.ElR.b.getWorldPosition(Fi).clone();this.at.forEach((C,P)=>{const I=P<2?y:x,T=.1+.1*(1-a);if(g.koy(Fi.copy(C.gemL).applyMatrix4(C.bas.matrixWorld),I,T,.03,n),g.koy(Li.copy(C.gemR).applyMatrix4(C.bas.matrixWorld),I,T,.03,n),P===0||P===3)for(const[S,b]of[[C.kolanL,P===0?.62:-.4],[C.kolanR,P===0?.4:-.62]])g.koy(Fi.copy(S).applyMatrix4(C.govde.matrixWorld),Li.set(b,.66,.5).applyMatrix4(this.ic.matrixWorld),.05,.04,n)}),p.ParmakR.b.getWorldPosition(Li),en.copy(Li).sub(x).normalize();const v=Ec.copy(Li).addScaledVector(en,.55).clone(),R=Fi.copy(v).addScaledVector(en,.5);R.y-=.35,en.set(-Math.sin(t.psi),0,-Math.cos(t.psi)),R.addScaledVector(en,.5*a),this.uc.lengthSq()===0&&this.uc.copy(R),this.uc.lerp(R,1-Math.exp(-e*14)),g.koy(Li,v,0,.022,n),g.koy(v,this.uc,.06,.012,n),g.bitir()}}sifirla(){const t=this.surucu;this.kz&&(this.ic.add(this.model),this.model.position.copy(this.ev.model[0]),this.model.quaternion.copy(this.ev.model[1]),this.model.scale.set(1,1,1),[this.tekerL,this.tekerR].forEach((e,n)=>{this.ev.teker[n][2].add(e),e.position.copy(this.ev.teker[n][0]),e.quaternion.copy(this.ev.teker[n][1]),e.scale.set(1,1,1)}),this.ic.add(t.kok),t.kok.position.set(0,.575,.03),t.kok.quaternion.identity(),t.kok.scale.set(1,1,1),this.tahta.forEach(e=>{e.visible=!1}),this.kz=null),this.uc.set(0,0,0),this.kamciT=-1,this.psi0=0,this.egil=0,this.ic.rotation.set(0,0,0),this.dusW=0,this.dusBas=!1,this.atlar.rotation.x=0,this.at.forEach((e,n)=>{e.h.Dusme.stop(),e.h.Dusme.setEffectiveWeight(0),e.kok.rotation.y=0,e.kok.scale.x=1,e.dz=0,e.kok.position.z=-.446+Po[n]})}tekerYer(t,e){const n=Math.cos(t.psi)*ut.IZ,i=Math.sin(t.psi)*ut.IZ;return e[0]=t.ax+n,e[1]=t.az-i,e[2]=t.ax-n,e[3]=t.az+i,e}kazaGuncelle(t,e,n,i){const r=this.surucu,a=n&&n.birim[t.i];if(!a||!a.govde)return;const o=(m,_)=>{const g=_.translation(),p=_.rotation();m.position.set(g.x,g.y,g.z),m.quaternion.set(p.x,p.y,p.z,p.w)};this.kz||(this.kok.updateMatrixWorld(!0),this.kz={t:0},o(this.gG,a.govde.body),this.gG.updateMatrixWorld(!0),this.gG.attach(this.model),[this.tekerL,this.tekerR].forEach((m,_)=>{a.teker[_]&&(o(this.tG[_],a.teker[_].body),this.tG[_].updateMatrixWorld(!0),this.tG[_].attach(m))}),o(this.sG,a.surucu.body),this.sG.updateMatrixWorld(!0),this.sG.attach(r.kok),r.kok.position.set(0,-.92,0),r.kok.quaternion.identity(),a.tahta.forEach((m,_)=>{const g=this.tahta[_];g&&(g.visible=!0,g.scale.set(m.olcu[0]*2,m.olcu[1]*2,m.olcu[2]*2))})),this.kz.t+=e,o(this.gG,a.govde.body);for(let m=0;m<2;m++)a.teker[m]&&o(this.tG[m],a.teker[m].body);a.tahta.forEach((m,_)=>{this.tahta[_]&&o(this.tahta[_],m.body)}),o(this.sG,a.surucu.body);const c=a.surucu.body.linvel(),l=Math.hypot(c.x,c.y,c.z),u=r.k,h=Math.min(1,l/5),f=this.kz.t*9+this.i;Bi(u.Kalca,-.15*h,0),Bi(u.Gogus,-.3*h+.1,.1*Math.sin(f));for(const[m,_]of[["L",1],["R",-1]])ei(u["UstKol"+m],_*(.9-.3*h),.25+.5*h*Math.sin(f+_),.2*h),ei(u["OnKol"+m],_*.6,.5+.4*h*Math.sin(f*1.3+_*2),.3),ei(u["Uyluk"+m],_*.22,-.95,.25*h*Math.sin(f*.8+_)),ei(u["Baldir"+m],_*.1,-.85,-.45*h-.1);Yh(r);const d=this.kayis;if(d.ag.visible=!!a.ip,a.ip){const m=a.surucu.body.translation();d.koy(Fi.set(t.x-Math.sin(t.th)*1.3,1.05,t.z-Math.cos(t.th)*1.3),Li.set(m.x,m.y+.1,m.z),.05,.035,i),d.bitir()}}}const wn=(s,t,e)=>Math.min(Math.max(s,t),e),Fu=(s,t,e)=>s+(t-s)*e,ia=(s,t,e)=>{const n=wn((e-s)/(t-s),0,1);return n*n*(3-2*n)},za=()=>({x:0,z:0,set(s,t,e){return this.x=s,this.z=e,this}}),$s=za(),Js=za(),Qs=za(),tr=za(),Yx={gaz:0,fren:0,don:0,kamci:!1},Le=Math.PI*E.RY/2,Io=E.SN+Le,sa=E.SS+Le;class Kx{constructor(t={},e=1){this.o={duz:10,giris:14,apeks:4.5,cikis:12,cesaret:1,seyir:13.8,hata:.4,tepki:.2,bas:12,sald:.3,...t},this.saldT=0,this.saldKim=-1,this.yanSt=0,this.gx=null,this.saldBekle=6+e*.37%1*10,this.kay=0,this.bas0=0,this.girdi=!1,this.ar=[],this.yon=0,this.kacis=!1,this.vo={...this.o},this.ces=this.o.cesaret,this.virajNo=-1,this.th=e*16807%2147483647,this.faz=e*2.39,this.kamciT=1.5+e*.618%1*2.5,this.g={gaz:0,fren:0,don:0,kamci:!1}}vir(t){const e=this.vo;return t<-(Le+85)||t>Le+95?0:t<-(Le+10)?(e.giris-e.duz)*ia(-(Le+85),-(Le+10),t):t<0?Fu(e.giris,e.apeks,ia(-(Le+10),0,t))-e.duz:t<Le+22?Fu(e.apeks,e.cikis,ia(0,Le+22,t))-e.duz:(e.cikis-e.duz)*(1-ia(Le+22,Le+95,t))}serit(t){return this.o.duz+this.vir(gn(t,Io))+this.vir(gn(t,sa))}u(t){const e=Math.abs(gn(t,sa))<Le+6;return wn(this.serit(t)+this.kay+this.bas0,2.1,e?30:34)}ileri(t,e){const n=(t%E.TUR+E.TUR)%E.TUR;return n>E.SN&&n<E.SW||n>E.SS&&n<E.SE?t+e*E.RY/(E.SP+this.u(t)):t+e}yol(t,e){return kh(t,this.u(t),e)}egrilik(t){const e=this.ileri(t,2.5),n=this.ileri(e,2.5);this.yol(t,$s),this.yol(e,Js),this.yol(n,Qs);const i=Js.x-$s.x,r=Js.z-$s.z,a=Qs.x-Js.x,o=Qs.z-Js.z,c=Qs.x-$s.x,l=Qs.z-$s.z;return 2*Math.abs(i*o-r*a)/Math.max(1e-6,Math.hypot(i,r)*Math.hypot(a,o)*Math.hypot(c,l))}karar(t,e,n,i,r){const a=this.o,o=this.g,c=Math.sin(t.th),l=Math.cos(t.th),u=i.t;if(t.durum==="kaza"||t.durum==="bekle")return Yx;const h=!this.girdi,f=Math.floor((t.P+E.TUR-(Io-Le-90))/(E.TUR/2));if(f!==this.virajNo){this.virajNo=f;const Q=()=>(this.th=this.th*16807%2147483647,this.th/2147483647),et=t.tur>=i.turlar-1,ct=Q()<a.hata*.11*(1+.3*t.tur)*(et?1.6:1);this.ces=a.cesaret*(1+(Q()-.5)*.1+(ct?.13+.04*t.tur:0)),this.vo.apeks=Math.max(2.3,a.apeks+(Q()-.5)*.8-(ct?1:0))}h&&t.z>E.SPK-6&&t.x<0&&(this.girdi=!0,this.kay=0,this.bas0=-t.x-E.SP-this.serit(t.s)),this.bas0-=wn(this.bas0,-1.7*r,1.7*r);let d=99;const m=this.ar;m.length=0;const _=h?-t.x-E.SP:kn(t.x,t.z),g=Math.abs(gn(t.s,sa))<Le+6?30:34,p=h?a.bas:this.serit(t.s)+this.bas0,y=(t.s%E.TUR+E.TUR)%E.TUR,x=y>E.SN&&y<E.SW||y>E.SS&&y<E.SE?(E.SP+_)/E.RY:1,v=(Q,et,ct,St,Et,Wt)=>{let Tt,zt;const U=Et?0:ct*Math.cos(St-t.th);if(h){const Ee=Q-t.x,Nt=et-t.z;Tt=Ee*c+Nt*l,zt=Ee*l-Nt*c}else Tt=gn(mr(Q,et),t.s)*x,zt=_-kn(Q,et);Tt<-7.5||Tt>(Et?46:9+Math.max(0,t.v-U)*2)||!Et&&Tt>1&&t.v<U-.3||(m.push(zt-Wt,zt+Wt,Tt<11+Math.max(0,t.v-U)*1.2?zt:1e9),Tt>0&&Tt<7+(Et?t.v*.6:0)&&Math.abs(zt)<Wt-.9&&(d=Math.min(d,Math.max(Et?4.5:0,U-.4))))};this.saldBekle-=r;let R=null;if(this.saldT>0){this.saldT-=r;const Q=e[this.saldKim],et=gn(Q.s,t.s)*x,ct=_-kn(Q.x,Q.z);Q.durum!=="yaris"||et<-4||et>4.5||Math.abs(ct)>7||Math.abs(t.u)>.8||Math.abs(t.fi)>.03?this.saldT=0:R=ct-Math.sign(ct)*2.95,this.saldT<=0&&(this.saldBekle=9+this.faz%7,this.saldKim=-1)}else if(!h&&this.saldBekle<=0&&t.durum==="yaris"&&t.v>9&&Math.abs(gn(t.s,Io))>Le+25&&Math.abs(gn(t.s,sa))>Le+25)for(const Q of e){if(Q===t||Q.durum!=="yaris"||Q.i%4===t.i%4)continue;const et=gn(Q.s,t.s)*x,ct=_-kn(Q.x,Q.z);if(et>-2.5&&et<3.5&&Math.abs(ct)>3.2&&Math.abs(ct)<6&&Math.sin(u*1.7+this.faz+Q.i)<a.sald*2-1){this.saldT=1.4+this.faz%1,this.saldKim=Q.i;break}}for(const Q of e){if(Q===t||Q.durum==="bekle"||Q.i===this.saldKim&&this.saldT>0)continue;const et=Q.durum==="kaza";v(Q.x,Q.z,Q.v,Q.th,et&&Q.v<1.5,3.9)}if(n)for(const Q of n)Q.tip!=="tahta"&&v(Q.x,Q.z,0,0,!0,Q.buyuk?3.4:2.5);let C=R!==null?_-R-p:Math.sin(u*.6+this.faz)*a.hata;if(m.length){const Q=h?0:wn(_-(p+C),-6,6),et=h?-37.5-t.x:_-(g-.3),ct=h?37.5-t.x:_-2.4,St=Tt=>{if(Tt<et||Tt>ct)return!1;for(let zt=0;zt<m.length;zt+=3){if(Tt>m[zt]+.01&&Tt<m[zt+1]-.01)return!1;const U=m[zt+2];if(U!==1e9&&(U>0?Tt>U:Tt<U))return!1}return!0};let Et=null,Wt=1e9;if(this.kacis=!St(Q),!this.kacis)Et=Q;else for(let Tt=0;Tt<m.length;Tt++){if(Tt%3===2)continue;const zt=m[Tt];if(!St(zt))continue;const U=Math.abs(zt-Q)+(this.yon&&Math.sign(zt)!==this.yon?1.5:0);U<Wt&&(Wt=U,Et=zt)}Et===null&&(Et=0,d=Math.min(d,3.5)),this.yon=Math.abs(Et)<.2?0:Math.sign(Et),h?this.yanSt+=wn(Et-this.yanSt,-6*r,6*r):C=_-Et-p}else this.yon=0,this.kacis=!1,h&&(this.yanSt-=wn(this.yanSt,-3*r,3*r));h&&(C=0);const P=d<90||this.kacis?6:2.4,I=(wn(C,-24,24)-this.kay)*(1-Math.exp(-r*2.6));this.kay+=wn(I,-P*r,P*r);const T=Math.min(11,4.5+.42*t.v);if(h){const Q=-(E.SP+a.bas),et=E.SPK-24;this.gx===null&&(this.gx=t.x);let ct=Q-this.gx,St=et-E.ZK;const Et=Math.hypot(ct,St);ct/=Et,St/=Et;const Wt=(t.x-this.gx)*ct+(t.z-E.ZK)*St+T;Wt<Et?tr.set(this.gx+ct*Wt+St*this.yanSt,0,E.ZK+St*Wt-ct*this.yanSt):tr.set(Q+this.yanSt,0,Math.max(et,t.z)+T)}else this.yol(this.ileri(t.s,T),tr);const S=tr.x-t.x,b=tr.z-t.z,D=S*c+b*l,L=S*l-b*c,B=2*L/Math.max(1,D*D+L*L);if(o.don=wn(t.v*B/Math.max(Xh(t.v),.05),-1,1),t.durum==="bitti")return o.gaz=t.v<5?.5:0,o.fren=t.v>7?.45:0,o.kamci=!1,o;let H=99;if(!h)for(const Q of[2,6,11,17,25,35,47]){const et=this.egrilik(this.ileri(t.s,Q));if(et>1e-4){const ct=Math.sqrt(this.ces*6.1/et);H=Math.min(H,Math.sqrt(ct*ct+2*5.2*Math.max(0,Q-3)))}}const O=i.turlar-t.tur,J=(O-1)*E.TUR+(E.TUR-t.s),K=O<=1,rt=e[0],ht=t.i===0||rt.durum!=="yaris"?0:rt.P-t.P,yt=ht<0?Math.max(-1.3,ht*.03):Math.min(.5,ht*.012),Lt=h&&t.z<E.SPK-30||J<40+t.nefes*640,Jt=K?.04:.22,j=Lt?ht<-10?15:99:(t.nefes>Jt+.3?a.seyir+.8:t.nefes>Jt?a.seyir:12.8)+yt,nt=Math.min(H,d,j);return o.gaz=0,o.fren=0,t.v>nt+.6?o.fren=wn((t.v-nt)/2.5,.15,1):t.v<nt-.2?o.gaz=1:o.gaz=.35,(Math.abs(t.u)>.9||Math.abs(t.fi)>.04)&&(o.gaz=0,o.fren=Math.max(o.fren,.35),o.don*=.55),this.kamciT-=r,o.kamci=!1,this.kamciT<=0&&Math.abs(o.don)<.3&&o.gaz===1&&t.v>8&&!t.yorgun&&t.nefes>(Lt?.1:.6)&&(o.kamci=!0,this.kamciT=Lt?1.4:4+this.faz%1*4),o}}const wa=[{duz:9,giris:15,apeks:3.8,cikis:11,cesaret:1,seyir:13.9,hata:.2,guc:1},{duz:5.5,giris:9,apeks:3,cikis:7.5,cesaret:.93,seyir:13.6,hata:.5,tepki:.2,guc:1,sald:.7},{duz:14,giris:21,apeks:5.2,cikis:18,cesaret:1,seyir:13.9,hata:.5,tepki:.3,guc:1.02,sald:.45},{duz:20,giris:26,apeks:16,cikis:24,cesaret:.98,seyir:14.1,hata:.6,tepki:.25,guc:1.06},{duz:11.5,giris:17,apeks:4.4,cikis:13,cesaret:.96,seyir:13.7,hata:.45,tepki:.35,guc:1},{duz:8,giris:13,apeks:3.4,cikis:10,cesaret:.97,seyir:13.8,hata:.55,tepki:.28,guc:1.01,sald:.55},{duz:17,giris:23,apeks:8,cikis:20,cesaret:.95,seyir:13.8,hata:.6,tepki:.4,guc:1.03},{duz:24,giris:28,apeks:21,cikis:27,cesaret:.94,seyir:14,hata:.7,tepki:.32,guc:1.05}],ni=wa.length,Ou={gaz:0,fren:1,don:0,kamci:!1},Bu=[2,3,4,5,6,7,8,9],qx=[33.6,29.4,25.2,21,16.8,12.6,8.4,4.4];class jx{constructor(t={}){this.oto=!!t.oto,this.t=0,this.geri=t.geri??5.6,this.durum="geri",this.t0=0,this.bitis=[],this.sonT=0,this.turlar=t.tur??E.TURLAR,this.E=t.enkaz||null,this.lider=0;let e=(t.tohum??1)*7919+13;const n=()=>(e=(e*1103515245+12345)%2147483648,e/2147483648),i=Bu.slice();for(let r=i.length-1;r>0;r--){const a=Math.floor(n()*(r+1));[i[r],i[a]]=[i[a],i[r]]}this.kapi=i,this.B=wa.map((r,a)=>Tx(a,E.KAPI[i[a]],E.ZK-2.2,{guc:r.guc})),this.S=this.B.map((r,a)=>new Kx({...wa[a],bas:qx[Bu.indexOf(i[a])]},(t.tohum??1)*7+a*3+1)),this.E&&this.E.temizle()}get sure(){return this.durum==="geri"?0:this.t-this.t0}adim(t,e){this.t+=t,this.durum==="geri"&&(this.geri-=t,this.geri<=0&&(this.durum="kos",this.t0=this.t,this.B.forEach(o=>{o.durum="yaris",o.olay.push("basla")})));const n=this.durum!=="geri",i=this.E,r=i?i.engel:null;for(const o of this.B){let c=Ou;n&&(c=o.i===0&&!this.oto&&o.durum==="yaris"?e:o.i!==0&&this.sure<this.S[o.i].o.tepki?Ou:this.S[o.i].karar(o,this.B,r,this,t));const l=o.s;Ax(o,c,t),n&&o.durum!=="kaza"&&(o.x>0&&l>E.TUR-30&&o.s<30?(o.tur++,o.olay.push("tur"),o.durum==="yaris"&&o.tur>=this.turlar&&(o.durum="bitti",o.yer=this.bitis.push(o.i),o.sure=this.sure,o.olay.push("bitis"))):o.x>0&&l<30&&o.s>E.TUR-30&&o.tur--,o.durum==="yaris"&&(o.sure=this.sure),o.P=o.tur*E.TUR+o.s)}if(Px(this.B,r,t),i){for(const o of this.B)o.kaza&&o.kaza.yeni&&i.kaza(o);i.adim(this.B,t)}let a=0;for(const o of this.B)o.tur>a&&(a=o.tur);this.lider=a,n&&this.B[0].durum!=="yaris"&&(this.sonT+=t,this.durum="son")}sira(){const t=e=>e.yer?1e7-e.yer:e.durum==="kaza"?-1e7+e.P:e.P;return this.B.slice().sort((e,n)=>t(n)-t(e)).map(e=>e.i)}}const ko=[{geri:3.7,yan:1.7,yuk:2.3,ileri:9.5,bakYan:-2.3,bakYuk:1.1},{geri:5.6,yan:1.3,yuk:2.9,ileri:11,bakYan:-1.4,bakYuk:1.15},{geri:13,yan:.5,yuk:8.5,ileri:13,bakYan:0,bakYuk:.4}],ps={x:0,z:0,set(s,t,e){this.x=s,this.z=e}},bn=new k,er=new k,xs=Math.PI*E.RY/2,Zx=E.SN+xs,$x=E.SS+xs;class Jx{constructor(t){this.kam=t,this.mod=0,this.p=new k,this.b=new k,this.t=0,this.sars=0,this.fov=58,this.M=ko,this.sifirla()}sifirla(){this.th=null,this.p.set(0,0,0),this.kazaA=0,this.viraj=0,this.kalk=0,this.icerde=!1}degis(){this.mod=(this.mod+1)%ko.length}guncelle(t,e,n,i=null){this.t+=e;const r=ko[this.mod],a=Math.min(1,t.v/ut.VMAX),o=this.kam,c=n.durum==="geri"?n.geri:0;if(c>2.1){const d=Math.min(1,Math.max(0,(5.6-c)/3.5)),m=t.x<0?1:-1;this.p.set(t.x+m*(11-4*d),1.9+.5*d,E.ZK+27-9*d),this.b.set(t.x,2.3,E.ZK-1),this.th=null,this.icerde=!1}else if(t.durum==="kaza"){this.kazaA+=e*.22;const d=(this.th??0)+2.6+this.kazaA,m=9.5;bn.set(t.ax+Math.sin(d)*m,3.4,t.az+Math.cos(d)*m),er.set(t.ax,.9,t.az),this.p.lerp(bn,1-Math.exp(-e*1.6)),this.b.lerp(er,1-Math.exp(-e*4))}else{const d=t.th+Fn(t.psi-t.th)*.5,m=this.th===null||!this.icerde;this.th===null&&(this.th=d),this.th+=Fn(d-this.th)*(1-Math.exp(-e*3.6));const _=t.tur===0&&t.z<E.SPK&&t.P<E.SW,g=gn(t.s,Zx),p=gn(t.s,$x),y=!_&&(g>-(xs+34)&&g<xs+8||p>-(xs+34)&&p<xs+8)?1:0;this.viraj+=(y-this.viraj)*(1-Math.exp(-e*1.5));const x=t.z<E.ZK+1.5,v=Math.sin(this.th),R=Math.cos(this.th),C=x?Math.min(r.geri,3.9):r.geri,P=(x?Math.min(r.yuk,2.5):r.yuk)+this.viraj*.35,I=r.yan*(1-2.1*this.viraj),T=r.bakYan*(1-2.4*this.viraj);bn.set(t.ax-v*C+R*I,P+t.hop*.5,t.az-R*C-v*I),er.set(t.ax+v*r.ileri+R*T,r.bakYuk,t.az+R*r.ileri-v*T);let S=0;if(i&&!x)for(const b of i)b!==t&&(S=Math.max(S,4.2-Math.hypot(b.x-bn.x,b.z-bn.z),b.durum==="kaza"?0:3.4-Math.hypot(b.ax-bn.x,b.az-bn.z)));this.kalk+=(Math.max(0,S)*.75-this.kalk)*(1-Math.exp(-e*5)),bn.y+=this.kalk,m?(this.p.copy(bn),this.b.copy(er),this.icerde=!0):(this.p.lerp(bn,1-Math.exp(-e*10)),this.b.lerp(er,1-Math.exp(-e*12)))}let l=kn(this.p.x,this.p.z,ps)-1.4;l<0&&(this.p.x-=ps.x*l,this.p.z-=ps.z*l),l=jc(this.p.x,this.p.z,ps)-1,l<0&&(this.p.x-=ps.x*l,this.p.z-=ps.z*l),this.sars=Math.max(0,this.sars-e*2.2);const u=.012*a+this.sars*.12,h=this.t;o.position.set(this.p.x+Math.sin(h*31)*u,this.p.y+Math.sin(h*27.3+1)*u,this.p.z+Math.sin(h*23.7+2)*u),o.lookAt(this.b);const f=56+9*a*a+(t.kamci>0?3:0);this.fov+=(f-this.fov)*(1-Math.exp(-e*3)),o.fov=this.fov,o.updateProjectionMatrix()}}const ra=1e3,Qx=`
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
}`,ty=`
uniform sampler2D tToz; uniform sampler2D tDerin; uniform vec2 uCoz; uniform vec2 uNF; uniform vec3 uRenk; uniform vec3 uGolge;
varying vec2 vUv; varying float vA; varying float vDerin; varying float vIsik; varying float vTon;
void main() {
  vec4 t = texture2D(tToz, vUv);
  float d = texture2D(tDerin, gl_FragCoord.xy / uCoz).r, zs = uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x));
  float a = t.a * min(vA, 1.0) * clamp((zs - vDerin) / 0.9, 0.0, 1.0) * clamp((vDerin - 2.2) / 5.5, 0.0, 1.0);
  gl_FragColor = vec4(mix(uGolge, uRenk, vIsik * 0.85 + 0.15) * (0.80 + 0.40 * t.r) * vTon * a, a);
}`;class ey{constructor(t,e){this.sahne=new Ua,this.n=0,this.p=[];for(let r=0;r<ra;r++)this.p.push({});const n=new Ih;n.setAttribute("position",new ke([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.aYer=new Ti(new Float32Array(ra*4),4),this.aEk=new Ti(new Float32Array(ra*4),4),this.aYer.setUsage(dr),this.aEk.setUsage(dr),n.setAttribute("iYer",this.aYer),n.setAttribute("iEk",this.aEk),n.instanceCount=0,this.g=n,this.mal=new qe({vertexShader:Qx,fragmentShader:ty,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ca,blendSrc:xi,blendDst:Ts,uniforms:{tToz:{value:t},tDerin:{value:e.rtA.depthTexture},uCoz:e.boyaM.uniforms.uCoz,uNF:e.boyaM.uniforms.uNF,uGU:Me.uGU,uGUM:Me.uGUM,uRenk:{value:new k(1.3,.97,.62)},uGolge:{value:new k(.44,.32,.21)}}});const i=new fe(n,this.mal);i.frustumCulled=!1,this.sahne.add(i)}ekle(t,e,n,i,r,a,o,c,l,u){if(this.n>=ra)return;const h=this.p[this.n++];h.x=t,h.y=e,h.z=n,h.vx=i,h.vy=r,h.vz=a,h.b0=o,h.b1=c,h.omur=l,h.alfa=u,h.t=0,h.rot=Math.random()*6.28,h.rv=(Math.random()-.5)*1.2,h.kare=Math.floor(Math.random()*4),h.ton=.85+Math.random()*.3}nal(t,e,n,i){const r=Math.random;this.ekle(t,.12,e,n*.18+(r()-.5)*.8,.5+r()*.7,i*.18+(r()-.5)*.8,.25,.9+r()*.6,.6+r()*.5,.8)}teker(t,e,n,i,r){const a=Math.random;this.ekle(t+(a()-.5)*.3,.18,e+(a()-.5)*.3,n*.22+(a()-.5),.5+a()*.8+r*.5,i*.22+(a()-.5),.4,1.6+r*1.5+a()*.8,1+a()*.7+r*.4,.85+r*.2)}bulut(t,e,n,i,r){const a=Math.random;this.ekle(t+(a()-.5)*1.6,.5+a()*.5,e+(a()-.5)*1.6,n*.12+(a()-.5)*.6,.35+a()*.5,i*.12+(a()-.5)*.6,1,3.4+a()*2.2,2.4+a()*1.6,1.1*r)}patla(t,e,n,i,r=1){const a=Math.random;for(let o=0;o<34*r;o++)this.ekle(t+(a()-.5)*2.5,.3+a()*1.2,e+(a()-.5)*2.5,n*.5*a()+(a()-.5)*5,1+a()*3,i*.5*a()+(a()-.5)*5,.7,2.5+a()*2.5,1.4+a()*1.6,.9)}guncelle(t){const e=this.aYer.array,n=this.aEk.array,i=Math.exp(-t*1.6);let r=0;for(let a=0;a<this.n;a++){const o=this.p[a];if(o.t+=t,o.t>=o.omur)continue;o.vx*=i,o.vz*=i,o.vy=o.vy*i+.1*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.rot+=o.rv*t;const c=o.t/o.omur,l=1-(1-c)*(1-c),u=r*4;e[u]=o.x,e[u+1]=o.y+(o.b0+(o.b1-o.b0)*l)*.35,e[u+2]=o.z,e[u+3]=o.b0+(o.b1-o.b0)*l,n[u]=o.rot,n[u+1]=o.alfa*Math.min(1,c*9)*(1-c)*(1-c*.4),n[u+2]=o.kare,n[u+3]=o.ton,a!==r&&(this.p[a]=this.p[r],this.p[r]=o),r++}this.n=r,this.g.instanceCount=r,this.aYer.needsUpdate=!0,this.aEk.needsUpdate=!0}}const Gu={tr:{baslik:"HİPODROM",yuk:"hazırlanıyor…",kos:"KOŞ!",nefes:"NEFES",yorgun:"Atlar yoruldu",tus:[["W","hızlan"],["S","dizginle"],["A D","yön"],["Boşluk","kamçı"]],sira:["BİRİNCİ","İKİNCİ","ÜÇÜNCÜ","DÖRDÜNCÜ","BEŞİNCİ","ALTINCI","YEDİNCİ","SEKİZİNCİ"],tur:"TUR",sonTur:"SON TUR",teker:"TEKERİN KIRILDI",ipucu2:"Tekerini duvara, metaya ve rakiplere sürtme.",devrildi:"DEVRİLDİN",carpti:"ÇARPTIN",yeniden:"yeniden",durdu:"DURAKLADI",sessiz:"ses kapalı",izle:"Telefonda yalnız izlenir · oynamak için bilgisayarda aç",ipucu:"Viraja girmeden yavaşla, içeriden dön.",ipucu3:"Duvara, enkaza ve rakiplerin atlarına hızla çarpma."},en:{baslik:"HIPPODROME",yuk:"getting ready…",kos:"GO!",nefes:"STAMINA",yorgun:"The horses are spent",tus:[["W","speed up"],["S","rein in"],["A D","steer"],["Space","whip"]],sira:["FIRST","SECOND","THIRD","FOURTH","FIFTH","SIXTH","SEVENTH","EIGHTH"],tur:"LAP",sonTur:"FINAL LAP",teker:"WHEEL BROKEN",ipucu2:"Keep your wheels off the wall, the turning posts and your rivals.",devrildi:"OVERTURNED",carpti:"CRASHED",yeniden:"again",durdu:"PAUSED",sessiz:"sound off",izle:"Watch-only on phones · open on a computer to play",ipucu:"Slow down before the turn, take it on the inside.",ipucu3:"Do not run hard into the wall, a wreck or a rival team."}},Ui=["I","II","III","IV","V","VI","VII","VIII","IX","X"],ny=["#b3271d","#2c5cae","#2f8040","#f1ead8"],iy=`
@font-face{font-family:Cinzel;src:url(yazi/Cinzel.ttf);font-weight:400 900}
@font-face{font-family:Spectral;src:url(yazi/Spectral-Regular.ttf);font-weight:400}
@font-face{font-family:Spectral;src:url(yazi/Spectral-SemiBold.ttf);font-weight:600}
#ar{position:fixed;inset:0;pointer-events:none;font-family:Spectral,Georgia,serif;color:#f6ecd2;text-shadow:0 1px 2px rgba(30,18,8,.9),0 0 14px rgba(30,18,8,.55);user-select:none;overflow:hidden}
#ar .c{font-family:Cinzel,'Times New Roman',serif;letter-spacing:.06em}
#ar .ust{position:absolute;top:3.2vh;left:3.4vh;display:flex;align-items:flex-end;gap:1.6vh;opacity:0;transition:opacity .6s}
#ar .yer{font-size:8.6vh;line-height:.9;font-weight:700;color:#f0cf79}
#ar .dort{font-size:2.5vh;opacity:.8;padding-bottom:.7vh}
#ar .dizi{display:flex;gap:.8vh;padding-bottom:1.2vh;margin-left:.8vh}
#ar .dizi i{width:1.9vh;height:1.9vh;border-radius:50%;border:.25vh solid rgba(35,22,10,.85);box-shadow:0 0 .6vh rgba(30,18,8,.6);transition:transform .3s}
#ar .dizi i.ben{transform:scale(1.35);border-color:#f0cf79}
@media (max-aspect-ratio:3/4){#ar .ust{flex-wrap:wrap;max-width:58vw}#ar .dizi{flex-basis:100%;margin-left:0;padding:.9vh 0 0 .4vh}}
#ar .sure{position:absolute;top:3.6vh;right:3.6vh;font-size:3.6vh;font-weight:600;font-variant-numeric:tabular-nums;opacity:0;transition:opacity .6s;text-align:right}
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
#ar .tus.dk{white-space:normal;width:86vw;justify-content:center;text-align:center;font-style:italic}
#ar .tus b{font-family:Cinzel,serif;font-weight:700;border:.2vh solid rgba(246,236,210,.85);border-radius:.6vh;padding:.15vh .9vh;margin-right:.7vh;background:rgba(40,26,12,.45)}
#ar .son{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1.2vh;opacity:0;transition:opacity .9s;background:radial-gradient(ellipse at center,rgba(30,18,8,.55),rgba(30,18,8,0) 62%)}
#ar .son .b{font-size:17vh;line-height:1;font-weight:700;color:#f0cf79}
#ar .son .a{font-size:4.6vh;letter-spacing:.2em}
#ar .son .s{font-size:3vh;font-variant-numeric:tabular-nums;opacity:.92}
#ar .son .i{font-size:2.1vh;font-style:italic;opacity:.85;max-width:70vw;text-align:center}
#ar .son .r{font-size:2.1vh;margin-top:1.6vh}
#ar .kose{position:absolute;right:3.6vh;bottom:3.4vh;font-size:1.7vh;opacity:0;transition:opacity .4s}
#ar .yuk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#231810;transition:opacity 1.1s;gap:1.4vh}
#ar .yuk .c{font-size:9vh;color:#f0cf79;font-weight:700;letter-spacing:.16em}
#ar .yuk span{font-size:2.2vh;font-style:italic;opacity:.8}
#ar .gor{opacity:1!important}`;class Ra{constructor(t,e=!1){this.dk=e,this.d=Gu[t]||Gu[(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en"];const n=this.d,i=document.createElement("style");i.textContent=iy,document.head.appendChild(i);const r=document.createElement("div");r.id="ar",document.body.appendChild(r),r.innerHTML=`<div class="ust"><div class="yer c">I</div><div class="dort c">/ VIII</div><div class="dizi"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
<div class="sure c"><span>0:00.0</span><small></small></div><div class="not"></div>
<div class="alt"><div class="ad c">${n.nefes}</div><div class="cubuk"><div class="dolu"></div><div class="esik" style="left:22%"></div></div></div>
<div class="sayi c"></div><div class="tus${e?" dk":""}">${e?`<span>${n.izle}</span>`:n.tus.map(o=>`<span><b>${o[0]}</b>${o[1]}</span>`).join("")}</div>
<div class="son"><div class="b c"></div><div class="a c"></div><div class="s c"></div><div class="i"></div><div class="r"${e?' style="display:none"':""}><b class="c" style="border:.2vh solid;border-radius:.6vh;padding:.1vh .9vh;margin-right:.8vh">R</b>${n.yeniden}</div></div>
<div class="kose"></div><div class="yuk"><div class="c">${n.baslik}</div><span>${n.yuk}</span></div>`;const a=o=>r.querySelector(o);this.e={ust:a(".ust"),yer:a(".yer"),dizi:[...r.querySelectorAll(".dizi i")],sure:a(".sure"),sureY:a(".sure span"),turY:a(".sure small"),alt:a(".alt"),cubuk:a(".cubuk"),dolu:a(".dolu"),not:a(".not"),sayi:a(".sayi"),tus:a(".tus"),son:a(".son"),sb:a(".son .b"),sa:a(".son .a"),ss:a(".son .s"),si:a(".son .i"),kose:a(".kose"),yuk:a(".yuk")},this.sifirla(),this.sus=!1,this.dur=!1}hazir(){this.e.yuk.style.opacity=0,setTimeout(()=>{this.e.yuk.style.display="none"},1200)}sifirla(){this.sn=9,this.notT=0,this.sonGor=!1,this.yer=-1,this.tur=-1,this.e.son.classList.remove("gor"),this.e.sayi.classList.remove("v"),this.dizi=""}koseYaz(){const t=[this.dur?this.d.durdu:"",this.sus?this.d.sessiz:""].filter(Boolean).join(" · ");this.e.kose.textContent=t,this.e.kose.classList.toggle("gor",!!t)}sessiz(t){this.sus=t,this.koseYaz()}durdu(t){this.dur=t,this.koseYaz()}static sureYaz(t){const e=Math.floor(t/60),n=t-e*60;return e+":"+(n<10?"0":"")+n.toFixed(1)}guncelle(t,e){const n=this.e,i=this.d,r=t.B[0],a=t.durum!=="geri",o=a?0:Math.ceil(t.geri);o!==this.sn&&o<=3&&(this.sn=o,n.sayi.textContent=o>0?Ui[o-1]:i.kos,n.sayi.classList.remove("v"),n.sayi.offsetWidth,n.sayi.classList.add("v"));const c=a&&r.durum==="yaris";if(n.ust.classList.toggle("gor",a&&!this.sonGor),n.sure.classList.toggle("gor",a&&!this.sonGor),n.alt.classList.toggle("gor",c),n.tus.classList.toggle("gor",!a||(this.dk?t.sure<9:c&&t.sure<5)),a){const l=t.sira(),u=l.indexOf(0),h=l.join("");u!==this.yer&&(this.yer=u,n.yer.textContent=Ui[u]),h!==this.dizi&&(this.dizi=h,l.forEach((d,m)=>{n.dizi[m].style.background=ny[d%4],n.dizi[m].style.opacity=t.B[d].durum==="kaza"?.3:1,n.dizi[m].classList.toggle("ben",d===0)})),r.durum==="yaris"&&(n.sureY.textContent=Ra.sureYaz(t.sure));const f=Math.min(t.turlar,r.tur+1);f!==this.tur&&(this.tur=f,n.turY.textContent=i.tur+" "+Ui[f-1]+" / "+Ui[t.turlar-1]),r.olay.includes("tur")&&r.tur===t.turlar-1&&r.durum==="yaris"&&(n.not.textContent=i.sonTur,this.notT=3),n.dolu.style.transform=`scaleX(${Math.max(.004,r.nefes).toFixed(3)})`,n.cubuk.classList.toggle("y",r.yorgun),r.olay.includes("yorgun")&&(n.not.textContent=i.yorgun,this.notT=2.6)}if(this.notT-=e,n.not.classList.toggle("gor",this.notT>0&&c),!this.sonGor&&a&&r.durum!=="yaris"&&t.sonT>(r.durum==="kaza"?2.6:.9)){if(this.sonGor=!0,r.yer)n.sb.textContent=Ui[r.yer-1],n.sa.textContent=i.sira[r.yer-1],n.ss.textContent=Ra.sureYaz(r.sure),n.si.textContent=r.yer>1?i.ipucu:"";else{const l=r.kaza.tur;n.sb.textContent="",n.sa.textContent=l==="devrildi"?i.devrildi:l==="teker"?i.teker:i.carpti,n.ss.textContent=i.tur+" "+Ui[Math.min(t.turlar,r.tur+1)-1]+" / "+Ui[t.turlar-1],n.si.textContent=l==="teker"?i.ipucu2:l==="devrildi"?i.ipucu:i.ipucu3}n.son.classList.add("gor")}}}const _i=(s,t,e)=>Math.min(Math.max(s,t),e),Lo=(s,t,e)=>{const n=_i((e-s)/(t-s),0,1);return n*n*(3-2*n)},Rn=Math.random,ce=s=>s[Math.floor(Rn()*s.length)],Vu=.85,he={kamci:["kamci1","kamci2","kamci3"],kir:["kir1","kir2","kir3","kir4","kir5"],vur:["vur1","vur3","vur4"],tahta:["tahta1","tahta2","tahta3","tahta4","catir1","catir2"],kisne:["kisne1","kisne3","kisne4"],pufla:["pufla1","pufla2","pufla3"],dusme:["dusme1","dusme2","dusme3"],gicirti:["gicirti1","gicirti2","gicirti3","gicirti4"],ooo:["ooo1","ooo2"]};class sy{constructor(t){this.acik=!t,this.ctx=null,this.dur=!1,this.T={},this.L=null,this.hazir=!1,this.d=null,this.bekle=new Float32Array(ni),this.sn=9,this.atT=1,this.cosT=0,this.kayit=null}async yukle(){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t({latencyHint:"interactive"});this.L=await(await fetch("ses/liste.json"+ba)).json(),await Promise.all(Object.keys(this.L).map(async o=>{const c=await(await fetch("ses/"+o+".mp3"+ba)).arrayBuffer();this.T[o]=await new Promise((l,u)=>e.decodeAudioData(c,l,u))})),this.ana=e.createGain(),this.ana.gain.value=this.acik?Vu:0;const n=e.createDynamicsCompressor();n.threshold.value=-9,n.knee.value=6,n.ratio.value=8,n.attack.value=.003,n.release.value=.22,this.olcer=e.createAnalyser(),this.olcer.fftSize=8192,this.ana.connect(n),n.connect(e.destination),n.connect(this.olcer),this.cikis=n;const i=o=>{const c=e.createGain();return c.gain.value=o,c.connect(this.ana),c};this.g={kal:i(1),at:i(1),arb:i(1),vur:i(1.25),isr:i(1)};const r=(o,c,l={})=>{const u=e.createBufferSource(),h=e.createGain(),f=this.L[o];u.buffer=this.T[o],u.loop=!0,u.loopStart=f.bas,u.loopEnd=f.son,h.gain.value=0;let d=h;const m={k:u,g:h,p:null,f:null,kz:Math.pow(10,(-22-f.rms)/20)};return l.suz&&(m.f=e.createBiquadFilter(),m.f.type="lowpass",m.f.frequency.value=18e3,d.connect(m.f),d=m.f),l.pan!==void 0&&(m.p=e.createStereoPanner(),m.p.pan.value=l.pan,d.connect(m.p),d=m.p),u.connect(h),d.connect(c),u.start(0,f.bas+Rn()*(f.son-f.bas)),m},a=this.d={ugultu:r("ugultu",this.g.kal),cosku:r("cosku",this.g.kal),nalL:r("nal",this.g.at,{pan:-.25}),nalR:r("nal3",this.g.at,{pan:.3}),suru:r("suru",this.g.at),teker:r("teker",this.g.arb,{suz:!0}),kayma:r("kayma",this.g.arb),surukle:r("surukle",this.g.arb),rakip:[]};for(let o=1;o<ni;o++)a.rakip.push(r(o%2?"nal2":"nal3",this.g.at,{pan:0,suz:!0}));this.hazir=!0,e.state==="suspended"&&!this.dur&&e.resume().catch(()=>{})}uyan(){this.ctx&&this.ctx.state==="suspended"&&!this.dur&&this.ctx.resume().catch(()=>{})}sifirla(){this.sn=9,this.bekle.fill(0)}seviye(){if(!this.hazir)return null;const t=new Float32Array(8192);this.olcer.getFloatTimeDomainData(t);let e=0,n=0;for(const i of t)e+=i*i,n=Math.max(n,Math.abs(i));return{rms:+(10*Math.log10(e/t.length+1e-12)).toFixed(1),tepe:+(20*Math.log10(n+1e-9)).toFixed(1),durum:this.ctx.state}}sessizDegis(){return this.acik=!this.acik,this.ana&&this.ana.gain.setTargetAtTime(this.acik?Vu:0,this.ctx.currentTime,.05),!this.acik}durdur(t){this.dur=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}kaydet(t){const e=this.ctx,n=e.createScriptProcessor(4096,2,1),i=[],r=e.createGain();r.gain.value=0;let a=0;return this.cikis.connect(n),n.connect(r),r.connect(e.destination),new Promise(o=>{n.onaudioprocess=c=>{const l=c.inputBuffer.getChannelData(0),u=c.inputBuffer.getChannelData(1),h=new Float32Array(l.length);for(let f=0;f<l.length;f++)h[f]=(l[f]+u[f])/2;if(i.push(h),a+=h.length,a>=t*e.sampleRate){n.onaudioprocess=null,this.cikis.disconnect(n),n.disconnect();const f=new Float32Array(a);let d=0;for(const m of i)f.set(m,d),d+=m.length;o({hiz:e.sampleRate,veri:Array.from(f.subarray(0,Math.floor(t*e.sampleRate)),m=>Math.round(m*32767))})}}})}cal(t,e={}){if(!this.hazir||!this.T[t])return;const n=this.ctx,i=n.createBufferSource(),r=n.createGain(),a=this.L[t];let o=(e.g??1)*_i(Math.pow(10,(-21-a.rms)/20),.2,1.5),c=0;if(e.x!==void 0&&this.kam){const l=e.x-this.kam.x,u=e.z-this.kam.z,h=Math.hypot(l,u);o*=9/(9+h),c=_i((l*this.sag.x+u*this.sag.z)/Math.max(h,4)*.8,-.8,.8)}if(!(o<.012)){if(i.buffer=this.T[t],i.playbackRate.value=e.hiz??.94+Rn()*.12,r.gain.value=o,i.connect(r),c!==0){const l=n.createStereoPanner();l.pan.value=c,r.connect(l),l.connect(this.g[e.grup||"vur"])}else r.connect(this.g[e.grup||"vur"]);i.start(n.currentTime+(e.sonra||0))}}guncelle(t,e,n,i,r){if(!this.hazir||this.dur)return;const a=this.ctx,o=a.currentTime,c=this.d,l=t.B,u=l[0],h=r.position,f=(b,D,L=.08)=>b.setTargetAtTime(D,o,L),d=r.matrixWorld.elements;this.kam=h,this.sag={x:d[0],z:d[2]};const m=t.durum!=="geri",_=u.durum!=="kaza";this.cosT=Math.max(0,this.cosT-i*.25);const g=_i(n+this.cosT,0,1);f(c.ugultu.g.gain,.44-.12*g,.4),f(c.cosku.g.gain,.13+.87*Math.pow(g,1.3),.5);const p=Math.min(1,u.v/ut.VMAX),y=_?Lo(1,7.5,u.v):0,x=(1.55+.95*p)/2.13;f(c.nalL.g.gain,.85*y*c.nalL.kz),f(c.nalR.g.gain,.5*y*c.nalR.kz),f(c.nalL.k.playbackRate,x),f(c.nalR.k.playbackRate,x*1.07),f(c.suru.k.playbackRate,.97+.05*p);const v=_?Math.min(1,Math.abs(u.u)/3.2):0;f(c.teker.g.gain,_?.1*Lo(.5,11,u.v):0),f(c.teker.k.playbackRate,.72+.4*p),f(c.teker.f.frequency,1500+2500*p),f(c.kayma.g.gain,_?.07*p+.55*v:0,.05);let R=0;const C=e&&e.birim[0];if(C&&C.govde){const b=C.govde.body.linvel();C.govde.body.translation().y<1.3&&(R=Math.min(1,Math.hypot(b.x,b.z)/8))}const P=_?u.kay:0;f(c.surukle.g.gain,Math.max(.7*R,.65*P),.04),f(c.surukle.k.playbackRate,P>.05?1.2+.25*p:1,.05),P>.3&&Rn()<i*5&&this.cal(ce(he.gicirti),{g:.3+.3*P});let I=0;for(let b=1;b<ni;b++){const D=l[b],L=c.rakip[b-1],B=D.x-h.x,H=D.z-h.z,O=Math.hypot(B,H),J=D.durum!=="bekle"&&(D.durum!=="kaza"||D.at==="bosta")?Lo(1,7.5,D.v):0,K=7/(7+O),rt=J*K,ht=_i((B*this.sag.x+H*this.sag.z)/Math.max(O,4)*.85,-.85,.85);L.hedef=rt,f(L.k.playbackRate,(1.55+.95*Math.min(1,D.v/ut.VMAX))/2.13*(.9+.035*b)),f(L.p.pan,ht,.1),f(L.f.frequency,_i(14e3*K*2.2,900,16e3),.1),I+=rt}const T=c.rakip.map(b=>b.hedef).sort((b,D)=>D-b),S=T[2]??0;for(const b of c.rakip)f(b.g.gain,b.hedef>=S?.85*b.hedef*b.kz:0,.15);if(f(c.suru.g.gain,Math.min(.6,.38*y*(.6+.4*p)+.2*I),.15),!m){const b=Math.ceil(t.geri);if(b!==this.sn&&(this.sn=b,b===3&&this.cal("boru2",{g:.55,grup:"isr",hiz:1})),this.atT-=i,this.atT<=0){this.atT=.7+Rn()*1.6;const D=l[Math.floor(Rn()*ni)];this.cal(Rn()<.3?ce(he.kisne):Rn()<.6?"soluk":ce(he.pufla),{g:.5,x:D.x,z:D.z})}}for(let b=0;b<ni;b++){const D=l[b],L=b===0,B={x:D.x,z:D.z};this.bekle[b]-=i;for(const H of D.olay)if(H==="kamci")this.cal(ce(he.kamci),{g:L?.75:.9,...L?{}:B});else if(H==="basla"&&L){this.cal("boru1",{g:.8,grup:"isr",hiz:1}),this.cal("kukreme",{g:.8,grup:"kal",hiz:1,sonra:.15}),this.cosT=.7;for(let O=0;O<4;O++)this.cal("kapi",{g:.9,x:D.x+(O-1.5)*6,z:D.z,sonra:O*.03,hiz:.9+O*.05});this.cal("mandal",{g:.7}),this.cal(ce(he.kisne),{g:.6,sonra:.25})}else if(H==="kaza"){const O={x:D.ax,z:D.az},J=D.kaza.tur;this.cal("buyukkir",{g:1,...O,hiz:.9+Rn()*.2}),this.cal(ce(he.kir),{g:1,...O}),this.cal(ce(he.kir),{g:.8,...O,sonra:.09}),this.cal("yikim",{g:.8,...O,sonra:.28}),this.cal(ce(he.dusme),{g:.8,...O,sonra:.55}),this.cal(ce(he.kisne),{g:.9,...B,sonra:.15}),(J==="cakildi"||J==="enkaz"||J==="atdustu")&&(this.cal("vur1",{g:1,...B,hiz:.7}),this.cal(ce(he.kisne),{g:.8,...B,sonra:.5,hiz:.9}));const K=Math.hypot(D.ax-h.x,D.az-h.z),rt=L?1:30/(30+K);this.cal(ce(he.ooo),{g:.9*rt,grup:"kal",hiz:1,sonra:.35}),this.cal("kukreme",{g:.5*rt,grup:"kal",hiz:.92,sonra:1}),this.cosT=Math.max(this.cosT,.6*rt)}else H==="tekerKoptu"?(this.cal("kir4",{g:1,...B}),this.cal("catir2",{g:1,...B,sonra:.05})):H==="tokezle"?(this.cal(ce(he.pufla),{g:.8,...B}),this.cal("vur4",{g:.5,...B})):H==="tur"&&D.tur===t.lider&&t.bitis.length===0&&D.tur===t.turlar-1&&t.B.every(O=>O===D||O.tur<D.tur)?this.cal("boru2",{g:.6,grup:"isr",hiz:1}):H==="bitis"?(D.yer===1&&(this.cal("boru3",{g:.5,grup:"isr",hiz:1}),this.cal("kukreme",{g:.9,grup:"kal",hiz:1}),this.cosT=1),L&&this.cal("alkis",{g:.8,grup:"kal",hiz:1,sonra:.4})):H==="yorgun"&&L&&this.cal(ce(he.pufla),{g:.9});for(const H of D.vurus){if(this.bekle[b]>0&&H[1]<2.5)continue;this.bekle[b]=.11;const O=_i(H[1]/3.5,.15,1.3)*(L?1:1.2),J={x:H[2],z:H[3]};H[0]==="at"?(this.cal(ce(he.dusme),{g:O*.6,...J,hiz:1.1}),H[1]>1.6&&this.cal(ce(he.pufla),{g:.6,...J})):H[0]==="teker"?(this.cal(ce(he.tahta),{g:O,...J}),this.cal(ce(he.kir),{g:O*.5,...J,sonra:.03})):H[0]==="duvar"||H[0]==="meta"?(this.cal(ce(["vur2","vur1"]),{g:O,...J}),this.cal(ce(he.tahta),{g:O*.8,...J,sonra:.02})):H[0]==="inis"?(this.cal("vur3",{g:O*.8,...J,hiz:.8}),this.cal(ce(he.gicirti),{g:O*.7,...J,sonra:.04})):(this.cal(ce(he.vur),{g:O,...J}),H[1]>1.5&&this.cal(ce(he.tahta),{g:O*.7,...J,sonra:.03}))}L&&_&&u.v>6&&Rn()<i*(.35+Math.abs(u.u)*.5)&&this.cal(ce(he.gicirti),{g:.22+.2*v})}if(e){for(const b of e.parca)if(b.vur>0){const D=b.body.translation(),L=_i(b.vur/6,.12,1),B={x:D.x,z:D.z};b.tip==="govde"?(this.cal(ce(he.vur),{g:L,...B,hiz:.8}),this.cal(ce(he.kir),{g:L*.7,...B,sonra:.02})):b.tip==="surucu"?this.cal(ce(he.dusme),{g:L,...B}):this.cal(ce(he.tahta),{g:L*(b.tip==="teker"?1:.6),...B})}}}}const Qe=new URLSearchParams(location.search),ry=document.getElementById("c"),Ke=new g_({canvas:ry,antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!1,stencil:!1});Ke.shadowMap.enabled=!0;Ke.shadowMap.type=Ac;Ke.setPixelRatio(1);Ke.info.autoReset=!1;const vi=Qe.has("mobil")||matchMedia("(pointer: coarse)").matches&&!matchMedia("(hover: hover)").matches,nr=new Ra(Qe.get("dil"),vi);async function ay(){const[s,t,e]=await Promise.all([vx(),_x(),Qh(()=>import("./rapier-Dr7-2af2.js"),[],import.meta.url).then(async Z=>(await Z.default.init(),Z.default))]);Me.uFirca.value=s.firca;const n=vv(s,{mobil:vi}),i=new Ua,r=new me,a=new me;i.add(r,a);const o=new He(58,1,.3,1600),c=new fe(new Hc(50,24,12),av());c.frustumCulled=!1,c.renderOrder=999,i.add(c);const l=kv(n,t.H),u=Uv(n,t.H);r.add(Tv(n).grup,l,Lv(n,t.H),u);const h=u.userData.kapilar||[],f=l.userData.sayac||null;for(const Z of h)a.add(Z.L,Z.R);if(f)for(const Z of[...f.yumurta,...f.yunus])a.add(Z);const d=Sx(n);r.add(d.grup);const m=Ox(),_=wa.map((Z,w)=>{const M=new Xx(t,w,m,w===0&&!vi);return a.add(M.kok),M}),g=new ov(i,vi?{yakin:2048,orta:1024,uzak:[4096,1024]}:{}),p=new hv(Ke,s.kagit),y=new ey(s.toz,p),x=new Jx(o),v=new sy(Qe.has("sessiz")),R=new Lx(e,1),C=n.izler||null,P=Qe.has("oto")||vi,I=()=>new jx({oto:P,geri:Qe.has("hizli")?.4:5.6,tohum:Qe.get("tohum")?+Qe.get("tohum"):1+Math.floor(Math.random()*500),tur:Qe.get("tur")?+Qe.get("tur"):void 0,enkaz:R});let T=I(),S=Qe.get("kam")?Qe.get("kam").split(",").map(Number):null,b=!1,D=0,L=-1,B=vi?14e5:32e5;const H=()=>{const Z=Math.min(window.devicePixelRatio||1,2),w=Math.floor(innerWidth*Z),M=Math.floor(innerHeight*Z);Ke.setSize(w,M,!1),o.aspect=w/M,o.updateProjectionMatrix(),p.boyut(w,M,Qe.get("ic")?+Qe.get("ic"):Math.min(1,Math.sqrt(B/(w*M))))};addEventListener("resize",H),H();const O={},J={gaz:0,fren:0,don:0,kamci:!1};let K=!1;const rt=()=>{T=I(),_.forEach(Z=>Z.sifirla()),x.sifirla(),y.n=0,nr.sifirla(),v.sifirla(),D=0,L=-1,C&&C.sil()};addEventListener("keydown",Z=>{Z.repeat||(O[Z.code]=!0,v.uyan(),Z.code==="Space"?(K=!0,Z.preventDefault()):Z.code==="KeyR"?rt():Z.code==="KeyF"?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}):Z.code==="KeyC"?x.degis():Z.code==="KeyM"?nr.sessiz(v.sessizDegis()):(Z.code==="Escape"||Z.code==="KeyP")&&(b=!b,nr.durdu(b),v.durdur(b)),Z.code.startsWith("Arrow")&&Z.preventDefault())}),addEventListener("keyup",Z=>{O[Z.code]=!1}),addEventListener("pointerdown",()=>v.uyan()),addEventListener("blur",()=>{for(const Z in O)O[Z]=!1});const ht=()=>{J.gaz=O.KeyW||O.ArrowUp?1:0,J.fren=O.KeyS||O.ArrowDown?1:0,J.don=(O.KeyA||O.ArrowLeft?1:0)-(O.KeyD||O.ArrowRight?1:0),J.kamci=K,K=!1},yt=1/120,Lt=new k,Jt=new k,j=[0,0,0,0],nt=new Float32Array(ni),Q=new Float32Array(ni),et=new Float32Array(ni);let ct=0,St=.3,Et=performance.now(),Wt=[],Tt={};const zt=()=>{o.position.set(S[0],S[1],S[2]),o.lookAt(S[3],S[4],S[5]),o.fov=S[6]||58,o.updateProjectionMatrix()};o.position.set(-20,5,-120),o.lookAt(0,0,0),Ke.setRenderTarget(p.rtA),g.guncelle(o.position,new k(0,0,1)),g.pisir(Ke,i,o,r,a);const U=Z=>{const w=T.B,M=w[0];D+=((T.durum==="geri"?0:1)-D)*(1-Math.exp(-Z*7));for(const Y of h)Y.L.rotation.y=D*1.95,Y.R.rotation.y=-D*1.95;f&&L!==T.lider&&(L=T.lider,f.yumurta.forEach((Y,V)=>{Y.visible=V>=L}),f.yunus.forEach((Y,V)=>{Y.rotation.z=V<L?-1.2:0}));for(let Y=0;Y<ni;Y++){const V=w[Y],_t=_[Y],ot=Math.sin(V.th)*V.v,dt=Math.cos(V.th)*V.v,Yt=Math.abs(V.x-M.x)+Math.abs(V.z-M.z)<60;_t.guncelle(V,Z,o.position,Me.uZaman.value,R);for(let st=0;st<_t.nal.length;st+=2)(Y===0||Math.random()<(Yt?.6:.25))&&y.nal(_t.nal[st],_t.nal[st+1],ot,dt),C&&Yt&&C.nal(_t.nal[st],_t.nal[st+1]);if(V.durum!=="kaza"&&V.v>2){const st=Math.min(1.5,Math.abs(V.u)/2);for(nt[Y]+=Z*(V.v*.35+st*14),_t.tekerYer(V,j);nt[Y]>1;){nt[Y]-=1;const xt=Math.random()<.5?0:2;y.teker(j[xt],j[xt+1],ot,dt,st)}for(Q[Y]+=Z*V.v*.42;Q[Y]>1;)Q[Y]-=1,y.bulut(V.ax-Math.sin(V.psi)*1.6,V.az-Math.cos(V.psi)*1.6,ot,dt,(Y===0?.35:1)*(.6+.4*Math.min(1,V.v/12)));C&&V.hop<.03&&C.teker(Y,j[0],j[1],j[2],j[3],.55+.45*st)}else C&&C.kes(Y);V.olay.includes("kaza")&&(y.patla(V.ax,V.az,ot,dt,.4),St=1,Yt&&(x.sars=Math.max(x.sars,Y===0?1:.6)));for(const st of V.vurus){const xt=Math.min(3,st[1]);for(let Pt=0;Pt<1+xt;Pt++)y.teker(st[2],st[3],ot,dt,.6+xt*.4);xt>2.2&&y.patla(st[2],st[3],ot*.3,dt*.3,.2),Y===0&&(x.sars=Math.max(x.sars,Math.min(1,.2+xt*.22)))}const it=R.birim[Y];if(it&&it.govde){const st=it.govde.body.translation(),xt=it.govde.body.linvel(),Pt=Math.hypot(xt.x,xt.z);for(et[Y]+=Z*Pt*.7;et[Y]>1;)et[Y]-=1,st.y<1.6&&y.bulut(st.x,st.z,xt.x,xt.z,.4);C&&Pt>1&&st.y<1&&C.surt(st.x,st.z)}}for(const Y of R.parca)if(Y.vur>0){const V=Y.body.translation();for(let _t=0;_t<2+Math.min(4,Y.vur);_t++)y.teker(V.x,V.z,0,0,1.2)}const G=T.sira(),$=[0,...G.filter(Y=>Y!==0).slice(0,3)];for(let Y=0;Y<4;Y++){const V=w[$[Y]];Me.uEkip.value[Y].set(V.x,0,V.z,V.durum==="kaza"?.7:Math.min(1,V.v/6))}y.guncelle(Z),C&&C.guncelle(Ke,Z)},Ee=Z=>{if(!b){ct+=Z;let V=0;for(;ct>=yt&&V<10;)ht(),T.adim(yt,J),ct-=yt,V++;V===10&&(ct=0)}const w=T.B,M=w[0],G=b?0:Z;Me.uZaman.value+=G,S?zt():x.guncelle(M,G,T,w),U(G);const $=T.lider>=T.turlar-1,Y=T.durum==="geri"?.45:M.durum==="bitti"?.95:$?.5:.28;St+=(Y-St)*(1-Math.exp(-G*.8)),Me.uRuzgar.value.set(0,.02,-.1*Math.min(1,M.v/ut.VMAX),St),nr.guncelle(T,G),v.guncelle(T,R,St,G,o);for(const V of w)V.olay.length=0,V.vurus.length=0;for(const V of R.parca)V.vur=0;d.guncelle(o.position,vi?45:70),o.getWorldDirection(Lt),g.guncelle(Jt.set(M.ax,0,M.az),Lt),Ke.info.reset(),p.ciz(i,o,y.sahne),Tt={cizim:Ke.info.render.calls,ucgen:Ke.info.render.triangles},vi&&T.sonT>9&&rt()};let Nt=0;const Xt=()=>{const Z=performance.now(),w=(Z-Et)/1e3,M=Math.min(.05,w);Et=Z,Wt.push(w*1e3),Wt.length>300&&Wt.shift(),w>.0215&&w<.2?++Nt>45&&B>9e5&&(B*=.75,Nt=0,H()):Nt>0&&(Nt-=.5),Ee(M),requestAnimationFrame(Xt)};v.yukle().catch(Z=>console.warn("ses yuklenemedi",Z)),nr.hazir(),Xt();const Rt=Ke.getContext(),re=new Uint8Array(4);window.__H={hazir:!0,sayac:f,izler:C,G:Me,tuval:p,renderer:Ke,sahne:i,ekipler:_,kam:x,toz:y,ses:v,tus:O,enkaz:R,O:E,get yaris(){return T},kam2(Z){S=Z},yeniden:rt,kaza(Z,w,M){Xi(T.B[Z],w,M)},ileri(Z){for(let w=0;w<Z*120;w++){T.adim(yt,J),w%2===0&&(Me.uZaman.value+=1/60,S||x.guncelle(T.B[0],1/60,T,T.B),U(1/60));for(const M of T.B)M.olay.length=0,M.vurus.length=0}return T.sira().map(w=>"KMYBkmyb"[w]+T.B[w].durum[0]+T.B[w].tur+":"+T.B[w].s.toFixed(0)).join(" ")},olc(){const Z=Wt.slice().sort((w,M)=>w-M);return{ort:+(Z.reduce((w,M)=>w+M,0)/Z.length).toFixed(2),p95:+Z[Math.floor(Z.length*.95)].toFixed(2),enk:+Z[Z.length-1].toFixed(1),...Tt}},yuk(Z=60){Ee(1/60),Rt.readPixels(0,0,1,1,Rt.RGBA,Rt.UNSIGNED_BYTE,re);const w=performance.now();for(let M=0;M<Z;M++)Ee(1/60);return Rt.readPixels(0,0,1,1,Rt.RGBA,Rt.UNSIGNED_BYTE,re),{ms:+((performance.now()-w)/Z).toFixed(2),...Tt}}}}ay().catch(s=>{console.error("BASLAMA HATASI",s&&(s.stack||s)),document.body.insertAdjacentHTML("beforeend",'<pre style="position:fixed;top:0;left:0;color:#fff;background:#900;padding:8px;z-index:9;white-space:pre-wrap">'+(s.stack||s)+"</pre>")});
