(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&n(a)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const od="modulepreload",cd=function(s,t){return new URL(s,t).href},hl={},ld=function(t,e,n){let i=Promise.resolve();if(e&&e.length>0){let l=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),c=o?.nonce||o?.getAttribute("nonce");i=l(e.map(u=>{if(u=cd(u,n),u in hl)return;hl[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(n)for(let m=a.length-1;m>=0;m--){const _=a[m];if(_.href===u&&(!h||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const f=document.createElement("link");if(f.rel=h?"stylesheet":od,h||(f.as="script"),f.crossOrigin="",f.href=u,c&&f.setAttribute("nonce",c),document.head.appendChild(f),h)return new Promise((m,_)=>{f.addEventListener("load",m),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return i.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return t().catch(r)})};const Pc="170",ud=0,dl=1,hd=2,Lc=1,dd=2,ni=3,Bn=0,Ye=1,Mn=2,Ci=0,As=1,fl=2,pl=3,ml=4,Na=5,ri=100,fd=101,Qu=102,pd=103,md=104,fa=200,bi=201,gd=202,_d=203,Sa=204,Cs=205,vd=206,xd=207,yd=208,Md=209,Sd=210,Ed=211,Td=212,Ad=213,bd=214,Vo=0,Ho=1,Wo=2,ks=3,Xo=4,Yo=5,Ko=6,qo=7,th=0,wd=1,Rd=2,ki=0,Cd=1,kd=2,Id=3,Pd=4,Ld=5,Dd=6,Ud=7,gl="attached",Nd="detached",eh=300,Is=301,Ps=302,jo=303,Zo=304,za=306,Ji=1e3,oi=1001,Ea=1002,Ve=1003,nh=1004,cr=1005,Ie=1006,pa=1007,Fn=1008,Gn=1009,ih=1010,sh=1011,gr=1012,Dc=1013,Qi=1014,An=1015,ts=1016,Uc=1017,Nc=1018,Ls=1020,rh=35902,ah=1021,oh=1022,an=1023,ch=1024,lh=1025,bs=1026,Ds=1027,zc=1028,Fc=1029,uh=1030,Oc=1031,Bc=1033,ma=33776,ga=33777,_a=33778,va=33779,$o=35840,Jo=35841,Qo=35842,tc=35843,ec=36196,nc=37492,ic=37496,sc=37808,rc=37809,ac=37810,oc=37811,cc=37812,lc=37813,uc=37814,hc=37815,dc=37816,fc=37817,pc=37818,mc=37819,gc=37820,_c=37821,xa=36492,vc=36494,xc=36495,hh=36283,yc=36284,Mc=36285,Sc=36286,dh=2200,zd=2201,Fd=2202,_r=2300,vr=2301,Ya=2302,ys=2400,Ms=2401,Ta=2402,Gc=2500,Od=2501,Bd=0,fh=1,Ec=2,Gd=3200,Vd=3201,ph=0,Hd=1,zn="",Ue="srgb",Ke="srgb-linear",Fa="linear",oe="srgb",is=7680,_l=519,Wd=512,Xd=513,Yd=514,mh=515,Kd=516,qd=517,jd=518,Zd=519,Tc=35044,xr=35048,Aa="300 es",ci=2e3,ba=2001;class es{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vl=1234567;const dr=Math.PI/180,Us=180/Math.PI;function Rn(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[n&255]+Fe[n>>8&255]+Fe[n>>16&255]+Fe[n>>24&255]).toLowerCase()}function ke(s,t,e){return Math.max(t,Math.min(e,s))}function Vc(s,t){return(s%t+t)%t}function $d(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Jd(s,t,e){return s!==t?(e-s)/(t-s):0}function fr(s,t,e){return(1-e)*s+e*t}function Qd(s,t,e,n){return fr(s,t,1-Math.exp(-e*n))}function tf(s,t=1){return t-Math.abs(Vc(s,t*2)-t)}function ef(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function nf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function sf(s,t){return s+Math.floor(Math.random()*(t-s+1))}function rf(s,t){return s+Math.random()*(t-s)}function af(s){return s*(.5-Math.random())}function of(s){s!==void 0&&(vl=s);let t=vl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function cf(s){return s*dr}function lf(s){return s*Us}function uf(s){return(s&s-1)===0&&s!==0}function hf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function df(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ff(s,t,e,n,i){const r=Math.cos,a=Math.sin,o=r(e/2),c=a(e/2),l=r((t+n)/2),u=a((t+n)/2),h=r((t-n)/2),d=a((t-n)/2),f=r((n-t)/2),m=a((n-t)/2);switch(i){case"XYX":s.set(o*u,c*h,c*d,o*l);break;case"YZY":s.set(c*d,o*u,c*h,o*l);break;case"ZXZ":s.set(c*h,c*d,o*u,o*l);break;case"XZX":s.set(o*u,c*m,c*f,o*l);break;case"YXY":s.set(c*f,o*u,c*m,o*l);break;case"ZYZ":s.set(c*m,c*f,o*u,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ae(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const Ns={DEG2RAD:dr,RAD2DEG:Us,generateUUID:Rn,clamp:ke,euclideanModulo:Vc,mapLinear:$d,inverseLerp:Jd,lerp:fr,damp:Qd,pingpong:tf,smoothstep:ef,smootherstep:nf,randInt:sf,randFloat:rf,randFloatSpread:af,seededRandom:of,degToRad:cf,radToDeg:lf,isPowerOfTwo:uf,ceilPowerOfTwo:hf,floorPowerOfTwo:df,setQuaternionFromProperEuler:ff,normalize:ae,denormalize:Sn};class Kt{constructor(t=0,e=0){Kt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ht{constructor(t,e,n,i,r,a,o,c,l){Ht.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){const u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],_=i[0],g=i[3],p=i[6],x=i[1],y=i[4],v=i[7],b=i[2],w=i[5],C=i[8];return r[0]=a*_+o*x+c*b,r[3]=a*g+o*y+c*w,r[6]=a*p+o*v+c*C,r[1]=l*_+u*x+h*b,r[4]=l*g+u*y+h*w,r[7]=l*p+u*v+h*C,r[2]=d*_+f*x+m*b,r[5]=d*g+f*y+m*w,r[8]=d*p+f*v+m*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=u*a-o*l,d=o*c-u*r,f=l*r-a*c,m=e*h+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=h*_,t[1]=(i*l-u*n)*_,t[2]=(o*n-i*a)*_,t[3]=d*_,t[4]=(u*e-i*c)*_,t[5]=(i*r-o*e)*_,t[6]=f*_,t[7]=(n*c-l*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ka.makeScale(t,e)),this}rotate(t){return this.premultiply(Ka.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ka.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ka=new Ht;function gh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function pf(){const s=yr("canvas");return s.style.display="block",s}const xl={};function lr(s){s in xl||(xl[s]=!0,console.warn(s))}function mf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function gf(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _f(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Jt={enabled:!0,workingColorSpace:Ke,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===oe&&(s.r=ui(s.r),s.g=ui(s.g),s.b=ui(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===oe&&(s.r=ws(s.r),s.g=ws(s.g),s.b=ws(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===zn?Fa:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ui(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ws(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const yl=[.64,.33,.3,.6,.15,.06],Ml=[.2126,.7152,.0722],Sl=[.3127,.329],El=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tl=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Ke]:{primaries:yl,whitePoint:Sl,transfer:Fa,toXYZ:El,fromXYZ:Tl,luminanceCoefficients:Ml,workingColorSpaceConfig:{unpackColorSpace:Ue},outputColorSpaceConfig:{drawingBufferColorSpace:Ue}},[Ue]:{primaries:yl,whitePoint:Sl,transfer:oe,toXYZ:El,fromXYZ:Tl,luminanceCoefficients:Ml,outputColorSpaceConfig:{drawingBufferColorSpace:Ue}}});let ss;class vf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ss===void 0&&(ss=yr("canvas")),ss.width=t.width,ss.height=t.height;const n=ss.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ss}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=yr("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=ui(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ui(e[n]/255)*255):e[n]=ui(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let xf=0;class _h{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Rn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(qa(i[a].image)):r.push(qa(i[a]))}else r=qa(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function qa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?vf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let yf=0;class Le extends es{constructor(t=Le.DEFAULT_IMAGE,e=Le.DEFAULT_MAPPING,n=oi,i=oi,r=Ie,a=Fn,o=an,c=Gn,l=Le.DEFAULT_ANISOTROPY,u=zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=Rn(),this.name="",this.source=new _h(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ji:t.x=t.x-Math.floor(t.x);break;case oi:t.x=t.x<0?0:1;break;case Ea:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ji:t.y=t.y-Math.floor(t.y);break;case oi:t.y=t.y<0?0:1;break;case Ea:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Le.DEFAULT_IMAGE=null;Le.DEFAULT_MAPPING=eh;Le.DEFAULT_ANISOTROPY=1;class Ft{constructor(t=0,e=0,n=0,i=1){Ft.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],u=c[4],h=c[8],d=c[1],f=c[5],m=c[9],_=c[2],g=c[6],p=c[10];if(Math.abs(u-d)<.01&&Math.abs(h-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+_)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(l+1)/2,v=(f+1)/2,b=(p+1)/2,w=(u+d)/4,C=(h+_)/4,I=(m+g)/4;return y>v&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=w/n,r=C/n):v>b?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=w/i,r=I/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=C/r,i=I/r),this.set(n,i,r,e),this}let x=Math.sqrt((g-m)*(g-m)+(h-_)*(h-_)+(d-u)*(d-u));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(h-_)/x,this.z=(d-u)/x,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Mf extends es{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ft(0,0,t,e),this.scissorTest=!1,this.viewport=new Ft(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Le(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new _h(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Vn extends Mf{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class vh extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Sf extends Le{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=oi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pe{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],h=n[i+3];const d=r[a+0],f=r[a+1],m=r[a+2],_=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=_;return}if(h!==_||c!==d||l!==f||u!==m){let g=1-o;const p=c*d+l*f+u*m+h*_,x=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const b=Math.sqrt(y),w=Math.atan2(b,p*x);g=Math.sin(g*w)/b,o=Math.sin(o*w)/b}const v=o*x;if(c=c*g+d*v,l=l*g+f*v,u=u*g+m*v,h=h*g+_*v,g===1-o){const b=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=b,l*=b,u*=b,h*=b}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,n,i,r,a){const o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],h=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+u*h+c*f-l*d,t[e+1]=c*m+u*d+l*h-o*f,t[e+2]=l*m+u*f+o*d-c*h,t[e+3]=u*m-o*h-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),h=o(r/2),d=c(n/2),f=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h+d*f*m;break;case"YZX":this._x=d*u*h+l*f*m,this._y=l*f*h+d*u*m,this._z=l*u*m-d*f*h,this._w=l*u*h-d*f*m;break;case"XZY":this._x=d*u*h-l*f*m,this._y=l*f*h-d*u*m,this._z=l*u*m+d*f*h,this._w=l*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],h=e[10],d=n+o+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-c)*f,this._y=(r-l)*f,this._z=(a-i)*f}else if(n>o&&n>h){const f=2*Math.sqrt(1+n-o-h);this._w=(u-c)/f,this._x=.25*f,this._y=(i+a)/f,this._z=(r+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-n-h);this._w=(r-l)/f,this._x=(i+a)/f,this._y=.25*f,this._z=(c+u)/f}else{const f=2*Math.sqrt(1+h-n-o);this._w=(a-i)/f,this._x=(r+l)/f,this._y=(c+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,a=this._w;let o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*i+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),u=Math.atan2(l,o),h=Math.sin((1-e)*u)/l,d=Math.sin(e*u)/l;return this._w=a*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),u=2*(o*e-r*i),h=2*(r*n-a*e);return this.x=e+c*l+a*h-o*u,this.y=n+c*u+o*l-r*h,this.z=i+c*h+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ja.copy(this).projectOnVector(t),this.sub(ja)}reflect(t){return this.sub(ja.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ja=new L,Al=new Pe;class hi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(gn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(gn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=gn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gn):gn.fromBufferAttribute(r,a),gn.applyMatrix4(t.matrixWorld),this.expandByPoint(gn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),wr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),wr.copy(n.boundingBox)),wr.applyMatrix4(t.matrixWorld),this.union(wr)}const i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,gn),gn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(js),Rr.subVectors(this.max,js),rs.subVectors(t.a,js),as.subVectors(t.b,js),os.subVectors(t.c,js),mi.subVectors(as,rs),gi.subVectors(os,as),Pi.subVectors(rs,os);let e=[0,-mi.z,mi.y,0,-gi.z,gi.y,0,-Pi.z,Pi.y,mi.z,0,-mi.x,gi.z,0,-gi.x,Pi.z,0,-Pi.x,-mi.y,mi.x,0,-gi.y,gi.x,0,-Pi.y,Pi.x,0];return!Za(e,rs,as,os,Rr)||(e=[1,0,0,0,1,0,0,0,1],!Za(e,rs,as,os,Rr))?!1:(Cr.crossVectors(mi,gi),e=[Cr.x,Cr.y,Cr.z],Za(e,rs,as,os,Rr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const jn=[new L,new L,new L,new L,new L,new L,new L,new L],gn=new L,wr=new hi,rs=new L,as=new L,os=new L,mi=new L,gi=new L,Pi=new L,js=new L,Rr=new L,Cr=new L,Li=new L;function Za(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Li.fromArray(s,r);const o=i.x*Math.abs(Li.x)+i.y*Math.abs(Li.y)+i.z*Math.abs(Li.z),c=t.dot(Li),l=e.dot(Li),u=n.dot(Li);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}const Ef=new hi,Zs=new L,$a=new L;class Cn{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):Ef.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zs.subVectors(t,this.center);const e=Zs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Zs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($a.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zs.copy(t.center).add($a)),this.expandByPoint(Zs.copy(t.center).sub($a))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Zn=new L,Ja=new L,kr=new L,_i=new L,Qa=new L,Ir=new L,to=new L;class Oa{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zn.copy(this.origin).addScaledVector(this.direction,e),Zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ja.copy(t).add(e).multiplyScalar(.5),kr.copy(e).sub(t).normalize(),_i.copy(this.origin).sub(Ja);const r=t.distanceTo(e)*.5,a=-this.direction.dot(kr),o=_i.dot(this.direction),c=-_i.dot(kr),l=_i.lengthSq(),u=Math.abs(1-a*a);let h,d,f,m;if(u>0)if(h=a*c-o,d=a*o-c,m=r*u,h>=0)if(d>=-m)if(d<=m){const _=1/u;h*=_,d*=_,f=h*(h+a*d+2*o)+d*(a*h+d+2*c)+l}else d=r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d=-r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;else d<=-m?(h=Math.max(0,-(-a*r+o)),d=h>0?-r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l):d<=m?(h=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(h=Math.max(0,-(a*r+o)),d=h>0?r:Math.min(Math.max(-r,-c),r),f=-h*h+d*(d+2*c)+l);else d=a>0?-r:r,h=Math.max(0,-(a*d+o)),f=-h*h+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Ja).addScaledVector(kr,d),f}intersectSphere(t,e){Zn.subVectors(t.center,this.origin);const n=Zn.dot(this.direction),i=Zn.dot(Zn)-n*n,r=t.radius*t.radius;if(i>r)return null;const a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c;const l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),h>=0?(o=(t.min.z-d.z)*h,c=(t.max.z-d.z)*h):(o=(t.max.z-d.z)*h,c=(t.min.z-d.z)*h),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Zn)!==null}intersectTriangle(t,e,n,i,r){Qa.subVectors(e,t),Ir.subVectors(n,t),to.crossVectors(Qa,Ir);let a=this.direction.dot(to),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_i.subVectors(this.origin,t);const c=o*this.direction.dot(Ir.crossVectors(_i,Ir));if(c<0)return null;const l=o*this.direction.dot(Qa.cross(_i));if(l<0||c+l>a)return null;const u=-o*_i.dot(to);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ut{constructor(t,e,n,i,r,a,o,c,l,u,h,d,f,m,_,g){Ut.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,u,h,d,f,m,_,g)}set(t,e,n,i,r,a,o,c,l,u,h,d,f,m,_,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ut().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/cs.setFromMatrixColumn(t,0).length(),r=1/cs.setFromMatrixColumn(t,1).length(),a=1/cs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const d=a*u,f=a*h,m=o*u,_=o*h;e[0]=c*u,e[4]=-c*h,e[8]=l,e[1]=f+m*l,e[5]=d-_*l,e[9]=-o*c,e[2]=_-d*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){const d=c*u,f=c*h,m=l*u,_=l*h;e[0]=d+_*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*h,e[5]=a*u,e[9]=-o,e[2]=f*o-m,e[6]=_+d*o,e[10]=a*c}else if(t.order==="ZXY"){const d=c*u,f=c*h,m=l*u,_=l*h;e[0]=d-_*o,e[4]=-a*h,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*u,e[9]=_-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){const d=a*u,f=a*h,m=o*u,_=o*h;e[0]=c*u,e[4]=m*l-f,e[8]=d*l+_,e[1]=c*h,e[5]=_*l+d,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){const d=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*u,e[4]=_-d*h,e[8]=m*h+f,e[1]=h,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=f*h+m,e[10]=d-_*h}else if(t.order==="XZY"){const d=a*c,f=a*l,m=o*c,_=o*l;e[0]=c*u,e[4]=-h,e[8]=l*u,e[1]=d*h+_,e[5]=a*u,e[9]=f*h-m,e[2]=m*h-f,e[6]=o*u,e[10]=_*h+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tf,t,Af)}lookAt(t,e,n){const i=this.elements;return Qe.subVectors(t,e),Qe.lengthSq()===0&&(Qe.z=1),Qe.normalize(),vi.crossVectors(n,Qe),vi.lengthSq()===0&&(Math.abs(n.z)===1?Qe.x+=1e-4:Qe.z+=1e-4,Qe.normalize(),vi.crossVectors(n,Qe)),vi.normalize(),Pr.crossVectors(Qe,vi),i[0]=vi.x,i[4]=Pr.x,i[8]=Qe.x,i[1]=vi.y,i[5]=Pr.y,i[9]=Qe.y,i[2]=vi.z,i[6]=Pr.z,i[10]=Qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],_=n[6],g=n[10],p=n[14],x=n[3],y=n[7],v=n[11],b=n[15],w=i[0],C=i[4],I=i[8],E=i[12],S=i[1],R=i[5],P=i[9],D=i[13],G=i[2],V=i[6],N=i[10],Z=i[14],W=i[3],it=i[7],ot=i[11],ct=i[15];return r[0]=a*w+o*S+c*G+l*W,r[4]=a*C+o*R+c*V+l*it,r[8]=a*I+o*P+c*N+l*ot,r[12]=a*E+o*D+c*Z+l*ct,r[1]=u*w+h*S+d*G+f*W,r[5]=u*C+h*R+d*V+f*it,r[9]=u*I+h*P+d*N+f*ot,r[13]=u*E+h*D+d*Z+f*ct,r[2]=m*w+_*S+g*G+p*W,r[6]=m*C+_*R+g*V+p*it,r[10]=m*I+_*P+g*N+p*ot,r[14]=m*E+_*D+g*Z+p*ct,r[3]=x*w+y*S+v*G+b*W,r[7]=x*C+y*R+v*V+b*it,r[11]=x*I+y*P+v*N+b*ot,r[15]=x*E+y*D+v*Z+b*ct,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],h=t[6],d=t[10],f=t[14],m=t[3],_=t[7],g=t[11],p=t[15];return m*(+r*c*h-i*l*h-r*o*d+n*l*d+i*o*f-n*c*f)+_*(+e*c*f-e*l*d+r*a*d-i*a*f+i*l*u-r*c*u)+g*(+e*l*h-e*o*f-r*a*h+n*a*f+r*o*u-n*l*u)+p*(-i*o*u-e*c*h+e*o*d+i*a*h-n*a*d+n*c*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],h=t[9],d=t[10],f=t[11],m=t[12],_=t[13],g=t[14],p=t[15],x=h*g*l-_*d*l+_*c*f-o*g*f-h*c*p+o*d*p,y=m*d*l-u*g*l-m*c*f+a*g*f+u*c*p-a*d*p,v=u*_*l-m*h*l+m*o*f-a*_*f-u*o*p+a*h*p,b=m*h*c-u*_*c-m*o*d+a*_*d+u*o*g-a*h*g,w=e*x+n*y+i*v+r*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/w;return t[0]=x*C,t[1]=(_*d*r-h*g*r-_*i*f+n*g*f+h*i*p-n*d*p)*C,t[2]=(o*g*r-_*c*r+_*i*l-n*g*l-o*i*p+n*c*p)*C,t[3]=(h*c*r-o*d*r-h*i*l+n*d*l+o*i*f-n*c*f)*C,t[4]=y*C,t[5]=(u*g*r-m*d*r+m*i*f-e*g*f-u*i*p+e*d*p)*C,t[6]=(m*c*r-a*g*r-m*i*l+e*g*l+a*i*p-e*c*p)*C,t[7]=(a*d*r-u*c*r+u*i*l-e*d*l-a*i*f+e*c*f)*C,t[8]=v*C,t[9]=(m*h*r-u*_*r-m*n*f+e*_*f+u*n*p-e*h*p)*C,t[10]=(a*_*r-m*o*r+m*n*l-e*_*l-a*n*p+e*o*p)*C,t[11]=(u*o*r-a*h*r-u*n*l+e*h*l+a*n*f-e*o*f)*C,t[12]=b*C,t[13]=(u*_*i-m*h*i+m*n*d-e*_*d-u*n*g+e*h*g)*C,t[14]=(m*o*i-a*_*i-m*n*c+e*_*c+a*n*g-e*o*g)*C,t[15]=(a*h*i-u*o*i+u*n*c-e*h*c-a*n*d+e*o*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,h=o+o,d=r*l,f=r*u,m=r*h,_=a*u,g=a*h,p=o*h,x=c*l,y=c*u,v=c*h,b=n.x,w=n.y,C=n.z;return i[0]=(1-(_+p))*b,i[1]=(f+v)*b,i[2]=(m-y)*b,i[3]=0,i[4]=(f-v)*w,i[5]=(1-(d+p))*w,i[6]=(g+x)*w,i[7]=0,i[8]=(m+y)*C,i[9]=(g-x)*C,i[10]=(1-(d+_))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=cs.set(i[0],i[1],i[2]).length();const a=cs.set(i[4],i[5],i[6]).length(),o=cs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],_n.copy(this);const l=1/r,u=1/a,h=1/o;return _n.elements[0]*=l,_n.elements[1]*=l,_n.elements[2]*=l,_n.elements[4]*=u,_n.elements[5]*=u,_n.elements[6]*=u,_n.elements[8]*=h,_n.elements[9]*=h,_n.elements[10]*=h,e.setFromRotationMatrix(_n),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=ci){const c=this.elements,l=2*r/(e-t),u=2*r/(n-i),h=(e+t)/(e-t),d=(n+i)/(n-i);let f,m;if(o===ci)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ba)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=ci){const c=this.elements,l=1/(e-t),u=1/(n-i),h=1/(a-r),d=(e+t)*l,f=(n+i)*u;let m,_;if(o===ci)m=(a+r)*h,_=-2*h;else if(o===ba)m=r*h,_=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const cs=new L,_n=new Ut,Tf=new L(0,0,0),Af=new L(1,1,1),vi=new L,Pr=new L,Qe=new L,bl=new Ut,wl=new Pe;class Hn{constructor(t=0,e=0,n=0,i=Hn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(e){case"XYZ":this._y=Math.asin(ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ke(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wl.setFromEuler(this),this.setFromQuaternion(wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Hn.DEFAULT_ORDER="XYZ";class xh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let bf=0;const Rl=new L,ls=new Pe,$n=new Ut,Lr=new L,$s=new L,wf=new L,Rf=new Pe,Cl=new L(1,0,0),kl=new L(0,1,0),Il=new L(0,0,1),Pl={type:"added"},Cf={type:"removed"},us={type:"childadded",child:null},eo={type:"childremoved",child:null};class xe extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=xe.DEFAULT_UP.clone();const t=new L,e=new Hn,n=new Pe,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ut},normalMatrix:{value:new Ht}}),this.matrix=new Ut,this.matrixWorld=new Ut,this.matrixAutoUpdate=xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.multiply(ls),this}rotateOnWorldAxis(t,e){return ls.setFromAxisAngle(t,e),this.quaternion.premultiply(ls),this}rotateX(t){return this.rotateOnAxis(Cl,t)}rotateY(t){return this.rotateOnAxis(kl,t)}rotateZ(t){return this.rotateOnAxis(Il,t)}translateOnAxis(t,e){return Rl.copy(t).applyQuaternion(this.quaternion),this.position.add(Rl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Cl,t)}translateY(t){return this.translateOnAxis(kl,t)}translateZ(t){return this.translateOnAxis(Il,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Lr.copy(t):Lr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),$s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$n.lookAt($s,Lr,this.up):$n.lookAt(Lr,$s,this.up),this.quaternion.setFromRotationMatrix($n),i&&($n.extractRotation(i.matrixWorld),ls.setFromRotationMatrix($n),this.quaternion.premultiply(ls.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Pl),us.child=t,this.dispatchEvent(us),us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Cf),eo.child=t,this.dispatchEvent(eo),eo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$n.multiply(t.parent.matrixWorld)),t.applyMatrix4($n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Pl),us.child=t,this.dispatchEvent(us),us.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,t,wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($s,Rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){const h=c[l];r(t.shapes,h)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){const o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),h=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){const c=[];for(const l in o){const u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}xe.DEFAULT_UP=new L(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const vn=new L,Jn=new L,no=new L,Qn=new L,hs=new L,ds=new L,Ll=new L,io=new L,so=new L,ro=new L,ao=new Ft,oo=new Ft,co=new Ft;class En{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),vn.subVectors(t,e),i.cross(vn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){vn.subVectors(i,e),Jn.subVectors(n,e),no.subVectors(t,e);const a=vn.dot(vn),o=vn.dot(Jn),c=vn.dot(no),l=Jn.dot(Jn),u=Jn.dot(no),h=a*l-o*o;if(h===0)return r.set(0,0,0),null;const d=1/h,f=(l*c-o*u)*d,m=(a*u-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Qn)===null?!1:Qn.x>=0&&Qn.y>=0&&Qn.x+Qn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,Qn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Qn.x),c.addScaledVector(a,Qn.y),c.addScaledVector(o,Qn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return ao.setScalar(0),oo.setScalar(0),co.setScalar(0),ao.fromBufferAttribute(t,e),oo.fromBufferAttribute(t,n),co.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(ao,r.x),a.addScaledVector(oo,r.y),a.addScaledVector(co,r.z),a}static isFrontFacing(t,e,n,i){return vn.subVectors(n,e),Jn.subVectors(t,e),vn.cross(Jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return vn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),vn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return En.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let a,o;hs.subVectors(i,n),ds.subVectors(r,n),io.subVectors(t,n);const c=hs.dot(io),l=ds.dot(io);if(c<=0&&l<=0)return e.copy(n);so.subVectors(t,i);const u=hs.dot(so),h=ds.dot(so);if(u>=0&&h<=u)return e.copy(i);const d=c*h-u*l;if(d<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(hs,a);ro.subVectors(t,r);const f=hs.dot(ro),m=ds.dot(ro);if(m>=0&&f<=m)return e.copy(r);const _=f*l-c*m;if(_<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(ds,o);const g=u*m-f*h;if(g<=0&&h-u>=0&&f-m>=0)return Ll.subVectors(r,i),o=(h-u)/(h-u+(f-m)),e.copy(i).addScaledVector(Ll,o);const p=1/(g+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(hs,a).addScaledVector(ds,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const yh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function lo(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Ot{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Jt.workingColorSpace){if(t=Vc(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=lo(a,r,t+1/3),this.g=lo(a,r,t),this.b=lo(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,i),this}setStyle(t,e=Ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ue){const n=yh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ui(t.r),this.g=ui(t.g),this.b=ui(t.b),this}copyLinearToSRGB(t){return this.r=ws(t.r),this.g=ws(t.g),this.b=ws(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ue){return Jt.fromWorkingColorSpace(Oe.copy(this),t),Math.round(ke(Oe.r*255,0,255))*65536+Math.round(ke(Oe.g*255,0,255))*256+Math.round(ke(Oe.b*255,0,255))}getHexString(t=Ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Oe.copy(this),e);const n=Oe.r,i=Oe.g,r=Oe.b,a=Math.max(n,i,r),o=Math.min(n,i,r);let c,l;const u=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=u<=.5?h/(a+o):h/(2-a-o),a){case n:c=(i-r)/h+(i<r?6:0);break;case i:c=(r-n)/h+2;break;case r:c=(n-i)/h+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Oe.copy(this),e),t.r=Oe.r,t.g=Oe.g,t.b=Oe.b,t}getStyle(t=Ue){Jt.fromWorkingColorSpace(Oe.copy(this),t);const e=Oe.r,n=Oe.g,i=Oe.b;return t!==Ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Dr);const n=fr(xi.h,Dr.h,e),i=fr(xi.s,Dr.s,e),r=fr(xi.l,Dr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Oe=new Ot;Ot.NAMES=yh;let kf=0;class On extends es{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Rn(),this.name="",this.blending=As,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sa,this.blendDst=Cs,this.blendEquation=ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=is,this.stencilZFail=is,this.stencilZPass=is,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==As&&(n.blending=this.blending),this.side!==Bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Sa&&(n.blendSrc=this.blendSrc),this.blendDst!==Cs&&(n.blendDst=this.blendDst),this.blendEquation!==ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ks&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_l&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==is&&(n.stencilFail=this.stencilFail),this.stencilZFail!==is&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==is&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(e){const r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qi extends On{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=th,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Se=new L,Ur=new Kt;class ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Tc,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ur.fromBufferAttribute(this,e),Ur.applyMatrix3(t),this.setXY(e,Ur.x,Ur.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix3(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyMatrix4(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.applyNormalMatrix(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Se.fromBufferAttribute(this,e),Se.transformDirection(t),this.setXYZ(e,Se.x,Se.y,Se.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Sn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Sn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Sn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Sn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Tc&&(t.usage=this.usage),t}}class Mh extends ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Sh extends ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ae extends ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let If=0;const cn=new Ut,uo=new xe,fs=new L,tn=new hi,Js=new hi,Re=new L;class Ne extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gh(t)?Sh:Mh)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return cn.makeRotationFromQuaternion(t),this.applyMatrix4(cn),this}rotateX(t){return cn.makeRotationX(t),this.applyMatrix4(cn),this}rotateY(t){return cn.makeRotationY(t),this.applyMatrix4(cn),this}rotateZ(t){return cn.makeRotationZ(t),this.applyMatrix4(cn),this}translate(t,e,n){return cn.makeTranslation(t,e,n),this.applyMatrix4(cn),this}scale(t,e,n){return cn.makeScale(t,e,n),this.applyMatrix4(cn),this}lookAt(t){return uo.lookAt(t),uo.updateMatrix(),this.applyMatrix4(uo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(fs).negate(),this.translate(fs.x,fs.y,fs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ae(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];tn.setFromBufferAttribute(r),this.morphTargetsRelative?(Re.addVectors(this.boundingBox.min,tn.min),this.boundingBox.expandByPoint(Re),Re.addVectors(this.boundingBox.max,tn.max),this.boundingBox.expandByPoint(Re)):(this.boundingBox.expandByPoint(tn.min),this.boundingBox.expandByPoint(tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Cn);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(tn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];Js.setFromBufferAttribute(o),this.morphTargetsRelative?(Re.addVectors(tn.min,Js.min),tn.expandByPoint(Re),Re.addVectors(tn.max,Js.max),tn.expandByPoint(Re)):(tn.expandByPoint(Js.min),tn.expandByPoint(Js.max))}tn.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Re.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Re));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)Re.fromBufferAttribute(o,l),c&&(fs.fromBufferAttribute(t,l),Re.add(fs)),i=Math.max(i,n.distanceToSquared(Re))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ve(new Float32Array(4*n.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let I=0;I<n.count;I++)o[I]=new L,c[I]=new L;const l=new L,u=new L,h=new L,d=new Kt,f=new Kt,m=new Kt,_=new L,g=new L;function p(I,E,S){l.fromBufferAttribute(n,I),u.fromBufferAttribute(n,E),h.fromBufferAttribute(n,S),d.fromBufferAttribute(r,I),f.fromBufferAttribute(r,E),m.fromBufferAttribute(r,S),u.sub(l),h.sub(l),f.sub(d),m.sub(d);const R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(R),g.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(R),o[I].add(_),o[E].add(_),o[S].add(_),c[I].add(g),c[E].add(g),c[S].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,E=x.length;I<E;++I){const S=x[I],R=S.start,P=S.count;for(let D=R,G=R+P;D<G;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const y=new L,v=new L,b=new L,w=new L;function C(I){b.fromBufferAttribute(i,I),w.copy(b);const E=o[I];y.copy(E),y.sub(b.multiplyScalar(b.dot(E))).normalize(),v.crossVectors(w,E);const R=v.dot(c[I])<0?-1:1;a.setXYZW(I,y.x,y.y,y.z,R)}for(let I=0,E=x.length;I<E;++I){const S=x[I],R=S.start,P=S.count;for(let D=R,G=R+P;D<G;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new L,r=new L,a=new L,o=new L,c=new L,l=new L,u=new L,h=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){const m=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Re.fromBufferAttribute(t,e),Re.normalize(),t.setXYZ(e,Re.x,Re.y,Re.z)}toNonIndexed(){function t(o,c){const l=o.array,u=o.itemSize,h=o.normalized,d=new l.constructor(c.length*u);let f=0,m=0;for(let _=0,g=c.length;_<g;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*u;for(let p=0;p<u;p++)d[m++]=l[f++]}return new ve(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ne,n=this.index.array,i=this.attributes;for(const o in i){const c=i[o],l=t(c,n);e.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let u=0,h=l.length;u<h;u++){const d=l[u],f=t(d,n);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],u=[];for(let h=0,d=l.length;h<d;h++){const f=l[h];u.push(f.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const u=i[l];this.setAttribute(l,u.clone(e))}const r=t.morphAttributes;for(const l in r){const u=[],h=r[l];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let l=0,u=a.length;l<u;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Dl=new Ut,Di=new Oa,Nr=new Cn,Ul=new L,zr=new L,Fr=new L,Or=new L,ho=new L,Br=new L,Nl=new L,Gr=new L;class fe extends xe{constructor(t=new Ne,e=new qi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const o=this.morphTargetInfluences;if(r&&o){Br.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const u=o[c],h=r[c];u!==0&&(ho.fromBufferAttribute(h,t),a?Br.addScaledVector(ho,u):Br.addScaledVector(ho.sub(e),u))}e.add(Br)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Nr.copy(n.boundingSphere),Nr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(Nr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(Nr,Ul)===null||Di.origin.distanceToSquared(Ul)>(t.far-t.near)**2))&&(Dl.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Dl),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let i;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,b=y;v<b;v+=3){const w=o.getX(v),C=o.getX(v+1),I=o.getX(v+2);i=Vr(this,p,t,n,l,u,h,w,C,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=o.getX(g),y=o.getX(g+1),v=o.getX(g+2);i=Vr(this,a,t,n,l,u,h,x,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,_=d.length;m<_;m++){const g=d[m],p=a[g.materialIndex],x=Math.max(g.start,f.start),y=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=x,b=y;v<b;v+=3){const w=v,C=v+1,I=v+2;i=Vr(this,p,t,n,l,u,h,w,C,I),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const m=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const x=g,y=g+1,v=g+2;i=Vr(this,a,t,n,l,u,h,x,y,v),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function Pf(s,t,e,n,i,r,a,o){let c;if(t.side===Ye?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===Bn,o),c===null)return null;Gr.copy(o),Gr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Gr);return l<e.near||l>e.far?null:{distance:l,point:Gr.clone(),object:s}}function Vr(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,zr),s.getVertexPosition(c,Fr),s.getVertexPosition(l,Or);const u=Pf(s,t,e,n,zr,Fr,Or,Nl);if(u){const h=new L;En.getBarycoord(Nl,zr,Fr,Or,h),i&&(u.uv=En.getInterpolatedAttribute(i,o,c,l,h,new Kt)),r&&(u.uv1=En.getInterpolatedAttribute(r,o,c,l,h,new Kt)),a&&(u.normal=En.getInterpolatedAttribute(a,o,c,l,h,new L),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:c,c:l,normal:new L,materialIndex:0};En.getNormal(zr,Fr,Or,d.normal),u.face=d,u.barycoord=h}return u}class Vs extends Ne{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};const o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],u=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ae(l,3)),this.setAttribute("normal",new Ae(u,3)),this.setAttribute("uv",new Ae(h,2));function m(_,g,p,x,y,v,b,w,C,I,E){const S=v/C,R=b/I,P=v/2,D=b/2,G=w/2,V=C+1,N=I+1;let Z=0,W=0;const it=new L;for(let ot=0;ot<N;ot++){const ct=ot*R-D;for(let Nt=0;Nt<V;Nt++){const Qt=Nt*S-P;it[_]=Qt*x,it[g]=ct*y,it[p]=G,l.push(it.x,it.y,it.z),it[_]=0,it[g]=0,it[p]=w>0?1:-1,u.push(it.x,it.y,it.z),h.push(Nt/C),h.push(1-ot/I),Z+=1}}for(let ot=0;ot<I;ot++)for(let ct=0;ct<C;ct++){const Nt=d+ct+V*ot,Qt=d+ct+V*(ot+1),$=d+(ct+1)+V*(ot+1),st=d+(ct+1)+V*ot;c.push(Nt,Qt,st),c.push(Qt,$,st),W+=6}o.addGroup(f,W,E),f+=W,d+=Z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vs(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function zs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function We(s){const t={};for(let e=0;e<s.length;e++){const n=zs(s[e]);for(const i in n)t[i]=n[i]}return t}function Lf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Eh(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}const Df={clone:zs,merge:We};var Uf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Nf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class $e extends On{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Uf,this.fragmentShader=Nf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=zs(t.uniforms),this.uniformsGroups=Lf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Hc extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ut,this.projectionMatrix=new Ut,this.projectionMatrixInverse=new Ut,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yi=new L,zl=new Kt,Fl=new Kt;class Xe extends Hc{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(dr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Us*2*Math.atan(Math.tan(dr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){yi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(yi.x,yi.y).multiplyScalar(-t/yi.z),yi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(yi.x,yi.y).multiplyScalar(-t/yi.z)}getViewSize(t,e){return this.getViewBounds(t,zl,Fl),e.subVectors(Fl,zl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(dr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ps=-90,ms=1;class zf extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Xe(ps,ms,t,e);i.layers=this.layers,this.add(i);const r=new Xe(ps,ms,t,e);r.layers=this.layers,this.add(r);const a=new Xe(ps,ms,t,e);a.layers=this.layers,this.add(a);const o=new Xe(ps,ms,t,e);o.layers=this.layers,this.add(o);const c=new Xe(ps,ms,t,e);c.layers=this.layers,this.add(c);const l=new Xe(ps,ms,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(const l of e)this.remove(l);if(t===ci)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ba)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,u]=this.children,h=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(h,d,f),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Th extends Le{constructor(t,e,n,i,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Is,super(t,e,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Ff extends Vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Th(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ie}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Vs(5,5,5),r=new $e({name:"CubemapFromEquirect",uniforms:zs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ye,blending:Ci});r.uniforms.tEquirect.value=e;const a=new fe(i,r),o=e.minFilter;return e.minFilter===Fn&&(e.minFilter=Ie),new zf(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}}const fo=new L,Of=new L,Bf=new Ht;class Hi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=fo.subVectors(n,e).cross(Of.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(fo),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||Bf.getNormalMatrix(t),i=this.coplanarPoint(fo).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ui=new Cn,Hr=new L;class Wc{constructor(t=new Hi,e=new Hi,n=new Hi,i=new Hi,r=new Hi,a=new Hi){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ci){const n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],u=i[5],h=i[6],d=i[7],f=i[8],m=i[9],_=i[10],g=i[11],p=i[12],x=i[13],y=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,g-f,v-p).normalize(),n[1].setComponents(c+r,d+l,g+f,v+p).normalize(),n[2].setComponents(c+a,d+u,g+m,v+x).normalize(),n[3].setComponents(c-a,d-u,g-m,v-x).normalize(),n[4].setComponents(c-o,d-h,g-_,v-y).normalize(),e===ci)n[5].setComponents(c+o,d+h,g+_,v+y).normalize();else if(e===ba)n[5].setComponents(o,h,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ui.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ui.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ui)}intersectsSprite(t){return Ui.center.set(0,0,0),Ui.radius=.7071067811865476,Ui.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ui)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Hr.x=i.normal.x>0?t.max.x:t.min.x,Hr.y=i.normal.y>0?t.max.y:t.min.y,Hr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Hr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ah(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function Gf(s){const t=new WeakMap;function e(o,c){const l=o.array,u=o.usage,h=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,u),o.onUploadCallback();let f;if(l instanceof Float32Array)f=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=s.SHORT;else if(l instanceof Uint32Array)f=s.UNSIGNED_INT;else if(l instanceof Int32Array)f=s.INT;else if(l instanceof Int8Array)f=s.BYTE;else if(l instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function n(o,c,l){const u=c.array,h=c.updateRanges;if(s.bindBuffer(l,o),h.length===0)s.bufferSubData(l,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],_=h[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++d,h[d]=_)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const _=h[f];s.bufferSubData(l,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}class Er extends Ne{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,h=t/o,d=e/c,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const x=p*d-a;for(let y=0;y<l;y++){const v=y*h-r;m.push(v,-x,0),_.push(0,0,1),g.push(y/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let x=0;x<o;x++){const y=x+l*p,v=x+l*(p+1),b=x+1+l*(p+1),w=x+1+l*p;f.push(y,v,w),f.push(v,b,w)}this.setIndex(f),this.setAttribute("position",new Ae(m,3)),this.setAttribute("normal",new Ae(_,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Er(t.width,t.height,t.widthSegments,t.heightSegments)}}var Vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hf=`#ifdef USE_ALPHAHASH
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
#endif`,Wf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Yf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qf=`#ifdef USE_AOMAP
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
#endif`,jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Zf=`#ifdef USE_BATCHING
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
#endif`,$f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,cp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,lp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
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
#endif`,hp=`#define PI 3.141592653589793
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
} // validated`,dp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_p=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vp="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Sp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tp=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Rp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,kp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ip=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#endif`,Dp=`#ifdef USE_ENVMAP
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
#endif`,Up=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Op=`PhysicalMaterial material;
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
#endif`,Bp=`struct PhysicalMaterial {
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
}`,Gp=`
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Wp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,Jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,um=`#ifdef USE_NORMALMAP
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
#endif`,hm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ym=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Em=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Am=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,wm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rm=`#ifdef USE_SKINNING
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
#endif`,Cm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,km=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Dm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ym=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Km=`#include <common>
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
}`,qm=`#if DEPTH_PACKING == 3200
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
}`,jm=`#define DISTANCE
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
}`,Zm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,o0=`#define NORMAL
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
}`,c0=`#define NORMAL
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
}`,l0=`#define PHONG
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
}`,u0=`#define PHONG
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
}`,h0=`#define STANDARD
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
}`,d0=`#define STANDARD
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
}`,f0=`#define TOON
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
}`,p0=`#define TOON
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
}`,m0=`uniform float size;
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,v0=`uniform vec3 color;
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
}`,x0=`uniform float rotation;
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
}`,y0=`uniform vec3 diffuse;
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
}`,Wt={alphahash_fragment:Vf,alphahash_pars_fragment:Hf,alphamap_fragment:Wf,alphamap_pars_fragment:Xf,alphatest_fragment:Yf,alphatest_pars_fragment:Kf,aomap_fragment:qf,aomap_pars_fragment:jf,batching_pars_vertex:Zf,batching_vertex:$f,begin_vertex:Jf,beginnormal_vertex:Qf,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:op,color_pars_fragment:cp,color_pars_vertex:lp,color_vertex:up,common:hp,cube_uv_reflection_fragment:dp,defaultnormal_vertex:fp,displacementmap_pars_vertex:pp,displacementmap_vertex:mp,emissivemap_fragment:gp,emissivemap_pars_fragment:_p,colorspace_fragment:vp,colorspace_pars_fragment:xp,envmap_fragment:yp,envmap_common_pars_fragment:Mp,envmap_pars_fragment:Sp,envmap_pars_vertex:Ep,envmap_physical_pars_fragment:Dp,envmap_vertex:Tp,fog_vertex:Ap,fog_pars_vertex:bp,fog_fragment:wp,fog_pars_fragment:Rp,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:kp,lights_lambert_fragment:Ip,lights_lambert_pars_fragment:Pp,lights_pars_begin:Lp,lights_toon_fragment:Up,lights_toon_pars_fragment:Np,lights_phong_fragment:zp,lights_phong_pars_fragment:Fp,lights_physical_fragment:Op,lights_physical_pars_fragment:Bp,lights_fragment_begin:Gp,lights_fragment_maps:Vp,lights_fragment_end:Hp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:Yp,logdepthbuf_vertex:Kp,map_fragment:qp,map_pars_fragment:jp,map_particle_fragment:Zp,map_particle_pars_fragment:$p,metalnessmap_fragment:Jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:tm,morphcolor_vertex:em,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:sm,normal_fragment_begin:rm,normal_fragment_maps:am,normal_pars_fragment:om,normal_pars_vertex:cm,normal_vertex:lm,normalmap_pars_fragment:um,clearcoat_normal_fragment_begin:hm,clearcoat_normal_fragment_maps:dm,clearcoat_pars_fragment:fm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:_m,project_vertex:vm,dithering_fragment:xm,dithering_pars_fragment:ym,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:Em,shadowmap_pars_vertex:Tm,shadowmap_vertex:Am,shadowmask_pars_fragment:bm,skinbase_vertex:wm,skinning_pars_vertex:Rm,skinning_vertex:Cm,skinnormal_vertex:km,specularmap_fragment:Im,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Dm,transmission_fragment:Um,transmission_pars_fragment:Nm,uv_pars_fragment:zm,uv_pars_vertex:Fm,uv_vertex:Om,worldpos_vertex:Bm,background_vert:Gm,background_frag:Vm,backgroundCube_vert:Hm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:Ym,depth_vert:Km,depth_frag:qm,distanceRGBA_vert:jm,distanceRGBA_frag:Zm,equirect_vert:$m,equirect_frag:Jm,linedashed_vert:Qm,linedashed_frag:t0,meshbasic_vert:e0,meshbasic_frag:n0,meshlambert_vert:i0,meshlambert_frag:s0,meshmatcap_vert:r0,meshmatcap_frag:a0,meshnormal_vert:o0,meshnormal_frag:c0,meshphong_vert:l0,meshphong_frag:u0,meshphysical_vert:h0,meshphysical_frag:d0,meshtoon_vert:f0,meshtoon_frag:p0,points_vert:m0,points_frag:g0,shadow_vert:_0,shadow_frag:v0,sprite_vert:x0,sprite_frag:y0},ut={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},Dn={basic:{uniforms:We([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.fog]),vertexShader:Wt.meshbasic_vert,fragmentShader:Wt.meshbasic_frag},lambert:{uniforms:We([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Wt.meshlambert_vert,fragmentShader:Wt.meshlambert_frag},phong:{uniforms:We([ut.common,ut.specularmap,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,ut.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Wt.meshphong_vert,fragmentShader:Wt.meshphong_frag},standard:{uniforms:We([ut.common,ut.envmap,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.roughnessmap,ut.metalnessmap,ut.fog,ut.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag},toon:{uniforms:We([ut.common,ut.aomap,ut.lightmap,ut.emissivemap,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.gradientmap,ut.fog,ut.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Wt.meshtoon_vert,fragmentShader:Wt.meshtoon_frag},matcap:{uniforms:We([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,ut.fog,{matcap:{value:null}}]),vertexShader:Wt.meshmatcap_vert,fragmentShader:Wt.meshmatcap_frag},points:{uniforms:We([ut.points,ut.fog]),vertexShader:Wt.points_vert,fragmentShader:Wt.points_frag},dashed:{uniforms:We([ut.common,ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Wt.linedashed_vert,fragmentShader:Wt.linedashed_frag},depth:{uniforms:We([ut.common,ut.displacementmap]),vertexShader:Wt.depth_vert,fragmentShader:Wt.depth_frag},normal:{uniforms:We([ut.common,ut.bumpmap,ut.normalmap,ut.displacementmap,{opacity:{value:1}}]),vertexShader:Wt.meshnormal_vert,fragmentShader:Wt.meshnormal_frag},sprite:{uniforms:We([ut.sprite,ut.fog]),vertexShader:Wt.sprite_vert,fragmentShader:Wt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Wt.background_vert,fragmentShader:Wt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Wt.backgroundCube_vert,fragmentShader:Wt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Wt.cube_vert,fragmentShader:Wt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Wt.equirect_vert,fragmentShader:Wt.equirect_frag},distanceRGBA:{uniforms:We([ut.common,ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Wt.distanceRGBA_vert,fragmentShader:Wt.distanceRGBA_frag},shadow:{uniforms:We([ut.lights,ut.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Wt.shadow_vert,fragmentShader:Wt.shadow_frag}};Dn.physical={uniforms:We([Dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Wt.meshphysical_vert,fragmentShader:Wt.meshphysical_frag};const Wr={r:0,b:0,g:0},Ni=new Hn,M0=new Ut;function S0(s,t,e,n,i,r,a){const o=new Ot(0);let c=r===!0?0:1,l,u,h=null,d=0,f=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?e:t).get(y)),y}function _(x){let y=!1;const v=m(x);v===null?p(o,c):v&&v.isColor&&(p(v,1),y=!0);const b=s.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(x,y){const v=m(y);v&&(v.isCubeTexture||v.mapping===za)?(u===void 0&&(u=new fe(new Vs(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:zs(Dn.backgroundCube.uniforms),vertexShader:Dn.backgroundCube.vertexShader,fragmentShader:Dn.backgroundCube.fragmentShader,side:Ye,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,w,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Ni.copy(y.backgroundRotation),Ni.x*=-1,Ni.y*=-1,Ni.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ni.y*=-1,Ni.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(M0.makeRotationFromEuler(Ni)),u.material.toneMapped=Jt.getTransfer(v.colorSpace)!==oe,(h!==v||d!==v.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new fe(new Er(2,2),new $e({name:"BackgroundMaterial",uniforms:zs(Dn.background.uniforms),vertexShader:Dn.background.vertexShader,fragmentShader:Dn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=Jt.getTransfer(v.colorSpace)!==oe,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,y){x.getRGB(Wr,Eh(s)),n.buffers.color.setClear(Wr.r,Wr.g,Wr.b,y,a)}return{getClearColor:function(){return o},setClearColor:function(x,y=1){o.set(x),c=y,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,p(o,c)},render:_,addToRenderList:g}}function E0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,a=!1;function o(S,R,P,D,G){let V=!1;const N=h(D,P,R);r!==N&&(r=N,l(r.object)),V=f(S,D,P,G),V&&m(S,D,P,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,v(S,R,P,D),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return s.createVertexArray()}function l(S){return s.bindVertexArray(S)}function u(S){return s.deleteVertexArray(S)}function h(S,R,P){const D=P.wireframe===!0;let G=n[S.id];G===void 0&&(G={},n[S.id]=G);let V=G[R.id];V===void 0&&(V={},G[R.id]=V);let N=V[D];return N===void 0&&(N=d(c()),V[D]=N),N}function d(S){const R=[],P=[],D=[];for(let G=0;G<e;G++)R[G]=0,P[G]=0,D[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:D,object:S,attributes:{},index:null}}function f(S,R,P,D){const G=r.attributes,V=R.attributes;let N=0;const Z=P.getAttributes();for(const W in Z)if(Z[W].location>=0){const ot=G[W];let ct=V[W];if(ct===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ct=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ct=S.instanceColor)),ot===void 0||ot.attribute!==ct||ct&&ot.data!==ct.data)return!0;N++}return r.attributesNum!==N||r.index!==D}function m(S,R,P,D){const G={},V=R.attributes;let N=0;const Z=P.getAttributes();for(const W in Z)if(Z[W].location>=0){let ot=V[W];ot===void 0&&(W==="instanceMatrix"&&S.instanceMatrix&&(ot=S.instanceMatrix),W==="instanceColor"&&S.instanceColor&&(ot=S.instanceColor));const ct={};ct.attribute=ot,ot&&ot.data&&(ct.data=ot.data),G[W]=ct,N++}r.attributes=G,r.attributesNum=N,r.index=D}function _(){const S=r.newAttributes;for(let R=0,P=S.length;R<P;R++)S[R]=0}function g(S){p(S,0)}function p(S,R){const P=r.newAttributes,D=r.enabledAttributes,G=r.attributeDivisors;P[S]=1,D[S]===0&&(s.enableVertexAttribArray(S),D[S]=1),G[S]!==R&&(s.vertexAttribDivisor(S,R),G[S]=R)}function x(){const S=r.newAttributes,R=r.enabledAttributes;for(let P=0,D=R.length;P<D;P++)R[P]!==S[P]&&(s.disableVertexAttribArray(P),R[P]=0)}function y(S,R,P,D,G,V,N){N===!0?s.vertexAttribIPointer(S,R,P,G,V):s.vertexAttribPointer(S,R,P,D,G,V)}function v(S,R,P,D){_();const G=D.attributes,V=P.getAttributes(),N=R.defaultAttributeValues;for(const Z in V){const W=V[Z];if(W.location>=0){let it=G[Z];if(it===void 0&&(Z==="instanceMatrix"&&S.instanceMatrix&&(it=S.instanceMatrix),Z==="instanceColor"&&S.instanceColor&&(it=S.instanceColor)),it!==void 0){const ot=it.normalized,ct=it.itemSize,Nt=t.get(it);if(Nt===void 0)continue;const Qt=Nt.buffer,$=Nt.type,st=Nt.bytesPerElement,J=$===s.INT||$===s.UNSIGNED_INT||it.gpuType===Dc;if(it.isInterleavedBufferAttribute){const nt=it.data,ht=nt.stride,Rt=it.offset;if(nt.isInstancedInterleavedBuffer){for(let Mt=0;Mt<W.locationSize;Mt++)p(W.location+Mt,nt.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<W.locationSize;Mt++)g(W.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let Mt=0;Mt<W.locationSize;Mt++)y(W.location+Mt,ct/W.locationSize,$,ot,ht*st,(Rt+ct/W.locationSize*Mt)*st,J)}else{if(it.isInstancedBufferAttribute){for(let nt=0;nt<W.locationSize;nt++)p(W.location+nt,it.meshPerAttribute);S.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let nt=0;nt<W.locationSize;nt++)g(W.location+nt);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let nt=0;nt<W.locationSize;nt++)y(W.location+nt,ct/W.locationSize,$,ot,ct*st,ct/W.locationSize*nt*st,J)}}else if(N!==void 0){const ot=N[Z];if(ot!==void 0)switch(ot.length){case 2:s.vertexAttrib2fv(W.location,ot);break;case 3:s.vertexAttrib3fv(W.location,ot);break;case 4:s.vertexAttrib4fv(W.location,ot);break;default:s.vertexAttrib1fv(W.location,ot)}}}}x()}function b(){I();for(const S in n){const R=n[S];for(const P in R){const D=R[P];for(const G in D)u(D[G].object),delete D[G];delete R[P]}delete n[S]}}function w(S){if(n[S.id]===void 0)return;const R=n[S.id];for(const P in R){const D=R[P];for(const G in D)u(D[G].object),delete D[G];delete R[P]}delete n[S.id]}function C(S){for(const R in n){const P=n[R];if(P[S.id]===void 0)continue;const D=P[S.id];for(const G in D)u(D[G].object),delete D[G];delete P[S.id]}}function I(){E(),a=!0,r!==i&&(r=i,l(r.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:I,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function T0(s,t,e){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,h){h!==0&&(s.drawArraysInstanced(n,l,u,h),e.update(u,n,h))}function o(l,u,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];e.update(f,n,1)}function c(l,u,h,d){if(h===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,l,0,u,0,d,0,h);let m=0;for(let _=0;_<h;_++)m+=u[_]*d[_];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function A0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(C){return!(C!==an&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const I=C===ts&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Gn&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==An&&!I)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);const h=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),b=m>0,w=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:x,maxVaryings:y,maxFragmentUniforms:v,vertexTextures:b,maxSamples:w}}function b0(s){const t=this;let e=null,n=0,i=!1,r=!1;const a=new Hi,o=new Ht,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){e=u(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,_=h.clipIntersection,g=h.clipShadows,p=s.get(h);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{const x=r?0:n,y=x*4;let v=p.clippingState||null;c.value=v,v=u(m,d,y,f);for(let b=0;b!==y;++b)v[b]=e[b];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(h,d,f,m){const _=h!==null?h.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const p=f+_*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,v=f;y!==_;++y,v+=4)a.copy(h[y]).applyMatrix4(x,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function w0(s){let t=new WeakMap;function e(a,o){return o===jo?a.mapping=Is:o===Zo&&(a.mapping=Ps),a}function n(a){if(a&&a.isTexture){const o=a.mapping;if(o===jo||o===Zo)if(t.has(a)){const c=t.get(a).texture;return e(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new Ff(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){const o=a.target;o.removeEventListener("dispose",i);const c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Ba extends Hc{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ss=4,Ol=[.125,.215,.35,.446,.526,.582],Yi=20,po=new Ba,Bl=new Ot;let mo=null,go=0,_o=0,vo=!1;const Wi=(1+Math.sqrt(5))/2,gs=1/Wi,Gl=[new L(-Wi,gs,0),new L(Wi,gs,0),new L(-gs,0,Wi),new L(gs,0,Wi),new L(0,Wi,-gs),new L(0,Wi,gs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Vl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(mo,go,_o),this._renderer.xr.enabled=vo,t.scissorTest=!1,Xr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Is||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),mo=this._renderer.getRenderTarget(),go=this._renderer.getActiveCubeFace(),_o=this._renderer.getActiveMipmapLevel(),vo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ie,minFilter:Ie,generateMipmaps:!1,type:ts,format:an,colorSpace:Ke,depthBuffer:!1},i=Hl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Hl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=R0(r)),this._blurMaterial=C0(r,t,e)}return i}_compileMaterial(t){const e=new fe(this._lodPlanes[0],t);this._renderer.compile(e,po)}_sceneToCubeUV(t,e,n,i){const o=new Xe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Bl),u.toneMapping=ki,u.autoClear=!1;const f=new qi({name:"PMREM.Background",side:Ye,depthWrite:!1,depthTest:!1}),m=new fe(new Vs,f);let _=!1;const g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,_=!0):(f.color.copy(Bl),_=!0);for(let p=0;p<6;p++){const x=p%3;x===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):x===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));const y=this._cubeSize;Xr(i,x*y,p>2?y:0,y,y),u.setRenderTarget(i),_&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Is||t.mapping===Ps;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wl());const r=i?this._cubemapMaterial:this._equirectMaterial,a=new fe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const c=this._cubeSize;Xr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,po)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Gl[(i-r-1)%Gl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new fe(this._lodPlanes[i],l),d=l.uniforms,f=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Yi-1),_=r/m,g=isFinite(r)?1+Math.floor(u*_):Yi;g>Yi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Yi}`);const p=[];let x=0;for(let C=0;C<Yi;++C){const I=C/_,E=Math.exp(-I*I/2);p.push(E),C===0?x+=E:C<g&&(x+=2*E)}for(let C=0;C<p.length;C++)p[C]=p[C]/x;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=m,d.mipInt.value=y-n;const v=this._sizeLods[i],b=3*v*(i>y-Ss?i-y+Ss:0),w=4*(this._cubeSize-v);Xr(e,b,w,3*v,2*v),c.setRenderTarget(e),c.render(h,po)}}function R0(s){const t=[],e=[],n=[];let i=s;const r=s-Ss+1+Ol.length;for(let a=0;a<r;a++){const o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Ss?c=Ol[a-s+Ss-1]:a===0&&(c=0),n.push(c);const l=1/(o-2),u=-l,h=1+l,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,_=3,g=2,p=1,x=new Float32Array(_*m*f),y=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let w=0;w<f;w++){const C=w%3*2/3-1,I=w>2?0:-1,E=[C,I,0,C+2/3,I,0,C+2/3,I+1,0,C,I,0,C+2/3,I+1,0,C,I+1,0];x.set(E,_*m*w),y.set(d,g*m*w);const S=[w,w,w,w,w,w];v.set(S,p*m*w)}const b=new Ne;b.setAttribute("position",new ve(x,_)),b.setAttribute("uv",new ve(y,g)),b.setAttribute("faceIndex",new ve(v,p)),t.push(b),i>Ss&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Hl(s,t,e){const n=new Vn(s,t,e);return n.texture.mapping=za,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Xr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function C0(s,t,e){const n=new Float32Array(Yi),i=new L(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:Yi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Wl(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Xl(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}function k0(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){const c=o.mapping,l=c===jo||c===Zo,u=c===Is||c===Ps;if(l||u){let h=t.get(o);const d=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Vl(s)),h=l?e.fromEquirectangular(o,h):e.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||u&&f&&i(f)?(e===null&&(e=new Vl(s)),h=l?e.fromEquirectangular(o):e.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,t.set(o,h),o.addEventListener("dispose",r),h.texture):null}}}return o}function i(o){let c=0;const l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){const c=o.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function I0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&lr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function P0(s,t,e,n){const i={},r=new WeakMap;function a(h){const d=h.target;d.index!==null&&t.remove(d.index);for(const m in d.attributes)t.remove(d.attributes[m]);for(const m in d.morphAttributes){const _=d.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)t.remove(_[g])}d.removeEventListener("dispose",a),delete i[d.id];const f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(h,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function c(h){const d=h.attributes;for(const m in d)t.update(d[m],s.ARRAY_BUFFER);const f=h.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)t.update(_[g],s.ARRAY_BUFFER)}}function l(h){const d=[],f=h.index,m=h.attributes.position;let _=0;if(f!==null){const x=f.array;_=f.version;for(let y=0,v=x.length;y<v;y+=3){const b=x[y+0],w=x[y+1],C=x[y+2];d.push(b,w,w,C,C,b)}}else if(m!==void 0){const x=m.array;_=m.version;for(let y=0,v=x.length/3-1;y<v;y+=3){const b=y+0,w=y+1,C=y+2;d.push(b,w,w,C,C,b)}}else return;const g=new(gh(d)?Sh:Mh)(d,1);g.version=_;const p=r.get(h);p&&t.remove(p),r.set(h,g)}function u(h){const d=r.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&l(h)}else l(h);return r.get(h)}return{get:o,update:c,getWireframeAttribute:u}}function L0(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){s.drawElements(n,f,r,d*a),e.update(f,n,1)}function l(d,f,m){m!==0&&(s.drawElementsInstanced(n,f,r,d*a,m),e.update(f,n,m))}function u(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,n,1)}function h(d,f,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,m);let p=0;for(let x=0;x<m;x++)p+=f[x]*_[x];e.update(p,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function D0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function U0(s,t,e){const n=new WeakMap,i=new Ft;function r(a,o,c){const l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(o);if(d===void 0||d.count!==h){let E=function(){C.dispose(),n.delete(o),o.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),m===!0&&(y=2),_===!0&&(y=3);let v=o.attributes.position.count*y,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const w=new Float32Array(v*b*4*h),C=new vh(w,v,b,h);C.type=An,C.needsUpdate=!0;const I=y*4;for(let S=0;S<h;S++){const R=g[S],P=p[S],D=x[S],G=v*b*4*S;for(let V=0;V<R.count;V++){const N=V*I;f===!0&&(i.fromBufferAttribute(R,V),w[G+N+0]=i.x,w[G+N+1]=i.y,w[G+N+2]=i.z,w[G+N+3]=0),m===!0&&(i.fromBufferAttribute(P,V),w[G+N+4]=i.x,w[G+N+5]=i.y,w[G+N+6]=i.z,w[G+N+7]=0),_===!0&&(i.fromBufferAttribute(D,V),w[G+N+8]=i.x,w[G+N+9]=i.y,w[G+N+10]=i.z,w[G+N+11]=D.itemSize===4?i.w:1)}}d={count:h,texture:C,size:new Kt(v,b)},n.set(o,d),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<l.length;_++)f+=l[_];const m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function N0(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,u=c.geometry,h=t.get(c,u);if(i.get(h)!==l&&(t.update(h),i.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return h}function a(){i=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}class Yc extends Le{constructor(t,e,n,i,r,a,o,c,l,u=bs){if(u!==bs&&u!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===bs&&(n=Qi),n===void 0&&u===Ds&&(n=Ls),super(null,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ve,this.minFilter=c!==void 0?c:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const bh=new Le,Yl=new Yc(1,1),wh=new vh,Rh=new Sf,Ch=new Th,Kl=[],ql=[],jl=new Float32Array(16),Zl=new Float32Array(9),$l=new Float32Array(4);function Hs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Kl[i];if(r===void 0&&(r=new Float32Array(i),Kl[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function be(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function we(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ga(s,t){let e=ql[t];e===void 0&&(e=new Int32Array(t),ql[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function z0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2fv(this.addr,t),we(e,t)}}function O0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;s.uniform3fv(this.addr,t),we(e,t)}}function B0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4fv(this.addr,t),we(e,t)}}function G0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;$l.set(n),s.uniformMatrix2fv(this.addr,!1,$l),we(e,n)}}function V0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;Zl.set(n),s.uniformMatrix3fv(this.addr,!1,Zl),we(e,n)}}function H0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),we(e,t)}else{if(be(e,n))return;jl.set(n),s.uniformMatrix4fv(this.addr,!1,jl),we(e,n)}}function W0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function X0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2iv(this.addr,t),we(e,t)}}function Y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3iv(this.addr,t),we(e,t)}}function K0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4iv(this.addr,t),we(e,t)}}function q0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function j0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;s.uniform2uiv(this.addr,t),we(e,t)}}function Z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;s.uniform3uiv(this.addr,t),we(e,t)}}function $0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;s.uniform4uiv(this.addr,t),we(e,t)}}function J0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Yl.compareFunction=mh,r=Yl):r=bh,e.setTexture2D(t||r,i)}function Q0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Rh,i)}function tg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Ch,i)}function eg(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||wh,i)}function ng(s){switch(s){case 5126:return z0;case 35664:return F0;case 35665:return O0;case 35666:return B0;case 35674:return G0;case 35675:return V0;case 35676:return H0;case 5124:case 35670:return W0;case 35667:case 35671:return X0;case 35668:case 35672:return Y0;case 35669:case 35673:return K0;case 5125:return q0;case 36294:return j0;case 36295:return Z0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return Q0;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return eg}}function ig(s,t){s.uniform1fv(this.addr,t)}function sg(s,t){const e=Hs(t,this.size,2);s.uniform2fv(this.addr,e)}function rg(s,t){const e=Hs(t,this.size,3);s.uniform3fv(this.addr,e)}function ag(s,t){const e=Hs(t,this.size,4);s.uniform4fv(this.addr,e)}function og(s,t){const e=Hs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function cg(s,t){const e=Hs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function lg(s,t){const e=Hs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function ug(s,t){s.uniform1iv(this.addr,t)}function hg(s,t){s.uniform2iv(this.addr,t)}function dg(s,t){s.uniform3iv(this.addr,t)}function fg(s,t){s.uniform4iv(this.addr,t)}function pg(s,t){s.uniform1uiv(this.addr,t)}function mg(s,t){s.uniform2uiv(this.addr,t)}function gg(s,t){s.uniform3uiv(this.addr,t)}function _g(s,t){s.uniform4uiv(this.addr,t)}function vg(s,t,e){const n=this.cache,i=t.length,r=Ga(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||bh,r[a])}function xg(s,t,e){const n=this.cache,i=t.length,r=Ga(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Rh,r[a])}function yg(s,t,e){const n=this.cache,i=t.length,r=Ga(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||Ch,r[a])}function Mg(s,t,e){const n=this.cache,i=t.length,r=Ga(e,i);be(n,r)||(s.uniform1iv(this.addr,r),we(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||wh,r[a])}function Sg(s){switch(s){case 5126:return ig;case 35664:return sg;case 35665:return rg;case 35666:return ag;case 35674:return og;case 35675:return cg;case 35676:return lg;case 5124:case 35670:return ug;case 35667:case 35671:return hg;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}class Eg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=ng(e.type)}}class Tg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Sg(e.type)}}class Ag{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,a=i.length;r!==a;++r){const o=i[r];o.setValue(t,e[o.id],n)}}}const xo=/(\w+)(\])?(\[|\.)?/g;function Jl(s,t){s.seq.push(t),s.map[t.id]=t}function bg(s,t,e){const n=s.name,i=n.length;for(xo.lastIndex=0;;){const r=xo.exec(n),a=xo.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Jl(e,l===void 0?new Eg(o,s,t):new Tg(o,s,t));break}else{let h=e.map[o];h===void 0&&(h=new Ag(o),Jl(e,h)),e=h}}}class ya{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);bg(r,a,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){const o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const a=t[i];a.id in e&&n.push(a)}return n}}function Ql(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const wg=37297;let Rg=0;function Cg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){const o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}const tu=new Ht;function kg(s){Jt._getMatrix(tu,Jt.workingColorSpace,s);const t=`mat3( ${tu.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(s)){case Fa:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function eu(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Cg(s.getShaderSource(t),a)}else return i}function Ig(s,t){const e=kg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Pg(s,t){let e;switch(t){case Cd:e="Linear";break;case kd:e="Reinhard";break;case Id:e="Cineon";break;case Pd:e="ACESFilmic";break;case Dd:e="AgX";break;case Ud:e="Neutral";break;case Ld:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Yr=new L;function Lg(){Jt.getLuminanceCoefficients(Yr);const s=Yr.x.toFixed(4),t=Yr.y.toFixed(4),e=Yr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Dg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ur).join(`
`)}function Ug(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ng(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),a=r.name;let o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function ur(s){return s!==""}function nu(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function iu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ac(s){return s.replace(zg,Og)}const Fg=new Map;function Og(s,t){let e=Wt[t];if(e===void 0){const n=Fg.get(t);if(n!==void 0)e=Wt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ac(e)}const Bg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function su(s){return s.replace(Bg,Gg)}function Gg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ru(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Vg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Lc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===dd?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ni&&(t="SHADOWMAP_TYPE_VSM"),t}function Hg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Is:case Ps:t="ENVMAP_TYPE_CUBE";break;case za:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Wg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Ps&&(t="ENVMAP_MODE_REFRACTION"),t}function Xg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case th:t="ENVMAP_BLENDING_MULTIPLY";break;case wd:t="ENVMAP_BLENDING_MIX";break;case Rd:t="ENVMAP_BLENDING_ADD";break}return t}function Yg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Kg(s,t,e,n){const i=s.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const c=Vg(e),l=Hg(e),u=Wg(e),h=Xg(e),d=Yg(e),f=Dg(e),m=Ug(r),_=i.createProgram();let g,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ur).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ur).join(`
`),p.length>0&&(p+=`
`)):(g=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ur).join(`
`),p=[ru(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ki?"#define TONE_MAPPING":"",e.toneMapping!==ki?Wt.tonemapping_pars_fragment:"",e.toneMapping!==ki?Pg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Wt.colorspace_pars_fragment,Ig("linearToOutputTexel",e.outputColorSpace),Lg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ur).join(`
`)),a=Ac(a),a=nu(a,e),a=iu(a,e),o=Ac(o),o=nu(o,e),o=iu(o,e),a=su(a),o=su(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Aa?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Aa?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=x+g+a,v=x+p+o,b=Ql(i,i.VERTEX_SHADER,y),w=Ql(i,i.FRAGMENT_SHADER,v);i.attachShader(_,b),i.attachShader(_,w),e.index0AttributeName!==void 0?i.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(_,0,"position"),i.linkProgram(_);function C(R){if(s.debug.checkShaderErrors){const P=i.getProgramInfoLog(_).trim(),D=i.getShaderInfoLog(b).trim(),G=i.getShaderInfoLog(w).trim();let V=!0,N=!0;if(i.getProgramParameter(_,i.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,_,b,w);else{const Z=eu(i,b,"vertex"),W=eu(i,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(_,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+P+`
`+Z+`
`+W)}else P!==""?console.warn("THREE.WebGLProgram: Program Info Log:",P):(D===""||G==="")&&(N=!1);N&&(R.diagnostics={runnable:V,programLog:P,vertexShader:{log:D,prefix:g},fragmentShader:{log:G,prefix:p}})}i.deleteShader(b),i.deleteShader(w),I=new ya(i,_),E=Ng(i,_)}let I;this.getUniforms=function(){return I===void 0&&C(this),I};let E;this.getAttributes=function(){return E===void 0&&C(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=i.getProgramParameter(_,wg)),S},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Rg++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=w,this}let qg=0;class jg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Zg(t),e.set(t,n)),n}}class Zg{constructor(t){this.id=qg++,this.code=t,this.usedTimes=0}}function $g(s,t,e,n,i,r,a){const o=new xh,c=new jg,l=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function g(E,S,R,P,D){const G=P.fog,V=D.geometry,N=E.isMeshStandardMaterial?P.environment:null,Z=(E.isMeshStandardMaterial?e:t).get(E.envMap||N),W=Z&&Z.mapping===za?Z.image.height:null,it=m[E.type];E.precision!==null&&(f=i.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ot=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ct=ot!==void 0?ot.length:0;let Nt=0;V.morphAttributes.position!==void 0&&(Nt=1),V.morphAttributes.normal!==void 0&&(Nt=2),V.morphAttributes.color!==void 0&&(Nt=3);let Qt,$,st,J;if(it){const re=Dn[it];Qt=re.vertexShader,$=re.fragmentShader}else Qt=E.vertexShader,$=E.fragmentShader,c.update(E),st=c.getVertexShaderID(E),J=c.getFragmentShaderID(E);const nt=s.getRenderTarget(),ht=s.state.buffers.depth.getReversed(),Rt=D.isInstancedMesh===!0,Mt=D.isBatchedMesh===!0,Xt=!!E.map,St=!!E.matcap,Bt=!!Z,U=!!E.aoMap,Ee=!!E.lightMap,Yt=!!E.bumpMap,qt=!!E.normalMap,Pt=!!E.displacementMap,se=!!E.emissiveMap,kt=!!E.metalnessMap,k=!!E.roughnessMap,T=E.anisotropy>0,H=E.clearcoat>0,z=E.dispersion>0,K=E.iridescence>0,X=E.sheen>0,xt=E.transmission>0,at=T&&!!E.anisotropyMap,Q=H&&!!E.clearcoatMap,lt=H&&!!E.clearcoatNormalMap,tt=H&&!!E.clearcoatRoughnessMap,ft=K&&!!E.iridescenceMap,Tt=K&&!!E.iridescenceThicknessMap,Lt=X&&!!E.sheenColorMap,mt=X&&!!E.sheenRoughnessMap,Et=!!E.specularMap,It=!!E.specularColorMap,Zt=!!E.specularIntensityMap,F=xt&&!!E.transmissionMap,pt=xt&&!!E.thicknessMap,j=!!E.gradientMap,et=!!E.alphaMap,vt=E.alphaTest>0,gt=!!E.alphaHash,Gt=!!E.extensions;let ye=ki;E.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(ye=s.toneMapping);const ze={shaderID:it,shaderType:E.type,shaderName:E.name,vertexShader:Qt,fragmentShader:$,defines:E.defines,customVertexShaderID:st,customFragmentShaderID:J,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:Mt,batchingColor:Mt&&D._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&D.instanceColor!==null,instancingMorph:Rt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:nt===null?s.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:Ke,alphaToCoverage:!!E.alphaToCoverage,map:Xt,matcap:St,envMap:Bt,envMapMode:Bt&&Z.mapping,envMapCubeUVHeight:W,aoMap:U,lightMap:Ee,bumpMap:Yt,normalMap:qt,displacementMap:d&&Pt,emissiveMap:se,normalMapObjectSpace:qt&&E.normalMapType===Hd,normalMapTangentSpace:qt&&E.normalMapType===ph,metalnessMap:kt,roughnessMap:k,anisotropy:T,anisotropyMap:at,clearcoat:H,clearcoatMap:Q,clearcoatNormalMap:lt,clearcoatRoughnessMap:tt,dispersion:z,iridescence:K,iridescenceMap:ft,iridescenceThicknessMap:Tt,sheen:X,sheenColorMap:Lt,sheenRoughnessMap:mt,specularMap:Et,specularColorMap:It,specularIntensityMap:Zt,transmission:xt,transmissionMap:F,thicknessMap:pt,gradientMap:j,opaque:E.transparent===!1&&E.blending===As&&E.alphaToCoverage===!1,alphaMap:et,alphaTest:vt,alphaHash:gt,combine:E.combine,mapUv:Xt&&_(E.map.channel),aoMapUv:U&&_(E.aoMap.channel),lightMapUv:Ee&&_(E.lightMap.channel),bumpMapUv:Yt&&_(E.bumpMap.channel),normalMapUv:qt&&_(E.normalMap.channel),displacementMapUv:Pt&&_(E.displacementMap.channel),emissiveMapUv:se&&_(E.emissiveMap.channel),metalnessMapUv:kt&&_(E.metalnessMap.channel),roughnessMapUv:k&&_(E.roughnessMap.channel),anisotropyMapUv:at&&_(E.anisotropyMap.channel),clearcoatMapUv:Q&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:lt&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:ft&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:mt&&_(E.sheenRoughnessMap.channel),specularMapUv:Et&&_(E.specularMap.channel),specularColorMapUv:It&&_(E.specularColorMap.channel),specularIntensityMapUv:Zt&&_(E.specularIntensityMap.channel),transmissionMapUv:F&&_(E.transmissionMap.channel),thicknessMapUv:pt&&_(E.thicknessMap.channel),alphaMapUv:et&&_(E.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(qt||T),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!V.attributes.uv&&(Xt||et),fog:!!G,useFog:E.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:E.flatShading===!0,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ht,skinning:D.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:Nt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:Xt&&E.map.isVideoTexture===!0&&Jt.getTransfer(E.map.colorSpace)===oe,decodeVideoTextureEmissive:se&&E.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(E.emissiveMap.colorSpace)===oe,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Mn,flipSided:E.side===Ye,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Gt&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&E.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return ze.vertexUv1s=l.has(1),ze.vertexUv2s=l.has(2),ze.vertexUv3s=l.has(3),l.clear(),ze}function p(E){const S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(const R in E.defines)S.push(R),S.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(x(S,E),y(S,E),S.push(s.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function x(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function y(E,S){o.disableAll(),S.supportsVertexTextures&&o.enable(0),S.instancing&&o.enable(1),S.instancingColor&&o.enable(2),S.instancingMorph&&o.enable(3),S.matcap&&o.enable(4),S.envMap&&o.enable(5),S.normalMapObjectSpace&&o.enable(6),S.normalMapTangentSpace&&o.enable(7),S.clearcoat&&o.enable(8),S.iridescence&&o.enable(9),S.alphaTest&&o.enable(10),S.vertexColors&&o.enable(11),S.vertexAlphas&&o.enable(12),S.vertexUv1s&&o.enable(13),S.vertexUv2s&&o.enable(14),S.vertexUv3s&&o.enable(15),S.vertexTangents&&o.enable(16),S.anisotropy&&o.enable(17),S.alphaHash&&o.enable(18),S.batching&&o.enable(19),S.dispersion&&o.enable(20),S.batchingColor&&o.enable(21),E.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reverseDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),E.push(o.mask)}function v(E){const S=m[E.type];let R;if(S){const P=Dn[S];R=Df.clone(P.uniforms)}else R=E.uniforms;return R}function b(E,S){let R;for(let P=0,D=u.length;P<D;P++){const G=u[P];if(G.cacheKey===S){R=G,++R.usedTimes;break}}return R===void 0&&(R=new Kg(s,S,E,r),u.push(R)),R}function w(E){if(--E.usedTimes===0){const S=u.indexOf(E);u[S]=u[u.length-1],u.pop(),E.destroy()}}function C(E){c.remove(E)}function I(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:b,releaseProgram:w,releaseShaderCache:C,programs:u,dispose:I}}function Jg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Qg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function au(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ou(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(h,d,f,m,_,g){let p=s[t];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:_,group:g},s[t]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=h.renderOrder,p.z=_,p.group=g),t++,p}function o(h,d,f,m,_,g){const p=a(h,d,f,m,_,g);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):e.push(p)}function c(h,d,f,m,_,g){const p=a(h,d,f,m,_,g);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):e.unshift(p)}function l(h,d){e.length>1&&e.sort(h||Qg),n.length>1&&n.sort(d||au),i.length>1&&i.sort(d||au)}function u(){for(let h=t,d=s.length;h<d;h++){const f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:l}}function t_(){let s=new WeakMap;function t(n,i){const r=s.get(n);let a;return r===void 0?(a=new ou,s.set(n,[a])):i>=r.length?(a=new ou,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function e_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ot};break;case"SpotLight":e={position:new L,direction:new L,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function n_(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let i_=0;function s_(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function r_(s){const t=new e_,e=n_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new L);const i=new L,r=new Ut,a=new Ut;function o(l){let u=0,h=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,x=0,y=0,v=0,b=0,w=0,C=0;l.sort(s_);for(let E=0,S=l.length;E<S;E++){const R=l[E],P=R.color,D=R.intensity,G=R.distance,V=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=P.r*D,h+=P.g*D,d+=P.b*D;else if(R.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(R.sh.coefficients[N],D);C++}else if(R.isDirectionalLight){const N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const Z=R.shadow,W=e.get(R);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.directionalShadow[f]=W,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=R.shadow.matrix,x++}n.directional[f]=N,f++}else if(R.isSpotLight){const N=t.get(R);N.position.setFromMatrixPosition(R.matrixWorld),N.color.copy(P).multiplyScalar(D),N.distance=G,N.coneCos=Math.cos(R.angle),N.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),N.decay=R.decay,n.spot[_]=N;const Z=R.shadow;if(R.map&&(n.spotLightMap[b]=R.map,b++,Z.updateMatrices(R),R.castShadow&&w++),n.spotLightMatrix[_]=Z.matrix,R.castShadow){const W=e.get(R);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,n.spotShadow[_]=W,n.spotShadowMap[_]=V,v++}_++}else if(R.isRectAreaLight){const N=t.get(R);N.color.copy(P).multiplyScalar(D),N.halfWidth.set(R.width*.5,0,0),N.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=N,g++}else if(R.isPointLight){const N=t.get(R);if(N.color.copy(R.color).multiplyScalar(R.intensity),N.distance=R.distance,N.decay=R.decay,R.castShadow){const Z=R.shadow,W=e.get(R);W.shadowIntensity=Z.intensity,W.shadowBias=Z.bias,W.shadowNormalBias=Z.normalBias,W.shadowRadius=Z.radius,W.shadowMapSize=Z.mapSize,W.shadowCameraNear=Z.camera.near,W.shadowCameraFar=Z.camera.far,n.pointShadow[m]=W,n.pointShadowMap[m]=V,n.pointShadowMatrix[m]=R.shadow.matrix,y++}n.point[m]=N,m++}else if(R.isHemisphereLight){const N=t.get(R);N.skyColor.copy(R.color).multiplyScalar(D),N.groundColor.copy(R.groundColor).multiplyScalar(D),n.hemi[p]=N,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ut.LTC_FLOAT_1,n.rectAreaLTC2=ut.LTC_FLOAT_2):(n.rectAreaLTC1=ut.LTC_HALF_1,n.rectAreaLTC2=ut.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==f||I.pointLength!==m||I.spotLength!==_||I.rectAreaLength!==g||I.hemiLength!==p||I.numDirectionalShadows!==x||I.numPointShadows!==y||I.numSpotShadows!==v||I.numSpotMaps!==b||I.numLightProbes!==C)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=v+b-w,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=w,n.numLightProbes=C,I.directionalLength=f,I.pointLength=m,I.spotLength=_,I.rectAreaLength=g,I.hemiLength=p,I.numDirectionalShadows=x,I.numPointShadows=y,I.numSpotShadows=v,I.numSpotMaps=b,I.numLightProbes=C,n.version=i_++)}function c(l,u){let h=0,d=0,f=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,x=l.length;p<x;p++){const y=l[p];if(y.isDirectionalLight){const v=n.directional[h];v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),h++}else if(y.isSpotLight){const v=n.spot[f];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(y.matrixWorld),i.setFromMatrixPosition(y.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(y.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(y.width*.5,0,0),v.halfHeight.set(0,y.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(y.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(y.matrixWorld),v.position.applyMatrix4(g),d++}else if(y.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(y.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:c,state:n}}function cu(s){const t=new r_(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function a_(s){let t=new WeakMap;function e(i,r=0){const a=t.get(i);let o;return a===void 0?(o=new cu(s),t.set(i,[o])):r>=a.length?(o=new cu(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}class o_ extends On{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class c_ extends On{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const l_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,u_=`uniform sampler2D shadow_pass;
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
}`;function h_(s,t,e){let n=new Wc;const i=new Kt,r=new Kt,a=new Ft,o=new o_({depthPacking:Vd}),c=new c_,l={},u=e.maxTextureSize,h={[Bn]:Ye,[Ye]:Bn,[Mn]:Mn},d=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:l_,fragmentShader:u_}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Ne;m.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new fe(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Lc;let p=this.type;this.render=function(w,C,I){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const E=s.getRenderTarget(),S=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),P=s.state;P.setBlending(Ci),P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const D=p!==ni&&this.type===ni,G=p===ni&&this.type!==ni;for(let V=0,N=w.length;V<N;V++){const Z=w[V],W=Z.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;i.copy(W.mapSize);const it=W.getFrameExtents();if(i.multiply(it),r.copy(W.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/it.x),i.x=r.x*it.x,W.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/it.y),i.y=r.y*it.y,W.mapSize.y=r.y)),W.map===null||D===!0||G===!0){const ct=this.type!==ni?{minFilter:Ve,magFilter:Ve}:{};W.map!==null&&W.map.dispose(),W.map=new Vn(i.x,i.y,ct),W.map.texture.name=Z.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const ot=W.getViewportCount();for(let ct=0;ct<ot;ct++){const Nt=W.getViewport(ct);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),P.viewport(a),W.updateMatrices(Z,ct),n=W.getFrustum(),v(C,I,W.camera,Z,this.type)}W.isPointLightShadow!==!0&&this.type===ni&&x(W,I),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(E,S,R)};function x(w,C){const I=t.update(_);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Vn(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(C,null,I,d,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(C,null,I,f,_,null)}function y(w,C,I,E){let S=null;const R=I.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(R!==void 0)S=R;else if(S=I.isPointLight===!0?c:o,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const P=S.uuid,D=C.uuid;let G=l[P];G===void 0&&(G={},l[P]=G);let V=G[D];V===void 0&&(V=S.clone(),G[D]=V,C.addEventListener("dispose",b)),S=V}if(S.visible=C.visible,S.wireframe=C.wireframe,E===ni?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:h[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,I.isPointLight===!0&&S.isMeshDistanceMaterial===!0){const P=s.properties.get(S);P.light=I}return S}function v(w,C,I,E,S){if(w.visible===!1)return;if(w.layers.test(C.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&S===ni)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,w.matrixWorld);const D=t.update(w),G=w.material;if(Array.isArray(G)){const V=D.groups;for(let N=0,Z=V.length;N<Z;N++){const W=V[N],it=G[W.materialIndex];if(it&&it.visible){const ot=y(w,it,E,S);w.onBeforeShadow(s,w,C,I,D,ot,W),s.renderBufferDirect(I,null,D,ot,w,W),w.onAfterShadow(s,w,C,I,D,ot,W)}}}else if(G.visible){const V=y(w,G,E,S);w.onBeforeShadow(s,w,C,I,D,V,null),s.renderBufferDirect(I,null,D,V,w,null),w.onAfterShadow(s,w,C,I,D,V,null)}}const P=w.children;for(let D=0,G=P.length;D<G;D++)v(P[D],C,I,E,S)}function b(w){w.target.removeEventListener("dispose",b);for(const I in l){const E=l[I],S=w.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}const d_={[Vo]:Ho,[Wo]:Ko,[Xo]:qo,[ks]:Yo,[Ho]:Vo,[Ko]:Wo,[qo]:Xo,[Yo]:ks};function f_(s,t){function e(){let F=!1;const pt=new Ft;let j=null;const et=new Ft(0,0,0,0);return{setMask:function(vt){j!==vt&&!F&&(s.colorMask(vt,vt,vt,vt),j=vt)},setLocked:function(vt){F=vt},setClear:function(vt,gt,Gt,ye,ze){ze===!0&&(vt*=ye,gt*=ye,Gt*=ye),pt.set(vt,gt,Gt,ye),et.equals(pt)===!1&&(s.clearColor(vt,gt,Gt,ye),et.copy(pt))},reset:function(){F=!1,j=null,et.set(-1,0,0,0)}}}function n(){let F=!1,pt=!1,j=null,et=null,vt=null;return{setReversed:function(gt){if(pt!==gt){const Gt=t.get("EXT_clip_control");pt?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);const ye=vt;vt=null,this.setClear(ye)}pt=gt},getReversed:function(){return pt},setTest:function(gt){gt?nt(s.DEPTH_TEST):ht(s.DEPTH_TEST)},setMask:function(gt){j!==gt&&!F&&(s.depthMask(gt),j=gt)},setFunc:function(gt){if(pt&&(gt=d_[gt]),et!==gt){switch(gt){case Vo:s.depthFunc(s.NEVER);break;case Ho:s.depthFunc(s.ALWAYS);break;case Wo:s.depthFunc(s.LESS);break;case ks:s.depthFunc(s.LEQUAL);break;case Xo:s.depthFunc(s.EQUAL);break;case Yo:s.depthFunc(s.GEQUAL);break;case Ko:s.depthFunc(s.GREATER);break;case qo:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}et=gt}},setLocked:function(gt){F=gt},setClear:function(gt){vt!==gt&&(pt&&(gt=1-gt),s.clearDepth(gt),vt=gt)},reset:function(){F=!1,j=null,et=null,vt=null,pt=!1}}}function i(){let F=!1,pt=null,j=null,et=null,vt=null,gt=null,Gt=null,ye=null,ze=null;return{setTest:function(re){F||(re?nt(s.STENCIL_TEST):ht(s.STENCIL_TEST))},setMask:function(re){pt!==re&&!F&&(s.stencilMask(re),pt=re)},setFunc:function(re,pn,Kn){(j!==re||et!==pn||vt!==Kn)&&(s.stencilFunc(re,pn,Kn),j=re,et=pn,vt=Kn)},setOp:function(re,pn,Kn){(gt!==re||Gt!==pn||ye!==Kn)&&(s.stencilOp(re,pn,Kn),gt=re,Gt=pn,ye=Kn)},setLocked:function(re){F=re},setClear:function(re){ze!==re&&(s.clearStencil(re),ze=re)},reset:function(){F=!1,pt=null,j=null,et=null,vt=null,gt=null,Gt=null,ye=null,ze=null}}}const r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap;let u={},h={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,y=null,v=null,b=null,w=null,C=new Ot(0,0,0),I=0,E=!1,S=null,R=null,P=null,D=null,G=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let N=!1,Z=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(W)[1]),N=Z>=1):W.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),N=Z>=2);let it=null,ot={};const ct=s.getParameter(s.SCISSOR_BOX),Nt=s.getParameter(s.VIEWPORT),Qt=new Ft().fromArray(ct),$=new Ft().fromArray(Nt);function st(F,pt,j,et){const vt=new Uint8Array(4),gt=s.createTexture();s.bindTexture(F,gt),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Gt=0;Gt<j;Gt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(pt,0,s.RGBA,1,1,et,0,s.RGBA,s.UNSIGNED_BYTE,vt):s.texImage2D(pt+Gt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,vt);return gt}const J={};J[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),J[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),J[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),nt(s.DEPTH_TEST),a.setFunc(ks),Yt(!1),qt(dl),nt(s.CULL_FACE),U(Ci);function nt(F){u[F]!==!0&&(s.enable(F),u[F]=!0)}function ht(F){u[F]!==!1&&(s.disable(F),u[F]=!1)}function Rt(F,pt){return h[F]!==pt?(s.bindFramebuffer(F,pt),h[F]=pt,F===s.DRAW_FRAMEBUFFER&&(h[s.FRAMEBUFFER]=pt),F===s.FRAMEBUFFER&&(h[s.DRAW_FRAMEBUFFER]=pt),!0):!1}function Mt(F,pt){let j=f,et=!1;if(F){j=d.get(pt),j===void 0&&(j=[],d.set(pt,j));const vt=F.textures;if(j.length!==vt.length||j[0]!==s.COLOR_ATTACHMENT0){for(let gt=0,Gt=vt.length;gt<Gt;gt++)j[gt]=s.COLOR_ATTACHMENT0+gt;j.length=vt.length,et=!0}}else j[0]!==s.BACK&&(j[0]=s.BACK,et=!0);et&&s.drawBuffers(j)}function Xt(F){return m!==F?(s.useProgram(F),m=F,!0):!1}const St={[ri]:s.FUNC_ADD,[fd]:s.FUNC_SUBTRACT,[Qu]:s.FUNC_REVERSE_SUBTRACT};St[pd]=s.MIN,St[md]=s.MAX;const Bt={[fa]:s.ZERO,[bi]:s.ONE,[gd]:s.SRC_COLOR,[Sa]:s.SRC_ALPHA,[Sd]:s.SRC_ALPHA_SATURATE,[yd]:s.DST_COLOR,[vd]:s.DST_ALPHA,[_d]:s.ONE_MINUS_SRC_COLOR,[Cs]:s.ONE_MINUS_SRC_ALPHA,[Md]:s.ONE_MINUS_DST_COLOR,[xd]:s.ONE_MINUS_DST_ALPHA,[Ed]:s.CONSTANT_COLOR,[Td]:s.ONE_MINUS_CONSTANT_COLOR,[Ad]:s.CONSTANT_ALPHA,[bd]:s.ONE_MINUS_CONSTANT_ALPHA};function U(F,pt,j,et,vt,gt,Gt,ye,ze,re){if(F===Ci){_===!0&&(ht(s.BLEND),_=!1);return}if(_===!1&&(nt(s.BLEND),_=!0),F!==Na){if(F!==g||re!==E){if((p!==ri||v!==ri)&&(s.blendEquation(s.FUNC_ADD),p=ri,v=ri),re)switch(F){case As:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fl:s.blendFunc(s.ONE,s.ONE);break;case pl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ml:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case As:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case fl:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case pl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ml:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,y=null,b=null,w=null,C.set(0,0,0),I=0,g=F,E=re}return}vt=vt||pt,gt=gt||j,Gt=Gt||et,(pt!==p||vt!==v)&&(s.blendEquationSeparate(St[pt],St[vt]),p=pt,v=vt),(j!==x||et!==y||gt!==b||Gt!==w)&&(s.blendFuncSeparate(Bt[j],Bt[et],Bt[gt],Bt[Gt]),x=j,y=et,b=gt,w=Gt),(ye.equals(C)===!1||ze!==I)&&(s.blendColor(ye.r,ye.g,ye.b,ze),C.copy(ye),I=ze),g=F,E=!1}function Ee(F,pt){F.side===Mn?ht(s.CULL_FACE):nt(s.CULL_FACE);let j=F.side===Ye;pt&&(j=!j),Yt(j),F.blending===As&&F.transparent===!1?U(Ci):U(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);const et=F.stencilWrite;o.setTest(et),et&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),se(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?nt(s.SAMPLE_ALPHA_TO_COVERAGE):ht(s.SAMPLE_ALPHA_TO_COVERAGE)}function Yt(F){S!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),S=F)}function qt(F){F!==ud?(nt(s.CULL_FACE),F!==R&&(F===dl?s.cullFace(s.BACK):F===hd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ht(s.CULL_FACE),R=F}function Pt(F){F!==P&&(N&&s.lineWidth(F),P=F)}function se(F,pt,j){F?(nt(s.POLYGON_OFFSET_FILL),(D!==pt||G!==j)&&(s.polygonOffset(pt,j),D=pt,G=j)):ht(s.POLYGON_OFFSET_FILL)}function kt(F){F?nt(s.SCISSOR_TEST):ht(s.SCISSOR_TEST)}function k(F){F===void 0&&(F=s.TEXTURE0+V-1),it!==F&&(s.activeTexture(F),it=F)}function T(F,pt,j){j===void 0&&(it===null?j=s.TEXTURE0+V-1:j=it);let et=ot[j];et===void 0&&(et={type:void 0,texture:void 0},ot[j]=et),(et.type!==F||et.texture!==pt)&&(it!==j&&(s.activeTexture(j),it=j),s.bindTexture(F,pt||J[F]),et.type=F,et.texture=pt)}function H(){const F=ot[it];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function z(){try{s.compressedTexImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{s.texSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function at(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Q(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{s.texStorage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{s.texStorage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ft(){try{s.texImage2D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{s.texImage3D.apply(s,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Lt(F){Qt.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),Qt.copy(F))}function mt(F){$.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),$.copy(F))}function Et(F,pt){let j=l.get(pt);j===void 0&&(j=new WeakMap,l.set(pt,j));let et=j.get(F);et===void 0&&(et=s.getUniformBlockIndex(pt,F.name),j.set(F,et))}function It(F,pt){const et=l.get(pt).get(F);c.get(pt)!==et&&(s.uniformBlockBinding(pt,et,F.__bindingPointIndex),c.set(pt,et))}function Zt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},it=null,ot={},h={},d=new WeakMap,f=[],m=null,_=!1,g=null,p=null,x=null,y=null,v=null,b=null,w=null,C=new Ot(0,0,0),I=0,E=!1,S=null,R=null,P=null,D=null,G=null,Qt.set(0,0,s.canvas.width,s.canvas.height),$.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:nt,disable:ht,bindFramebuffer:Rt,drawBuffers:Mt,useProgram:Xt,setBlending:U,setMaterial:Ee,setFlipSided:Yt,setCullFace:qt,setLineWidth:Pt,setPolygonOffset:se,setScissorTest:kt,activeTexture:k,bindTexture:T,unbindTexture:H,compressedTexImage2D:z,compressedTexImage3D:K,texImage2D:ft,texImage3D:Tt,updateUBOMapping:Et,uniformBlockBinding:It,texStorage2D:lt,texStorage3D:tt,texSubImage2D:X,texSubImage3D:xt,compressedTexSubImage2D:at,compressedTexSubImage3D:Q,scissor:Lt,viewport:mt,reset:Zt}}function lu(s,t,e,n){const i=p_(n);switch(e){case ah:return s*t;case ch:return s*t;case lh:return s*t*2;case zc:return s*t/i.components*i.byteLength;case Fc:return s*t/i.components*i.byteLength;case uh:return s*t*2/i.components*i.byteLength;case Oc:return s*t*2/i.components*i.byteLength;case oh:return s*t*3/i.components*i.byteLength;case an:return s*t*4/i.components*i.byteLength;case Bc:return s*t*4/i.components*i.byteLength;case ma:case ga:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case _a:case va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Jo:case tc:return Math.max(s,16)*Math.max(t,8)/4;case $o:case Qo:return Math.max(s,8)*Math.max(t,8)/2;case ec:case nc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case ic:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sc:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case rc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case ac:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case oc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case cc:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case lc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case uc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case hc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case dc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case fc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case pc:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case mc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case gc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case xa:case vc:case xc:return Math.ceil(s/4)*Math.ceil(t/4)*16;case hh:case yc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Mc:case Sc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function p_(s){switch(s){case Gn:case ih:return{byteLength:1,components:1};case gr:case sh:case ts:return{byteLength:2,components:1};case Uc:case Nc:return{byteLength:2,components:4};case Qi:case Dc:case An:return{byteLength:4,components:1};case rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function m_(s,t,e,n,i,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Kt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(k,T){return f?new OffscreenCanvas(k,T):yr("canvas")}function _(k,T,H){let z=1;const K=kt(k);if((K.width>H||K.height>H)&&(z=H/Math.max(K.width,K.height)),z<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){const X=Math.floor(z*K.width),xt=Math.floor(z*K.height);h===void 0&&(h=m(X,xt));const at=T?m(X,xt):h;return at.width=X,at.height=xt,at.getContext("2d").drawImage(k,0,0,X,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+xt+")."),at}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),k;return k}function g(k){return k.generateMipmaps}function p(k){s.generateMipmap(k)}function x(k){return k.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?s.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(k,T,H,z,K=!1){if(k!==null){if(s[k]!==void 0)return s[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let X=T;if(T===s.RED&&(H===s.FLOAT&&(X=s.R32F),H===s.HALF_FLOAT&&(X=s.R16F),H===s.UNSIGNED_BYTE&&(X=s.R8)),T===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.R8UI),H===s.UNSIGNED_SHORT&&(X=s.R16UI),H===s.UNSIGNED_INT&&(X=s.R32UI),H===s.BYTE&&(X=s.R8I),H===s.SHORT&&(X=s.R16I),H===s.INT&&(X=s.R32I)),T===s.RG&&(H===s.FLOAT&&(X=s.RG32F),H===s.HALF_FLOAT&&(X=s.RG16F),H===s.UNSIGNED_BYTE&&(X=s.RG8)),T===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.RG8UI),H===s.UNSIGNED_SHORT&&(X=s.RG16UI),H===s.UNSIGNED_INT&&(X=s.RG32UI),H===s.BYTE&&(X=s.RG8I),H===s.SHORT&&(X=s.RG16I),H===s.INT&&(X=s.RG32I)),T===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.RGB8UI),H===s.UNSIGNED_SHORT&&(X=s.RGB16UI),H===s.UNSIGNED_INT&&(X=s.RGB32UI),H===s.BYTE&&(X=s.RGB8I),H===s.SHORT&&(X=s.RGB16I),H===s.INT&&(X=s.RGB32I)),T===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),H===s.UNSIGNED_INT&&(X=s.RGBA32UI),H===s.BYTE&&(X=s.RGBA8I),H===s.SHORT&&(X=s.RGBA16I),H===s.INT&&(X=s.RGBA32I)),T===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),T===s.RGBA){const xt=K?Fa:Jt.getTransfer(z);H===s.FLOAT&&(X=s.RGBA32F),H===s.HALF_FLOAT&&(X=s.RGBA16F),H===s.UNSIGNED_BYTE&&(X=xt===oe?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function v(k,T){let H;return k?T===null||T===Qi||T===Ls?H=s.DEPTH24_STENCIL8:T===An?H=s.DEPTH32F_STENCIL8:T===gr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Qi||T===Ls?H=s.DEPTH_COMPONENT24:T===An?H=s.DEPTH_COMPONENT32F:T===gr&&(H=s.DEPTH_COMPONENT16),H}function b(k,T){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==Ve&&k.minFilter!==Ie?Math.log2(Math.max(T.width,T.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?T.mipmaps.length:1}function w(k){const T=k.target;T.removeEventListener("dispose",w),I(T),T.isVideoTexture&&u.delete(T)}function C(k){const T=k.target;T.removeEventListener("dispose",C),S(T)}function I(k){const T=n.get(k);if(T.__webglInit===void 0)return;const H=k.source,z=d.get(H);if(z){const K=z[T.__cacheKey];K.usedTimes--,K.usedTimes===0&&E(k),Object.keys(z).length===0&&d.delete(H)}n.remove(k)}function E(k){const T=n.get(k);s.deleteTexture(T.__webglTexture);const H=k.source,z=d.get(H);delete z[T.__cacheKey],a.memory.textures--}function S(k){const T=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let z=0;z<6;z++){if(Array.isArray(T.__webglFramebuffer[z]))for(let K=0;K<T.__webglFramebuffer[z].length;K++)s.deleteFramebuffer(T.__webglFramebuffer[z][K]);else s.deleteFramebuffer(T.__webglFramebuffer[z]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[z])}else{if(Array.isArray(T.__webglFramebuffer))for(let z=0;z<T.__webglFramebuffer.length;z++)s.deleteFramebuffer(T.__webglFramebuffer[z]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let z=0;z<T.__webglColorRenderbuffer.length;z++)T.__webglColorRenderbuffer[z]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[z]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const H=k.textures;for(let z=0,K=H.length;z<K;z++){const X=n.get(H[z]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(H[z])}n.remove(k)}let R=0;function P(){R=0}function D(){const k=R;return k>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+i.maxTextures),R+=1,k}function G(k){const T=[];return T.push(k.wrapS),T.push(k.wrapT),T.push(k.wrapR||0),T.push(k.magFilter),T.push(k.minFilter),T.push(k.anisotropy),T.push(k.internalFormat),T.push(k.format),T.push(k.type),T.push(k.generateMipmaps),T.push(k.premultiplyAlpha),T.push(k.flipY),T.push(k.unpackAlignment),T.push(k.colorSpace),T.join()}function V(k,T){const H=n.get(k);if(k.isVideoTexture&&Pt(k),k.isRenderTargetTexture===!1&&k.version>0&&H.__version!==k.version){const z=k.image;if(z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{$(H,k,T);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+T)}function N(k,T){const H=n.get(k);if(k.version>0&&H.__version!==k.version){$(H,k,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+T)}function Z(k,T){const H=n.get(k);if(k.version>0&&H.__version!==k.version){$(H,k,T);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+T)}function W(k,T){const H=n.get(k);if(k.version>0&&H.__version!==k.version){st(H,k,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+T)}const it={[Ji]:s.REPEAT,[oi]:s.CLAMP_TO_EDGE,[Ea]:s.MIRRORED_REPEAT},ot={[Ve]:s.NEAREST,[nh]:s.NEAREST_MIPMAP_NEAREST,[cr]:s.NEAREST_MIPMAP_LINEAR,[Ie]:s.LINEAR,[pa]:s.LINEAR_MIPMAP_NEAREST,[Fn]:s.LINEAR_MIPMAP_LINEAR},ct={[Wd]:s.NEVER,[Zd]:s.ALWAYS,[Xd]:s.LESS,[mh]:s.LEQUAL,[Yd]:s.EQUAL,[jd]:s.GEQUAL,[Kd]:s.GREATER,[qd]:s.NOTEQUAL};function Nt(k,T){if(T.type===An&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ie||T.magFilter===pa||T.magFilter===cr||T.magFilter===Fn||T.minFilter===Ie||T.minFilter===pa||T.minFilter===cr||T.minFilter===Fn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(k,s.TEXTURE_WRAP_S,it[T.wrapS]),s.texParameteri(k,s.TEXTURE_WRAP_T,it[T.wrapT]),(k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY)&&s.texParameteri(k,s.TEXTURE_WRAP_R,it[T.wrapR]),s.texParameteri(k,s.TEXTURE_MAG_FILTER,ot[T.magFilter]),s.texParameteri(k,s.TEXTURE_MIN_FILTER,ot[T.minFilter]),T.compareFunction&&(s.texParameteri(k,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(k,s.TEXTURE_COMPARE_FUNC,ct[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Ve||T.minFilter!==cr&&T.minFilter!==Fn||T.type===An&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(k,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function Qt(k,T){let H=!1;k.__webglInit===void 0&&(k.__webglInit=!0,T.addEventListener("dispose",w));const z=T.source;let K=d.get(z);K===void 0&&(K={},d.set(z,K));const X=G(T);if(X!==k.__cacheKey){K[X]===void 0&&(K[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,H=!0),K[X].usedTimes++;const xt=K[k.__cacheKey];xt!==void 0&&(K[k.__cacheKey].usedTimes--,xt.usedTimes===0&&E(T)),k.__cacheKey=X,k.__webglTexture=K[X].texture}return H}function $(k,T,H){let z=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(z=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(z=s.TEXTURE_3D);const K=Qt(k,T),X=T.source;e.bindTexture(z,k.__webglTexture,s.TEXTURE0+H);const xt=n.get(X);if(X.version!==xt.__version||K===!0){e.activeTexture(s.TEXTURE0+H);const at=Jt.getPrimaries(Jt.workingColorSpace),Q=T.colorSpace===zn?null:Jt.getPrimaries(T.colorSpace),lt=T.colorSpace===zn||at===Q?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let tt=_(T.image,!1,i.maxTextureSize);tt=se(T,tt);const ft=r.convert(T.format,T.colorSpace),Tt=r.convert(T.type);let Lt=y(T.internalFormat,ft,Tt,T.colorSpace,T.isVideoTexture);Nt(z,T);let mt;const Et=T.mipmaps,It=T.isVideoTexture!==!0,Zt=xt.__version===void 0||K===!0,F=X.dataReady,pt=b(T,tt);if(T.isDepthTexture)Lt=v(T.format===Ds,T.type),Zt&&(It?e.texStorage2D(s.TEXTURE_2D,1,Lt,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Lt,tt.width,tt.height,0,ft,Tt,null));else if(T.isDataTexture)if(Et.length>0){It&&Zt&&e.texStorage2D(s.TEXTURE_2D,pt,Lt,Et[0].width,Et[0].height);for(let j=0,et=Et.length;j<et;j++)mt=Et[j],It?F&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,mt.width,mt.height,ft,Tt,mt.data):e.texImage2D(s.TEXTURE_2D,j,Lt,mt.width,mt.height,0,ft,Tt,mt.data);T.generateMipmaps=!1}else It?(Zt&&e.texStorage2D(s.TEXTURE_2D,pt,Lt,tt.width,tt.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,ft,Tt,tt.data)):e.texImage2D(s.TEXTURE_2D,0,Lt,tt.width,tt.height,0,ft,Tt,tt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){It&&Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Lt,Et[0].width,Et[0].height,tt.depth);for(let j=0,et=Et.length;j<et;j++)if(mt=Et[j],T.format!==an)if(ft!==null)if(It){if(F)if(T.layerUpdates.size>0){const vt=lu(mt.width,mt.height,T.format,T.type);for(const gt of T.layerUpdates){const Gt=mt.data.subarray(gt*vt/mt.data.BYTES_PER_ELEMENT,(gt+1)*vt/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,gt,mt.width,mt.height,1,ft,Gt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,tt.depth,ft,mt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,j,Lt,mt.width,mt.height,tt.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,j,0,0,0,mt.width,mt.height,tt.depth,ft,Tt,mt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,j,Lt,mt.width,mt.height,tt.depth,0,ft,Tt,mt.data)}else{It&&Zt&&e.texStorage2D(s.TEXTURE_2D,pt,Lt,Et[0].width,Et[0].height);for(let j=0,et=Et.length;j<et;j++)mt=Et[j],T.format!==an?ft!==null?It?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,j,0,0,mt.width,mt.height,ft,mt.data):e.compressedTexImage2D(s.TEXTURE_2D,j,Lt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?F&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,mt.width,mt.height,ft,Tt,mt.data):e.texImage2D(s.TEXTURE_2D,j,Lt,mt.width,mt.height,0,ft,Tt,mt.data)}else if(T.isDataArrayTexture)if(It){if(Zt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,pt,Lt,tt.width,tt.height,tt.depth),F)if(T.layerUpdates.size>0){const j=lu(tt.width,tt.height,T.format,T.type);for(const et of T.layerUpdates){const vt=tt.data.subarray(et*j/tt.data.BYTES_PER_ELEMENT,(et+1)*j/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,et,tt.width,tt.height,1,ft,Tt,vt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,ft,Tt,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Lt,tt.width,tt.height,tt.depth,0,ft,Tt,tt.data);else if(T.isData3DTexture)It?(Zt&&e.texStorage3D(s.TEXTURE_3D,pt,Lt,tt.width,tt.height,tt.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,ft,Tt,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Lt,tt.width,tt.height,tt.depth,0,ft,Tt,tt.data);else if(T.isFramebufferTexture){if(Zt)if(It)e.texStorage2D(s.TEXTURE_2D,pt,Lt,tt.width,tt.height);else{let j=tt.width,et=tt.height;for(let vt=0;vt<pt;vt++)e.texImage2D(s.TEXTURE_2D,vt,Lt,j,et,0,ft,Tt,null),j>>=1,et>>=1}}else if(Et.length>0){if(It&&Zt){const j=kt(Et[0]);e.texStorage2D(s.TEXTURE_2D,pt,Lt,j.width,j.height)}for(let j=0,et=Et.length;j<et;j++)mt=Et[j],It?F&&e.texSubImage2D(s.TEXTURE_2D,j,0,0,ft,Tt,mt):e.texImage2D(s.TEXTURE_2D,j,Lt,ft,Tt,mt);T.generateMipmaps=!1}else if(It){if(Zt){const j=kt(tt);e.texStorage2D(s.TEXTURE_2D,pt,Lt,j.width,j.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft,Tt,tt)}else e.texImage2D(s.TEXTURE_2D,0,Lt,ft,Tt,tt);g(T)&&p(z),xt.__version=X.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function st(k,T,H){if(T.image.length!==6)return;const z=Qt(k,T),K=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,k.__webglTexture,s.TEXTURE0+H);const X=n.get(K);if(K.version!==X.__version||z===!0){e.activeTexture(s.TEXTURE0+H);const xt=Jt.getPrimaries(Jt.workingColorSpace),at=T.colorSpace===zn?null:Jt.getPrimaries(T.colorSpace),Q=T.colorSpace===zn||xt===at?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);const lt=T.isCompressedTexture||T.image[0].isCompressedTexture,tt=T.image[0]&&T.image[0].isDataTexture,ft=[];for(let et=0;et<6;et++)!lt&&!tt?ft[et]=_(T.image[et],!0,i.maxCubemapSize):ft[et]=tt?T.image[et].image:T.image[et],ft[et]=se(T,ft[et]);const Tt=ft[0],Lt=r.convert(T.format,T.colorSpace),mt=r.convert(T.type),Et=y(T.internalFormat,Lt,mt,T.colorSpace),It=T.isVideoTexture!==!0,Zt=X.__version===void 0||z===!0,F=K.dataReady;let pt=b(T,Tt);Nt(s.TEXTURE_CUBE_MAP,T);let j;if(lt){It&&Zt&&e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Et,Tt.width,Tt.height);for(let et=0;et<6;et++){j=ft[et].mipmaps;for(let vt=0;vt<j.length;vt++){const gt=j[vt];T.format!==an?Lt!==null?It?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,gt.width,gt.height,Lt,gt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,Et,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,0,0,gt.width,gt.height,Lt,mt,gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt,Et,gt.width,gt.height,0,Lt,mt,gt.data)}}}else{if(j=T.mipmaps,It&&Zt){j.length>0&&pt++;const et=kt(ft[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,pt,Et,et.width,et.height)}for(let et=0;et<6;et++)if(tt){It?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,ft[et].width,ft[et].height,Lt,mt,ft[et].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Et,ft[et].width,ft[et].height,0,Lt,mt,ft[et].data);for(let vt=0;vt<j.length;vt++){const Gt=j[vt].image[et].image;It?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,Gt.width,Gt.height,Lt,mt,Gt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,Et,Gt.width,Gt.height,0,Lt,mt,Gt.data)}}else{It?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Lt,mt,ft[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Et,Lt,mt,ft[et]);for(let vt=0;vt<j.length;vt++){const gt=j[vt];It?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,0,0,Lt,mt,gt.image[et]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+et,vt+1,Et,Lt,mt,gt.image[et])}}}g(T)&&p(s.TEXTURE_CUBE_MAP),X.__version=K.version,T.onUpdate&&T.onUpdate(T)}k.__version=T.version}function J(k,T,H,z,K,X){const xt=r.convert(H.format,H.colorSpace),at=r.convert(H.type),Q=y(H.internalFormat,xt,at,H.colorSpace),lt=n.get(T),tt=n.get(H);if(tt.__renderTarget=T,!lt.__hasExternalTextures){const ft=Math.max(1,T.width>>X),Tt=Math.max(1,T.height>>X);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,X,Q,ft,Tt,T.depth,0,xt,at,null):e.texImage2D(K,X,Q,ft,Tt,0,xt,at,null)}e.bindFramebuffer(s.FRAMEBUFFER,k),qt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,z,K,tt.__webglTexture,0,Yt(T)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,z,K,tt.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function nt(k,T,H){if(s.bindRenderbuffer(s.RENDERBUFFER,k),T.depthBuffer){const z=T.depthTexture,K=z&&z.isDepthTexture?z.type:null,X=v(T.stencilBuffer,K),xt=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=Yt(T);qt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,at,X,T.width,T.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,at,X,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,X,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,k)}else{const z=T.textures;for(let K=0;K<z.length;K++){const X=z[K],xt=r.convert(X.format,X.colorSpace),at=r.convert(X.type),Q=y(X.internalFormat,xt,at,X.colorSpace),lt=Yt(T);H&&qt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,Q,T.width,T.height):qt(T)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,Q,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Q,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ht(k,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,k),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const z=n.get(T.depthTexture);z.__renderTarget=T,(!z.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),V(T.depthTexture,0);const K=z.__webglTexture,X=Yt(T);if(T.depthTexture.format===bs)qt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(T.depthTexture.format===Ds)qt(T)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Rt(k){const T=n.get(k),H=k.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==k.depthTexture){const z=k.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),z){const K=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,z.removeEventListener("dispose",K)};z.addEventListener("dispose",K),T.__depthDisposeCallback=K}T.__boundDepthTexture=z}if(k.depthTexture&&!T.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");ht(T.__webglFramebuffer,k)}else if(H){T.__webglDepthbuffer=[];for(let z=0;z<6;z++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[z]),T.__webglDepthbuffer[z]===void 0)T.__webglDepthbuffer[z]=s.createRenderbuffer(),nt(T.__webglDepthbuffer[z],k,!1);else{const K=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=T.__webglDepthbuffer[z];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,X)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),nt(T.__webglDepthbuffer,k,!1);else{const z=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,z,s.RENDERBUFFER,K)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(k,T,H){const z=n.get(k);T!==void 0&&J(z.__webglFramebuffer,k,k.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&Rt(k)}function Xt(k){const T=k.texture,H=n.get(k),z=n.get(T);k.addEventListener("dispose",C);const K=k.textures,X=k.isWebGLCubeRenderTarget===!0,xt=K.length>1;if(xt||(z.__webglTexture===void 0&&(z.__webglTexture=s.createTexture()),z.__version=T.version,a.memory.textures++),X){H.__webglFramebuffer=[];for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer[at]=[];for(let Q=0;Q<T.mipmaps.length;Q++)H.__webglFramebuffer[at][Q]=s.createFramebuffer()}else H.__webglFramebuffer[at]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){H.__webglFramebuffer=[];for(let at=0;at<T.mipmaps.length;at++)H.__webglFramebuffer[at]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(xt)for(let at=0,Q=K.length;at<Q;at++){const lt=n.get(K[at]);lt.__webglTexture===void 0&&(lt.__webglTexture=s.createTexture(),a.memory.textures++)}if(k.samples>0&&qt(k)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let at=0;at<K.length;at++){const Q=K[at];H.__webglColorRenderbuffer[at]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[at]);const lt=r.convert(Q.format,Q.colorSpace),tt=r.convert(Q.type),ft=y(Q.internalFormat,lt,tt,Q.colorSpace,k.isXRRenderTarget===!0),Tt=Yt(k);s.renderbufferStorageMultisample(s.RENDERBUFFER,Tt,ft,k.width,k.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+at,s.RENDERBUFFER,H.__webglColorRenderbuffer[at])}s.bindRenderbuffer(s.RENDERBUFFER,null),k.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),nt(H.__webglDepthRenderbuffer,k,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,z.__webglTexture),Nt(s.TEXTURE_CUBE_MAP,T);for(let at=0;at<6;at++)if(T.mipmaps&&T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)J(H.__webglFramebuffer[at][Q],k,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Q);else J(H.__webglFramebuffer[at],k,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(T)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let at=0,Q=K.length;at<Q;at++){const lt=K[at],tt=n.get(lt);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),Nt(s.TEXTURE_2D,lt),J(H.__webglFramebuffer,k,lt,s.COLOR_ATTACHMENT0+at,s.TEXTURE_2D,0),g(lt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let at=s.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(at=k.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(at,z.__webglTexture),Nt(at,T),T.mipmaps&&T.mipmaps.length>0)for(let Q=0;Q<T.mipmaps.length;Q++)J(H.__webglFramebuffer[Q],k,T,s.COLOR_ATTACHMENT0,at,Q);else J(H.__webglFramebuffer,k,T,s.COLOR_ATTACHMENT0,at,0);g(T)&&p(at),e.unbindTexture()}k.depthBuffer&&Rt(k)}function St(k){const T=k.textures;for(let H=0,z=T.length;H<z;H++){const K=T[H];if(g(K)){const X=x(k),xt=n.get(K).__webglTexture;e.bindTexture(X,xt),p(X),e.unbindTexture()}}}const Bt=[],U=[];function Ee(k){if(k.samples>0){if(qt(k)===!1){const T=k.textures,H=k.width,z=k.height;let K=s.COLOR_BUFFER_BIT;const X=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=n.get(k),at=T.length>1;if(at)for(let Q=0;Q<T.length;Q++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let Q=0;Q<T.length;Q++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),at){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[Q]);const lt=n.get(T[Q]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,lt,0)}s.blitFramebuffer(0,0,H,z,0,0,H,z,K,s.NEAREST),c===!0&&(Bt.length=0,U.length=0,Bt.push(s.COLOR_ATTACHMENT0+Q),k.depthBuffer&&k.resolveDepthBuffer===!1&&(Bt.push(X),U.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Bt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),at)for(let Q=0;Q<T.length;Q++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.RENDERBUFFER,xt.__webglColorRenderbuffer[Q]);const lt=n.get(T[Q]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Q,s.TEXTURE_2D,lt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&c){const T=k.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function Yt(k){return Math.min(i.maxSamples,k.samples)}function qt(k){const T=n.get(k);return k.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Pt(k){const T=a.render.frame;u.get(k)!==T&&(u.set(k,T),k.update())}function se(k,T){const H=k.colorSpace,z=k.format,K=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||H!==Ke&&H!==zn&&(Jt.getTransfer(H)===oe?(z!==an||K!==Gn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),T}function kt(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(l.width=k.naturalWidth||k.width,l.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(l.width=k.displayWidth,l.height=k.displayHeight):(l.width=k.width,l.height=k.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=P,this.setTexture2D=V,this.setTexture2DArray=N,this.setTexture3D=Z,this.setTextureCube=W,this.rebindTextures=Mt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=St,this.updateMultisampleRenderTarget=Ee,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=J,this.useMultisampledRTT=qt}function g_(s,t){function e(n,i=zn){let r;const a=Jt.getTransfer(i);if(n===Gn)return s.UNSIGNED_BYTE;if(n===Uc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===rh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===ih)return s.BYTE;if(n===sh)return s.SHORT;if(n===gr)return s.UNSIGNED_SHORT;if(n===Dc)return s.INT;if(n===Qi)return s.UNSIGNED_INT;if(n===An)return s.FLOAT;if(n===ts)return s.HALF_FLOAT;if(n===ah)return s.ALPHA;if(n===oh)return s.RGB;if(n===an)return s.RGBA;if(n===ch)return s.LUMINANCE;if(n===lh)return s.LUMINANCE_ALPHA;if(n===bs)return s.DEPTH_COMPONENT;if(n===Ds)return s.DEPTH_STENCIL;if(n===zc)return s.RED;if(n===Fc)return s.RED_INTEGER;if(n===uh)return s.RG;if(n===Oc)return s.RG_INTEGER;if(n===Bc)return s.RGBA_INTEGER;if(n===ma||n===ga||n===_a||n===va)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ma)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ga)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===_a)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===va)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$o||n===Jo||n===Qo||n===tc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===$o)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Jo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===tc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ec||n===nc||n===ic)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ec||n===nc)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ic)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sc||n===rc||n===ac||n===oc||n===cc||n===lc||n===uc||n===hc||n===dc||n===fc||n===pc||n===mc||n===gc||n===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===rc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ac)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===oc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===cc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===lc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===hc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===dc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===fc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gc)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===xa||n===vc||n===xc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===xa)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===hh||n===yc||n===Mc||n===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===xa)return r.COMPRESSED_RED_RGTC1_EXT;if(n===yc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ls?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class __ extends Xe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ge extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const v_={type:"move"};class yo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ge,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ge,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ge,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),p=this._getHandJoint(l,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(v_)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ge;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const x_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,y_=`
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

}`;class M_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Le,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new $e({vertexShader:x_,fragmentShader:y_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new fe(new Er(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class S_ extends es{constructor(t,e){super();const n=this;let i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,h=null,d=null,f=null,m=null;const _=new M_,g=e.getContextAttributes();let p=null,x=null;const y=[],v=[],b=new Kt;let w=null;const C=new Xe;C.viewport=new Ft;const I=new Xe;I.viewport=new Ft;const E=[C,I],S=new __;let R=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let st=y[$];return st===void 0&&(st=new yo,y[$]=st),st.getTargetRaySpace()},this.getControllerGrip=function($){let st=y[$];return st===void 0&&(st=new yo,y[$]=st),st.getGripSpace()},this.getHand=function($){let st=y[$];return st===void 0&&(st=new yo,y[$]=st),st.getHandSpace()};function D($){const st=v.indexOf($.inputSource);if(st===-1)return;const J=y[st];J!==void 0&&(J.update($.inputSource,$.frame,l||a),J.dispatchEvent({type:$.type,data:$.inputSource}))}function G(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",G),i.removeEventListener("inputsourceschange",V);for(let $=0;$<y.length;$++){const st=v[$];st!==null&&(v[$]=null,y[$].disconnect(st))}R=null,P=null,_.reset(),t.setRenderTarget(p),f=null,d=null,h=null,i=null,x=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(w),t.setSize(b.width,b.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function($){l=$},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function($){if(i=$,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",G),i.addEventListener("inputsourceschange",V),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(b),i.renderState.layers===void 0){const st={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Vn(f.framebufferWidth,f.framebufferHeight,{format:an,type:Gn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,J=null,nt=null;g.depth&&(nt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?Ds:bs,J=g.stencil?Ls:Qi);const ht={colorFormat:e.RGBA8,depthFormat:nt,scaleFactor:r};h=new XRWebGLBinding(i,e),d=h.createProjectionLayer(ht),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Vn(d.textureWidth,d.textureHeight,{format:an,type:Gn,depthTexture:new Yc(d.textureWidth,d.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function V($){for(let st=0;st<$.removed.length;st++){const J=$.removed[st],nt=v.indexOf(J);nt>=0&&(v[nt]=null,y[nt].disconnect(J))}for(let st=0;st<$.added.length;st++){const J=$.added[st];let nt=v.indexOf(J);if(nt===-1){for(let Rt=0;Rt<y.length;Rt++)if(Rt>=v.length){v.push(J),nt=Rt;break}else if(v[Rt]===null){v[Rt]=J,nt=Rt;break}if(nt===-1)break}const ht=y[nt];ht&&ht.connect(J)}}const N=new L,Z=new L;function W($,st,J){N.setFromMatrixPosition(st.matrixWorld),Z.setFromMatrixPosition(J.matrixWorld);const nt=N.distanceTo(Z),ht=st.projectionMatrix.elements,Rt=J.projectionMatrix.elements,Mt=ht[14]/(ht[10]-1),Xt=ht[14]/(ht[10]+1),St=(ht[9]+1)/ht[5],Bt=(ht[9]-1)/ht[5],U=(ht[8]-1)/ht[0],Ee=(Rt[8]+1)/Rt[0],Yt=Mt*U,qt=Mt*Ee,Pt=nt/(-U+Ee),se=Pt*-U;if(st.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(se),$.translateZ(Pt),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert(),ht[10]===-1)$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const kt=Mt+Pt,k=Xt+Pt,T=Yt-se,H=qt+(nt-se),z=St*Xt/k*kt,K=Bt*Xt/k*kt;$.projectionMatrix.makePerspective(T,H,z,K,kt,k),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}}function it($,st){st===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(st.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(i===null)return;let st=$.near,J=$.far;_.texture!==null&&(_.depthNear>0&&(st=_.depthNear),_.depthFar>0&&(J=_.depthFar)),S.near=I.near=C.near=st,S.far=I.far=C.far=J,(R!==S.near||P!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),R=S.near,P=S.far),C.layers.mask=$.layers.mask|2,I.layers.mask=$.layers.mask|4,S.layers.mask=C.layers.mask|I.layers.mask;const nt=$.parent,ht=S.cameras;it(S,nt);for(let Rt=0;Rt<ht.length;Rt++)it(ht[Rt],nt);ht.length===2?W(S,C,I):S.projectionMatrix.copy(C.projectionMatrix),ot($,S,nt)};function ot($,st,J){J===null?$.matrix.copy(st.matrixWorld):($.matrix.copy(J.matrixWorld),$.matrix.invert(),$.matrix.multiply(st.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(st.projectionMatrix),$.projectionMatrixInverse.copy(st.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Us*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function($){c=$,d!==null&&(d.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(S)};let ct=null;function Nt($,st){if(u=st.getViewerPose(l||a),m=st,u!==null){const J=u.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let nt=!1;J.length!==S.cameras.length&&(S.cameras.length=0,nt=!0);for(let Rt=0;Rt<J.length;Rt++){const Mt=J[Rt];let Xt=null;if(f!==null)Xt=f.getViewport(Mt);else{const Bt=h.getViewSubImage(d,Mt);Xt=Bt.viewport,Rt===0&&(t.setRenderTargetTextures(x,Bt.colorTexture,d.ignoreDepthValues?void 0:Bt.depthStencilTexture),t.setRenderTarget(x))}let St=E[Rt];St===void 0&&(St=new Xe,St.layers.enable(Rt),St.viewport=new Ft,E[Rt]=St),St.matrix.fromArray(Mt.transform.matrix),St.matrix.decompose(St.position,St.quaternion,St.scale),St.projectionMatrix.fromArray(Mt.projectionMatrix),St.projectionMatrixInverse.copy(St.projectionMatrix).invert(),St.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Rt===0&&(S.matrix.copy(St.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),nt===!0&&S.cameras.push(St)}const ht=i.enabledFeatures;if(ht&&ht.includes("depth-sensing")){const Rt=h.getDepthInformation(J[0]);Rt&&Rt.isValid&&Rt.texture&&_.init(t,Rt,i.renderState)}}for(let J=0;J<y.length;J++){const nt=v[J],ht=y[J];nt!==null&&ht!==void 0&&ht.update(nt,st,l||a)}ct&&ct($,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),m=null}const Qt=new Ah;Qt.setAnimationLoop(Nt),this.setAnimationLoop=function($){ct=$},this.dispose=function(){}}}const zi=new Hn,E_=new Ut;function T_(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,Eh(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,x,y,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),h(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),_(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,x,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ye&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ye&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const x=t.get(p),y=x.envMap,v=x.envMapRotation;y&&(g.envMap.value=y,zi.copy(v),zi.x*=-1,zi.y*=-1,zi.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(zi.y*=-1,zi.z*=-1),g.envMapRotation.value.setFromMatrix4(E_.makeRotationFromEuler(zi)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,x,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*x,g.scale.value=y*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,x){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ye&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const x=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function A_(s,t,e,n){let i={},r={},a=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,y){const v=y.program;n.uniformBlockBinding(x,v)}function l(x,y){let v=i[x.id];v===void 0&&(m(x),v=u(x),i[x.id]=v,x.addEventListener("dispose",g));const b=y.program;n.updateUBOMapping(x,b);const w=t.render.frame;r[x.id]!==w&&(d(x),r[x.id]=w)}function u(x){const y=h();x.__bindingPointIndex=y;const v=s.createBuffer(),b=x.__size,w=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,b,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,v),v}function h(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const y=i[x.id],v=x.uniforms,b=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let w=0,C=v.length;w<C;w++){const I=Array.isArray(v[w])?v[w]:[v[w]];for(let E=0,S=I.length;E<S;E++){const R=I[E];if(f(R,w,E,b)===!0){const P=R.__offset,D=Array.isArray(R.value)?R.value:[R.value];let G=0;for(let V=0;V<D.length;V++){const N=D[V],Z=_(N);typeof N=="number"||typeof N=="boolean"?(R.__data[0]=N,s.bufferSubData(s.UNIFORM_BUFFER,P+G,R.__data)):N.isMatrix3?(R.__data[0]=N.elements[0],R.__data[1]=N.elements[1],R.__data[2]=N.elements[2],R.__data[3]=0,R.__data[4]=N.elements[3],R.__data[5]=N.elements[4],R.__data[6]=N.elements[5],R.__data[7]=0,R.__data[8]=N.elements[6],R.__data[9]=N.elements[7],R.__data[10]=N.elements[8],R.__data[11]=0):(N.toArray(R.__data,G),G+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,P,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(x,y,v,b){const w=x.value,C=y+"_"+v;if(b[C]===void 0)return typeof w=="number"||typeof w=="boolean"?b[C]=w:b[C]=w.clone(),!0;{const I=b[C];if(typeof w=="number"||typeof w=="boolean"){if(I!==w)return b[C]=w,!0}else if(I.equals(w)===!1)return I.copy(w),!0}return!1}function m(x){const y=x.uniforms;let v=0;const b=16;for(let C=0,I=y.length;C<I;C++){const E=Array.isArray(y[C])?y[C]:[y[C]];for(let S=0,R=E.length;S<R;S++){const P=E[S],D=Array.isArray(P.value)?P.value:[P.value];for(let G=0,V=D.length;G<V;G++){const N=D[G],Z=_(N),W=v%b,it=W%Z.boundary,ot=W+it;v+=it,ot!==0&&b-ot<Z.storage&&(v+=b-ot),P.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=v,v+=Z.storage}}}const w=v%b;return w>0&&(v+=b-w),x.__size=v,x.__cache={},this}function _(x){const y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=48,y.storage=48):x.isMatrix4?(y.boundary=64,y.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),y}function g(x){const y=x.target;y.removeEventListener("dispose",g);const v=a.indexOf(y.__bindingPointIndex);a.splice(v,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function p(){for(const x in i)s.deleteBuffer(i[x]);a=[],i={},r={}}return{bind:c,update:l,dispose:p}}class b_{constructor(t={}){const{canvas:e=pf(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const x=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ue,this.toneMapping=ki,this.toneMappingExposure=1;const v=this;let b=!1,w=0,C=0,I=null,E=-1,S=null;const R=new Ft,P=new Ft;let D=null;const G=new Ot(0);let V=0,N=e.width,Z=e.height,W=1,it=null,ot=null;const ct=new Ft(0,0,N,Z),Nt=new Ft(0,0,N,Z);let Qt=!1;const $=new Wc;let st=!1,J=!1;const nt=new Ut,ht=new Ut,Rt=new L,Mt=new Ft,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let St=!1;function Bt(){return I===null?W:1}let U=n;function Ee(A,O){return e.getContext(A,O)}try{const A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Pc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",gt,!1),U===null){const O="webgl2";if(U=Ee(O,A),U===null)throw Ee(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Yt,qt,Pt,se,kt,k,T,H,z,K,X,xt,at,Q,lt,tt,ft,Tt,Lt,mt,Et,It,Zt,F;function pt(){Yt=new I0(U),Yt.init(),It=new g_(U,Yt),qt=new A0(U,Yt,t,It),Pt=new f_(U,Yt),qt.reverseDepthBuffer&&d&&Pt.buffers.depth.setReversed(!0),se=new D0(U),kt=new Jg,k=new m_(U,Yt,Pt,kt,qt,It,se),T=new w0(v),H=new k0(v),z=new Gf(U),Zt=new E0(U,z),K=new P0(U,z,se,Zt),X=new N0(U,K,z,se),Lt=new U0(U,qt,k),tt=new b0(kt),xt=new $g(v,T,H,Yt,qt,Zt,tt),at=new T_(v,kt),Q=new t_,lt=new a_(Yt),Tt=new S0(v,T,H,Pt,X,f,c),ft=new h_(v,X,qt),F=new A_(U,se,qt,Pt),mt=new T0(U,Yt,se),Et=new L0(U,Yt,se),se.programs=xt.programs,v.capabilities=qt,v.extensions=Yt,v.properties=kt,v.renderLists=Q,v.shadowMap=ft,v.state=Pt,v.info=se}pt();const j=new S_(v,U);this.xr=j,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const A=Yt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Yt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(A){A!==void 0&&(W=A,this.setSize(N,Z,!1))},this.getSize=function(A){return A.set(N,Z)},this.setSize=function(A,O,Y=!0){if(j.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=A,Z=O,e.width=Math.floor(A*W),e.height=Math.floor(O*W),Y===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(N*W,Z*W).floor()},this.setDrawingBufferSize=function(A,O,Y){N=A,Z=O,W=Y,e.width=Math.floor(A*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(R)},this.getViewport=function(A){return A.copy(ct)},this.setViewport=function(A,O,Y,q){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,O,Y,q),Pt.viewport(R.copy(ct).multiplyScalar(W).round())},this.getScissor=function(A){return A.copy(Nt)},this.setScissor=function(A,O,Y,q){A.isVector4?Nt.set(A.x,A.y,A.z,A.w):Nt.set(A,O,Y,q),Pt.scissor(P.copy(Nt).multiplyScalar(W).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(A){Pt.setScissorTest(Qt=A)},this.setOpaqueSort=function(A){it=A},this.setTransparentSort=function(A){ot=A},this.getClearColor=function(A){return A.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(A=!0,O=!0,Y=!0){let q=0;if(A){let B=!1;if(I!==null){const rt=I.texture.format;B=rt===Bc||rt===Oc||rt===Fc}if(B){const rt=I.texture.type,_t=rt===Gn||rt===Qi||rt===gr||rt===Ls||rt===Uc||rt===Nc,At=Tt.getClearColor(),bt=Tt.getClearAlpha(),zt=At.r,Vt=At.g,wt=At.b;_t?(m[0]=zt,m[1]=Vt,m[2]=wt,m[3]=bt,U.clearBufferuiv(U.COLOR,0,m)):(_[0]=zt,_[1]=Vt,_[2]=wt,_[3]=bt,U.clearBufferiv(U.COLOR,0,_))}else q|=U.COLOR_BUFFER_BIT}O&&(q|=U.DEPTH_BUFFER_BIT),Y&&(q|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Q.dispose(),lt.dispose(),kt.dispose(),T.dispose(),H.dispose(),X.dispose(),Zt.dispose(),F.dispose(),xt.dispose(),j.dispose(),j.removeEventListener("sessionstart",il),j.removeEventListener("sessionend",sl),Ii.stop()};function et(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const A=se.autoReset,O=ft.enabled,Y=ft.autoUpdate,q=ft.needsUpdate,B=ft.type;pt(),se.autoReset=A,ft.enabled=O,ft.autoUpdate=Y,ft.needsUpdate=q,ft.type=B}function gt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Gt(A){const O=A.target;O.removeEventListener("dispose",Gt),ye(O)}function ye(A){ze(A),kt.remove(A)}function ze(A){const O=kt.get(A).programs;O!==void 0&&(O.forEach(function(Y){xt.releaseProgram(Y)}),A.isShaderMaterial&&xt.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Y,q,B,rt){O===null&&(O=Xt);const _t=B.isMesh&&B.matrixWorld.determinant()<0,At=sd(A,O,Y,q,B);Pt.setMaterial(q,_t);let bt=Y.index,zt=1;if(q.wireframe===!0){if(bt=K.getWireframeAttribute(Y),bt===void 0)return;zt=2}const Vt=Y.drawRange,wt=Y.attributes.position;let te=Vt.start*zt,he=(Vt.start+Vt.count)*zt;rt!==null&&(te=Math.max(te,rt.start*zt),he=Math.min(he,(rt.start+rt.count)*zt)),bt!==null?(te=Math.max(te,0),he=Math.min(he,bt.count)):wt!=null&&(te=Math.max(te,0),he=Math.min(he,wt.count));const pe=he-te;if(pe<0||pe===1/0)return;Zt.setup(B,q,At,Y,bt);let qe,ee=mt;if(bt!==null&&(qe=z.get(bt),ee=Et,ee.setIndex(qe)),B.isMesh)q.wireframe===!0?(Pt.setLineWidth(q.wireframeLinewidth*Bt()),ee.setMode(U.LINES)):ee.setMode(U.TRIANGLES);else if(B.isLine){let Ct=q.linewidth;Ct===void 0&&(Ct=1),Pt.setLineWidth(Ct*Bt()),B.isLineSegments?ee.setMode(U.LINES):B.isLineLoop?ee.setMode(U.LINE_LOOP):ee.setMode(U.LINE_STRIP)}else B.isPoints?ee.setMode(U.POINTS):B.isSprite&&ee.setMode(U.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)ee.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Yt.get("WEBGL_multi_draw"))ee.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{const Ct=B._multiDrawStarts,qn=B._multiDrawCounts,ne=B._multiDrawCount,mn=bt?z.get(bt).bytesPerElement:1,ns=kt.get(q).currentProgram.getUniforms();for(let Je=0;Je<ne;Je++)ns.setValue(U,"_gl_DrawID",Je),ee.render(Ct[Je]/mn,qn[Je])}else if(B.isInstancedMesh)ee.renderInstances(te,pe,B.count);else if(Y.isInstancedBufferGeometry){const Ct=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,qn=Math.min(Y.instanceCount,Ct);ee.renderInstances(te,pe,qn)}else ee.render(te,pe)};function re(A,O,Y){A.transparent===!0&&A.side===Mn&&A.forceSinglePass===!1?(A.side=Ye,A.needsUpdate=!0,br(A,O,Y),A.side=Bn,A.needsUpdate=!0,br(A,O,Y),A.side=Mn):br(A,O,Y)}this.compile=function(A,O,Y=null){Y===null&&(Y=A),p=lt.get(Y),p.init(O),y.push(p),Y.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),A!==Y&&A.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();const q=new Set;return A.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;const rt=B.material;if(rt)if(Array.isArray(rt))for(let _t=0;_t<rt.length;_t++){const At=rt[_t];re(At,Y,B),q.add(At)}else re(rt,Y,B),q.add(rt)}),y.pop(),p=null,q},this.compileAsync=function(A,O,Y=null){const q=this.compile(A,O,Y);return new Promise(B=>{function rt(){if(q.forEach(function(_t){kt.get(_t).currentProgram.isReady()&&q.delete(_t)}),q.size===0){B(A);return}setTimeout(rt,10)}Yt.get("KHR_parallel_shader_compile")!==null?rt():setTimeout(rt,10)})};let pn=null;function Kn(A){pn&&pn(A)}function il(){Ii.stop()}function sl(){Ii.start()}const Ii=new Ah;Ii.setAnimationLoop(Kn),typeof self<"u"&&Ii.setContext(self),this.setAnimationLoop=function(A){pn=A,j.setAnimationLoop(A),A===null?Ii.stop():Ii.start()},j.addEventListener("sessionstart",il),j.addEventListener("sessionend",sl),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(j.cameraAutoUpdate===!0&&j.updateCamera(O),O=j.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,O,I),p=lt.get(A,y.length),p.init(O),y.push(p),ht.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),$.setFromProjectionMatrix(ht),J=this.localClippingEnabled,st=tt.init(this.clippingPlanes,J),g=Q.get(A,x.length),g.init(),x.push(g),j.enabled===!0&&j.isPresenting===!0){const rt=v.xr.getDepthSensingMesh();rt!==null&&Xa(rt,O,-1/0,v.sortObjects)}Xa(A,O,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(it,ot),St=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,St&&Tt.addToRenderList(g,A),this.info.render.frame++,st===!0&&tt.beginShadows();const Y=p.state.shadowsArray;ft.render(Y,A,O),st===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,B=g.transmissive;if(p.setupLights(),O.isArrayCamera){const rt=O.cameras;if(B.length>0)for(let _t=0,At=rt.length;_t<At;_t++){const bt=rt[_t];al(q,B,A,bt)}St&&Tt.render(A);for(let _t=0,At=rt.length;_t<At;_t++){const bt=rt[_t];rl(g,A,bt,bt.viewport)}}else B.length>0&&al(q,B,A,O),St&&Tt.render(A),rl(g,A,O);I!==null&&(k.updateMultisampleRenderTarget(I),k.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(v,A,O),Zt.resetDefaultState(),E=-1,S=null,y.pop(),y.length>0?(p=y[y.length-1],st===!0&&tt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Xa(A,O,Y,q){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)p.pushLight(A),A.castShadow&&p.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||$.intersectsSprite(A)){q&&Mt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ht);const _t=X.update(A),At=A.material;At.visible&&g.push(A,_t,At,Y,Mt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||$.intersectsObject(A))){const _t=X.update(A),At=A.material;if(q&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Mt.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Mt.copy(_t.boundingSphere.center)),Mt.applyMatrix4(A.matrixWorld).applyMatrix4(ht)),Array.isArray(At)){const bt=_t.groups;for(let zt=0,Vt=bt.length;zt<Vt;zt++){const wt=bt[zt],te=At[wt.materialIndex];te&&te.visible&&g.push(A,_t,te,Y,Mt.z,wt)}}else At.visible&&g.push(A,_t,At,Y,Mt.z,null)}}const rt=A.children;for(let _t=0,At=rt.length;_t<At;_t++)Xa(rt[_t],O,Y,q)}function rl(A,O,Y,q){const B=A.opaque,rt=A.transmissive,_t=A.transparent;p.setupLightsView(Y),st===!0&&tt.setGlobalState(v.clippingPlanes,Y),q&&Pt.viewport(R.copy(q)),B.length>0&&Ar(B,O,Y),rt.length>0&&Ar(rt,O,Y),_t.length>0&&Ar(_t,O,Y),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function al(A,O,Y,q){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Vn(1,1,{generateMipmaps:!0,type:Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float")?ts:Gn,minFilter:Fn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));const rt=p.state.transmissionRenderTarget[q.id],_t=q.viewport||R;rt.setSize(_t.z,_t.w);const At=v.getRenderTarget();v.setRenderTarget(rt),v.getClearColor(G),V=v.getClearAlpha(),V<1&&v.setClearColor(16777215,.5),v.clear(),St&&Tt.render(Y);const bt=v.toneMapping;v.toneMapping=ki;const zt=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),st===!0&&tt.setGlobalState(v.clippingPlanes,q),Ar(A,Y,q),k.updateMultisampleRenderTarget(rt),k.updateRenderTargetMipmap(rt),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Vt=!1;for(let wt=0,te=O.length;wt<te;wt++){const he=O[wt],pe=he.object,qe=he.geometry,ee=he.material,Ct=he.group;if(ee.side===Mn&&pe.layers.test(q.layers)){const qn=ee.side;ee.side=Ye,ee.needsUpdate=!0,ol(pe,Y,q,qe,ee,Ct),ee.side=qn,ee.needsUpdate=!0,Vt=!0}}Vt===!0&&(k.updateMultisampleRenderTarget(rt),k.updateRenderTargetMipmap(rt))}v.setRenderTarget(At),v.setClearColor(G,V),zt!==void 0&&(q.viewport=zt),v.toneMapping=bt}function Ar(A,O,Y){const q=O.isScene===!0?O.overrideMaterial:null;for(let B=0,rt=A.length;B<rt;B++){const _t=A[B],At=_t.object,bt=_t.geometry,zt=q===null?_t.material:q,Vt=_t.group;At.layers.test(Y.layers)&&ol(At,O,Y,bt,zt,Vt)}}function ol(A,O,Y,q,B,rt){A.onBeforeRender(v,O,Y,q,B,rt),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),B.onBeforeRender(v,O,Y,q,A,rt),B.transparent===!0&&B.side===Mn&&B.forceSinglePass===!1?(B.side=Ye,B.needsUpdate=!0,v.renderBufferDirect(Y,O,q,B,A,rt),B.side=Bn,B.needsUpdate=!0,v.renderBufferDirect(Y,O,q,B,A,rt),B.side=Mn):v.renderBufferDirect(Y,O,q,B,A,rt),A.onAfterRender(v,O,Y,q,B,rt)}function br(A,O,Y){O.isScene!==!0&&(O=Xt);const q=kt.get(A),B=p.state.lights,rt=p.state.shadowsArray,_t=B.state.version,At=xt.getParameters(A,B.state,rt,O,Y),bt=xt.getProgramCacheKey(At);let zt=q.programs;q.environment=A.isMeshStandardMaterial?O.environment:null,q.fog=O.fog,q.envMap=(A.isMeshStandardMaterial?H:T).get(A.envMap||q.environment),q.envMapRotation=q.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,zt===void 0&&(A.addEventListener("dispose",Gt),zt=new Map,q.programs=zt);let Vt=zt.get(bt);if(Vt!==void 0){if(q.currentProgram===Vt&&q.lightsStateVersion===_t)return ll(A,At),Vt}else At.uniforms=xt.getUniforms(A),A.onBeforeCompile(At,v),Vt=xt.acquireProgram(At,bt),zt.set(bt,Vt),q.uniforms=At.uniforms;const wt=q.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(wt.clippingPlanes=tt.uniform),ll(A,At),q.needsLights=ad(A),q.lightsStateVersion=_t,q.needsLights&&(wt.ambientLightColor.value=B.state.ambient,wt.lightProbe.value=B.state.probe,wt.directionalLights.value=B.state.directional,wt.directionalLightShadows.value=B.state.directionalShadow,wt.spotLights.value=B.state.spot,wt.spotLightShadows.value=B.state.spotShadow,wt.rectAreaLights.value=B.state.rectArea,wt.ltc_1.value=B.state.rectAreaLTC1,wt.ltc_2.value=B.state.rectAreaLTC2,wt.pointLights.value=B.state.point,wt.pointLightShadows.value=B.state.pointShadow,wt.hemisphereLights.value=B.state.hemi,wt.directionalShadowMap.value=B.state.directionalShadowMap,wt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,wt.spotShadowMap.value=B.state.spotShadowMap,wt.spotLightMatrix.value=B.state.spotLightMatrix,wt.spotLightMap.value=B.state.spotLightMap,wt.pointShadowMap.value=B.state.pointShadowMap,wt.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=Vt,q.uniformsList=null,Vt}function cl(A){if(A.uniformsList===null){const O=A.currentProgram.getUniforms();A.uniformsList=ya.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function ll(A,O){const Y=kt.get(A);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.batchingColor=O.batchingColor,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function sd(A,O,Y,q,B){O.isScene!==!0&&(O=Xt),k.resetTextureUnits();const rt=O.fog,_t=q.isMeshStandardMaterial?O.environment:null,At=I===null?v.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ke,bt=(q.isMeshStandardMaterial?H:T).get(q.envMap||_t),zt=q.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Vt=!!Y.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),wt=!!Y.morphAttributes.position,te=!!Y.morphAttributes.normal,he=!!Y.morphAttributes.color;let pe=ki;q.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(pe=v.toneMapping);const qe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,ee=qe!==void 0?qe.length:0,Ct=kt.get(q),qn=p.state.lights;if(st===!0&&(J===!0||A!==S)){const on=A===S&&q.id===E;tt.setState(q,A,on)}let ne=!1;q.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==qn.state.version||Ct.outputColorSpace!==At||B.isBatchedMesh&&Ct.batching===!1||!B.isBatchedMesh&&Ct.batching===!0||B.isBatchedMesh&&Ct.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ct.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ct.instancing===!1||!B.isInstancedMesh&&Ct.instancing===!0||B.isSkinnedMesh&&Ct.skinning===!1||!B.isSkinnedMesh&&Ct.skinning===!0||B.isInstancedMesh&&Ct.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ct.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ct.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ct.instancingMorph===!1&&B.morphTexture!==null||Ct.envMap!==bt||q.fog===!0&&Ct.fog!==rt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==tt.numPlanes||Ct.numIntersection!==tt.numIntersection)||Ct.vertexAlphas!==zt||Ct.vertexTangents!==Vt||Ct.morphTargets!==wt||Ct.morphNormals!==te||Ct.morphColors!==he||Ct.toneMapping!==pe||Ct.morphTargetsCount!==ee)&&(ne=!0):(ne=!0,Ct.__version=q.version);let mn=Ct.currentProgram;ne===!0&&(mn=br(q,O,B));let ns=!1,Je=!1,Ks=!1;const me=mn.getUniforms(),kn=Ct.uniforms;if(Pt.useProgram(mn.program)&&(ns=!0,Je=!0,Ks=!0),q.id!==E&&(E=q.id,Je=!0),ns||S!==A){Pt.buffers.depth.getReversed()?(nt.copy(A.projectionMatrix),gf(nt),_f(nt),me.setValue(U,"projectionMatrix",nt)):me.setValue(U,"projectionMatrix",A.projectionMatrix),me.setValue(U,"viewMatrix",A.matrixWorldInverse);const fi=me.map.cameraPosition;fi!==void 0&&fi.setValue(U,Rt.setFromMatrixPosition(A.matrixWorld)),qt.logarithmicDepthBuffer&&me.setValue(U,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&me.setValue(U,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,Je=!0,Ks=!0)}if(B.isSkinnedMesh){me.setOptional(U,B,"bindMatrix"),me.setOptional(U,B,"bindMatrixInverse");const on=B.skeleton;on&&(on.boneTexture===null&&on.computeBoneTexture(),me.setValue(U,"boneTexture",on.boneTexture,k))}B.isBatchedMesh&&(me.setOptional(U,B,"batchingTexture"),me.setValue(U,"batchingTexture",B._matricesTexture,k),me.setOptional(U,B,"batchingIdTexture"),me.setValue(U,"batchingIdTexture",B._indirectTexture,k),me.setOptional(U,B,"batchingColorTexture"),B._colorsTexture!==null&&me.setValue(U,"batchingColorTexture",B._colorsTexture,k));const qs=Y.morphAttributes;if((qs.position!==void 0||qs.normal!==void 0||qs.color!==void 0)&&Lt.update(B,Y,mn),(Je||Ct.receiveShadow!==B.receiveShadow)&&(Ct.receiveShadow=B.receiveShadow,me.setValue(U,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(kn.envMap.value=bt,kn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&O.environment!==null&&(kn.envMapIntensity.value=O.environmentIntensity),Je&&(me.setValue(U,"toneMappingExposure",v.toneMappingExposure),Ct.needsLights&&rd(kn,Ks),rt&&q.fog===!0&&at.refreshFogUniforms(kn,rt),at.refreshMaterialUniforms(kn,q,W,Z,p.state.transmissionRenderTarget[A.id]),ya.upload(U,cl(Ct),kn,k)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ya.upload(U,cl(Ct),kn,k),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&me.setValue(U,"center",B.center),me.setValue(U,"modelViewMatrix",B.modelViewMatrix),me.setValue(U,"normalMatrix",B.normalMatrix),me.setValue(U,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const on=q.uniformsGroups;for(let fi=0,pi=on.length;fi<pi;fi++){const ul=on[fi];F.update(ul,mn),F.bind(ul,mn)}}return mn}function rd(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function ad(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,O,Y){kt.get(A.texture).__webglTexture=O,kt.get(A.depthTexture).__webglTexture=Y;const q=kt.get(A);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=Y===void 0,q.__autoAllocateDepthBuffer||Yt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){const Y=kt.get(A);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Y=0){I=A,w=O,C=Y;let q=!0,B=null,rt=!1,_t=!1;if(A){const bt=kt.get(A);if(bt.__useDefaultFramebuffer!==void 0)Pt.bindFramebuffer(U.FRAMEBUFFER,null),q=!1;else if(bt.__webglFramebuffer===void 0)k.setupRenderTarget(A);else if(bt.__hasExternalTextures)k.rebindTextures(A,kt.get(A.texture).__webglTexture,kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const wt=A.depthTexture;if(bt.__boundDepthTexture!==wt){if(wt!==null&&kt.has(wt)&&(A.width!==wt.image.width||A.height!==wt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");k.setupDepthRenderbuffer(A)}}const zt=A.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(_t=!0);const Vt=kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Vt[O])?B=Vt[O][Y]:B=Vt[O],rt=!0):A.samples>0&&k.useMultisampledRTT(A)===!1?B=kt.get(A).__webglMultisampledFramebuffer:Array.isArray(Vt)?B=Vt[Y]:B=Vt,R.copy(A.viewport),P.copy(A.scissor),D=A.scissorTest}else R.copy(ct).multiplyScalar(W).floor(),P.copy(Nt).multiplyScalar(W).floor(),D=Qt;if(Pt.bindFramebuffer(U.FRAMEBUFFER,B)&&q&&Pt.drawBuffers(A,B),Pt.viewport(R),Pt.scissor(P),Pt.setScissorTest(D),rt){const bt=kt.get(A.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,bt.__webglTexture,Y)}else if(_t){const bt=kt.get(A.texture),zt=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.__webglTexture,Y||0,zt)}E=-1},this.readRenderTargetPixels=function(A,O,Y,q,B,rt,_t){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(At=At[_t]),At){Pt.bindFramebuffer(U.FRAMEBUFFER,At);try{const bt=A.texture,zt=bt.format,Vt=bt.type;if(!qt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!qt.textureTypeReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-q&&Y>=0&&Y<=A.height-B&&U.readPixels(O,Y,q,B,It.convert(zt),It.convert(Vt),rt)}finally{const bt=I!==null?kt.get(I).__webglFramebuffer:null;Pt.bindFramebuffer(U.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(A,O,Y,q,B,rt,_t){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&_t!==void 0&&(At=At[_t]),At){const bt=A.texture,zt=bt.format,Vt=bt.type;if(!qt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!qt.textureTypeReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=A.width-q&&Y>=0&&Y<=A.height-B){Pt.bindFramebuffer(U.FRAMEBUFFER,At);const wt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.bufferData(U.PIXEL_PACK_BUFFER,rt.byteLength,U.STREAM_READ),U.readPixels(O,Y,q,B,It.convert(zt),It.convert(Vt),0);const te=I!==null?kt.get(I).__webglFramebuffer:null;Pt.bindFramebuffer(U.FRAMEBUFFER,te);const he=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await mf(U,he,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,wt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,rt),U.deleteBuffer(wt),U.deleteSync(he),rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,O=null,Y=0){A.isTexture!==!0&&(lr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,A=arguments[1]);const q=Math.pow(2,-Y),B=Math.floor(A.image.width*q),rt=Math.floor(A.image.height*q),_t=O!==null?O.x:0,At=O!==null?O.y:0;k.setTexture2D(A,0),U.copyTexSubImage2D(U.TEXTURE_2D,Y,0,0,_t,At,B,rt),Pt.unbindTexture()},this.copyTextureToTexture=function(A,O,Y=null,q=null,B=0){A.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,A=arguments[1],O=arguments[2],B=arguments[3]||0,Y=null);let rt,_t,At,bt,zt,Vt,wt,te,he;const pe=A.isCompressedTexture?A.mipmaps[B]:A.image;Y!==null?(rt=Y.max.x-Y.min.x,_t=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,bt=Y.min.x,zt=Y.min.y,Vt=Y.isBox3?Y.min.z:0):(rt=pe.width,_t=pe.height,At=pe.depth||1,bt=0,zt=0,Vt=0),q!==null?(wt=q.x,te=q.y,he=q.z):(wt=0,te=0,he=0);const qe=It.convert(O.format),ee=It.convert(O.type);let Ct;O.isData3DTexture?(k.setTexture3D(O,0),Ct=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(k.setTexture2DArray(O,0),Ct=U.TEXTURE_2D_ARRAY):(k.setTexture2D(O,0),Ct=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const qn=U.getParameter(U.UNPACK_ROW_LENGTH),ne=U.getParameter(U.UNPACK_IMAGE_HEIGHT),mn=U.getParameter(U.UNPACK_SKIP_PIXELS),ns=U.getParameter(U.UNPACK_SKIP_ROWS),Je=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,pe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,bt),U.pixelStorei(U.UNPACK_SKIP_ROWS,zt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Vt);const Ks=A.isDataArrayTexture||A.isData3DTexture,me=O.isDataArrayTexture||O.isData3DTexture;if(A.isRenderTargetTexture||A.isDepthTexture){const kn=kt.get(A),qs=kt.get(O),on=kt.get(kn.__renderTarget),fi=kt.get(qs.__renderTarget);Pt.bindFramebuffer(U.READ_FRAMEBUFFER,on.__webglFramebuffer),Pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,fi.__webglFramebuffer);for(let pi=0;pi<At;pi++)Ks&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(A).__webglTexture,B,Vt+pi),A.isDepthTexture?(me&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,kt.get(O).__webglTexture,B,he+pi),U.blitFramebuffer(bt,zt,rt,_t,wt,te,rt,_t,U.DEPTH_BUFFER_BIT,U.NEAREST)):me?U.copyTexSubImage3D(Ct,B,wt,te,he+pi,bt,zt,rt,_t):U.copyTexSubImage2D(Ct,B,wt,te,he+pi,bt,zt,rt,_t);Pt.bindFramebuffer(U.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else me?A.isDataTexture||A.isData3DTexture?U.texSubImage3D(Ct,B,wt,te,he,rt,_t,At,qe,ee,pe.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Ct,B,wt,te,he,rt,_t,At,qe,pe.data):U.texSubImage3D(Ct,B,wt,te,he,rt,_t,At,qe,ee,pe):A.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,B,wt,te,rt,_t,qe,ee,pe.data):A.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,B,wt,te,pe.width,pe.height,qe,pe.data):U.texSubImage2D(U.TEXTURE_2D,B,wt,te,rt,_t,qe,ee,pe);U.pixelStorei(U.UNPACK_ROW_LENGTH,qn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ne),U.pixelStorei(U.UNPACK_SKIP_PIXELS,mn),U.pixelStorei(U.UNPACK_SKIP_ROWS,ns),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Je),B===0&&O.generateMipmaps&&U.generateMipmap(Ct),Pt.unbindTexture()},this.copyTextureToTexture3D=function(A,O,Y=null,q=null,B=0){return A.isTexture!==!0&&(lr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,q=arguments[1]||null,A=arguments[2],O=arguments[3],B=arguments[4]||0),lr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,O,Y,q,B)},this.initRenderTarget=function(A){kt.get(A).__webglFramebuffer===void 0&&k.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?k.setTextureCube(A,0):A.isData3DTexture?k.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?k.setTexture2DArray(A,0):k.setTexture2D(A,0),Pt.unbindTexture()},this.resetState=function(){w=0,C=0,I=null,Pt.reset(),Zt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}}class Va extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class w_{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Tc,this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const He=new L;class Kc{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Sn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ae(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ae(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Sn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Sn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Sn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Sn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ae(e,this.array),n=ae(n,this.array),i=ae(i,this.array),r=ae(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Kc(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}const uu=new L,hu=new Ft,du=new Ft,R_=new L,fu=new Ut,Kr=new L,Mo=new Cn,pu=new Ut,So=new Oa;class C_ extends fe{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gl,this.bindMatrix=new Ut,this.bindMatrixInverse=new Ut,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new hi),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Kr),this.boundingBox.expandByPoint(Kr)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Cn),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,Kr),this.boundingSphere.expandByPoint(Kr)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Mo.copy(this.boundingSphere),Mo.applyMatrix4(i),t.ray.intersectsSphere(Mo)!==!1&&(pu.copy(i).invert(),So.copy(t.ray).applyMatrix4(pu),!(this.boundingBox!==null&&So.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,So)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Ft,e=this.geometry.attributes.skinWeight;for(let n=0,i=e.count;n<i;n++){t.fromBufferAttribute(e,n);const r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===gl?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const n=this.skeleton,i=this.geometry;hu.fromBufferAttribute(i.attributes.skinIndex,t),du.fromBufferAttribute(i.attributes.skinWeight,t),uu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){const a=du.getComponent(r);if(a!==0){const o=hu.getComponent(r);fu.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(R_.copy(uu).applyMatrix4(fu),a)}}return e.applyMatrix4(this.bindMatrixInverse)}}class kh extends xe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Ih extends Le{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Ve,u=Ve,h,d){super(null,a,o,c,l,u,i,r,h,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const mu=new Ut,k_=new Ut;class qc{constructor(t=[],e=[]){this.uuid=Rn(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Ut)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const n=new Ut;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){const t=this.bones,e=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,a=t.length;r<a;r++){const o=t[r]?t[r].matrixWorld:k_;mu.multiplyMatrices(o,e[r]),mu.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new qc(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const n=new Ih(e,t,t,an,An);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){const i=this.bones[e];if(i.name===t)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,i=t.bones.length;n<i;n++){const r=t.bones[n];let a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new kh),this.bones.push(a),this.boneInverses.push(new Ut().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,n=this.boneInverses;for(let i=0,r=e.length;i<r;i++){const a=e[i];t.bones.push(a.uuid);const o=n[i];t.boneInverses.push(o.toArray())}return t}}class Fs extends ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const _s=new Ut,gu=new Ut,qr=[],_u=new hi,I_=new Ut,Qs=new fe,tr=new Cn;class Ph extends fe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Fs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,I_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),_u.copy(t.boundingBox).applyMatrix4(_s),this.boundingBox.union(_u)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Cn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_s),tr.copy(t.boundingSphere).applyMatrix4(_s),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,_s),gu.multiplyMatrices(n,_s),Qs.matrixWorld=gu,Qs.raycast(t,qr);for(let a=0,o=qr.length;a<o;a++){const c=qr[a];c.instanceId=r,c.object=this,e.push(c)}qr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Fs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ih(new Float32Array(i*this.count),i,this.count,zc,An));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<n.length;l++)a+=n[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Lh extends On{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const wa=new L,Ra=new L,vu=new Ut,er=new Oa,jr=new Cn,Eo=new L,xu=new L;class jc extends xe{constructor(t=new Ne,e=new Lh){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)wa.fromBufferAttribute(e,i-1),Ra.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=wa.distanceTo(Ra);t.setAttribute("lineDistance",new Ae(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),jr.copy(n.boundingSphere),jr.applyMatrix4(i),jr.radius+=r,t.ray.intersectsSphere(jr)===!1)return;vu.copy(i).invert(),er.copy(t.ray).applyMatrix4(vu);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,a.start),m=Math.min(u.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){const p=u.getX(_),x=u.getX(_+1),y=Zr(this,t,er,c,p,x);y&&e.push(y)}if(this.isLineLoop){const _=u.getX(m-1),g=u.getX(f),p=Zr(this,t,er,c,_,g);p&&e.push(p)}}else{const f=Math.max(0,a.start),m=Math.min(d.count,a.start+a.count);for(let _=f,g=m-1;_<g;_+=l){const p=Zr(this,t,er,c,_,_+1);p&&e.push(p)}if(this.isLineLoop){const _=Zr(this,t,er,c,m-1,f);_&&e.push(_)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Zr(s,t,e,n,i,r){const a=s.geometry.attributes.position;if(wa.fromBufferAttribute(a,i),Ra.fromBufferAttribute(a,r),e.distanceSqToSegment(wa,Ra,Eo,xu)>n)return;Eo.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Eo);if(!(c<t.near||c>t.far))return{distance:c,point:xu.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const yu=new L,Mu=new L;class P_ extends jc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)yu.fromBufferAttribute(e,i),Mu.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+yu.distanceTo(Mu);t.setAttribute("lineDistance",new Ae(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class L_ extends jc{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class Dh extends On{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Ot(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Su=new Ut,bc=new Oa,$r=new Cn,Jr=new L;class D_ extends xe{constructor(t=new Ne,e=new Dh){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$r.copy(n.boundingSphere),$r.applyMatrix4(i),$r.radius+=r,t.ray.intersectsSphere($r)===!1)return;Su.copy(i).invert(),bc.copy(t.ray).applyMatrix4(Su);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,h=n.attributes.position;if(l!==null){const d=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let m=d,_=f;m<_;m++){const g=l.getX(m);Jr.fromBufferAttribute(h,g),Eu(Jr,g,c,i,t,e,this)}}else{const d=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let m=d,_=f;m<_;m++)Jr.fromBufferAttribute(h,m),Eu(Jr,m,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){const o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Eu(s,t,e,n,i,r,a){const o=bc.distanceSqToPoint(s);if(o<e){const c=new L;bc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class U_{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);const u=n[i],d=n[i+1]-u,f=(a-u)/d;return(i+f)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new Kt:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,i=[],r=[],a=[],o=new L,c=new Ut;for(let f=0;f<=t;f++){const m=f/t;i[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE;const u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),h<=l&&(l=h,n.set(0,1,0)),d<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(i[f-1],i[f]),o.length()>Number.EPSILON){o.normalize();const m=Math.acos(ke(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(i[f],r[f])}if(e===!0){let f=Math.acos(ke(r[0].dot(r[t]),-1,1));f/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],f*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Zc(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,h){let d=(a-r)/l-(o-r)/(l+u)+(o-a)/u,f=(o-a)/u-(c-a)/(u+h)+(c-o)/h;d*=u,f*=u,i(a,o,d,f)},calc:function(r){const a=r*r,o=a*r;return s+t*r+e*a+n*o}}}const Qr=new L,To=new Zc,Ao=new Zc,bo=new Zc;class N_ extends U_{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(Qr.subVectors(i[0],i[1]).add(i[0]),l=Qr);const h=i[o%r],d=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(Qr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Qr),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let m=Math.pow(l.distanceToSquared(h),f),_=Math.pow(h.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(u),f);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),To.initNonuniformCatmullRom(l.x,h.x,d.x,u.x,m,_,g),Ao.initNonuniformCatmullRom(l.y,h.y,d.y,u.y,m,_,g),bo.initNonuniformCatmullRom(l.z,h.z,d.z,u.z,m,_,g)}else this.curveType==="catmullrom"&&(To.initCatmullRom(l.x,h.x,d.x,u.x,this.tension),Ao.initCatmullRom(l.y,h.y,d.y,u.y,this.tension),bo.initCatmullRom(l.z,h.z,d.z,u.z,this.tension));return n.set(To.calc(c),Ao.calc(c),bo.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class $c extends Ne{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(a+o,Math.PI);let l=0;const u=[],h=new L,d=new L,f=[],m=[],_=[],g=[];for(let p=0;p<=n;p++){const x=[],y=p/n;let v=0;p===0&&a===0?v=.5/e:p===n&&c===Math.PI&&(v=-.5/e);for(let b=0;b<=e;b++){const w=b/e;h.x=-t*Math.cos(i+w*r)*Math.sin(a+y*o),h.y=t*Math.cos(a+y*o),h.z=t*Math.sin(i+w*r)*Math.sin(a+y*o),m.push(h.x,h.y,h.z),d.copy(h).normalize(),_.push(d.x,d.y,d.z),g.push(w+v,1-y),x.push(l++)}u.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){const y=u[p][x+1],v=u[p][x],b=u[p+1][x],w=u[p+1][x+1];(p!==0||a>0)&&f.push(y,v,w),(p!==n-1||c<Math.PI)&&f.push(v,b,w)}this.setIndex(f),this.setAttribute("position",new Ae(m,3)),this.setAttribute("normal",new Ae(_,3)),this.setAttribute("uv",new Ae(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new $c(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Jc extends On{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ph,this.normalScale=new Kt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Xn extends Jc{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Kt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ke(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ot(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ot(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ot(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}function ta(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function z_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function F_(s){function t(i,r){return s[i]-s[r]}const e=s.length,n=new Array(e);for(let i=0;i!==e;++i)n[i]=i;return n.sort(t),n}function Tu(s,t,e){const n=s.length,i=new s.constructor(n);for(let r=0,a=0;a!==n;++r){const o=e[r]*t;for(let c=0;c!==t;++c)i[a++]=s[o+c]}return i}function Uh(s,t,e,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let a=r[n];if(a!==void 0)if(Array.isArray(a))do a=r[n],a!==void 0&&(t.push(r.time),e.push.apply(e,a)),r=s[i++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[n],a!==void 0&&(t.push(r.time),a.toArray(e,e.length)),r=s[i++];while(r!==void 0);else do a=r[n],a!==void 0&&(t.push(r.time),e.push(a)),r=s[i++];while(r!==void 0)}class Tr{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let n=this._cachedIndex,i=e[n],r=e[n-1];t:{e:{let a;n:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break e}a=e.length;break n}if(!(t>=r)){const o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break e}a=n,n=0;break n}break t}for(;n<a;){const o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class O_ extends Tr{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ys,endingEnd:ys}}intervalChanged_(t,e,n){const i=this.parameterPositions;let r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ms:r=t,o=2*e-n;break;case Ta:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Ms:a=t,c=2*n-e;break;case Ta:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}const l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(n-e)/(i-e),_=m*m,g=_*m,p=-d*g+2*d*_-d*m,x=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*m+1,y=(-1-f)*g+(1.5+f)*_+.5*m,v=f*g-f*_;for(let b=0;b!==o;++b)r[b]=p*a[u+b]+x*a[l+b]+y*a[c+b]+v*a[h+b];return r}}class Nh extends Tr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(i-e),h=1-u;for(let d=0;d!==o;++d)r[d]=a[l+d]*h+a[c+d]*u;return r}}class B_ extends Tr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}}class Yn{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ta(e,this.TimeBufferType),this.values=ta(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ta(t.times,Array),values:ta(t.values,Array)};const i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new B_(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Nh(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new O_(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case _r:e=this.InterpolantFactoryMethodDiscrete;break;case vr:e=this.InterpolantFactoryMethodLinear;break;case Ya:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _r;case this.InterpolantFactoryMethodLinear:return vr;case this.InterpolantFactoryMethodSmooth:return Ya}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){const n=this.times,i=n.length;let r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);const o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){const c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&z_(i))for(let o=0,c=i.length;o!==c;++o){const l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===Ya,r=t.length-1;let a=1;for(let o=1;o<r;++o){let c=!1;const l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(i)c=!0;else{const h=o*n,d=h-n,f=h+n;for(let m=0;m!==n;++m){const _=e[h+m];if(_!==e[d+m]||_!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];const h=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[h+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}}Yn.prototype.TimeBufferType=Float32Array;Yn.prototype.ValueBufferType=Float32Array;Yn.prototype.DefaultInterpolation=vr;class Ws extends Yn{constructor(t,e,n){super(t,e,n)}}Ws.prototype.ValueTypeName="bool";Ws.prototype.ValueBufferType=Array;Ws.prototype.DefaultInterpolation=_r;Ws.prototype.InterpolantFactoryMethodLinear=void 0;Ws.prototype.InterpolantFactoryMethodSmooth=void 0;class zh extends Yn{}zh.prototype.ValueTypeName="color";class Os extends Yn{}Os.prototype.ValueTypeName="number";class G_ extends Tr{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e);let l=t*o;for(let u=l+o;l!==u;l+=4)Pe.slerpFlat(r,0,a,l-o,a,l,c);return r}}class Bs extends Yn{InterpolantFactoryMethodLinear(t){return new G_(this.times,this.values,this.getValueSize(),t)}}Bs.prototype.ValueTypeName="quaternion";Bs.prototype.InterpolantFactoryMethodSmooth=void 0;class Xs extends Yn{constructor(t,e,n){super(t,e,n)}}Xs.prototype.ValueTypeName="string";Xs.prototype.ValueBufferType=Array;Xs.prototype.DefaultInterpolation=_r;Xs.prototype.InterpolantFactoryMethodLinear=void 0;Xs.prototype.InterpolantFactoryMethodSmooth=void 0;class Gs extends Yn{}Gs.prototype.ValueTypeName="vector";class wc{constructor(t="",e=-1,n=[],i=Gc){this.name=t,this.tracks=n,this.duration=e,this.blendMode=i,this.uuid=Rn(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],n=t.tracks,i=1/(t.fps||1);for(let a=0,o=n.length;a!==o;++a)e.push(H_(n[a]).scale(i));const r=new this(t.name,t.duration,e,t.blendMode);return r.uuid=t.uuid,r}static toJSON(t){const e=[],n=t.tracks,i={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let r=0,a=n.length;r!==a;++r)e.push(Yn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(t,e,n,i){const r=e.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);const u=F_(c);c=Tu(c,1,u),l=Tu(l,1,u),!i&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new Os(".morphTargetInfluences["+e[o].name+"]",c,l).scale(1/n))}return new this(t,-1,a)}static findByName(t,e){let n=t;if(!Array.isArray(t)){const i=t;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===e)return n[i];return null}static CreateClipsFromMorphTargetSequences(t,e,n){const i={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=t.length;o<c;o++){const l=t[o],u=l.name.match(r);if(u&&u.length>1){const h=u[1];let d=i[h];d||(i[h]=d=[]),d.push(l)}}const a=[];for(const o in i)a.push(this.CreateFromMorphTargetSequence(o,i[o],e,n));return a}static parseAnimation(t,e){if(!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const n=function(h,d,f,m,_){if(f.length!==0){const g=[],p=[];Uh(f,g,p,m),g.length!==0&&_.push(new h(d,g,p))}},i=[],r=t.name||"default",a=t.fps||30,o=t.blendMode;let c=t.length||-1;const l=t.hierarchy||[];for(let h=0;h<l.length;h++){const d=l[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let m;for(m=0;m<d.length;m++)if(d[m].morphTargets)for(let _=0;_<d[m].morphTargets.length;_++)f[d[m].morphTargets[_]]=-1;for(const _ in f){const g=[],p=[];for(let x=0;x!==d[m].morphTargets.length;++x){const y=d[m];g.push(y.time),p.push(y.morphTarget===_?1:0)}i.push(new Os(".morphTargetInfluence["+_+"]",g,p))}c=f.length*a}else{const f=".bones["+e[h].name+"]";n(Gs,f+".position",d,"pos",i),n(Bs,f+".quaternion",d,"rot",i),n(Gs,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,c,i,o)}resetDuration(){const t=this.tracks;let e=0;for(let n=0,i=t.length;n!==i;++n){const r=this.tracks[n];e=Math.max(e,r.times[r.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function V_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Os;case"vector":case"vector2":case"vector3":case"vector4":return Gs;case"color":return zh;case"quaternion":return Bs;case"bool":case"boolean":return Ws;case"string":return Xs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function H_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=V_(s.type);if(s.times===void 0){const e=[],n=[];Uh(s.keys,e,n,"value"),s.times=e,s.values=n}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const Ri={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class W_{constructor(t,e,n){const i=this;let r=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){const h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=l.length;h<d;h+=2){const f=l[h],m=l[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}}const X_=new W_;class Ys{constructor(t){this.manager=t!==void 0?t:X_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Ys.DEFAULT_MATERIAL_NAME="__DEFAULT";const ti={};class Y_ extends Error{constructor(t,e){super(t),this.response=e}}class Fh extends Ys{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Ri.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ti[t]!==void 0){ti[t].push({onLoad:e,onProgress:n,onError:i});return}ti[t]=[],ti[t].push({onLoad:e,onProgress:n,onError:i});const a=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const u=ti[t],h=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=d?parseInt(d):0,m=f!==0;let _=0;const g=new ReadableStream({start(p){x();function x(){h.read().then(({done:y,value:v})=>{if(y)p.close();else{_+=v.byteLength;const b=new ProgressEvent("progress",{lengthComputable:m,loaded:_,total:f});for(let w=0,C=u.length;w<C;w++){const I=u[w];I.onProgress&&I.onProgress(b)}p.enqueue(v),x()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Y_(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return l.json();default:if(o===void 0)return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return l.arrayBuffer().then(m=>f.decode(m))}}}).then(l=>{Ri.add(t,l);const u=ti[t];delete ti[t];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const u=ti[t];if(u===void 0)throw this.manager.itemError(t),l;delete ti[t];for(let h=0,d=u.length;h<d;h++){const f=u[h];f.onError&&f.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class K_ extends Ys{constructor(t){super(t)}load(t,e,n,i){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ri.get(t);if(a!==void 0)return r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a;const o=yr("img");function c(){u(),Ri.add(t,this),e&&e(this),r.manager.itemEnd(t)}function l(h){u(),i&&i(h),r.manager.itemError(t),r.manager.itemEnd(t)}function u(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(t),o.src=t,o}}class Oh extends Ys{constructor(t){super(t)}load(t,e,n,i){const r=new Le,a=new K_(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,i),r}}class Qc extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const wo=new Ut,Au=new L,bu=new L;class tl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Kt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ut,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Wc,this._frameExtents=new Kt(1,1),this._viewportCount=1,this._viewports=[new Ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Au.setFromMatrixPosition(t.matrixWorld),e.position.copy(Au),bu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(bu),e.updateMatrixWorld(),wo.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wo),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(wo)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class q_ extends tl{constructor(){super(new Xe(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Us*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class j_ extends Qc{constructor(t,e,n=0,i=Math.PI/3,r=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.distance=n,this.angle=i,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new q_}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const wu=new Ut,nr=new L,Ro=new L;class Z_ extends tl{constructor(){super(new Xe(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Kt(4,2),this._viewportCount=6,this._viewports=[new Ft(2,1,1,1),new Ft(0,1,1,1),new Ft(3,1,1,1),new Ft(1,1,1,1),new Ft(3,0,1,1),new Ft(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(nr),Ro.copy(n.position),Ro.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Ro),n.updateMatrixWorld(),i.makeTranslation(-nr.x,-nr.y,-nr.z),wu.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wu)}}class $_ extends Qc{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Z_}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class J_ extends tl{constructor(){super(new Ba(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Bh extends Qc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new J_}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pr{static decodeText(t){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(t);let e="";for(let n=0,i=t.length;n<i;n++)e+=String.fromCharCode(t[n]);try{return decodeURIComponent(escape(e))}catch{return e}}static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class Gh extends Ne{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Q_ extends Ys{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=this,a=Ri.get(t);if(a!==void 0){if(r.manager.itemStart(t),a.then){a.then(l=>{e&&e(l),r.manager.itemEnd(t)}).catch(l=>{i&&i(l)});return}return setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0),a}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const c=fetch(t,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ri.add(t,l),e&&e(l),r.manager.itemEnd(t),l}).catch(function(l){i&&i(l),Ri.remove(t),r.manager.itemError(t),r.manager.itemEnd(t)});Ri.add(t,c),r.manager.itemStart(t)}}class tv{constructor(t,e,n){this.binding=t,this.valueSize=n;let i,r,a;switch(e){case"quaternion":i=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":i=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:i=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=i,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const n=this.buffer,i=this.valueSize,r=t*i+i;let a=this.cumulativeWeight;if(a===0){for(let o=0;o!==i;++o)n[r+o]=n[o];a=e}else{a+=e;const o=e/a;this._mixBufferRegion(n,r,0,o,i)}this.cumulativeWeight=a}accumulateAdditive(t){const e=this.buffer,n=this.valueSize,i=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,i,0,t,n),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,n=this.buffer,i=t*e+e,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){const c=e*this._origIndex;this._mixBufferRegion(n,i,c,1-r,e)}a>0&&this._mixBufferRegionAdditive(n,i,this._addIndex*e,1,e);for(let c=e,l=e+e;c!==l;++c)if(n[c]!==n[c+e]){o.setValue(n,i);break}}saveOriginalState(){const t=this.binding,e=this.buffer,n=this.valueSize,i=n*this._origIndex;t.getValue(e,i);for(let r=n,a=i;r!==a;++r)e[r]=e[i+r%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let n=t;n<e;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[e+n]=this.buffer[t+n]}_select(t,e,n,i,r){if(i>=.5)for(let a=0;a!==r;++a)t[e+a]=t[n+a]}_slerp(t,e,n,i){Pe.slerpFlat(t,e,t,e,t,n,i)}_slerpAdditive(t,e,n,i,r){const a=this._workIndex*r;Pe.multiplyQuaternionsFlat(t,a,t,e,t,n),Pe.slerpFlat(t,e,t,e,t,a,i)}_lerp(t,e,n,i,r){const a=1-i;for(let o=0;o!==r;++o){const c=e+o;t[c]=t[c]*a+t[n+o]*i}}_lerpAdditive(t,e,n,i,r){for(let a=0;a!==r;++a){const o=e+a;t[o]=t[o]+t[n+a]*i}}}const el="\\[\\]\\.:\\/",ev=new RegExp("["+el+"]","g"),nl="[^"+el+"]",nv="[^"+el.replace("\\.","")+"]",iv=/((?:WC+[\/:])*)/.source.replace("WC",nl),sv=/(WCOD+)?/.source.replace("WCOD",nv),rv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nl),av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nl),ov=new RegExp("^"+iv+sv+rv+av+"$"),cv=["material","materials","bones","map"];class lv{constructor(t,e,n){const i=n||ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();const n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){const n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}}class ie{constructor(t,e,n){this.path=e,this.parsedPath=n||ie.parseTrackName(e),this.node=ie.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new ie.Composite(t,e,n):new ie(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ev,"")}static parseTrackName(t){const e=ov.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){const r=n.nodeName.substring(i+1);cv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){const n=function(r){for(let a=0;a<r.length;a++){const o=r[a];if(o.name===e||o.uuid===e)return o;const c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,n=e.objectName,i=e.propertyName;let r=e.propertyIndex;if(t||(t=ie.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}const a=t[i];if(a===void 0){const l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}ie.Composite=lv;ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ie.prototype.GetterByBindingType=[ie.prototype._getValue_direct,ie.prototype._getValue_array,ie.prototype._getValue_arrayElement,ie.prototype._getValue_toArray];ie.prototype.SetterByBindingTypeAndVersioning=[[ie.prototype._setValue_direct,ie.prototype._setValue_direct_setNeedsUpdate,ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_array,ie.prototype._setValue_array_setNeedsUpdate,ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_arrayElement,ie.prototype._setValue_arrayElement_setNeedsUpdate,ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ie.prototype._setValue_fromArray,ie.prototype._setValue_fromArray_setNeedsUpdate,ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class uv{constructor(t,e,n=null,i=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=n,this.blendMode=i;const r=e.tracks,a=r.length,o=new Array(a),c={endingStart:ys,endingEnd:ys};for(let l=0;l!==a;++l){const u=r[l].createInterpolant(null);o[l]=u,u.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=zd,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,n){if(t.fadeOut(e),this.fadeIn(e),n){const i=this._clip.duration,r=t._clip.duration,a=r/i,o=i/r;t.warp(1,a,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,n){return t.crossFadeFrom(this,e,n)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,n){const i=this._mixer,r=i.time,a=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=i._lendControlInterpolant(),this._timeScaleInterpolant=o);const c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+n,l[0]=t/a,l[1]=e/a,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,n,i){if(!this.enabled){this._updateWeight(t);return}const r=this._startTime;if(r!==null){const c=(t-r)*n;c<0||n===0?e=0:(this._startTime=null,e=n*c)}e*=this._updateTimeScale(t);const a=this._updateTime(e),o=this._updateWeight(t);if(o>0){const c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Od:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulateAdditive(o);break;case Gc:default:for(let u=0,h=c.length;u!==h;++u)c[u].evaluate(a),l[u].accumulate(i,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const n=this._weightInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopFading(),i===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const n=this._timeScaleInterpolant;if(n!==null){const i=n.evaluate(t)[0];e*=i,t>n.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,n=this.loop;let i=this.time+t,r=this._loopCount;const a=n===Fd;if(t===0)return r===-1?i:a&&(r&1)===1?e-i:i;if(n===dh){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(i>=e)i=e;else if(i<0)i=0;else{this.time=i;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(r===-1&&(t>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),i>=e||i<0){const o=Math.floor(i/e);i-=e*o,r+=Math.abs(o);const c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,i=t>0?e:0,this.time=i,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(c===1){const l=t<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=i,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=i;if(a&&(r&1)===1)return e-i}return i}_setEndings(t,e,n){const i=this._interpolantSettings;n?(i.endingStart=Ms,i.endingEnd=Ms):(t?i.endingStart=this.zeroSlopeAtStart?Ms:ys:i.endingStart=Ta,e?i.endingEnd=this.zeroSlopeAtEnd?Ms:ys:i.endingEnd=Ta)}_scheduleFading(t,e,n){const i=this._mixer,r=i.time;let a=this._weightInterpolant;a===null&&(a=i._lendControlInterpolant(),this._weightInterpolant=a);const o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=e,o[1]=r+t,c[1]=n,this}}const hv=new Float32Array(1);class dv extends es{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const n=t._localRoot||this._root,i=t._clip.tracks,r=i.length,a=t._propertyBindings,o=t._interpolants,c=n.uuid,l=this._bindingsByRootAndName;let u=l[c];u===void 0&&(u={},l[c]=u);for(let h=0;h!==r;++h){const d=i[h],f=d.name;let m=u[f];if(m!==void 0)++m.referenceCount,a[h]=m;else{if(m=a[h],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,f));continue}const _=e&&e._propertyBindings[h].binding.parsedPath;m=new tv(ie.create(n,f,_),d.ValueTypeName,d.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,f),a[h]=m}o[h].resultBuffer=m.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const n=(t._localRoot||this._root).uuid,i=t._clip.uuid,r=this._actionsByClip[i];this._bindAction(t,r&&r.knownActions[0]),this._addInactiveAction(t,i,n)}const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,n){const i=this._actions,r=this._actionsByClip;let a=r[e];if(a===void 0)a={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,r[e]=a;else{const o=a.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=i.length,i.push(t),a.actionByRoot[n]=t}_removeInactiveAction(t){const e=this._actions,n=e[e.length-1],i=t._cacheIndex;n._cacheIndex=i,e[i]=n,e.pop(),t._cacheIndex=null;const r=t._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],u=t._byClipCacheIndex;l._byClipCacheIndex=u,c[u]=l,c.pop(),t._byClipCacheIndex=null;const h=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete h[d],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let n=0,i=e.length;n!==i;++n){const r=e[n];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(t){const e=this._actions,n=t._cacheIndex,i=this._nActiveActions++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackAction(t){const e=this._actions,n=t._cacheIndex,i=--this._nActiveActions,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_addInactiveBinding(t,e,n){const i=this._bindingsByRootAndName,r=this._bindings;let a=i[e];a===void 0&&(a={},i[e]=a),a[n]=t,t._cacheIndex=r.length,r.push(t)}_removeInactiveBinding(t){const e=this._bindings,n=t.binding,i=n.rootNode.uuid,r=n.path,a=this._bindingsByRootAndName,o=a[i],c=e[e.length-1],l=t._cacheIndex;c._cacheIndex=l,e[l]=c,e.pop(),delete o[r],Object.keys(o).length===0&&delete a[i]}_lendBinding(t){const e=this._bindings,n=t._cacheIndex,i=this._nActiveBindings++,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_takeBackBinding(t){const e=this._bindings,n=t._cacheIndex,i=--this._nActiveBindings,r=e[i];t._cacheIndex=i,e[i]=t,r._cacheIndex=n,e[n]=r}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let n=t[e];return n===void 0&&(n=new Nh(new Float32Array(2),new Float32Array(2),1,hv),n.__cacheIndex=e,t[e]=n),n}_takeBackControlInterpolant(t){const e=this._controlInterpolants,n=t.__cacheIndex,i=--this._nActiveControlInterpolants,r=e[i];t.__cacheIndex=i,e[i]=t,r.__cacheIndex=n,e[n]=r}clipAction(t,e,n){const i=e||this._root,r=i.uuid;let a=typeof t=="string"?wc.findByName(i,t):t;const o=a!==null?a.uuid:t,c=this._actionsByClip[o];let l=null;if(n===void 0&&(a!==null?n=a.blendMode:n=Gc),c!==void 0){const h=c.actionByRoot[r];if(h!==void 0&&h.blendMode===n)return h;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;const u=new uv(this,a,e,n);return this._bindAction(u,l),this._addInactiveAction(u,o,r),u}existingAction(t,e){const n=e||this._root,i=n.uuid,r=typeof t=="string"?wc.findByName(n,t):t,a=r?r.uuid:t,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[i]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let n=e-1;n>=0;--n)t[n].stop();return this}update(t){t*=this.timeScale;const e=this._actions,n=this._nActiveActions,i=this.time+=t,r=Math.sign(t),a=this._accuIndex^=1;for(let l=0;l!==n;++l)e[l]._update(i,t,r,a);const o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,n=t.uuid,i=this._actionsByClip,r=i[n];if(r!==void 0){const a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){const l=a[o];this._deactivateAction(l);const u=l._cacheIndex,h=e[e.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,h._cacheIndex=u,e[u]=h,e.pop(),this._removeInactiveBindingsForAction(l)}delete i[n]}}uncacheRoot(t){const e=t.uuid,n=this._actionsByClip;for(const a in n){const o=n[a].actionByRoot,c=o[e];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}const i=this._bindingsByRootAndName,r=i[e];if(r!==void 0)for(const a in r){const o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const n=this.existingAction(t,e);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Pc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Pc);const M={YAR:40,ZC:206,ZK:-200,SP:3.6,SPK:-55,SPG:196,SPY:1.5,YILANLI:38,ORME:74.6,BITIS:10,RY:20,POD:3.2,YURU:1.4,SIRA:25,BAS:.64,YUK:.42,GAL:3.6,SUT:5.2,NDUZ:34,NYAY:13,KATM:62};M.TEPE=M.POD+M.SIRA*M.YUK;M.DER=M.YURU+M.SIRA*M.BAS;M.MOD=(M.ZC-M.ZK)/M.NDUZ;M.NM=2*M.NDUZ+M.NYAY;M.KATG=M.MOD;M.KATZ=M.ZC-(M.KATM-M.NDUZ-M.NYAY+1)*M.MOD;M.BITIS=M.KATZ;M.LE1=M.BITIS-M.SPK;M.LN=Math.PI*M.RY;M.LW=M.SPG-M.SPK;M.LS=Math.PI*M.RY;M.LE2=M.SPG-M.BITIS;M.SN=M.LE1;M.SW=M.SN+M.LN;M.SS=M.SW+M.LW;M.SE=M.SS+M.LS;M.TUR=M.SE+M.LE2;M.TURLAR=7;M.KAPI=[-37,-31,-25,-19,-13,-7,7,13,19,25,31,37];M.KAPIEN=1.9;M.KAPIDER=9.4;const yn=(s,t)=>(s-t+M.TUR*1.5)%M.TUR-M.TUR/2;function Vh(s,t,e,n){const i=M.SP+t;if(s=(s%M.TUR+M.TUR)%M.TUR,s<M.SN)e.set(i,0,M.BITIS-s);else if(s<M.SW){const r=(s-M.SN)/M.RY;e.set(Math.cos(r)*i,0,M.SPK-Math.sin(r)*i)}else if(s<M.SS)e.set(-i,0,M.SPK+(s-M.SW));else if(s<M.SE){const r=(s-M.SS)/M.RY;e.set(-Math.cos(r)*i,0,M.SPG+Math.sin(r)*i)}else e.set(i,0,M.SPG-(s-M.SE));return e}function Mr(s,t){return t<M.SPK?M.SN+Math.atan2(M.SPK-t,s)*M.RY:t>M.SPG?M.SS+Math.atan2(t-M.SPG,-s)*M.RY:s<0?M.SW+(t-M.SPK):t<=M.BITIS?M.BITIS-t:M.TUR-(t-M.BITIS)}function bn(s,t,e){const n=Math.min(Math.max(t,M.SPK),M.SPG),i=s,r=t-n,a=Math.hypot(i,r);return e&&(a>1e-5?e.set(i/a,0,r/a):e.set(s<0?-1:1,0,0)),a-M.SP}function fv(s,t=0){for(const e of M.KAPI)if(Math.abs(s-e)<M.KAPIEN+t)return e;return null}function Ca(s,t,e){let n,i,r;if(t<=M.ZC){n=M.YAR-Math.abs(s),i=s>0?-1:1,r=0;const a=t-M.ZK,o=a<n?fv(s):null;o!==null&&a>-M.KAPIDER?a<0&&(n=M.KAPIEN-Math.abs(s-o),i=s>o?-1:1):a<n&&(n=a,i=0,r=1)}else{const a=Math.hypot(s,t-M.ZC);n=M.YAR-a,i=-s/Math.max(a,1e-5),r=-(t-M.ZC)/Math.max(a,1e-5)}return e&&e.set(i,0,r),n}const fn=(s,t,e)=>new L(s,t,e),Me={uZaman:{value:0},uRuzgar:{value:new Ft(0,0,0,.25)},uGunes:{value:fn(.893,.407,-.19).normalize()},uIsik:{value:fn(1.31,1.065,.785)},uGok:{value:fn(.43,.425,.44)},uYer:{value:fn(.345,.27,.2)},uSis:{value:new Ft(1.28,1.06,.78,8e-4)},uSisGunes:{value:fn(2,1.5,.9)},uFirca:{value:null},uGY:{value:null},uGO:{value:null},uGU:{value:null},uGYM:{value:new Ut},uGOM:{value:new Ut},uGUM:{value:new Ut},uGolgeBoy:{value:new Ft(1/4096,1/2048,1/8192,1/2048)},uEkip:{value:[new Ft,new Ft,new Ft,new Ft]}},pv=`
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
}`,mv=`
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
}`;function _e(s={}){const t={};(s.tur||[]).forEach(i=>{t[i]=1}),s.cift===!0&&(t.CIFT=1);const e={...Me,uYazi:{value:s.yazi||null},uRenk:{value:fn(...s.renk||[1,1,1])},uRenk2:{value:fn(...s.renk2||[.08,.07,.07])},uBenek:{value:s.benek??1},uBlok:{value:new Ft(...s.blok||[1.6,.7,.02,1])},uParlak:{value:new Ft(...s.parlak||[0,0,0,0])},uFircaOlcek:{value:s.olcek??.35},uFircaGuc:{value:s.firca??.35},uLekeGuc:{value:s.leke??.35},uTarama:{value:s.tarama??.35},uYaziGuc:{value:s.yaziGuc??.5},uCizgi:{value:s.cizgi??1},uEsnek:{value:s.esnek??1}};s.iz&&(t.IZ=1,e.uIz={value:s.iz.rt.texture},e.uIzAlan={value:s.iz.alan});const n=new $e({glslVersion:Aa,defines:t,uniforms:e,vertexShader:pv,fragmentShader:mv,side:s.cift?Mn:Bn});return n.name=s.ad||"boya",n}function gv(){return new $e({glslVersion:Aa,side:Ye,depthWrite:!1,uniforms:{uFirca:Me.uFirca,uGunes:Me.uGunes,uZaman:Me.uZaman,uTepe:{value:fn(1.5,1.3,.96)},uOrta:{value:fn(1.95,1.5,.95)},uUfuk:{value:fn(2.5,1.85,1.08)},uGunesR:{value:fn(3,2.3,1.36)},uBulut:{value:fn(1.35,1.22,1.05)}},vertexShader:"varying vec3 vD; void main() { vD = position; vec4 p = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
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
}`})}const vs=new L;class _v{constructor(t,e={}){this.L=Me.uGunes.value;const n=e.yakin||4096,i=e.orta||2048,r=e.uzak||[8192,2048],a=(o,c)=>{const l=new Bh(16777215,0);return l.castShadow=!0,l.shadow.mapSize.set(o,c),t.add(l,l.target),l};this.yakin=a(n,n),this.orta=a(i,i),this.uzak=a(r[0],r[1]),this.uzak.shadow.autoUpdate=!1,this.z=this.L.clone(),this.x=new L(0,1,0).cross(this.z).normalize(),this.y=this.z.clone().cross(this.x),this._kur(this.yakin,34,n),this._kur(this.orta,150,i),this._uzakKur(),Me.uGolgeBoy.value.set(1/n,1/i,1/r[0],1/r[1]),Me.uGYM.value=this.yakin.shadow.matrix,Me.uGOM.value=this.orta.shadow.matrix,Me.uGUM.value=this.uzak.shadow.matrix}_kur(t,e,n){const i=t.shadow.camera;i.left=-e,i.right=e,i.top=e,i.bottom=-e,i.near=60,i.far=420,i.updateProjectionMatrix(),t.userData.piksel=2*e/n}_uzakKur(){const t=new L(0,10,28),e=t.clone().addScaledVector(this.L,420),n=[1e9,-1e9,1e9,-1e9,1e9,-1e9];for(const r of[-66,66])for(const a of[-1,38])for(const o of[-216,272]){const c=vs.set(r,a,o).sub(e),l=c.dot(this.x),u=c.dot(this.y),h=-c.dot(this.z);n[0]=Math.min(n[0],l),n[1]=Math.max(n[1],l),n[2]=Math.min(n[2],u),n[3]=Math.max(n[3],u),n[4]=Math.min(n[4],h),n[5]=Math.max(n[5],h)}const i=this.uzak.shadow.camera;i.left=n[0]-2,i.right=n[1]+2,i.bottom=n[2]-2,i.top=n[3]+2,i.near=n[4]-5,i.far=n[5]+5,i.updateProjectionMatrix(),this.uzak.position.copy(e),this.uzak.target.position.copy(t),this.uzakOlcu=[(i.right-i.left)/this.uzak.shadow.mapSize.x,(i.top-i.bottom)/this.uzak.shadow.mapSize.y]}guncelle(t,e){const n=(i,r)=>{vs.copy(t).addScaledVector(e,r),vs.y=0;const a=i.userData.piksel,o=Math.round(vs.dot(this.x)/a)*a,c=Math.round(vs.dot(this.y)/a)*a,l=vs.dot(this.z);i.target.position.set(0,0,0).addScaledVector(this.x,o).addScaledVector(this.y,c).addScaledVector(this.z,l),i.position.copy(i.target.position).addScaledVector(this.L,240)};n(this.yakin,12),n(this.orta,55),Me.uGY.value=this.yakin.shadow.map?this.yakin.shadow.map.texture:null,Me.uGO.value=this.orta.shadow.map?this.orta.shadow.map.texture:null,Me.uGU.value=this.uzak.shadow.map?this.uzak.shadow.map.texture:null}pisir(t,e,n,i,r){i.traverse(o=>{o.isMesh&&!o.userData.golgesiz&&(o.castShadow=!0)});const a=r.visible;r.visible=!1,this.uzak.shadow.needsUpdate=!0,t.render(e,n),i.traverse(o=>{o.isMesh&&(o.castShadow=!1)}),r.visible=a,Me.uGU.value=this.uzak.shadow.map?this.uzak.shadow.map.texture:null}}const Hh=new Ne;Hh.setAttribute("position",new Ae([-1,-1,0,3,-1,0,-1,3,0],3));const vv="varying vec2 vUv; void main() { vUv = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",xv=`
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
}`,yv=`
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
}`;class Mv{constructor(t,e,n=!1){this.r=t,this.kam=new Ba(-1,1,1,-1,0,1),this.ic=1,this.rtA=new Vn(4,4,{count:2,type:ts,minFilter:Ie,magFilter:Ie,depthTexture:new Yc(4,4)}),this.rtA.textures[1].minFilter=this.rtA.textures[1].magFilter=Ve,this.rtB=new Vn(4,4,{type:ts,minFilter:Ie,magFilter:Ie,depthBuffer:!1});const i=(a,o)=>new $e({uniforms:o,vertexShader:vv,fragmentShader:a,depthTest:!1,depthWrite:!1});this.boyaM=i(xv,{tRenk:{value:this.rtA.textures[0]},tNormal:{value:this.rtA.textures[1]},tDerin:{value:this.rtA.depthTexture},uCoz:{value:new Kt(4,4)},uNF:{value:new Kt(.3,1500)},uBoy:{value:3.2},uCizgi:{value:1},uKalin:{value:1.3},uCRenk:{value:new L(.105,.068,.05)},uHam:{value:0}}),this.sonM=i(yv,{tGirdi:{value:this.rtB.texture},tKagit:{value:e},uDoy:{value:.99},uKon:{value:1.21},uKose:{value:.34},uPoz:{value:.375},uOl:{value:1},uKarart:{value:0},uTaban:{value:1.5},uKaldir:{value:.06},tDerin:{value:this.rtA.depthTexture},uNF:{value:new Kt(.3,1500)},uHiz:{value:new Ft(.5,.5,0,1.78)},uKor1:{value:new Ft(.5,.4,.1,0)},uKor2:{value:new Ft(.5,.4,.1,0)}}),this.sonM.defines={TAP:n?6:9};const r=a=>{const o=new Va,c=new fe(Hh,a);return c.frustumCulled=!1,o.add(c),o};this.sahB=r(this.boyaM),this.sahS=r(this.sonM)}boyut(t,e,n){this.ic=n;const i=Math.max(8,Math.round(t*n)),r=Math.max(8,Math.round(e*n));i===this.rtA.width&&r===this.rtA.height||(this.rtA.setSize(i,r),this.rtB.setSize(i,r),this.boyaM.uniforms.uCoz.value.set(i,r),this.sonM.uniforms.uOl.value=e/1080)}ciz(t,e,n){const i=this.r;i.setRenderTarget(this.rtA),i.render(t,e),this.boyaM.uniforms.uNF.value.set(e.near,e.far),this.sonM.uniforms.uNF.value.set(e.near,e.far),this.sonM.uniforms.uHiz.value.w=e.aspect,i.setRenderTarget(this.rtB),i.render(this.sahB,this.kam),n&&(i.autoClear=!1,i.render(n,e),i.autoClear=!0),i.setRenderTarget(null),i.render(this.sahS,this.kam)}}class Be{constructor(){this.p=[],this.c=[],this.u=[],this.i=[],this.n=0}v(t,e,n,i,r=0,a=0){return this.p.push(t,e,n),this.c.push(i[0],i[1],i[2],i[3]??1),this.u.push(r,a),this.n++}dort(t,e,n,i,r,a,o){const c=e[0]-t[0],l=e[1]-t[1],u=e[2]-t[2],h=i[0]-t[0],d=i[1]-t[1],f=i[2]-t[2];let m=l*f-u*d,_=u*h-c*f,g=c*d-l*h;if(m*m+_*_+g*g<1e-12){const b=n[0]-t[0],w=n[1]-t[1],C=n[2]-t[2];m=l*C-u*w,_=u*b-c*C,g=c*w-l*b}const p=a?m*a[0]+_*a[1]+g*a[2]<0:!1,x=Array.isArray(r[0])?r:[r,r,r,r],y=this.n,v=[t,e,n,i];for(let b=0;b<4;b++)this.v(v[b][0],v[b][1],v[b][2],x[b],o?o[b][0]:0,o?o[b][1]:0);return p?this.i.push(y,y+2,y+1,y,y+3,y+2):this.i.push(y,y+1,y+2,y,y+2,y+3),this}kutu(t,e,n,i,r,a,o,c={}){const l=Math.cos(c.ry||0),u=Math.sin(c.ry||0),h=i/2,d=r/2,f=a/2,m=c.alt!=null?[o[0]*c.alt,o[1]*c.alt,o[2]*c.alt,o[3]??1]:o,_=c.u0||0,g=(y,v,b)=>[t+y*l+b*u,e+v,n-y*u+b*l],p=(y,v)=>[y*l+v*u,0,-y*u+v*l],x=(y,v,b,w,C,I,E)=>this.dort(g(y,-d,v),g(b,-d,w),g(b,d,w),g(y,d,v),[m,m,o,o],p(C,I),[[_,e-d],[_+E,e-d],[_+E,e+d],[_,e+d]]);return x(-h,f,h,f,0,1,i),x(h,-f,-h,-f,0,-1,i),x(h,f,h,-f,1,0,a),x(-h,-f,-h,f,-1,0,a),c.ustYok||this.dort(g(-h,d,-f),g(h,d,-f),g(h,d,f),g(-h,d,f),c.ust?[o[0]*c.ust,o[1]*c.ust,o[2]*c.ust,o[3]??1]:o,[0,1,0],[[0,0],[i,0],[i,a],[0,a]]),c.altVar&&this.dort(g(-h,-d,-f),g(h,-d,-f),g(h,-d,f),g(-h,-d,f),m,[0,-1,0]),this}torna(t,e,n,i,r,a=16,o={}){const c=o.a0??0,l=o.a1??Math.PI*2,u=Array.isArray(r[0])?r:i.map(()=>r),h=o.duz!==!1,d=o.ur??1,f=(_,g,p)=>{const x=this.n;for(let y=0;y<=a;y++){const v=c+(l-c)*y/a;this.v(t+Math.cos(v)*_,e+g,n+Math.sin(v)*_,p,v*d,e+g)}return x};let m=h?-1:f(i[0][0],i[0][1],u[0]);for(let _=0;_<i.length-1;_++){const g=h?f(i[_][0],i[_][1],u[_]):m,p=f(i[_+1][0],i[_+1][1],u[_+1]);for(let x=0;x<a;x++)this.i.push(g+x,p+x,p+x+1,g+x,p+x+1,g+x+1);m=p}if(o.kapak){const[_,g]=i[i.length-1],p=u[u.length-1],x=this.v(t,e+g,n,p),y=f(_,g,p);for(let v=0;v<a;v++)this.i.push(x,y+v+1,y+v)}return this}kare(t,e,n,i,r,a,o,c={}){const l=[[-1,-1],[1,-1],[1,1],[-1,1]],u=c.k1||o,h=Math.cos(c.ry||0),d=Math.sin(c.ry||0),f=(m,_,g)=>[t+m*h+g*d,_,n-m*d+g*h];for(let m=0;m<4;m++){const _=l[m],g=l[(m+1)%4],p=i/2,x=a/2,y=(_[0]+g[0])/2,v=(_[1]+g[1])/2,b=c.yuzUv?[[(m+1)/4,0],[m/4,0],[m/4,1],[(m+1)/4,1]]:c.tekUv?[[1,0],[0,0],[0,1],[1,1]]:[[m*7.3,e],[m*7.3+i,e],[m*7.3+i,r],[m*7.3,r]];this.dort(f(_[0]*p,e,_[1]*p),f(g[0]*p,e,g[1]*p),f(g[0]*x,r,g[1]*x),f(_[0]*x,r,_[1]*x),[o,o,u,u],[y*h+v*d,.001,-y*d+v*h],b)}return c.ust!==!1&&this.dort(f(-a/2,r,-a/2),f(a/2,r,-a/2),f(a/2,r,a/2),f(-a/2,r,a/2),u,[0,1,0]),this}boru(t,e,n,i=8,r={}){const a=t.length,o=!!r.kapali,c=typeof e=="function"?e:()=>e,l=typeof n=="function"?n:()=>n,u=r.yass??1,h=new L,d=new L,f=new L,m=new L;let _=null;const g=[];for(let x=0;x<a;x++){const y=t[o?(x-1+a)%a:Math.max(x-1,0)],v=t[o?(x+1)%a:Math.min(x+1,a-1)];h.set(v[0]-y[0],v[1]-y[1],v[2]-y[2]).normalize(),_?d.copy(_):(d.set(0,1,0),Math.abs(h.y)>.9&&d.set(1,0,0)),d.addScaledVector(h,-d.dot(h)).normalize(),f.crossVectors(h,d),_=d.clone();const b=a>1?x/(a-1):0,w=c(b),C=l(b),I=this.n;for(let E=0;E<=i;E++){const S=E/i*Math.PI*2;m.set(0,0,0).addScaledVector(d,Math.cos(S)*w*u).addScaledVector(f,Math.sin(S)*w),this.v(t[x][0]+m.x,t[x][1]+m.y,t[x][2]+m.z,C,E/i,b)}g.push(I)}const p=o?a:a-1;for(let x=0;x<p;x++){const y=g[x],v=g[(x+1)%a];for(let b=0;b<i;b++)this.i.push(y+b,y+b+1,v+b+1,y+b,v+b+1,v+b)}if(!o&&r.uc!==!1)for(const[x,y]of[[0,!0],[a-1,!1]]){const v=this.v(t[x][0],t[x][1],t[x][2],l(x?1:0));for(let b=0;b<i;b++)y?this.i.push(v,g[x]+b+1,g[x]+b):this.i.push(v,g[x]+b,g[x]+b+1)}return this}kure(t,e,n,i,r,a=12,o={}){const c=o.halka||Math.max(4,a>>1),l=[];for(let u=0;u<=c;u++){const h=-Math.PI/2+Math.PI*u/c;l.push([Math.max(Math.cos(h),0)*i,Math.sin(h)*i*(o.sy??1)])}return this.torna(t,e,n,l,r,a,{duz:!1})}isaret(){return this.n}donustur(t,e){const n=new L;for(let i=t;i<this.n;i++)n.set(this.p[i*3],this.p[i*3+1],this.p[i*3+2]).applyMatrix4(e),this.p[i*3]=n.x,this.p[i*3+1]=n.y,this.p[i*3+2]=n.z;return this}ekle(t,e,n){const i=t.attributes.position,r=t.attributes.aRenk||t.attributes.color,a=t.index,o=new L,c=this.n;for(let l=0;l<i.count;l++){o.fromBufferAttribute(i,l).applyMatrix4(e);const u=r?r.getX(l):1;this.v(o.x,o.y,o.z,[n[0]*u,n[1]*u,n[2]*u,1])}if(a)for(let l=0;l<a.count;l++)this.i.push(c+a.getX(l));else for(let l=0;l<i.count;l++)this.i.push(c+l);return this}bitir(){const t=new Ne;return t.setAttribute("position",new Ae(this.p,3)),t.setAttribute("aRenk",new Ae(this.c,4)),t.setAttribute("uv",new Ae(this.u,2)),t.setIndex(this.i),t.computeVertexNormals(),t.computeBoundingSphere(),t.computeBoundingBox(),t}}function Sv(s){let t=s>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}const ka=-(M.YAR+1),Wh=M.YAR+1,Ia=M.ZK-3,Xh=M.ZC+M.YAR+1,Ev=`attribute vec2 aP; attribute vec4 aK; varying vec4 vK;
void main() { vK = aK; gl_Position = vec4((aP - vec2(${ka.toFixed(1)}, ${Ia.toFixed(1)})) * vec2(${(2/(Wh-ka)).toFixed(6)}, ${(2/(Xh-Ia)).toFixed(6)}) - 1.0, 0.0, 1.0); }`,Tv=`varying vec4 vK;
void main() { float k = length(vK.xy); float t = 1.0 - smoothstep(vK.w * 0.44, vK.w, k); gl_FragColor = vec4(t, t, t, (1.0 - smoothstep(0.72, 1.0, k)) * vK.z); }`,Av="void main() { gl_FragColor = vec4(1.0 / 255.0); }",bv=`varying vec4 vK;
void main() { float k = length(vK.xy); gl_FragColor = vec4(0.0, 0.0, 0.0, (1.0 - smoothstep(0.3, 1.0, k)) * vK.z); }`;class Ru{constructor(t,e,n){this.en=n,this.n=0,this.P=new Float32Array(n*8),this.K=new Float32Array(n*16);const i=new Ne,r=new Uint16Array(n*6);for(let a=0;a<n;a++)r.set([a*4,a*4+1,a*4+2,a*4+2,a*4+1,a*4+3],a*6);this.aP=new ve(this.P,2).setUsage(xr),this.aK=new ve(this.K,4).setUsage(xr),i.setAttribute("aP",this.aP),i.setAttribute("aK",this.aK),i.setIndex(new ve(r,1)),i.setDrawRange(0,0),this.ag=new fe(i,new $e({vertexShader:Ev,fragmentShader:t,depthTest:!1,depthWrite:!1,transparent:!0,blending:Na,blendEquation:ri,...e})),this.ag.frustumCulled=!1}dortgen(t,e,n,i,r,a,o,c,l,u,h){if(this.n>=this.en)return;const d=this.n++,f=this.P,m=this.K,_=d*8,g=d*16,p=h?1:0;f[_]=t,f[_+1]=e,f[_+2]=n,f[_+3]=i,f[_+4]=r,f[_+5]=a,f[_+6]=o,f[_+7]=c,m[g]=-1,m[g+1]=-p,m[g+4]=1,m[g+5]=-p,m[g+8]=-1,m[g+9]=p,m[g+12]=1,m[g+13]=p;for(let x=0;x<4;x++)m[g+x*4+2]=l,m[g+x*4+3]=u}nokta(t,e,n,i,r){this.dortgen(t-n,e-n,t+n,e-n,t-n,e+n,t+n,e+n,i,r,!0)}yolla(){const t=this.n;this.ag.geometry.setDrawRange(0,t*6),t&&(this.aP.clearUpdateRanges(),this.aP.addUpdateRange(0,t*8),this.aP.needsUpdate=!0,this.aK.clearUpdateRanges(),this.aK.addUpdateRange(0,t*16),this.aK.needsUpdate=!0,this.n=0)}}class wv{constructor(t={}){const e=t.kucuk?512:1024,n=t.kucuk?2048:4096;this.rt=new Vn(e,n,{format:an,type:Gn,depthBuffer:!1,stencilBuffer:!1,generateMipmaps:!0,minFilter:Fn,magFilter:Ie,colorSpace:zn}),this.rt.texture.anisotropy=t.kucuk?4:8,this.rt.texture.name="izler",this.alan=new Ft(ka,Ia,1/(Wh-ka),1/(Xh-Ia)),this.oluk=new Ru(Tv,{blendSrc:Sa,blendDst:Cs,blendSrcAlpha:fa,blendDstAlpha:bi},96),this.ez=new Ru(bv,{blendSrc:fa,blendDst:bi,blendSrcAlpha:bi,blendDstAlpha:Cs},160),this.sol=new fe(new Er(2,2),new $e({vertexShader:"void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:Av,depthTest:!1,depthWrite:!1,transparent:!0,blending:Na,blendEquation:Qu,blendSrc:bi,blendDst:bi,blendEquationAlpha:ri,blendSrcAlpha:fa,blendDstAlpha:bi})),this.sol.frustumCulled=!1,this.sol.renderOrder=-1,this.sol.visible=!1,this.solT=0,this.sahne=new Va,this.sahne.add(this.sol,this.ez.ag,this.oluk.ag),this.ez.ag.renderOrder=0,this.oluk.ag.renderOrder=1,this.kam=new Hc,this.atSon=new Float32Array(32).fill(NaN),this.son=new Float32Array(64).fill(NaN),this.temiz=!1,this.sayac=0,this._renk=new Ot}teker(t,e,n,i,r,a){this.parca(t*4,e,n,a),this.parca(t*4+2,i,r,a)}parca(t,e,n,i){const r=this.son,a=r[t],o=r[t+1];if(a!==a){r[t]=e,r[t+1]=n;return}const c=e-a,l=n-o,u=Math.hypot(c,l);if(u<.12||(r[t]=e,r[t+1]=n,u>4))return;const h=.21,d=-l/u*h,f=c/u*h;this.oluk.dortgen(a+d,o+f,a-d,o-f,e+d,n+f,e-d,n-f,Math.min(1,i)*.85,.5,!1)}kes(t){const e=this.son,n=t*4;e[n]=e[n+2]=NaN}serit(t,e,n){const i=this.atSon,r=t*2,a=i[r],o=i[r+1];if(a!==a){i[r]=e,i[r+1]=n;return}const c=e-a,l=n-o,u=Math.hypot(c,l);if(u<.35||(i[r]=e,i[r+1]=n,u>5))return;const h=2.15,d=-l/u*h,f=c/u*h;this.ez.dortgen(a+d,o+f,a-d,o-f,e+d,n+f,e-d,n-f,.34,1,!1)}seritKes(t){this.atSon[t*2]=NaN}nal(t,e){this.ez.nokta(t,e,.17,.5,1)}surt(t,e){this.oluk.nokta(t,e,.62,.3,.95),this.ez.nokta(t,e,.9,.25,1)}sil(){this.temiz=!1,this.solT=0,this.son.fill(NaN),this.atSon.fill(NaN),this.oluk.n=0,this.ez.n=0}guncelle(t,e=0){if(this.solT+=e,this.sol.visible=this.solT>.75,this.sol.visible&&(this.solT=0),this.temiz&&!this.oluk.n&&!this.ez.n&&!this.sol.visible)return;const n=t.getRenderTarget(),i=t.autoClear;if(t.autoClear=!1,t.setRenderTarget(this.rt),!this.temiz){const r=t.getClearAlpha();t.getClearColor(this._renk),t.setClearColor(0,0),t.clear(!0,!1,!1),t.setClearColor(this._renk,r),this.temiz=!0}this.oluk.yolla(),this.ez.yolla(),t.render(this.sahne,this.kam),t.setRenderTarget(n),t.autoClear=i}}const yt={mermer:[.8,.74,.6],tas:[.74,.66,.52],kizil:[.5,.085,.07],altin:[.8,.58,.2],kiremit:[.62,.3,.19],ahsap:[.34,.215,.12],bronz:[.3,.4,.33],granit:[.62,.37,.31],su:[.22,.46,.47],kum:[.625,.462,.322],koyu:[.115,.085,.065],mor:[.33,.1,.3],mavi:[.13,.27,.5],yesil:[.17,.38,.2],beyaz:[.86,.82,.72]},Dt=(s,t)=>[s[0]*t,s[1]*t,s[2]*t];function Rv(s,t={}){const e=new wv({kucuk:t.mobil});return{izler:e,mermer:_e({ad:"mermer",olcek:.3,firca:.26,leke:.4,tarama:.3}),tas:_e({ad:"tas",tur:["BLOK"],blok:[1.9,.8,.022,1],olcek:.32,firca:.3,leke:.46,tarama:.35}),orme:_e({ad:"orme",tur:["BLOK"],blok:[.92,.46,.03,1],olcek:.55,firca:.46,leke:.55,tarama:.4}),kiremit:_e({ad:"kiremit",tur:["BLOK"],blok:[.36,.62,.045,0],olcek:.4,firca:.4,leke:.5}),granit:_e({ad:"granit",tur:["YAZI"],yazi:s.hiyero,yaziGuc:.58,olcek:.9,firca:.3,leke:.42,tarama:.3}),kabartma:_e({ad:"kabartma",tur:["KABARTMA"],yazi:s.kabartma,olcek:.5,firca:.24,leke:.3,tarama:.3}),altin:_e({ad:"altin",olcek:.9,firca:.3,leke:.3,tarama:.3,parlak:[1.05,.74,.3,14]}),bronz:_e({ad:"bronz",olcek:.9,firca:.45,leke:.6,parlak:[.42,.4,.22,18]}),bayrak:_e({ad:"bayrak",tur:["BAYRAK","AMBLEM"],yazi:s.amblem,cift:!0,olcek:.7,firca:.3,leke:.35}),ahsap:_e({ad:"ahsap",olcek:.8,firca:.5,leke:.4}),su:_e({ad:"su",tur:["SU"],olcek:.3,firca:.2,leke:.2,tarama:0,parlak:[.9,.8,.6,40]}),kum:_e({ad:"kum",tur:["ZEMIN"],renk:yt.kum,renk2:[.38,.25,.145],tarama:.15,iz:e}),kalabalik:_e({ad:"kalabalik",tur:["KALABALIK","UZAK"],olcek:.8,firca:.3,leke:.2,tarama:.35,cizgi:.5}),kalabalikYakin:_e({ad:"kalabalikYakin",tur:["KALABALIK"],cift:"duz",olcek:.8,firca:.3,leke:.2,tarama:.35,cizgi:.6}),uzak:_e({ad:"uzak",olcek:.05,firca:.3,leke:.4,tarama:.1,cizgi:.6})}}function Un(s,t){if(s<M.NDUZ)return{x:-M.YAR,z:M.ZK+(s+t)*M.MOD,nx:-1,nz:0,yol:(s+t)*M.MOD};if(s<M.NDUZ+M.NYAY){const e=Math.PI-(s-M.NDUZ+t)*Math.PI/M.NYAY;return{x:Math.cos(e)*M.YAR,z:M.ZC+Math.sin(e)*M.YAR,nx:Math.cos(e),nz:Math.sin(e),yol:M.NDUZ*M.MOD+(s-M.NDUZ+t)*Math.PI*M.YAR/M.NYAY}}return{x:M.YAR,z:M.ZC-(s-M.NDUZ-M.NYAY+t)*M.MOD,nx:1,nz:0,yol:M.NDUZ*M.MOD+Math.PI*M.YAR+(s-M.NDUZ-M.NYAY+t)*M.MOD}}const li=(s,t,e)=>[s.x+s.nx*t,e,s.z+s.nz*t],Ge=12,Yh=s=>s===M.KATM||s===M.KATM+1,Kh=s=>s>=M.NDUZ&&s<M.NDUZ+M.NYAY,Cv=[10,24,M.NDUZ+6,M.NDUZ+M.NYAY+8,M.NDUZ+M.NYAY+27],ue=s=>Dt(yt.mermer,s),en=s=>Dt(yt.tas,s),kv=(()=>{const s=[[-.14,0,en(.78),en(.95),"tas"],[-.14,.45,en(.98),null,"tas"],[0,.45,en(.84),en(1),"tas"],[0,M.POD-.3,en(.74),null,"tas"],[-.16,M.POD-.3,en(1),null,"tas"],[-.16,M.POD,en(1.02),null,"tas"],[-.05,M.POD,en(.95),en(1.02),"tas"],[-.05,M.POD+.95,en(1.04),null,"mer"],[.27,M.POD+.95,ue(.84),ue(.7),"mer"],[.27,M.POD,ue(.8),ue(.88),"mer"]];for(let t=0;t<M.SIRA;t++){const e=M.YURU+t*M.BAS,n=M.POD+t*M.YUK;if(!(t===Ge||t===Ge+1)){if(t===Ge+2){s.push([e,M.POD+Ge*M.YUK,ue(.88),ue(1),"mer"],[e,n+M.YUK,ue(.8),ue(.7),"mer"]);continue}s.push([e,n,ue(.5),ue(.62),"mer"],[e,n+M.YUK,ue(.74),ue(.66),"mer"])}}return s.push([M.DER,M.TEPE,ue(.82),ue(.76),"mer"],[M.DER+M.GAL-.35,M.TEPE,ue(.72),ue(.9),"mer"],[M.DER+M.GAL-.35,M.TEPE+1,ue(1),null,"mer"],[M.DER+M.GAL,M.TEPE+1,en(.95),en(.6),"tas"],[M.DER+M.GAL,-14]),s})(),Tn=M.TEPE+M.SUT,Cu=s=>[[s,Tn,ue(.7),ue(.92),"mer"],[s,Tn+.75,ue(1),null,"mer"],[s+.6,Tn+.75,ue(.9),ue(.78),"mer"],[s+.6,Tn,ue(.58),null,"mer"],[s,Tn]],Iv=[[M.DER-.3,Tn+.78,Dt(yt.ahsap,1.1),null,"ah"],[M.DER-.3,Tn+.98,Dt(yt.kiremit,1.05),Dt(yt.kiremit,.92),"kir"],[M.DER+M.GAL+.45,Tn+2.15,Dt(yt.ahsap,.9),null,"ah"],[M.DER+M.GAL+.45,Tn+1.95,Dt(yt.ahsap,.55),Dt(yt.ahsap,.75),"ah"],[M.DER-.3,Tn+.78]];function hr(s,t,e,n){for(let i=0;i<n.length-1;i++){const[r,a,o,c,l]=n[i],[u,h]=n[i+1];if(!l)continue;const d=u-r,f=h-a,m=Math.hypot(d,f);if(m<1e-6)continue;const _=-f/m,g=d/m,p=(t.nx+e.nx)/2,x=(t.nz+e.nz)/2,y=Math.abs(f)<Math.abs(d),v=y?r:a,b=y?u:h,w=c||o;s[l].dort(li(t,r,a),li(e,r,a),li(e,u,h),li(t,u,h),[o,o,w,w],[p*_,g,x*_],[[t.yol,v],[e.yol,v],[e.yol,b],[t.yol,b]])}}function wi(s,t,e,n,i,r,a,o={}){const c=t.nz,l=-t.nx,u=4,h=7,d=[];for(let f=0;f<=h;f++){const m=[];for(let _=0;_<=u;_++){const g=(_/u-.5)*i,p=f/h*r,x=Math.pow(f/h,1.3)*(o.esnek??1),y=f===h?yt.altin:a;m.push(s.v(t.x+t.nx*e+c*g,n-p,t.z+t.nz*e+l*g,[y[0],y[1],y[2],x],1-_/u,1-(p-(o.amblemUst??.25))/i))}d.push(m)}for(let f=0;f<h;f++)for(let m=0;m<u;m++)s.i.push(d[f][m],d[f+1][m],d[f+1][m+1],d[f][m],d[f+1][m+1],d[f][m+1])}function Zi(s,t,e,n,i,r={}){const a=[];for(let f=0;f<=12;f++){const m=Math.PI*f/12;a.push([Math.cos(m)*n,i+Math.sin(m)*n])}const o=[[n,0],...a,[-n,0]],c=r.d??.03,l=r.koyu||yt.koyu,u=r.kalin??.19,h=r.tasRenk||ue(1.04),d=f=>[f[0]*(1+u),f[1]<=0?0:i+(f[1]-i)*(1+u)];for(let f=0;f<o.length-1;f++){const m=o[f],_=o[f+1],g=t(0,i*.62,c),p=d(m),x=d(_);r.bos||s.tas.dort(g,t(m[0],m[1],c),t(_[0],_[1],c),g,[Dt(l,.7),l,l,Dt(l,.7)],e),s.mer.dort(t(m[0],m[1],c+.04),t(p[0],p[1],c+.04),t(x[0],x[1],c+.04),t(_[0],_[1],c+.04),h,e)}}function Pv(s,t){const e=Un(t,.5),n=e.nz,i=-e.nx;Zi(s,(r,a,o)=>[e.x-e.nx*o+n*r,a,e.z-e.nz*o+i*r],[-e.nx,0,-e.nz],1.4,1.45,{d:.17}),s.mer.kutu(e.x-e.nx*.24,1.45+1.4+.21,e.z-e.nz*.24,.34,.46,.12,ue(1.08),{ry:Math.atan2(e.nx,e.nz)})}const Co=[yt.mavi,yt.yesil,yt.kizil,yt.beyaz,[.62,.42,.12],[.5,.2,.1]],Lv={13:0,14:0,15:0,16:0,17:2,18:3,19:1,20:1,21:1,22:1};function Dv(s,t){const e=Lv[t],n=e!==void 0?7:2;let i=t*12.9898;const r=()=>{i+=1.7;const a=Math.sin(i*43.3)*43758.5453;return a-Math.floor(a)};for(let a=0;a<n;a++){let o=2+Math.floor(r()*(M.SIRA-4));(o===Ge||o===Ge+1)&&(o+=2);const c=Un(t,.1+.8*(a+r()*.7)/n),l=M.YURU+o*M.BAS+.3,u=M.POD+(o+1)*M.YUK+.9,h=2.5+r()*.9,d=c.nz,f=-c.nx,m=e!==void 0&&r()<.85?Co[e]:Co[Math.floor(r()*Co.length)],_=Dt(m,.85+r()*.3),g=r()<.5?1:-1,p=.85+r()*.4,x=.55+r()*.2,y=c.x+c.nx*l,v=c.z+c.nz*l,b=li(c,l,u+h/2);s.ah.kutu(b[0],b[1],b[2],.045,h,.045,Dt(yt.ahsap,.8));const w=[],C=4,I=2;for(let E=0;E<=I;E++){const S=[];for(let R=0;R<=C;R++){const P=R/C*p*g,D=u+h-.04-E/I*x*(1-.25*R/C);S.push(s.bay.v(y+d*P,D,v+f*P,[_[0],_[1],_[2],Math.pow(R/C,1.2)*1.4],0,0))}w.push(S)}for(let E=0;E<I;E++)for(let S=0;S<C;S++)s.bay.i.push(w[E][S],w[E+1][S],w[E+1][S+1],w[E][S],w[E+1][S+1],w[E][S+1])}}const Sr=()=>({tas:new Be,mer:new Be,kir:new Be,ah:new Be,bay:new Be,alt:new Be,bro:new Be,su:new Be,gra:new Be,kab:new Be,orm:new Be}),Uv={tas:"tas",mer:"mermer",kir:"kiremit",ah:"ahsap",bay:"bayrak",alt:"altin",bro:"bronz",su:"su",gra:"granit",kab:"kabartma",orm:"orme"};function Ha(s,t,e,n){for(const i in t){if(!t[i].n)continue;const r=new fe(t[i].bitir(),e[Uv[i]]);r.name=n+"_"+i,(i==="bay"||i==="su")&&(r.userData.golgesiz=!0),s.add(r)}}function qh(s=M.SUT,t=.275){const e=new Be,n=r=>Dt(yt.mermer,r),i=t/.275;return e.kutu(0,.06,0,.74*i,.12,.74*i,n(.9),{alt:.7}),e.torna(0,0,0,[[.33*i,.12],[.35*i,.18],[.3*i,.24],[.33*i,.3],[t,.36]],[n(.8),n(.95),n(.8),n(.95),n(.9)],12),e.torna(0,0,0,[[t,.36],[t*.985,s*.45],[t*.855,s-.62]],[n(.88),n(1),n(.96)],12,{duz:!1}),e.torna(0,0,0,[[t*.855,s-.62],[.26*i,s-.56],[.25*i,s-.5],[.36*i,s-.22],[.4*i,s-.15]],[n(.8),n(1),n(.85),n(1),n(.9)],12),e.kutu(0,s-.075,0,.84*i,.15,.84*i,n(1),{alt:.75}),e.bitir()}function Nv(s){const t=new ge;t.name="tribun";const e=[];let n=Sr();for(let l=0;l<M.NM;l++){const u=Kh(l)?3:1,h=Yh(l);for(let d=0;d<u;d++){const f=Un(l,d/u),m=Un(l,(d+1)/u);hr(n,f,m,kv),h||(hr(n,f,m,Cu(M.DER+.15)),hr(n,f,m,Cu(M.DER+M.GAL-.75)),hr(n,f,m,Iv))}if(!h){const d=Un(l,0),f=Math.atan2(d.nx,d.nz);for(let m=0;m<M.SIRA;m++){if(m===Ge||m===Ge+1)continue;if(m===Ge+2){const g=M.POD+Ge*M.YUK,p=M.YURU+m*M.BAS;for(const[x,y]of[[.48,1],[.16,2]]){const v=li(d,p-x,g+y*M.YUK/2);n.mer.kutu(v[0],v[1],v[2],.95,y*M.YUK,.32,ue(.93),{ry:f,alt:.72})}continue}const _=li(d,M.YURU+m*M.BAS-M.BAS/4,M.POD+m*M.YUK+M.YUK/4);n.mer.kutu(_[0],_[1],_[2],.95,M.YUK/2,M.BAS/2,ue(.93),{ry:f,alt:.72})}for(const m of[.125,.375,.625,.875]){const _=Un(l,m);e.push(li(_,M.DER+.45,M.TEPE),li(_,M.DER+M.GAL-.45,M.TEPE))}Cv.includes(l)?Pv(n,l):l%2===1&&wi(n.bay,Un(l,.5),-.21,M.POD+.82,1.8,2.9,Dt(yt.kizil,.9+.2*(l*7%3)/2)),l%2===0&&wi(n.bay,Un(l,.5),M.DER+.08,Tn-.05,1.3,3.5,Dt(yt.kizil,1),{amblemUst:.6}),Dv(n,l)}(l%4===3||l===M.NM-1)&&(Ha(t,n,s,"tribun"),n=Sr())}const i=qh(),r=new Ph(i,s.mermer,e.length),a=new Ut;e.forEach((l,u)=>{a.makeTranslation(l[0],l[1],l[2]),r.setMatrixAt(u,a)}),r.instanceMatrix.needsUpdate=!0,r.name="sutunlar",r.computeBoundingSphere(),t.add(r);const o=new Be;o.dort([-M.YAR-1,0,M.ZK-1],[M.YAR+1,0,M.ZK-1],[M.YAR+1,0,M.ZC+M.YAR+1],[-M.YAR-1,0,M.ZC+M.YAR+1],[1,1,1],[0,1,0]);const c=new fe(o.bitir(),s.kum);return c.name="zemin",c.userData.golgesiz=!0,t.add(c),{grup:t,sutunlar:e}}const Rc=[],ji=(s,t,e)=>new L(s,t,e),zv=ji(0,1,0),Pa=(s,t,e,n=0,i=1)=>new Ut().compose(ji(s,t,e),new Pe().setFromAxisAngle(zv,n),ji(i,i,i)),sn=s=>Dt(yt.tas,s),ce=s=>Dt(yt.mermer,s),Fv=yt.mermer.map(s=>s/yt.mermer[0]);function Ov(){const s=[],t=M.SP,e=16,n=M.SPG-M.SPK,i=Math.round(n/6);let r=0;const a=(o,c,l,u)=>{if(s.length){const h=s[s.length-1];r+=Math.hypot(o-h.x,c-h.z)}s.push({x:o,z:c,nx:l,nz:u,yol:r})};for(let o=0;o<=i;o++)a(-t,M.SPK+n*o/i,1,0);for(let o=1;o<=e;o++){const c=Math.PI*o/e;a(-Math.cos(c)*t,M.SPG+Math.sin(c)*t,Math.cos(c),-Math.sin(c))}for(let o=1;o<=i;o++)a(t,M.SPG-n*o/i,-1,0);for(let o=1;o<=e;o++){const c=Math.PI*o/e;a(Math.cos(c)*t,M.SPK-Math.sin(c)*t,-Math.cos(c),Math.sin(c))}return s}const Bv=[[-.12,0,sn(.74),sn(.92),"tas"],[-.12,.32,sn(1),null,"tas"],[0,.32,sn(.82),sn(1),"tas"],[0,1.26,sn(.7),null,"tas"],[-.15,1.26,ce(1.02),null,"mer"],[-.15,M.SPY,sn(.98),sn(.9),"tas"],[M.SP,M.SPY]];function ei(s,t,e,n,i,r,a){return s.tas.kutu(t,n+.11,e,i+.5,.22,r+.5,sn(.96),{alt:.82}),s.mer.kutu(t,n+.22+a/2,e,i,a,r,ce(1),{alt:.84}),s.mer.kutu(t,n+.22+a+.07,e,i+.18,.14,r+.18,ce(1.04),{alt:.86}),n+a+.36}function Ma(s,t,e,n,i,r=.3){return s.mer.kutu(t,n+.1,e,r*2.9,.2,r*2.9,ce(.95),{alt:.8}),s.mer.torna(t,n+.2,e,[[r*1.15,0],[r*1.2,.08],[r,.2],[r*.97,i*.5],[r*.84,i-.4],[r*.9,i-.34],[r*1.3,i-.1],[r*1.35,i-.02]],ce(1),14,{duz:!1}),s.mer.kutu(t,n+.2+i+.06,e,r*3,.16,r*3,ce(1.03),{alt:.85}),n+.2+i+.14}const ln=(s,t,e,n,i,r,a,o,c)=>s[n].ekle(t[e],Pa(i,r,a,o,c),n==="alt"?Dt(yt.altin,1.2):n==="bro"?Dt(yt.bronz,1.25):Fv);function Gv(s){let t=M.SPY;s.tas.kutu(0,t+.16,0,4.7,.32,4.7,sn(.95),{alt:.8}),t+=.32,s.tas.kutu(0,t+.14,0,4.1,.28,4.1,sn(1),{alt:.85}),t+=.28,s.mer.kare(0,t,0,3.5,t+1.25,3.44,ce(.86),{k1:ce(1)}),t+=1.25,s.mer.kutu(0,t+.09,0,3.7,.18,3.7,ce(1.04),{alt:.85}),t+=.18;for(const e of[-1,1])for(const n of[-1,1])s.mer.kutu(e*1.08,t+.24,n*1.08,.6,.48,.6,Dt(yt.granit,.9));t+=.48,s.kab.kare(0,t,0,2.9,t+2.45,2.86,ce(.98),{tekUv:!0}),t+=2.45,s.mer.kutu(0,t+.1,0,3.1,.2,3.1,ce(1.04),{alt:.85}),t+=.2;for(const e of[-1,1])for(const n of[-1,1])s.bro.kutu(e*.8,t+.2,n*.8,.46,.4,.46,Dt(yt.bronz,.9));t+=.4,s.gra.kare(0,t,0,2.06,t+17.6,1.42,Dt(yt.granit,.95),{yuzUv:!0,ust:!1,k1:Dt(yt.granit,1.05)}),t+=17.6,s.mer.kare(0,t,0,1.42,t+1.25,.03,Dt(yt.granit,1),{k1:Dt(yt.granit,1.15)})}function Vv(s,t){let e=M.SPY;s.tas.kutu(0,e+.17,t,5,.34,5,sn(.95),{alt:.8}),e+=.34,s.tas.kutu(0,e+.17,t,4.3,.34,4.3,sn(1),{alt:.85}),e+=.34,s.mer.kare(0,e,t,3.5,e+1.9,3.4,ce(.86),{k1:ce(1)}),e+=1.9,s.mer.kutu(0,e+.1,t,3.7,.2,3.7,ce(1.04),{alt:.85}),e+=.2,s.orm.kare(0,e,t,2.9,e+26.2,1.55,Dt(yt.tas,.86),{ust:!1,k1:Dt(yt.tas,.98)}),e+=26.2,s.orm.kare(0,e,t,1.55,e+1.5,.04,Dt(yt.tas,.95))}function Hv(s,t){const e=M.SPY;s.mer.torna(0,e,t,[[.98,0],[.98,.24],[.8,.28],[.8,.5],[.72,.54]],ce(.97),20,{kapak:!0,ur:.9});const n=e+.54,i=5.5,r=8.5,a=170,o=16;for(let c=0;c<3;c++){const l=c*2*Math.PI/3,u=[];let h=0;for(let b=0;b<=a;b++){const w=b/a,C=Math.max(0,(w-.85)/.15),I=w<.85?w:.85+.15*(C-C*C/2),E=.19-.035*w;h=l+I*r*2*Math.PI,u.push([Math.cos(h)*E,n+w*i,t+Math.sin(h)*E])}const d=Math.cos(h),f=Math.sin(h),m=new N_([[.155,0],[.19,.36],[.4,.74],[.78,.88],[1.08,.76]].map(b=>ji(d*b[0],n+i+b[1],t+f*b[0])));for(const b of m.getPoints(o).slice(1))u.push([b.x,b.y,b.z]);const _=a/(a+o);s.bro.boru(u,b=>b<_?.185-.035*b/_:.15-.05*(b-_)/(1-_),b=>Dt(yt.bronz,.82+.3*Math.abs(Math.sin(b*61+c))),7);const g=ji(d*1.08,n+i+.76,t+f*1.08),p=ji(d*.92,-.39,f*.92).normalize(),x=ji(-f,0,d),y=new L().crossVectors(x,p),v=(b,w,C,I,E,S,R)=>{const P=s.bro.isaret();s.bro.kure(0,0,0,R,Dt(yt.bronz,1.05),10);const D=p.clone().applyAxisAngle(x,S),G=new L().crossVectors(x,D);s.bro.donustur(P,new Ut().makeBasis(D.multiplyScalar(C),G.multiplyScalar(I),x.clone().multiplyScalar(E)).setPosition(g.clone().addScaledVector(p,b).addScaledVector(y,-w)))};v(.2,0,2.4,.62,1.15,0,.125),v(.16,.1,2,.36,.9,-.42,.115)}}function ku(s,t,e){const n=M.SPY,i=t+e*.5;s.mer.torna(0,n,i,[[2.75,0],[2.75,.34],[2.6,.4],[2.6,.62]],ce(.97),28,{kapak:!0,ur:2.7});for(let r=0;r<3;r++){const a=Math.PI/2*e+r*2*Math.PI/3,o=Math.cos(a)*1.5,c=i+Math.sin(a)*1.5,l=n+.62;s.mer.torna(o,l,c,[[.66,0],[.7,.1],[.6,.22],[.62,.55],[.56,1.6],[.44,3],[.3,4.2],[.2,4.9]],[ce(.85),ce(.95),ce(.85),ce(1),ce(1),ce(1.02),ce(1.04),ce(1)],14,{duz:!1}),s.alt.torna(o,l,c,[[.2,4.9],[.27,5],[.24,5.2],[.12,5.5],[0,5.62]],yt.altin,10,{duz:!1}),s.alt.torna(o,l,c,[[.615,.55],[.65,.62],[.61,.7]],yt.altin,14),s.alt.torna(o,l,c,[[.445,2.95],[.48,3.02],[.44,3.1]],yt.altin,14)}}function Iu(s,t,e){const n=M.SPY,i=3.3;for(const o of[-2,2])Ma(s,0,t+o,n,i,.22);const r=n+.2+i+.14,a=r+.26;s.mer.kutu(0,r+.13,t,.6,.26,4.9,ce(1.02),{alt:.85});for(let o=0;o<7;o++){const c=t-1.8+o*.6,l=new Be;if(e==="yumurta")l.torna(0,0,0,[[.06,0],[.1,.05],[.05,.11]],ce(.9),8),l.kure(0,.31,0,.16,ce(1.1),10,{sy:1.3});else{const u=[];for(let h=0;h<=9;h++){const d=-.75+h/9*2.75;u.push([-Math.cos(d)*.3,.28+Math.sin(d)*.3,0])}l.boru(u,h=>.035+.085*Math.pow(Math.sin(Math.PI*(.1+.82*h)),.8),Dt(yt.altin,1.1),8),l.torna(0,0,0,[[.07,0],[.05,.16]],Dt(yt.altin,.9),8)}Rc.push({g:l,y:a,z:c,tur:e})}}function Pu(s,t,e){const n=M.SPY,i=4.6,r=.46,a=n+.3;for(const[o,c,l,u]of[[-i/2,t,.32,e+.32],[i/2,t,.32,e+.32],[0,t-e/2,i,.32],[0,t+e/2,i,.32]])s.mer.kutu(o,n+r/2,c,l,r,u,ce(1),{alt:.82});s.su.dort([-i/2,a,t-e/2],[i/2,a,t-e/2],[i/2,a,t+e/2],[-i/2,a,t+e/2],yt.su,[0,1,0])}function Wv(s,t){const e=new ge;e.name="spina";const n=Sr(),i=Ov(),r=M.SPY,a=-Math.PI/2,o=Math.PI/2;let c;for(let l=0;l<i.length-1;l++)hr(n,i[l],i[l+1],Bv);ku(n,M.SPK,-1),ku(n,M.SPG,1),Gv(n),Hv(n,M.YILANLI),Vv(n,M.ORME),c=ei(n,0,-45,r,1.5,4.6,1.5),ln(n,t,"At","bro",0,c,-45,Math.PI,1.3),Iu(n,-31,"yumurta"),c=ei(n,0,-17,r,1.5,1.5,1.7),ln(n,t,"Toga","bro",0,c,-17,a,1.4),c=Ma(n,0,15,r,6.2,.36),ln(n,t,"Zafer","alt",0,c,15,a,1.3),Pu(n,25.5,8),c=ei(n,0,50,r,1.5,1.5,1.7),ln(n,t,"Toga","alt",0,c,50,o,1.4),c=ei(n,0,61,r,1.5,4.6,1.5),ln(n,t,"At","bro",0,c,61,0,1.3),c=ei(n,0,88,r,1.5,1.5,1.9),ln(n,t,"Zafer","bro",0,c,88,a,1.45),Pu(n,101,10),c=Ma(n,0,114,r,5.4,.34),ln(n,t,"Toga","bro",0,c,114,a,1.3),c=ei(n,0,126,r,1.5,4.6,1.5),ln(n,t,"At","alt",0,c,126,0,1.3),Iu(n,140,"yunus"),c=ei(n,0,154,r,1.6,1.6,2),ln(n,t,"Zafer","alt",0,c,154,a,1.5),c=ei(n,0,166,r,1.5,1.5,1.6),ln(n,t,"Toga","bro",0,c,166,o,1.35),c=Ma(n,0,178,r,6,.36),ln(n,t,"Zafer","alt",0,c,178,a,1.25),c=ei(n,0,187,r,1.4,1.4,1.4),ln(n,t,"Toga","bro",0,c,187,a,1.3),Ha(e,n,s,"spina"),e.userData.sayac={yumurta:[],yunus:[]};for(const l of Rc){const u=new fe(l.g.bitir(),l.tur==="yumurta"?s.mermer:s.altin);u.position.set(0,l.y,l.z),u.castShadow=!0,e.userData.sayac[l.tur].push(u)}return Rc.length=0,e}const hn=s=>Dt(yt.tas,s),Te=s=>Dt(yt.mermer,s);function jh(s,t,e,n,i,r,a,o=.4){const c=i/2+o,l=r/2+o,u=Dt(yt.kiremit,.92),h=Dt(yt.kiremit,1.06),d=i>=r,f=Math.abs(c-l),m=Math.hypot(a,d?l:c),_=[t-c,e,n-l],g=[t+c,e,n-l],p=[t+c,e,n+l],x=[t-c,e,n+l],y=d?[t-f,e+a,n]:[t,e+a,n-f],v=d?[t+f,e+a,n]:[t,e+a,n+f],b=(w,C,I,E,S)=>{const R=Math.hypot(C[0]-w[0],C[2]-w[2]);s.kir.dort(w,C,I,E,[u,u,h,h],S,[[0,0],[R,0],[R,m],[0,m]])};d?(b(_,g,v,y,[0,1,-1]),b(p,x,y,v,[0,1,1]),b(g,p,v,v,[1,1,0]),b(x,_,y,y,[-1,1,0])):(b(g,p,v,y,[1,1,0]),b(x,_,y,v,[-1,1,0]),b(_,g,y,y,[0,1,-1]),b(p,x,v,v,[0,1,1])),s.ah.dort(_,g,p,x,Dt(yt.ahsap,.6),[0,-1,0])}function Xv(s,t){const e=new ge;e.name="kathisma";const n=Sr(),i=M.YAR,r=M.KATZ,a=M.KATG,o=R=>i+R,c=[-1,0,0],l=7.2,u=7,h=M.TEPE+.2,d=M.DER+M.GAL+.3,f=(R,P=0)=>({x:o(P),z:R,nx:1,nz:0});n.tas.kutu(o((l-.25)/2),u/2,r,l+.25,u,2*a,hn(.95),{alt:.8}),n.mer.kutu(o(-.33),u-.18,r,.36,.36,2*a+.2,Te(1.04),{alt:.85}),n.mer.kutu(o(-.12),u+.48,r,.24,.96,2*a,Te(1),{alt:.85});const m=(2*a-1)/5;for(let R=0;R<6;R++)n.mer.kutu(o(-.36),u/2-.2,r-a+.5+R*m,.26,u-.4,.62,Te(1),{alt:.8});const _=(R,P,D)=>[o(-.25)-D,P,r+R];Zi(n,_,c,1.25,2.5,{d:.02}),n.bro.dort(_(-1.15,0,.05),_(1.15,0,.05),_(1.15,2.7,.05),_(-1.15,2.7,.05),Dt(yt.bronz,.8),c);for(const R of[0,1,3,4])wi(n.bay,f(r-a+.5+(R+.5)*m,-.25),-.07,u-.7,2.3,3.7,yt.mor,{amblemUst:.55});for(const R of[-1,1])n.ah.torna(o(1.2),u,r+R*4.2,[[.05,0],[.04,4.4]],Dt(yt.ahsap,1),6),n.alt.kure(o(1.2),u+4.5,r+R*4.2,.12,yt.altin,8),wi(n.bay,f(r+R*4.2,1.2),-.08,u+4.2,1.2,1.6,yt.kizil,{amblemUst:.1});n.tas.kutu(o((l+d)/2),(u+h)/2,r,d-l,h-u,2*a,hn(.98),{alt:.86});for(const R of[-5.6,0,5.6])Zi(n,(P,D,G)=>[o(l)-G,u+1.2+D,r+R+P],c,.95,2.6,{d:.02});n.mer.kutu(o(l-.1),h-.2,r,.5,.4,2*a+.2,Te(1.04),{alt:.85}),n.mer.kutu(o(l+.05),h+.5,r,.22,1,2*a-6.6,Te(1)),wi(n.bay,f(r,l),-.2,h+1.02,7.5,2.6,yt.mor,{amblemUst:-99,esnek:.35});for(const R of[-1,1]){const P=r+R*(a-1.7);n.tas.kutu(o(l+1.7),12.6,P,3.4,25.2,3.4,hn(.97),{alt:.8}),n.mer.kutu(o(l+1.7),25.3,P,3.8,.3,3.8,Te(1.03),{alt:.85}),jh(n,o(l+1.7),25.45,P,3.4,3.4,2,.3),Zi(n,(D,G,V)=>[o(l)-V,19.5+G,P+D],c,.55,1.6,{d:.02})}const g=qh(5,.3),p=[.62,.17,.3],x=a-3.4,y=h+5.8,v=o(l+.1),b=o(d);for(let R=0;R<6;R++)n.mer.ekle(g,Pa(o(l+.6),h,r-(a-4)+R*2*(a-4)/5),p);n.mer.kutu(o(l+.6),h+5.4,r,1,.8,2*a-6.8,Te(1.03),{alt:.85}),n.mer.dort([v,y,r-x],[v,y,r+x],[v,y+2.6,r],[v,y+2.6,r],[Te(.9),Te(.9),Te(1.04),Te(1.04)],c),n.alt.kure(v-.05,y+1,r,.55,yt.altin,12,{sy:1});const w=[Dt(yt.kiremit,.92),Dt(yt.kiremit,.92),Dt(yt.kiremit,1.06),Dt(yt.kiremit,1.06)],C=b-v+.3,I=Math.hypot(2.7,x+.3),E=[[0,0],[C,0],[C,I],[0,I]];n.kir.dort([v-.3,y,r-x-.3],[b,y,r-x-.3],[b,y+2.7,r],[v-.3,y+2.7,r],w,[0,1,-1],E),n.kir.dort([v-.3,y,r+x+.3],[b,y,r+x+.3],[b,y+2.7,r],[v-.3,y+2.7,r],w,[0,1,1],E),n.tas.kutu(o((l+6+d)/2),h+2.9,r,d-l-6,5.8,2*a-6.8,hn(.9),{alt:.8}),wi(n.bay,f(r,l+6),-.06,h+5.3,4.4,4.6,Dt(yt.mor,.9),{amblemUst:.1,esnek:.2});for(const R of[-1,1])wi(n.bay,f(r+R*5,l+6),-.06,h+5.3,3.6,4.6,Dt(yt.kizil,.8),{amblemUst:-99,esnek:.2});const S=(R,P,D=1.05,G=1.3)=>n.mer.ekle(t.Toga,Pa(o(l+G),h,R,-Math.PI/2,D),P);return S(r,[.46,.1,.38],1.12,1),S(r-1.6,[.92,.86,.72]),S(r+1.7,[.86,.74,.46]),S(r-3.6,[.6,.13,.1],1,1.6),S(r+3.9,[.92,.88,.78],1,1.6),Ha(e,n,s,"kathisma"),e}function Yv(s,t){const e=new Be,n=i=>Dt(yt.ahsap,i);for(let i=0;i<5;i++)e.kutu(.07+i*(s-.14)/4,t/2+.05,0,.13,t,.07,n(i%2?.95:1.15),{altVar:!0});for(const i of[.35,t*.52,t-.25])e.kutu(s/2,i,0,s,.16,.1,n(.7),{altVar:!0});return e.bitir()}function Kv(s,t){const e=new ge;e.name="carceres";const n=Sr(),i=M.ZK,r=10,a=9.2,o=[0,0,1],c=i-r/2,l=5.5,u=.9,h=M.KAPIEN,d=3.3,f=hn(.42);n.tas.kutu(0,a/2,i-r+.2,2*M.YAR,a,.4,hn(.9),{alt:.8}),n.tas.kutu(0,(l+a)/2,c,2*M.YAR,a-l,r,hn(.96),{altVar:!0}),n.tas.dort([-M.YAR,.01,i-r],[M.YAR,.01,i-r],[M.YAR,.01,i],[-M.YAR,.01,i],Dt(yt.kum,.7),[0,1,0]);const m=[-M.YAR,...M.KAPI.flatMap(y=>[y-h,y+h]),M.YAR];for(let y=0;y<m.length;y+=2){const v=m[y],b=m[y+1],w=(v+b)/2;n.tas.kutu(w,l/2,i-u/2,b-v,l,u,hn(.96),{alt:.8}),n.tas.kutu(w,l/2,c-u/2,b-v,l,r-u,f,{alt:.8})}n.mer.kutu(0,a+.2,c,2*M.YAR+.4,.4,r+.7,Te(1.04),{alt:.85}),n.mer.kutu(0,a+.85,i+.1,2*M.YAR,.9,.24,Te(1),{alt:.85}),n.mer.kutu(0,7.95,i+.22,2*M.YAR,.5,.5,Te(1.02),{alt:.85});const _=[],g=Yv(h-.03,d-.1);for(let y=0;y<12;y++){const v=M.KAPI[y],b=(S,R,P)=>[v+S,R,i+P];Zi(n,b,o,h,d,{d:.02,bos:!0});for(let S=0;S<12;S++){const R=Math.PI*S/12,P=Math.PI*(S+1)/12,D=Math.cos(P)*h,G=d+Math.sin(P)*h,V=Math.cos(R)*h,N=d+Math.sin(R)*h;n.tas.dort(b(D,G,0),b(V,N,0),b(V,l,0),b(D,l,0),hn(.96),o),n.tas.dort(b(D,G,-u),b(V,N,-u),b(V,l,-u),b(D,l,-u),f,[0,0,-1]),n.tas.dort(b(D,G,0),b(V,N,0),b(V,N,-u),b(D,G,-u),hn(.7),[-(D+V)/2,d-(G+N)/2,0])}const w=new ge,C=new ge;w.position.set(v+h-.02,0,i+.06),C.position.set(v-h+.02,0,i+.06);const I=new fe(g,s.ahsap),E=new fe(g,s.ahsap);I.scale.x=-1,I.castShadow=E.castShadow=!0,w.add(I),C.add(E),_.push({L:w,R:C,cx:v})}e.userData.kapilar=_;for(let y=0;y<14;y++){const v=(y<7?-1:1)*(4+6*(y%7));n.mer.torna(v,0,i+.1,[[.4,0],[.42,.15],[.34,.3],[.33,3.5],[.29,7],[.42,7.3],[.44,7.45]],Te(1),10,{duz:!1}),n.mer.kutu(v,7.57,i+.1,1,.24,1,Te(1.03),{alt:.85})}n.tas.kutu(0,8,c,9.4,16,r+1.4,hn(.98),{alt:.8});const p=(y,v,b)=>[y,v,i+.7+b];Zi(n,p,o,2.5,5.2,{d:.02});for(let y=0;y<8;y++){const v=-2.4+y*.6;n.ah.dort(p(v,0,.06),p(v+.56,0,.06),p(v+.56,4.8,.06),p(v,4.8,.06),Dt(yt.ahsap,y%2?.95:1.15),o)}n.mer.kutu(0,16.2,c,9.9,.4,r+1.9,Te(1.04),{alt:.85}),n.mer.kutu(0,16.6,c+.4,7.4,.4,5.6,Te(1),{alt:.85});for(let y=0;y<4;y++)n.alt.ekle(t.At,Pa(-2.1+y*1.4,16.8,c+.2,0,1.3),Dt(yt.altin,1.2));const x=M.DER+M.GAL+.6;for(const y of[-1,1]){const v=y*(M.YAR-.2+x/2+.1);n.tas.kutu(v,11.6,i-5.6,x+.2,23.2,12.4,hn(.97),{alt:.8}),n.mer.kutu(v,23.4,i-5.6,x+.8,.4,13,Te(1.04),{alt:.85}),jh(n,v,23.6,i-5.6,x+.2,12.4,3.2,.5);for(const b of[-5.5,0,5.5])Zi(n,(w,C,I)=>[v+b+w,13.5+C,i+.6+I],o,.9,2.6,{d:.02});wi(n.bay,{x:v,z:i+.6,nx:0,nz:-1},-.08,11.5,3,6,yt.kizil,{amblemUst:.6})}return Ha(e,n,s,"carceres"),e}function Lu(s,t){if(t===Bd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===Ec||t===fh){let e=s.getIndex();if(e===null){const a=[],o=s.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);s.setIndex(a),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const n=e.count-2,i=[];if(t===Ec)for(let a=1;a<=n;a++)i.push(e.getX(0)),i.push(e.getX(a)),i.push(e.getX(a+1));else for(let a=0;a<n;a++)a%2===0?(i.push(e.getX(a)),i.push(e.getX(a+1)),i.push(e.getX(a+2))):(i.push(e.getX(a+2)),i.push(e.getX(a+1)),i.push(e.getX(a)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class qv extends Ys{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new Qv(e)}),this.register(function(e){return new tx(e)}),this.register(function(e){return new lx(e)}),this.register(function(e){return new ux(e)}),this.register(function(e){return new hx(e)}),this.register(function(e){return new nx(e)}),this.register(function(e){return new ix(e)}),this.register(function(e){return new sx(e)}),this.register(function(e){return new rx(e)}),this.register(function(e){return new Jv(e)}),this.register(function(e){return new ax(e)}),this.register(function(e){return new ex(e)}),this.register(function(e){return new cx(e)}),this.register(function(e){return new ox(e)}),this.register(function(e){return new Zv(e)}),this.register(function(e){return new dx(e)}),this.register(function(e){return new fx(e)})}load(t,e,n,i){const r=this;let a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){const l=pr.extractUrlBase(t);a=pr.resolveURL(l,this.path)}else a=pr.extractUrlBase(t);this.manager.itemStart(t);const o=function(l){i?i(l):console.error(l),r.manager.itemError(t),r.manager.itemEnd(t)},c=new Fh(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(t,function(l){try{r.parse(l,a,function(u){e(u),r.manager.itemEnd(t)},o)}catch(u){o(u)}},n,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,n,i){let r;const a={},o={},c=new TextDecoder;if(typeof t=="string")r=JSON.parse(t);else if(t instanceof ArrayBuffer)if(c.decode(new Uint8Array(t,0,4))===Zh){try{a[jt.KHR_BINARY_GLTF]=new px(t)}catch(h){i&&i(h);return}r=JSON.parse(a[jt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(t));else r=t;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const l=new wx(r,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){const h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[h.name]=h,a[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){const h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case jt.KHR_MATERIALS_UNLIT:a[h]=new $v;break;case jt.KHR_DRACO_MESH_COMPRESSION:a[h]=new mx(r,this.dracoLoader);break;case jt.KHR_TEXTURE_TRANSFORM:a[h]=new gx;break;case jt.KHR_MESH_QUANTIZATION:a[h]=new _x;break;default:d.indexOf(h)>=0&&o[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(n,i)}parseAsync(t,e){const n=this;return new Promise(function(i,r){n.parse(t,e,i,r)})}}function jv(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const jt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class Zv{constructor(t){this.parser=t,this.name=jt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let n=0,i=e.length;n<i;n++){const r=e[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(t){const e=this.parser,n="light:"+t;let i=e.cache.get(n);if(i)return i;const r=e.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[t];let l;const u=new Ot(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],Ke);const h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Bh(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new $_(u),l.distance=h;break;case"spot":l=new j_(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ii(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=e.createUniqueName(c.name||"light_"+t),i=Promise.resolve(l),e.cache.add(n,i),i}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,n=this.parser,r=n.json.nodes[t],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return n._getNodeRef(e.cache,o,c)})}}class $v{constructor(){this.name=jt.KHR_MATERIALS_UNLIT}getMaterialType(){return qi}extendParams(t,e,n){const i=[];t.color=new Ot(1,1,1),t.opacity=1;const r=e.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){const a=r.baseColorFactor;t.color.setRGB(a[0],a[1],a[2],Ke),t.opacity=a[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(t,"map",r.baseColorTexture,Ue))}return Promise.all(i)}}class Jv{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(e.emissiveIntensity=r),Promise.resolve()}}class Qv{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];if(a.clearcoatFactor!==void 0&&(e.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(e,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){const o=a.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new Kt(o,o)}return Promise.all(r)}}class tx{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_DISPERSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}}class ex{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.iridescenceFactor!==void 0&&(e.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(e.iridescenceIOR=a.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(e,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}}class nx{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_SHEEN}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[];e.sheenColor=new Ot(0,0,0),e.sheenRoughness=0,e.sheen=1;const a=i.extensions[this.name];if(a.sheenColorFactor!==void 0){const o=a.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],Ke)}return a.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(n.assignTexture(e,"sheenColorMap",a.sheenColorTexture,Ue)),a.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(e,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}}class ix{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.transmissionFactor!==void 0&&(e.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(n.assignTexture(e,"transmissionMap",a.transmissionTexture)),Promise.all(r)}}class sx{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_VOLUME}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];e.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(n.assignTexture(e,"thicknessMap",a.thicknessTexture)),e.attenuationDistance=a.attenuationDistance||1/0;const o=a.attenuationColor||[1,1,1];return e.attenuationColor=new Ot().setRGB(o[0],o[1],o[2],Ke),Promise.all(r)}}class rx{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_IOR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const i=this.parser.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=i.extensions[this.name];return e.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}}class ax{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_SPECULAR}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];e.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(n.assignTexture(e,"specularIntensityMap",a.specularTexture));const o=a.specularColorFactor||[1,1,1];return e.specularColor=new Ot().setRGB(o[0],o[1],o[2],Ke),a.specularColorTexture!==void 0&&r.push(n.assignTexture(e,"specularColorMap",a.specularColorTexture,Ue)),Promise.all(r)}}class ox{constructor(t){this.parser=t,this.name=jt.EXT_MATERIALS_BUMP}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return e.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(n.assignTexture(e,"bumpMap",a.bumpTexture)),Promise.all(r)}}class cx{constructor(t){this.parser=t,this.name=jt.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const n=this.parser.json.materials[t];return!n.extensions||!n.extensions[this.name]?null:Xn}extendMaterialParams(t,e){const n=this.parser,i=n.json.materials[t];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();const r=[],a=i.extensions[this.name];return a.anisotropyStrength!==void 0&&(e.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(e.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(n.assignTexture(e,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}}class lx{constructor(t){this.parser=t,this.name=jt.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,n=e.json,i=n.textures[t];if(!i.extensions||!i.extensions[this.name])return null;const r=i.extensions[this.name],a=e.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,r.source,a)}}class ux{constructor(t){this.parser=t,this.name=jt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class hx{constructor(t){this.parser=t,this.name=jt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,n=this.parser,i=n.json,r=i.textures[t];if(!r.extensions||!r.extensions[e])return null;const a=r.extensions[e],o=i.images[a.source];let c=n.textureLoader;if(o.uri){const l=n.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(t,a.source,c);if(i.extensionsRequired&&i.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class dx{constructor(t){this.name=jt.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,n=e.bufferViews[t];if(n.extensions&&n.extensions[this.name]){const i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){const c=i.byteOffset||0,l=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):a.ready.then(function(){const f=new ArrayBuffer(u*h);return a.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}}class fx{constructor(t){this.name=jt.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,n=e.nodes[t];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;const i=e.meshes[n.mesh];for(const l of i.primitives)if(l.mode!==un.TRIANGLES&&l.mode!==un.TRIANGLE_STRIP&&l.mode!==un.TRIANGLE_FAN&&l.mode!==void 0)return null;const a=n.extensions[this.name].attributes,o=[],c={};for(const l in a)o.push(this.parser.getDependency("accessor",a[l]).then(u=>(c[l]=u,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(l=>{const u=l.pop(),h=u.isGroup?u.children:[u],d=l[0].count,f=[];for(const m of h){const _=new Ut,g=new L,p=new Pe,x=new L(1,1,1),y=new Ph(m.geometry,m.material,d);for(let v=0;v<d;v++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,v),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,v),c.SCALE&&x.fromBufferAttribute(c.SCALE,v),y.setMatrixAt(v,_.compose(g,p,x));for(const v in c)if(v==="_COLOR_0"){const b=c[v];y.instanceColor=new Fs(b.array,b.itemSize,b.normalized)}else v!=="TRANSLATION"&&v!=="ROTATION"&&v!=="SCALE"&&m.geometry.setAttribute(v,c[v]);xe.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),f.push(y)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}}const Zh="glTF",ir=12,Du={JSON:1313821514,BIN:5130562};class px{constructor(t){this.name=jt.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,ir),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Zh)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const i=this.header.length-ir,r=new DataView(t,ir);let a=0;for(;a<i;){const o=r.getUint32(a,!0);a+=4;const c=r.getUint32(a,!0);if(a+=4,c===Du.JSON){const l=new Uint8Array(t,ir+a,o);this.content=n.decode(l)}else if(c===Du.BIN){const l=ir+a;this.body=t.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class mx{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=jt.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const n=this.json,i=this.dracoLoader,r=t.extensions[this.name].bufferView,a=t.extensions[this.name].attributes,o={},c={},l={};for(const u in a){const h=Cc[u]||u.toLowerCase();o[h]=a[u]}for(const u in t.attributes){const h=Cc[u]||u.toLowerCase();if(a[u]!==void 0){const d=n.accessors[t.attributes[u]],f=Rs[d.componentType];l[h]=f.name,c[h]=d.normalized===!0}}return e.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(const m in f.attributes){const _=f.attributes[m],g=c[m];g!==void 0&&(_.normalized=g)}h(f)},o,l,Ke,d)})})}}class gx{constructor(){this.name=jt.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class _x{constructor(){this.name=jt.KHR_MESH_QUANTIZATION}}class $h extends Tr{constructor(t,e,n,i){super(t,e,n,i)}copySampleValue_(t){const e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i*3+i;for(let a=0;a!==i;a++)e[a]=n[r+a];return e}interpolate_(t,e,n,i){const r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,u=i-e,h=(n-e)/u,d=h*h,f=d*h,m=t*l,_=m-l,g=-2*f+3*d,p=f-d,x=1-g,y=p-d+h;for(let v=0;v!==o;v++){const b=a[_+v+o],w=a[_+v+c]*u,C=a[m+v+o],I=a[m+v]*u;r[v]=x*b+y*w+g*C+p*I}return r}}const vx=new Pe;class xx extends $h{interpolate_(t,e,n,i){const r=super.interpolate_(t,e,n,i);return vx.fromArray(r).normalize().toArray(r),r}}const un={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},Rs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Uu={9728:Ve,9729:Ie,9984:nh,9985:pa,9986:cr,9987:Fn},Nu={33071:oi,33648:Ea,10497:Ji},ko={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Cc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Mi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},yx={CUBICSPLINE:void 0,LINEAR:vr,STEP:_r},Io={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Mx(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Jc({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Bn})),s.DefaultMaterial}function Fi(s,t,e){for(const n in e.extensions)s[n]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[n]=e.extensions[n])}function ii(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function Sx(s,t,e){let n=!1,i=!1,r=!1;for(let l=0,u=t.length;l<u;l++){const h=t[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);const a=[],o=[],c=[];for(let l=0,u=t.length;l<u;l++){const h=t[l];if(n){const d=h.POSITION!==void 0?e.getDependency("accessor",h.POSITION):s.attributes.position;a.push(d)}if(i){const d=h.NORMAL!==void 0?e.getDependency("accessor",h.NORMAL):s.attributes.normal;o.push(d)}if(r){const d=h.COLOR_0!==void 0?e.getDependency("accessor",h.COLOR_0):s.attributes.color;c.push(d)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){const u=l[0],h=l[1],d=l[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Ex(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,n=t.weights.length;e<n;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let n=0,i=e.length;n<i;n++)s.morphTargetDictionary[e[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Tx(s){let t;const e=s.extensions&&s.extensions[jt.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+Po(e.attributes):t=s.indices+":"+Po(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)t+=":"+Po(s.targets[n]);return t}function Po(s){let t="";const e=Object.keys(s).sort();for(let n=0,i=e.length;n<i;n++)t+=e[n]+":"+s[e[n]]+";";return t}function kc(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Ax(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const bx=new Ut;class wx{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new jv,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=-1,r=!1,a=-1;if(typeof navigator<"u"){const o=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(o)===!0;const c=o.match(/Version\/(\d+)/);i=n&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&i<17||r&&a<98?this.textureLoader=new Oh(this.options.manager):this.textureLoader=new Q_(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Fh(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(a){const o={scene:a[0][i.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:i.asset,parser:n,userData:{}};return Fi(r,o,i),ii(o,i),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(const c of o.scenes)c.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=e.length;i<r;i++){const a=e[i].joints;for(let o=0,c=a.length;o<c;o++)t[a[o]].isBone=!0}for(let i=0,r=t.length;i<r;i++){const a=t[i];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(n[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,n){if(t.refs[e]<=1)return n;const i=n.clone(),r=(a,o)=>{const c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(const[l,u]of a.children.entries())r(u,o.children[l])};return r(n,i),i.name+="_instance_"+t.uses[e]++,i}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let n=0;n<e.length;n++){const i=t(e[n]);if(i)return i}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const n=[];for(let i=0;i<e.length;i++){const r=t(e[i]);r&&n.push(r)}return n}getDependency(t,e){const n=t+":"+e;let i=this.cache.get(n);if(!i){switch(t){case"scene":i=this.loadScene(e);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(e)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(e)});break;case"accessor":i=this.loadAccessor(e);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(e)});break;case"buffer":i=this.loadBuffer(e);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(e)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(e)});break;case"skin":i=this.loadSkin(e);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(e)});break;case"camera":i=this.loadCamera(e);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(t,e)}),!i)throw new Error("Unknown type: "+t);break}this.cache.add(n,i)}return i}getDependencies(t){let e=this.cache.get(t);if(!e){const n=this,i=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(i.map(function(r,a){return n.getDependency(t,a)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],n=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[jt.KHR_BINARY_GLTF].body);const i=this.options;return new Promise(function(r,a){n.load(pr.resolveURL(e.uri,i.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(n){const i=e.byteLength||0,r=e.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(t){const e=this,n=this.json,i=this.json.accessors[t];if(i.bufferView===void 0&&i.sparse===void 0){const a=ko[i.type],o=Rs[i.componentType],c=i.normalized===!0,l=new o(i.count*a);return Promise.resolve(new ve(l,a,c))}const r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(a){const o=a[0],c=ko[i.type],l=Rs[i.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,m=i.normalized===!0;let _,g;if(f&&f!==h){const p=Math.floor(d/f),x="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count;let y=e.cache.get(x);y||(_=new l(o,p*f,i.count*f/u),y=new w_(_,f/u),e.cache.add(x,y)),g=new Kc(y,c,d%f/u,m)}else o===null?_=new l(i.count*c):_=new l(o,d,i.count*c),g=new ve(_,c,m);if(i.sparse!==void 0){const p=ko.SCALAR,x=Rs[i.sparse.indices.componentType],y=i.sparse.indices.byteOffset||0,v=i.sparse.values.byteOffset||0,b=new x(a[1],y,i.sparse.count*p),w=new l(a[2],v,i.sparse.count*c);o!==null&&(g=new ve(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let C=0,I=b.length;C<I;C++){const E=b[C];if(g.setX(E,w[C*c]),c>=2&&g.setY(E,w[C*c+1]),c>=3&&g.setZ(E,w[C*c+2]),c>=4&&g.setW(E,w[C*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(t){const e=this.json,n=this.options,r=e.textures[t].source,a=e.images[r];let o=this.textureLoader;if(a.uri){const c=n.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(t,r,o)}loadTextureImage(t,e,n){const i=this,r=this.json,a=r.textures[t],o=r.images[e],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];const l=this.loadImageSource(e,n).then(function(u){u.flipY=!1,u.name=a.name||o.name||"",u.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(u.name=o.uri);const d=(r.samplers||{})[a.sampler]||{};return u.magFilter=Uu[d.magFilter]||Ie,u.minFilter=Uu[d.minFilter]||Fn,u.wrapS=Nu[d.wrapS]||Ji,u.wrapT=Nu[d.wrapT]||Ji,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==Ve&&u.minFilter!==Ie,i.associations.set(u,{textures:t}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(t,e){const n=this,i=this.json,r=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(h=>h.clone());const a=i.images[t],o=self.URL||self.webkitURL;let c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=n.getDependency("bufferView",a.bufferView).then(function(h){l=!0;const d=new Blob([h],{type:a.mimeType});return c=o.createObjectURL(d),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const u=Promise.resolve(c).then(function(h){return new Promise(function(d,f){let m=d;e.isImageBitmapLoader===!0&&(m=function(_){const g=new Le(_);g.needsUpdate=!0,d(g)}),e.load(pr.resolveURL(h,r.path),m,void 0,f)})}).then(function(h){return l===!0&&o.revokeObjectURL(c),ii(h,a),h.userData.mimeType=a.mimeType||Ax(a.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[t]=u,u}assignTexture(t,e,n,i){const r=this;return this.getDependency("texture",n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),r.extensions[jt.KHR_TEXTURE_TRANSFORM]){const o=n.extensions!==void 0?n.extensions[jt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const c=r.associations.get(a);a=r.extensions[jt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return i!==void 0&&(a.colorSpace=i),t[e]=a,a})}assignFinalMaterial(t){const e=t.geometry;let n=t.material;const i=e.attributes.tangent===void 0,r=e.attributes.color!==void 0,a=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Dh,On.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(o,c)),n=c}else if(t.isLine){const o="LineBasicMaterial:"+n.uuid;let c=this.cache.get(o);c||(c=new Lh,On.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(o,c)),n=c}if(i||r||a){let o="ClonedMaterial:"+n.uuid+":";i&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=n.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),i&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(n))),n=c}t.material=n}getMaterialType(){return Jc}loadMaterial(t){const e=this,n=this.json,i=this.extensions,r=n.materials[t];let a;const o={},c=r.extensions||{},l=[];if(c[jt.KHR_MATERIALS_UNLIT]){const h=i[jt.KHR_MATERIALS_UNLIT];a=h.getMaterialType(),l.push(h.extendParams(o,r,e))}else{const h=r.pbrMetallicRoughness||{};if(o.color=new Ot(1,1,1),o.opacity=1,Array.isArray(h.baseColorFactor)){const d=h.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],Ke),o.opacity=d[3]}h.baseColorTexture!==void 0&&l.push(e.assignTexture(o,"map",h.baseColorTexture,Ue)),o.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,o.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(e.assignTexture(o,"metalnessMap",h.metallicRoughnessTexture)),l.push(e.assignTexture(o,"roughnessMap",h.metallicRoughnessTexture))),a=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),l.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}r.doubleSided===!0&&(o.side=Mn);const u=r.alphaMode||Io.OPAQUE;if(u===Io.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,u===Io.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==qi&&(l.push(e.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new Kt(1,1),r.normalTexture.scale!==void 0)){const h=r.normalTexture.scale;o.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&a!==qi&&(l.push(e.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==qi){const h=r.emissiveFactor;o.emissive=new Ot().setRGB(h[0],h[1],h[2],Ke)}return r.emissiveTexture!==void 0&&a!==qi&&l.push(e.assignTexture(o,"emissiveMap",r.emissiveTexture,Ue)),Promise.all(l).then(function(){const h=new a(o);return r.name&&(h.name=r.name),ii(h,r),e.associations.set(h,{materials:t}),r.extensions&&Fi(i,h,r),h})}createUniqueName(t){const e=ie.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,n=this.extensions,i=this.primitiveCache;function r(o){return n[jt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(c){return zu(c,o,e)})}const a=[];for(let o=0,c=t.length;o<c;o++){const l=t[o],u=Tx(l),h=i[u];if(h)a.push(h.promise);else{let d;l.extensions&&l.extensions[jt.KHR_DRACO_MESH_COMPRESSION]?d=r(l):d=zu(new Ne,l,e),i[u]={primitive:l,promise:d},a.push(d)}}return Promise.all(a)}loadMesh(t){const e=this,n=this.json,i=this.extensions,r=n.meshes[t],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){const u=a[c].material===void 0?Mx(this.cache):this.getDependency("material",a[c].material);o.push(u)}return o.push(e.loadGeometries(a)),Promise.all(o).then(function(c){const l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let f=0,m=u.length;f<m;f++){const _=u[f],g=a[f];let p;const x=l[f];if(g.mode===un.TRIANGLES||g.mode===un.TRIANGLE_STRIP||g.mode===un.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new C_(_,x):new fe(_,x),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===un.TRIANGLE_STRIP?p.geometry=Lu(p.geometry,fh):g.mode===un.TRIANGLE_FAN&&(p.geometry=Lu(p.geometry,Ec));else if(g.mode===un.LINES)p=new P_(_,x);else if(g.mode===un.LINE_STRIP)p=new jc(_,x);else if(g.mode===un.LINE_LOOP)p=new L_(_,x);else if(g.mode===un.POINTS)p=new D_(_,x);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Ex(p,r),p.name=e.createUniqueName(r.name||"mesh_"+t),ii(p,r),g.extensions&&Fi(i,p,g),e.assignFinalMaterial(p),h.push(p)}for(let f=0,m=h.length;f<m;f++)e.associations.set(h[f],{meshes:t,primitives:f});if(h.length===1)return r.extensions&&Fi(i,h[0],r),h[0];const d=new ge;r.extensions&&Fi(i,d,r),e.associations.set(d,{meshes:t});for(let f=0,m=h.length;f<m;f++)d.add(h[f]);return d})}loadCamera(t){let e;const n=this.json.cameras[t],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?e=new Xe(Ns.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(e=new Ba(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(e.name=this.createUniqueName(n.name)),ii(e,n),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],n=[];for(let i=0,r=e.joints.length;i<r;i++)n.push(this._loadNodeShallow(e.joints[i]));return e.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",e.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){const r=i.pop(),a=i,o=[],c=[];for(let l=0,u=a.length;l<u;l++){const h=a[l];if(h){o.push(h);const d=new Ut;r!==null&&d.fromArray(r.array,l*16),c.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[l])}return new qc(o,c)})}loadAnimation(t){const e=this.json,n=this,i=e.animations[t],r=i.name?i.name:"animation_"+t,a=[],o=[],c=[],l=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){const f=i.channels[h],m=i.samplers[f.sampler],_=f.target,g=_.node,p=i.parameters!==void 0?i.parameters[m.input]:m.input,x=i.parameters!==void 0?i.parameters[m.output]:m.output;_.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",x)),l.push(m),u.push(_))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){const d=h[0],f=h[1],m=h[2],_=h[3],g=h[4],p=[];for(let x=0,y=d.length;x<y;x++){const v=d[x],b=f[x],w=m[x],C=_[x],I=g[x];if(v===void 0)continue;v.updateMatrix&&v.updateMatrix();const E=n._createAnimationTracks(v,b,w,C,I);if(E)for(let S=0;S<E.length;S++)p.push(E[S])}return new wc(r,void 0,p)})}createNodeMesh(t){const e=this.json,n=this,i=e.nodes[t];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){const a=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=i.weights.length;c<l;c++)o.morphTargetInfluences[c]=i.weights[c]}),a})}loadNode(t){const e=this.json,n=this,i=e.nodes[t],r=n._loadNodeShallow(t),a=[],o=i.children||[];for(let l=0,u=o.length;l<u;l++)a.push(n.getDependency("node",o[l]));const c=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){const u=l[0],h=l[1],d=l[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,bx)});for(let f=0,m=h.length;f<m;f++)u.add(h[f]);return u})}_loadNodeShallow(t){const e=this.json,n=this.extensions,i=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const r=e.nodes[t],a=r.name?i.createUniqueName(r.name):"",o=[],c=i._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(t)});return c&&o.push(c),r.camera!==void 0&&o.push(i.getDependency("camera",r.camera).then(function(l){return i._getNodeRef(i.cameraCache,r.camera,l)})),i._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(t)}).forEach(function(l){o.push(l)}),this.nodeCache[t]=Promise.all(o).then(function(l){let u;if(r.isBone===!0?u=new kh:l.length>1?u=new ge:l.length===1?u=l[0]:u=new xe,u!==l[0])for(let h=0,d=l.length;h<d;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=a),ii(u,r),r.extensions&&Fi(n,u,r),r.matrix!==void 0){const h=new Ut;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=t,u}),this.nodeCache[t]}loadScene(t){const e=this.extensions,n=this.json.scenes[t],i=this,r=new ge;n.name&&(r.name=i.createUniqueName(n.name)),ii(r,n),n.extensions&&Fi(e,r,n);const a=n.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(i.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);const l=u=>{const h=new Map;for(const[d,f]of i.associations)(d instanceof On||d instanceof Le)&&h.set(d,f);return u.traverse(d=>{const f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=l(r),r})}_createAnimationTracks(t,e,n,i,r){const a=[],o=t.name?t.name:t.uuid,c=[];Mi[r.path]===Mi.weights?t.traverse(function(d){d.morphTargetInfluences&&c.push(d.name?d.name:d.uuid)}):c.push(o);let l;switch(Mi[r.path]){case Mi.weights:l=Os;break;case Mi.rotation:l=Bs;break;case Mi.position:case Mi.scale:l=Gs;break;default:n.itemSize===1?l=Os:l=Gs;break}const u=i.interpolation!==void 0?yx[i.interpolation]:vr,h=this._getArrayFromAccessor(n);for(let d=0,f=c.length;d<f;d++){const m=new l(c[d]+"."+Mi[r.path],e.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const n=kc(e.constructor),i=new Float32Array(e.length);for(let r=0,a=e.length;r<a;r++)i[r]=e[r]*n;e=i}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(n){const i=this instanceof Bs?xx:$h;return new i(this.times,this.values,this.getValueSize()/3,n)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function Rx(s,t,e){const n=t.attributes,i=new hi;if(n.POSITION!==void 0){const o=e.json.accessors[n.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(i.set(new L(c[0],c[1],c[2]),new L(l[0],l[1],l[2])),o.normalized){const u=kc(Rs[o.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const r=t.targets;if(r!==void 0){const o=new L,c=new L;for(let l=0,u=r.length;l<u;l++){const h=r[l];if(h.POSITION!==void 0){const d=e.json.accessors[h.POSITION],f=d.min,m=d.max;if(f!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(f[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(f[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(f[2]),Math.abs(m[2]))),d.normalized){const _=kc(Rs[d.componentType]);c.multiplyScalar(_)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(o)}s.boundingBox=i;const a=new Cn;i.getCenter(a.center),a.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=a}function zu(s,t,e){const n=t.attributes,i=[];function r(a,o){return e.getDependency("accessor",a).then(function(c){s.setAttribute(o,c)})}for(const a in n){const o=Cc[a]||a.toLowerCase();o in s.attributes||i.push(r(n[a],o))}if(t.indices!==void 0&&!s.index){const a=e.getDependency("accessor",t.indices).then(function(o){s.setIndex(o)});i.push(a)}return Jt.workingColorSpace!==Ke&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Jt.workingColorSpace}" not supported.`),ii(s,t),Rx(s,t,e),Promise.all(i).then(function(){return t.targets!==void 0?Sx(s,t.targets,e):s})}const La="?s=4";async function Cx(){const s=new qv,[t,e,n,i]=await Promise.all(["at","surucu","araba","heykel"].map(a=>s.loadAsync("model/"+a+".glb"+La))),r={};for(const a of[t,e,n,i])a.scene.traverse(o=>{o.isMesh&&(o.geometry.attributes.color&&!o.geometry.attributes.aRenk&&o.geometry.setAttribute("aRenk",o.geometry.attributes.color),r[o.name]=o)});for(const a of t.animations){a.tracks=a.tracks.filter(o=>!o.name.endsWith(".scale"));for(const o of a.tracks){const c=o.times[0];if(c>0)for(let l=0;l<o.times.length;l++)o.times[l]-=c}a.resetDuration()}return{at:t,surucu:e,araba:n,heykel:i,ag:r,H:{At:r.HeykelAt.geometry,Toga:r.HeykelToga.geometry,Zafer:r.HeykelZafer.geometry}}}function kx(){const s=new Oh,t=(e,n={})=>new Promise((i,r)=>s.load("doku/"+e+La,a=>{a.colorSpace=zn,a.wrapS=a.wrapT=n.kenar?oi:Ji,a.anisotropy=8,i(a)},void 0,r));return Promise.all([t("firca.jpg"),t("kagit.jpg"),t("hiyero.png"),t("kabartma.png"),t("amblem.png",{kenar:!0}),t("toz.webp",{kenar:!0})]).then(([e,n,i,r,a,o])=>({firca:e,kagit:n,hiyero:i,kabartma:r,amblem:a,toz:o}))}function Fu(s){const t=new Be,e=(u,h)=>[u,u,u,h],n=new Ut().makeScale(1,1,.62);let i=0,r=0,a=0;if(s===0){const u=t.isaret();t.torna(0,0,0,[[.17,.4],[.2,.62],[.168,.9],[.212,1.12],[.245,1.335],[.15,1.44],[.07,1.485]],[e(.5,0),e(.6,0),e(.7,0),e(.88,0),e(1,0),e(1,0),e(.95,0)],7,{duz:!1}),t.torna(0,0,0,[[.19,.84],[.232,1.12],[.262,1.345],[.16,1.455]],[e(.62,3),e(.85,3),e(1,3),e(.95,3)],5,{duz:!1,a0:-.5,a1:2.3}),t.donustur(u,n),t.kutu(0,.21,.02,.26,.42,.17,e(.72,1),{alt:.8}),t.kure(0,1.585,.008,.112,e(1,1),6,{sy:1.16,halka:3}),t.kure(0,1.618,-.032,.121,e(1,2),5,{sy:1.05,halka:3}),i=t.isaret();for(const h of[-1,1])t.kare(h*.268,1.07,0,.085,1.36,.105,e(.86,0),{ust:!1}),t.kare(h*.272,.8,.02,.062,1.07,.078,e(.92,1),{ust:!1});r=t.isaret(),a=t.isaret();for(const[h,d]of[[-.02,0],[.24,.02],[.26,.2],[0,.17]])t.v(-.272,.82,.02,e(1,4),h,d);t.i.push(a,a+1,a+2,a,a+2,a+3)}else return Ix();const o=t.bitir(),c=o.attributes.position,l=new Float32Array(c.count*3);for(let u=i;u<c.count;u++){if(u>=r&&u<a)continue;const h=u>=a?1:Ns.clamp((1.4-c.getY(u))/.56,0,1);l[u*3]=Math.sign(c.getX(u))*.1*h,l[u*3+1]=1.12*h,l[u*3+2]=.06*h}o.setAttribute("aKol",new Ae(l,3));for(let u=a;u<c.count;u++)o.attributes.normal.setXYZ(u,0,.35,.94);return o}function Ix(){const s=[],t=[],e=[],n=[],i=[],r=new L,a=(x,y,v,b,w,C,I,E,S)=>(r.set(I,E,S).normalize(),s.push(x,y,v),t.push(b,b,b,w),e.push(r.x,r.y,r.z),n.push(Math.sign(x)*.1*C,1.12*C,.06*C),s.length/3-1),o=(x,y,v,b,w,C)=>[[-1,-1],[1,-1],[1,1],[-1,1]].map(([I,E])=>a(I*x,v,E*y,b,w,0,I*x,C,E*y*1.7)),c=(x,y)=>{for(let v=0;v<4;v++){const b=(v+1)%4;i.push(x[v],y[v],y[b],x[v],y[b],x[b])}},l=o(.18,.112,.04,.55,0,.04),u=o(.23,.143,1.36,1,0,.1),h=o(.08,.05,1.47,1,0,.3);c(l,u),c(u,h);const d=o(.095,.095,1.47,.95,1,-.1),f=o(.095,.095,1.69,.95,1,.06);c(d,f);const m=o(.108,.108,1.685,1,2,.02),_=o(.09,.09,1.765,1,2,.22);c(m,_),i.push(_[0],_[2],_[1],_[0],_[3],_[2]);for(const x of[-1,1]){const y=a(x*.215,.82,.1,.9,1,1,0,.2,1),v=a(x*.305,.82,.1,.9,1,1,0,.2,1),b=a(x*.31,1.34,.06,.9,0,.107,0,.2,1),w=a(x*.225,1.34,.06,.9,0,.107,0,.2,1);x>0?i.push(y,v,b,y,b,w):i.push(y,b,v,y,w,b)}const g=new Ne,p=(x,y)=>new Ae(x,y);return g.setAttribute("position",p(s,3)),g.setAttribute("normal",p(e,3)),g.setAttribute("aRenk",p(t,4)),g.setAttribute("aKol",p(n,3)),g.setAttribute("uv",p(new Array(s.length/3*2).fill(0),2)),g.setIndex(i),g}const ea=[[.6,.55,.44],[.7,.67,.58],[.52,.44,.32],[.42,.33,.23],[.3,.215,.14],[.36,.34,.31],[.55,.4,.16],[.6,.39,.11],[.48,.22,.12],[.46,.11,.085],[.33,.065,.07],[.52,.31,.27],[.27,.4,.52],[.12,.185,.36],[.15,.33,.31],[.2,.35,.17],[.31,.33,.16],[.28,.15,.29]],Jh=[6,6,4,3,2,1.6,2.2,1.2,2.2,2,1,1,1.7,1.1,.7,1.4,1,.35],Px=Jh.reduce((s,t)=>s+t,0),Ou=[1,1,0,6,7,8,9,9,10,11,12,12,13,14,15,16],Lx={13:0,14:0,15:0,16:0,17:2,18:3,19:1,20:1,21:1,22:1},Bu=[[.1,.205,.43],[.12,.32,.15],[.45,.08,.06],[.76,.73,.64]];function Dx(s){const t=Sv(11),e=new ge;e.name="kalabalik";const n=Fu(0),i=Fu(1),r=[],a=.5;let o=0;const c=()=>{let u=t()*Px;for(let h=0;h<ea.length;h++)if(u-=Jh[h],u<=0)return ea[h];return ea[0]};for(let u=0;u<M.NM;u++){if(Yh(u))continue;const h=[],d=[],f=[],m=[],_=Kh(u),g=Lx[u],p=(P,D,G,V)=>{const N=Un(u,P),Z=g!==void 0,W=Z&&t()<.22?Bu[g]:c(),it=.8+t()*.4,ot=.85+t()*.3,ct=Z&&t()<.34?Bu[g]:t()<.42?ea[Ou[Math.floor(t()*Ou.length)]]:W;h.push(N.x+N.nx*D,G,N.z+N.nz*D,Math.atan2(-N.nx,-N.nz)+(t()-.5)*.6),d.push(W[0]*it,W[1]*it,W[2]*it,t());const Nt=t()<.06,Qt=V>0&&t()<.05;f.push(ct[0]*ot,ct[1]*ot,ct[2]*ot,t()<.3?1:0),m.push(t()*t(),Nt?.66+t()*.14:.9+t()*.18,Qt?.18:Nt?V*.72:V,0)},x=P=>_?Math.PI*(M.YAR+P)/M.NYAY:M.MOD;for(let P=0;P<M.SIRA;P++){if(P===Ge||P===Ge+1)continue;const D=M.YURU+P*M.BAS+.17,G=M.POD+(P+1)*M.YUK,V=x(D),N=Math.floor((V-1.1)/a);for(let Z=0;Z<N;Z++)t()>.09&&p((.55+(Z+.5+(t()-.5)*.3)*(V-1.1)/N)/V,D+(t()-.5)*.06,G,.8)}for(const[P,D,G,V]of[[M.DER+1.15,M.TEPE,.8,.6],[M.DER+2.05,M.TEPE,.6,.6],[.68,M.POD,.4,.6],[M.YURU+(Ge+.9)*M.BAS,M.POD+Ge*M.YUK,.22,.7],[M.YURU+(Ge+1.6)*M.BAS,M.POD+Ge*M.YUK,.16,.7]]){const N=x(P),Z=Math.floor(N/V);for(let W=0;W<Z;W++)t()<G&&p((W+.5+(t()-.5)*.4)/Z,P+(t()-.5)*.2,D,0)}const y=h.length/4,v=P=>new Fs(new Float32Array(P),4),b=v(h),w=v(d),C=v(f),I=v(m),E=Un(u,.5),S=new Cn(new L(E.x+E.nx*10,9,E.z+E.nz*10),17),R=(P,D)=>{const G=new Gh;G.index=P.index;for(const N of["position","normal","aRenk","aKol","uv"])G.setAttribute(N,P.attributes[N]);G.setAttribute("iYer",b),G.setAttribute("iRenk",w),G.setAttribute("iRenk2",C),G.setAttribute("iEk",I),G.instanceCount=y,G.boundingSphere=S;const V=new fe(G,D);return V.userData.golgesiz=!0,V.matrixAutoUpdate=!1,e.add(V),V};r.push({m:S.center,yakin:R(n,s.kalabalikYakin),uzak:R(i,s.kalabalik)}),o+=y}return{grup:e,guncelle:(u,h=70)=>{for(const d of r){const f=d.m.distanceToSquared(u)<h*h;d.yakin.visible=f,d.uzak.visible=!f}},toplam:o}}function Qh(s){const t=new Map,e=new Map,n=s.clone();return td(s,n,function(i,r){t.set(r,i),e.set(i,r)}),n.traverse(function(i){if(!i.isSkinnedMesh)return;const r=i,a=t.get(i),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return e.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),n}function td(s,t,e){e(s,t);for(let n=0;n<s.children.length;n++)td(s.children[n],t.children[n],e)}const dt={L:2.78,VMAX:16.5,A0:4.6,R0:1.25,AH0:8,AH2:6.6,GRIP:6.8,GRIPK:.9,GRIPU:8.45,IZ:.8,CG:.9,K2:1.15,DEVRIL:.74,G:9.81,AB:1.45,AE:1.72,AK:.1,KB:.6,KE:.98,KO:.1,TEKER:.6,MA:1900,MK:150,E:.22,MU:.5,BASKI:26e3,KR:.34,HASAR:.05,OGUT:.02,META:2.2,TOKEZ:2.3,DUS:5,DOLUM:.11,ESIK:.52,YORGUN:12},wn=(s,t,e)=>Math.min(Math.max(s,t),e),Wn=s=>(s=(s+Math.PI)%(2*Math.PI),(s<0?s+2*Math.PI:s)-Math.PI),Ux=s=>dt.AH0-(dt.AH0-dt.AH2)*wn((s-9.5)/3.5,0,1),ed=s=>Math.min(dt.R0,Ux(s)/Math.max(s,1))*Math.min(1,s/2.5),si={x:0,z:0,set(s,t,e){this.x=s,this.z=e}},Lo={x:0,z:0,set(s,t,e){this.x=s,this.z=e}};function Nx(s,t,e,n={}){const i=n.th??0;return{i:s,x:t,z:e,th:i,psi:i,v:0,u:0,fi:0,om:0,dir:0,nefes:1,yorgun:!1,kamci:0,kamciBekle:0,guc:n.guc??1,durum:"bekle",s:Mr(t,e),tur:0,P:0,sure:0,yan:0,donus:0,surt:0,olay:[],vurus:[],kaza:null,ax:t-dt.L*Math.sin(i),az:e-dt.L*Math.cos(i),teker:[1,1],kasa:1,tokez:0,hop:0,hopV:0,kay:0,at:"kosum",atT:0,sicra:0,sonTemas:"",sonTemasT:9,yv:0}}function zx(s,t,e){if(s.kay=Math.max(0,s.kay-e*5),s.sicra>0&&(s.sicra-=e),s.sonTemasT+=e,s.durum==="kaza")return Fx(s,e);if(s.durum==="bekle"){s.s=Mr(s.x,s.z);return}let n=t.gaz,i=t.fren,r=t.don;s.tokez>0&&(s.tokez-=e,n=0,r*=.35);const a=wn(r,-1,1),o=Math.abs(a)>Math.abs(s.dir)&&a*s.dir>=0?3.4-1.3*wn((s.v-10)/5,0,1):5.5;s.dir+=wn(a-s.dir,-o*e,o*e);const c=Math.pow(s.v/dt.VMAX,3);s.nefes+=(c>dt.ESIK?-.105*(c-dt.ESIK):dt.DOLUM*(dt.ESIK-c))*e,t.kamci&&s.kamciBekle<=0&&!s.yorgun&&s.durum==="yaris"&&s.v>1&&s.tokez<=0&&(s.kamci=1.3,s.kamciBekle=.9,s.nefes-=.06,s.olay.push("kamci")),s.kamci=Math.max(0,s.kamci-e),s.kamciBekle=Math.max(0,s.kamciBekle-e),s.nefes=wn(s.nefes,0,1),s.nefes<=0?(s.yorgun||s.olay.push("yorgun"),s.yorgun=!0):s.yorgun&&s.nefes>=.22&&(s.yorgun=!1);const l=Math.max(0,.55-s.teker[0]),u=Math.max(0,.55-s.teker[1]),h=l+u,d=(s.yorgun?dt.YORGUN:dt.VMAX*s.guc)+(s.kamci>0?1.5:0)-h*3.5;let f;i>0?f=-7*i:n>0?f=dt.A0*s.guc*(s.kamci>0?1.6:1)*n*Math.max(-.5,1-Math.pow(s.v/d,1.6)):f=-(.9+.03*s.v),s.tokez>0&&(f-=3);const m=s.dir*ed(s.v)+(l-u)*.22*Math.min(1,s.v/6);s.th+=m*e,s.donus=m;const _=Wn(s.th-s.psi),g=Math.sin(_),p=s.v*Math.cos(_),x=s.v*g/dt.L*p,y=(Math.min(dt.GRIPU,dt.GRIP+dt.GRIPK*Math.abs(s.u))+Math.max(0,Math.abs(s.u)-3.6)*.55)*(s.hop>.04?.25:1);let v;if(s.u===0&&Math.abs(x)<=y)v=x;else{v=(s.u!==0?-Math.sign(s.u):Math.sign(x))*y;const I=s.u+(v-(s.v*g-s.u)/dt.L*p)*e;s.u=s.u!==0&&I*s.u<=0&&Math.abs(x)<=dt.GRIP?0:I}s.psi+=(s.v*g-s.u)/dt.L*e;const b=Wn(s.th-s.psi);if(Math.abs(b)>1){if(s.v>5.5){$i(s,"devrildi",{yon:b>0?1:-1,neden:s.sonTemasT<1.5?s.sonTemas+" makas":"makas"});return}s.psi=s.th-Math.sign(b)*1,s.u*=.6}f-=.4*Math.abs(s.u)+.1*Math.abs(m)*s.v+s.surt+h*2.4,s.surt=0,s.v=Math.max(0,s.v+f*e),s.x+=Math.sin(s.th)*s.v*e,s.z+=Math.cos(s.th)*s.v*e,s.yv!==0&&(s.x+=Math.cos(s.th)*s.yv*e,s.z-=Math.sin(s.th)*s.yv*e,s.th+=s.yv/Math.max(s.v,8)*e*1.2,s.yv*=Math.exp(-e*4.5),Math.abs(s.yv)<.02&&(s.yv=0)),(s.hop>0||s.hopV>0)&&(s.hopV-=22*e,s.hop+=s.hopV*e,s.hop<=0&&(s.hopV<-2&&s.vurus.push(["inis",-s.hopV*.6,s.ax,s.az]),s.hop=0,s.hopV=0));const w=v;s.yan=w;const C=s.fi!==0?Math.sign(s.fi):s.om!==0?Math.sign(s.om):Math.sign(w);if(C!==0){let I=s.fi*C,E=s.om*C;const S=C*w*(dt.CG*Math.cos(I)+dt.IZ*Math.sin(I))-dt.G*(dt.IZ*Math.cos(I)-dt.CG*Math.sin(I));(I>0||E>0||S>0)&&(E+=S/dt.K2*e,E*=1-.5*e,I+=E*e,I<=0&&(E<-1&&s.vurus.push(["inis",-E*.8,s.ax,s.az]),I=0,E=0),s.fi=I*C,s.om=E*C,I>dt.DEVRIL&&$i(s,"devrildi"))}s.ax=s.x-dt.L*Math.sin(s.psi),s.az=s.z-dt.L*Math.cos(s.psi),s.s=Mr(s.x,s.z)}function $i(s,t,e={}){if(s.durum==="kaza"||s.durum==="bekle")return;const n=e.yon??(s.fi!==0?Math.sign(s.fi):s.om!==0?Math.sign(s.om):s.donus>=0?1:-1),i=Wn(s.th-s.psi),r=s.v*Math.cos(i),a=Math.sin(s.psi),o=Math.cos(s.psi);s.kaza={t:0,tur:t,yon:n,hiz0:s.v,psi:s.psi,fi:s.fi,om:s.om,donus:s.donus,hop:s.hop,x:s.ax,z:s.az,vx:a*r+o*s.u,vz:o*r-a*s.u,kopuk:e.teker??-1,parcala:!!e.parcala||s.v>14.5&&t!=="devrildi",bitti:s.durum==="bitti",yeni:!0,neden:e.neden||(s.sonTemasT<1.2?s.sonTemas:"savrulma"),s:s.s},s.at=t==="cakildi"||t==="enkaz"||t==="atdustu"?"dustu":"bosta",s.atT=0,s.at==="dustu"&&(s.v*=.55),s.durum="kaza",s.olay.push("kaza"),s.kamci=0,s.u=0,s.fi=0,s.om=0,s.hop=0,s.hopV=0,s.tokez=0,s.yv=0}function Fx(s,t){const e=s.kaza;if(e.t+=t,s.atT+=t,s.at==="dustu")s.v=Math.max(0,s.v-12*t),s.atT>9&&s.v===0&&(s.at="bosta",s.atT=6);else if(s.at==="bosta"){const i=s.s>M.SN-20&&s.s<M.SW+10||s.s>M.SS-20&&s.s<M.SE+10,r=bn(s.x,s.z);Vh(s.s+9*(i?M.RY/(M.SP+r):1),33.2,Lo);const a=Math.atan2(Lo.x-s.x,Lo.z-s.z);s.th+=wn(Wn(a-s.th),-1*t,1*t),r>31.2&&!i&&s.atT>5||s.atT>60?(s.v=Math.max(0,s.v-3*t),s.v===0&&(s.at="durdu",s.atT=0)):s.v>3.2?s.v=Math.max(3.2,s.v-(s.atT<1.5?.8:2.2)*t):s.v=Math.min(3.2,s.v+1.6*t)}else s.v=0;s.x+=Math.sin(s.th)*s.v*t,s.z+=Math.cos(s.th)*s.v*t;let n=bn(s.x,s.z,si)-dt.AE;n<0&&(s.x-=si.x*n,s.z-=si.z*n),n=Ca(s.x,s.z,si)-dt.AE,n<0&&(s.x-=si.x*n,s.z-=si.z*n),s.psi=s.th,s.s=Mr(s.x,s.z),s.ax=e.x,s.az=e.z,s.donus=0}const na=[{},{}],ia=[{},{}],$t={nx:0,nz:0,g:0,px:0,pz:0},dn={j:0,jt:0,vn:0,vt:0},Ox={me:1/0,vx:0,vz:0,b:null,k:-1},sa={me:1,vx:0,vz:0,b:null,k:2};function ra(s,t){const e=Math.sin(s.th),n=Math.cos(s.th);return t.fx=e,t.fz=n,t.cx=s.x-e*dt.AK,t.cz=s.z-n*dt.AK,t.hl=dt.AB,t.hw=dt.AE,t.vx=e*s.v+n*(s.yv||0),t.vz=n*s.v-e*(s.yv||0),t.b=s,t.k=0,t.agir=s.durum==="kaza"&&s.at!=="bosta",t}function aa(s,t){const e=Math.sin(s.psi),n=Math.cos(s.psi),i=s.v*Math.cos(Wn(s.th-s.psi));return t.fx=e,t.fz=n,t.cx=s.ax+e*dt.KO,t.cz=s.az+n*dt.KO,t.hl=dt.KB,t.hw=dt.KE,t.vx=e*i+n*s.u,t.vz=n*i-e*s.u,t.b=s,t.k=1,t.agir=!1,t}const xs=(s,t,e)=>s.hl*Math.abs(s.fx*t+s.fz*e)+s.hw*Math.abs(s.fz*t-s.fx*e);function Bx(s,t,e){let n=1e9,i=0,r=0;const a=s.cx-t.cx,o=s.cz-t.cz;for(let g=0;g<4;g++){const p=g===0?s.fx:g===1?s.fz:g===2?t.fx:t.fz,x=g===0?s.fz:g===1?-s.fx:g===2?t.fz:-t.fx,y=a*p+o*x,v=xs(s,p,x)+xs(t,p,x)-Math.abs(y);if(v<=0)return!1;if(v<n){n=v;const b=y>=0?1:-1;i=p*b,r=x*b}}const c=-r,l=i,u=s.cx*c+s.cz*l,h=xs(s,c,l),d=t.cx*c+t.cz*l,f=xs(t,c,l),m=(Math.max(u-h,d-f)+Math.min(u+h,d+f))/2,_=(s.cx*i+s.cz*r-xs(s,i,r)+t.cx*i+t.cz*r+xs(t,i,r))/2;return e.nx=i,e.nz=r,e.g=n,e.px=i*_+c*m,e.pz=r*_+l*m,!0}function Gx(s,t,e,n,i){const r=t-s.cx,a=e-s.cz,o=wn(r*s.fx+a*s.fz,-s.hl,s.hl),c=wn(r*s.fz-a*s.fx,-s.hw,s.hw),l=s.cx+s.fx*o+s.fz*c,u=s.cz+s.fz*o-s.fx*c;let h=l-t,d=u-e;const f=Math.hypot(h,d);if(f>=n)return!1;if(f<1e-4){h=s.cx-t,d=s.cz-e;const m=Math.hypot(h,d)||1;h/=m,d/=m}else h/=f,d/=f;return i.nx=h,i.nz=d,i.g=n-f,i.px=l,i.pz=u,!0}function Gu(s,t,e){if(s.k===0)return s.agir?6*dt.MA:dt.MA+dt.MK;const n=t*s.fx+e*s.fz;return dt.MK+dt.MA*.55*n*n}function Vu(s,t,e,n){const i=s.b;if(!(!i||n===0))if(s.k===0){if(s.agir)return;i.x+=t*n,i.z+=e*n,i.durum!=="kaza"&&(i.ax+=t*n,i.az+=e*n)}else{const r=t*s.fz-e*s.fx,a=t*s.fx+e*s.fz;i.psi-=r*n/dt.L,i.x+=s.fx*a*n*.6,i.z+=s.fz*a*n*.6,i.ax=i.x-dt.L*Math.sin(i.psi),i.az=i.z-dt.L*Math.cos(i.psi)}}function Hu(s,t,e){const n=s.b;if(n)if(s.k===0){if(s.agir)return;const i=t/s.me,r=e/s.me,a=i*s.fx+r*s.fz,o=i*s.fz-r*s.fx;n.v=Math.max(0,n.v+a),n.yv=wn((n.yv||0)+o,-4.5,4.5)}else{const i=t/s.me,r=e/s.me,a=i*s.fx+r*s.fz,o=i*s.fz-r*s.fx;n.u=wn(n.u+o,-9,9),n.v=Math.max(0,n.v+a),n.om+=dt.KR*o*(s.yum||1)}}function Do(s,t,e,n){s.me=Gu(s,e.nx,e.nz),t.k>=0&&t.k<2&&(t.me=Gu(t,e.nx,e.nz));const i=1/s.me,r=t.me===1/0?0:1/t.me,a=i+r;Vu(s,e.nx,e.nz,e.g*.85*i/a),r&&t.k<2&&Vu(t,-e.nx,-e.nz,e.g*.85*r/a);const o=s.vx-t.vx,c=s.vz-t.vz,l=o*e.nx+c*e.nz;let u=-e.nz,h=e.nx,d=o*u+c*h;d<0&&(u=-u,h=-h,d=-d);const f=l<0?-(1+(l<-1?dt.E:0))*l/a:0,m=Math.min(dt.MU*(f+Math.min(e.g,.25)*dt.BASKI*n),d/a),_=e.nx*f-u*m,g=e.nz*f-h*m;return Hu(s,_,g),t.k<2&&Hu(t,-_,-g),dn.j=f,dn.jt=m,dn.vn=l,dn.vt=d,dn.jx=_,dn.jz=g,dn}function oa(s,t,e,n,i){const r=s.b;if(!r||r.durum==="kaza")return;const a=n.j/s.me;if((a>.3||n.jt>0)&&(r.sonTemas=t+(s.k?">araba":">at"),r.sonTemasT=0),s.k===0){a>.5&&r.vurus.push(["at",a,e.px,e.pz]),a>dt.DUS||(t==="yatan"||t==="enkaz")&&a>2.6?$i(r,t==="at"||t==="araba"||t==="teker"?"atdustu":"enkaz",{neden:t+" "+a.toFixed(1)}):a>dt.TOKEZ||t==="enkaz"&&a>.8?(r.tokez<=0&&r.olay.push("tokezle"),r.tokez=.75):t==="enkaz"&&r.sicra<=0&&(r.sicra=.9);return}const o=(e.px-s.cx)*s.fz-(e.pz-s.cz)*s.fx,c=Math.abs(o)>dt.TEKER,l=o>0?0:1,u=t==="meta"?dt.META:t==="teker"?1.5:t==="enkaz"?.8:1,h=(Math.max(0,a-.7)*dt.HASAR+n.vt*i*dt.OGUT*(n.jt>0?1:0)*(t==="at"?.15:1))*u;r.kay=Math.max(r.kay,Math.min(1,n.vt/9)*(n.jt>0?1:0)),a>.45&&r.vurus.push([t==="at"||t==="araba"?"araba":t,a,e.px,e.pz]),(a>2.4||t==="enkaz"&&a>1)&&(r.hopV=Math.max(r.hopV,Math.min(4.2,1.2+a*.45))),c?((t==="teker"||t==="enkaz")&&(r.om+=(l===0?1:-1)*(Math.min(1.5,Math.max(0,a-.8)*.3)+(t==="teker"?n.vt*.55*i:0))),r.teker[l]-=h,r.teker[l]<=0&&(r.teker[l]=0,r.olay.push("tekerKoptu"),$i(r,"teker",{teker:l,yon:l===0?-1:1,neden:t+" "+a.toFixed(1)}))):(a>1&&(r.kasa-=(a-1)*.05*u),r.kasa<=0&&$i(r,"ezildi",{parcala:!0,neden:t+" "+a.toFixed(1)}))}const ca=[1,1,1,-1,-1,-1,-1,1];function Wu(s,t,e){let n=0,i=!1;for(let r=0;r<8;r+=2){const a=s.cx+s.fx*s.hl*ca[r]+s.fz*s.hw*ca[r+1],o=s.cz+s.fz*s.hl*ca[r]-s.fx*s.hw*ca[r+1],c=t(a,o,si);c<n&&(n=c,e.nx=si.x,e.nz=si.z,e.g=-c,e.px=a,e.pz=o,i=!0)}return i}function Vx(s,t,e){for(const n of s)if(!(n.durum==="kaza"||n.durum==="bekle"))for(const i of[bn,Ca]){const r=ra(n,na[0]);if(Wu(r,i,$t)){const o=n.v*(r.fx*$t.nx+r.fz*$t.nz);if(n.x+=$t.nx*$t.g,n.z+=$t.nz*$t.g,o<-7){n.vurus.push(["duvar",-o,$t.px,$t.pz]),$i(n,"cakildi",{neden:(i===bn?"spina ":"duvar ")+(-o).toFixed(1)});break}if(o<0){const c=r.fx*$t.nx+r.fz*$t.nz,l=Math.atan2(r.fx-$t.nx*c,r.fz-$t.nz*c);n.th+=wn(Wn(l-n.th),-3*e,3*e),n.v=Math.max(0,n.v+o*.5*Math.min(1,e*12)),n.surt+=2.5,n.kay=Math.max(n.kay,Math.min(1,n.v/12)*.6),o<-1.2&&n.vurus.push(["at",-o*.6,$t.px,$t.pz])}n.ax=n.x-dt.L*Math.sin(n.psi),n.az=n.z-dt.L*Math.cos(n.psi)}const a=aa(n,ia[0]);if(Wu(a,i,$t)){const o=i===bn&&($t.pz<M.SPK||$t.pz>M.SPG);if(a.yum=1,oa(a,o?"meta":"duvar",$t,Do(a,Ox,$t,e),e),n.surt+=1.5,n.durum==="kaza")break}}for(let n=0;n<s.length;n++)for(let i=n+1;i<s.length;i++){const r=s[n],a=s[i];if(r.durum==="bekle"||a.durum==="bekle")continue;const o=r.durum==="kaza",c=a.durum==="kaza";if(!(o&&c)&&!(Math.abs(r.x-a.x)+Math.abs(r.z-a.z)>16))for(let l=0;l<2;l++)for(let u=0;u<2;u++){if(r.durum==="kaza"&&l===1||a.durum==="kaza"&&u===1||r.durum==="kaza"&&a.durum==="kaza")continue;const h=l===0?ra(r,na[0]):aa(r,ia[0]),d=u===0?ra(a,na[1]):aa(a,ia[1]);if(!Bx(h,d,$t))continue;const f=($t.px-h.cx)*h.fz-($t.pz-h.cz)*h.fx,m=($t.px-d.cx)*d.fz-($t.pz-d.cz)*d.fx;h.yum=u===0?.45:1,d.yum=l===0?.45:1;const _=l===1&&Math.abs(f)>dt.TEKER,g=u===1&&Math.abs(m)>dt.TEKER,p=Do(h,d,$t,e);_&&g&&(p.vt=Math.max(p.vt,.3*(r.v+a.v)/2));const x=p.j,y=p.jt,v=p.vt,b=p.vn;oa(h,d.agir?"yatan":u===0?"at":g&&_?"teker":"araba",$t,p,e),dn.j=x,dn.jt=y,dn.vt=v,dn.vn=b,$t.nx=-$t.nx,$t.nz=-$t.nz,oa(d,h.agir?"yatan":l===0?"at":g&&_?"teker":"araba",$t,dn,e)}}if(t){for(const n of s)if(!(n.durum==="kaza"||n.durum==="bekle")){for(const i of t)if(!(i.i===n.i&&i.t<1.2||i.tip==="surucu")&&!(Math.abs(i.x-n.x)+Math.abs(i.z-n.z)>9)){for(let r=0;r<2;r++){if(r===0&&!i.buyuk&&i.tip!=="teker")continue;const a=r===0?ra(n,na[0]):aa(n,ia[0]);if(!Gx(a,i.x,i.z,i.r,$t))continue;sa.me=i.m,sa.vx=i.vx,sa.vz=i.vz,a.yum=1;const o=Do(a,sa,$t,e);if(i.body&&i.itki(-o.jx,Math.min(i.m*2.5,o.j*.3),-o.jz),oa(a,i.buyuk&&r===0?"yatan":"enkaz",$t,o,e),n.durum==="kaza")break}if(n.durum==="kaza")break}}}}const la=.78,Uo=[.55,.3,.55],No=(s,t)=>(t.x=0,t.y=Math.sin(s/2),t.z=0,t.w=Math.cos(s/2),t),Hx=(s,t,e)=>{const n=s.w*t.x+s.x*t.w+s.y*t.z-s.z*t.y,i=s.w*t.y-s.x*t.z+s.y*t.w+s.z*t.x,r=s.w*t.z+s.x*t.y-s.y*t.x+s.z*t.w,a=s.w*t.w-s.x*t.x-s.y*t.y-s.z*t.z;return e.x=n,e.y=i,e.z=r,e.w=a,e},Wx=(s,t,e)=>{const{x:n,y:i,z:r,w:a}=s,o=2*(i*t.z-r*t.y),c=2*(r*t.x-n*t.z),l=2*(n*t.y-i*t.x);return e.x=t.x+a*o+(i*l-r*c),e.y=t.y+a*c+(r*o-n*l),e.z=t.z+a*l+(n*c-i*o),e};class Xx{constructor(t,e=1){this.R=t,this.w=new t.World({x:0,y:-9.81,z:0}),this.w.timestep=1/120,this.parca=[],this.engel=[],this.birim={},this.tohum=e*9301+49297;const n=this.w,i=r=>n.createCollider(r.setFriction(.9).setRestitution(.05));i(t.ColliderDesc.cuboid(400,1,400).setTranslation(0,-1,0)),i(t.ColliderDesc.cuboid(M.SP,1.2,(M.SPG-M.SPK)/2).setTranslation(0,1.2,(M.SPG+M.SPK)/2));for(const r of[M.SPK,M.SPG])i(t.ColliderDesc.cylinder(2.6,M.SP).setTranslation(0,2.6,r));for(const r of[-1,1])i(t.ColliderDesc.cuboid(1,2,(M.ZC-M.ZK)/2).setTranslation(r*(M.YAR+1),2,(M.ZC+M.ZK)/2));i(t.ColliderDesc.cuboid(M.YAR+2,3,1).setTranslation(0,3,M.ZK-1));for(let r=0;r<24;r++){const a=Math.PI*(r+.5)/24,o=M.YAR+1;i(t.ColliderDesc.cuboid(1,2,2.9).setTranslation(Math.cos(a)*o,2,M.ZC+Math.sin(a)*o).setRotation(No(Math.PI/2-a+Math.PI/2,{})))}}rast(){return this.tohum=(this.tohum*1103515245+12345)%2147483648,this.tohum/2147483648}cisim(t,e,n,i,r,a,o,c,l={}){const u=this.R,h=u.RigidBodyDesc.dynamic().setTranslation(n,i,r).setRotation(a).setLinvel(o.x,o.y,o.z).setAngvel(c).setLinearDamping(l.sonum??.05).setAngularDamping(l.donSonum??.25).setCcdEnabled(!!l.ccd),d=this.w.createRigidBody(h),f={tip:t,i:e,body:d,t:0,yan:l.yan??0,r:l.r??.5,buyuk:!!l.buyuk,olcu:l.olcu||null,vur:0,vy:0};return this.parca.push(f),f}kaza(t){const e=this.R,n=t.kaza,i=()=>this.rast(),r=Math.sin(n.psi),a=Math.cos(n.psi),o={x:r,z:a},c={x:a,z:-r},l=Hx(No(n.psi,{}),{x:0,y:0,z:Math.sin(n.fi/2),w:Math.cos(n.fi/2)},{}),u=this.birim[t.i]={govde:null,teker:[null,null],tahta:[],surucu:null,ip:null,capa:null,ipT:0};let h=1.2+Math.abs(n.om)*.5,d=0,f=n.donus||0,m=0,_=.9;n.tur==="devrildi"?d=n.yon*Math.max(Math.abs(n.om),2.6+n.hiz0*.12):n.tur==="teker"?(d=n.yon*3.2,f+=-n.yon*2.4,h=.6):n.tur==="cakildi"||n.tur==="enkaz"||n.tur==="atdustu"?(m=3.6+n.hiz0*.12,h=3.2+n.hiz0*.1,_=.75,d=(i()-.5)*3):(d=(i()-.5)*5,m=(i()-.3)*4,h=2.5,f+=(i()-.5)*4);const g={x:n.vx*_,y:h,z:n.vz*_},p={x:o.x*d+c.x*m,y:f,z:o.z*d+c.z*m},x=this.cisim("govde",t.i,n.x,la+(n.hop||0)+.05,n.z,l,g,p,{r:.95,buyuk:!0,ccd:!0,donSonum:.35});u.govde=x,this.w.createCollider(e.ColliderDesc.cuboid(Uo[0],Uo[1],Uo[2]).setDensity(70).setFriction(.75).setRestitution(.12),x.body),this.w.createCollider(e.ColliderDesc.cuboid(.05,.05,1.15).setTranslation(0,-.12,1.55).setDensity(60).setFriction(.7),x.body),this.w.createCollider(e.ColliderDesc.cuboid(.42,.05,.05).setTranslation(0,-.1,2.66).setDensity(1100).setFriction(.8),x.body);const y=[n.kopuk===0||n.parcala,n.kopuk===1||n.parcala],v={x:0,y:0,z:Math.SQRT1_2,w:Math.SQRT1_2},b={};for(let S=0;S<2;S++){const R=S===0?dt.IZ:-.8;if(!y[S]){this.w.createCollider(e.ColliderDesc.cylinder(.04,.5).setTranslation(R,.5-la,0).setRotation(v).setDensity(180).setFriction(.8).setRestitution(.15),x.body);continue}const P=Wx(l,{x:R*1.05,y:.5-la,z:0},b),D=S===0?1:-1,G=Math.hypot(n.vx,n.vz),V=.85+i()*.3,N=this.cisim("teker",t.i,n.x+P.x,Math.max(.52,la+P.y),n.z+P.z,l,{x:n.vx*V+c.x*D*(1.5+i()*2.5),y:1.5+i()*2.5,z:n.vz*V+c.z*D*(1.5+i()*2.5)},{x:c.x*G/.5,y:(i()-.5)*2,z:c.z*G/.5},{yan:S,r:.52,ccd:!0,sonum:.28,donSonum:.3});this.w.createCollider(e.ColliderDesc.cylinder(.045,.5).setRotation(v).setDensity(260).setFriction(.85).setRestitution(.25),N.body),u.teker[S]=N}const w=n.parcala?6:n.tur==="teker"?2:3;for(let S=0;S<w;S++){const R=[.28+i()*.3,.02,.05+i()*.05],P=i()*6.28,D=this.cisim("tahta",t.i,n.x+(i()-.5)*.8,.6+i()*.5,n.z+(i()-.5)*.8,No(P,{}),{x:n.vx*(.5+i()*.5)+(i()-.5)*6,y:2+i()*4,z:n.vz*(.5+i()*.5)+(i()-.5)*6},{x:(i()-.5)*20,y:(i()-.5)*20,z:(i()-.5)*20},{r:.3,olcu:R,donSonum:.6});this.w.createCollider(e.ColliderDesc.cuboid(R[0],R[1],R[2]).setDensity(500).setFriction(.8).setRestitution(.2),D.body),u.tahta.push(D)}const C=n.tur==="devrildi"||n.tur==="teker"?-n.yon*2.4:(i()-.5)*2,I=m>0?2.5:0,E=this.cisim("surucu",t.i,n.x+o.x*.05,1.5+(n.hop||0),n.z+o.z*.05,l,{x:n.vx*.92+c.x*C+o.x*I,y:3+(m>0?1.5:0),z:n.vz*.92+c.z*C+o.z*I},{x:c.x*(2+i()*3)+o.x*d*.5,y:(i()-.5)*3,z:c.z*(2+i()*3)+o.z*d*.5},{r:.45,sonum:.15,donSonum:.9,ccd:!0});this.w.createCollider(e.ColliderDesc.capsule(.52,.21).setDensity(140).setFriction(.95).setRestitution(.05),E.body),u.surucu=E,t.at==="bosta"&&n.hiz0>6&&i()<.6&&(u.capa=this.w.createRigidBody(e.RigidBodyDesc.kinematicPositionBased().setTranslation(t.x-Math.sin(t.th)*1.3,1,t.z-Math.cos(t.th)*1.3)),u.ip=this.w.createImpulseJoint(e.JointData.rope(3.4,{x:0,y:0,z:0},{x:0,y:.1,z:0}),u.capa,E.body,!0),u.ipT=2.2+i()*2.6),n.yeni=!1}adim(t,e){if(!this.parca.length){this.engel.length=0;return}for(const i of t){const r=this.birim[i.i];r&&r.ip&&(r.ipT-=e,r.capa.setNextKinematicTranslation({x:i.x-Math.sin(i.th)*1.3,y:1,z:i.z-Math.cos(i.th)*1.3}),(r.ipT<=0||i.v<2.5)&&(this.w.removeImpulseJoint(r.ip,!0),this.w.removeRigidBody(r.capa),r.ip=null,r.capa=null))}this.w.timestep=e,this.w.step();const n=this.engel;n.length=0;for(const i of this.parca){i.t+=e;const r=i.body.translation(),a=i.body.linvel();if(!(r.y>-5&&r.y<60)||Math.abs(r.x)>80||r.z<M.ZK-30||r.z>M.ZC+80){i.body.setTranslation({x:Math.max(-38,Math.min(38,r.x||0)),y:.5,z:Math.max(M.ZK+3,Math.min(M.ZC+30,r.z||0))},!0),i.body.setLinvel({x:0,y:0,z:0},!0);continue}i.vy<-2.2&&a.y>i.vy+2&&(i.vur=-i.vy),i.vy=a.y,!(i.tip==="tahta"&&i.t>2.5)&&(r.y>1.9||n.push({i:i.i,t:i.t,tip:i.tip,x:r.x,z:r.z,r:i.r,m:i.body.mass(),vx:a.x,vz:a.z,buyuk:i.buyuk,body:i.body,itki:(o,c,l)=>i.body.applyImpulse({x:o,y:c,z:l},!0)}))}for(const i of t){const r=this.birim[i.i];if(r&&r.govde&&i.kaza){const a=r.govde.body.translation();i.kaza.x=a.x,i.kaza.z=a.z}}}temizle(){for(const t of this.parca)this.w.removeRigidBody(t.body);for(const t in this.birim){const e=this.birim[t];e.capa&&this.w.removeRigidBody(e.capa)}this.parca.length=0,this.engel.length=0,this.birim={}}}const di=(s=0,t=0,e=0)=>new L(s,t,e),Yx=di(1,0,0),Kx=di(0,0,1),qx=new Pe,Xi=di(),Oi=di(),rn=di(),Ic=di(),Xu=new Pe,Es=(s,t,e)=>{const n=Math.min(Math.max((e-s)/(t-s),0),1);return n*n*(3-2*n)},jx=[{ad:"kirmizi",renk:[.32,.064,.05],at:[[.455,.455,.48],[.105,.1,.108],1],yele:[1.55,1.5,1.6]},{ad:"mavi",renk:[.068,.132,.3],at:[[.215,.102,.055],[.042,.033,.03],0],yele:[.75,.62,.58]},{ad:"yesil",renk:[.085,.195,.096],at:[[.118,.074,.049],[.04,.033,.03],0],yele:[.7,.62,.6]},{ad:"beyaz",renk:[.7,.66,.555],at:[[.585,.57,.525],[.27,.255,.24],.5],yele:[6.4,6.1,5.8]}],Zx=[1.35,.45,-.45,-1.35],zo=[-.14,0,0,-.14],Yu=[0,.33,.61,.17];function $x(){return{kosum:_e({ad:"kosum",tur:["DURUS","KISI"],olcek:2.4,firca:.3,leke:.3,tarama:.15,parlak:[.26,.19,.08,16]}),kasa:_e({ad:"kasa",tur:["DURUS","KISI"],olcek:1.8,firca:.4,leke:.36,tarama:.2,parlak:[.2,.15,.06,14]}),deri:_e({ad:"deri",tur:["DURUS","KISI"],olcek:2.6,firca:.3,leke:.3,tarama:.15}),kayis:_e({ad:"kayis",cift:!0,renk:[.2,.135,.085],olcek:3,firca:.2,leke:.2,tarama:0,cizgi:.16})}}function Jx(s){const[t,e,n]=s.at;return{govde:_e({ad:"at_"+s.ad,tur:["AT","DURUS","KISI"],renk:t,renk2:e,benek:n,olcek:1.3,firca:.26,leke:.24,tarama:.14}),sac:_e({ad:"yele_"+s.ad,tur:["RUZGAR","DURUS","KISI"],cift:!0,renk:s.yele,olcek:2,firca:.4,leke:.3,tarama:.1,esnek:.45,cizgi:.5}),takim:_e({ad:"kasa_"+s.ad,tur:["DURUS","KISI"],cift:!0,renk:s.renk,olcek:1.6,firca:.36,leke:.36,tarama:.2}),tunik:_e({ad:"tunik_"+s.ad,tur:["RUZGAR","DURUS","KISI"],renk:s.renk,olcek:2.2,firca:.36,leke:.3,tarama:.18,esnek:.6})}}function Qx(s,t,e,n){const i=Qh(s.at.scene);let r=null;i.traverse(d=>{d.isSkinnedMesh&&(d.frustumCulled=!1,r=d.skeleton,d.name==="AtGovde"?(d.material=t.govde,d.visible=n,d.castShadow=n):d.name==="AtGovde_1"?(d.material=t.govde,d.visible=!n,d.castShadow=!n):d.name==="AtKosum"?(d.material=e.kosum,d.visible=n):d.name==="AtKosum_1"?(d.material=e.kosum,d.visible=!n):d.name==="AtSac"&&(d.material=t.sac))});const a=new dv(i),o={};for(const d of s.at.animations)o[d.name]=a.clipAction(d),d.name==="Dusme"||d.name==="Sicra"?(o[d.name].setLoop(dh,1),o[d.name].clampWhenFinished=d.name==="Dusme"):o[d.name].play(),o[d.name].setEffectiveWeight(0);const c=d=>r.bones.find(f=>f.name===d),l=(d,f,m,_)=>di(f,m,_).applyMatrix4(r.boneInverses[r.bones.indexOf(d)]),u=c("Head"),h=c("Torso2");return{kok:i,mikser:a,h:o,bas:u,govde:h,gemL:l(u,.088,1.565,1.555),gemR:l(u,-.088,1.565,1.555),kolanL:l(h,.37,1.06,.36),kolanR:l(h,-.37,1.06,.36),ayak:["FFL","FFR","FFBL","FFBR"].map(c),havada:[!0,!0,!0,!0],sure:s.at.animations.find(d=>d.name==="Dortnala").duration}}function ty(s,t,e){const n=Qh(s.surucu.scene),i={},r=[];n.traverse(o=>{o.isSkinnedMesh&&(o.frustumCulled=!1,o.castShadow=!0,o.material=o.name==="SurucuTunik"?t.tunik:e.deri)}),n.updateMatrixWorld(!0),n.traverse(o=>{if(!o.isBone)return;const c=o.parent.isBone?i[o.parent.name]:null,l=new Pe;o.parent.getWorldQuaternion(l),i[o.name]={b:o,e:c,ust:l,rest:o.getWorldQuaternion(new Pe),p:o.getWorldPosition(di()),D:new Pe,W:new Pe,y0:o.position.clone(),ayar:!1,yon:null},r.push(i[o.name])});const a=(o,c)=>i[c].p.clone().sub(i[o].p).normalize();for(const o of["L","R"])i["UstKol"+o].yon=a("UstKol"+o,"OnKol"+o),i["OnKol"+o].yon=a("OnKol"+o,"El"+o),i["El"+o].yon=a("El"+o,"Parmak"+o),i["Parmak"+o].yon=i["El"+o].yon.clone(),i["Uyluk"+o].yon=a("Uyluk"+o,"Baldir"+o),i["Baldir"+o].yon=a("Baldir"+o,"Ayak"+o);return{kok:n,k:i,sira:r}}function nd(s){for(const t of s.sira)t.ayar||t.D.copy(t.e?t.e.D:qx),t.W.copy(t.D).multiply(t.rest),t.b.quaternion.copy(t.e?t.e.W:t.ust).invert().multiply(t.W),t.ayar=!1}const Nn=(s,t,e,n)=>{s.D.setFromUnitVectors(s.yon,Xi.set(t,e,n).normalize()),s.ayar=!0},Ki=(s,t,e)=>{Xu.setFromAxisAngle(Kx,e),s.D.setFromAxisAngle(Yx,t).premultiply(Xu),s.ayar=!0};function ey(s,t){const e=s.k,n=t.egil,i=t.on;Ki(e.Kalca,.06+.05*i,-n*.22),e.Kalca.b.position.copy(e.Kalca.y0),e.Kalca.b.position.y-=.07+.02*i-t.zip,Ki(e.Bel,.14+.1*i,-n*.34),Ki(e.Gogus,.24+.14*i,-n*.42),Ki(e.Boyun,.14+.08*i,-n*.3),Ki(e.Kafa,-.02,-n*.15);for(const[r,a]of[["L",1],["R",-1]]){Nn(e["Uyluk"+r],a*.1+n*.05,-.9,.42),Nn(e["Baldir"+r],a*.02,-.93,-.36),e["Ayak"+r].D.identity(),e["Ayak"+r].ayar=!0;const o=a*n*.5;let c=a*.2,l=-.66-o*.1,u=.72-o*.5,h=-a*.1,d=.06,f=.99-Math.max(0,o)*.3;if(r==="R"&&t.kamci>=0){const m=t.kamci,_=Es(0,.26,m)*(1-Es(.3,.48,m)),g=Es(.3,.48,m)*(1-Es(.55,1,m)),p=1-_-g;c=c*p-.3*_-.28*g,l=l*p+.35*_-.2*g,u=u*p-.35*_+.9*g,h=h*p-.15*_-.12*g,d=d*p+.9*_-.35*g,f=f*p-.3*_+.93*g}Nn(e["UstKol"+r],c,l,u),Nn(e["OnKol"+r],h,d,f),Nn(e["El"+r],h,d-.08,f),Nn(e["Parmak"+r],-a*.3,-.8,-.35)}nd(s)}const Bi=10,id=new Vs(1,1,1);id.setAttribute("aRenk",new ve(new Float32Array(96).map((s,t)=>[.4,.26,.15,1][t%4]),4));class ny{constructor(t,e){const n=t*(Bi+1)*2,i=new Float32Array(n*3),r=new Float32Array(n*3),a=new Float32Array(n*4).fill(1),o=[];for(let u=0;u<n;u++)r[u*3+1]=1;for(let u=0;u<t;u++)for(let h=0;h<Bi;h++){const d=(u*(Bi+1)+h)*2;o.push(d,d+1,d+2,d+1,d+3,d+2)}const c=new Ne,l=new ve(i,3);l.setUsage(xr),c.setAttribute("position",l),c.setAttribute("normal",new ve(r,3)),c.setAttribute("aRenk",new ve(a,4)),c.setAttribute("uv",new ve(new Float32Array(n*2),2)),c.setIndex(o),this.P=i,this.g=c,this.ag=new fe(c,e),this.ag.frustumCulled=!1,this.k=0}koy(t,e,n,i,r){const a=this.P;let o=this.k++*(Bi+1)*6;for(let c=0;c<=Bi;c++){const l=c/Bi,u=t.x+(e.x-t.x)*l,h=t.y+(e.y-t.y)*l-n*4*l*(1-l),d=t.z+(e.z-t.z)*l;rn.set(e.x-t.x,e.y-t.y-n*4*(1-2*l),e.z-t.z),Ic.set(r.x-u,r.y-h,r.z-d),rn.cross(Ic).normalize().multiplyScalar(i/2),a[o++]=u+rn.x,a[o++]=h+rn.y,a[o++]=d+rn.z,a[o++]=u-rn.x,a[o++]=h-rn.y,a[o++]=d-rn.z}}bitir(){this.P.fill(0,this.k*(Bi+1)*6),this.k=0,this.g.attributes.position.needsUpdate=!0}}class iy{constructor(t,e,n,i){const r=jx[e%4],a=e>=4?.8:1,o={...r,at:[r.at[0].map(l=>l*a),r.at[1].map(l=>l*a),r.at[2]]};this.t=o,this.i=e,this.mal=Jx(o),this.kok=new ge,this.atlar=new ge,this.araba=new ge,this.yalpa=new ge,this.ic=new ge,this.kok.add(this.atlar,this.araba),this.araba.add(this.yalpa),this.yalpa.add(this.ic),this.at=Zx.map((l,u)=>{const h=Qx(t,this.mal,n,i);return h.kok.position.set(l,0,-.446+zo[u]),h.h.Dortnala.time=Yu[u]*h.sure,h.h.Yuru.time=Yu[u]*1.2,h.h.Dur.time=u*.8,this.atlar.add(h.kok),h});const c=t.araba.scene.clone(!0);c.traverse(l=>{l.isMesh&&(l.castShadow=!0,l.material=l.name==="KasaTakim"?this.mal.takim:n.kasa)}),this.tekerL=c.getObjectByName("TekerL"),this.tekerR=c.getObjectByName("TekerR"),this.ic.add(c),this.model=c,this.ev={model:[c.position.clone(),c.quaternion.clone()],teker:[this.tekerL,this.tekerR].map(l=>[l.position.clone(),l.quaternion.clone(),l.parent])},this.gG=new ge,this.sG=new ge,this.tG=[new ge,new ge],this.kok.add(this.gG,this.sG,this.tG[0],this.tG[1]),this.tahta=[0,1,2,3,4,5].map(()=>{const l=new fe(id,n.kasa);return l.visible=!1,l.castShadow=!0,this.kok.add(l),l}),this.surucu=ty(t,this.mal,n),this.surucu.kok.position.set(0,.575,.03),this.ic.add(this.surucu.kok),this.kayis=new ny(14,n.kayis),this.kok.add(this.kayis.ag),this.nal=[],this.psi0=0,this.kamciT=-1,this.uc=di(),this.kz=null,this.zip=0,this.egil=0,this.dusW=0,this.dusBas=!1,this.sicW=0}guncelle(t,e,n,i,r){const a=Math.min(1,t.v/dt.VMAX),o=t.durum==="kaza",c=t.at==="dustu";this.atlar.position.set(t.x,0,t.z),this.atlar.rotation.y=t.th;const l=Es(2.2,5.5,t.v),u=Es(.15,1.2,t.v)*(1-l),h=1-l-u,d=1.55+.95*a,f=Ns.clamp(-t.donus*t.v*.012,-.14,.14);if(c&&!this.dusBas&&(this.dusBas=!0,this.at.forEach((p,x)=>{p.h.Dusme.reset().play(),p.h.Dusme.time=0,p.h.Dusme.setEffectiveTimeScale(.75+.6*((x*7+this.i*3)%4)/4),p.kok.rotation.y=((x*5+this.i)%5-2)*.3,p.kok.scale.x=(x+this.i)%2?-1:1,p.dz=((x*3+this.i*2)%4-1.5)*.42})),this.dusW+=((c?1:0)-this.dusW)*(1-Math.exp(-e*(c?14:1.1))),!c&&this.dusBas&&this.dusW<.02){this.dusBas=!1;for(const p of this.at)p.h.Dusme.stop(),p.kok.rotation.y=0,p.kok.scale.x=1,p.dz=0}this.dusBas&&this.at.forEach((p,x)=>{p.kok.position.z=-.446+zo[x]+(p.dz||0)*this.dusW});const m=t.sicra>.02&&!o;if(m&&this.sicW===0)for(const p of this.at)p.h.Sicra.reset().play();this.sicW=m?Math.min(1,this.sicW+e*8):Math.max(0,this.sicW-e*6);const _=(1-this.dusW)*(1-this.sicW*.85);for(const p of this.at)p.h.Dortnala.setEffectiveWeight(l*_),p.h.Yuru.setEffectiveWeight(u*_),p.h.Dur.setEffectiveWeight(h*_),p.h.Dusme.setEffectiveWeight(this.dusW),p.h.Sicra.setEffectiveWeight(this.sicW*.85*(1-this.dusW)),p.h.Dortnala.setEffectiveTimeScale(d*p.sure),p.h.Yuru.setEffectiveTimeScale(.7+t.v*.4),p.mikser.update(e),p.kok.rotation.z=f;if(this.atlar.rotation.x=t.tokez>0?Math.sin(Math.min(1,t.tokez/.75)*Math.PI)*.09:0,t.olay.includes("kamci")&&(this.kamciT=0),this.kamciT>=0&&(this.kamciT+=e/.55,this.kamciT>=1&&(this.kamciT=-1)),o)this.kazaGuncelle(t,e,r,n);else{this.araba.position.set(t.ax,0,t.az),this.araba.rotation.y=t.psi;const p=t.fi>=0?-1:1;this.yalpa.position.set(p*dt.IZ,0,0),this.yalpa.rotation.z=t.fi,this.ic.position.set(-p*dt.IZ,0,0);const x=a*(.017+.035*Math.min(1,Math.abs(t.u)/3)),y=i+this.i*3.7;this.zip=Math.sin(y*23)*x+Math.sin(y*37.1+1.3)*x*.6+Math.sin(y*15.7+.4)*x*.8,this.ic.position.y=Math.abs(this.zip)*1.1+.012*a*(1+Math.sin(y*16.3))+t.hop,this.ic.rotation.x=this.zip*.75-t.hopV*.03,this.ic.rotation.z=Math.sin(y*19.3+2)*x*.5,this.tekerL.rotation.z=t.teker[0]<.55?Math.sin(this.tekerL.rotation.x)*(.55-t.teker[0])*.32:0,this.tekerR.rotation.z=t.teker[1]<.55?Math.sin(this.tekerR.rotation.x)*(.55-t.teker[1])*.32:0;const v=e>0?Wn(t.psi-this.psi0)/e:0,b=t.v*Math.cos(Wn(t.th-t.psi));this.psi0=t.psi,this.tekerL.rotation.x+=(b-v*dt.IZ)*e/.5,this.tekerR.rotation.x+=(b+v*dt.IZ)*e/.5,this.egil+=(Ns.clamp(t.dir*.6+t.yan*.06,-1,1)-this.egil)*(1-Math.exp(-e*6)),ey(this.surucu,{egil:this.egil,on:.3+.7*a,kamci:this.kamciT,zip:this.zip*.5})}if(this.kok.updateMatrixWorld(!0),this.nal.length=0,t.v>1.5)for(const p of this.at)for(let x=0;x<4;x++){const y=p.ayak[x].matrixWorld.elements,v=y[13],b=v>.17;!b&&p.havada[x]&&this.nal.push(y[12],y[14]),p.havada[x]=b}const g=this.kayis;if(o||(g.ag.visible=!0),!o){const p=this.surucu.k,x=p.ElL.b.getWorldPosition(Xi).clone(),y=p.ElR.b.getWorldPosition(Xi).clone();this.at.forEach((w,C)=>{const I=C<2?x:y,E=.1+.1*(1-a);if(g.koy(Xi.copy(w.gemL).applyMatrix4(w.bas.matrixWorld),I,E,.017,n),g.koy(Oi.copy(w.gemR).applyMatrix4(w.bas.matrixWorld),I,E,.017,n),C===0||C===3)for(const[S,R]of[[w.kolanL,C===0?.62:-.4],[w.kolanR,C===0?.4:-.62]])g.koy(Xi.copy(S).applyMatrix4(w.govde.matrixWorld),Oi.set(R,.66,.5).applyMatrix4(this.ic.matrixWorld),.05,.026,n)}),p.ParmakR.b.getWorldPosition(Oi),rn.copy(Oi).sub(y).normalize();const v=Ic.copy(Oi).addScaledVector(rn,.55).clone(),b=Xi.copy(v).addScaledVector(rn,.5);b.y-=.35,rn.set(-Math.sin(t.psi),0,-Math.cos(t.psi)),b.addScaledVector(rn,.5*a),this.uc.lengthSq()===0&&this.uc.copy(b),this.uc.lerp(b,1-Math.exp(-e*14)),g.koy(Oi,v,0,.022,n),g.koy(v,this.uc,.06,.012,n),g.bitir()}}sifirla(){const t=this.surucu;this.kz&&(this.ic.add(this.model),this.model.position.copy(this.ev.model[0]),this.model.quaternion.copy(this.ev.model[1]),this.model.scale.set(1,1,1),[this.tekerL,this.tekerR].forEach((e,n)=>{this.ev.teker[n][2].add(e),e.position.copy(this.ev.teker[n][0]),e.quaternion.copy(this.ev.teker[n][1]),e.scale.set(1,1,1)}),this.ic.add(t.kok),t.kok.position.set(0,.575,.03),t.kok.quaternion.identity(),t.kok.scale.set(1,1,1),this.tahta.forEach(e=>{e.visible=!1}),this.kz=null),this.uc.set(0,0,0),this.kamciT=-1,this.psi0=0,this.egil=0,this.ic.rotation.set(0,0,0),this.dusW=0,this.dusBas=!1,this.atlar.rotation.x=0,this.at.forEach((e,n)=>{e.h.Dusme.stop(),e.h.Dusme.setEffectiveWeight(0),e.kok.rotation.y=0,e.kok.scale.x=1,e.dz=0,e.kok.position.z=-.446+zo[n]})}tekerYer(t,e){const n=Math.cos(t.psi)*dt.IZ,i=Math.sin(t.psi)*dt.IZ;return e[0]=t.ax+n,e[1]=t.az-i,e[2]=t.ax-n,e[3]=t.az+i,e}kazaGuncelle(t,e,n,i){const r=this.surucu,a=n&&n.birim[t.i];if(!a||!a.govde)return;const o=(m,_)=>{const g=_.translation(),p=_.rotation();m.position.set(g.x,g.y,g.z),m.quaternion.set(p.x,p.y,p.z,p.w)};this.kz||(this.kok.updateMatrixWorld(!0),this.kz={t:0},o(this.gG,a.govde.body),this.gG.updateMatrixWorld(!0),this.gG.attach(this.model),[this.tekerL,this.tekerR].forEach((m,_)=>{a.teker[_]&&(o(this.tG[_],a.teker[_].body),this.tG[_].updateMatrixWorld(!0),this.tG[_].attach(m))}),o(this.sG,a.surucu.body),this.sG.updateMatrixWorld(!0),this.sG.attach(r.kok),r.kok.position.set(0,-.92,0),r.kok.quaternion.identity(),a.tahta.forEach((m,_)=>{const g=this.tahta[_];g&&(g.visible=!0,g.scale.set(m.olcu[0]*2,m.olcu[1]*2,m.olcu[2]*2))})),this.kz.t+=e,o(this.gG,a.govde.body);for(let m=0;m<2;m++)a.teker[m]&&o(this.tG[m],a.teker[m].body);a.tahta.forEach((m,_)=>{this.tahta[_]&&o(this.tahta[_],m.body)}),o(this.sG,a.surucu.body);const c=a.surucu.body.linvel(),l=Math.hypot(c.x,c.y,c.z),u=r.k,h=Math.min(1,l/5),d=this.kz.t*9+this.i;Ki(u.Kalca,-.15*h,0),Ki(u.Gogus,-.3*h+.1,.1*Math.sin(d));for(const[m,_]of[["L",1],["R",-1]])Nn(u["UstKol"+m],_*(.9-.3*h),.25+.5*h*Math.sin(d+_),.2*h),Nn(u["OnKol"+m],_*.6,.5+.4*h*Math.sin(d*1.3+_*2),.3),Nn(u["Uyluk"+m],_*.22,-.95,.25*h*Math.sin(d*.8+_)),Nn(u["Baldir"+m],_*.1,-.85,-.45*h-.1);nd(r);const f=this.kayis;if(f.ag.visible=!!a.ip,a.ip){const m=a.surucu.body.translation();f.koy(Xi.set(t.x-Math.sin(t.th)*1.3,1.05,t.z-Math.cos(t.th)*1.3),Oi.set(m.x,m.y+.1,m.z),.05,.035,i),f.bitir()}}}const In=(s,t,e)=>Math.min(Math.max(s,t),e),Ku=(s,t,e)=>s+(t-s)*e,ua=(s,t,e)=>{const n=In((e-s)/(t-s),0,1);return n*n*(3-2*n)},Wa=()=>({x:0,z:0,set(s,t,e){return this.x=s,this.z=e,this}}),sr=Wa(),rr=Wa(),ar=Wa(),or=Wa(),sy={gaz:0,fren:0,don:0,kamci:!1},De=Math.PI*M.RY/2,Fo=M.SN+De,ha=M.SS+De;class ry{constructor(t={},e=1){this.o={duz:10,giris:14,apeks:4.5,cikis:12,cesaret:1,seyir:13.8,hata:.4,tepki:.2,bas:12,sald:.3,...t},this.saldT=0,this.saldKim=-1,this.yanSt=0,this.gx=null,this.saldBekle=6+e*.37%1*10,this.kay=0,this.bas0=0,this.girdi=!1,this.ar=[],this.yon=0,this.kacis=!1,this.vo={...this.o},this.ces=this.o.cesaret,this.virajNo=-1,this.th=e*16807%2147483647,this.faz=e*2.39,this.kamciT=1.5+e*.618%1*2.5,this.g={gaz:0,fren:0,don:0,kamci:!1}}vir(t){const e=this.vo;return t<-(De+85)||t>De+95?0:t<-(De+10)?(e.giris-e.duz)*ua(-(De+85),-(De+10),t):t<0?Ku(e.giris,e.apeks,ua(-(De+10),0,t))-e.duz:t<De+22?Ku(e.apeks,e.cikis,ua(0,De+22,t))-e.duz:(e.cikis-e.duz)*(1-ua(De+22,De+95,t))}serit(t){return this.o.duz+this.vir(yn(t,Fo))+this.vir(yn(t,ha))}u(t){const e=Math.abs(yn(t,ha))<De+6;return In(this.serit(t)+this.kay+this.bas0,2.1,e?30:34)}ileri(t,e){const n=(t%M.TUR+M.TUR)%M.TUR;return n>M.SN&&n<M.SW||n>M.SS&&n<M.SE?t+e*M.RY/(M.SP+this.u(t)):t+e}yol(t,e){return Vh(t,this.u(t),e)}egrilik(t){const e=this.ileri(t,2.5),n=this.ileri(e,2.5);this.yol(t,sr),this.yol(e,rr),this.yol(n,ar);const i=rr.x-sr.x,r=rr.z-sr.z,a=ar.x-rr.x,o=ar.z-rr.z,c=ar.x-sr.x,l=ar.z-sr.z;return 2*Math.abs(i*o-r*a)/Math.max(1e-6,Math.hypot(i,r)*Math.hypot(a,o)*Math.hypot(c,l))}karar(t,e,n,i,r){const a=this.o,o=this.g,c=Math.sin(t.th),l=Math.cos(t.th),u=i.t;if(t.durum==="kaza"||t.durum==="bekle")return sy;const h=!this.girdi,d=Math.floor((t.P+M.TUR-(Fo-De-90))/(M.TUR/2));if(d!==this.virajNo){this.virajNo=d;const J=()=>(this.th=this.th*16807%2147483647,this.th/2147483647),nt=t.tur>=i.turlar-1,ht=J()<a.hata*.11*(1+.3*t.tur)*(nt?1.6:1);this.ces=a.cesaret*(1+(J()-.5)*.1+(ht?.13+.04*t.tur:0)),this.vo.apeks=Math.max(2.3,a.apeks+(J()-.5)*.8-(ht?1:0))}h&&t.z>M.SPK-6&&t.x<0&&(this.girdi=!0,this.kay=0,this.bas0=-t.x-M.SP-this.serit(t.s)),this.bas0-=In(this.bas0,-1.7*r,1.7*r);let f=99;const m=this.ar;m.length=0;const _=h?-t.x-M.SP:bn(t.x,t.z),g=Math.abs(yn(t.s,ha))<De+6?30:34,p=h?a.bas:this.serit(t.s)+this.bas0,x=(t.s%M.TUR+M.TUR)%M.TUR,y=x>M.SN&&x<M.SW||x>M.SS&&x<M.SE?(M.SP+_)/M.RY:1,v=(J,nt,ht,Rt,Mt,Xt)=>{let St,Bt;const U=Mt?0:ht*Math.cos(Rt-t.th);if(h){const Ee=J-t.x,Yt=nt-t.z;St=Ee*c+Yt*l,Bt=Ee*l-Yt*c}else St=yn(Mr(J,nt),t.s)*y,Bt=_-bn(J,nt);St<-7.5||St>(Mt?46:9+Math.max(0,t.v-U)*2)||!Mt&&St>1&&t.v<U-.3||(m.push(Bt-Xt,Bt+Xt,St<11+Math.max(0,t.v-U)*1.2?Bt:1e9),St>0&&St<7+(Mt?t.v*.6:0)&&Math.abs(Bt)<Xt-.9&&(f=Math.min(f,Math.max(Mt?4.5:0,U-.4))))};this.saldBekle-=r;let b=null;if(this.saldT>0){this.saldT-=r;const J=e[this.saldKim],nt=yn(J.s,t.s)*y,ht=_-bn(J.x,J.z);J.durum!=="yaris"||nt<-4||nt>4.5||Math.abs(ht)>7||Math.abs(t.u)>.8||Math.abs(t.fi)>.03?this.saldT=0:b=ht-Math.sign(ht)*2.95,this.saldT<=0&&(this.saldBekle=9+this.faz%7,this.saldKim=-1)}else if(!h&&this.saldBekle<=0&&t.durum==="yaris"&&t.v>9&&Math.abs(yn(t.s,Fo))>De+25&&Math.abs(yn(t.s,ha))>De+25)for(const J of e){if(J===t||J.durum!=="yaris"||J.i%4===t.i%4)continue;const nt=yn(J.s,t.s)*y,ht=_-bn(J.x,J.z);if(nt>-2.5&&nt<3.5&&Math.abs(ht)>3.2&&Math.abs(ht)<6&&Math.sin(u*1.7+this.faz+J.i)<a.sald*2-1){this.saldT=1.4+this.faz%1,this.saldKim=J.i;break}}for(const J of e){if(J===t||J.durum==="bekle"||J.i===this.saldKim&&this.saldT>0)continue;const nt=J.durum==="kaza";v(J.x,J.z,J.v,J.th,nt&&J.v<1.5,3.9)}if(n)for(const J of n)J.tip!=="tahta"&&v(J.x,J.z,0,0,!0,J.buyuk?3.4:2.5);let w=b!==null?_-b-p:Math.sin(u*.6+this.faz)*a.hata;if(m.length){const J=h?0:In(_-(p+w),-6,6),nt=h?-37.5-t.x:_-(g-.3),ht=h?37.5-t.x:_-2.4,Rt=St=>{if(St<nt||St>ht)return!1;for(let Bt=0;Bt<m.length;Bt+=3){if(St>m[Bt]+.01&&St<m[Bt+1]-.01)return!1;const U=m[Bt+2];if(U!==1e9&&(U>0?St>U:St<U))return!1}return!0};let Mt=null,Xt=1e9;if(this.kacis=!Rt(J),!this.kacis)Mt=J;else for(let St=0;St<m.length;St++){if(St%3===2)continue;const Bt=m[St];if(!Rt(Bt))continue;const U=Math.abs(Bt-J)+(this.yon&&Math.sign(Bt)!==this.yon?1.5:0);U<Xt&&(Xt=U,Mt=Bt)}Mt===null&&(Mt=0,f=Math.min(f,3.5)),this.yon=Math.abs(Mt)<.2?0:Math.sign(Mt),h?this.yanSt+=In(Mt-this.yanSt,-6*r,6*r):w=_-Mt-p}else this.yon=0,this.kacis=!1,h&&(this.yanSt-=In(this.yanSt,-3*r,3*r));h&&(w=0);const C=f<90||this.kacis?6:2.4,I=(In(w,-24,24)-this.kay)*(1-Math.exp(-r*2.6));this.kay+=In(I,-C*r,C*r);const E=Math.min(11,4.5+.42*t.v);if(h){const J=-(M.SP+a.bas),nt=M.SPK-24;this.gx===null&&(this.gx=t.x);let ht=J-this.gx,Rt=nt-M.ZK;const Mt=Math.hypot(ht,Rt);ht/=Mt,Rt/=Mt;const Xt=(t.x-this.gx)*ht+(t.z-M.ZK)*Rt+E;Xt<Mt?or.set(this.gx+ht*Xt+Rt*this.yanSt,0,M.ZK+Rt*Xt-ht*this.yanSt):or.set(J+this.yanSt,0,Math.max(nt,t.z)+E)}else this.yol(this.ileri(t.s,E),or);const S=or.x-t.x,R=or.z-t.z,P=S*c+R*l,D=S*l-R*c,G=2*D/Math.max(1,P*P+D*D);if(o.don=In(t.v*G/Math.max(ed(t.v),.05),-1,1),t.durum==="bitti")return o.gaz=t.v<5?.5:0,o.fren=t.v>7?.45:0,o.kamci=!1,o;let V=99;if(!h)for(const J of[2,6,11,17,25,35,47]){const nt=this.egrilik(this.ileri(t.s,J));if(nt>1e-4){const ht=Math.sqrt(this.ces*6.1/nt);V=Math.min(V,Math.sqrt(ht*ht+2*5.2*Math.max(0,J-3)))}}const N=i.turlar-t.tur,Z=(N-1)*M.TUR+(M.TUR-t.s),W=N<=1,it=e[0],ot=t.i===0||it.durum!=="yaris"?0:it.P-t.P,ct=ot<0?Math.max(-1.3,ot*.03):Math.min(.5,ot*.012),Nt=h&&t.z<M.SPK-30||Z<40+t.nefes*640,Qt=W?.04:.22,$=Nt?ot<-10?15:99:(t.nefes>Qt+.3?a.seyir+.8:t.nefes>Qt?a.seyir:12.8)+ct,st=Math.min(V,f,$);return o.gaz=0,o.fren=0,t.v>st+.6?o.fren=In((t.v-st)/2.5,.15,1):t.v<st-.2?o.gaz=1:o.gaz=.35,(Math.abs(t.u)>.9||Math.abs(t.fi)>.04)&&(o.gaz=0,o.fren=Math.max(o.fren,.35),o.don*=.55),this.kamciT-=r,o.kamci=!1,this.kamciT<=0&&Math.abs(o.don)<.3&&o.gaz===1&&t.v>8&&!t.yorgun&&t.nefes>(Nt?.1:.6)&&(o.kamci=!0,this.kamciT=Nt?1.4:4+this.faz%1*4),o}}const Da=[{duz:9,giris:15,apeks:3.8,cikis:11,cesaret:1,seyir:13.9,hata:.2,guc:1},{duz:5.5,giris:9,apeks:3,cikis:7.5,cesaret:.93,seyir:13.6,hata:.5,tepki:.2,guc:1,sald:.7},{duz:14,giris:21,apeks:5.2,cikis:18,cesaret:1,seyir:13.9,hata:.5,tepki:.3,guc:1.02,sald:.45},{duz:20,giris:26,apeks:16,cikis:24,cesaret:.98,seyir:14.1,hata:.6,tepki:.25,guc:1.06},{duz:11.5,giris:17,apeks:4.4,cikis:13,cesaret:.96,seyir:13.7,hata:.45,tepki:.35,guc:1},{duz:8,giris:13,apeks:3.4,cikis:10,cesaret:.97,seyir:13.8,hata:.55,tepki:.28,guc:1.01,sald:.55},{duz:17,giris:23,apeks:8,cikis:20,cesaret:.95,seyir:13.8,hata:.6,tepki:.4,guc:1.03},{duz:24,giris:28,apeks:21,cikis:27,cesaret:.94,seyir:14,hata:.7,tepki:.32,guc:1.05}],ai=Da.length,qu={gaz:0,fren:1,don:0,kamci:!1},ju=[2,3,4,5,6,7,8,9],ay=[33.6,29.4,25.2,21,16.8,12.6,8.4,4.4];class oy{constructor(t={}){this.oto=!!t.oto,this.t=0,this.geri=t.geri??5.6,this.durum="geri",this.t0=0,this.bitis=[],this.sonT=0,this.turlar=t.tur??M.TURLAR,this.E=t.enkaz||null,this.lider=0;let e=(t.tohum??1)*7919+13;const n=()=>(e=(e*1103515245+12345)%2147483648,e/2147483648),i=ju.slice();for(let r=i.length-1;r>0;r--){const a=Math.floor(n()*(r+1));[i[r],i[a]]=[i[a],i[r]]}this.kapi=i,this.B=Da.map((r,a)=>Nx(a,M.KAPI[i[a]],M.ZK-2.2,{guc:r.guc})),this.S=this.B.map((r,a)=>new ry({...Da[a],bas:ay[ju.indexOf(i[a])]},(t.tohum??1)*7+a*3+1)),this.E&&this.E.temizle()}get sure(){return this.durum==="geri"?0:this.t-this.t0}adim(t,e){this.t+=t,this.durum==="geri"&&(this.geri-=t,this.geri<=0&&(this.durum="kos",this.t0=this.t,this.B.forEach(o=>{o.durum="yaris",o.olay.push("basla")})));const n=this.durum!=="geri",i=this.E,r=i?i.engel:null;for(const o of this.B){let c=qu;n&&(c=o.i===0&&!this.oto&&o.durum==="yaris"?e:o.i!==0&&this.sure<this.S[o.i].o.tepki?qu:this.S[o.i].karar(o,this.B,r,this,t));const l=o.s;zx(o,c,t),n&&o.durum!=="kaza"&&(o.x>0&&l>M.TUR-30&&o.s<30?(o.tur++,o.olay.push("tur"),o.durum==="yaris"&&o.tur>=this.turlar&&(o.durum="bitti",o.yer=this.bitis.push(o.i),o.sure=this.sure,o.olay.push("bitis"))):o.x>0&&l<30&&o.s>M.TUR-30&&o.tur--,o.durum==="yaris"&&(o.sure=this.sure),o.P=o.tur*M.TUR+o.s)}if(Vx(this.B,r,t),i){for(const o of this.B)o.kaza&&o.kaza.yeni&&i.kaza(o);i.adim(this.B,t)}let a=0;for(const o of this.B)o.tur>a&&(a=o.tur);this.lider=a,n&&this.B[0].durum!=="yaris"&&(this.sonT+=t,this.durum="son")}sira(){const t=e=>e.yer?1e7-e.yer:e.durum==="kaza"?-1e7+e.P:e.P;return this.B.slice().sort((e,n)=>t(n)-t(e)).map(e=>e.i)}}const Oo=[{geri:5,yan:1.05,yuk:2.55,ileri:7.5,bakYan:-.7,bakYuk:1.25,fov:52,sars:1,sert:7.5},{geri:1.15,yan:.75,yuk:2.35,ileri:9,bakYan:-.2,bakYuk:1.5,fov:58,sars:1.2,sert:26},{geri:13,yan:.5,yuk:8.5,ileri:13,bakYan:0,bakYuk:.4,fov:54,sars:.45,sert:6}],Si={x:0,z:0,set(s,t,e){this.x=s,this.z=e}},Ce=new L,Gi=new L,Ts=Math.PI*M.RY/2,cy=M.SN+Ts,ly=M.SS+Ts,uy=Math.PI*2,Zu=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)},Bo=(s,t,e)=>Math.min(e,Math.max(t,s)),mr=s=>{const t=Math.sin(s*127.1)*43758.5453;return(t-Math.floor(t))*2-1},Ei=(s,t)=>{const e=Math.floor(s),n=s-e,i=n*n*(3-2*n);return mr(e+t*57)*(1-i)+mr(e+1+t*57)*i};class hy{constructor(t){this.kam=t,this.mod=0,this.p=new L,this.b=new L,this.kp=new L,this.t=0,this.sars=0,this.fov=54,this.M=Oo,this.bulanik=0,this.sifirla()}sifirla(){this.th=null,this.p.set(0,0,0),this.viraj=0,this.kalk=0,this.cekim="",this.cekT=0,this.kazaA=0,this.bitT=0,this.faz=0,this.yay=0,this.yayV=0,this.tumT=.5,this.yat=0,this.gerU=0,this.v0=0,this.ivme=0,this.rs=1}degis(){this.mod=(this.mod+1)%Oo.length,this.cekim=""}kes(t){return this.cekim===t?!1:(this.cekim=t,this.cekT=0,!0)}guncelle(t,e,n,i=null){this.t+=e,this.cekT+=e;const r=Oo[this.mod],a=Math.min(1,t.v/dt.VMAX),o=this.kam,c=n.durum==="geri"?n.geri:0,l=this.t;let u=r.fov+7*a*a+(t.kamci>0?3:0),h=r.sars,d=!1,f=0;if(this.ivme+=((e>0?(t.v-this.v0)/e:0)-this.ivme)*(1-Math.exp(-e*5)),this.v0=t.v,this.bitT=t.durum==="bitti"?this.bitT+e:0,c>3.55){d=this.kes("kapi");const w=Bo((5.6-c)/2.05,0,1),C=t.x<0?1:-1;this.p.set(t.x+C*(11-3*w),1.9+.4*w,M.ZK+27-6*w),this.b.set(t.x,2.3,M.ZK-1),this.th=null,u=52,h=.12}else if(c>2.1){d=this.kes("parmak");const w=(3.55-c)/1.45;this.p.set(t.x+1.7-.5*w,1.2,M.ZK+5.4-.8*w),this.b.set(t.x-.15,1.6,M.ZK-2.6),this.th=null,u=34,h=.1}else if(t.durum==="kaza"){if(this.kes("kaza")){d=!0;const w=t.kaza,C=Math.sin(w.psi),I=Math.cos(w.psi),E=bn(t.ax,t.az,Si),S=Ca(t.ax,t.az,Si),R=E>7.5?1:-1,P=Math.min(10,(R>0?E:S)-1.7),D=2.5+w.hiz0*.5;this.kp.set(t.ax+C*D+I*R*P,1.15,t.az+I*D-C*R*P),this.p.copy(this.kp),this.b.set(t.ax,.9,t.az)}if(this.cekT<2.6)this.b.lerp(Gi.set(t.ax,.85,t.az),1-Math.exp(-e*9)),u=40-5*this.cekT/2.6,h=.18;else{this.kazaA===0&&(this.kazaA=Math.atan2(this.p.x-t.ax,this.p.z-t.az)+.9,d=!0),this.kazaA+=e*.2;const w=8.2;Ce.set(t.ax+Math.sin(this.kazaA)*w,2.9,t.az+Math.cos(this.kazaA)*w),Gi.set(t.ax,.8,t.az),d?(this.p.copy(Ce),this.b.copy(Gi)):(this.p.lerp(Ce,1-Math.exp(-e*1.6)),this.b.lerp(Gi,1-Math.exp(-e*4))),u=50,h=.1}}else if(t.durum==="bitti"&&this.bitT<4.6){d=this.kes("bitis");const w=Math.sin(t.th),C=Math.cos(t.th),I=this.bitT/4.6,E=12.5-3.5*I,S=2.6;Ce.set(t.x+w*E+C*S,1.25+.3*I,t.z+C*E-w*S);let R=0;if(i)for(const P of i)P!==t&&(R=Math.max(R,4.6-Math.hypot(P.x-Ce.x,P.z-Ce.z),P.durum==="kaza"?0:3.6-Math.hypot(P.ax-Ce.x,P.az-Ce.z)));this.kalk+=(Math.max(0,R)*.8-this.kalk)*(1-Math.exp(-e*5)),Ce.y+=this.kalk,this.p.copy(Ce),this.b.set(t.x+w*1.2,1.55,t.z+C*1.2),u=38,h=.55,f=.5*a*a,this.th=null}else{d=this.kes("surus");const w=t.th+Wn(t.psi-t.th)*.5,C=this.th===null;C&&(this.th=w,this.gerU=0),this.th+=Wn(w-this.th)*(1-Math.exp(-e*2.7));const I=t.tur===0&&t.z<M.SPK&&t.P<M.SW,E=yn(t.s,cy),S=yn(t.s,ly),R=!I&&(E>-(Ts+34)&&E<Ts+8||S>-(Ts+34)&&S<Ts+8)?1:0;this.viraj+=(R-this.viraj)*(1-Math.exp(-e*1.5)),this.gerU+=(Bo(this.ivme*.11,-.7,1.1)-this.gerU)*(1-Math.exp(-e*2.2));const P=t.z<M.ZK+1.5,D=Math.sin(this.th),G=Math.cos(this.th),V=Zu(M.ZK+1.5,M.ZK+14,t.z),N=Math.min(r.geri,3.9)+(r.geri-Math.min(r.geri,3.9))*V+this.gerU*(.4+.6*V),Z=Math.min(r.yuk,2.5)+(r.yuk-Math.min(r.yuk,2.5))*V+this.viraj*.35+Ei(l*.17,8)*.07,W=r.yan*(1-2.1*this.viraj)+Ei(l*.21,7)*.16*V,it=r.bakYan*(1-2.4*this.viraj);Ce.set(t.ax-D*N+G*W,Z+t.hop*.5,t.az-G*N-D*W),Gi.set(t.ax+D*r.ileri+G*it,r.bakYuk,t.az+G*r.ileri-D*it);let ot=0;if(i&&!P)for(const ct of i)ct!==t&&(ot=Math.max(ot,4.2-Math.hypot(ct.x-Ce.x,ct.z-Ce.z),ct.durum==="kaza"?0:3.4-Math.hypot(ct.ax-Ce.x,ct.az-Ce.z)));this.kalk+=(Math.max(0,ot)*.75-this.kalk)*(1-Math.exp(-e*5)),Ce.y+=this.kalk,C||d?(this.p.copy(Ce),this.b.copy(Gi)):(this.p.lerp(Ce,1-Math.exp(-e*r.sert)),this.b.lerp(Gi,1-Math.exp(-e*(r.sert+1.5)))),f=a*a*(this.mod===2?.5:1)}let m=bn(this.p.x,this.p.z,Si)-1.4;m<0&&(this.p.x-=Si.x*m,this.p.z-=Si.z*m),m=Ca(this.p.x,this.p.z,Si)-1,m<0&&(this.p.x-=Si.x*m,this.p.z-=Si.z*m),this.sars=Math.max(0,this.sars-e*2.2);const _=Zu(1.5,9,t.v)*(t.durum==="kaza"?0:1),g=this.sars;this.faz+=e*(1.55+.95*a)*(t.v>1?1:0);const p=this.faz*uy;this.tumT-=e*(.4+1.6*a),this.tumT<=0&&(this.tumT=.3+(mr(l*3.1)*.5+.5)*1.2,this.yayV+=(.13+.26*Math.abs(mr(l*7.7)))*_*(mr(l*5.3)>-.3?-1:1)),this.yayV+=(-this.yay*900-this.yayV*22)*Math.min(e,.03),this.yay+=this.yayV*Math.min(e,.03),this.rs+=((d?0:1)-this.rs)*(d?1:1-Math.exp(-e*6));const x=h*this.rs;let y=((.008*Math.sin(p)+.0045*Math.sin(2*p+.9))*_+Ei(l*9.3,1)*.0045*a+this.yay)*x+Ei(l*23,4)*.03*g,v=(.003*Math.sin(p*.5+.6)*_+Ei(l*7.1,2)*.003*a)*x+Ei(l*19,5)*.022*g,b=(.004*Math.sin(p*.5+2.1)*_+Ei(l*8.2,3)*.004*a)*x+Ei(l*17,6)*.03*g;this.yat+=(Bo(t.donus*.06*a,-.055,.055)*(this.cekim==="surus"?1:0)-this.yat)*(1-Math.exp(-e*3)),o.position.set(this.p.x,this.p.y+.03*Math.sin(p)*_*x,this.p.z),o.lookAt(this.b),o.rotateX(y),o.rotateY(v),o.rotateZ(b+this.yat),this.son=y,d?this.fov=u:this.fov+=(u-this.fov)*(1-Math.exp(-e*3)),o.fov=this.fov,o.updateProjectionMatrix(),this.bulanik+=(f-this.bulanik)*(d?1:1-Math.exp(-e*4))}}const da=1e3,dy=`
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
}`,fy=`
uniform sampler2D tToz; uniform sampler2D tDerin; uniform vec2 uCoz; uniform vec2 uNF; uniform vec3 uRenk; uniform vec3 uGolge;
varying vec2 vUv; varying float vA; varying float vDerin; varying float vIsik; varying float vTon;
void main() {
  vec4 t = texture2D(tToz, vUv);
  float d = texture2D(tDerin, gl_FragCoord.xy / uCoz).r, zs = uNF.x * uNF.y / (uNF.y - d * (uNF.y - uNF.x));
  float a = t.a * min(vA, 1.0) * clamp((zs - vDerin) / 0.9, 0.0, 1.0) * clamp((vDerin - 2.2) / 5.5, 0.0, 1.0);
  gl_FragColor = vec4(mix(uGolge, uRenk, vIsik * 0.85 + 0.15) * (0.80 + 0.40 * t.r) * vTon * a, a);
}`;class py{constructor(t,e){this.sahne=new Va,this.n=0,this.p=[];for(let r=0;r<da;r++)this.p.push({});const n=new Gh;n.setAttribute("position",new Ae([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),n.setIndex([0,1,2,0,2,3]),this.aYer=new Fs(new Float32Array(da*4),4),this.aEk=new Fs(new Float32Array(da*4),4),this.aYer.setUsage(xr),this.aEk.setUsage(xr),n.setAttribute("iYer",this.aYer),n.setAttribute("iEk",this.aEk),n.instanceCount=0,this.g=n,this.mal=new $e({vertexShader:dy,fragmentShader:fy,transparent:!0,depthTest:!1,depthWrite:!1,blending:Na,blendSrc:bi,blendDst:Cs,uniforms:{tToz:{value:t},tDerin:{value:e.rtA.depthTexture},uCoz:e.boyaM.uniforms.uCoz,uNF:e.boyaM.uniforms.uNF,uGU:Me.uGU,uGUM:Me.uGUM,uRenk:{value:new L(1.14,.84,.52)},uGolge:{value:new L(.4,.29,.19)}}});const i=new fe(n,this.mal);i.frustumCulled=!1,this.sahne.add(i)}ekle(t,e,n,i,r,a,o,c,l,u){if(this.n>=da)return;const h=this.p[this.n++];h.x=t,h.y=e,h.z=n,h.vx=i,h.vy=r,h.vz=a,h.b0=o,h.b1=c,h.omur=l,h.alfa=u,h.t=0,h.rot=Math.random()*6.28,h.rv=(Math.random()-.5)*1.2,h.kare=Math.floor(Math.random()*4),h.ton=.85+Math.random()*.3}nal(t,e,n,i){const r=Math.random;this.ekle(t,.12,e,n*.18+(r()-.5)*.8,.5+r()*.7,i*.18+(r()-.5)*.8,.25,.9+r()*.6,.6+r()*.5,.8)}teker(t,e,n,i,r){const a=Math.random;this.ekle(t+(a()-.5)*.3,.18,e+(a()-.5)*.3,n*.22+(a()-.5),.5+a()*.8+r*.5,i*.22+(a()-.5),.4,1.6+r*1.5+a()*.8,1+a()*.7+r*.4,.85+r*.2)}bulut(t,e,n,i,r){const a=Math.random;this.ekle(t+(a()-.5)*1.6,.5+a()*.5,e+(a()-.5)*1.6,n*.12+(a()-.5)*.6,.35+a()*.5,i*.12+(a()-.5)*.6,1,3+a()*1.9,2.2+a()*1.4,.66*r)}patla(t,e,n,i,r=1){const a=Math.random;for(let o=0;o<34*r;o++)this.ekle(t+(a()-.5)*2.5,.3+a()*1.2,e+(a()-.5)*2.5,n*.5*a()+(a()-.5)*5,1+a()*3,i*.5*a()+(a()-.5)*5,.7,2.5+a()*2.5,1.4+a()*1.6,.9)}guncelle(t){const e=this.aYer.array,n=this.aEk.array,i=Math.exp(-t*1.6);let r=0;for(let a=0;a<this.n;a++){const o=this.p[a];if(o.t+=t,o.t>=o.omur)continue;o.vx*=i,o.vz*=i,o.vy=o.vy*i+.1*t,o.x+=o.vx*t,o.y+=o.vy*t,o.z+=o.vz*t,o.rot+=o.rv*t;const c=o.t/o.omur,l=1-(1-c)*(1-c),u=r*4;e[u]=o.x,e[u+1]=o.y+(o.b0+(o.b1-o.b0)*l)*.35,e[u+2]=o.z,e[u+3]=o.b0+(o.b1-o.b0)*l,n[u]=o.rot,n[u+1]=o.alfa*Math.min(1,c*9)*(1-c)*(1-c*.4),n[u+2]=o.kare,n[u+3]=o.ton,a!==r&&(this.p[a]=this.p[r],this.p[r]=o),r++}this.n=r,this.g.instanceCount=r,this.aYer.needsUpdate=!0,this.aEk.needsUpdate=!0}}const $u={tr:{baslik:"HİPODROM",yuk:"hazırlanıyor…",kos:"KOŞ!",nefes:"NEFES",yorgun:"Atlar yoruldu",tus:[["W","hızlan"],["S","dizginle"],["A D","yön"],["Boşluk","kamçı"],["C","kamera"]],sira:["BİRİNCİ","İKİNCİ","ÜÇÜNCÜ","DÖRDÜNCÜ","BEŞİNCİ","ALTINCI","YEDİNCİ","SEKİZİNCİ"],tur:"TUR",sonTur:"SON TUR",teker:"TEKERİN KIRILDI",ipucu2:"Tekerini duvara, metaya ve rakiplere sürtme.",devrildi:"DEVRİLDİN",carpti:"ÇARPTIN",yeniden:"yeniden",durdu:"DURAKLADI",sessiz:"ses kapalı",hizlan:"HIZLAN",dizgin:"DİZGİN",kamci:"KAMÇI",cevir:"Telefonu yan çevir",ipucu:"Viraja girmeden yavaşla, içeriden dön.",ipucu3:"Duvara, enkaza ve rakiplerin atlarına hızla çarpma."},en:{baslik:"HIPPODROME",yuk:"getting ready…",kos:"GO!",nefes:"STAMINA",yorgun:"The horses are spent",tus:[["W","speed up"],["S","rein in"],["A D","steer"],["Space","whip"],["C","camera"]],sira:["FIRST","SECOND","THIRD","FOURTH","FIFTH","SIXTH","SEVENTH","EIGHTH"],tur:"LAP",sonTur:"FINAL LAP",teker:"WHEEL BROKEN",ipucu2:"Keep your wheels off the wall, the turning posts and your rivals.",devrildi:"OVERTURNED",carpti:"CRASHED",yeniden:"again",durdu:"PAUSED",sessiz:"sound off",hizlan:"GO",dizgin:"REIN",kamci:"WHIP",cevir:"Rotate your phone",ipucu:"Slow down before the turn, take it on the inside.",ipucu3:"Do not run hard into the wall, a wreck or a rival team."}},Vi=["I","II","III","IV","V","VI","VII","VIII","IX","X"],my=["#b3271d","#2c5cae","#2f8040","#f1ead8"],gy=`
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
#ar .son .dkr{font-size:3.6vh;font-weight:700;letter-spacing:.16em;text-transform:uppercase;margin-top:3vh;padding:1.8vh 7vh;border:.5vh solid rgba(240,207,121,.8);border-radius:6vh;background:rgba(40,26,12,.5)}
#ar .son.gor .dkr{pointer-events:auto;touch-action:none}
#ar .kose{position:absolute;right:3.6vh;bottom:3.4vh;font-size:1.7vh;opacity:0;transition:opacity .4s}
#ar .yuk{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#231810;transition:opacity 1.1s;gap:1.4vh}
#ar .yuk .c{font-size:9vh;color:#f0cf79;font-weight:700;letter-spacing:.16em}
#ar .yuk span{font-size:2.2vh;font-style:italic;opacity:.8}
#ar .gor{opacity:1!important}`;class Ua{constructor(t,e=!1){this.dk=e,this.d=$u[t]||$u[(navigator.language||"tr").toLowerCase().startsWith("tr")?"tr":"en"];const n=this.d,i=document.createElement("style");i.textContent=gy,document.head.appendChild(i);const r=document.createElement("div");r.id="ar",document.body.appendChild(r),r.innerHTML=`<div class="ust"><div class="yer c">I</div><div class="dort c">/ VIII</div><div class="dizi"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div></div>
<div class="sure c"><span>0:00.0</span><small></small></div><div class="not"></div>
<div class="alt"><div class="ad c">${n.nefes}</div><div class="cubuk"><div class="dolu"></div><div class="esik" style="left:22%"></div></div></div>
<div class="sayi c"></div><div class="tus">${e?"":n.tus.map(o=>`<span><b>${o[0]}</b>${o[1]}</span>`).join("")}</div>
<div class="son"><div class="b c"></div><div class="a c"></div><div class="s c"></div><div class="i"></div>${e?`<div class="r dkr c">${n.yeniden}</div>`:`<div class="r"><b class="c" style="border:.2vh solid;border-radius:.6vh;padding:.1vh .9vh;margin-right:.8vh">R</b>${n.yeniden}</div>`}</div>
<div class="kose"></div><div class="yuk"><div class="c">${n.baslik}</div><span>${n.yuk}</span></div>`;const a=o=>r.querySelector(o);this.e={ust:a(".ust"),yer:a(".yer"),dizi:[...r.querySelectorAll(".dizi i")],sure:a(".sure"),sureY:a(".sure span"),turY:a(".sure small"),alt:a(".alt"),cubuk:a(".cubuk"),dolu:a(".dolu"),not:a(".not"),sayi:a(".sayi"),tus:a(".tus"),son:a(".son"),sb:a(".son .b"),sa:a(".son .a"),ss:a(".son .s"),si:a(".son .i"),kose:a(".kose"),yuk:a(".yuk")},this.sifirla(),this.sus=!1,this.dur=!1}yenidenBagla(t){const e=this.e.son.querySelector(".dkr");e&&e.addEventListener("pointerdown",n=>{n.preventDefault(),this.sonGor&&t()})}hazir(){this.e.yuk.style.opacity=0,setTimeout(()=>{this.e.yuk.style.display="none"},1200)}sifirla(){this.sn=9,this.notT=0,this.sonGor=!1,this.yer=-1,this.tur=-1,this.e.son.classList.remove("gor"),this.e.sayi.classList.remove("v"),this.dizi=""}koseYaz(){const t=[this.dur?this.d.durdu:"",this.sus?this.d.sessiz:""].filter(Boolean).join(" · ");this.e.kose.textContent=t,this.e.kose.classList.toggle("gor",!!t)}sessiz(t){this.sus=t,this.koseYaz()}durdu(t){this.dur=t,this.koseYaz()}static sureYaz(t){const e=Math.floor(t/60),n=t-e*60;return e+":"+(n<10?"0":"")+n.toFixed(1)}guncelle(t,e){const n=this.e,i=this.d,r=t.B[0],a=t.durum!=="geri",o=a?0:Math.ceil(t.geri);o!==this.sn&&o<=3&&(this.sn=o,n.sayi.textContent=o>0?Vi[o-1]:i.kos,n.sayi.classList.remove("v"),n.sayi.offsetWidth,n.sayi.classList.add("v"));const c=a&&r.durum==="yaris";if(n.ust.classList.toggle("gor",a&&!this.sonGor),n.sure.classList.toggle("gor",a&&!this.sonGor),n.alt.classList.toggle("gor",c),n.tus.classList.toggle("gor",!this.dk&&(!a||c&&t.sure<5)),a){const l=t.sira(),u=l.indexOf(0),h=l.join("");u!==this.yer&&(this.yer=u,n.yer.textContent=Vi[u]),h!==this.dizi&&(this.dizi=h,l.forEach((f,m)=>{n.dizi[m].style.background=my[f%4],n.dizi[m].style.opacity=t.B[f].durum==="kaza"?.3:1,n.dizi[m].classList.toggle("ben",f===0)})),r.durum==="yaris"&&(n.sureY.textContent=Ua.sureYaz(t.sure));const d=Math.min(t.turlar,r.tur+1);d!==this.tur&&(this.tur=d,n.turY.textContent=i.tur+" "+Vi[d-1]+" / "+Vi[t.turlar-1]),r.olay.includes("tur")&&r.tur===t.turlar-1&&r.durum==="yaris"&&(n.not.textContent=i.sonTur,this.notT=3),n.dolu.style.transform=`scaleX(${Math.max(.004,r.nefes).toFixed(3)})`,n.cubuk.classList.toggle("y",r.yorgun),r.olay.includes("yorgun")&&(n.not.textContent=i.yorgun,this.notT=2.6)}if(this.notT-=e,n.not.classList.toggle("gor",this.notT>0&&c),!this.sonGor&&a&&r.durum!=="yaris"&&t.sonT>(r.durum==="kaza"?2.6:.9)){if(this.sonGor=!0,r.yer)n.sb.textContent=Vi[r.yer-1],n.sa.textContent=i.sira[r.yer-1],n.ss.textContent=Ua.sureYaz(r.sure),n.si.textContent=r.yer>1?i.ipucu:"";else{const l=r.kaza.tur;n.sb.textContent="",n.sa.textContent=l==="devrildi"?i.devrildi:l==="teker"?i.teker:i.carpti,n.ss.textContent=i.tur+" "+Vi[Math.min(t.turlar,r.tur+1)-1]+" / "+Vi[t.turlar-1],n.si.textContent=l==="teker"?i.ipucu2:l==="devrildi"?i.ipucu:i.ipucu3}n.son.classList.add("gor")}}}const Ai=(s,t,e)=>Math.min(Math.max(s,t),e),Go=(s,t,e)=>{const n=Ai((e-s)/(t-s),0,1);return n*n*(3-2*n)},Pn=Math.random,le=s=>s[Math.floor(Pn()*s.length)],Ju=.85,de={kamci:["kamci1","kamci2","kamci3"],kir:["kir1","kir2","kir3","kir4","kir5"],vur:["vur1","vur3","vur4"],tahta:["tahta1","tahta2","tahta3","tahta4","catir1","catir2"],kisne:["kisne1","kisne3","kisne4"],pufla:["pufla1","pufla2","pufla3"],dusme:["dusme1","dusme2","dusme3"],gicirti:["gicirti1","gicirti2","gicirti3","gicirti4"],ooo:["ooo1","ooo2"]};class _y{constructor(t){this.acik=!t,this.ctx=null,this.dur=!1,this.T={},this.L=null,this.hazir=!1,this.d=null,this.bekle=new Float32Array(ai),this.sn=9,this.atT=1,this.cosT=0,this.kayit=null}async yukle(){const t=window.AudioContext||window.webkitAudioContext;if(!t)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}const e=this.ctx=new t({latencyHint:"interactive"});this.L=await(await fetch("ses/liste.json"+La)).json(),await Promise.all(Object.keys(this.L).map(async o=>{const c=await(await fetch("ses/"+o+".mp3"+La)).arrayBuffer();this.T[o]=await new Promise((l,u)=>e.decodeAudioData(c,l,u))})),this.ana=e.createGain(),this.ana.gain.value=this.acik?Ju:0;const n=e.createDynamicsCompressor();n.threshold.value=-9,n.knee.value=6,n.ratio.value=8,n.attack.value=.003,n.release.value=.22,this.olcer=e.createAnalyser(),this.olcer.fftSize=8192,this.ana.connect(n),n.connect(e.destination),n.connect(this.olcer),this.cikis=n;const i=o=>{const c=e.createGain();return c.gain.value=o,c.connect(this.ana),c};this.g={kal:i(1),at:i(1),arb:i(1),vur:i(1.25),isr:i(1)};const r=(o,c,l={})=>{const u=e.createBufferSource(),h=e.createGain(),d=this.L[o];u.buffer=this.T[o],u.loop=!0,u.loopStart=d.bas,u.loopEnd=d.son,h.gain.value=0;let f=h;const m={k:u,g:h,p:null,f:null,kz:Math.pow(10,(-22-d.rms)/20)};return l.suz&&(m.f=e.createBiquadFilter(),m.f.type="lowpass",m.f.frequency.value=18e3,f.connect(m.f),f=m.f),l.pan!==void 0&&(m.p=e.createStereoPanner(),m.p.pan.value=l.pan,f.connect(m.p),f=m.p),u.connect(h),f.connect(c),u.start(0,d.bas+Pn()*(d.son-d.bas)),m},a=this.d={ugultu:r("ugultu",this.g.kal),cosku:r("cosku",this.g.kal),nalL:r("nal",this.g.at,{pan:-.25}),nalR:r("nal3",this.g.at,{pan:.3}),suru:r("suru",this.g.at),teker:r("teker",this.g.arb,{suz:!0}),kayma:r("kayma",this.g.arb),surukle:r("surukle",this.g.arb),rakip:[]};for(let o=1;o<ai;o++)a.rakip.push(r(o%2?"nal2":"nal3",this.g.at,{pan:0,suz:!0}));this.hazir=!0,e.state==="suspended"&&!this.dur&&e.resume().catch(()=>{})}uyan(){this.ctx&&this.ctx.state==="suspended"&&!this.dur&&this.ctx.resume().catch(()=>{})}sifirla(){this.sn=9,this.bekle.fill(0)}seviye(){if(!this.hazir)return null;const t=new Float32Array(8192);this.olcer.getFloatTimeDomainData(t);let e=0,n=0;for(const i of t)e+=i*i,n=Math.max(n,Math.abs(i));return{rms:+(10*Math.log10(e/t.length+1e-12)).toFixed(1),tepe:+(20*Math.log10(n+1e-9)).toFixed(1),durum:this.ctx.state}}sessizDegis(){return this.acik=!this.acik,this.ana&&this.ana.gain.setTargetAtTime(this.acik?Ju:0,this.ctx.currentTime,.05),!this.acik}durdur(t){this.dur=t,this.ctx&&(t?this.ctx.suspend():this.ctx.resume())}kaydet(t){const e=this.ctx,n=e.createScriptProcessor(4096,2,1),i=[],r=e.createGain();r.gain.value=0;let a=0;return this.cikis.connect(n),n.connect(r),r.connect(e.destination),new Promise(o=>{n.onaudioprocess=c=>{const l=c.inputBuffer.getChannelData(0),u=c.inputBuffer.getChannelData(1),h=new Float32Array(l.length);for(let d=0;d<l.length;d++)h[d]=(l[d]+u[d])/2;if(i.push(h),a+=h.length,a>=t*e.sampleRate){n.onaudioprocess=null,this.cikis.disconnect(n),n.disconnect();const d=new Float32Array(a);let f=0;for(const m of i)d.set(m,f),f+=m.length;o({hiz:e.sampleRate,veri:Array.from(d.subarray(0,Math.floor(t*e.sampleRate)),m=>Math.round(m*32767))})}}})}cal(t,e={}){if(!this.hazir||!this.T[t])return;const n=this.ctx,i=n.createBufferSource(),r=n.createGain(),a=this.L[t];let o=(e.g??1)*Ai(Math.pow(10,(-21-a.rms)/20),.2,1.5),c=0;if(e.x!==void 0&&this.kam){const l=e.x-this.kam.x,u=e.z-this.kam.z,h=Math.hypot(l,u);o*=9/(9+h),c=Ai((l*this.sag.x+u*this.sag.z)/Math.max(h,4)*.8,-.8,.8)}if(!(o<.012)){if(i.buffer=this.T[t],i.playbackRate.value=e.hiz??.94+Pn()*.12,r.gain.value=o,i.connect(r),c!==0){const l=n.createStereoPanner();l.pan.value=c,r.connect(l),l.connect(this.g[e.grup||"vur"])}else r.connect(this.g[e.grup||"vur"]);i.start(n.currentTime+(e.sonra||0))}}guncelle(t,e,n,i,r){if(!this.hazir||this.dur)return;const a=this.ctx,o=a.currentTime,c=this.d,l=t.B,u=l[0],h=r.position,d=(R,P,D=.08)=>R.setTargetAtTime(P,o,D),f=r.matrixWorld.elements;this.kam=h,this.sag={x:f[0],z:f[2]};const m=t.durum!=="geri",_=u.durum!=="kaza";this.cosT=Math.max(0,this.cosT-i*.25);const g=Ai(n+this.cosT,0,1);d(c.ugultu.g.gain,.44-.12*g,.4),d(c.cosku.g.gain,.13+.87*Math.pow(g,1.3),.5);const p=Math.min(1,u.v/dt.VMAX),x=_?Go(1,7.5,u.v):0,y=(1.55+.95*p)/2.13;d(c.nalL.g.gain,.85*x*c.nalL.kz),d(c.nalR.g.gain,.5*x*c.nalR.kz),d(c.nalL.k.playbackRate,y),d(c.nalR.k.playbackRate,y*1.07),d(c.suru.k.playbackRate,.97+.05*p);const v=_?Math.min(1,Math.abs(u.u)/3.2):0;d(c.teker.g.gain,_?.1*Go(.5,11,u.v):0),d(c.teker.k.playbackRate,.72+.4*p),d(c.teker.f.frequency,1500+2500*p),d(c.kayma.g.gain,_?.07*p+.55*v:0,.05);let b=0;const w=e&&e.birim[0];if(w&&w.govde){const R=w.govde.body.linvel();w.govde.body.translation().y<1.3&&(b=Math.min(1,Math.hypot(R.x,R.z)/8))}const C=_?u.kay:0;d(c.surukle.g.gain,Math.max(.7*b,.65*C),.04),d(c.surukle.k.playbackRate,C>.05?1.2+.25*p:1,.05),C>.3&&Pn()<i*5&&this.cal(le(de.gicirti),{g:.3+.3*C});let I=0;for(let R=1;R<ai;R++){const P=l[R],D=c.rakip[R-1],G=P.x-h.x,V=P.z-h.z,N=Math.hypot(G,V),Z=P.durum!=="bekle"&&(P.durum!=="kaza"||P.at==="bosta")?Go(1,7.5,P.v):0,W=7/(7+N),it=Z*W,ot=Ai((G*this.sag.x+V*this.sag.z)/Math.max(N,4)*.85,-.85,.85);D.hedef=it,d(D.k.playbackRate,(1.55+.95*Math.min(1,P.v/dt.VMAX))/2.13*(.9+.035*R)),d(D.p.pan,ot,.1),d(D.f.frequency,Ai(14e3*W*2.2,900,16e3),.1),I+=it}const E=c.rakip.map(R=>R.hedef).sort((R,P)=>P-R),S=E[2]??0;for(const R of c.rakip)d(R.g.gain,R.hedef>=S?.85*R.hedef*R.kz:0,.15);if(d(c.suru.g.gain,Math.min(.6,.38*x*(.6+.4*p)+.2*I),.15),!m){const R=Math.ceil(t.geri);if(R!==this.sn&&(this.sn=R,R===3&&this.cal("boru2",{g:.55,grup:"isr",hiz:1})),this.atT-=i,this.atT<=0){this.atT=.7+Pn()*1.6;const P=l[Math.floor(Pn()*ai)];this.cal(Pn()<.3?le(de.kisne):Pn()<.6?"soluk":le(de.pufla),{g:.5,x:P.x,z:P.z})}}for(let R=0;R<ai;R++){const P=l[R],D=R===0,G={x:P.x,z:P.z};this.bekle[R]-=i;for(const V of P.olay)if(V==="kamci")this.cal(le(de.kamci),{g:D?.75:.9,...D?{}:G});else if(V==="basla"&&D){this.cal("boru1",{g:.8,grup:"isr",hiz:1}),this.cal("kukreme",{g:.8,grup:"kal",hiz:1,sonra:.15}),this.cosT=.7;for(let N=0;N<4;N++)this.cal("kapi",{g:.9,x:P.x+(N-1.5)*6,z:P.z,sonra:N*.03,hiz:.9+N*.05});this.cal("mandal",{g:.7}),this.cal(le(de.kisne),{g:.6,sonra:.25})}else if(V==="kaza"){const N={x:P.ax,z:P.az},Z=P.kaza.tur;this.cal("buyukkir",{g:1,...N,hiz:.9+Pn()*.2}),this.cal(le(de.kir),{g:1,...N}),this.cal(le(de.kir),{g:.8,...N,sonra:.09}),this.cal("yikim",{g:.8,...N,sonra:.28}),this.cal(le(de.dusme),{g:.8,...N,sonra:.55}),this.cal(le(de.kisne),{g:.9,...G,sonra:.15}),(Z==="cakildi"||Z==="enkaz"||Z==="atdustu")&&(this.cal("vur1",{g:1,...G,hiz:.7}),this.cal(le(de.kisne),{g:.8,...G,sonra:.5,hiz:.9}));const W=Math.hypot(P.ax-h.x,P.az-h.z),it=D?1:30/(30+W);this.cal(le(de.ooo),{g:.9*it,grup:"kal",hiz:1,sonra:.35}),this.cal("kukreme",{g:.5*it,grup:"kal",hiz:.92,sonra:1}),this.cosT=Math.max(this.cosT,.6*it)}else V==="tekerKoptu"?(this.cal("kir4",{g:1,...G}),this.cal("catir2",{g:1,...G,sonra:.05})):V==="tokezle"?(this.cal(le(de.pufla),{g:.8,...G}),this.cal("vur4",{g:.5,...G})):V==="tur"&&P.tur===t.lider&&t.bitis.length===0&&P.tur===t.turlar-1&&t.B.every(N=>N===P||N.tur<P.tur)?this.cal("boru2",{g:.6,grup:"isr",hiz:1}):V==="bitis"?(P.yer===1&&(this.cal("boru3",{g:.5,grup:"isr",hiz:1}),this.cal("kukreme",{g:.9,grup:"kal",hiz:1}),this.cosT=1),D&&this.cal("alkis",{g:.8,grup:"kal",hiz:1,sonra:.4})):V==="yorgun"&&D&&this.cal(le(de.pufla),{g:.9});for(const V of P.vurus){if(this.bekle[R]>0&&V[1]<2.5)continue;this.bekle[R]=.11;const N=Ai(V[1]/3.5,.15,1.3)*(D?1:1.2),Z={x:V[2],z:V[3]};V[0]==="at"?(this.cal(le(de.dusme),{g:N*.6,...Z,hiz:1.1}),V[1]>1.6&&this.cal(le(de.pufla),{g:.6,...Z})):V[0]==="teker"?(this.cal(le(de.tahta),{g:N,...Z}),this.cal(le(de.kir),{g:N*.5,...Z,sonra:.03})):V[0]==="duvar"||V[0]==="meta"?(this.cal(le(["vur2","vur1"]),{g:N,...Z}),this.cal(le(de.tahta),{g:N*.8,...Z,sonra:.02})):V[0]==="inis"?(this.cal("vur3",{g:N*.8,...Z,hiz:.8}),this.cal(le(de.gicirti),{g:N*.7,...Z,sonra:.04})):(this.cal(le(de.vur),{g:N,...Z}),V[1]>1.5&&this.cal(le(de.tahta),{g:N*.7,...Z,sonra:.03}))}D&&_&&u.v>6&&Pn()<i*(.35+Math.abs(u.u)*.5)&&this.cal(le(de.gicirti),{g:.22+.2*v})}if(e){for(const R of e.parca)if(R.vur>0){const P=R.body.translation(),D=Ai(R.vur/6,.12,1),G={x:P.x,z:P.z};R.tip==="govde"?(this.cal(le(de.vur),{g:D,...G,hiz:.8}),this.cal(le(de.kir),{g:D*.7,...G,sonra:.02})):R.tip==="surucu"?this.cal(le(de.dusme),{g:D,...G}):this.cal(le(de.tahta),{g:D*(R.tip==="teker"?1:.6),...G})}}}}const vy=`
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
#dk .cevir{position:absolute;inset:0;display:none;flex-direction:column;align-items:center;justify-content:center;gap:3vh;background:#231810;pointer-events:auto;font-size:2.6vh;letter-spacing:.12em;text-align:center}
#dk .cevir svg{width:22vw;height:22vw;stroke-width:5}
#dk.dik .cevir{display:flex}
#dk.dik .b,#dk.dik .ust{display:none}`,xn=s=>`<svg viewBox="0 0 100 100"><path d="${s}"/></svg>`,nn={sol:xn("M62 18 L30 50 L62 82"),sag:xn("M38 18 L70 50 L38 82"),gaz:xn("M20 52 L50 22 L80 52 M20 82 L50 52 L80 82"),fren:xn("M20 18 L50 48 L80 18 M20 48 L50 78 L80 48"),kamci:xn("M14 86 L44 56 M44 56 C58 42 46 22 64 16 C82 10 90 28 78 38"),dur:xn("M36 22 L36 78 M64 22 L64 78"),oyna:xn("M34 20 L76 50 L34 80 Z"),kam:xn("M12 34 H60 V74 H12 Z M60 46 L88 32 V76 L60 62"),ses:xn("M14 40 H32 L54 22 V78 L32 60 H14 Z M68 38 C76 46 76 54 68 62 M78 28 C92 42 92 58 78 72"),sus:xn("M14 40 H32 L54 22 V78 L32 60 H14 Z M68 38 L90 62 M90 38 L68 62"),cevir:xn("M30 12 H70 Q76 12 76 18 V82 Q76 88 70 88 H30 Q24 88 24 82 V18 Q24 12 30 12 Z M6 40 C2 60 8 76 20 84 M20 84 L8 84 M20 84 L18 72")};class xy{constructor(t,e){this.gaz=!1,this.fren=!1,this.don=0,this.kamciIstek=!1,this.dik=!1,this.P=new Map;const n=document.createElement("style");n.textContent=vy,document.head.appendChild(n);const i=this.kok=document.createElement("div");i.id="dk",document.body.appendChild(i),i.innerHTML=`<div class="b dumen"><i>${nn.sol}</i><i>${nn.sag}</i></div>
<div class="b gaz">${nn.gaz}<span>${t.hizlan}</span></div><div class="b fren">${nn.fren}<span>${t.dizgin}</span></div><div class="b kamci">${nn.kamci}<span>${t.kamci}</span></div>
<div class="ust"><div class="b dur">${nn.dur}</div><div class="b kam">${nn.kam}</div><div class="b ses">${nn.ses}</div></div>
<div class="cevir">${nn.cevir}<div>${t.cevir}</div></div>`;const r=f=>i.querySelector(f);this.e={dumen:r(".dumen"),yon:[...i.querySelectorAll(".dumen i")],gaz:r(".gaz"),fren:r(".fren"),kamci:r(".kamci"),dur:r(".dur"),kam:r(".kam"),ses:r(".ses")};const a=f=>{f.preventDefault(),f.stopPropagation()},o=f=>{const m=this.e.dumen.getBoundingClientRect();this.P.set(f.pointerId,{tur:"d",yon:f.clientX<m.left+m.width/2?1:-1}),this.topla()};this.e.dumen.addEventListener("pointerdown",f=>{a(f);try{this.e.dumen.setPointerCapture(f.pointerId)}catch{}o(f)}),this.e.dumen.addEventListener("pointermove",f=>{this.P.has(f.pointerId)&&(a(f),o(f))});const c=["gaz","fren","kamci"],l=f=>{let m=null,_=1e9;for(const g of c){const p=this.e[g].getBoundingClientRect(),x=Math.hypot(f.clientX-(p.left+p.width/2),f.clientY-(p.top+p.height/2))/(p.width/2);x<1.3&&x<_&&(m=g,_=x)}return m},u=(f,m)=>{const _=this.P.get(f.pointerId)||{tur:"s",bas:m,simdi:null},g=l(f);g==="kamci"&&_.simdi!=="kamci"&&(this.kamciIstek=!0),_.simdi=g,this.P.set(f.pointerId,_),this.topla()};for(const f of c)this.e[f].addEventListener("pointerdown",m=>{a(m);try{this.e[f].setPointerCapture(m.pointerId)}catch{}u(m,f)}),this.e[f].addEventListener("pointermove",m=>{this.P.has(m.pointerId)&&(a(m),u(m))});const h=f=>{this.P.delete(f.pointerId)&&this.topla()};for(const f of["dumen",...c])for(const m of["pointerup","pointercancel","lostpointercapture"])this.e[f].addEventListener(m,h);const d=(f,m)=>f.addEventListener("pointerdown",_=>{a(_),f.classList.add("bas"),setTimeout(()=>f.classList.remove("bas"),160),m()});d(this.e.dur,()=>{this.e.dur.innerHTML=e.duraklat()?nn.oyna:nn.dur}),d(this.e.kam,()=>e.kamera()),d(this.e.ses,()=>{this.e.ses.innerHTML=e.ses()?nn.sus:nn.ses});for(const f of["touchmove","gesturestart","gesturechange","dblclick","contextmenu"])document.addEventListener(f,m=>m.preventDefault(),{passive:!1});addEventListener("blur",()=>this.bosalt()),document.addEventListener("visibilitychange",()=>{document.hidden&&this.bosalt()}),this.yon()}bosalt(){this.P.clear(),this.topla()}topla(){let t=!1,e=!1,n=0;for(const a of this.P.values())a.tur==="d"?n+=a.yon:((a.simdi==="gaz"||a.bas==="gaz"&&a.simdi==="kamci")&&(t=!0),a.simdi==="fren"&&(e=!0));this.gaz=t&&!e,this.fren=e,this.don=Math.max(-1,Math.min(1,n));const i=this.e;i.gaz.classList.toggle("bas",this.gaz),i.fren.classList.toggle("bas",e),i.yon[0].classList.toggle("bas",this.don>0),i.yon[1].classList.toggle("bas",this.don<0);let r=!1;for(const a of this.P.values())a.simdi==="kamci"&&(r=!0);i.kamci.classList.toggle("bas",r)}kamciAl(){const t=this.kamciIstek;return this.kamciIstek=!1,t}yon(){return this.dik=innerHeight>innerWidth*1.05,this.kok.classList.toggle("dik",this.dik),this.dik&&this.bosalt(),this.dik}goster(t){this.kok.classList.toggle("gor",t)}}const je=new URLSearchParams(location.search),yy=document.getElementById("c"),Ze=new b_({canvas:yy,antialias:!1,powerPreference:"high-performance",alpha:!1,depth:!1,stencil:!1});Ze.shadowMap.enabled=!0;Ze.shadowMap.type=Lc;Ze.setPixelRatio(1);Ze.info.autoReset=!1;const Ln=je.has("mobil")||matchMedia("(pointer: coarse)").matches&&!matchMedia("(hover: hover)").matches,Ti=new Ua(je.get("dil"),Ln);async function My(){const[s,t,e]=await Promise.all([kx(),Cx(),ld(()=>import("./rapier-Dr7-2af2.js"),[],import.meta.url).then(async z=>(await z.default.init(),z.default))]);Me.uFirca.value=s.firca;const n=Rv(s,{mobil:Ln}),i=new Va,r=new ge,a=new ge;i.add(r,a);const o=new Xe(58,1,.3,1600),c=new fe(new $c(50,24,12),gv());c.frustumCulled=!1,c.renderOrder=999,i.add(c);const l=Wv(n,t.H),u=Kv(n,t.H);r.add(Nv(n).grup,l,Xv(n,t.H),u);const h=u.userData.kapilar||[],d=l.userData.sayac||null;for(const z of h)a.add(z.L,z.R);if(d)for(const z of[...d.yumurta,...d.yunus])a.add(z);const f=Dx(n);r.add(f.grup);const m=$x(),_=Da.map((z,K)=>{const X=new iy(t,K,m,K===0&&!Ln);return a.add(X.kok),X}),g=new _v(i,Ln?{yakin:2048,orta:1024,uzak:[4096,1024]}:{}),p=new Mv(Ze,s.kagit,Ln),x=new py(s.toz,p),y=new hy(o),v=new _y(je.has("sessiz")),b=new Xx(e,1),w=n.izler||null,C=je.has("oto"),I=()=>new oy({oto:C,geri:je.has("hizli")?.4:5.6,tohum:je.get("tohum")?+je.get("tohum"):1+Math.floor(Math.random()*500),tur:je.get("tur")?+je.get("tur"):void 0,enkaz:b});let E=I(),S=je.get("kam")?je.get("kam").split(",").map(Number):null,R=!1,P=0,D=-1,G=Ln?14e5:32e5;const V=()=>{const z=Math.min(window.devicePixelRatio||1,2),K=Math.floor(innerWidth*z),X=Math.floor(innerHeight*z);Ze.setSize(K,X,!1),o.aspect=K/X,o.updateProjectionMatrix(),p.boyut(K,X,je.get("ic")?+je.get("ic"):Math.min(1,Math.sqrt(G/(K*X))))};addEventListener("resize",V),V();const N={},Z={gaz:0,fren:0,don:0,kamci:!1};let W=!1;const it=()=>{E=I(),_.forEach(z=>z.sifirla()),y.sifirla(),x.n=0,Ti.sifirla(),v.sifirla(),P=0,D=-1,w&&w.sil()},ot=()=>(R=!R,Ti.durdu(R),v.durdur(R),R),ct=Ln?new xy(Ti.d,{duraklat:ot,kamera:()=>y.degis(),ses:()=>{const z=v.sessizDegis();return Ti.sessiz(z),z}}):null;if(ct){Ti.yenidenBagla(()=>it());const z=()=>{V(),ct.yon()};addEventListener("resize",z),addEventListener("orientationchange",()=>setTimeout(z,300)),window.visualViewport&&visualViewport.addEventListener("resize",z)}let Nt=!1;addEventListener("keydown",z=>{z.repeat||(N[z.code]=!0,v.uyan(),z.code==="Space"?(W=!0,z.preventDefault()):z.code==="KeyR"?it():z.code==="KeyF"?document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{}):z.code==="KeyC"?y.degis():z.code==="KeyM"?Ti.sessiz(v.sessizDegis()):(z.code==="Escape"||z.code==="KeyP")&&ot(),z.code.startsWith("Arrow")&&z.preventDefault())}),addEventListener("keyup",z=>{N[z.code]=!1}),addEventListener("pointerdown",()=>{if(v.uyan(),Ln&&!Nt){Nt=!0;const z=document.documentElement;z.requestFullscreen&&!document.fullscreenElement&&z.requestFullscreen({navigationUI:"hide"}).then(()=>{screen.orientation&&screen.orientation.lock&&screen.orientation.lock("landscape").catch(()=>{})}).catch(()=>{})}}),addEventListener("blur",()=>{for(const z in N)N[z]=!1});const Qt=()=>{Z.gaz=N.KeyW||N.ArrowUp||ct&&ct.gaz?1:0,Z.fren=N.KeyS||N.ArrowDown||ct&&ct.fren?1:0,Z.don=Math.max(-1,Math.min(1,(N.KeyA||N.ArrowLeft?1:0)-(N.KeyD||N.ArrowRight?1:0)+(ct?ct.don:0))),Z.kamci=W||ct!==null&&ct.kamciAl(),W=!1},$=1/120,st=new L,J=new L,nt=[0,0,0,0],ht=new Float32Array(ai),Rt=new Float32Array(ai),Mt=new Float32Array(ai);let Xt=0,St=.3,Bt=performance.now(),U=[],Ee={};const Yt=()=>{o.position.set(S[0],S[1],S[2]),o.lookAt(S[3],S[4],S[5]),o.fov=S[6]||58,o.updateProjectionMatrix()};o.position.set(-20,5,-120),o.lookAt(0,0,0),Ze.setRenderTarget(p.rtA),g.guncelle(o.position,new L(0,0,1)),g.pisir(Ze,i,o,r,a);const qt=z=>{const K=E.B,X=K[0];P+=((E.durum==="geri"?0:1)-P)*(1-Math.exp(-z*7));for(const Q of h)Q.L.rotation.y=P*1.95,Q.R.rotation.y=-P*1.95;d&&D!==E.lider&&(D=E.lider,d.yumurta.forEach((Q,lt)=>{Q.visible=lt>=D}),d.yunus.forEach((Q,lt)=>{Q.rotation.z=lt<D?-1.2:0}));for(let Q=0;Q<ai;Q++){const lt=K[Q],tt=_[Q],ft=Math.sin(lt.th)*lt.v,Tt=Math.cos(lt.th)*lt.v,Lt=Math.abs(lt.x-X.x)+Math.abs(lt.z-X.z)<60;tt.guncelle(lt,z,o.position,Me.uZaman.value,b),w&&((lt.durum!=="kaza"||lt.at==="bosta")&&lt.v>1?w.serit(Q,lt.x,lt.z):w.seritKes(Q));for(let Et=0;Et<tt.nal.length;Et+=2)(Q===0||Math.random()<(Lt?.6:.25))&&x.nal(tt.nal[Et],tt.nal[Et+1],ft,Tt),w&&Lt&&w.nal(tt.nal[Et],tt.nal[Et+1]);if(lt.durum!=="kaza"&&lt.v>2){const Et=Math.min(1.5,Math.abs(lt.u)/2);for(ht[Q]+=z*(lt.v*.35+Et*14),tt.tekerYer(lt,nt);ht[Q]>1;){ht[Q]-=1;const It=Math.random()<.5?0:2;x.teker(nt[It],nt[It+1],ft,Tt,Et)}for(Rt[Q]+=z*lt.v*.42;Rt[Q]>1;)Rt[Q]-=1,x.bulut(lt.ax-Math.sin(lt.psi)*1.6,lt.az-Math.cos(lt.psi)*1.6,ft,Tt,(Q===0?.35:1)*(.6+.4*Math.min(1,lt.v/12)));w&&lt.hop<.03&&w.teker(Q,nt[0],nt[1],nt[2],nt[3],.55+.45*Et)}else w&&w.kes(Q);lt.olay.includes("kaza")&&(x.patla(lt.ax,lt.az,ft,Tt,.4),St=1,Lt&&(y.sars=Math.max(y.sars,Q===0?1:.6)));for(const Et of lt.vurus){const It=Math.min(3,Et[1]);for(let Zt=0;Zt<1+It;Zt++)x.teker(Et[2],Et[3],ft,Tt,.6+It*.4);It>2.2&&x.patla(Et[2],Et[3],ft*.3,Tt*.3,.2),Q===0&&(y.sars=Math.max(y.sars,Math.min(1,.2+It*.22)))}const mt=b.birim[Q];if(mt&&mt.govde){const Et=mt.govde.body.translation(),It=mt.govde.body.linvel(),Zt=Math.hypot(It.x,It.z);for(Mt[Q]+=z*Zt*.7;Mt[Q]>1;)Mt[Q]-=1,Et.y<1.6&&x.bulut(Et.x,Et.z,It.x,It.z,.4);w&&Zt>1&&Et.y<1&&w.surt(Et.x,Et.z)}}for(const Q of b.parca)if(Q.vur>0){const lt=Q.body.translation();for(let tt=0;tt<2+Math.min(4,Q.vur);tt++)x.teker(lt.x,lt.z,0,0,1.2)}const xt=E.sira(),at=[0,...xt.filter(Q=>Q!==0).slice(0,3)];for(let Q=0;Q<4;Q++){const lt=K[at[Q]];Me.uEkip.value[Q].set(lt.x,0,lt.z,lt.durum==="kaza"?.7:Math.min(1,lt.v/6))}x.guncelle(z),w&&w.guncelle(Ze,z)},Pt=z=>{const K=p.sonM.uniforms,X=S||je.has("net")?0:y.bulanik;if(K.uHiz.value.z=X,X<=.004)return;o.updateMatrixWorld();const xt=Math.sin(z.th),at=Math.cos(z.th),Q=o.position.x,lt=o.position.z,tt=2*Math.tan(o.fov*Math.PI/360);J.set(Q+xt*200,1.2,lt+at*200).applyMatrix4(o.matrixWorldInverse),J.z>0&&J.set(Q-xt*200,1.2,lt-at*200).applyMatrix4(o.matrixWorldInverse),J.applyMatrix4(o.projectionMatrix),K.uHiz.value.x=Ns.clamp(J.x*.5+.5,-.6,1.6),K.uHiz.value.y=Ns.clamp(J.y*.5+.5,-.6,1.6);const ft=(Tt,Lt,mt,Et,It)=>{J.set(Lt,mt,Et).applyMatrix4(o.matrixWorldInverse);const Zt=-J.z;if(Zt<.6){Tt.value.w=0;return}J.applyMatrix4(o.projectionMatrix),Tt.value.set(J.x*.5+.5,J.y*.5+.5,It/(Zt*tt),1)};ft(K.uKor1,z.ax,1.25,z.az,1.7),ft(K.uKor2,z.x,1.2,z.z,2.5)},se=z=>{const K=R||ct!==null&&ct.dik;if(!K){Xt+=z;let tt=0;for(;Xt>=$&&tt<10;)Qt(),E.adim($,Z),Xt-=$,tt++;tt===10&&(Xt=0)}const X=E.B,xt=X[0],at=K?0:z;Me.uZaman.value+=at,S?Yt():y.guncelle(xt,at,E,X),Pt(xt),qt(at);const Q=E.lider>=E.turlar-1,lt=E.durum==="geri"?.45:xt.durum==="bitti"?.95:Q?.5:.28;St+=(lt-St)*(1-Math.exp(-at*.8)),Me.uRuzgar.value.set(0,.02,-.1*Math.min(1,xt.v/dt.VMAX),St),Ti.guncelle(E,at),v.guncelle(E,b,St,at,o);for(const tt of X)tt.olay.length=0,tt.vurus.length=0;for(const tt of b.parca)tt.vur=0;f.guncelle(o.position,Ln?45:70),o.getWorldDirection(st),g.guncelle(J.set(xt.ax,0,xt.az),st),Ze.info.reset(),p.ciz(i,o,x.sahne),Ee={cizim:Ze.info.render.calls,ucgen:Ze.info.render.triangles},C&&Ln&&E.sonT>9&&it()};let kt=0;const k=()=>{const z=performance.now(),K=(z-Bt)/1e3,X=Math.min(.05,K);Bt=z,U.push(K*1e3),U.length>300&&U.shift(),K>.0215&&K<.2?++kt>45&&G>9e5&&(G*=.75,kt=0,V()):kt>0&&(kt-=.5),se(X),requestAnimationFrame(k)};v.yukle().catch(z=>console.warn("ses yuklenemedi",z)),Ti.hazir(),ct&&ct.goster(!0),k();const T=Ze.getContext(),H=new Uint8Array(4);window.__H={hazir:!0,sayac:d,izler:w,dok:ct,G:Me,tuval:p,renderer:Ze,sahne:i,ekipler:_,kam:y,toz:x,ses:v,tus:N,enkaz:b,O:M,get yaris(){return E},kam2(z){S=z},yeniden:it,kaza(z,K,X){$i(E.B[z],K,X)},ileri(z){for(let K=0;K<z*120;K++){E.adim($,Z),K%2===0&&(Me.uZaman.value+=1/60,S||y.guncelle(E.B[0],1/60,E,E.B),qt(1/60));for(const X of E.B)X.olay.length=0,X.vurus.length=0}return E.sira().map(K=>"KMYBkmyb"[K]+E.B[K].durum[0]+E.B[K].tur+":"+E.B[K].s.toFixed(0)).join(" ")},olc(){const z=U.slice().sort((K,X)=>K-X);return{ort:+(z.reduce((K,X)=>K+X,0)/z.length).toFixed(2),p95:+z[Math.floor(z.length*.95)].toFixed(2),enk:+z[z.length-1].toFixed(1),...Ee}},yuk(z=60){se(1/60),T.readPixels(0,0,1,1,T.RGBA,T.UNSIGNED_BYTE,H);const K=performance.now();for(let X=0;X<z;X++)se(1/60);return T.readPixels(0,0,1,1,T.RGBA,T.UNSIGNED_BYTE,H),{ms:+((performance.now()-K)/z).toFixed(2),...Ee}}}}My().catch(s=>{console.error("BASLAMA HATASI",s&&(s.stack||s)),document.body.insertAdjacentHTML("beforeend",'<pre style="position:fixed;top:0;left:0;color:#fff;background:#900;padding:8px;z-index:9;white-space:pre-wrap">'+(s.stack||s)+"</pre>")});
