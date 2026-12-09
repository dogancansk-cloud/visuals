(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Oc="170",Cf=0,vl=1,If=2,uu=1,fu=2,ei=3,_i=0,Ze=1,cn=2,Ei=0,Rs=1,Us=2,yl=3,_l=4,Sf=5,zi=100,bf=101,Bf=102,Tf=103,Rf=104,Df=200,Lf=201,Pf=202,Uf=203,Za=204,$a=205,Ff=206,Qf=207,Nf=208,kf=209,zf=210,Of=211,Gf=212,Hf=213,Vf=214,tc=0,ec=1,nc=2,Fs=3,ic=4,sc=5,rc=6,oc=7,Oo=0,Wf=1,qf=2,vi=0,Xf=1,Yf=2,Jf=3,Au=4,Kf=5,jf=6,Zf=7,du=300,qi=301,Qs=302,ac=303,cc=304,Go=306,Ns=1e3,Gn=1001,lc=1002,yn=1003,$f=1004,Lr=1005,En=1006,ta=1007,Hn=1008,Qe=1009,pu=1010,mu=1011,Mr=1012,Gc=1013,Xi=1014,ln=1015,Un=1016,Hc=1017,Vc=1018,ks=1020,gu=35902,xu=1021,Mu=1022,Ve=1023,Eu=1024,vu=1025,Ds=1026,zs=1027,xi=1028,Wc=1029,Gi=1030,qc=1031,Xc=1033,xo=33776,hr=33777,Mo=33778,ur=33779,wo=35840,hc=35841,Co=35842,uc=35843,Io=36196,So=37492,bo=37496,Er=37808,fc=37809,Ac=37810,dc=37811,vr=37812,pc=37813,mc=37814,gc=37815,xc=37816,Mc=37817,Ec=37818,vc=37819,yc=37820,_c=37821,fr=36492,wc=36494,Bo=36495,yu=36283,Cc=36284,Ic=36285,Sc=36286,tA=3200,eA=3201,Ho=0,nA=1,Ln="",be="srgb",ts="srgb-linear",Vo="linear",xe="srgb",cs=7680,wl=519,iA=512,sA=513,rA=514,_u=515,oA=516,aA=517,cA=518,lA=519,Cl=35044,Il="300 es",ii=2e3,To=2001;class qs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Je=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sl=1234567;const Ar=Math.PI/180,Os=180/Math.PI;function es(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Je[s&255]+Je[s>>8&255]+Je[s>>16&255]+Je[s>>24&255]+"-"+Je[t&255]+Je[t>>8&255]+"-"+Je[t>>16&15|64]+Je[t>>24&255]+"-"+Je[e&63|128]+Je[e>>8&255]+"-"+Je[e>>16&255]+Je[e>>24&255]+Je[n&255]+Je[n>>8&255]+Je[n>>16&255]+Je[n>>24&255]).toLowerCase()}function Ne(s,t,e){return Math.max(t,Math.min(e,s))}function Yc(s,t){return(s%t+t)%t}function hA(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function uA(s,t,e){return s!==t?(e-s)/(t-s):0}function dr(s,t,e){return(1-e)*s+e*t}function fA(s,t,e,n){return dr(s,t,1-Math.exp(-e*n))}function AA(s,t=1){return t-Math.abs(Yc(s,t*2)-t)}function dA(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function pA(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function mA(s,t){return s+Math.floor(Math.random()*(t-s+1))}function gA(s,t){return s+Math.random()*(t-s)}function xA(s){return s*(.5-Math.random())}function MA(s){s!==void 0&&(Sl=s);let t=Sl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function EA(s){return s*Ar}function vA(s){return s*Os}function yA(s){return(s&s-1)===0&&s!==0}function _A(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function wA(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function CA(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),A=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*f,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*f,a*l);break;case"ZXZ":s.set(c*f,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*A,c*u,a*l);break;case"YXY":s.set(c*u,a*h,c*A,a*l);break;case"ZYZ":s.set(c*A,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Ss(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function en(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const an={DEG2RAD:Ar,RAD2DEG:Os,generateUUID:es,clamp:Ne,euclideanModulo:Yc,mapLinear:hA,inverseLerp:uA,lerp:dr,damp:fA,pingpong:AA,smoothstep:dA,smootherstep:pA,randInt:mA,randFloat:gA,randFloatSpread:xA,seededRandom:MA,degToRad:EA,radToDeg:vA,isPowerOfTwo:yA,ceilPowerOfTwo:_A,floorPowerOfTwo:wA,setQuaternionFromProperEuler:CA,normalize:en,denormalize:Ss};class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,i,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],A=n[8],m=i[0],p=i[3],g=i[6],x=i[1],M=i[4],E=i[7],w=i[2],v=i[5],I=i[8];return r[0]=o*m+a*x+c*w,r[3]=o*p+a*M+c*v,r[6]=o*g+a*E+c*I,r[1]=l*m+h*x+f*w,r[4]=l*p+h*M+f*v,r[7]=l*g+h*E+f*I,r[2]=d*m+u*x+A*w,r[5]=d*p+u*M+A*v,r[8]=d*g+u*E+A*I,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,A=e*f+n*d+i*u;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/A;return t[0]=f*m,t[1]=(i*l-h*n)*m,t[2]=(a*n-i*o)*m,t[3]=d*m,t[4]=(h*e-i*c)*m,t[5]=(i*r-a*e)*m,t[6]=u*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ea.makeScale(t,e)),this}rotate(t){return this.premultiply(ea.makeRotation(-t)),this}translate(t,e){return this.premultiply(ea.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ea=new Jt;function wu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ro(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function IA(){const s=Ro("canvas");return s.style.display="block",s}const bl={};function cr(s){s in bl||(bl[s]=!0,console.warn(s))}function SA(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function bA(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function BA(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ae={enabled:!0,workingColorSpace:ts,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===xe&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===xe&&(s.r=Ls(s.r),s.g=Ls(s.g),s.b=Ls(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?Vo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ls(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Bl=[.64,.33,.3,.6,.15,.06],Tl=[.2126,.7152,.0722],Rl=[.3127,.329],Dl=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ll=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae.define({[ts]:{primaries:Bl,whitePoint:Rl,transfer:Vo,toXYZ:Dl,fromXYZ:Ll,luminanceCoefficients:Tl,workingColorSpaceConfig:{unpackColorSpace:be},outputColorSpaceConfig:{drawingBufferColorSpace:be}},[be]:{primaries:Bl,whitePoint:Rl,transfer:xe,toXYZ:Dl,fromXYZ:Ll,luminanceCoefficients:Tl,outputColorSpaceConfig:{drawingBufferColorSpace:be}}});let ls;class TA{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ls===void 0&&(ls=Ro("canvas")),ls.width=t.width,ls.height=t.height;const n=ls.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ls}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ro("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=si(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(si(e[n]/255)*255):e[n]=si(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let RA=0;class Cu{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:RA++}),this.uuid=es(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(na(i[o].image)):r.push(na(i[o]))}else r=na(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function na(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?TA.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let DA=0;class We extends qs{constructor(t=We.DEFAULT_IMAGE,e=We.DEFAULT_MAPPING,n=Gn,i=Gn,r=En,o=Hn,a=Ve,c=Qe,l=We.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:DA++}),this.uuid=es(),this.name="",this.source=new Cu(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==du)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ns:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ns:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=du;We.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,i=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],A=c[9],m=c[2],p=c[6],g=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-m)<.01&&Math.abs(A-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+m)<.1&&Math.abs(A+p)<.1&&Math.abs(l+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,E=(u+1)/2,w=(g+1)/2,v=(h+d)/4,I=(f+m)/4,B=(A+p)/4;return M>E&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=v/n,r=I/n):E>w?E<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(E),n=v/i,r=B/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=I/r,i=B/r),this.set(n,i,r,e),this}let x=Math.sqrt((p-A)*(p-A)+(f-m)*(f-m)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-A)/x,this.y=(f-m)/x,this.z=(d-h)/x,this.w=Math.acos((l+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class LA extends qs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:En,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new We(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Cu(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yi extends LA{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Jc extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Iu extends We{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=yn,this.minFilter=yn,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $e{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3];const d=r[o+0],u=r[o+1],A=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=A,t[e+3]=m;return}if(f!==m||c!==d||l!==u||h!==A){let p=1-a;const g=c*d+l*u+h*A+f*m,x=g>=0?1:-1,M=1-g*g;if(M>Number.EPSILON){const w=Math.sqrt(M),v=Math.atan2(w,g*x);p=Math.sin(p*v)/w,a=Math.sin(a*v)/w}const E=a*x;if(c=c*p+d*E,l=l*p+u*E,h=h*p+A*E,f=f*p+m*E,p===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=w,l*=w,h*=w,f*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[o],d=r[o+1],u=r[o+2],A=r[o+3];return t[e]=a*A+h*f+c*u-l*d,t[e+1]=c*A+h*d+l*f-a*u,t[e+2]=l*A+h*u+a*d-c*f,t[e+3]=h*A-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),f=a(r/2),d=c(n/2),u=c(i/2),A=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*A,this._y=l*u*f-d*h*A,this._z=l*h*A+d*u*f,this._w=l*h*f-d*u*A;break;case"YXZ":this._x=d*h*f+l*u*A,this._y=l*u*f-d*h*A,this._z=l*h*A-d*u*f,this._w=l*h*f+d*u*A;break;case"ZXY":this._x=d*h*f-l*u*A,this._y=l*u*f+d*h*A,this._z=l*h*A+d*u*f,this._w=l*h*f-d*u*A;break;case"ZYX":this._x=d*h*f-l*u*A,this._y=l*u*f+d*h*A,this._z=l*h*A-d*u*f,this._w=l*h*f+d*u*A;break;case"YZX":this._x=d*h*f+l*u*A,this._y=l*u*f+d*h*A,this._z=l*h*A-d*u*f,this._w=l*h*f-d*u*A;break;case"XZY":this._x=d*h*f-l*u*A,this._y=l*u*f-d*h*A,this._z=l*h*A+d*u*f,this._w=l*h*f+d*u*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-i)*u}else if(n>a&&n>f){const u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=i+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ia.copy(this).projectOnVector(t),this.sub(ia)}reflect(t){return this.sub(ia.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ia=new N,Pl=new $e;class ns{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Bn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(t.matrixWorld),this.expandByPoint(Bn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Bn),Bn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Js),Ur.subVectors(this.max,Js),hs.subVectors(t.a,Js),us.subVectors(t.b,Js),fs.subVectors(t.c,Js),hi.subVectors(us,hs),ui.subVectors(fs,us),Bi.subVectors(hs,fs);let e=[0,-hi.z,hi.y,0,-ui.z,ui.y,0,-Bi.z,Bi.y,hi.z,0,-hi.x,ui.z,0,-ui.x,Bi.z,0,-Bi.x,-hi.y,hi.x,0,-ui.y,ui.x,0,-Bi.y,Bi.x,0];return!sa(e,hs,us,fs,Ur)||(e=[1,0,0,0,1,0,0,0,1],!sa(e,hs,us,fs,Ur))?!1:(Fr.crossVectors(hi,ui),e=[Fr.x,Fr.y,Fr.z],sa(e,hs,us,fs,Ur))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Jn=[new N,new N,new N,new N,new N,new N,new N,new N],Bn=new N,Pr=new ns,hs=new N,us=new N,fs=new N,hi=new N,ui=new N,Bi=new N,Js=new N,Ur=new N,Fr=new N,Ti=new N;function sa(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ti.fromArray(s,r);const a=i.x*Math.abs(Ti.x)+i.y*Math.abs(Ti.y)+i.z*Math.abs(Ti.z),c=t.dot(Ti),l=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const PA=new ns,Ks=new N,ra=new N;class is{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):PA.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ks.subVectors(t,this.center);const e=Ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ra.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ks.copy(t.center).add(ra)),this.expandByPoint(Ks.copy(t.center).sub(ra))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Kn=new N,oa=new N,Qr=new N,fi=new N,aa=new N,Nr=new N,ca=new N;class Kc{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){oa.copy(t).add(e).multiplyScalar(.5),Qr.copy(e).sub(t).normalize(),fi.copy(this.origin).sub(oa);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Qr),a=fi.dot(this.direction),c=-fi.dot(Qr),l=fi.lengthSq(),h=Math.abs(1-o*o);let f,d,u,A;if(h>0)if(f=o*c-a,d=o*a-c,A=r*h,f>=0)if(d>=-A)if(d<=A){const m=1/h;f*=m,d*=m,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-A?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=A?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(oa).addScaledVector(Qr,d),u}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,i,r){aa.subVectors(e,t),Nr.subVectors(n,t),ca.crossVectors(aa,Nr);let o=this.direction.dot(ca),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;fi.subVectors(this.origin,t);const c=a*this.direction.dot(Nr.crossVectors(fi,Nr));if(c<0)return null;const l=a*this.direction.dot(aa.cross(fi));if(l<0||c+l>o)return null;const h=-a*fi.dot(ca);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,n,i,r,o,a,c,l,h,f,d,u,A,m,p){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,f,d,u,A,m,p)}set(t,e,n,i,r,o,a,c,l,h,f,d,u,A,m,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=l,g[6]=h,g[10]=f,g[14]=d,g[3]=u,g[7]=A,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/As.setFromMatrixColumn(t,0).length(),r=1/As.setFromMatrixColumn(t,1).length(),o=1/As.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,u=o*f,A=a*h,m=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+A*l,e[5]=d-m*l,e[9]=-a*c,e[2]=m-d*l,e[6]=A+u*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,u=c*f,A=l*h,m=l*f;e[0]=d+m*a,e[4]=A*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-A,e[6]=m+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,u=c*f,A=l*h,m=l*f;e[0]=d-m*a,e[4]=-o*f,e[8]=A+u*a,e[1]=u+A*a,e[5]=o*h,e[9]=m-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,u=o*f,A=a*h,m=a*f;e[0]=c*h,e[4]=A*l-u,e[8]=d*l+m,e[1]=c*f,e[5]=m*l+d,e[9]=u*l-A,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,u=o*l,A=a*c,m=a*l;e[0]=c*h,e[4]=m-d*f,e[8]=A*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+A,e[10]=d-m*f}else if(t.order==="XZY"){const d=o*c,u=o*l,A=a*c,m=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+m,e[5]=o*h,e[9]=u*f-A,e[2]=A*f-u,e[6]=a*h,e[10]=m*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(UA,t,FA)}lookAt(t,e,n){const i=this.elements;return pn.subVectors(t,e),pn.lengthSq()===0&&(pn.z=1),pn.normalize(),Ai.crossVectors(n,pn),Ai.lengthSq()===0&&(Math.abs(n.z)===1?pn.x+=1e-4:pn.z+=1e-4,pn.normalize(),Ai.crossVectors(n,pn)),Ai.normalize(),kr.crossVectors(pn,Ai),i[0]=Ai.x,i[4]=kr.x,i[8]=pn.x,i[1]=Ai.y,i[5]=kr.y,i[9]=pn.y,i[2]=Ai.z,i[6]=kr.z,i[10]=pn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],A=n[2],m=n[6],p=n[10],g=n[14],x=n[3],M=n[7],E=n[11],w=n[15],v=i[0],I=i[4],B=i[8],_=i[12],y=i[1],b=i[5],S=i[9],D=i[13],k=i[2],F=i[6],C=i[10],G=i[14],O=i[3],X=i[7],Y=i[11],J=i[15];return r[0]=o*v+a*y+c*k+l*O,r[4]=o*I+a*b+c*F+l*X,r[8]=o*B+a*S+c*C+l*Y,r[12]=o*_+a*D+c*G+l*J,r[1]=h*v+f*y+d*k+u*O,r[5]=h*I+f*b+d*F+u*X,r[9]=h*B+f*S+d*C+u*Y,r[13]=h*_+f*D+d*G+u*J,r[2]=A*v+m*y+p*k+g*O,r[6]=A*I+m*b+p*F+g*X,r[10]=A*B+m*S+p*C+g*Y,r[14]=A*_+m*D+p*G+g*J,r[3]=x*v+M*y+E*k+w*O,r[7]=x*I+M*b+E*F+w*X,r[11]=x*B+M*S+E*C+w*Y,r[15]=x*_+M*D+E*G+w*J,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],A=t[3],m=t[7],p=t[11],g=t[15];return A*(+r*c*f-i*l*f-r*a*d+n*l*d+i*a*u-n*c*u)+m*(+e*c*u-e*l*d+r*o*d-i*o*u+i*l*h-r*c*h)+p*(+e*l*f-e*a*u-r*o*f+n*o*u+r*a*h-n*l*h)+g*(-i*a*h-e*c*f+e*a*d+i*o*f-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],A=t[12],m=t[13],p=t[14],g=t[15],x=f*p*l-m*d*l+m*c*u-a*p*u-f*c*g+a*d*g,M=A*d*l-h*p*l-A*c*u+o*p*u+h*c*g-o*d*g,E=h*m*l-A*f*l+A*a*u-o*m*u-h*a*g+o*f*g,w=A*f*c-h*m*c-A*a*d+o*m*d+h*a*p-o*f*p,v=e*x+n*M+i*E+r*w;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const I=1/v;return t[0]=x*I,t[1]=(m*d*r-f*p*r-m*i*u+n*p*u+f*i*g-n*d*g)*I,t[2]=(a*p*r-m*c*r+m*i*l-n*p*l-a*i*g+n*c*g)*I,t[3]=(f*c*r-a*d*r-f*i*l+n*d*l+a*i*u-n*c*u)*I,t[4]=M*I,t[5]=(h*p*r-A*d*r+A*i*u-e*p*u-h*i*g+e*d*g)*I,t[6]=(A*c*r-o*p*r-A*i*l+e*p*l+o*i*g-e*c*g)*I,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*u+e*c*u)*I,t[8]=E*I,t[9]=(A*f*r-h*m*r-A*n*u+e*m*u+h*n*g-e*f*g)*I,t[10]=(o*m*r-A*a*r+A*n*l-e*m*l-o*n*g+e*a*g)*I,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*u-e*a*u)*I,t[12]=w*I,t[13]=(h*m*i-A*f*i+A*n*d-e*m*d-h*n*p+e*f*p)*I,t[14]=(A*a*i-o*m*i-A*n*c+e*m*c+o*n*p-e*a*p)*I,t[15]=(o*f*i-h*a*i+h*n*c-e*f*c-o*n*d+e*a*d)*I,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,A=r*f,m=o*h,p=o*f,g=a*f,x=c*l,M=c*h,E=c*f,w=n.x,v=n.y,I=n.z;return i[0]=(1-(m+g))*w,i[1]=(u+E)*w,i[2]=(A-M)*w,i[3]=0,i[4]=(u-E)*v,i[5]=(1-(d+g))*v,i[6]=(p+x)*v,i[7]=0,i[8]=(A+M)*I,i[9]=(p-x)*I,i[10]=(1-(d+m))*I,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=As.set(i[0],i[1],i[2]).length();const o=As.set(i[4],i[5],i[6]).length(),a=As.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Tn.copy(this);const l=1/r,h=1/o,f=1/a;return Tn.elements[0]*=l,Tn.elements[1]*=l,Tn.elements[2]*=l,Tn.elements[4]*=h,Tn.elements[5]*=h,Tn.elements[6]*=h,Tn.elements[8]*=f,Tn.elements[9]*=f,Tn.elements[10]*=f,e.setFromRotationMatrix(Tn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ii){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let u,A;if(a===ii)u=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===To)u=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ii){const c=this.elements,l=1/(e-t),h=1/(n-i),f=1/(o-r),d=(e+t)*l,u=(n+i)*h;let A,m;if(a===ii)A=(o+r)*f,m=-2*f;else if(a===To)A=r*f,m=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=m,c[14]=-A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const As=new N,Tn=new $t,UA=new N(0,0,0),FA=new N(1,1,1),Ai=new N,kr=new N,pn=new N,Ul=new $t,Fl=new $e;class qe{constructor(t=0,e=0,n=0,i=qe.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ul.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ul,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Fl.setFromEuler(this),this.setFromQuaternion(Fl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}qe.DEFAULT_ORDER="XYZ";class Su{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let QA=0;const Ql=new N,ds=new $e,jn=new $t,zr=new N,js=new N,NA=new N,kA=new $e,Nl=new N(1,0,0),kl=new N(0,1,0),zl=new N(0,0,1),Ol={type:"added"},zA={type:"removed"},ps={type:"childadded",child:null},la={type:"childremoved",child:null};class Re extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:QA++}),this.uuid=es(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new N,e=new qe,n=new $e,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new Jt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Su,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(Nl,t)}rotateY(t){return this.rotateOnAxis(kl,t)}rotateZ(t){return this.rotateOnAxis(zl,t)}translateOnAxis(t,e){return Ql.copy(t).applyQuaternion(this.quaternion),this.position.add(Ql.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Nl,t)}translateY(t){return this.translateOnAxis(kl,t)}translateZ(t){return this.translateOnAxis(zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?zr.copy(t):zr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),js.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(js,zr,this.up):jn.lookAt(zr,js,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),ds.setFromRotationMatrix(jn),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ol),ps.child=t,this.dispatchEvent(ps),ps.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zA),la.child=t,this.dispatchEvent(la),la.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ol),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,t,NA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(js,kA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),A=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),A.length>0&&(n.nodes=A)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new N(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Rn=new N,Zn=new N,ha=new N,$n=new N,ms=new N,gs=new N,Gl=new N,ua=new N,fa=new N,Aa=new N,da=new Ee,pa=new Ee,ma=new Ee;class Pn{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Rn.subVectors(t,e),i.cross(Rn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Rn.subVectors(i,e),Zn.subVectors(n,e),ha.subVectors(t,e);const o=Rn.dot(Rn),a=Rn.dot(Zn),c=Rn.dot(ha),l=Zn.dot(Zn),h=Zn.dot(ha),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(l*c-a*h)*d,A=(o*h-a*c)*d;return r.set(1-u-A,A,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$n.x),c.addScaledVector(o,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return da.setScalar(0),pa.setScalar(0),ma.setScalar(0),da.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,n),ma.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(da,r.x),o.addScaledVector(pa,r.y),o.addScaledVector(ma,r.z),o}static isFrontFacing(t,e,n,i){return Rn.subVectors(n,e),Zn.subVectors(t,e),Rn.cross(Zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Rn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Rn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Pn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Pn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Pn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Pn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Pn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ms.subVectors(i,n),gs.subVectors(r,n),ua.subVectors(t,n);const c=ms.dot(ua),l=gs.dot(ua);if(c<=0&&l<=0)return e.copy(n);fa.subVectors(t,i);const h=ms.dot(fa),f=gs.dot(fa);if(h>=0&&f<=h)return e.copy(i);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ms,o);Aa.subVectors(t,r);const u=ms.dot(Aa),A=gs.dot(Aa);if(A>=0&&u<=A)return e.copy(r);const m=u*l-c*A;if(m<=0&&l>=0&&A<=0)return a=l/(l-A),e.copy(n).addScaledVector(gs,a);const p=h*A-u*f;if(p<=0&&f-h>=0&&u-A>=0)return Gl.subVectors(r,i),a=(f-h)/(f-h+(u-A)),e.copy(i).addScaledVector(Gl,a);const g=1/(p+m+d);return o=m*g,a=d*g,e.copy(n).addScaledVector(ms,o).addScaledVector(gs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Or={h:0,s:0,l:0};function ga(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class K{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Ae.workingColorSpace){if(t=Yc(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ga(o,r,t+1/3),this.g=ga(o,r,t),this.b=ga(o,r,t-1/3)}return Ae.toWorkingColorSpace(this,i),this}setStyle(t,e=be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=be){const n=bu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=si(t.r),this.g=si(t.g),this.b=si(t.b),this}copyLinearToSRGB(t){return this.r=Ls(t.r),this.g=Ls(t.g),this.b=Ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=be){return Ae.fromWorkingColorSpace(Ke.copy(this),t),Math.round(Ne(Ke.r*255,0,255))*65536+Math.round(Ne(Ke.g*255,0,255))*256+Math.round(Ne(Ke.b*255,0,255))}getHexString(t=be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(Ke.copy(this),e);const n=Ke.r,i=Ke.g,r=Ke.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(Ke.copy(this),e),t.r=Ke.r,t.g=Ke.g,t.b=Ke.b,t}getStyle(t=be){Ae.fromWorkingColorSpace(Ke.copy(this),t);const e=Ke.r,n=Ke.g,i=Ke.b;return t!==be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Or);const n=dr(di.h,Or.h,e),i=dr(di.s,Or.s,e),r=dr(di.l,Or.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ke=new K;K.NAMES=bu;let OA=0;class ai extends qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:OA++}),this.uuid=es(),this.name="",this.blending=Rs,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Za,this.blendDst=$a,this.blendEquation=zi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=cs,this.stencilZFail=cs,this.stencilZPass=cs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Rs&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Za&&(n.blendSrc=this.blendSrc),this.blendDst!==$a&&(n.blendDst=this.blendDst),this.blendEquation!==zi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==cs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==cs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==cs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ke extends ai{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new N,Gr=new At;class ie{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Cl,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Gr.fromBufferAttribute(this,e),Gr.applyMatrix3(t),this.setXY(e,Gr.x,Gr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ss(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ss(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ss(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ss(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ss(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),i=en(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),i=en(i,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Cl&&(t.usage=this.usage),t}}class Bu extends ie{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Tu extends ie{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Wt extends ie{constructor(t,e,n){super(new Float32Array(t),e,n)}}let GA=0;const Cn=new $t,xa=new Re,xs=new N,mn=new ns,Zs=new ns,Fe=new N;class re extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:GA++}),this.uuid=es(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(wu(t)?Tu:Bu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return xa.lookAt(t),xa.updateMatrix(),this.applyMatrix4(xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xs).negate(),this.translate(xs.x,xs.y,xs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ns);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];mn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,mn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,mn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(mn.min),this.boundingBox.expandByPoint(mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(mn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Zs.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(mn.min,Zs.min),mn.expandByPoint(Fe),Fe.addVectors(mn.max,Zs.max),mn.expandByPoint(Fe)):(mn.expandByPoint(Zs.min),mn.expandByPoint(Zs.max))}mn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fe.fromBufferAttribute(a,l),c&&(xs.fromBufferAttribute(t,l),Fe.add(xs)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ie(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new N,c[B]=new N;const l=new N,h=new N,f=new N,d=new At,u=new At,A=new At,m=new N,p=new N;function g(B,_,y){l.fromBufferAttribute(n,B),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,B),u.fromBufferAttribute(r,_),A.fromBufferAttribute(r,y),h.sub(l),f.sub(l),u.sub(d),A.sub(d);const b=1/(u.x*A.y-A.x*u.y);isFinite(b)&&(m.copy(h).multiplyScalar(A.y).addScaledVector(f,-u.y).multiplyScalar(b),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-A.x).multiplyScalar(b),a[B].add(m),a[_].add(m),a[y].add(m),c[B].add(p),c[_].add(p),c[y].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let B=0,_=x.length;B<_;++B){const y=x[B],b=y.start,S=y.count;for(let D=b,k=b+S;D<k;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const M=new N,E=new N,w=new N,v=new N;function I(B){w.fromBufferAttribute(i,B),v.copy(w);const _=a[B];M.copy(_),M.sub(w.multiplyScalar(w.dot(_))).normalize(),E.crossVectors(v,_);const b=E.dot(c[B])<0?-1:1;o.setXYZW(B,M.x,M.y,M.z,b)}for(let B=0,_=x.length;B<_;++B){const y=x[B],b=y.start,S=y.count;for(let D=b,k=b+S;D<k;D+=3)I(t.getX(D+0)),I(t.getX(D+1)),I(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ie(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const i=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,f=new N;if(t)for(let d=0,u=t.count;d<u;d+=3){const A=t.getX(d+0),m=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,A),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,A),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h);let u=0,A=0;for(let m=0,p=c.length;m<p;m++){a.isInterleavedBufferAttribute?u=c[m]*a.data.stride+a.offset:u=c[m]*h;for(let g=0;g<h;g++)d[A++]=l[u++]}return new ie(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new re,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Hl=new $t,Ri=new Kc,Hr=new is,Vl=new N,Vr=new N,Wr=new N,qr=new N,Ma=new N,Xr=new N,Wl=new N,Yr=new N;class Qt extends Re{constructor(t=new re,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(Ma.fromBufferAttribute(f,t),o?Xr.addScaledVector(Ma,h):Xr.addScaledVector(Ma.sub(e),h))}e.add(Xr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Hr.copy(n.boundingSphere),Hr.applyMatrix4(r),Ri.copy(t.ray).recast(t.near),!(Hr.containsPoint(Ri.origin)===!1&&(Ri.intersectSphere(Hr,Vl)===null||Ri.origin.distanceToSquared(Vl)>(t.far-t.near)**2))&&(Hl.copy(r).invert(),Ri.copy(t.ray).applyMatrix4(Hl),!(n.boundingBox!==null&&Ri.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ri)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,m=d.length;A<m;A++){const p=d[A],g=o[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let E=x,w=M;E<w;E+=3){const v=a.getX(E),I=a.getX(E+1),B=a.getX(E+2);i=Jr(this,g,t,n,l,h,f,v,I,B),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const A=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let p=A,g=m;p<g;p+=3){const x=a.getX(p),M=a.getX(p+1),E=a.getX(p+2);i=Jr(this,o,t,n,l,h,f,x,M,E),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let A=0,m=d.length;A<m;A++){const p=d[A],g=o[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let E=x,w=M;E<w;E+=3){const v=E,I=E+1,B=E+2;i=Jr(this,g,t,n,l,h,f,v,I,B),i&&(i.faceIndex=Math.floor(E/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const A=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let p=A,g=m;p<g;p+=3){const x=p,M=p+1,E=p+2;i=Jr(this,o,t,n,l,h,f,x,M,E),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function HA(s,t,e,n,i,r,o,a){let c;if(t.side===Ze?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===_i,a),c===null)return null;Yr.copy(a),Yr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Yr);return l<e.near||l>e.far?null:{distance:l,point:Yr.clone(),object:s}}function Jr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Vr),s.getVertexPosition(c,Wr),s.getVertexPosition(l,qr);const h=HA(s,t,e,n,Vr,Wr,qr,Wl);if(h){const f=new N;Pn.getBarycoord(Wl,Vr,Wr,qr,f),i&&(h.uv=Pn.getInterpolatedAttribute(i,a,c,l,f,new At)),r&&(h.uv1=Pn.getInterpolatedAttribute(r,a,c,l,f,new At)),o&&(h.normal=Pn.getInterpolatedAttribute(o,a,c,l,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new N,materialIndex:0};Pn.getNormal(Vr,Wr,qr,d.normal),h.face=d,h.barycoord=f}return h}class Kt extends re{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let d=0,u=0;A("z","y","x",-1,-1,n,e,t,o,r,0),A("z","y","x",1,-1,n,e,-t,o,r,1),A("x","z","y",1,1,t,n,e,i,o,2),A("x","z","y",1,-1,t,n,-e,i,o,3),A("x","y","z",1,-1,t,e,n,i,r,4),A("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2));function A(m,p,g,x,M,E,w,v,I,B,_){const y=E/I,b=w/B,S=E/2,D=w/2,k=v/2,F=I+1,C=B+1;let G=0,O=0;const X=new N;for(let Y=0;Y<C;Y++){const J=Y*b-D;for(let tt=0;tt<F;tt++){const rt=tt*y-S;X[m]=rt*x,X[p]=J*M,X[g]=k,l.push(X.x,X.y,X.z),X[m]=0,X[p]=0,X[g]=v>0?1:-1,h.push(X.x,X.y,X.z),f.push(tt/I),f.push(1-Y/B),G+=1}}for(let Y=0;Y<B;Y++)for(let J=0;J<I;J++){const tt=d+J+F*Y,rt=d+J+F*(Y+1),W=d+(J+1)+F*(Y+1),et=d+(J+1)+F*Y;c.push(tt,rt,et),c.push(rt,W,et),O+=6}a.addGroup(u,O,_),u+=O,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Kt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Gs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function nn(s){const t={};for(let e=0;e<s.length;e++){const n=Gs(s[e]);for(const i in n)t[i]=n[i]}return t}function VA(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Ru(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const WA={clone:Gs,merge:nn};var qA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,XA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wn extends ai{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qA,this.fragmentShader=XA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gs(t.uniforms),this.uniformsGroups=VA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Du extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const pi=new N,ql=new At,Xl=new At;class un extends Du{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(Ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(pi.x,pi.y).multiplyScalar(-t/pi.z),pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(pi.x,pi.y).multiplyScalar(-t/pi.z)}getViewSize(t,e){return this.getViewBounds(t,ql,Xl),e.subVectors(Xl,ql)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Ar*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Ms=-90,Es=1;class YA extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new un(Ms,Es,t,e);i.layers=this.layers,this.add(i);const r=new un(Ms,Es,t,e);r.layers=this.layers,this.add(r);const o=new un(Ms,Es,t,e);o.layers=this.layers,this.add(o);const a=new un(Ms,Es,t,e);a.layers=this.layers,this.add(a);const c=new un(Ms,Es,t,e);c.layers=this.layers,this.add(c);const l=new un(Ms,Es,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===To)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}}class Lu extends We{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:qi,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class JA extends Yi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Lu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:En}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Kt(5,5,5),r=new Wn({name:"CubemapFromEquirect",uniforms:Gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ze,blending:Ei});r.uniforms.tEquirect.value=e;const o=new Qt(i,r),a=e.minFilter;return e.minFilter===Hn&&(e.minFilter=En),new YA(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const Ea=new N,KA=new N,jA=new Jt;class Ni{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=Ea.subVectors(n,e).cross(KA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Ea),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||jA.getNormalMatrix(t),i=this.coplanarPoint(Ea).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Di=new is,Kr=new N;class jc{constructor(t=new Ni,e=new Ni,n=new Ni,i=new Ni,r=new Ni,o=new Ni){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],f=i[6],d=i[7],u=i[8],A=i[9],m=i[10],p=i[11],g=i[12],x=i[13],M=i[14],E=i[15];if(n[0].setComponents(c-r,d-l,p-u,E-g).normalize(),n[1].setComponents(c+r,d+l,p+u,E+g).normalize(),n[2].setComponents(c+o,d+h,p+A,E+x).normalize(),n[3].setComponents(c-o,d-h,p-A,E-x).normalize(),n[4].setComponents(c-a,d-f,p-m,E-M).normalize(),e===ii)n[5].setComponents(c+a,d+f,p+m,E+M).normalize();else if(e===To)n[5].setComponents(a,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Di)}intersectsSprite(t){return Di.center.set(0,0,0),Di.radius=.7071067811865476,Di.applyMatrix4(t.matrixWorld),this.intersectsSphere(Di)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Kr.x=i.normal.x>0?t.max.x:t.min.x,Kr.y=i.normal.y>0?t.max.y:t.min.y,Kr.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Kr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Pu(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function ZA(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,h);else{f.sort((u,A)=>u.start-A.start);let d=0;for(let u=1;u<f.length;u++){const A=f[d],m=f[u];m.start<=A.start+A.count+1?A.count=Math.max(A.count,m.start+m.count-A.start):(++d,f[d]=m)}f.length=d+1;for(let u=0,A=f.length;u<A;u++){const m=f[u];s.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class ze extends re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,f=t/a,d=e/c,u=[],A=[],m=[],p=[];for(let g=0;g<h;g++){const x=g*d-o;for(let M=0;M<l;M++){const E=M*f-r;A.push(E,-x,0),m.push(0,0,1),p.push(M/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let x=0;x<a;x++){const M=x+l*g,E=x+l*(g+1),w=x+1+l*(g+1),v=x+1+l*g;u.push(M,E,v),u.push(E,w,v)}this.setIndex(u),this.setAttribute("position",new Wt(A,3)),this.setAttribute("normal",new Wt(m,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ze(t.width,t.height,t.widthSegments,t.heightSegments)}}var $A=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,td=`#ifdef USE_ALPHAHASH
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
#endif`,ed=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,nd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,id=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rd=`#ifdef USE_AOMAP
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
#endif`,od=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ad=`#ifdef USE_BATCHING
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
#endif`,cd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ld=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,hd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ud=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,fd=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,dd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,xd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yd=`#define PI 3.141592653589793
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
} // validated`,_d=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Id=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Rd=`#ifdef USE_ENVMAP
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
#endif`,Dd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,kd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zd=`#ifdef USE_GRADIENTMAP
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
}`,Od=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Vd=`uniform bool receiveShadow;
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
#endif`,Wd=`#ifdef USE_ENVMAP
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
#endif`,qd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kd=`PhysicalMaterial material;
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
#endif`,jd=`struct PhysicalMaterial {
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
}`,Zd=`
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
#endif`,$d=`#if defined( RE_IndirectDiffuse )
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
#endif`,t0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,e0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,n0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,i0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,s0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,r0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,o0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,a0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,c0=`#if defined( USE_POINTS_UV )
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
#endif`,l0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,h0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,u0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,f0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,A0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,d0=`#ifdef USE_MORPHTARGETS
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
#endif`,p0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,g0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,x0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,M0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,v0=`#ifdef USE_NORMALMAP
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
#endif`,y0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,w0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,C0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,I0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,S0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,b0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,T0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,R0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,D0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,L0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,P0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,U0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,F0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Q0=`float getShadowMask() {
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
}`,N0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,k0=`#ifdef USE_SKINNING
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
#endif`,z0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,G0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,H0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,V0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,W0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,q0=`#ifdef USE_TRANSMISSION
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
#endif`,X0=`#ifdef USE_TRANSMISSION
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
#endif`,Y0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,J0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Z0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$0=`uniform sampler2D t2D;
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
}`,tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ep=`#ifdef ENVMAP_TYPE_CUBE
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`#include <common>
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
}`,rp=`#if DEPTH_PACKING == 3200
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
}`,op=`#define DISTANCE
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
}`,ap=`#define DISTANCE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hp=`uniform float scale;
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
}`,up=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,Ap=`uniform vec3 diffuse;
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
}`,dp=`#define LAMBERT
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
}`,pp=`#define LAMBERT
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
}`,mp=`#define MATCAP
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
}`,gp=`#define MATCAP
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
}`,xp=`#define NORMAL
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
}`,Mp=`#define NORMAL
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
}`,Ep=`#define PHONG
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
}`,vp=`#define PHONG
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
}`,yp=`#define STANDARD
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
}`,_p=`#define STANDARD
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
}`,wp=`#define TOON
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
}`,Cp=`#define TOON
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
}`,Ip=`uniform float size;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,bp=`#include <common>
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
}`,Bp=`uniform vec3 color;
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
}`,Tp=`uniform float rotation;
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
}`,Rp=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:$A,alphahash_pars_fragment:td,alphamap_fragment:ed,alphamap_pars_fragment:nd,alphatest_fragment:id,alphatest_pars_fragment:sd,aomap_fragment:rd,aomap_pars_fragment:od,batching_pars_vertex:ad,batching_vertex:cd,begin_vertex:ld,beginnormal_vertex:hd,bsdfs:ud,iridescence_fragment:fd,bumpmap_pars_fragment:Ad,clipping_planes_fragment:dd,clipping_planes_pars_fragment:pd,clipping_planes_pars_vertex:md,clipping_planes_vertex:gd,color_fragment:xd,color_pars_fragment:Md,color_pars_vertex:Ed,color_vertex:vd,common:yd,cube_uv_reflection_fragment:_d,defaultnormal_vertex:wd,displacementmap_pars_vertex:Cd,displacementmap_vertex:Id,emissivemap_fragment:Sd,emissivemap_pars_fragment:bd,colorspace_fragment:Bd,colorspace_pars_fragment:Td,envmap_fragment:Rd,envmap_common_pars_fragment:Dd,envmap_pars_fragment:Ld,envmap_pars_vertex:Pd,envmap_physical_pars_fragment:Wd,envmap_vertex:Ud,fog_vertex:Fd,fog_pars_vertex:Qd,fog_fragment:Nd,fog_pars_fragment:kd,gradientmap_pars_fragment:zd,lightmap_pars_fragment:Od,lights_lambert_fragment:Gd,lights_lambert_pars_fragment:Hd,lights_pars_begin:Vd,lights_toon_fragment:qd,lights_toon_pars_fragment:Xd,lights_phong_fragment:Yd,lights_phong_pars_fragment:Jd,lights_physical_fragment:Kd,lights_physical_pars_fragment:jd,lights_fragment_begin:Zd,lights_fragment_maps:$d,lights_fragment_end:t0,logdepthbuf_fragment:e0,logdepthbuf_pars_fragment:n0,logdepthbuf_pars_vertex:i0,logdepthbuf_vertex:s0,map_fragment:r0,map_pars_fragment:o0,map_particle_fragment:a0,map_particle_pars_fragment:c0,metalnessmap_fragment:l0,metalnessmap_pars_fragment:h0,morphinstance_vertex:u0,morphcolor_vertex:f0,morphnormal_vertex:A0,morphtarget_pars_vertex:d0,morphtarget_vertex:p0,normal_fragment_begin:m0,normal_fragment_maps:g0,normal_pars_fragment:x0,normal_pars_vertex:M0,normal_vertex:E0,normalmap_pars_fragment:v0,clearcoat_normal_fragment_begin:y0,clearcoat_normal_fragment_maps:_0,clearcoat_pars_fragment:w0,iridescence_pars_fragment:C0,opaque_fragment:I0,packing:S0,premultiplied_alpha_fragment:b0,project_vertex:B0,dithering_fragment:T0,dithering_pars_fragment:R0,roughnessmap_fragment:D0,roughnessmap_pars_fragment:L0,shadowmap_pars_fragment:P0,shadowmap_pars_vertex:U0,shadowmap_vertex:F0,shadowmask_pars_fragment:Q0,skinbase_vertex:N0,skinning_pars_vertex:k0,skinning_vertex:z0,skinnormal_vertex:O0,specularmap_fragment:G0,specularmap_pars_fragment:H0,tonemapping_fragment:V0,tonemapping_pars_fragment:W0,transmission_fragment:q0,transmission_pars_fragment:X0,uv_pars_fragment:Y0,uv_pars_vertex:J0,uv_vertex:K0,worldpos_vertex:j0,background_vert:Z0,background_frag:$0,backgroundCube_vert:tp,backgroundCube_frag:ep,cube_vert:np,cube_frag:ip,depth_vert:sp,depth_frag:rp,distanceRGBA_vert:op,distanceRGBA_frag:ap,equirect_vert:cp,equirect_frag:lp,linedashed_vert:hp,linedashed_frag:up,meshbasic_vert:fp,meshbasic_frag:Ap,meshlambert_vert:dp,meshlambert_frag:pp,meshmatcap_vert:mp,meshmatcap_frag:gp,meshnormal_vert:xp,meshnormal_frag:Mp,meshphong_vert:Ep,meshphong_frag:vp,meshphysical_vert:yp,meshphysical_frag:_p,meshtoon_vert:wp,meshtoon_frag:Cp,points_vert:Ip,points_frag:Sp,shadow_vert:bp,shadow_frag:Bp,sprite_vert:Tp,sprite_frag:Rp},It={common:{diffuse:{value:new K(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new K(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new K(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},zn={basic:{uniforms:nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new K(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:nn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:nn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:nn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new K(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:nn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:nn([It.points,It.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:nn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:nn([It.common,It.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:nn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:nn([It.sprite,It.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:nn([It.common,It.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:nn([It.lights,It.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};zn.physical={uniforms:nn([zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const jr={r:0,b:0,g:0},Li=new qe,Dp=new $t;function Lp(s,t,e,n,i,r,o){const a=new K(0);let c=r===!0?0:1,l,h,f=null,d=0,u=null;function A(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function m(x){let M=!1;const E=A(x);E===null?g(a,c):E&&E.isColor&&(g(E,1),M=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(x,M){const E=A(M);E&&(E.isCubeTexture||E.mapping===Go)?(h===void 0&&(h=new Qt(new Kt(1,1,1),new Wn({name:"BackgroundCubeMaterial",uniforms:Gs(zn.backgroundCube.uniforms),vertexShader:zn.backgroundCube.vertexShader,fragmentShader:zn.backgroundCube.fragmentShader,side:Ze,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,v,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Li.copy(M.backgroundRotation),Li.x*=-1,Li.y*=-1,Li.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),h.material.uniforms.envMap.value=E,h.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Dp.makeRotationFromEuler(Li)),h.material.toneMapped=Ae.getTransfer(E.colorSpace)!==xe,(f!==E||d!==E.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,f=E,d=E.version,u=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Qt(new ze(2,2),new Wn({name:"BackgroundMaterial",uniforms:Gs(zn.background.uniforms),vertexShader:zn.background.vertexShader,fragmentShader:zn.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(E.colorSpace)!==xe,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(f!==E||d!==E.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,f=E,d=E.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function g(x,M){x.getRGB(jr,Ru(s)),n.buffers.color.setClear(jr.r,jr.g,jr.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),c=M,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,g(a,c)},render:m,addToRenderList:p}}function Pp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(y,b,S,D,k){let F=!1;const C=f(D,S,b);r!==C&&(r=C,l(r.object)),F=u(y,D,S,k),F&&A(y,D,S,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,E(y,b,S,D),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function f(y,b,S){const D=S.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let F=k[b.id];F===void 0&&(F={},k[b.id]=F);let C=F[D];return C===void 0&&(C=d(c()),F[D]=C),C}function d(y){const b=[],S=[],D=[];for(let k=0;k<e;k++)b[k]=0,S[k]=0,D[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:S,attributeDivisors:D,object:y,attributes:{},index:null}}function u(y,b,S,D){const k=r.attributes,F=b.attributes;let C=0;const G=S.getAttributes();for(const O in G)if(G[O].location>=0){const Y=k[O];let J=F[O];if(J===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(J=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(J=y.instanceColor)),Y===void 0||Y.attribute!==J||J&&Y.data!==J.data)return!0;C++}return r.attributesNum!==C||r.index!==D}function A(y,b,S,D){const k={},F=b.attributes;let C=0;const G=S.getAttributes();for(const O in G)if(G[O].location>=0){let Y=F[O];Y===void 0&&(O==="instanceMatrix"&&y.instanceMatrix&&(Y=y.instanceMatrix),O==="instanceColor"&&y.instanceColor&&(Y=y.instanceColor));const J={};J.attribute=Y,Y&&Y.data&&(J.data=Y.data),k[O]=J,C++}r.attributes=k,r.attributesNum=C,r.index=D}function m(){const y=r.newAttributes;for(let b=0,S=y.length;b<S;b++)y[b]=0}function p(y){g(y,0)}function g(y,b){const S=r.newAttributes,D=r.enabledAttributes,k=r.attributeDivisors;S[y]=1,D[y]===0&&(s.enableVertexAttribArray(y),D[y]=1),k[y]!==b&&(s.vertexAttribDivisor(y,b),k[y]=b)}function x(){const y=r.newAttributes,b=r.enabledAttributes;for(let S=0,D=b.length;S<D;S++)b[S]!==y[S]&&(s.disableVertexAttribArray(S),b[S]=0)}function M(y,b,S,D,k,F,C){C===!0?s.vertexAttribIPointer(y,b,S,k,F):s.vertexAttribPointer(y,b,S,D,k,F)}function E(y,b,S,D){m();const k=D.attributes,F=S.getAttributes(),C=b.defaultAttributeValues;for(const G in F){const O=F[G];if(O.location>=0){let X=k[G];if(X===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(X=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(X=y.instanceColor)),X!==void 0){const Y=X.normalized,J=X.itemSize,tt=t.get(X);if(tt===void 0)continue;const rt=tt.buffer,W=tt.type,et=tt.bytesPerElement,ot=W===s.INT||W===s.UNSIGNED_INT||X.gpuType===Gc;if(X.isInterleavedBufferAttribute){const ht=X.data,nt=ht.stride,xt=X.offset;if(ht.isInstancedInterleavedBuffer){for(let gt=0;gt<O.locationSize;gt++)g(O.location+gt,ht.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let gt=0;gt<O.locationSize;gt++)p(O.location+gt);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let gt=0;gt<O.locationSize;gt++)M(O.location+gt,J/O.locationSize,W,Y,nt*et,(xt+J/O.locationSize*gt)*et,ot)}else{if(X.isInstancedBufferAttribute){for(let ht=0;ht<O.locationSize;ht++)g(O.location+ht,X.meshPerAttribute);y.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ht=0;ht<O.locationSize;ht++)p(O.location+ht);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let ht=0;ht<O.locationSize;ht++)M(O.location+ht,J/O.locationSize,W,Y,J*et,J/O.locationSize*ht*et,ot)}}else if(C!==void 0){const Y=C[G];if(Y!==void 0)switch(Y.length){case 2:s.vertexAttrib2fv(O.location,Y);break;case 3:s.vertexAttrib3fv(O.location,Y);break;case 4:s.vertexAttrib4fv(O.location,Y);break;default:s.vertexAttrib1fv(O.location,Y)}}}}x()}function w(){B();for(const y in n){const b=n[y];for(const S in b){const D=b[S];for(const k in D)h(D[k].object),delete D[k];delete b[S]}delete n[y]}}function v(y){if(n[y.id]===void 0)return;const b=n[y.id];for(const S in b){const D=b[S];for(const k in D)h(D[k].object),delete D[k];delete b[S]}delete n[y.id]}function I(y){for(const b in n){const S=n[b];if(S[y.id]===void 0)continue;const D=S[y.id];for(const k in D)h(D[k].object),delete D[k];delete S[y.id]}}function B(){_(),o=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:B,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:v,releaseStatesOfProgram:I,initAttributes:m,enableAttribute:p,disableUnusedAttributes:x}}function Up(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(s.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let A=0;A<f;A++)u+=h[A];e.update(u,n,1)}function c(l,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let A=0;A<l.length;A++)o(l[A],h[A],d[A]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let A=0;for(let m=0;m<f;m++)A+=h[m]*d[m];e.update(A,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Fp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const I=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(I){return!(I!==Ve&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(I){const B=I===Un&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Qe&&n.convert(I)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==ln&&!B)}function c(I){if(I==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),E=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=A>0,v=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:A,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:E,vertexTextures:w,maxSamples:v}}function Qp(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Ni,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const A=f.clippingPlanes,m=f.clipIntersection,p=f.clipShadows,g=s.get(f);if(!i||A===null||A.length===0||r&&!p)r?h(null):l();else{const x=r?0:n,M=x*4;let E=g.clippingState||null;c.value=E,E=h(A,d,M,u);for(let w=0;w!==M;++w)E[w]=e[w];g.clippingState=E,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,A){const m=f!==null?f.length:0;let p=null;if(m!==0){if(p=c.value,A!==!0||p===null){const g=u+m*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<g)&&(p=new Float32Array(g));for(let M=0,E=u;M!==m;++M,E+=4)o.copy(f[M]).applyMatrix4(x,a),o.normal.toArray(p,E),p[E+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}function Np(s){let t=new WeakMap;function e(o,a){return a===ac?o.mapping=qi:a===cc&&(o.mapping=Qs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ac||a===cc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new JA(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Uu extends Du{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const bs=4,Yl=[.125,.215,.35,.446,.526,.582],Oi=20,va=new Uu,Jl=new K;let ya=null,_a=0,wa=0,Ca=!1;const ki=(1+Math.sqrt(5))/2,vs=1/ki,Kl=[new N(-ki,vs,0),new N(ki,vs,0),new N(-vs,0,ki),new N(vs,0,ki),new N(0,ki,-vs),new N(0,ki,vs),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class bc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ya=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$l(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ya,_a,wa),this._renderer.xr.enabled=Ca,t.scissorTest=!1,Zr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ya=this._renderer.getRenderTarget(),_a=this._renderer.getActiveCubeFace(),wa=this._renderer.getActiveMipmapLevel(),Ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:En,minFilter:En,generateMipmaps:!1,type:Un,format:Ve,colorSpace:ts,depthBuffer:!1},i=jl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kp(r)),this._blurMaterial=zp(r,t,e)}return i}_compileMaterial(t){const e=new Qt(this._lodPlanes[0],t);this._renderer.compile(e,va)}_sceneToCubeUV(t,e,n,i){const a=new un(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(Jl),h.toneMapping=vi,h.autoClear=!1;const u=new ke({name:"PMREM.Background",side:Ze,depthWrite:!1,depthTest:!1}),A=new Qt(new Kt,u);let m=!1;const p=t.background;p?p.isColor&&(u.color.copy(p),t.background=null,m=!0):(u.color.copy(Jl),m=!0);for(let g=0;g<6;g++){const x=g%3;x===0?(a.up.set(0,c[g],0),a.lookAt(l[g],0,0)):x===1?(a.up.set(0,0,c[g]),a.lookAt(0,l[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,l[g]));const M=this._cubeSize;Zr(i,x*M,g>2?M:0,M,M),h.setRenderTarget(i),m&&h.render(A,a),h.render(t,a)}A.geometry.dispose(),A.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===qi||t.mapping===Qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=$l()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Qt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Zr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,va)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Kl[(i-r-1)%Kl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new Qt(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,A=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Oi-1),m=r/A,p=isFinite(r)?1+Math.floor(h*m):Oi;p>Oi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Oi}`);const g=[];let x=0;for(let I=0;I<Oi;++I){const B=I/m,_=Math.exp(-B*B/2);g.push(_),I===0?x+=_:I<p&&(x+=2*_)}for(let I=0;I<g.length;I++)g[I]=g[I]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=A,d.mipInt.value=M-n;const E=this._sizeLods[i],w=3*E*(i>M-bs?i-M+bs:0),v=4*(this._cubeSize-E);Zr(e,w,v,3*E,2*E),c.setRenderTarget(e),c.render(f,va)}}function kp(s){const t=[],e=[],n=[];let i=s;const r=s-bs+1+Yl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-bs?c=Yl[o-s+bs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,A=6,m=3,p=2,g=1,x=new Float32Array(m*A*u),M=new Float32Array(p*A*u),E=new Float32Array(g*A*u);for(let v=0;v<u;v++){const I=v%3*2/3-1,B=v>2?0:-1,_=[I,B,0,I+2/3,B,0,I+2/3,B+1,0,I,B,0,I+2/3,B+1,0,I,B+1,0];x.set(_,m*A*v),M.set(d,p*A*v);const y=[v,v,v,v,v,v];E.set(y,g*A*v)}const w=new re;w.setAttribute("position",new ie(x,m)),w.setAttribute("uv",new ie(M,p)),w.setAttribute("faceIndex",new ie(E,g)),t.push(w),i>bs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function jl(s,t,e){const n=new Yi(s,t,e);return n.texture.mapping=Go,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Zr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function zp(s,t,e){const n=new Float32Array(Oi),i=new N(0,1,0);return new Wn({name:"SphericalGaussianBlur",defines:{n:Oi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Zl(){return new Wn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function $l(){return new Wn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function Op(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ac||c===cc,h=c===qi||c===Qs;if(l||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new bc(s)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new bc(s)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Gp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&cr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Hp(s,t,e,n){const i={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const A in d.attributes)t.remove(d.attributes[A]);for(const A in d.morphAttributes){const m=d.morphAttributes[A];for(let p=0,g=m.length;p<g;p++)t.remove(m[p])}d.removeEventListener("dispose",o),delete i[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const A in d)t.update(d[A],s.ARRAY_BUFFER);const u=f.morphAttributes;for(const A in u){const m=u[A];for(let p=0,g=m.length;p<g;p++)t.update(m[p],s.ARRAY_BUFFER)}}function l(f){const d=[],u=f.index,A=f.attributes.position;let m=0;if(u!==null){const x=u.array;m=u.version;for(let M=0,E=x.length;M<E;M+=3){const w=x[M+0],v=x[M+1],I=x[M+2];d.push(w,v,v,I,I,w)}}else if(A!==void 0){const x=A.array;m=A.version;for(let M=0,E=x.length/3-1;M<E;M+=3){const w=M+0,v=M+1,I=M+2;d.push(w,v,v,I,I,w)}}else return;const p=new(wu(d)?Tu:Bu)(d,1);p.version=m;const g=r.get(f);g&&t.remove(g),r.set(f,p)}function h(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function Vp(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function l(d,u,A){A!==0&&(s.drawElementsInstanced(n,u,r,d*o,A),e.update(u,n,A))}function h(d,u,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,A);let p=0;for(let g=0;g<A;g++)p+=u[g];e.update(p,n,1)}function f(d,u,A,m){if(A===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)l(d[g]/o,u[g],m[g]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,m,0,A);let g=0;for(let x=0;x<A;x++)g+=u[x]*m[x];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Wp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function qp(s,t,e){const n=new WeakMap,i=new Ee;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let _=function(){I.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();const u=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;u===!0&&(M=1),A===!0&&(M=2),m===!0&&(M=3);let E=a.attributes.position.count*M,w=1;E>t.maxTextureSize&&(w=Math.ceil(E/t.maxTextureSize),E=t.maxTextureSize);const v=new Float32Array(E*w*4*f),I=new Jc(v,E,w,f);I.type=ln,I.needsUpdate=!0;const B=M*4;for(let y=0;y<f;y++){const b=p[y],S=g[y],D=x[y],k=E*w*4*y;for(let F=0;F<b.count;F++){const C=F*B;u===!0&&(i.fromBufferAttribute(b,F),v[k+C+0]=i.x,v[k+C+1]=i.y,v[k+C+2]=i.z,v[k+C+3]=0),A===!0&&(i.fromBufferAttribute(S,F),v[k+C+4]=i.x,v[k+C+5]=i.y,v[k+C+6]=i.z,v[k+C+7]=0),m===!0&&(i.fromBufferAttribute(D,F),v[k+C+8]=i.x,v[k+C+9]=i.y,v[k+C+10]=i.z,v[k+C+11]=D.itemSize===4?i.w:1)}}d={count:f,texture:I,size:new At(E,w)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];const A=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",A),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Xp(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Fu extends We{constructor(t,e,n,i,r,o,a,c,l,h=Ds){if(h!==Ds&&h!==zs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ds&&(n=Xi),n===void 0&&h===zs&&(n=ks),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:yn,this.minFilter=c!==void 0?c:yn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Qu=new We,th=new Fu(1,1),Nu=new Jc,ku=new Iu,zu=new Lu,eh=[],nh=[],ih=new Float32Array(16),sh=new Float32Array(9),rh=new Float32Array(4);function Xs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=eh[i];if(r===void 0&&(r=new Float32Array(i),eh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Ue(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Wo(s,t){let e=nh[t];e===void 0&&(e=new Int32Array(t),nh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Yp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2fv(this.addr,t),Ue(e,t)}}function Kp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;s.uniform3fv(this.addr,t),Ue(e,t)}}function jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4fv(this.addr,t),Ue(e,t)}}function Zp(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Pe(e,n))return;rh.set(n),s.uniformMatrix2fv(this.addr,!1,rh),Ue(e,n)}}function $p(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Pe(e,n))return;sh.set(n),s.uniformMatrix3fv(this.addr,!1,sh),Ue(e,n)}}function tm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Pe(e,n))return;ih.set(n),s.uniformMatrix4fv(this.addr,!1,ih),Ue(e,n)}}function em(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function nm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2iv(this.addr,t),Ue(e,t)}}function im(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3iv(this.addr,t),Ue(e,t)}}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4iv(this.addr,t),Ue(e,t)}}function rm(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;s.uniform2uiv(this.addr,t),Ue(e,t)}}function am(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;s.uniform3uiv(this.addr,t),Ue(e,t)}}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;s.uniform4uiv(this.addr,t),Ue(e,t)}}function lm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(th.compareFunction=_u,r=th):r=Qu,e.setTexture2D(t||r,i)}function hm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||ku,i)}function um(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||zu,i)}function fm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Nu,i)}function Am(s){switch(s){case 5126:return Yp;case 35664:return Jp;case 35665:return Kp;case 35666:return jp;case 35674:return Zp;case 35675:return $p;case 35676:return tm;case 5124:case 35670:return em;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return sm;case 5125:return rm;case 36294:return om;case 36295:return am;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return hm;case 35680:case 36300:case 36308:case 36293:return um;case 36289:case 36303:case 36311:case 36292:return fm}}function dm(s,t){s.uniform1fv(this.addr,t)}function pm(s,t){const e=Xs(t,this.size,2);s.uniform2fv(this.addr,e)}function mm(s,t){const e=Xs(t,this.size,3);s.uniform3fv(this.addr,e)}function gm(s,t){const e=Xs(t,this.size,4);s.uniform4fv(this.addr,e)}function xm(s,t){const e=Xs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Mm(s,t){const e=Xs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Em(s,t){const e=Xs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function vm(s,t){s.uniform1iv(this.addr,t)}function ym(s,t){s.uniform2iv(this.addr,t)}function _m(s,t){s.uniform3iv(this.addr,t)}function wm(s,t){s.uniform4iv(this.addr,t)}function Cm(s,t){s.uniform1uiv(this.addr,t)}function Im(s,t){s.uniform2uiv(this.addr,t)}function Sm(s,t){s.uniform3uiv(this.addr,t)}function bm(s,t){s.uniform4uiv(this.addr,t)}function Bm(s,t,e){const n=this.cache,i=t.length,r=Wo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Qu,r[o])}function Tm(s,t,e){const n=this.cache,i=t.length,r=Wo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||ku,r[o])}function Rm(s,t,e){const n=this.cache,i=t.length,r=Wo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||zu,r[o])}function Dm(s,t,e){const n=this.cache,i=t.length,r=Wo(e,i);Pe(n,r)||(s.uniform1iv(this.addr,r),Ue(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Nu,r[o])}function Lm(s){switch(s){case 5126:return dm;case 35664:return pm;case 35665:return mm;case 35666:return gm;case 35674:return xm;case 35675:return Mm;case 35676:return Em;case 5124:case 35670:return vm;case 35667:case 35671:return ym;case 35668:case 35672:return _m;case 35669:case 35673:return wm;case 5125:return Cm;case 36294:return Im;case 36295:return Sm;case 36296:return bm;case 35678:case 36198:case 36298:case 36306:case 35682:return Bm;case 35679:case 36299:case 36307:return Tm;case 35680:case 36300:case 36308:case 36293:return Rm;case 36289:case 36303:case 36311:case 36292:return Dm}}class Pm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}}class Um{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lm(e.type)}}class Fm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Ia=/(\w+)(\])?(\[|\.)?/g;function oh(s,t){s.seq.push(t),s.map[t.id]=t}function Qm(s,t,e){const n=s.name,i=n.length;for(Ia.lastIndex=0;;){const r=Ia.exec(n),o=Ia.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){oh(e,l===void 0?new Pm(a,s,t):new Um(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Fm(a),oh(e,f)),e=f}}}class Eo{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);Qm(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function ah(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Nm=37297;let km=0;function zm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const ch=new Jt;function Om(s){Ae._getMatrix(ch,Ae.workingColorSpace,s);const t=`mat3( ${ch.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(s)){case Vo:return[t,"LinearTransferOETF"];case xe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function lh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+zm(s.getShaderSource(t),o)}else return i}function Gm(s,t){const e=Om(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Hm(s,t){let e;switch(t){case Xf:e="Linear";break;case Yf:e="Reinhard";break;case Jf:e="Cineon";break;case Au:e="ACESFilmic";break;case jf:e="AgX";break;case Zf:e="Neutral";break;case Kf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const $r=new N;function Vm(){Ae.getLuminanceCoefficients($r);const s=$r.x.toFixed(4),t=$r.y.toFixed(4),e=$r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Wm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lr).join(`
`)}function qm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function lr(s){return s!==""}function hh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function uh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ym=/^[ \t]*#include +<([\w\d./]+)>/gm;function Bc(s){return s.replace(Ym,Km)}const Jm=new Map;function Km(s,t){let e=Zt[t];if(e===void 0){const n=Jm.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Bc(e)}const jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function fh(s){return s.replace(jm,Zm)}function Zm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Ah(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function $m(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===uu?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===fu?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function tg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case qi:case Qs:t="ENVMAP_TYPE_CUBE";break;case Go:t="ENVMAP_TYPE_CUBE_UV";break}return t}function eg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Qs&&(t="ENVMAP_MODE_REFRACTION"),t}function ng(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Oo:t="ENVMAP_BLENDING_MULTIPLY";break;case Wf:t="ENVMAP_BLENDING_MIX";break;case qf:t="ENVMAP_BLENDING_ADD";break}return t}function ig(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function sg(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=$m(e),l=tg(e),h=eg(e),f=ng(e),d=ig(e),u=Wm(e),A=qm(r),m=i.createProgram();let p,g,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(lr).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(lr).join(`
`),g.length>0&&(g+=`
`)):(p=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lr).join(`
`),g=[Ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==vi?Hm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Gm("linearToOutputTexel",e.outputColorSpace),Vm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(lr).join(`
`)),o=Bc(o),o=hh(o,e),o=uh(o,e),a=Bc(a),a=hh(a,e),a=uh(a,e),o=fh(o),a=fh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===Il?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Il?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const M=x+p+o,E=x+g+a,w=ah(i,i.VERTEX_SHADER,M),v=ah(i,i.FRAGMENT_SHADER,E);i.attachShader(m,w),i.attachShader(m,v),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function I(b){if(s.debug.checkShaderErrors){const S=i.getProgramInfoLog(m).trim(),D=i.getShaderInfoLog(w).trim(),k=i.getShaderInfoLog(v).trim();let F=!0,C=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(F=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,v);else{const G=lh(i,w,"vertex"),O=lh(i,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+S+`
`+G+`
`+O)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(D===""||k==="")&&(C=!1);C&&(b.diagnostics={runnable:F,programLog:S,vertexShader:{log:D,prefix:p},fragmentShader:{log:k,prefix:g}})}i.deleteShader(w),i.deleteShader(v),B=new Eo(i,m),_=Xm(i,m)}let B;this.getUniforms=function(){return B===void 0&&I(this),B};let _;this.getAttributes=function(){return _===void 0&&I(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(m,Nm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=km++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=v,this}let rg=0;class og{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new ag(t),e.set(t,n)),n}}class ag{constructor(t){this.id=rg++,this.code=t,this.usedTimes=0}}function cg(s,t,e,n,i,r,o){const a=new Su,c=new og,l=new Set,h=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures;let u=i.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,y,b,S,D){const k=S.fog,F=D.geometry,C=_.isMeshStandardMaterial?S.environment:null,G=(_.isMeshStandardMaterial?e:t).get(_.envMap||C),O=G&&G.mapping===Go?G.image.height:null,X=A[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const Y=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,J=Y!==void 0?Y.length:0;let tt=0;F.morphAttributes.position!==void 0&&(tt=1),F.morphAttributes.normal!==void 0&&(tt=2),F.morphAttributes.color!==void 0&&(tt=3);let rt,W,et,ot;if(X){const le=zn[X];rt=le.vertexShader,W=le.fragmentShader}else rt=_.vertexShader,W=_.fragmentShader,c.update(_),et=c.getVertexShaderID(_),ot=c.getFragmentShaderID(_);const ht=s.getRenderTarget(),nt=s.state.buffers.depth.getReversed(),xt=D.isInstancedMesh===!0,gt=D.isBatchedMesh===!0,dt=!!_.map,j=!!_.matcap,ft=!!G,Q=!!_.aoMap,wt=!!_.lightMap,lt=!!_.bumpMap,vt=!!_.normalMap,Mt=!!_.displacementMap,Nt=!!_.emissiveMap,St=!!_.metalnessMap,P=!!_.roughnessMap,T=_.anisotropy>0,q=_.clearcoat>0,it=_.dispersion>0,ut=_.iridescence>0,st=_.sheen>0,Ut=_.transmission>0,Ct=T&&!!_.anisotropyMap,Dt=q&&!!_.clearcoatMap,te=q&&!!_.clearcoatNormalMap,pt=q&&!!_.clearcoatRoughnessMap,Pt=ut&&!!_.iridescenceMap,zt=ut&&!!_.iridescenceThicknessMap,Ht=st&&!!_.sheenColorMap,Lt=st&&!!_.sheenRoughnessMap,ee=!!_.specularMap,qt=!!_.specularColorMap,he=!!_.specularIntensityMap,H=Ut&&!!_.transmissionMap,yt=Ut&&!!_.thicknessMap,Z=!!_.gradientMap,at=!!_.alphaMap,Bt=_.alphaTest>0,Tt=!!_.alphaHash,Vt=!!_.extensions;let _e=vi;_.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(_e=s.toneMapping);const Ie={shaderID:X,shaderType:_.type,shaderName:_.name,vertexShader:rt,fragmentShader:W,defines:_.defines,customVertexShaderID:et,customFragmentShaderID:ot,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:gt,batchingColor:gt&&D._colorsTexture!==null,instancing:xt,instancingColor:xt&&D.instanceColor!==null,instancingMorph:xt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:ts,alphaToCoverage:!!_.alphaToCoverage,map:dt,matcap:j,envMap:ft,envMapMode:ft&&G.mapping,envMapCubeUVHeight:O,aoMap:Q,lightMap:wt,bumpMap:lt,normalMap:vt,displacementMap:d&&Mt,emissiveMap:Nt,normalMapObjectSpace:vt&&_.normalMapType===nA,normalMapTangentSpace:vt&&_.normalMapType===Ho,metalnessMap:St,roughnessMap:P,anisotropy:T,anisotropyMap:Ct,clearcoat:q,clearcoatMap:Dt,clearcoatNormalMap:te,clearcoatRoughnessMap:pt,dispersion:it,iridescence:ut,iridescenceMap:Pt,iridescenceThicknessMap:zt,sheen:st,sheenColorMap:Ht,sheenRoughnessMap:Lt,specularMap:ee,specularColorMap:qt,specularIntensityMap:he,transmission:Ut,transmissionMap:H,thicknessMap:yt,gradientMap:Z,opaque:_.transparent===!1&&_.blending===Rs&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:Bt,alphaHash:Tt,combine:_.combine,mapUv:dt&&m(_.map.channel),aoMapUv:Q&&m(_.aoMap.channel),lightMapUv:wt&&m(_.lightMap.channel),bumpMapUv:lt&&m(_.bumpMap.channel),normalMapUv:vt&&m(_.normalMap.channel),displacementMapUv:Mt&&m(_.displacementMap.channel),emissiveMapUv:Nt&&m(_.emissiveMap.channel),metalnessMapUv:St&&m(_.metalnessMap.channel),roughnessMapUv:P&&m(_.roughnessMap.channel),anisotropyMapUv:Ct&&m(_.anisotropyMap.channel),clearcoatMapUv:Dt&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:te&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&m(_.sheenRoughnessMap.channel),specularMapUv:ee&&m(_.specularMap.channel),specularColorMapUv:qt&&m(_.specularColorMap.channel),specularIntensityMapUv:he&&m(_.specularIntensityMap.channel),transmissionMapUv:H&&m(_.transmissionMap.channel),thicknessMapUv:yt&&m(_.thicknessMap.channel),alphaMapUv:at&&m(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(vt||T),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(dt||at),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:nt,skinning:D.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:tt,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&b.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:dt&&_.map.isVideoTexture===!0&&Ae.getTransfer(_.map.colorSpace)===xe,decodeVideoTextureEmissive:Nt&&_.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(_.emissiveMap.colorSpace)===xe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===cn,flipSided:_.side===Ze,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Vt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Vt&&_.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function g(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const b in _.defines)y.push(b),y.push(_.defines[b]);return _.isRawShaderMaterial===!1&&(x(y,_),M(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function x(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function M(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function E(_){const y=A[_.type];let b;if(y){const S=zn[y];b=WA.clone(S.uniforms)}else b=_.uniforms;return b}function w(_,y){let b;for(let S=0,D=h.length;S<D;S++){const k=h[S];if(k.cacheKey===y){b=k,++b.usedTimes;break}}return b===void 0&&(b=new sg(s,y,_,r),h.push(b)),b}function v(_){if(--_.usedTimes===0){const y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function I(_){c.remove(_)}function B(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:E,acquireProgram:w,releaseProgram:v,releaseShaderCache:I,programs:h,dispose:B}}function lg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function hg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function dh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function ph(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,u,A,m,p){let g=s[t];return g===void 0?(g={id:f.id,object:f,geometry:d,material:u,groupOrder:A,renderOrder:f.renderOrder,z:m,group:p},s[t]=g):(g.id=f.id,g.object=f,g.geometry=d,g.material=u,g.groupOrder=A,g.renderOrder=f.renderOrder,g.z=m,g.group=p),t++,g}function a(f,d,u,A,m,p){const g=o(f,d,u,A,m,p);u.transmission>0?n.push(g):u.transparent===!0?i.push(g):e.push(g)}function c(f,d,u,A,m,p){const g=o(f,d,u,A,m,p);u.transmission>0?n.unshift(g):u.transparent===!0?i.unshift(g):e.unshift(g)}function l(f,d){e.length>1&&e.sort(f||hg),n.length>1&&n.sort(d||dh),i.length>1&&i.sort(d||dh)}function h(){for(let f=t,d=s.length;f<d;f++){const u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function ug(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new ph,s.set(n,[o])):i>=r.length?(o=new ph,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function fg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new K};break;case"SpotLight":e={position:new N,direction:new N,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new K,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new K,groundColor:new K};break;case"RectAreaLight":e={color:new K,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function Ag(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let dg=0;function pg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function mg(s){const t=new fg,e=Ag(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,r=new $t,o=new $t;function a(l){let h=0,f=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let u=0,A=0,m=0,p=0,g=0,x=0,M=0,E=0,w=0,v=0,I=0;l.sort(pg);for(let _=0,y=l.length;_<y;_++){const b=l[_],S=b.color,D=b.intensity,k=b.distance,F=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)h+=S.r*D,f+=S.g*D,d+=S.b*D;else if(b.isLightProbe){for(let C=0;C<9;C++)n.probe[C].addScaledVector(b.sh.coefficients[C],D);I++}else if(b.isDirectionalLight){const C=t.get(b);if(C.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){const G=b.shadow,O=e.get(b);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.directionalShadow[u]=O,n.directionalShadowMap[u]=F,n.directionalShadowMatrix[u]=b.shadow.matrix,x++}n.directional[u]=C,u++}else if(b.isSpotLight){const C=t.get(b);C.position.setFromMatrixPosition(b.matrixWorld),C.color.copy(S).multiplyScalar(D),C.distance=k,C.coneCos=Math.cos(b.angle),C.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),C.decay=b.decay,n.spot[m]=C;const G=b.shadow;if(b.map&&(n.spotLightMap[w]=b.map,w++,G.updateMatrices(b),b.castShadow&&v++),n.spotLightMatrix[m]=G.matrix,b.castShadow){const O=e.get(b);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,n.spotShadow[m]=O,n.spotShadowMap[m]=F,E++}m++}else if(b.isRectAreaLight){const C=t.get(b);C.color.copy(S).multiplyScalar(D),C.halfWidth.set(b.width*.5,0,0),C.halfHeight.set(0,b.height*.5,0),n.rectArea[p]=C,p++}else if(b.isPointLight){const C=t.get(b);if(C.color.copy(b.color).multiplyScalar(b.intensity),C.distance=b.distance,C.decay=b.decay,b.castShadow){const G=b.shadow,O=e.get(b);O.shadowIntensity=G.intensity,O.shadowBias=G.bias,O.shadowNormalBias=G.normalBias,O.shadowRadius=G.radius,O.shadowMapSize=G.mapSize,O.shadowCameraNear=G.camera.near,O.shadowCameraFar=G.camera.far,n.pointShadow[A]=O,n.pointShadowMap[A]=F,n.pointShadowMatrix[A]=b.shadow.matrix,M++}n.point[A]=C,A++}else if(b.isHemisphereLight){const C=t.get(b);C.skyColor.copy(b.color).multiplyScalar(D),C.groundColor.copy(b.groundColor).multiplyScalar(D),n.hemi[g]=C,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const B=n.hash;(B.directionalLength!==u||B.pointLength!==A||B.spotLength!==m||B.rectAreaLength!==p||B.hemiLength!==g||B.numDirectionalShadows!==x||B.numPointShadows!==M||B.numSpotShadows!==E||B.numSpotMaps!==w||B.numLightProbes!==I)&&(n.directional.length=u,n.spot.length=m,n.rectArea.length=p,n.point.length=A,n.hemi.length=g,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=E,n.spotShadowMap.length=E,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=E+w-v,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=I,B.directionalLength=u,B.pointLength=A,B.spotLength=m,B.rectAreaLength=p,B.hemiLength=g,B.numDirectionalShadows=x,B.numPointShadows=M,B.numSpotShadows=E,B.numSpotMaps=w,B.numLightProbes=I,n.version=dg++)}function c(l,h){let f=0,d=0,u=0,A=0,m=0;const p=h.matrixWorldInverse;for(let g=0,x=l.length;g<x;g++){const M=l[g];if(M.isDirectionalLight){const E=n.directional[f];E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),f++}else if(M.isSpotLight){const E=n.spot[u];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(i),E.direction.transformDirection(p),u++}else if(M.isRectAreaLight){const E=n.rectArea[A];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),A++}else if(M.isPointLight){const E=n.point[d];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const E=n.hemi[m];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function mh(s){const t=new mg(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function gg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new mh(s),t.set(i,[a])):r>=o.length?(a=new mh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class xg extends ai{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=tA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Mg extends ai{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vg=`uniform sampler2D shadow_pass;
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
}`;function yg(s,t,e){let n=new jc;const i=new At,r=new At,o=new Ee,a=new xg({depthPacking:eA}),c=new Mg,l={},h=e.maxTextureSize,f={[_i]:Ze,[Ze]:_i,[cn]:cn},d=new Wn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Eg,fragmentShader:vg}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const A=new re;A.setAttribute("position",new ie(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Qt(A,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uu;let g=this.type;this.render=function(v,I,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;const _=s.getRenderTarget(),y=s.getActiveCubeFace(),b=s.getActiveMipmapLevel(),S=s.state;S.setBlending(Ei),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);const D=g!==ei&&this.type===ei,k=g===ei&&this.type!==ei;for(let F=0,C=v.length;F<C;F++){const G=v[F],O=G.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);const X=O.getFrameExtents();if(i.multiply(X),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/X.x),i.x=r.x*X.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/X.y),i.y=r.y*X.y,O.mapSize.y=r.y)),O.map===null||D===!0||k===!0){const J=this.type!==ei?{minFilter:yn,magFilter:yn}:{};O.map!==null&&O.map.dispose(),O.map=new Yi(i.x,i.y,J),O.map.texture.name=G.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();const Y=O.getViewportCount();for(let J=0;J<Y;J++){const tt=O.getViewport(J);o.set(r.x*tt.x,r.y*tt.y,r.x*tt.z,r.y*tt.w),S.viewport(o),O.updateMatrices(G,J),n=O.getFrustum(),E(I,B,O.camera,G,this.type)}O.isPointLightShadow!==!0&&this.type===ei&&x(O,B),O.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(_,y,b)};function x(v,I){const B=t.update(m);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new Yi(i.x,i.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(I,null,B,d,m,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(I,null,B,u,m,null)}function M(v,I,B,_){let y=null;const b=B.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(b!==void 0)y=b;else if(y=B.isPointLight===!0?c:a,s.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){const S=y.uuid,D=I.uuid;let k=l[S];k===void 0&&(k={},l[S]=k);let F=k[D];F===void 0&&(F=y.clone(),k[D]=F,I.addEventListener("dispose",w)),y=F}if(y.visible=I.visible,y.wireframe=I.wireframe,_===ei?y.side=I.shadowSide!==null?I.shadowSide:I.side:y.side=I.shadowSide!==null?I.shadowSide:f[I.side],y.alphaMap=I.alphaMap,y.alphaTest=I.alphaTest,y.map=I.map,y.clipShadows=I.clipShadows,y.clippingPlanes=I.clippingPlanes,y.clipIntersection=I.clipIntersection,y.displacementMap=I.displacementMap,y.displacementScale=I.displacementScale,y.displacementBias=I.displacementBias,y.wireframeLinewidth=I.wireframeLinewidth,y.linewidth=I.linewidth,B.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const S=s.properties.get(y);S.light=B}return y}function E(v,I,B,_,y){if(v.visible===!1)return;if(v.layers.test(I.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&y===ei)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,v.matrixWorld);const D=t.update(v),k=v.material;if(Array.isArray(k)){const F=D.groups;for(let C=0,G=F.length;C<G;C++){const O=F[C],X=k[O.materialIndex];if(X&&X.visible){const Y=M(v,X,_,y);v.onBeforeShadow(s,v,I,B,D,Y,O),s.renderBufferDirect(B,null,D,Y,v,O),v.onAfterShadow(s,v,I,B,D,Y,O)}}}else if(k.visible){const F=M(v,k,_,y);v.onBeforeShadow(s,v,I,B,D,F,null),s.renderBufferDirect(B,null,D,F,v,null),v.onAfterShadow(s,v,I,B,D,F,null)}}const S=v.children;for(let D=0,k=S.length;D<k;D++)E(S[D],I,B,_,y)}function w(v){v.target.removeEventListener("dispose",w);for(const B in l){const _=l[B],y=v.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}const _g={[tc]:ec,[nc]:rc,[ic]:oc,[Fs]:sc,[ec]:tc,[rc]:nc,[oc]:ic,[sc]:Fs};function wg(s,t){function e(){let H=!1;const yt=new Ee;let Z=null;const at=new Ee(0,0,0,0);return{setMask:function(Bt){Z!==Bt&&!H&&(s.colorMask(Bt,Bt,Bt,Bt),Z=Bt)},setLocked:function(Bt){H=Bt},setClear:function(Bt,Tt,Vt,_e,Ie){Ie===!0&&(Bt*=_e,Tt*=_e,Vt*=_e),yt.set(Bt,Tt,Vt,_e),at.equals(yt)===!1&&(s.clearColor(Bt,Tt,Vt,_e),at.copy(yt))},reset:function(){H=!1,Z=null,at.set(-1,0,0,0)}}}function n(){let H=!1,yt=!1,Z=null,at=null,Bt=null;return{setReversed:function(Tt){if(yt!==Tt){const Vt=t.get("EXT_clip_control");yt?Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.ZERO_TO_ONE_EXT):Vt.clipControlEXT(Vt.LOWER_LEFT_EXT,Vt.NEGATIVE_ONE_TO_ONE_EXT);const _e=Bt;Bt=null,this.setClear(_e)}yt=Tt},getReversed:function(){return yt},setTest:function(Tt){Tt?ht(s.DEPTH_TEST):nt(s.DEPTH_TEST)},setMask:function(Tt){Z!==Tt&&!H&&(s.depthMask(Tt),Z=Tt)},setFunc:function(Tt){if(yt&&(Tt=_g[Tt]),at!==Tt){switch(Tt){case tc:s.depthFunc(s.NEVER);break;case ec:s.depthFunc(s.ALWAYS);break;case nc:s.depthFunc(s.LESS);break;case Fs:s.depthFunc(s.LEQUAL);break;case ic:s.depthFunc(s.EQUAL);break;case sc:s.depthFunc(s.GEQUAL);break;case rc:s.depthFunc(s.GREATER);break;case oc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}at=Tt}},setLocked:function(Tt){H=Tt},setClear:function(Tt){Bt!==Tt&&(yt&&(Tt=1-Tt),s.clearDepth(Tt),Bt=Tt)},reset:function(){H=!1,Z=null,at=null,Bt=null,yt=!1}}}function i(){let H=!1,yt=null,Z=null,at=null,Bt=null,Tt=null,Vt=null,_e=null,Ie=null;return{setTest:function(le){H||(le?ht(s.STENCIL_TEST):nt(s.STENCIL_TEST))},setMask:function(le){yt!==le&&!H&&(s.stencilMask(le),yt=le)},setFunc:function(le,Oe,fn){(Z!==le||at!==Oe||Bt!==fn)&&(s.stencilFunc(le,Oe,fn),Z=le,at=Oe,Bt=fn)},setOp:function(le,Oe,fn){(Tt!==le||Vt!==Oe||_e!==fn)&&(s.stencilOp(le,Oe,fn),Tt=le,Vt=Oe,_e=fn)},setLocked:function(le){H=le},setClear:function(le){Ie!==le&&(s.clearStencil(le),Ie=le)},reset:function(){H=!1,yt=null,Z=null,at=null,Bt=null,Tt=null,Vt=null,_e=null,Ie=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,u=[],A=null,m=!1,p=null,g=null,x=null,M=null,E=null,w=null,v=null,I=new K(0,0,0),B=0,_=!1,y=null,b=null,S=null,D=null,k=null;const F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let C=!1,G=0;const O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(O)[1]),C=G>=1):O.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),C=G>=2);let X=null,Y={};const J=s.getParameter(s.SCISSOR_BOX),tt=s.getParameter(s.VIEWPORT),rt=new Ee().fromArray(J),W=new Ee().fromArray(tt);function et(H,yt,Z,at){const Bt=new Uint8Array(4),Tt=s.createTexture();s.bindTexture(H,Tt),s.texParameteri(H,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(H,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Vt=0;Vt<Z;Vt++)H===s.TEXTURE_3D||H===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,at,0,s.RGBA,s.UNSIGNED_BYTE,Bt):s.texImage2D(yt+Vt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Bt);return Tt}const ot={};ot[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(Fs),lt(!1),vt(vl),ht(s.CULL_FACE),Q(Ei);function ht(H){h[H]!==!0&&(s.enable(H),h[H]=!0)}function nt(H){h[H]!==!1&&(s.disable(H),h[H]=!1)}function xt(H,yt){return f[H]!==yt?(s.bindFramebuffer(H,yt),f[H]=yt,H===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=yt),H===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function gt(H,yt){let Z=u,at=!1;if(H){Z=d.get(yt),Z===void 0&&(Z=[],d.set(yt,Z));const Bt=H.textures;if(Z.length!==Bt.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let Tt=0,Vt=Bt.length;Tt<Vt;Tt++)Z[Tt]=s.COLOR_ATTACHMENT0+Tt;Z.length=Bt.length,at=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,at=!0);at&&s.drawBuffers(Z)}function dt(H){return A!==H?(s.useProgram(H),A=H,!0):!1}const j={[zi]:s.FUNC_ADD,[bf]:s.FUNC_SUBTRACT,[Bf]:s.FUNC_REVERSE_SUBTRACT};j[Tf]=s.MIN,j[Rf]=s.MAX;const ft={[Df]:s.ZERO,[Lf]:s.ONE,[Pf]:s.SRC_COLOR,[Za]:s.SRC_ALPHA,[zf]:s.SRC_ALPHA_SATURATE,[Nf]:s.DST_COLOR,[Ff]:s.DST_ALPHA,[Uf]:s.ONE_MINUS_SRC_COLOR,[$a]:s.ONE_MINUS_SRC_ALPHA,[kf]:s.ONE_MINUS_DST_COLOR,[Qf]:s.ONE_MINUS_DST_ALPHA,[Of]:s.CONSTANT_COLOR,[Gf]:s.ONE_MINUS_CONSTANT_COLOR,[Hf]:s.CONSTANT_ALPHA,[Vf]:s.ONE_MINUS_CONSTANT_ALPHA};function Q(H,yt,Z,at,Bt,Tt,Vt,_e,Ie,le){if(H===Ei){m===!0&&(nt(s.BLEND),m=!1);return}if(m===!1&&(ht(s.BLEND),m=!0),H!==Sf){if(H!==p||le!==_){if((g!==zi||E!==zi)&&(s.blendEquation(s.FUNC_ADD),g=zi,E=zi),le)switch(H){case Rs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Us:s.blendFunc(s.ONE,s.ONE);break;case yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _l:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Rs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Us:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case yl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case _l:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}x=null,M=null,w=null,v=null,I.set(0,0,0),B=0,p=H,_=le}return}Bt=Bt||yt,Tt=Tt||Z,Vt=Vt||at,(yt!==g||Bt!==E)&&(s.blendEquationSeparate(j[yt],j[Bt]),g=yt,E=Bt),(Z!==x||at!==M||Tt!==w||Vt!==v)&&(s.blendFuncSeparate(ft[Z],ft[at],ft[Tt],ft[Vt]),x=Z,M=at,w=Tt,v=Vt),(_e.equals(I)===!1||Ie!==B)&&(s.blendColor(_e.r,_e.g,_e.b,Ie),I.copy(_e),B=Ie),p=H,_=!1}function wt(H,yt){H.side===cn?nt(s.CULL_FACE):ht(s.CULL_FACE);let Z=H.side===Ze;yt&&(Z=!Z),lt(Z),H.blending===Rs&&H.transparent===!1?Q(Ei):Q(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),r.setMask(H.colorWrite);const at=H.stencilWrite;a.setTest(at),at&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Nt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):nt(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(H){y!==H&&(H?s.frontFace(s.CW):s.frontFace(s.CCW),y=H)}function vt(H){H!==Cf?(ht(s.CULL_FACE),H!==b&&(H===vl?s.cullFace(s.BACK):H===If?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):nt(s.CULL_FACE),b=H}function Mt(H){H!==S&&(C&&s.lineWidth(H),S=H)}function Nt(H,yt,Z){H?(ht(s.POLYGON_OFFSET_FILL),(D!==yt||k!==Z)&&(s.polygonOffset(yt,Z),D=yt,k=Z)):nt(s.POLYGON_OFFSET_FILL)}function St(H){H?ht(s.SCISSOR_TEST):nt(s.SCISSOR_TEST)}function P(H){H===void 0&&(H=s.TEXTURE0+F-1),X!==H&&(s.activeTexture(H),X=H)}function T(H,yt,Z){Z===void 0&&(X===null?Z=s.TEXTURE0+F-1:Z=X);let at=Y[Z];at===void 0&&(at={type:void 0,texture:void 0},Y[Z]=at),(at.type!==H||at.texture!==yt)&&(X!==Z&&(s.activeTexture(Z),X=Z),s.bindTexture(H,yt||ot[H]),at.type=H,at.texture=yt)}function q(){const H=Y[X];H!==void 0&&H.type!==void 0&&(s.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function it(){try{s.compressedTexImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ut(){try{s.compressedTexImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function st(){try{s.texSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ut(){try{s.texSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ct(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Dt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{s.texStorage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pt(){try{s.texStorage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Pt(){try{s.texImage2D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{s.texImage3D.apply(s,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Ht(H){rt.equals(H)===!1&&(s.scissor(H.x,H.y,H.z,H.w),rt.copy(H))}function Lt(H){W.equals(H)===!1&&(s.viewport(H.x,H.y,H.z,H.w),W.copy(H))}function ee(H,yt){let Z=l.get(yt);Z===void 0&&(Z=new WeakMap,l.set(yt,Z));let at=Z.get(H);at===void 0&&(at=s.getUniformBlockIndex(yt,H.name),Z.set(H,at))}function qt(H,yt){const at=l.get(yt).get(H);c.get(yt)!==at&&(s.uniformBlockBinding(yt,at,H.__bindingPointIndex),c.set(yt,at))}function he(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},X=null,Y={},f={},d=new WeakMap,u=[],A=null,m=!1,p=null,g=null,x=null,M=null,E=null,w=null,v=null,I=new K(0,0,0),B=0,_=!1,y=null,b=null,S=null,D=null,k=null,rt.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:nt,bindFramebuffer:xt,drawBuffers:gt,useProgram:dt,setBlending:Q,setMaterial:wt,setFlipSided:lt,setCullFace:vt,setLineWidth:Mt,setPolygonOffset:Nt,setScissorTest:St,activeTexture:P,bindTexture:T,unbindTexture:q,compressedTexImage2D:it,compressedTexImage3D:ut,texImage2D:Pt,texImage3D:zt,updateUBOMapping:ee,uniformBlockBinding:qt,texStorage2D:te,texStorage3D:pt,texSubImage2D:st,texSubImage3D:Ut,compressedTexSubImage2D:Ct,compressedTexSubImage3D:Dt,scissor:Ht,viewport:Lt,reset:he}}function gh(s,t,e,n){const i=Cg(n);switch(e){case xu:return s*t;case Eu:return s*t;case vu:return s*t*2;case xi:return s*t/i.components*i.byteLength;case Wc:return s*t/i.components*i.byteLength;case Gi:return s*t*2/i.components*i.byteLength;case qc:return s*t*2/i.components*i.byteLength;case Mu:return s*t*3/i.components*i.byteLength;case Ve:return s*t*4/i.components*i.byteLength;case Xc:return s*t*4/i.components*i.byteLength;case xo:case hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Mo:case ur:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hc:case uc:return Math.max(s,16)*Math.max(t,8)/4;case wo:case Co:return Math.max(s,8)*Math.max(t,8)/2;case Io:case So:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Er:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case fc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case dc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case vr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case pc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case mc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case gc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case xc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Mc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case vc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case yc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case _c:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case fr:case wc:case Bo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case yu:case Cc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ic:case Sc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cg(s){switch(s){case Qe:case pu:return{byteLength:1,components:1};case Mr:case mu:case Un:return{byteLength:2,components:1};case Hc:case Vc:return{byteLength:2,components:4};case Xi:case Gc:case ln:return{byteLength:4,components:1};case gu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Ig(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(P,T){return u?new OffscreenCanvas(P,T):Ro("canvas")}function m(P,T,q){let it=1;const ut=St(P);if((ut.width>q||ut.height>q)&&(it=q/Math.max(ut.width,ut.height)),it<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const st=Math.floor(it*ut.width),Ut=Math.floor(it*ut.height);f===void 0&&(f=A(st,Ut));const Ct=T?A(st,Ut):f;return Ct.width=st,Ct.height=Ut,Ct.getContext("2d").drawImage(P,0,0,st,Ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ut.width+"x"+ut.height+") to ("+st+"x"+Ut+")."),Ct}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ut.width+"x"+ut.height+")."),P;return P}function p(P){return P.generateMipmaps}function g(P){s.generateMipmap(P)}function x(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(P,T,q,it,ut=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let st=T;if(T===s.RED&&(q===s.FLOAT&&(st=s.R32F),q===s.HALF_FLOAT&&(st=s.R16F),q===s.UNSIGNED_BYTE&&(st=s.R8)),T===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(st=s.R8UI),q===s.UNSIGNED_SHORT&&(st=s.R16UI),q===s.UNSIGNED_INT&&(st=s.R32UI),q===s.BYTE&&(st=s.R8I),q===s.SHORT&&(st=s.R16I),q===s.INT&&(st=s.R32I)),T===s.RG&&(q===s.FLOAT&&(st=s.RG32F),q===s.HALF_FLOAT&&(st=s.RG16F),q===s.UNSIGNED_BYTE&&(st=s.RG8)),T===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(st=s.RG8UI),q===s.UNSIGNED_SHORT&&(st=s.RG16UI),q===s.UNSIGNED_INT&&(st=s.RG32UI),q===s.BYTE&&(st=s.RG8I),q===s.SHORT&&(st=s.RG16I),q===s.INT&&(st=s.RG32I)),T===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(st=s.RGB8UI),q===s.UNSIGNED_SHORT&&(st=s.RGB16UI),q===s.UNSIGNED_INT&&(st=s.RGB32UI),q===s.BYTE&&(st=s.RGB8I),q===s.SHORT&&(st=s.RGB16I),q===s.INT&&(st=s.RGB32I)),T===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(st=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(st=s.RGBA16UI),q===s.UNSIGNED_INT&&(st=s.RGBA32UI),q===s.BYTE&&(st=s.RGBA8I),q===s.SHORT&&(st=s.RGBA16I),q===s.INT&&(st=s.RGBA32I)),T===s.RGB&&q===s.UNSIGNED_INT_5_9_9_9_REV&&(st=s.RGB9_E5),T===s.RGBA){const Ut=ut?Vo:Ae.getTransfer(it);q===s.FLOAT&&(st=s.RGBA32F),q===s.HALF_FLOAT&&(st=s.RGBA16F),q===s.UNSIGNED_BYTE&&(st=Ut===xe?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(st=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(st=s.RGB5_A1)}return(st===s.R16F||st===s.R32F||st===s.RG16F||st===s.RG32F||st===s.RGBA16F||st===s.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function E(P,T){let q;return P?T===null||T===Xi||T===ks?q=s.DEPTH24_STENCIL8:T===ln?q=s.DEPTH32F_STENCIL8:T===Mr&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Xi||T===ks?q=s.DEPTH_COMPONENT24:T===ln?q=s.DEPTH_COMPONENT32F:T===Mr&&(q=s.DEPTH_COMPONENT16),q}function w(P,T){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==yn&&P.minFilter!==En?Math.log2(Math.max(T.width,T.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?T.mipmaps.length:1}function v(P){const T=P.target;T.removeEventListener("dispose",v),B(T),T.isVideoTexture&&h.delete(T)}function I(P){const T=P.target;T.removeEventListener("dispose",I),y(T)}function B(P){const T=n.get(P);if(T.__webglInit===void 0)return;const q=P.source,it=d.get(q);if(it){const ut=it[T.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&_(P),Object.keys(it).length===0&&d.delete(q)}n.remove(P)}function _(P){const T=n.get(P);s.deleteTexture(T.__webglTexture);const q=P.source,it=d.get(q);delete it[T.__cacheKey],o.memory.textures--}function y(P){const T=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(T.__webglFramebuffer[it]))for(let ut=0;ut<T.__webglFramebuffer[it].length;ut++)s.deleteFramebuffer(T.__webglFramebuffer[it][ut]);else s.deleteFramebuffer(T.__webglFramebuffer[it]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[it])}else{if(Array.isArray(T.__webglFramebuffer))for(let it=0;it<T.__webglFramebuffer.length;it++)s.deleteFramebuffer(T.__webglFramebuffer[it]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let it=0;it<T.__webglColorRenderbuffer.length;it++)T.__webglColorRenderbuffer[it]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[it]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const q=P.textures;for(let it=0,ut=q.length;it<ut;it++){const st=n.get(q[it]);st.__webglTexture&&(s.deleteTexture(st.__webglTexture),o.memory.textures--),n.remove(q[it])}n.remove(P)}let b=0;function S(){b=0}function D(){const P=b;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),b+=1,P}function k(P){const T=[];return T.push(P.wrapS),T.push(P.wrapT),T.push(P.wrapR||0),T.push(P.magFilter),T.push(P.minFilter),T.push(P.anisotropy),T.push(P.internalFormat),T.push(P.format),T.push(P.type),T.push(P.generateMipmaps),T.push(P.premultiplyAlpha),T.push(P.flipY),T.push(P.unpackAlignment),T.push(P.colorSpace),T.join()}function F(P,T){const q=n.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.version>0&&q.__version!==P.version){const it=P.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(q,P,T);return}}e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+T)}function C(P,T){const q=n.get(P);if(P.version>0&&q.__version!==P.version){W(q,P,T);return}e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+T)}function G(P,T){const q=n.get(P);if(P.version>0&&q.__version!==P.version){W(q,P,T);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+T)}function O(P,T){const q=n.get(P);if(P.version>0&&q.__version!==P.version){et(q,P,T);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+T)}const X={[Ns]:s.REPEAT,[Gn]:s.CLAMP_TO_EDGE,[lc]:s.MIRRORED_REPEAT},Y={[yn]:s.NEAREST,[$f]:s.NEAREST_MIPMAP_NEAREST,[Lr]:s.NEAREST_MIPMAP_LINEAR,[En]:s.LINEAR,[ta]:s.LINEAR_MIPMAP_NEAREST,[Hn]:s.LINEAR_MIPMAP_LINEAR},J={[iA]:s.NEVER,[lA]:s.ALWAYS,[sA]:s.LESS,[_u]:s.LEQUAL,[rA]:s.EQUAL,[cA]:s.GEQUAL,[oA]:s.GREATER,[aA]:s.NOTEQUAL};function tt(P,T){if(T.type===ln&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===En||T.magFilter===ta||T.magFilter===Lr||T.magFilter===Hn||T.minFilter===En||T.minFilter===ta||T.minFilter===Lr||T.minFilter===Hn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,X[T.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,X[T.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,X[T.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,Y[T.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,Y[T.minFilter]),T.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,J[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yn||T.minFilter!==Lr&&T.minFilter!==Hn||T.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||n.get(T).__currentAnisotropy){const q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,i.getMaxAnisotropy())),n.get(T).__currentAnisotropy=T.anisotropy}}}function rt(P,T){let q=!1;P.__webglInit===void 0&&(P.__webglInit=!0,T.addEventListener("dispose",v));const it=T.source;let ut=d.get(it);ut===void 0&&(ut={},d.set(it,ut));const st=k(T);if(st!==P.__cacheKey){ut[st]===void 0&&(ut[st]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ut[st].usedTimes++;const Ut=ut[P.__cacheKey];Ut!==void 0&&(ut[P.__cacheKey].usedTimes--,Ut.usedTimes===0&&_(T)),P.__cacheKey=st,P.__webglTexture=ut[st].texture}return q}function W(P,T,q){let it=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=s.TEXTURE_3D);const ut=rt(P,T),st=T.source;e.bindTexture(it,P.__webglTexture,s.TEXTURE0+q);const Ut=n.get(st);if(st.version!==Ut.__version||ut===!0){e.activeTexture(s.TEXTURE0+q);const Ct=Ae.getPrimaries(Ae.workingColorSpace),Dt=T.colorSpace===Ln?null:Ae.getPrimaries(T.colorSpace),te=T.colorSpace===Ln||Ct===Dt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,te);let pt=m(T.image,!1,i.maxTextureSize);pt=Nt(T,pt);const Pt=r.convert(T.format,T.colorSpace),zt=r.convert(T.type);let Ht=M(T.internalFormat,Pt,zt,T.colorSpace,T.isVideoTexture);tt(it,T);let Lt;const ee=T.mipmaps,qt=T.isVideoTexture!==!0,he=Ut.__version===void 0||ut===!0,H=st.dataReady,yt=w(T,pt);if(T.isDepthTexture)Ht=E(T.format===zs,T.type),he&&(qt?e.texStorage2D(s.TEXTURE_2D,1,Ht,pt.width,pt.height):e.texImage2D(s.TEXTURE_2D,0,Ht,pt.width,pt.height,0,Pt,zt,null));else if(T.isDataTexture)if(ee.length>0){qt&&he&&e.texStorage2D(s.TEXTURE_2D,yt,Ht,ee[0].width,ee[0].height);for(let Z=0,at=ee.length;Z<at;Z++)Lt=ee[Z],qt?H&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Lt.width,Lt.height,Pt,zt,Lt.data):e.texImage2D(s.TEXTURE_2D,Z,Ht,Lt.width,Lt.height,0,Pt,zt,Lt.data);T.generateMipmaps=!1}else qt?(he&&e.texStorage2D(s.TEXTURE_2D,yt,Ht,pt.width,pt.height),H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt.width,pt.height,Pt,zt,pt.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,pt.width,pt.height,0,Pt,zt,pt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){qt&&he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Ht,ee[0].width,ee[0].height,pt.depth);for(let Z=0,at=ee.length;Z<at;Z++)if(Lt=ee[Z],T.format!==Ve)if(Pt!==null)if(qt){if(H)if(T.layerUpdates.size>0){const Bt=gh(Lt.width,Lt.height,T.format,T.type);for(const Tt of T.layerUpdates){const Vt=Lt.data.subarray(Tt*Bt/Lt.data.BYTES_PER_ELEMENT,(Tt+1)*Bt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,Tt,Lt.width,Lt.height,1,Pt,Vt)}T.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Lt.width,Lt.height,pt.depth,Pt,Lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,Ht,Lt.width,Lt.height,pt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?H&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,Lt.width,Lt.height,pt.depth,Pt,zt,Lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,Ht,Lt.width,Lt.height,pt.depth,0,Pt,zt,Lt.data)}else{qt&&he&&e.texStorage2D(s.TEXTURE_2D,yt,Ht,ee[0].width,ee[0].height);for(let Z=0,at=ee.length;Z<at;Z++)Lt=ee[Z],T.format!==Ve?Pt!==null?qt?H&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,Ht,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?H&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Lt.width,Lt.height,Pt,zt,Lt.data):e.texImage2D(s.TEXTURE_2D,Z,Ht,Lt.width,Lt.height,0,Pt,zt,Lt.data)}else if(T.isDataArrayTexture)if(qt){if(he&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Ht,pt.width,pt.height,pt.depth),H)if(T.layerUpdates.size>0){const Z=gh(pt.width,pt.height,T.format,T.type);for(const at of T.layerUpdates){const Bt=pt.data.subarray(at*Z/pt.data.BYTES_PER_ELEMENT,(at+1)*Z/pt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,at,pt.width,pt.height,1,Pt,zt,Bt)}T.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,pt.width,pt.height,pt.depth,Pt,zt,pt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,pt.width,pt.height,pt.depth,0,Pt,zt,pt.data);else if(T.isData3DTexture)qt?(he&&e.texStorage3D(s.TEXTURE_3D,yt,Ht,pt.width,pt.height,pt.depth),H&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,pt.width,pt.height,pt.depth,Pt,zt,pt.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,pt.width,pt.height,pt.depth,0,Pt,zt,pt.data);else if(T.isFramebufferTexture){if(he)if(qt)e.texStorage2D(s.TEXTURE_2D,yt,Ht,pt.width,pt.height);else{let Z=pt.width,at=pt.height;for(let Bt=0;Bt<yt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,Ht,Z,at,0,Pt,zt,null),Z>>=1,at>>=1}}else if(ee.length>0){if(qt&&he){const Z=St(ee[0]);e.texStorage2D(s.TEXTURE_2D,yt,Ht,Z.width,Z.height)}for(let Z=0,at=ee.length;Z<at;Z++)Lt=ee[Z],qt?H&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,Pt,zt,Lt):e.texImage2D(s.TEXTURE_2D,Z,Ht,Pt,zt,Lt);T.generateMipmaps=!1}else if(qt){if(he){const Z=St(pt);e.texStorage2D(s.TEXTURE_2D,yt,Ht,Z.width,Z.height)}H&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,zt,pt)}else e.texImage2D(s.TEXTURE_2D,0,Ht,Pt,zt,pt);p(T)&&g(it),Ut.__version=st.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function et(P,T,q){if(T.image.length!==6)return;const it=rt(P,T),ut=T.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+q);const st=n.get(ut);if(ut.version!==st.__version||it===!0){e.activeTexture(s.TEXTURE0+q);const Ut=Ae.getPrimaries(Ae.workingColorSpace),Ct=T.colorSpace===Ln?null:Ae.getPrimaries(T.colorSpace),Dt=T.colorSpace===Ln||Ut===Ct?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const te=T.isCompressedTexture||T.image[0].isCompressedTexture,pt=T.image[0]&&T.image[0].isDataTexture,Pt=[];for(let at=0;at<6;at++)!te&&!pt?Pt[at]=m(T.image[at],!0,i.maxCubemapSize):Pt[at]=pt?T.image[at].image:T.image[at],Pt[at]=Nt(T,Pt[at]);const zt=Pt[0],Ht=r.convert(T.format,T.colorSpace),Lt=r.convert(T.type),ee=M(T.internalFormat,Ht,Lt,T.colorSpace),qt=T.isVideoTexture!==!0,he=st.__version===void 0||it===!0,H=ut.dataReady;let yt=w(T,zt);tt(s.TEXTURE_CUBE_MAP,T);let Z;if(te){qt&&he&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,ee,zt.width,zt.height);for(let at=0;at<6;at++){Z=Pt[at].mipmaps;for(let Bt=0;Bt<Z.length;Bt++){const Tt=Z[Bt];T.format!==Ve?Ht!==null?qt?H&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,0,0,Tt.width,Tt.height,Ht,Tt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,ee,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,0,0,Tt.width,Tt.height,Ht,Lt,Tt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt,ee,Tt.width,Tt.height,0,Ht,Lt,Tt.data)}}}else{if(Z=T.mipmaps,qt&&he){Z.length>0&&yt++;const at=St(Pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,ee,at.width,at.height)}for(let at=0;at<6;at++)if(pt){qt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Pt[at].width,Pt[at].height,Ht,Lt,Pt[at].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ee,Pt[at].width,Pt[at].height,0,Ht,Lt,Pt[at].data);for(let Bt=0;Bt<Z.length;Bt++){const Vt=Z[Bt].image[at].image;qt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,0,0,Vt.width,Vt.height,Ht,Lt,Vt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,ee,Vt.width,Vt.height,0,Ht,Lt,Vt.data)}}else{qt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,0,0,Ht,Lt,Pt[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,0,ee,Ht,Lt,Pt[at]);for(let Bt=0;Bt<Z.length;Bt++){const Tt=Z[Bt];qt?H&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,0,0,Ht,Lt,Tt.image[at]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+at,Bt+1,ee,Ht,Lt,Tt.image[at])}}}p(T)&&g(s.TEXTURE_CUBE_MAP),st.__version=ut.version,T.onUpdate&&T.onUpdate(T)}P.__version=T.version}function ot(P,T,q,it,ut,st){const Ut=r.convert(q.format,q.colorSpace),Ct=r.convert(q.type),Dt=M(q.internalFormat,Ut,Ct,q.colorSpace),te=n.get(T),pt=n.get(q);if(pt.__renderTarget=T,!te.__hasExternalTextures){const Pt=Math.max(1,T.width>>st),zt=Math.max(1,T.height>>st);ut===s.TEXTURE_3D||ut===s.TEXTURE_2D_ARRAY?e.texImage3D(ut,st,Dt,Pt,zt,T.depth,0,Ut,Ct,null):e.texImage2D(ut,st,Dt,Pt,zt,0,Ut,Ct,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),vt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,it,ut,pt.__webglTexture,0,lt(T)):(ut===s.TEXTURE_2D||ut>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,it,ut,pt.__webglTexture,st),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(P,T,q){if(s.bindRenderbuffer(s.RENDERBUFFER,P),T.depthBuffer){const it=T.depthTexture,ut=it&&it.isDepthTexture?it.type:null,st=E(T.stencilBuffer,ut),Ut=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ct=lt(T);vt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ct,st,T.width,T.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ct,st,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,st,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ut,s.RENDERBUFFER,P)}else{const it=T.textures;for(let ut=0;ut<it.length;ut++){const st=it[ut],Ut=r.convert(st.format,st.colorSpace),Ct=r.convert(st.type),Dt=M(st.internalFormat,Ut,Ct,st.colorSpace),te=lt(T);q&&vt(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,te,Dt,T.width,T.height):vt(T)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,te,Dt,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Dt,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function nt(P,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=n.get(T.depthTexture);it.__renderTarget=T,(!it.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),F(T.depthTexture,0);const ut=it.__webglTexture,st=lt(T);if(T.depthTexture.format===Ds)vt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ut,0);else if(T.depthTexture.format===zs)vt(T)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0,st):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ut,0);else throw new Error("Unknown depthTexture format")}function xt(P){const T=n.get(P),q=P.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==P.depthTexture){const it=P.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){const ut=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",ut)};it.addEventListener("dispose",ut),T.__depthDisposeCallback=ut}T.__boundDepthTexture=it}if(P.depthTexture&&!T.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");nt(T.__webglFramebuffer,P)}else if(q){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=s.createRenderbuffer(),ht(T.__webglDepthbuffer[it],P,!1);else{const ut=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=T.__webglDepthbuffer[it];s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,ut,s.RENDERBUFFER,st)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),ht(T.__webglDepthbuffer,P,!1);else{const it=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ut),s.framebufferRenderbuffer(s.FRAMEBUFFER,it,s.RENDERBUFFER,ut)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function gt(P,T,q){const it=n.get(P);T!==void 0&&ot(it.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&xt(P)}function dt(P){const T=P.texture,q=n.get(P),it=n.get(T);P.addEventListener("dispose",I);const ut=P.textures,st=P.isWebGLCubeRenderTarget===!0,Ut=ut.length>1;if(Ut||(it.__webglTexture===void 0&&(it.__webglTexture=s.createTexture()),it.__version=T.version,o.memory.textures++),st){q.__webglFramebuffer=[];for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer[Ct]=[];for(let Dt=0;Dt<T.mipmaps.length;Dt++)q.__webglFramebuffer[Ct][Dt]=s.createFramebuffer()}else q.__webglFramebuffer[Ct]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){q.__webglFramebuffer=[];for(let Ct=0;Ct<T.mipmaps.length;Ct++)q.__webglFramebuffer[Ct]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(Ut)for(let Ct=0,Dt=ut.length;Ct<Dt;Ct++){const te=n.get(ut[Ct]);te.__webglTexture===void 0&&(te.__webglTexture=s.createTexture(),o.memory.textures++)}if(P.samples>0&&vt(P)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let Ct=0;Ct<ut.length;Ct++){const Dt=ut[Ct];q.__webglColorRenderbuffer[Ct]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[Ct]);const te=r.convert(Dt.format,Dt.colorSpace),pt=r.convert(Dt.type),Pt=M(Dt.internalFormat,te,pt,Dt.colorSpace,P.isXRRenderTarget===!0),zt=lt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,Pt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ct,s.RENDERBUFFER,q.__webglColorRenderbuffer[Ct])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(q.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(st){e.bindTexture(s.TEXTURE_CUBE_MAP,it.__webglTexture),tt(s.TEXTURE_CUBE_MAP,T);for(let Ct=0;Ct<6;Ct++)if(T.mipmaps&&T.mipmaps.length>0)for(let Dt=0;Dt<T.mipmaps.length;Dt++)ot(q.__webglFramebuffer[Ct][Dt],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,Dt);else ot(q.__webglFramebuffer[Ct],P,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Ct,0);p(T)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ut){for(let Ct=0,Dt=ut.length;Ct<Dt;Ct++){const te=ut[Ct],pt=n.get(te);e.bindTexture(s.TEXTURE_2D,pt.__webglTexture),tt(s.TEXTURE_2D,te),ot(q.__webglFramebuffer,P,te,s.COLOR_ATTACHMENT0+Ct,s.TEXTURE_2D,0),p(te)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let Ct=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Ct=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Ct,it.__webglTexture),tt(Ct,T),T.mipmaps&&T.mipmaps.length>0)for(let Dt=0;Dt<T.mipmaps.length;Dt++)ot(q.__webglFramebuffer[Dt],P,T,s.COLOR_ATTACHMENT0,Ct,Dt);else ot(q.__webglFramebuffer,P,T,s.COLOR_ATTACHMENT0,Ct,0);p(T)&&g(Ct),e.unbindTexture()}P.depthBuffer&&xt(P)}function j(P){const T=P.textures;for(let q=0,it=T.length;q<it;q++){const ut=T[q];if(p(ut)){const st=x(P),Ut=n.get(ut).__webglTexture;e.bindTexture(st,Ut),g(st),e.unbindTexture()}}}const ft=[],Q=[];function wt(P){if(P.samples>0){if(vt(P)===!1){const T=P.textures,q=P.width,it=P.height;let ut=s.COLOR_BUFFER_BIT;const st=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ut=n.get(P),Ct=T.length>1;if(Ct)for(let Dt=0;Dt<T.length;Dt++)e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglFramebuffer);for(let Dt=0;Dt<T.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(ut|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(ut|=s.STENCIL_BUFFER_BIT)),Ct){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const te=n.get(T[Dt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,te,0)}s.blitFramebuffer(0,0,q,it,0,0,q,it,ut,s.NEAREST),c===!0&&(ft.length=0,Q.length=0,ft.push(s.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ft.push(st),Q.push(st),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,Q)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ft))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Ct)for(let Dt=0;Dt<T.length;Dt++){e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.RENDERBUFFER,Ut.__webglColorRenderbuffer[Dt]);const te=n.get(T[Dt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Ut.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Dt,s.TEXTURE_2D,te,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ut.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&c){const T=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function lt(P){return Math.min(i.maxSamples,P.samples)}function vt(P){const T=n.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Mt(P){const T=o.render.frame;h.get(P)!==T&&(h.set(P,T),P.update())}function Nt(P,T){const q=P.colorSpace,it=P.format,ut=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||q!==ts&&q!==Ln&&(Ae.getTransfer(q)===xe?(it!==Ve||ut!==Qe)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),T}function St(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=S,this.setTexture2D=F,this.setTexture2DArray=C,this.setTexture3D=G,this.setTextureCube=O,this.rebindTextures=gt,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=vt}function Sg(s,t){function e(n,i=Ln){let r;const o=Ae.getTransfer(i);if(n===Qe)return s.UNSIGNED_BYTE;if(n===Hc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Vc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===gu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===pu)return s.BYTE;if(n===mu)return s.SHORT;if(n===Mr)return s.UNSIGNED_SHORT;if(n===Gc)return s.INT;if(n===Xi)return s.UNSIGNED_INT;if(n===ln)return s.FLOAT;if(n===Un)return s.HALF_FLOAT;if(n===xu)return s.ALPHA;if(n===Mu)return s.RGB;if(n===Ve)return s.RGBA;if(n===Eu)return s.LUMINANCE;if(n===vu)return s.LUMINANCE_ALPHA;if(n===Ds)return s.DEPTH_COMPONENT;if(n===zs)return s.DEPTH_STENCIL;if(n===xi)return s.RED;if(n===Wc)return s.RED_INTEGER;if(n===Gi)return s.RG;if(n===qc)return s.RG_INTEGER;if(n===Xc)return s.RGBA_INTEGER;if(n===xo||n===hr||n===Mo||n===ur)if(o===xe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===xo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===xo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===wo||n===hc||n===Co||n===uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===wo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===hc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===So||n===bo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===So)return o===xe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bo)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Er||n===fc||n===Ac||n===dc||n===vr||n===pc||n===mc||n===gc||n===xc||n===Mc||n===Ec||n===vc||n===yc||n===_c)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Er)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===fc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ac)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vr)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===mc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===xc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Mc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ec)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yc)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_c)return o===xe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fr||n===wc||n===Bo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fr)return o===xe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===wc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===yu||n===Cc||n===Ic||n===Sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Cc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ks?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class bg extends un{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ve extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Bg={type:"move"};class Sa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ve,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ve,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ve,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const m of t.hand.values()){const p=e.getJointPose(m,n),g=this._getHandJoint(l,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,A=.005;l.inputState.pinching&&d>u+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Bg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ve;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Rg=`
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

}`;class Dg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new We,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Wn({vertexShader:Tg,fragmentShader:Rg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Qt(new ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Lg extends qs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,A=null;const m=new Dg,p=e.getContextAttributes();let g=null,x=null;const M=[],E=[],w=new At;let v=null;const I=new un;I.viewport=new Ee;const B=new un;B.viewport=new Ee;const _=[I,B],y=new bg;let b=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let et=M[W];return et===void 0&&(et=new Sa,M[W]=et),et.getTargetRaySpace()},this.getControllerGrip=function(W){let et=M[W];return et===void 0&&(et=new Sa,M[W]=et),et.getGripSpace()},this.getHand=function(W){let et=M[W];return et===void 0&&(et=new Sa,M[W]=et),et.getHandSpace()};function D(W){const et=E.indexOf(W.inputSource);if(et===-1)return;const ot=M[et];ot!==void 0&&(ot.update(W.inputSource,W.frame,l||o),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",F);for(let W=0;W<M.length;W++){const et=E[W];et!==null&&(E[W]=null,M[W].disconnect(et))}b=null,S=null,m.reset(),t.setRenderTarget(g),u=null,d=null,f=null,i=null,x=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return A},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",k),i.addEventListener("inputsourceschange",F),p.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(w),i.renderState.layers===void 0){const et={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Yi(u.framebufferWidth,u.framebufferHeight,{format:Ve,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let et=null,ot=null,ht=null;p.depth&&(ht=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=p.stencil?zs:Ds,ot=p.stencil?ks:Xi);const nt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(nt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Yi(d.textureWidth,d.textureHeight,{format:Ve,type:Qe,depthTexture:new Fu(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),rt.setContext(i),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function F(W){for(let et=0;et<W.removed.length;et++){const ot=W.removed[et],ht=E.indexOf(ot);ht>=0&&(E[ht]=null,M[ht].disconnect(ot))}for(let et=0;et<W.added.length;et++){const ot=W.added[et];let ht=E.indexOf(ot);if(ht===-1){for(let xt=0;xt<M.length;xt++)if(xt>=E.length){E.push(ot),ht=xt;break}else if(E[xt]===null){E[xt]=ot,ht=xt;break}if(ht===-1)break}const nt=M[ht];nt&&nt.connect(ot)}}const C=new N,G=new N;function O(W,et,ot){C.setFromMatrixPosition(et.matrixWorld),G.setFromMatrixPosition(ot.matrixWorld);const ht=C.distanceTo(G),nt=et.projectionMatrix.elements,xt=ot.projectionMatrix.elements,gt=nt[14]/(nt[10]-1),dt=nt[14]/(nt[10]+1),j=(nt[9]+1)/nt[5],ft=(nt[9]-1)/nt[5],Q=(nt[8]-1)/nt[0],wt=(xt[8]+1)/xt[0],lt=gt*Q,vt=gt*wt,Mt=ht/(-Q+wt),Nt=Mt*-Q;if(et.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Nt),W.translateZ(Mt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),nt[10]===-1)W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const St=gt+Mt,P=dt+Mt,T=lt-Nt,q=vt+(ht-Nt),it=j*dt/P*St,ut=ft*dt/P*St;W.projectionMatrix.makePerspective(T,q,it,ut,St,P),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function X(W,et){et===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(et.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let et=W.near,ot=W.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),y.near=B.near=I.near=et,y.far=B.far=I.far=ot,(b!==y.near||S!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),b=y.near,S=y.far),I.layers.mask=W.layers.mask|2,B.layers.mask=W.layers.mask|4,y.layers.mask=I.layers.mask|B.layers.mask;const ht=W.parent,nt=y.cameras;X(y,ht);for(let xt=0;xt<nt.length;xt++)X(nt[xt],ht);nt.length===2?O(y,I,B):y.projectionMatrix.copy(I.projectionMatrix),Y(W,y,ht)};function Y(W,et,ot){ot===null?W.matrix.copy(et.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(et.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(et.projectionMatrix),W.projectionMatrixInverse.copy(et.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Os*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(y)};let J=null;function tt(W,et){if(h=et.getViewerPose(l||o),A=et,h!==null){const ot=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let ht=!1;ot.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let xt=0;xt<ot.length;xt++){const gt=ot[xt];let dt=null;if(u!==null)dt=u.getViewport(gt);else{const ft=f.getViewSubImage(d,gt);dt=ft.viewport,xt===0&&(t.setRenderTargetTextures(x,ft.colorTexture,d.ignoreDepthValues?void 0:ft.depthStencilTexture),t.setRenderTarget(x))}let j=_[xt];j===void 0&&(j=new un,j.layers.enable(xt),j.viewport=new Ee,_[xt]=j),j.matrix.fromArray(gt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(gt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(dt.x,dt.y,dt.width,dt.height),xt===0&&(y.matrix.copy(j.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push(j)}const nt=i.enabledFeatures;if(nt&&nt.includes("depth-sensing")){const xt=f.getDepthInformation(ot[0]);xt&&xt.isValid&&xt.texture&&m.init(t,xt,i.renderState)}}for(let ot=0;ot<M.length;ot++){const ht=E[ot],nt=M[ot];ht!==null&&nt!==void 0&&nt.update(ht,et,l||o)}J&&J(W,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),A=null}const rt=new Pu;rt.setAnimationLoop(tt),this.setAnimationLoop=function(W){J=W},this.dispose=function(){}}}const Pi=new qe,Pg=new $t;function Ug(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Ru(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,x,M,E){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),f(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g)):g.isMeshStandardMaterial?(r(p,g),d(p,g),g.isMeshPhysicalMaterial&&u(p,g,E)):g.isMeshMatcapMaterial?(r(p,g),A(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,x,M):g.isSpriteMaterial?l(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Ze&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Ze&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const x=t.get(g),M=x.envMap,E=x.envMapRotation;M&&(p.envMap.value=M,Pi.copy(E),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),p.envMapRotation.value.setFromMatrix4(Pg.makeRotationFromEuler(Pi)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,x,M){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*x,p.scale.value=M*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function f(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,x){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ze&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){const x=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Fg(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const E=M.program;n.uniformBlockBinding(x,E)}function l(x,M){let E=i[x.id];E===void 0&&(A(x),E=h(x),i[x.id]=E,x.addEventListener("dispose",p));const w=M.program;n.updateUBOMapping(x,w);const v=t.render.frame;r[x.id]!==v&&(d(x),r[x.id]=v)}function h(x){const M=f();x.__bindingPointIndex=M;const E=s.createBuffer(),w=x.__size,v=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,E),s.bufferData(s.UNIFORM_BUFFER,w,v),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,E),E}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=i[x.id],E=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let v=0,I=E.length;v<I;v++){const B=Array.isArray(E[v])?E[v]:[E[v]];for(let _=0,y=B.length;_<y;_++){const b=B[_];if(u(b,v,_,w)===!0){const S=b.__offset,D=Array.isArray(b.value)?b.value:[b.value];let k=0;for(let F=0;F<D.length;F++){const C=D[F],G=m(C);typeof C=="number"||typeof C=="boolean"?(b.__data[0]=C,s.bufferSubData(s.UNIFORM_BUFFER,S+k,b.__data)):C.isMatrix3?(b.__data[0]=C.elements[0],b.__data[1]=C.elements[1],b.__data[2]=C.elements[2],b.__data[3]=0,b.__data[4]=C.elements[3],b.__data[5]=C.elements[4],b.__data[6]=C.elements[5],b.__data[7]=0,b.__data[8]=C.elements[6],b.__data[9]=C.elements[7],b.__data[10]=C.elements[8],b.__data[11]=0):(C.toArray(b.__data,k),k+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,S,b.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,M,E,w){const v=x.value,I=M+"_"+E;if(w[I]===void 0)return typeof v=="number"||typeof v=="boolean"?w[I]=v:w[I]=v.clone(),!0;{const B=w[I];if(typeof v=="number"||typeof v=="boolean"){if(B!==v)return w[I]=v,!0}else if(B.equals(v)===!1)return B.copy(v),!0}return!1}function A(x){const M=x.uniforms;let E=0;const w=16;for(let I=0,B=M.length;I<B;I++){const _=Array.isArray(M[I])?M[I]:[M[I]];for(let y=0,b=_.length;y<b;y++){const S=_[y],D=Array.isArray(S.value)?S.value:[S.value];for(let k=0,F=D.length;k<F;k++){const C=D[k],G=m(C),O=E%w,X=O%G.boundary,Y=O+X;E+=X,Y!==0&&w-Y<G.storage&&(E+=w-Y),S.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=E,E+=G.storage}}}const v=E%w;return v>0&&(E+=w-v),x.__size=E,x.__cache={},this}function m(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function p(x){const M=x.target;M.removeEventListener("dispose",p);const E=o.indexOf(M.__bindingPointIndex);o.splice(E,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function g(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:g}}class Qg{constructor(t={}){const{canvas:e=IA(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const A=new Uint32Array(4),m=new Int32Array(4);let p=null,g=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=be,this.toneMapping=vi,this.toneMappingExposure=1;const E=this;let w=!1,v=0,I=0,B=null,_=-1,y=null;const b=new Ee,S=new Ee;let D=null;const k=new K(0);let F=0,C=e.width,G=e.height,O=1,X=null,Y=null;const J=new Ee(0,0,C,G),tt=new Ee(0,0,C,G);let rt=!1;const W=new jc;let et=!1,ot=!1;const ht=new $t,nt=new $t,xt=new N,gt=new Ee,dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let j=!1;function ft(){return B===null?O:1}let Q=n;function wt(R,V){return e.getContext(R,V)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Oc}`),e.addEventListener("webglcontextlost",at,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),Q===null){const V="webgl2";if(Q=wt(V,R),Q===null)throw wt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let lt,vt,Mt,Nt,St,P,T,q,it,ut,st,Ut,Ct,Dt,te,pt,Pt,zt,Ht,Lt,ee,qt,he,H;function yt(){lt=new Gp(Q),lt.init(),qt=new Sg(Q,lt),vt=new Fp(Q,lt,t,qt),Mt=new wg(Q,lt),vt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),Nt=new Wp(Q),St=new lg,P=new Ig(Q,lt,Mt,St,vt,qt,Nt),T=new Np(E),q=new Op(E),it=new ZA(Q),he=new Pp(Q,it),ut=new Hp(Q,it,Nt,he),st=new Xp(Q,ut,it,Nt),Ht=new qp(Q,vt,P),pt=new Qp(St),Ut=new cg(E,T,q,lt,vt,he,pt),Ct=new Ug(E,St),Dt=new ug,te=new gg(lt),zt=new Lp(E,T,q,Mt,st,u,c),Pt=new yg(E,st,vt),H=new Fg(Q,Nt,vt,Mt),Lt=new Up(Q,lt,Nt),ee=new Vp(Q,lt,Nt),Nt.programs=Ut.programs,E.capabilities=vt,E.extensions=lt,E.properties=St,E.renderLists=Dt,E.shadowMap=Pt,E.state=Mt,E.info=Nt}yt();const Z=new Lg(E,Q);this.xr=Z,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const R=lt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=lt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(R){R!==void 0&&(O=R,this.setSize(C,G,!1))},this.getSize=function(R){return R.set(C,G)},this.setSize=function(R,V,U=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}C=R,G=V,e.width=Math.floor(R*O),e.height=Math.floor(V*O),U===!0&&(e.style.width=R+"px",e.style.height=V+"px"),this.setViewport(0,0,R,V)},this.getDrawingBufferSize=function(R){return R.set(C*O,G*O).floor()},this.setDrawingBufferSize=function(R,V,U){C=R,G=V,O=U,e.width=Math.floor(R*U),e.height=Math.floor(V*U),this.setViewport(0,0,R,V)},this.getCurrentViewport=function(R){return R.copy(b)},this.getViewport=function(R){return R.copy(J)},this.setViewport=function(R,V,U,z){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,V,U,z),Mt.viewport(b.copy(J).multiplyScalar(O).round())},this.getScissor=function(R){return R.copy(tt)},this.setScissor=function(R,V,U,z){R.isVector4?tt.set(R.x,R.y,R.z,R.w):tt.set(R,V,U,z),Mt.scissor(S.copy(tt).multiplyScalar(O).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(R){Mt.setScissorTest(rt=R)},this.setOpaqueSort=function(R){X=R},this.setTransparentSort=function(R){Y=R},this.getClearColor=function(R){return R.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(R=!0,V=!0,U=!0){let z=0;if(R){let L=!1;if(B!==null){const $=B.texture.format;L=$===Xc||$===qc||$===Wc}if(L){const $=B.texture.type,ct=$===Qe||$===Xi||$===Mr||$===ks||$===Hc||$===Vc,mt=zt.getClearColor(),Et=zt.getClearAlpha(),_t=mt.r,bt=mt.g,Rt=mt.b;ct?(A[0]=_t,A[1]=bt,A[2]=Rt,A[3]=Et,Q.clearBufferuiv(Q.COLOR,0,A)):(m[0]=_t,m[1]=bt,m[2]=Rt,m[3]=Et,Q.clearBufferiv(Q.COLOR,0,m))}else z|=Q.COLOR_BUFFER_BIT}V&&(z|=Q.DEPTH_BUFFER_BIT),U&&(z|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Q.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",at,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),Dt.dispose(),te.dispose(),St.dispose(),T.dispose(),q.dispose(),st.dispose(),he.dispose(),H.dispose(),Ut.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",rs),Z.removeEventListener("sessionend",wi),An.stop()};function at(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const R=Nt.autoReset,V=Pt.enabled,U=Pt.autoUpdate,z=Pt.needsUpdate,L=Pt.type;yt(),Nt.autoReset=R,Pt.enabled=V,Pt.autoUpdate=U,Pt.needsUpdate=z,Pt.type=L}function Tt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function Vt(R){const V=R.target;V.removeEventListener("dispose",Vt),_e(V)}function _e(R){Ie(R),St.remove(R)}function Ie(R){const V=St.get(R).programs;V!==void 0&&(V.forEach(function(U){Ut.releaseProgram(U)}),R.isShaderMaterial&&Ut.releaseShaderCache(R))}this.renderBufferDirect=function(R,V,U,z,L,$){V===null&&(V=dt);const ct=L.isMesh&&L.matrixWorld.determinant()<0,mt=Zo(R,V,U,z,L);Mt.setMaterial(z,ct);let Et=U.index,_t=1;if(z.wireframe===!0){if(Et=ut.getWireframeAttribute(U),Et===void 0)return;_t=2}const bt=U.drawRange,Rt=U.attributes.position;let Xt=bt.start*_t,oe=(bt.start+bt.count)*_t;$!==null&&(Xt=Math.max(Xt,$.start*_t),oe=Math.min(oe,($.start+$.count)*_t)),Et!==null?(Xt=Math.max(Xt,0),oe=Math.min(oe,Et.count)):Rt!=null&&(Xt=Math.max(Xt,0),oe=Math.min(oe,Rt.count));const se=oe-Xt;if(se<0||se===1/0)return;he.setup(L,z,mt,U,Et);let ye,jt=Lt;if(Et!==null&&(ye=it.get(Et),jt=ee,jt.setIndex(ye)),L.isMesh)z.wireframe===!0?(Mt.setLineWidth(z.wireframeLinewidth*ft()),jt.setMode(Q.LINES)):jt.setMode(Q.TRIANGLES);else if(L.isLine){let kt=z.linewidth;kt===void 0&&(kt=1),Mt.setLineWidth(kt*ft()),L.isLineSegments?jt.setMode(Q.LINES):L.isLineLoop?jt.setMode(Q.LINE_LOOP):jt.setMode(Q.LINE_STRIP)}else L.isPoints?jt.setMode(Q.POINTS):L.isSprite&&jt.setMode(Q.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)jt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))jt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const kt=L._multiDrawStarts,wn=L._multiDrawCounts,ae=L._multiDrawCount,hn=Et?it.get(Et).bytesPerElement:1,Xn=St.get(z).currentProgram.getUniforms();for(let Ye=0;Ye<ae;Ye++)Xn.setValue(Q,"_gl_DrawID",Ye),jt.render(kt[Ye]/hn,wn[Ye])}else if(L.isInstancedMesh)jt.renderInstances(Xt,se,L.count);else if(U.isInstancedBufferGeometry){const kt=U._maxInstanceCount!==void 0?U._maxInstanceCount:1/0,wn=Math.min(U.instanceCount,kt);jt.renderInstances(Xt,se,wn)}else jt.render(Xt,se)};function le(R,V,U){R.transparent===!0&&R.side===cn&&R.forceSinglePass===!1?(R.side=Ze,R.needsUpdate=!0,ci(R,V,U),R.side=_i,R.needsUpdate=!0,ci(R,V,U),R.side=cn):ci(R,V,U)}this.compile=function(R,V,U=null){U===null&&(U=R),g=te.get(U),g.init(V),M.push(g),U.traverseVisible(function(L){L.isLight&&L.layers.test(V.layers)&&(g.pushLight(L),L.castShadow&&g.pushShadow(L))}),R!==U&&R.traverseVisible(function(L){L.isLight&&L.layers.test(V.layers)&&(g.pushLight(L),L.castShadow&&g.pushShadow(L))}),g.setupLights();const z=new Set;return R.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const $=L.material;if($)if(Array.isArray($))for(let ct=0;ct<$.length;ct++){const mt=$[ct];le(mt,U,L),z.add(mt)}else le($,U,L),z.add($)}),M.pop(),g=null,z},this.compileAsync=function(R,V,U=null){const z=this.compile(R,V,U);return new Promise(L=>{function $(){if(z.forEach(function(ct){St.get(ct).currentProgram.isReady()&&z.delete(ct)}),z.size===0){L(R);return}setTimeout($,10)}lt.get("KHR_parallel_shader_compile")!==null?$():setTimeout($,10)})};let Oe=null;function fn(R){Oe&&Oe(R)}function rs(){An.stop()}function wi(){An.start()}const An=new Pu;An.setAnimationLoop(fn),typeof self<"u"&&An.setContext(self),this.setAnimationLoop=function(R){Oe=R,Z.setAnimationLoop(R),R===null?An.stop():An.start()},Z.addEventListener("sessionstart",rs),Z.addEventListener("sessionend",wi),this.render=function(R,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(V),V=Z.getCamera()),R.isScene===!0&&R.onBeforeRender(E,R,V,B),g=te.get(R,M.length),g.init(V),M.push(g),nt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),W.setFromProjectionMatrix(nt),ot=this.localClippingEnabled,et=pt.init(this.clippingPlanes,ot),p=Dt.get(R,x.length),p.init(),x.push(p),Z.enabled===!0&&Z.isPresenting===!0){const $=E.xr.getDepthSensingMesh();$!==null&&Ci($,V,-1/0,E.sortObjects)}Ci(R,V,0,E.sortObjects),p.finish(),E.sortObjects===!0&&p.sort(X,Y),j=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,j&&zt.addToRenderList(p,R),this.info.render.frame++,et===!0&&pt.beginShadows();const U=g.state.shadowsArray;Pt.render(U,R,V),et===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=p.opaque,L=p.transmissive;if(g.setupLights(),V.isArrayCamera){const $=V.cameras;if(L.length>0)for(let ct=0,mt=$.length;ct<mt;ct++){const Et=$[ct];as(z,L,R,Et)}j&&zt.render(R);for(let ct=0,mt=$.length;ct<mt;ct++){const Et=$[ct];os(p,R,Et,Et.viewport)}}else L.length>0&&as(z,L,R,V),j&&zt.render(R),os(p,R,V);B!==null&&(P.updateMultisampleRenderTarget(B),P.updateRenderTargetMipmap(B)),R.isScene===!0&&R.onAfterRender(E,R,V),he.resetDefaultState(),_=-1,y=null,M.pop(),M.length>0?(g=M[M.length-1],et===!0&&pt.setGlobalState(E.clippingPlanes,g.state.camera)):g=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Ci(R,V,U,z){if(R.visible===!1)return;if(R.layers.test(V.layers)){if(R.isGroup)U=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(V);else if(R.isLight)g.pushLight(R),R.castShadow&&g.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||W.intersectsSprite(R)){z&&gt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(nt);const ct=st.update(R),mt=R.material;mt.visible&&p.push(R,ct,mt,U,gt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||W.intersectsObject(R))){const ct=st.update(R),mt=R.material;if(z&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),gt.copy(R.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),gt.copy(ct.boundingSphere.center)),gt.applyMatrix4(R.matrixWorld).applyMatrix4(nt)),Array.isArray(mt)){const Et=ct.groups;for(let _t=0,bt=Et.length;_t<bt;_t++){const Rt=Et[_t],Xt=mt[Rt.materialIndex];Xt&&Xt.visible&&p.push(R,ct,Xt,U,gt.z,Rt)}}else mt.visible&&p.push(R,ct,mt,U,gt.z,null)}}const $=R.children;for(let ct=0,mt=$.length;ct<mt;ct++)Ci($[ct],V,U,z)}function os(R,V,U,z){const L=R.opaque,$=R.transmissive,ct=R.transparent;g.setupLightsView(U),et===!0&&pt.setGlobalState(E.clippingPlanes,U),z&&Mt.viewport(b.copy(z)),L.length>0&&Xe(L,V,U),$.length>0&&Xe($,V,U),ct.length>0&&Xe(ct,V,U),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function as(R,V,U,z){if((U.isScene===!0?U.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[z.id]===void 0&&(g.state.transmissionRenderTarget[z.id]=new Yi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Un:Qe,minFilter:Hn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const $=g.state.transmissionRenderTarget[z.id],ct=z.viewport||b;$.setSize(ct.z,ct.w);const mt=E.getRenderTarget();E.setRenderTarget($),E.getClearColor(k),F=E.getClearAlpha(),F<1&&E.setClearColor(16777215,.5),E.clear(),j&&zt.render(U);const Et=E.toneMapping;E.toneMapping=vi;const _t=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),g.setupLightsView(z),et===!0&&pt.setGlobalState(E.clippingPlanes,z),Xe(R,U,z),P.updateMultisampleRenderTarget($),P.updateRenderTargetMipmap($),lt.has("WEBGL_multisampled_render_to_texture")===!1){let bt=!1;for(let Rt=0,Xt=V.length;Rt<Xt;Rt++){const oe=V[Rt],se=oe.object,ye=oe.geometry,jt=oe.material,kt=oe.group;if(jt.side===cn&&se.layers.test(z.layers)){const wn=jt.side;jt.side=Ze,jt.needsUpdate=!0,Ii(se,U,z,ye,jt,kt),jt.side=wn,jt.needsUpdate=!0,bt=!0}}bt===!0&&(P.updateMultisampleRenderTarget($),P.updateRenderTargetMipmap($))}E.setRenderTarget(mt),E.setClearColor(k,F),_t!==void 0&&(z.viewport=_t),E.toneMapping=Et}function Xe(R,V,U){const z=V.isScene===!0?V.overrideMaterial:null;for(let L=0,$=R.length;L<$;L++){const ct=R[L],mt=ct.object,Et=ct.geometry,_t=z===null?ct.material:z,bt=ct.group;mt.layers.test(U.layers)&&Ii(mt,V,U,Et,_t,bt)}}function Ii(R,V,U,z,L,$){R.onBeforeRender(E,V,U,z,L,$),R.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),L.onBeforeRender(E,V,U,z,R,$),L.transparent===!0&&L.side===cn&&L.forceSinglePass===!1?(L.side=Ze,L.needsUpdate=!0,E.renderBufferDirect(U,V,z,L,R,$),L.side=_i,L.needsUpdate=!0,E.renderBufferDirect(U,V,z,L,R,$),L.side=cn):E.renderBufferDirect(U,V,z,L,R,$),R.onAfterRender(E,V,U,z,L,$)}function ci(R,V,U){V.isScene!==!0&&(V=dt);const z=St.get(R),L=g.state.lights,$=g.state.shadowsArray,ct=L.state.version,mt=Ut.getParameters(R,L.state,$,V,U),Et=Ut.getProgramCacheKey(mt);let _t=z.programs;z.environment=R.isMeshStandardMaterial?V.environment:null,z.fog=V.fog,z.envMap=(R.isMeshStandardMaterial?q:T).get(R.envMap||z.environment),z.envMapRotation=z.environment!==null&&R.envMap===null?V.environmentRotation:R.envMapRotation,_t===void 0&&(R.addEventListener("dispose",Vt),_t=new Map,z.programs=_t);let bt=_t.get(Et);if(bt!==void 0){if(z.currentProgram===bt&&z.lightsStateVersion===ct)return Dr(R,mt),bt}else mt.uniforms=Ut.getUniforms(R),R.onBeforeCompile(mt,E),bt=Ut.acquireProgram(mt,Et),_t.set(Et,bt),z.uniforms=mt.uniforms;const Rt=z.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Rt.clippingPlanes=pt.uniform),Dr(R,mt),z.needsLights=Si(R),z.lightsStateVersion=ct,z.needsLights&&(Rt.ambientLightColor.value=L.state.ambient,Rt.lightProbe.value=L.state.probe,Rt.directionalLights.value=L.state.directional,Rt.directionalLightShadows.value=L.state.directionalShadow,Rt.spotLights.value=L.state.spot,Rt.spotLightShadows.value=L.state.spotShadow,Rt.rectAreaLights.value=L.state.rectArea,Rt.ltc_1.value=L.state.rectAreaLTC1,Rt.ltc_2.value=L.state.rectAreaLTC2,Rt.pointLights.value=L.state.point,Rt.pointLightShadows.value=L.state.pointShadow,Rt.hemisphereLights.value=L.state.hemi,Rt.directionalShadowMap.value=L.state.directionalShadowMap,Rt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,Rt.spotShadowMap.value=L.state.spotShadowMap,Rt.spotLightMatrix.value=L.state.spotLightMatrix,Rt.spotLightMap.value=L.state.spotLightMap,Rt.pointShadowMap.value=L.state.pointShadowMap,Rt.pointShadowMatrix.value=L.state.pointShadowMatrix),z.currentProgram=bt,z.uniformsList=null,bt}function Rr(R){if(R.uniformsList===null){const V=R.currentProgram.getUniforms();R.uniformsList=Eo.seqWithValue(V.seq,R.uniforms)}return R.uniformsList}function Dr(R,V){const U=St.get(R);U.outputColorSpace=V.outputColorSpace,U.batching=V.batching,U.batchingColor=V.batchingColor,U.instancing=V.instancing,U.instancingColor=V.instancingColor,U.instancingMorph=V.instancingMorph,U.skinning=V.skinning,U.morphTargets=V.morphTargets,U.morphNormals=V.morphNormals,U.morphColors=V.morphColors,U.morphTargetsCount=V.morphTargetsCount,U.numClippingPlanes=V.numClippingPlanes,U.numIntersection=V.numClipIntersection,U.vertexAlphas=V.vertexAlphas,U.vertexTangents=V.vertexTangents,U.toneMapping=V.toneMapping}function Zo(R,V,U,z,L){V.isScene!==!0&&(V=dt),P.resetTextureUnits();const $=V.fog,ct=z.isMeshStandardMaterial?V.environment:null,mt=B===null?E.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:ts,Et=(z.isMeshStandardMaterial?q:T).get(z.envMap||ct),_t=z.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,bt=!!U.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Rt=!!U.morphAttributes.position,Xt=!!U.morphAttributes.normal,oe=!!U.morphAttributes.color;let se=vi;z.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(se=E.toneMapping);const ye=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,jt=ye!==void 0?ye.length:0,kt=St.get(z),wn=g.state.lights;if(et===!0&&(ot===!0||R!==y)){const Ge=R===y&&z.id===_;pt.setState(z,R,Ge)}let ae=!1;z.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==wn.state.version||kt.outputColorSpace!==mt||L.isBatchedMesh&&kt.batching===!1||!L.isBatchedMesh&&kt.batching===!0||L.isBatchedMesh&&kt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&kt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&kt.instancing===!1||!L.isInstancedMesh&&kt.instancing===!0||L.isSkinnedMesh&&kt.skinning===!1||!L.isSkinnedMesh&&kt.skinning===!0||L.isInstancedMesh&&kt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&kt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&kt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&kt.instancingMorph===!1&&L.morphTexture!==null||kt.envMap!==Et||z.fog===!0&&kt.fog!==$||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==pt.numPlanes||kt.numIntersection!==pt.numIntersection)||kt.vertexAlphas!==_t||kt.vertexTangents!==bt||kt.morphTargets!==Rt||kt.morphNormals!==Xt||kt.morphColors!==oe||kt.toneMapping!==se||kt.morphTargetsCount!==jt)&&(ae=!0):(ae=!0,kt.__version=z.version);let hn=kt.currentProgram;ae===!0&&(hn=ci(z,V,L));let Xn=!1,Ye=!1,Yn=!1;const me=hn.getUniforms(),dn=kt.uniforms;if(Mt.useProgram(hn.program)&&(Xn=!0,Ye=!0,Yn=!0),z.id!==_&&(_=z.id,Ye=!0),Xn||y!==R){Mt.buffers.depth.getReversed()?(ht.copy(R.projectionMatrix),bA(ht),BA(ht),me.setValue(Q,"projectionMatrix",ht)):me.setValue(Q,"projectionMatrix",R.projectionMatrix),me.setValue(Q,"viewMatrix",R.matrixWorldInverse);const bn=me.map.cameraPosition;bn!==void 0&&bn.setValue(Q,xt.setFromMatrixPosition(R.matrixWorld)),vt.logarithmicDepthBuffer&&me.setValue(Q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&me.setValue(Q,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,Ye=!0,Yn=!0)}if(L.isSkinnedMesh){me.setOptional(Q,L,"bindMatrix"),me.setOptional(Q,L,"bindMatrixInverse");const Ge=L.skeleton;Ge&&(Ge.boneTexture===null&&Ge.computeBoneTexture(),me.setValue(Q,"boneTexture",Ge.boneTexture,P))}L.isBatchedMesh&&(me.setOptional(Q,L,"batchingTexture"),me.setValue(Q,"batchingTexture",L._matricesTexture,P),me.setOptional(Q,L,"batchingIdTexture"),me.setValue(Q,"batchingIdTexture",L._indirectTexture,P),me.setOptional(Q,L,"batchingColorTexture"),L._colorsTexture!==null&&me.setValue(Q,"batchingColorTexture",L._colorsTexture,P));const bi=U.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&Ht.update(L,U,hn),(Ye||kt.receiveShadow!==L.receiveShadow)&&(kt.receiveShadow=L.receiveShadow,me.setValue(Q,"receiveShadow",L.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(dn.envMap.value=Et,dn.flipEnvMap.value=Et.isCubeTexture&&Et.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&V.environment!==null&&(dn.envMapIntensity.value=V.environmentIntensity),Ye&&(me.setValue(Q,"toneMappingExposure",E.toneMappingExposure),kt.needsLights&&$o(dn,Yn),$&&z.fog===!0&&Ct.refreshFogUniforms(dn,$),Ct.refreshMaterialUniforms(dn,z,O,G,g.state.transmissionRenderTarget[R.id]),Eo.upload(Q,Rr(kt),dn,P)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Eo.upload(Q,Rr(kt),dn,P),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&me.setValue(Q,"center",L.center),me.setValue(Q,"modelViewMatrix",L.modelViewMatrix),me.setValue(Q,"normalMatrix",L.normalMatrix),me.setValue(Q,"modelMatrix",L.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Ge=z.uniformsGroups;for(let bn=0,li=Ge.length;bn<li;bn++){const El=Ge[bn];H.update(El,hn),H.bind(El,hn)}}return hn}function $o(R,V){R.ambientLightColor.needsUpdate=V,R.lightProbe.needsUpdate=V,R.directionalLights.needsUpdate=V,R.directionalLightShadows.needsUpdate=V,R.pointLights.needsUpdate=V,R.pointLightShadows.needsUpdate=V,R.spotLights.needsUpdate=V,R.spotLightShadows.needsUpdate=V,R.rectAreaLights.needsUpdate=V,R.hemisphereLights.needsUpdate=V}function Si(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(R,V,U){St.get(R.texture).__webglTexture=V,St.get(R.depthTexture).__webglTexture=U;const z=St.get(R);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=U===void 0,z.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,V){const U=St.get(R);U.__webglFramebuffer=V,U.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(R,V=0,U=0){B=R,v=V,I=U;let z=!0,L=null,$=!1,ct=!1;if(R){const Et=St.get(R);if(Et.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(Q.FRAMEBUFFER,null),z=!1;else if(Et.__webglFramebuffer===void 0)P.setupRenderTarget(R);else if(Et.__hasExternalTextures)P.rebindTextures(R,St.get(R.texture).__webglTexture,St.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Rt=R.depthTexture;if(Et.__boundDepthTexture!==Rt){if(Rt!==null&&St.has(Rt)&&(R.width!==Rt.image.width||R.height!==Rt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(R)}}const _t=R.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ct=!0);const bt=St.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(bt[V])?L=bt[V][U]:L=bt[V],$=!0):R.samples>0&&P.useMultisampledRTT(R)===!1?L=St.get(R).__webglMultisampledFramebuffer:Array.isArray(bt)?L=bt[U]:L=bt,b.copy(R.viewport),S.copy(R.scissor),D=R.scissorTest}else b.copy(J).multiplyScalar(O).floor(),S.copy(tt).multiplyScalar(O).floor(),D=rt;if(Mt.bindFramebuffer(Q.FRAMEBUFFER,L)&&z&&Mt.drawBuffers(R,L),Mt.viewport(b),Mt.scissor(S),Mt.setScissorTest(D),$){const Et=St.get(R.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+V,Et.__webglTexture,U)}else if(ct){const Et=St.get(R.texture),_t=V||0;Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Et.__webglTexture,U||0,_t)}_=-1},this.readRenderTargetPixels=function(R,V,U,z,L,$,ct){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ct!==void 0&&(mt=mt[ct]),mt){Mt.bindFramebuffer(Q.FRAMEBUFFER,mt);try{const Et=R.texture,_t=Et.format,bt=Et.type;if(!vt.textureFormatReadable(_t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!vt.textureTypeReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=R.width-z&&U>=0&&U<=R.height-L&&Q.readPixels(V,U,z,L,qt.convert(_t),qt.convert(bt),$)}finally{const Et=B!==null?St.get(B).__webglFramebuffer:null;Mt.bindFramebuffer(Q.FRAMEBUFFER,Et)}}},this.readRenderTargetPixelsAsync=async function(R,V,U,z,L,$,ct){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=St.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&ct!==void 0&&(mt=mt[ct]),mt){const Et=R.texture,_t=Et.format,bt=Et.type;if(!vt.textureFormatReadable(_t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!vt.textureTypeReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=R.width-z&&U>=0&&U<=R.height-L){Mt.bindFramebuffer(Q.FRAMEBUFFER,mt);const Rt=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Rt),Q.bufferData(Q.PIXEL_PACK_BUFFER,$.byteLength,Q.STREAM_READ),Q.readPixels(V,U,z,L,qt.convert(_t),qt.convert(bt),0);const Xt=B!==null?St.get(B).__webglFramebuffer:null;Mt.bindFramebuffer(Q.FRAMEBUFFER,Xt);const oe=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await SA(Q,oe,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Rt),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,$),Q.deleteBuffer(Rt),Q.deleteSync(oe),$}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,V=null,U=0){R.isTexture!==!0&&(cr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,R=arguments[1]);const z=Math.pow(2,-U),L=Math.floor(R.image.width*z),$=Math.floor(R.image.height*z),ct=V!==null?V.x:0,mt=V!==null?V.y:0;P.setTexture2D(R,0),Q.copyTexSubImage2D(Q.TEXTURE_2D,U,0,0,ct,mt,L,$),Mt.unbindTexture()},this.copyTextureToTexture=function(R,V,U=null,z=null,L=0){R.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1],V=arguments[2],L=arguments[3]||0,U=null);let $,ct,mt,Et,_t,bt,Rt,Xt,oe;const se=R.isCompressedTexture?R.mipmaps[L]:R.image;U!==null?($=U.max.x-U.min.x,ct=U.max.y-U.min.y,mt=U.isBox3?U.max.z-U.min.z:1,Et=U.min.x,_t=U.min.y,bt=U.isBox3?U.min.z:0):($=se.width,ct=se.height,mt=se.depth||1,Et=0,_t=0,bt=0),z!==null?(Rt=z.x,Xt=z.y,oe=z.z):(Rt=0,Xt=0,oe=0);const ye=qt.convert(V.format),jt=qt.convert(V.type);let kt;V.isData3DTexture?(P.setTexture3D(V,0),kt=Q.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(P.setTexture2DArray(V,0),kt=Q.TEXTURE_2D_ARRAY):(P.setTexture2D(V,0),kt=Q.TEXTURE_2D),Q.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,V.flipY),Q.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),Q.pixelStorei(Q.UNPACK_ALIGNMENT,V.unpackAlignment);const wn=Q.getParameter(Q.UNPACK_ROW_LENGTH),ae=Q.getParameter(Q.UNPACK_IMAGE_HEIGHT),hn=Q.getParameter(Q.UNPACK_SKIP_PIXELS),Xn=Q.getParameter(Q.UNPACK_SKIP_ROWS),Ye=Q.getParameter(Q.UNPACK_SKIP_IMAGES);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,se.width),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,se.height),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,Et),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,_t),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,bt);const Yn=R.isDataArrayTexture||R.isData3DTexture,me=V.isDataArrayTexture||V.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const dn=St.get(R),bi=St.get(V),Ge=St.get(dn.__renderTarget),bn=St.get(bi.__renderTarget);Mt.bindFramebuffer(Q.READ_FRAMEBUFFER,Ge.__webglFramebuffer),Mt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,bn.__webglFramebuffer);for(let li=0;li<mt;li++)Yn&&Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,St.get(R).__webglTexture,L,bt+li),R.isDepthTexture?(me&&Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,St.get(V).__webglTexture,L,oe+li),Q.blitFramebuffer(Et,_t,$,ct,Rt,Xt,$,ct,Q.DEPTH_BUFFER_BIT,Q.NEAREST)):me?Q.copyTexSubImage3D(kt,L,Rt,Xt,oe+li,Et,_t,$,ct):Q.copyTexSubImage2D(kt,L,Rt,Xt,oe+li,Et,_t,$,ct);Mt.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else me?R.isDataTexture||R.isData3DTexture?Q.texSubImage3D(kt,L,Rt,Xt,oe,$,ct,mt,ye,jt,se.data):V.isCompressedArrayTexture?Q.compressedTexSubImage3D(kt,L,Rt,Xt,oe,$,ct,mt,ye,se.data):Q.texSubImage3D(kt,L,Rt,Xt,oe,$,ct,mt,ye,jt,se):R.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,L,Rt,Xt,$,ct,ye,jt,se.data):R.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,L,Rt,Xt,se.width,se.height,ye,se.data):Q.texSubImage2D(Q.TEXTURE_2D,L,Rt,Xt,$,ct,ye,jt,se);Q.pixelStorei(Q.UNPACK_ROW_LENGTH,wn),Q.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,ae),Q.pixelStorei(Q.UNPACK_SKIP_PIXELS,hn),Q.pixelStorei(Q.UNPACK_SKIP_ROWS,Xn),Q.pixelStorei(Q.UNPACK_SKIP_IMAGES,Ye),L===0&&V.generateMipmaps&&Q.generateMipmap(kt),Mt.unbindTexture()},this.copyTextureToTexture3D=function(R,V,U=null,z=null,L=0){return R.isTexture!==!0&&(cr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),U=arguments[0]||null,z=arguments[1]||null,R=arguments[2],V=arguments[3],L=arguments[4]||0),cr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,V,U,z,L)},this.initRenderTarget=function(R){St.get(R).__webglFramebuffer===void 0&&P.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?P.setTextureCube(R,0):R.isData3DTexture?P.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?P.setTexture2DArray(R,0):P.setTexture2D(R,0),Mt.unbindTexture()},this.resetState=function(){v=0,I=0,B=null,Mt.reset(),he.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}class $c{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new K(t),this.near=e,this.far=n}clone(){return new $c(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Ou extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class tl extends We{constructor(t=null,e=1,n=1,i,r,o,a,c,l=yn,h=yn,f,d){super(null,o,a,c,l,h,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class xh extends ie{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ys=new $t,Mh=new $t,to=[],Eh=new ns,Ng=new $t,$s=new Qt,tr=new is;class fe extends Qt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new xh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ng)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ns),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),Eh.copy(t.boundingBox).applyMatrix4(ys),this.boundingBox.union(Eh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new is),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ys),tr.copy(t.boundingSphere).applyMatrix4(ys),this.boundingSphere.union(tr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if($s.geometry=this.geometry,$s.material=this.material,$s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tr.copy(this.boundingSphere),tr.applyMatrix4(n),t.ray.intersectsSphere(tr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ys),Mh.multiplyMatrices(n,ys),$s.matrixWorld=Mh,$s.raycast(t,to);for(let o=0,a=to.length;o<a;o++){const c=to[o];c.instanceId=r,c.object=this,e.push(c)}to.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new xh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new tl(new Float32Array(i*this.count),i,this.count,xi,ln));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Gu extends ai{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new K(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Do=new N,Lo=new N,vh=new $t,er=new Kc,eo=new is,ba=new N,yh=new N;class kg extends Re{constructor(t=new re,e=new Gu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Do.fromBufferAttribute(e,i-1),Lo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Do.distanceTo(Lo);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(i),eo.radius+=r,t.ray.intersectsSphere(eo)===!1)return;vh.copy(i).invert(),er.copy(t.ray).applyMatrix4(vh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),A=Math.min(h.count,o.start+o.count);for(let m=u,p=A-1;m<p;m+=l){const g=h.getX(m),x=h.getX(m+1),M=no(this,t,er,c,g,x);M&&e.push(M)}if(this.isLineLoop){const m=h.getX(A-1),p=h.getX(u),g=no(this,t,er,c,m,p);g&&e.push(g)}}else{const u=Math.max(0,o.start),A=Math.min(d.count,o.start+o.count);for(let m=u,p=A-1;m<p;m+=l){const g=no(this,t,er,c,m,m+1);g&&e.push(g)}if(this.isLineLoop){const m=no(this,t,er,c,A-1,u);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function no(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(Do.fromBufferAttribute(o,i),Lo.fromBufferAttribute(o,r),e.distanceSqToSegment(Do,Lo,ba,yh)>n)return;ba.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ba);if(!(c<t.near||c>t.far))return{distance:c,point:yh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const _h=new N,wh=new N;class zg extends kg{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)_h.fromBufferAttribute(e,i),wh.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+_h.distanceTo(wh);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class qo extends ai{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new K(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Ch=new $t,Tc=new Kc,io=new is,so=new N;class el extends Re{constructor(t=new re,e=new qo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),io.copy(n.boundingSphere),io.applyMatrix4(i),io.radius+=r,t.ray.intersectsSphere(io)===!1)return;Ch.copy(i).invert(),Tc.copy(t.ray).applyMatrix4(Ch);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let A=d,m=u;A<m;A++){const p=l.getX(A);so.fromBufferAttribute(f,p),Ih(so,p,c,i,t,e,this)}}else{const d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let A=d,m=u;A<m;A++)so.fromBufferAttribute(f,A),Ih(so,A,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Ih(s,t,e,n,i,r,o){const a=Tc.distanceSqToPoint(s);if(a<e){const c=new N;Tc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Xo extends We{constructor(t,e,n,i,r,o,a,c,l,h,f,d){super(null,o,a,c,l,h,i,r,f,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class Og extends Xo{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Gn,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gg extends Xo{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,qi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class _n extends We{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class qn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,u=(o-h)/d;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new At:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new N,i=[],r=[],o=[],a=new N,c=new $t;for(let u=0;u<=t;u++){const A=u/t;i[u]=this.getTangentAt(A,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const A=Math.acos(Ne(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,A))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Ne(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let A=1;A<=t;A++)r[A].applyMatrix4(c.makeRotationAxis(i[A],u*A)),o[A].crossVectors(i[A],r[A])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class nl extends qn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new At){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Hg extends nl{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function il(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,i(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const ro=new N,Ba=new il,Ta=new il,Ra=new il;class Vg extends qn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(ro.subVectors(i[0],i[1]).add(i[0]),l=ro);const f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(ro.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=ro),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let A=Math.pow(l.distanceToSquared(f),u),m=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);m<1e-4&&(m=1),A<1e-4&&(A=m),p<1e-4&&(p=m),Ba.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,A,m,p),Ta.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,A,m,p),Ra.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,A,m,p)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Ta.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Ra.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(Ba.calc(c),Ta.calc(c),Ra.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Sh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Wg(s,t){const e=1-s;return e*e*t}function qg(s,t){return 2*(1-s)*s*t}function Xg(s,t){return s*s*t}function pr(s,t,e,n){return Wg(s,t)+qg(s,e)+Xg(s,n)}function Yg(s,t){const e=1-s;return e*e*e*t}function Jg(s,t){const e=1-s;return 3*e*e*s*t}function Kg(s,t){return 3*(1-s)*s*s*t}function jg(s,t){return s*s*s*t}function mr(s,t,e,n,i){return Yg(s,t)+Jg(s,e)+Kg(s,n)+jg(s,i)}class Hu extends qn{constructor(t=new At,e=new At,n=new At,i=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new At){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(t,i.x,r.x,o.x,a.x),mr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Zg extends qn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(mr(t,i.x,r.x,o.x,a.x),mr(t,i.y,r.y,o.y,a.y),mr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Vu extends qn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class $g extends qn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Wu extends qn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(pr(t,i.x,r.x,o.x),pr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class t1 extends qn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(pr(t,i.x,r.x,o.x),pr(t,i.y,r.y,o.y),pr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class qu extends qn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Sh(a,c.x,l.x,h.x,f.x),Sh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new At().fromArray(i))}return this}}var Rc=Object.freeze({__proto__:null,ArcCurve:Hg,CatmullRomCurve3:Vg,CubicBezierCurve:Hu,CubicBezierCurve3:Zg,EllipseCurve:nl,LineCurve:Vu,LineCurve3:$g,QuadraticBezierCurve:Wu,QuadraticBezierCurve3:t1,SplineCurve:qu});class e1 extends qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Rc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Rc[i.type]().fromJSON(i))}return this}}class Dc extends e1{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Vu(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Wu(this.currentPoint.clone(),new At(t,e),new At(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Hu(this.currentPoint.clone(),new At(t,e),new At(n,i),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new qu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new nl(t,e,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class br extends re{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ne(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new N,d=new At,u=new N,A=new N,m=new N;let p=0,g=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-p,u.z=g*0,m.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:p=t[x+1].x-t[x].x,g=t[x+1].y-t[x].y,u.x=g*1,u.y=-p,u.z=g*0,A.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),c.push(u.x,u.y,u.z),m.copy(A)}for(let x=0;x<=e;x++){const M=n+x*h*i,E=Math.sin(M),w=Math.cos(M);for(let v=0;v<=t.length-1;v++){f.x=t[v].x*E,f.y=t[v].y,f.z=t[v].x*w,o.push(f.x,f.y,f.z),d.x=x/e,d.y=v/(t.length-1),a.push(d.x,d.y);const I=c[3*v+0]*E,B=c[3*v+1],_=c[3*v+0]*w;l.push(I,B,_)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const E=M+x*t.length,w=E,v=E+t.length,I=E+t.length+1,B=E+1;r.push(w,v,B),r.push(I,B,v)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new br(t.points,t.segments,t.phiStart,t.phiLength)}}class sl extends br{constructor(t=1,e=1,n=4,i=8){const r=new Dc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new sl(t.radius,t.length,t.capSegments,t.radialSegments)}}class Gt extends re{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],d=[],u=[];let A=0;const m=[],p=n/2;let g=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(u,2));function x(){const E=new N,w=new N;let v=0;const I=(e-t)/n;for(let B=0;B<=r;B++){const _=[],y=B/r,b=y*(e-t)+t;for(let S=0;S<=i;S++){const D=S/i,k=D*c+a,F=Math.sin(k),C=Math.cos(k);w.x=b*F,w.y=-y*n+p,w.z=b*C,f.push(w.x,w.y,w.z),E.set(F,I,C).normalize(),d.push(E.x,E.y,E.z),u.push(D,1-y),_.push(A++)}m.push(_)}for(let B=0;B<i;B++)for(let _=0;_<r;_++){const y=m[_][B],b=m[_+1][B],S=m[_+1][B+1],D=m[_][B+1];(t>0||_!==0)&&(h.push(y,b,D),v+=3),(e>0||_!==r-1)&&(h.push(b,S,D),v+=3)}l.addGroup(g,v,0),g+=v}function M(E){const w=A,v=new At,I=new N;let B=0;const _=E===!0?t:e,y=E===!0?1:-1;for(let S=1;S<=i;S++)f.push(0,p*y,0),d.push(0,y,0),u.push(.5,.5),A++;const b=A;for(let S=0;S<=i;S++){const k=S/i*c+a,F=Math.cos(k),C=Math.sin(k);I.x=_*C,I.y=p*y,I.z=_*F,f.push(I.x,I.y,I.z),d.push(0,y,0),v.x=F*.5+.5,v.y=C*.5*y+.5,u.push(v.x,v.y),A++}for(let S=0;S<i;S++){const D=w+S,k=b+S;E===!0?h.push(k,k+1,D):h.push(k+1,k,D),B+=3}l.addGroup(g,B,E===!0?1:2),g+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ji extends Gt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ji(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class rl extends re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new N,E=new N,w=new N;for(let v=0;v<e.length;v+=3)u(e[v+0],M),u(e[v+1],E),u(e[v+2],w),c(M,E,w,x)}function c(x,M,E,w){const v=w+1,I=[];for(let B=0;B<=v;B++){I[B]=[];const _=x.clone().lerp(E,B/v),y=M.clone().lerp(E,B/v),b=v-B;for(let S=0;S<=b;S++)S===0&&B===v?I[B][S]=_:I[B][S]=_.clone().lerp(y,S/b)}for(let B=0;B<v;B++)for(let _=0;_<2*(v-B)-1;_++){const y=Math.floor(_/2);_%2===0?(d(I[B][y+1]),d(I[B+1][y]),d(I[B][y])):(d(I[B][y+1]),d(I[B+1][y+1]),d(I[B+1][y]))}}function l(x){const M=new N;for(let E=0;E<r.length;E+=3)M.x=r[E+0],M.y=r[E+1],M.z=r[E+2],M.normalize().multiplyScalar(x),r[E+0]=M.x,r[E+1]=M.y,r[E+2]=M.z}function h(){const x=new N;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const E=p(x)/2/Math.PI+.5,w=g(x)/Math.PI+.5;o.push(E,1-w)}A(),f()}function f(){for(let x=0;x<o.length;x+=6){const M=o[x+0],E=o[x+2],w=o[x+4],v=Math.max(M,E,w),I=Math.min(M,E,w);v>.9&&I<.1&&(M<.2&&(o[x+0]+=1),E<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,M){const E=x*3;M.x=t[E+0],M.y=t[E+1],M.z=t[E+2]}function A(){const x=new N,M=new N,E=new N,w=new N,v=new At,I=new At,B=new At;for(let _=0,y=0;_<r.length;_+=9,y+=6){x.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),E.set(r[_+6],r[_+7],r[_+8]),v.set(o[y+0],o[y+1]),I.set(o[y+2],o[y+3]),B.set(o[y+4],o[y+5]),w.copy(x).add(M).add(E).divideScalar(3);const b=p(w);m(v,y+0,x,b),m(I,y+2,M,b),m(B,y+4,E,b)}}function m(x,M,E,w){w<0&&x.x===1&&(o[M]=x.x-1),E.x===0&&E.z===0&&(o[M]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function g(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rl(t.vertices,t.indices,t.radius,t.details)}}class ss extends Dc{constructor(t){super(t),this.uuid=es(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Dc().fromJSON(i))}return this}}const n1={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Xu(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,d,u;if(n&&(r=a1(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let A=e;A<i;A+=e)f=s[A],d=s[A+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return yr(r,o,e,a,c,u,0),o}};function Xu(s,t,e,n,i){let r,o;if(i===x1(s,t,e,n)>0)for(r=t;r<e;r+=n)o=bh(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=bh(r,s[r],s[r+1],o);return o&&Yo(o,o.next)&&(wr(o),o=o.next),o}function Ki(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Yo(e,e.next)||Be(e.prev,e,e.next)===0)){if(wr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function yr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&f1(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?s1(s,n,i,r):i1(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),wr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=r1(Ki(s),t,e),yr(s,t,e,n,i,r,2)):o===2&&o1(s,t,e,n,i,r):yr(Ki(s),t,e,n,i,r,1);break}}}function i1(s){const t=s.prev,e=s,n=s.next;if(Be(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l;let A=n.next;for(;A!==t;){if(A.x>=h&&A.x<=d&&A.y>=f&&A.y<=u&&Bs(i,a,r,c,o,l,A.x,A.y)&&Be(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function s1(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Be(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,f=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,A=h<f?h<d?h:d:f<d?f:d,m=a>c?a>l?a:l:c>l?c:l,p=h>f?h>d?h:d:f>d?f:d,g=Lc(u,A,t,e,n),x=Lc(m,p,t,e,n);let M=s.prevZ,E=s.nextZ;for(;M&&M.z>=g&&E&&E.z<=x;){if(M.x>=u&&M.x<=m&&M.y>=A&&M.y<=p&&M!==i&&M!==o&&Bs(a,h,c,f,l,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0||(M=M.prevZ,E.x>=u&&E.x<=m&&E.y>=A&&E.y<=p&&E!==i&&E!==o&&Bs(a,h,c,f,l,d,E.x,E.y)&&Be(E.prev,E,E.next)>=0))return!1;E=E.nextZ}for(;M&&M.z>=g;){if(M.x>=u&&M.x<=m&&M.y>=A&&M.y<=p&&M!==i&&M!==o&&Bs(a,h,c,f,l,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;E&&E.z<=x;){if(E.x>=u&&E.x<=m&&E.y>=A&&E.y<=p&&E!==i&&E!==o&&Bs(a,h,c,f,l,d,E.x,E.y)&&Be(E.prev,E,E.next)>=0)return!1;E=E.nextZ}return!0}function r1(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Yo(i,r)&&Yu(i,n,n.next,r)&&_r(i,r)&&_r(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),wr(n),wr(n.next),n=s=r),n=n.next}while(n!==s);return Ki(n)}function o1(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&p1(o,a)){let c=Ju(o,a);o=Ki(o,o.next),c=Ki(c,c.next),yr(o,t,e,n,i,r,0),yr(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function a1(s,t,e,n){const i=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Xu(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(d1(l));for(i.sort(c1),r=0;r<i.length;r++)e=l1(i[r],e);return e}function c1(s,t){return s.x-t.x}function l1(s,t){const e=h1(s,t);if(!e)return t;const n=Ju(e,s);return Ki(n,n.next),Ki(e,e.next)}function h1(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,f;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Bs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),_r(e,s)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&u1(i,e)))&&(i=e,h=f)),e=e.next;while(e!==a);return i}function u1(s,t){return Be(s.prev,s,t.prev)<0&&Be(t.next,s,s.next)<0}function f1(s,t,e,n){let i=s;do i.z===0&&(i.z=Lc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,A1(i)}function A1(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function Lc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function d1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Bs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function p1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!m1(s,t)&&(_r(s,t)&&_r(t,s)&&g1(s,t)&&(Be(s.prev,s,t.prev)||Be(s,t.prev,t))||Yo(s,t)&&Be(s.prev,s,s.next)>0&&Be(t.prev,t,t.next)>0)}function Be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Yo(s,t){return s.x===t.x&&s.y===t.y}function Yu(s,t,e,n){const i=ao(Be(s,t,e)),r=ao(Be(s,t,n)),o=ao(Be(e,n,s)),a=ao(Be(e,n,t));return!!(i!==r&&o!==a||i===0&&oo(s,e,t)||r===0&&oo(s,n,t)||o===0&&oo(e,s,n)||a===0&&oo(e,t,n))}function oo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ao(s){return s>0?1:s<0?-1:0}function m1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Yu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function _r(s,t){return Be(s.prev,s,s.next)<0?Be(s,t,s.next)>=0&&Be(s,s.prev,t)>=0:Be(s,t,s.prev)<0||Be(s,s.next,t)<0}function g1(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ju(s,t){const e=new Pc(s.i,s.x,s.y),n=new Pc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function bh(s,t,e,n){const i=new Pc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function wr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Pc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function x1(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class yi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return yi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Bh(t),Th(n,t);let o=t.length;e.forEach(Bh);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Th(n,e[c]);const a=n1.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Bh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Th(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ys extends re{constructor(t=new ss([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Wt(i,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:u-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:M1;let M,E=!1,w,v,I,B;g&&(M=g.getSpacedPoints(h),E=!0,d=!1,w=g.computeFrenetFrames(h,!1),v=new N,I=new N,B=new N),d||(p=0,u=0,A=0,m=0);const _=a.extractPoints(l);let y=_.shape;const b=_.holes;if(!yi.isClockWise(y)){y=y.reverse();for(let j=0,ft=b.length;j<ft;j++){const Q=b[j];yi.isClockWise(Q)&&(b[j]=Q.reverse())}}const D=yi.triangulateShape(y,b),k=y;for(let j=0,ft=b.length;j<ft;j++){const Q=b[j];y=y.concat(Q)}function F(j,ft,Q){return ft||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(ft,Q)}const C=y.length,G=D.length;function O(j,ft,Q){let wt,lt,vt;const Mt=j.x-ft.x,Nt=j.y-ft.y,St=Q.x-j.x,P=Q.y-j.y,T=Mt*Mt+Nt*Nt,q=Mt*P-Nt*St;if(Math.abs(q)>Number.EPSILON){const it=Math.sqrt(T),ut=Math.sqrt(St*St+P*P),st=ft.x-Nt/it,Ut=ft.y+Mt/it,Ct=Q.x-P/ut,Dt=Q.y+St/ut,te=((Ct-st)*P-(Dt-Ut)*St)/(Mt*P-Nt*St);wt=st+Mt*te-j.x,lt=Ut+Nt*te-j.y;const pt=wt*wt+lt*lt;if(pt<=2)return new At(wt,lt);vt=Math.sqrt(pt/2)}else{let it=!1;Mt>Number.EPSILON?St>Number.EPSILON&&(it=!0):Mt<-Number.EPSILON?St<-Number.EPSILON&&(it=!0):Math.sign(Nt)===Math.sign(P)&&(it=!0),it?(wt=-Nt,lt=Mt,vt=Math.sqrt(T)):(wt=Mt,lt=Nt,vt=Math.sqrt(T/2))}return new At(wt/vt,lt/vt)}const X=[];for(let j=0,ft=k.length,Q=ft-1,wt=j+1;j<ft;j++,Q++,wt++)Q===ft&&(Q=0),wt===ft&&(wt=0),X[j]=O(k[j],k[Q],k[wt]);const Y=[];let J,tt=X.concat();for(let j=0,ft=b.length;j<ft;j++){const Q=b[j];J=[];for(let wt=0,lt=Q.length,vt=lt-1,Mt=wt+1;wt<lt;wt++,vt++,Mt++)vt===lt&&(vt=0),Mt===lt&&(Mt=0),J[wt]=O(Q[wt],Q[vt],Q[Mt]);Y.push(J),tt=tt.concat(J)}for(let j=0;j<p;j++){const ft=j/p,Q=u*Math.cos(ft*Math.PI/2),wt=A*Math.sin(ft*Math.PI/2)+m;for(let lt=0,vt=k.length;lt<vt;lt++){const Mt=F(k[lt],X[lt],wt);ht(Mt.x,Mt.y,-Q)}for(let lt=0,vt=b.length;lt<vt;lt++){const Mt=b[lt];J=Y[lt];for(let Nt=0,St=Mt.length;Nt<St;Nt++){const P=F(Mt[Nt],J[Nt],wt);ht(P.x,P.y,-Q)}}}const rt=A+m;for(let j=0;j<C;j++){const ft=d?F(y[j],tt[j],rt):y[j];E?(I.copy(w.normals[0]).multiplyScalar(ft.x),v.copy(w.binormals[0]).multiplyScalar(ft.y),B.copy(M[0]).add(I).add(v),ht(B.x,B.y,B.z)):ht(ft.x,ft.y,0)}for(let j=1;j<=h;j++)for(let ft=0;ft<C;ft++){const Q=d?F(y[ft],tt[ft],rt):y[ft];E?(I.copy(w.normals[j]).multiplyScalar(Q.x),v.copy(w.binormals[j]).multiplyScalar(Q.y),B.copy(M[j]).add(I).add(v),ht(B.x,B.y,B.z)):ht(Q.x,Q.y,f/h*j)}for(let j=p-1;j>=0;j--){const ft=j/p,Q=u*Math.cos(ft*Math.PI/2),wt=A*Math.sin(ft*Math.PI/2)+m;for(let lt=0,vt=k.length;lt<vt;lt++){const Mt=F(k[lt],X[lt],wt);ht(Mt.x,Mt.y,f+Q)}for(let lt=0,vt=b.length;lt<vt;lt++){const Mt=b[lt];J=Y[lt];for(let Nt=0,St=Mt.length;Nt<St;Nt++){const P=F(Mt[Nt],J[Nt],wt);E?ht(P.x,P.y+M[h-1].y,M[h-1].x+Q):ht(P.x,P.y,f+Q)}}}W(),et();function W(){const j=i.length/3;if(d){let ft=0,Q=C*ft;for(let wt=0;wt<G;wt++){const lt=D[wt];nt(lt[2]+Q,lt[1]+Q,lt[0]+Q)}ft=h+p*2,Q=C*ft;for(let wt=0;wt<G;wt++){const lt=D[wt];nt(lt[0]+Q,lt[1]+Q,lt[2]+Q)}}else{for(let ft=0;ft<G;ft++){const Q=D[ft];nt(Q[2],Q[1],Q[0])}for(let ft=0;ft<G;ft++){const Q=D[ft];nt(Q[0]+C*h,Q[1]+C*h,Q[2]+C*h)}}n.addGroup(j,i.length/3-j,0)}function et(){const j=i.length/3;let ft=0;ot(k,ft),ft+=k.length;for(let Q=0,wt=b.length;Q<wt;Q++){const lt=b[Q];ot(lt,ft),ft+=lt.length}n.addGroup(j,i.length/3-j,1)}function ot(j,ft){let Q=j.length;for(;--Q>=0;){const wt=Q;let lt=Q-1;lt<0&&(lt=j.length-1);for(let vt=0,Mt=h+p*2;vt<Mt;vt++){const Nt=C*vt,St=C*(vt+1),P=ft+wt+Nt,T=ft+lt+Nt,q=ft+lt+St,it=ft+wt+St;xt(P,T,q,it)}}}function ht(j,ft,Q){c.push(j),c.push(ft),c.push(Q)}function nt(j,ft,Q){gt(j),gt(ft),gt(Q);const wt=i.length/3,lt=x.generateTopUV(n,i,wt-3,wt-2,wt-1);dt(lt[0]),dt(lt[1]),dt(lt[2])}function xt(j,ft,Q,wt){gt(j),gt(ft),gt(wt),gt(ft),gt(Q),gt(wt);const lt=i.length/3,vt=x.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);dt(vt[0]),dt(vt[1]),dt(vt[3]),dt(vt[1]),dt(vt[2]),dt(vt[3])}function gt(j){i.push(c[j*3+0]),i.push(c[j*3+1]),i.push(c[j*3+2])}function dt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return E1(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Rc[i.type]().fromJSON(i)),new Ys(n,t.options)}}const M1={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new At(r,o),new At(a,c),new At(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[i*3],u=t[i*3+1],A=t[i*3+2],m=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new At(o,1-c),new At(l,1-f),new At(d,1-A),new At(m,1-g)]:[new At(a,1-c),new At(h,1-f),new At(u,1-A),new At(p,1-g)]}};function E1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Wi extends rl{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wi(t.radius,t.detail)}}class ol extends re{constructor(t=new ss([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Wt(i,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function l(h){const f=i.length/3,d=h.extractPoints(e);let u=d.shape;const A=d.holes;yi.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=A.length;p<g;p++){const x=A[p];yi.isClockWise(x)===!0&&(A[p]=x.reverse())}const m=yi.triangulateShape(u,A);for(let p=0,g=A.length;p<g;p++){const x=A[p];u=u.concat(x)}for(let p=0,g=u.length;p<g;p++){const x=u[p];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,g=m.length;p<g;p++){const x=m[p],M=x[0]+f,E=x[1]+f,w=x[2]+f;n.push(M,E,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return v1(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new ol(n,t.curveSegments)}}function v1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class we extends re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new N,d=new N,u=[],A=[],m=[],p=[];for(let g=0;g<=n;g++){const x=[],M=g/n;let E=0;g===0&&o===0?E=.5/e:g===n&&c===Math.PI&&(E=-.5/e);for(let w=0;w<=e;w++){const v=w/e;f.x=-t*Math.cos(i+v*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(i+v*r)*Math.sin(o+M*a),A.push(f.x,f.y,f.z),d.copy(f).normalize(),m.push(d.x,d.y,d.z),p.push(v+E,1-M),x.push(l++)}h.push(x)}for(let g=0;g<n;g++)for(let x=0;x<e;x++){const M=h[g][x+1],E=h[g][x],w=h[g+1][x],v=h[g+1][x+1];(g!==0||o>0)&&u.push(M,E,v),(g!==n-1||c<Math.PI)&&u.push(E,w,v)}this.setIndex(u),this.setAttribute("position",new Wt(A,3)),this.setAttribute("normal",new Wt(m,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hs extends re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new N,f=new N,d=new N;for(let u=0;u<=n;u++)for(let A=0;A<=i;A++){const m=A/i*r,p=u/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(m),f.y=(t+e*Math.cos(p))*Math.sin(m),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(A/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let A=1;A<=i;A++){const m=(i+1)*u+A-1,p=(i+1)*(u-1)+A-1,g=(i+1)*(u-1)+A,x=(i+1)*u+A;o.push(m,p,x),o.push(p,g,x)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Cr extends ai{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new K(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class y1 extends ai{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new K(16777215),this.specular=new K(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ce extends ai{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new K(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ho,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=Oo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Rh={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class _1{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){const u=l[f],A=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return A}return null}}}const w1=new _1;class al{constructor(t){this.manager=t!==void 0?t:w1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}al.DEFAULT_MATERIAL_NAME="__DEFAULT";const ti={};class C1 extends Error{constructor(t,e){super(t),this.response=e}}class Da extends al{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Rh.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ti[t]!==void 0){ti[t].push({onLoad:e,onProgress:n,onError:i});return}ti[t]=[],ti[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=ti[t],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=d?parseInt(d):0,A=u!==0;let m=0;const p=new ReadableStream({start(g){x();function x(){f.read().then(({done:M,value:E})=>{if(M)g.close();else{m+=E.byteLength;const w=new ProgressEvent("progress",{lengthComputable:A,loaded:m,total:u});for(let v=0,I=h.length;v<I;v++){const B=h[v];B.onProgress&&B.onProgress(w)}g.enqueue(E),x()}},M=>{g.error(M)})}}});return new Response(p)}else throw new C1(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return l.arrayBuffer().then(A=>u.decode(A))}}}).then(l=>{Rh.add(t,l);const h=ti[t];delete ti[t];for(let f=0,d=h.length;f<d;f++){const u=h[f];u.onLoad&&u.onLoad(l)}}).catch(l=>{const h=ti[t];if(h===void 0)throw this.manager.itemError(t),l;delete ti[t];for(let f=0,d=h.length;f<d;f++){const u=h[f];u.onError&&u.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Jo extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new K(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class I1 extends Jo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const La=new $t,Dh=new N,Lh=new N;class cl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jc,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Dh),Lh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Lh),e.updateMatrixWorld(),La.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(La),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(La)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class S1 extends cl{constructor(){super(new un(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Os*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class b1 extends Jo{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new S1}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Ph=new $t,nr=new N,Pa=new N;class B1 extends cl{constructor(){super(new un(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),nr.setFromMatrixPosition(t.matrixWorld),n.position.copy(nr),Pa.copy(n.position),Pa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Pa),n.updateMatrixWorld(),i.makeTranslation(-nr.x,-nr.y,-nr.z),Ph.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ph)}}class T1 extends Jo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new B1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class R1 extends cl{constructor(){super(new Uu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class D1 extends Jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new R1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Oc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Oc);class L1 extends Ou{constructor(){super();const t=new Kt;t.deleteAttribute("uv");const e=new Cr({side:Ze}),n=new Cr,i=new T1(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Qt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Qt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Qt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Qt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Qt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Qt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const f=new Qt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const d=new Qt(t,_s(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const u=new Qt(t,_s(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const A=new Qt(t,_s(17));A.position.set(14.904,12.198,-1.832),A.scale.set(.15,4.265,6.331),this.add(A);const m=new Qt(t,_s(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);const p=new Qt(t,_s(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const g=new Qt(t,_s(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function _s(s){const t=new ke;return t.color.setScalar(s),t}const P1=0,ji=1,Ku=2,ju=3,Nn=320;class U1{constructor(t,e){this.g=t;const n=t.nx*t.nz,i=new Int16Array(e,0,n);this.h=new Float32Array(n);for(let r=0;r<n;r++)this.h[r]=i[r]/100;this.kind=new Uint8Array(e,n*2,n)}H(t,e){const n=this.g;let i=(t-n.x0)/n.step,r=(e-n.z0)/n.step;i=i<0?0:i>n.nx-1.001?n.nx-1.001:i,r=r<0?0:r>n.nz-1.001?n.nz-1.001:r;const o=i|0,a=r|0,c=i-o,l=r-a,h=n.nx,f=this.h,d=a*h+o;return c+l<=1?f[d]+(f[d+1]-f[d])*c+(f[d+h]-f[d])*l:f[d+h+1]+(f[d+h]-f[d+h+1])*(1-c)+(f[d+1]-f[d+h+1])*(1-l)}kindAt(t,e){const n=this.g,i=Math.round((t-n.x0)/n.step),r=Math.round((e-n.z0)/n.step);return i<0||r<0||i>=n.nx||r>=n.nz?ji:this.kind[r*n.nx+i]}get bounds(){const t=this.g;return[t.x0,t.z0,t.x0+(t.nx-1)*t.step,t.z0+(t.nz-1)*t.step]}}const Uh={[P1]:new K("#978b80"),[ji]:new K("#5e7476"),[Ku]:new K("#86a63a"),[ju]:new K("#a89c8c")},Po={uWet:{value:0},uTime:{value:0}},Zu=new tl(new Uint8Array([0,0,0,255]),1,1);Zu.needsUpdate=!0;function F1(s){s.uniforms.uWet=Po.uWet,s.uniforms.uTime=Po.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP;
attribute vec3 kw;
varying vec3 vKw;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vKw = kw;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vKw; uniform float uWet; uniform float uTime;
float hsh(vec2 p){ p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(hsh(i), hsh(i+vec2(1,0)), f.x), mix(hsh(i+vec2(0,1)), hsh(i+vec2(1,1)), f.x), f.y); }`).replace("#include <map_fragment>","").replace("#include <color_fragment>",`#include <color_fragment>
  vec4 rm = texture2D(map, vMapUv);
  float px = length(fwidth(vWP.xz));                                  // piksel başına metre
  float near = 1.0 - smoothstep(0.03, 0.14, px);                       // ince ayrıntılar yalnız yakında
  float kPark = vKw.x, kPlaza = vKw.y;
  // toprak / avlu: benekli zemin, yer yer kuru ot öbekleri, yakında çakıl
  vec3 soil = diffuseColor.rgb * (0.88 + 0.14 * vn(vWP.xz * 0.35) + 0.07 * vn(vWP.xz * 2.1));
  float tuft = smoothstep(0.5, 0.68, vn(vWP.xz * 0.045) * 0.75 + vn(vWP.xz * 0.21) * 0.35);
  soil = mix(soil, vec3(0.2, 0.25, 0.09) * (0.75 + 0.5 * vn(vWP.xz * 1.6)), tuft * 0.7);
  soil *= mix(1.0, 0.9 + 0.2 * hsh(floor(vWP.xz * 7.0)), near);
  // park: iki tonlu çim, yakında ot dokusu
  vec3 grass = mix(vec3(0.13, 0.25, 0.055), vec3(0.25, 0.36, 0.085), vn(vWP.xz * 0.07) * 0.6 + vn(vWP.xz * 0.6) * 0.4);
  grass *= mix(1.0, 0.84 + 0.32 * hsh(floor(vWP.xz * 11.0)), near);
  // meydan: taş plakalar
  vec2 sl = vWP.xz / 1.4, sg = abs(fract(sl) - 0.5);
  vec3 slab = vec3(0.34, 0.31, 0.27) * (0.9 + 0.16 * hsh(floor(sl))) * mix(1.0, 0.82 + 0.18 * (1.0 - smoothstep(0.455, 0.49, max(sg.x, sg.y))), 1.0 - smoothstep(0.05, 0.3, px));
  vec3 base = mix(mix(soil, grass, kPark), slab, kPlaza);
  // kıyı: suya inen taş dolgu, ıslak dip, kıyıya vuran köpük
  float shore = 1.0 - smoothstep(0.5, 0.82, vWP.y);
  if (shore > 0.0) {
    vec2 rk = vWP.xz * 0.75; float cell = hsh(floor(rk) + floor(vWP.y * 1.5));
    vec3 rock = vec3(0.2, 0.195, 0.185) * (0.6 + 0.7 * cell) * (0.8 + 0.3 * vn(vWP.xz * 3.0));
    vec2 rg = abs(fract(rk) - 0.5); rock *= mix(1.0, 0.55 + 0.45 * (1.0 - smoothstep(0.38, 0.5, max(rg.x, rg.y))), 1.0 - smoothstep(0.05, 0.4, px));
    rock *= mix(0.55, 1.0, smoothstep(0.05, 0.4, vWP.y));
    float wave = 0.07 * sin(uTime * 1.2 + (vWP.x + vWP.z) * 0.3) + 0.04 * sin(uTime * 2.1 + vWP.x * 0.7);
    float foam = smoothstep(-0.22, 0.0, vWP.y - wave) * (1.0 - smoothstep(0.02, 0.2, vWP.y - wave));
    rock = mix(rock, vec3(0.8, 0.84, 0.86), foam * (0.55 + 0.4 * vn(vWP.xz * 2.5 + uTime * 0.4)));
    base = mix(base, rock, shore);
  }
  // kenar keskinliği doku örnekleme sıklığına göre: yakında keskin, uzakta (doku küçülürken) yumuşak; böylece kenar tırtıklanmaz
  float tpp = length(fwidth(vMapUv)) * float(textureSize(map, 0).x);
  float es = clamp(tpp * 0.6, 0.12, 0.5);
  float as = smoothstep(0.5 - es, 0.5 + es, rm.r), sw = smoothstep(0.5 - es, 0.5 + es, rm.g), pv = smoothstep(0.5 - es, 0.5 + es, rm.b);
  // kaldırım: açık taş, karo derzleri yakında görünür
  vec2 tg = abs(fract(vWP.xz / 0.6) - 0.5);
  float joint = (1.0 - smoothstep(0.44, 0.49, max(tg.x, tg.y))) ;
  vec3 walk = vec3(0.40, 0.375, 0.34) * (0.93 + 0.1 * vn(vWP.xz * 0.8)) * mix(1.0, 0.86 + 0.14 * joint, 1.0 - smoothstep(0.03, 0.12, px));
  // yaya yolu: arnavut kaldırımı tonu
  vec2 cb = abs(fract(vec2(vWP.x + floor(vWP.z / 0.22) * 0.11, vWP.z) / vec2(0.22)) - 0.5);
  vec3 pave = vec3(0.30, 0.265, 0.23) * (0.88 + 0.2 * vn(vWP.xz * 1.3)) * mix(1.0, 0.8 + 0.2 * (1.0 - smoothstep(0.38, 0.48, max(cb.x, cb.y))), 1.0 - smoothstep(0.015, 0.06, px));
  // asfalt: nötr koyu gri, hafif lekeler ve ince pürüz
  vec3 asph = vec3(0.082, 0.09, 0.108) * (0.86 + 0.22 * vn(vWP.xz * 0.11) + 0.1 * vn(vWP.xz * 3.0) * (1.0 - smoothstep(0.02, 0.2, px)));
  asph *= 1.0 - uWet * 0.3;
  vec3 gc = mix(base, pave, pv);
  gc = mix(gc, walk, sw * (1.0 - pv * 0.0));
  gc = mix(gc, asph, as); // (kenar bantları yok: doku aradeğerlemesi onları dalgalı gösteriyordu)
  diffuseColor.rgb = gc;`)}function Q1(s){const t=new ce({vertexColors:!0,map:s||Zu});return t.onBeforeCompile=F1,t.customProgramCacheKey=()=>"ground-v3",t}class N1{constructor(t){this.G=t,this.group=new ve,this.tiles=new Map,this.painter=null,this.res=[1024,192],this.maskNear=230,this.group.name="ground"}build(t,e,n,i){const r=this.G,o=r.g,a=n===0?o.step:o.step*4,c=Math.round(Nn/a)+1,l=o.x0+t*Nn,h=o.z0+e*Nn,f=[],d=[],u=[],A=[],m=[],p=new K;for(let v=0;v<c;v++)for(let I=0;I<c;I++){const B=l+I*a,_=h+v*a,y=r.H(B,_);f.push(B,y,_),u.push(I/(c-1),v/(c-1));const b=r.kindAt(B,_);p.copy(Uh[b]??Uh[0]),b===ji&&p.multiplyScalar(.8),d.push(p.r,p.g,p.b),A.push(b===Ku?1:0,b===ju?1:0,b===ji?1:0)}for(let v=0;v<c-1;v++)for(let I=0;I<c-1;I++){const B=v*c+I;m.push(B,B+c,B+1,B+1,B+c,B+c+1)}const g=[];for(let v=0;v<c;v++)g.push(v);for(let v=1;v<c;v++)g.push(v*c+c-1);for(let v=c-2;v>=0;v--)g.push((c-1)*c+v);for(let v=c-2;v>=0;v--)g.push(v*c);const x=f.length/3;for(const v of g)f.push(f[v*3],f[v*3+1]-8,f[v*3+2]),d.push(d[v*3],d[v*3+1],d[v*3+2]),u.push(u[v*2],u[v*2+1]),A.push(A[v*3],A[v*3+1],A[v*3+2]);for(let v=0;v<g.length-1;v++){const I=g[v],B=g[v+1],_=x+v,y=x+v+1;m.push(I,B,_,B,y,_,I,_,B,B,_,y)}const M=new re;M.setAttribute("position",new Wt(f,3)),M.setAttribute("color",new Wt(d,3)),M.setAttribute("uv",new Wt(u,2)),M.setAttribute("kw",new Wt(A,3)),M.setIndex(m),M.computeVertexNormals(),M.computeBoundingSphere();const E=this.painter?this.painter(l,h,Nn,i):null,w=new Qt(M,Q1(E));return w.receiveShadow=!0,w.matrixAutoUpdate=!1,w.name=`ground_${t}_${e}_${n}`,{mesh:w,lod:n,mask:E,res:i,x0:l,z0:h}}freeMask(t){if(t.mask){const e=t.mask.image;t.mask.dispose(),e&&"width"in e&&(e.width=e.height=0),t.mask=null}}drop(t){this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),this.freeMask(t)}update(t,e,n,i,r=4){const o=this.G.g,a=Math.ceil((o.nx-1)*o.step/Nn),c=Math.ceil((o.nz-1)*o.step/Nn),l=new Map;for(let d=0;d<c;d++)for(let u=0;u<a;u++){const A=o.x0+(u+.5)*Nn,m=o.z0+(d+.5)*Nn,p=Math.max(0,Math.hypot(A-t,m-e)-Nn*.71);p<i&&l.set(`${u},${d}`,[p<n?0:1,p])}for(const[d,u]of this.tiles)l.has(d)||(this.drop(u),this.tiles.delete(d));const h=[...l].filter(([d,u])=>this.tiles.get(d)?.lod!==u[0]).sort((d,u)=>d[1][1]-u[1][1]);for(const[d,[u,A]]of h.slice(0,r)){const[m,p]=d.split(",").map(Number),g=this.tiles.get(d);g&&this.drop(g);const x=this.build(m,p,u,A<this.maskNear?this.res[0]:this.res[1]);this.group.add(x.mesh),this.tiles.set(d,x)}let f=0;if(this.painter)for(const[d,[,u]]of[...l].sort((A,m)=>A[1][1]-m[1][1])){const A=this.tiles.get(d);if(!A)continue;const m=u<this.maskNear?this.res[0]:u>this.maskNear+120?this.res[1]:A.res;if(m===A.res)continue;this.freeMask(A),A.mask=this.painter(A.x0,A.z0,Nn,m),A.res=m;const p=A.mesh.material;if(p.map=A.mask,p.needsUpdate=!1,++f>=Math.max(1,r>>1))break}return h.length+f}}const Fh=2.3;function k1(s,t){const n=new Map,i=(o,a)=>o*100003+a;for(const o of s.ways){if(o.bridge)continue;let a=1e9,c=-1e9,l=1e9,h=-1e9;const f=o.pts;for(let u=0;u<f.length;u+=2)a=Math.min(a,f[u]),c=Math.max(c,f[u]),l=Math.min(l,f[u+1]),h=Math.max(h,f[u+1]);const d=o.width/2+Fh+2;for(let u=Math.floor((a-d)/160);u<=Math.floor((c+d)/160);u++)for(let A=Math.floor((l-d)/160);A<=Math.floor((h+d)/160);A++){const m=i(u,A);let p=n.get(m);p||n.set(m,p=[]),p.push(o.i)}}const r=(o,a,c,l,h,f,d)=>{const u=a.pts,A=u.length/2;if(!a.hw){o.lineWidth=(a.width+2*c)*l,o.beginPath();for(let M=0;M<A;M++){const E=(u[2*M]-h)*l,w=(u[2*M+1]-f)*l;M?o.lineTo(E,w):o.moveTo(E,w)}o.stroke();return}const m=a.width/2,p=[],g=[],x=()=>{if(p.length>=4){o.beginPath(),o.moveTo(p[0],p[1]);for(let M=2;M<p.length;M+=2)o.lineTo(p[M],p[M+1]);for(let M=g.length-2;M>=0;M-=2)o.lineTo(g[M],g[M+1]);o.closePath(),o.fill()}p.length=0,g.length=0};for(let M=0;M<A;M++){const E=Math.max(0,M-1),w=Math.min(A-1,M+1);let v=u[2*w]-u[2*E],I=u[2*w+1]-u[2*E+1];const B=Math.hypot(v,I)||1;v/=B,I/=B;const _=a.hw[M]<m-.3;if(d&&_){x();continue}const y=(a.hw[M]+c)*l,b=(u[2*M]-h)*l,S=(u[2*M+1]-f)*l;p.push(b-I*y,S+v*y),g.push(b+I*y,S-v*y),(M===0||M===A-1)&&(o.beginPath(),o.arc(b,S,y,0,Math.PI*2),o.fill())}x()};return(o,a,c,l)=>{const h=document.createElement("canvas");h.width=h.height=l;const f=h.getContext("2d"),d=l/c;f.fillStyle="#000",f.fillRect(0,0,l,l),f.lineCap=f.lineJoin="round",f.globalCompositeOperation="lighter";const u=new Set,A=[];for(let p=Math.floor(o/160);p<=Math.floor((o+c)/160);p++)for(let g=Math.floor(a/160);g<=Math.floor((a+c)/160);g++)for(const x of n.get(i(p,g))||[])u.has(x)||(u.add(x),A.push(s.ways[x]));f.strokeStyle=f.fillStyle="#00ff00";for(const p of A)p.code>=2&&p.code<=6&&r(f,p,Fh,d,o,a,!0);f.strokeStyle=f.fillStyle="#0000ff";for(const p of A)p.code===7&&r(f,p,0,d,o,a,!1);f.strokeStyle=f.fillStyle="#ff0000";for(const p of A)p.code!==7&&r(f,p,0,d,o,a,!1);const m=new _n(h);return m.flipY=!1,m.colorSpace=Ln,m.wrapS=m.wrapT=Gn,m.generateMipmaps=!0,m.minFilter=Hn,m.magFilter=En,m.anisotropy=l>=512?t:2,m}}const $u=new Set([1,2,3,4,5,6,7,9]);class z1{constructor(t,e){this.G=e,this.ways=[],this.nodes=[],this.grid=new Map,this.CELL=40,this.group=new ve,this.chunks=[],this.names=t.names,this.lamps=t.lamps,this.parts=t.parts??null;const n=new Map,i=(r,o)=>{const a=`${Math.round(r*2)},${Math.round(o*2)}`;let c=n.get(a);return c===void 0&&(c=this.nodes.length,n.set(a,c),this.nodes.push({id:c,x:r,z:o,ways:[]})),c};t.ways.forEach((r,o)=>{const a=r[5];let c=a;if(r[4]!==1&&!r[7]){c=[];for(let u=0;u+2<a.length;u+=2){const A=Math.hypot(a[u+2]-a[u],a[u+3]-a[u+1]),m=Math.max(1,Math.ceil(A/5));for(let p=0;p<m;p++)c.push(a[u]+(a[u+2]-a[u])*p/m,a[u+1]+(a[u+3]-a[u+1])*p/m)}c.push(a[a.length-2],a[a.length-1])}const l=new Float32Array(c),h=l.length/2,f=new Float32Array(h);for(let u=1;u<h;u++)f[u]=f[u-1]+Math.hypot(l[2*u]-l[2*u-2],l[2*u+1]-l[2*u-1]);const d={i:o,code:r[0],width:r[1],lanes:r[2],oneway:r[3]===1,bridge:r[4]===1,pts:l,ys:r[6]?new Float32Array(r[6]):null,hw:r[7]?new Float32Array(r[7]):null,len:f[h-1],cum:f,name:t.names[o],a:0,b:0};d.a=i(l[0],l[1]),d.b=i(l[2*h-2],l[2*h-1]),this.nodes[d.a].ways.push({w:o,end:0}),this.nodes[d.b].ways.push({w:o,end:1}),this.ways.push(d);for(let u=0;u<h-1;u++){const A=(l[2*u]+l[2*u+2])/2,m=(l[2*u+1]+l[2*u+3])/2,p=this.cellKey(A,m);let g=this.grid.get(p);g||this.grid.set(p,g=[]),g.push(o,u)}}),this.asphalt=new ce({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),this.buildMeshes()}cellKey(t,e){return Math.floor(t/this.CELL)*100003+Math.floor(e/this.CELL)}halfAt(t,e,n=0){return t.hw?t.hw[e]+(t.hw[Math.min(e+1,t.hw.length-1)]-t.hw[e])*n:t.width/2}dirAt(t,e){const n=t.pts.length/2,i=e===0?1:-1;let r=e===0?0:n-1;const o=t.pts[2*r],a=t.pts[2*r+1];let c=0,l=0;for(;r+i>=0&&r+i<n&&Math.hypot(c,l)<8;)r+=i,c=t.pts[2*r]-o,l=t.pts[2*r+1]-a;const h=Math.hypot(c,l)||1;return[c/h,l/h]}yAt(t,e){return t.ys?t.ys[e]:this.G.H(t.pts[2*e],t.pts[2*e+1])}nearest(t,e,n=20,i,r){let o=null;const a=Math.ceil(n/this.CELL),c=Math.floor(t/this.CELL),l=Math.floor(e/this.CELL);for(let h=-a;h<=a;h++)for(let f=-a;f<=a;f++){const d=this.grid.get((c+h)*100003+(l+f));if(d)for(let u=0;u<d.length;u+=2){const A=this.ways[d[u]],m=d[u+1];if(i&&!i(A))continue;const p=A.pts[2*m],g=A.pts[2*m+1],x=A.pts[2*m+2]-p,M=A.pts[2*m+3]-g,E=x*x+M*M||1e-6,w=Math.max(0,Math.min(1,((t-p)*x+(e-g)*M)/E)),v=p+x*w,I=g+M*w;let B=Math.hypot(t-v,e-I);const _=this.yAt(A,m)*(1-w)+this.yAt(A,m+1)*w;if(!(r!==void 0&&Math.abs(_-r)>4)&&(r!==void 0&&(B+=Math.abs(_-r)*.5),B<n&&(!o||B<o.d))){const y=Math.sqrt(E);o={w:A,k:m,t:w,d:B,px:v,pz:I,y:_,dx:x/y,dz:M/y}}}}return o}deckAt(t,e,n){const i=this.nearest(t,e,14,r=>r.bridge,n);return!i||i.d>i.w.width/2+1.2?null:i.y}buildMeshes(){const e=new Map,n=(m,p)=>{const g=`${Math.floor(m/500)},${Math.floor(p/500)}`;let x=e.get(g);return x||e.set(g,x={road:[[],[]],walk:[[],[]],mark:[[],[]],deck:[[],[]]}),x};new K,new K("#b7aa9c");const i=new K("#f2ead8");new K("#f2ead8");const r=new K("#8f877b"),o=new K("#6f6a64"),a=(m,p,g,x,M,E)=>{m[0].push(...p,...g,...x,...g,...M,...x);for(let w=0;w<6;w++)m[1].push(E.r,E.g,E.b)},c=(m,p,g,x,M,E,w=0,v=1/0,I=0,B=0)=>{const _=m.width/2,y=m.pts.length/2,b=m.pts,S=D=>{const k=Math.max(0,D-1),F=Math.min(y-1,D+1),C=b[2*F]-b[2*k],G=b[2*F+1]-b[2*k+1],O=Math.hypot(C,G)||1;return[-G/O,C/O]};for(let D=0;D<y-1;D++){const k=m.cum[D],F=m.cum[D+1];if(F<w||k>v||I>0&&Math.floor((k+F)/2/I)%2===1)continue;const C=Math.max(0,(w-k)/(F-k||1)),G=Math.min(1,(v-k)/(F-k||1)),O=[b[2*D]+(b[2*D+2]-b[2*D])*C,b[2*D+1]+(b[2*D+3]-b[2*D+1])*C],X=[b[2*D]+(b[2*D+2]-b[2*D])*G,b[2*D+1]+(b[2*D+3]-b[2*D+1])*G],Y=S(D),J=S(D+1),tt=m.ys?this.yAt(m,D)*(1-C)+this.yAt(m,D+1)*C:null,rt=m.ys?this.yAt(m,D)*(1-G)+this.yAt(m,D+1)*G:null,W=(gt,dt,j,ft)=>{const Q=gt[0]+dt[0]*j,wt=gt[1]+dt[1]*j;return[Q,(ft??this.G.H(Q,wt))+x,wt]},et=n(O[0],O[1]);let ot=p,ht=p,nt=g,xt=g;if(m.hw&&B){const gt=m.hw[D]+(m.hw[D+1]-m.hw[D])*C,dt=m.hw[D]+(m.hw[D+1]-m.hw[D])*G;if(B===1)ot*=gt/_,ht*=dt/_,nt*=gt/_,xt*=dt/_;else if(Math.min(gt,dt)<_-.3)continue}a(et[E],W(O,Y,ot-nt/2,tt),W(O,Y,ot+nt/2,tt),W(X,J,ht-xt/2,rt),W(X,J,ht+xt/2,rt),M)}},l=(m,p)=>{const[g,x]=this.dirAt(m,p);let M=0;for(const E of this.nodes[p===0?m.a:m.b].ways){const w=this.ways[E.w];if(w===m||w.code===7||w.code===8)continue;const[v,I]=this.dirAt(w,E.end);g*v+x*I<-.9||(M=Math.max(M,w.width/2+(w.code<=4||w.code===9?3.5:1.8)))}return M},h=new K("#56575c");for(const m of this.ways){const p=m.width/2;if(m.bridge&&(c(m,0,m.width+1.6,.02,r,"deck"),this.bridgeSides(m,n,o),c(m,0,m.width,.06,h,"road")),m.code>6&&m.code!==9)continue;const g=l(m,0),x=m.len-l(m,1);if(x-g<4)continue;const M=m.bridge?.09:.06;if(!m.oneway&&m.lanes>=2&&m.width>=5.5&&c(m,0,.16,M,i,"mark",g,x,m.code<=3?0:4,1),m.code<=3&&(c(m,-(p-.3),.14,M,i,"mark",g,x,0,2),c(m,p-.3,.14,M,i,"mark",g,x,0,2)),m.lanes>=3||m.oneway&&m.lanes>=2){const E=m.width/m.lanes;for(let w=1;w<m.lanes;w++){const v=-p+w*E;Math.abs(v)<.3&&!m.oneway||c(m,v,.13,M,i,"mark",g,x,4,1)}}}const f=(m,p,g,x=!1)=>{if(!m[0].length)return null;const M=new re;M.setAttribute("position",new Wt(m[0],3)),M.setAttribute("color",new Wt(m[1],3)),M.computeVertexNormals(),M.computeBoundingSphere();const E=new Qt(M,p);return E.renderOrder=g,E.receiveShadow=!0,E.castShadow=x,E.matrixAutoUpdate=!1,E},d=new ce({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),u=new ce({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),A=new ce({vertexColors:!0,side:cn});this.roadMat=this.asphalt,this.markMat=u,this.walkMat=d;for(const[m,p]of e){const[g,x]=m.split(",").map(Number),M=new ve;M.name=`roads_${m}`;for(const E of[f(p.road,this.asphalt,2),f(p.mark,u,3),f(p.deck,A,0,!0)])E&&M.add(E);this.group.add(M),this.chunks.push({mesh:M,cx:(g+.5)*500,cz:(x+.5)*500})}}bridgeSides(t,e,n){const i=t.pts.length/2,r=t.pts,o=t.width/2+.8;for(let a=0;a<i-1;a++){const c=r[2*a+2]-r[2*a],l=r[2*a+3]-r[2*a+1],h=Math.hypot(c,l)||1,f=-l/h,d=c/h,u=this.yAt(t,a),A=this.yAt(t,a+1),m=e(r[2*a],r[2*a+1]).deck;for(const p of[-1,1]){const g=r[2*a]+f*o*p,x=r[2*a+1]+d*o*p,M=r[2*a+2]+f*o*p,E=r[2*a+3]+d*o*p,w=[[g,u-1,x],[M,A-1,E],[g,u+1,x],[M,A+1,E]];m[0].push(...w[0],...w[1],...w[2],...w[1],...w[3],...w[2]);for(let v=0;v<6;v++)m[1].push(n.r,n.g,n.b)}if(Math.floor(t.cum[a]/45)!==Math.floor(t.cum[a+1]/45)){const p=this.G.H(r[2*a],r[2*a+1]),g=u-1,x=Math.min(p,0)-3;if(g-x<2.5||g-Math.max(p,0)>22)continue;const M=1.4,E=r[2*a],w=r[2*a+1],v=[[-M,-M],[M,-M],[M,M],[-M,M]].map(([I,B])=>[E+f*I*(t.width/4)+c/h*B,w+d*I*(t.width/4)+l/h*B]);for(let I=0;I<4;I++){const B=v[I],_=v[(I+1)%4];m[0].push(B[0],x,B[1],_[0],x,_[1],B[0],g,B[1],_[0],x,_[1],_[0],g,_[1],B[0],g,B[1]);for(let y=0;y<6;y++)m[1].push(n.r*.9,n.g*.9,n.b*.9)}}}}update(t,e,n){for(const i of this.chunks)i.mesh.visible=Math.hypot(i.cx-t,i.cz-e)<n+360}isJunction(t){return t.ways.filter(e=>$u.has(this.ways[e.w].code)).length>=3}}class O1{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(t){if(!this.workers[t]){const e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){const n=this.workersResolve[t];if(n&&n(e),this.queue.length){const{resolve:i,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=i,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{const i=this._getIdleWorker();i!==-1?(this._initWorker(i),this.workerStatus|=1<<i,this.workersResolve[i]=n,this.workers[i].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const G1=0,Qh=2,H1=1,Nh=2,V1=0,W1=1,q1=10,X1=0,tf=9,ef=15,nf=16,sf=22,rf=37,of=43,af=76,cf=83,lf=97,hf=100,uf=103,ff=109,Af=165,df=166,ll=1000066e3;class Y1{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}}class ir{constructor(t,e,n,i){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=i,this._offset=0}_nextUint8(){const t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){const t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){const t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){const t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){const t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){const e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e){e===void 0&&(e=0);const n=this._offset;let i=0;for(;this._dataView.getUint8(this._offset)!==e&&i<t;)i++,this._offset++;return i<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,i)}}const tn=[171,75,84,88,32,50,48,187,13,10,26,10];function kh(s){return new TextDecoder().decode(s)}function J1(s){const t=new Uint8Array(s.buffer,s.byteOffset,tn.length);if(t[0]!==tn[0]||t[1]!==tn[1]||t[2]!==tn[2]||t[3]!==tn[3]||t[4]!==tn[4]||t[5]!==tn[5]||t[6]!==tn[6]||t[7]!==tn[7]||t[8]!==tn[8]||t[9]!==tn[9]||t[10]!==tn[10]||t[11]!==tn[11])throw new Error("Missing KTX 2.0 identifier.");const e=new Y1,n=17*Uint32Array.BYTES_PER_ELEMENT,i=new ir(s,tn.length,n,!0);e.vkFormat=i._nextUint32(),e.typeSize=i._nextUint32(),e.pixelWidth=i._nextUint32(),e.pixelHeight=i._nextUint32(),e.pixelDepth=i._nextUint32(),e.layerCount=i._nextUint32(),e.faceCount=i._nextUint32();const r=i._nextUint32();e.supercompressionScheme=i._nextUint32();const o=i._nextUint32(),a=i._nextUint32(),c=i._nextUint32(),l=i._nextUint32(),h=i._nextUint64(),f=i._nextUint64(),d=new ir(s,tn.length+n,3*r*8,!0);for(let G=0;G<r;G++)e.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+d._nextUint64(),d._nextUint64()),uncompressedByteLength:d._nextUint64()});const u=new ir(s,o,a,!0),A={vendorId:u._skip(4)._nextUint16(),descriptorType:u._nextUint16(),versionNumber:u._nextUint16(),descriptorBlockSize:u._nextUint16(),colorModel:u._nextUint8(),colorPrimaries:u._nextUint8(),transferFunction:u._nextUint8(),flags:u._nextUint8(),texelBlockDimension:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],bytesPlane:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],samples:[]},m=(A.descriptorBlockSize/4-6)/4;for(let G=0;G<m;G++){const O={bitOffset:u._nextUint16(),bitLength:u._nextUint8(),channelType:u._nextUint8(),samplePosition:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&O.channelType?(O.sampleLower=u._nextInt32(),O.sampleUpper=u._nextInt32()):(O.sampleLower=u._nextUint32(),O.sampleUpper=u._nextUint32()),A.samples[G]=O}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(A);const p=new ir(s,c,l,!0);for(;p._offset<l;){const G=p._nextUint32(),O=p._scan(G),X=kh(O);if(e.keyValue[X]=p._nextUint8Array(G-O.byteLength-1),X.match(/^ktx/i)){const Y=kh(e.keyValue[X]);e.keyValue[X]=Y.substring(0,Y.lastIndexOf("\0"))}p._skip(G%4?4-G%4:0)}if(f<=0)return e;const g=new ir(s,h,f,!0),x=g._nextUint16(),M=g._nextUint16(),E=g._nextUint32(),w=g._nextUint32(),v=g._nextUint32(),I=g._nextUint32(),B=[];for(let G=0;G<r;G++)B.push({imageFlags:g._nextUint32(),rgbSliceByteOffset:g._nextUint32(),rgbSliceByteLength:g._nextUint32(),alphaSliceByteOffset:g._nextUint32(),alphaSliceByteLength:g._nextUint32()});const _=h+g._offset,y=_+E,b=y+w,S=b+v,D=new Uint8Array(s.buffer,s.byteOffset+_,E),k=new Uint8Array(s.buffer,s.byteOffset+y,w),F=new Uint8Array(s.buffer,s.byteOffset+b,v),C=new Uint8Array(s.buffer,s.byteOffset+S,I);return e.globalData={endpointCount:x,selectorCount:M,imageDescs:B,endpointsData:D,selectorsData:k,tablesData:F,extendedData:C},e}let Ua,ni,Uc;const Fa={env:{emscripten_notify_memory_growth:function(s){Uc=new Uint8Array(ni.exports.memory.buffer)}}};let K1=class{init(){return Ua||(Ua=typeof fetch<"u"?fetch("data:application/wasm;base64,"+zh).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,Fa)).then(this._init):WebAssembly.instantiate(Buffer.from(zh,"base64"),Fa).then(this._init),Ua)}_init(t){ni=t.instance,Fa.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!ni)throw new Error("ZSTDDecoder: Await .init() before decoding.");const n=t.byteLength,i=ni.exports.malloc(n);Uc.set(t,i),e=e||Number(ni.exports.ZSTD_findDecompressedSize(i,n));const r=ni.exports.malloc(e),o=ni.exports.ZSTD_decompress(r,e,i,n),a=Uc.slice(r,r+o);return ni.exports.free(i),ni.exports.free(r),a}};const zh="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ",j1="display-p3",Z1="display-p3-linear",Qa=new WeakMap;let Na=0,ka;class Sn extends al{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new O1,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){const t=new Da(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);const e=t.loadAsync("basis_transcoder.js"),n=new Da(this.manager);n.setPath(this.transcoderPath),n.setResponseType("arraybuffer"),n.setWithCredentials(this.withCredentials);const i=n.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([e,i]).then(([r,o])=>{const a=Sn.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(Sn.EngineFormat),"let _EngineType = "+JSON.stringify(Sn.EngineType),"let _TranscoderFormat = "+JSON.stringify(Sn.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Sn.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{const l=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),l})}),Na>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Na++}return this.transcoderPending}load(t,e,n,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const r=new Da(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(t,o=>{this.parse(o,e,i)},n,i)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Qa.has(t))return Qa.get(t).promise.then(e).catch(n);this._createTexture(t).then(i=>e?e(i):null).catch(n)}_createTextureFrom(t,e){const{type:n,error:i,data:{faces:r,width:o,height:a,format:c,type:l,dfdFlags:h}}=t;if(n==="error")return Promise.reject(i);let f;if(e.faceCount===6)f=new Gg(r,c,l);else{const d=r[0].mipmaps;f=e.layerCount>1?new Og(d,o,a,e.layerCount,c,l):new Xo(d,o,a,c,l)}return f.minFilter=r[0].mipmaps.length===1?En:Hn,f.magFilter=En,f.generateMipmaps=!1,f.needsUpdate=!0,f.colorSpace=pf(e),f.premultiplyAlpha=!!(h&H1),f}async _createTexture(t,e={}){const n=J1(new Uint8Array(t)),i=n.vkFormat===ll&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===X1||i&&!this.workerConfig.astcHDRSupported))return tx(n);const o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,n));return Qa.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Na--,this}}Sn.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};Sn.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};Sn.EngineFormat={RGBAFormat:Ve,RGBA_ASTC_4x4_Format:Er,RGB_BPTC_UNSIGNED_Format:Bo,RGBA_BPTC_Format:fr,RGBA_ETC2_EAC_Format:bo,RGBA_PVRTC_4BPPV1_Format:Co,RGBA_S3TC_DXT5_Format:ur,RGB_ETC1_Format:Io,RGB_ETC2_Format:So,RGB_PVRTC_4BPPV1_Format:wo,RGBA_S3TC_DXT1_Format:hr};Sn.EngineType={UnsignedByteType:Qe,HalfFloatType:Un,FloatType:ln};Sn.BasisWorker=function(){let s,t,e;const n=_EngineFormat,i=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(A){const m=A.data;switch(m.type){case"init":s=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{const{faces:p,buffers:g,width:x,height:M,hasAlpha:E,format:w,type:v,dfdFlags:I}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:p,width:x,height:M,hasAlpha:E,format:w,type:v,dfdFlags:I}},g)}catch(p){console.error(p),self.postMessage({type:"error",id:m.id,error:p.message})}});break}});function a(A){t=new Promise(m=>{e={wasmBinary:A,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(A){const m=new e.KTX2File(new Uint8Array(A));function p(){m.close(),m.delete()}if(!m.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=o.UASTC;else if(m.isETC1S())g=o.ETC1S;else if(m.isHDR())g=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const x=m.getWidth(),M=m.getHeight(),E=m.getLayers()||1,w=m.getLevels(),v=m.getFaces(),I=m.getHasAlpha(),B=m.getDFDFlags(),{transcoderFormat:_,engineFormat:y,engineType:b}=f(g,x,M,I);if(!x||!M||!w)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");const S=[],D=[];for(let k=0;k<v;k++){const F=[];for(let C=0;C<w;C++){const G=[];let O,X;for(let J=0;J<E;J++){const tt=m.getImageLevelInfo(C,J,k);k===0&&C===0&&J===0&&(tt.origWidth%4!==0||tt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),w>1?(O=tt.origWidth,X=tt.origHeight):(O=tt.width,X=tt.height);let rt=new Uint8Array(m.getImageTranscodedSizeInBytes(C,J,0,_));const W=m.transcodeImage(rt,C,J,k,_,0,-1,-1);if(b===i.HalfFloatType&&(rt=new Uint16Array(rt.buffer,rt.byteOffset,rt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!W)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");G.push(rt)}const Y=u(G);F.push({data:Y,width:O,height:X}),D.push(Y.buffer)}S.push({mipmaps:F,width:x,height:M,format:y,type:b})}return p(),{faces:S,buffers:D,width:x,height:M,hasAlpha:I,dfdFlags:B,format:y,type:b}}const l=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[o.ETC1S]:l.filter(A=>A.basisFormat.includes(o.ETC1S)).sort((A,m)=>A.priorityUASTC-m.priorityUASTC),[o.UASTC]:l.filter(A=>A.basisFormat.includes(o.UASTC)).sort((A,m)=>A.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:l.filter(A=>A.basisFormat.includes(o.UASTC_HDR)).sort((A,m)=>A.priorityHDR-m.priorityHDR)};function f(A,m,p,g){const x=h[A];for(let M=0;M<x.length;M++){const E=x[M];if(E.if&&!s[E.if]||!E.basisFormat.includes(A)||g&&E.transcoderFormat.length<2||E.needsPowerOfTwo&&!(d(m)&&d(p)))continue;const w=E.transcoderFormat[g?1:0],v=E.engineFormat[g?1:0],I=E.engineType[0];return{transcoderFormat:w,engineFormat:v,engineType:I}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function d(A){return A<=2?!0:(A&A-1)===0&&A!==0}function u(A){if(A.length===1)return A[0];let m=0;for(let x=0;x<A.length;x++){const M=A[x];m+=M.byteLength}const p=new Uint8Array(m);let g=0;for(let x=0;x<A.length;x++){const M=A[x];p.set(M,g),g+=M.byteLength}return p}};const $1=new Set([Ve,Gi,xi]),za={[ff]:Ve,[lf]:Ve,[rf]:Ve,[of]:Ve,[uf]:Gi,[cf]:Gi,[nf]:Gi,[sf]:Gi,[hf]:xi,[af]:xi,[ef]:xi,[tf]:xi,[ll]:Er,[df]:vr,[Af]:vr},Oa={[ff]:ln,[lf]:Un,[rf]:Qe,[of]:Qe,[uf]:ln,[cf]:Un,[nf]:Qe,[sf]:Qe,[hf]:ln,[af]:Un,[ef]:Qe,[tf]:Qe,[ll]:Un,[df]:Qe,[Af]:Qe};async function tx(s){const{vkFormat:t}=s;if(za[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let e;s.supercompressionScheme===Qh&&(ka||(ka=new Promise(async r=>{const o=new K1;await o.init(),r(o)})),e=await ka);const n=[];for(let r=0;r<s.levels.length;r++){const o=Math.max(1,s.pixelWidth>>r),a=Math.max(1,s.pixelHeight>>r),c=s.pixelDepth?Math.max(1,s.pixelDepth>>r):0,l=s.levels[r];let h;if(s.supercompressionScheme===G1)h=l.levelData;else if(s.supercompressionScheme===Qh)h=e.decode(l.levelData,l.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;Oa[t]===ln?f=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):Oa[t]===Un?f=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=h,n.push({data:f,width:o,height:a,depth:c})}let i;if($1.has(za[t]))i=s.pixelDepth===0?new tl(n[0].data,s.pixelWidth,s.pixelHeight):new Iu(n[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");i=new Xo(n,s.pixelWidth,s.pixelHeight)}return i.mipmaps=n,i.type=Oa[t],i.format=za[t],i.colorSpace=pf(s),i.needsUpdate=!0,Promise.resolve(i)}function pf(s){const t=s.dataFormatDescriptor[0];return t.colorPrimaries===W1?t.transferFunction===Nh?be:ts:t.colorPrimaries===q1?t.transferFunction===Nh?j1:Z1:(t.colorPrimaries===V1||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Ln)}function ex(s){return new Worker(""+new URL("buildings.worker-kZxW6ium.js",import.meta.url).href,{type:"module",name:s?.name})}const mf=new Jc(new Uint8Array([128,128,128,255]),1,1,1);mf.needsUpdate=!0;const Oh=[0,.55,0,.45,.4,.55,.3,.15,.35,.1,.45],ri={uNight:{value:0},uWet:{value:0},uTex:{value:0},uSignDir:{value:1},tSign:{value:null},tArr:{value:mf},uMean:{value:Oh.map(()=>new N(.5,.5,.5))},uHue:{value:Oh}};async function nx(s,t,e){try{const n=await(await fetch(`${s}tex/tex.json`)).json(),i=new Sn().setTranscoderPath(`${s}basis/`).detectSupport(t),r=await i.loadAsync(`${s}tex/walls_${e?512:1024}.ktx2`);return r.wrapS=r.wrapT=Ns,r.anisotropy=e?2:4,r.colorSpace=be,r.needsUpdate=!0,i.dispose(),ri.uMean.value=n.means.map(o=>new N(o[0],o[1],o[2])),ri.tArr.value=r,ri.uTex.value=1,!0}catch(n){return console.warn("cephe dokuları yüklenemedi, düz renk kullanılıyor",n),!1}}const ix=`
float h1(float n){ return fract(sin(n) * 43758.5453); }
float lumi(vec3 c){ return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
float boxm(float x, float a, float b, float e){ return smoothstep(a - e, a + e, x) - smoothstep(b - e, b + e, x); }
float rectm(float x, float y, float x0, float x1, float y0, float y1, float e){ return boxm(x, x0, x1, e) * boxm(y, y0, y1, e); }
vec3 gEmis = vec3(0.0);
vec3 facade(vec3 tint){
  float L = floor(vWf.x + 0.5);
  if (L < -0.5) return tint;                                             // süs parçaları (balkon, saçak, tente): dokusuz
  int li = int(L);
  float kind = floor(vWb.z + 0.5);
  float sc = kind < 0.5 ? (li >= 6 ? 3.6 : 4.0) : 3.6;                   // doku tekrarı (metre)
  vec3 col = tint;
  if (uTex > 0.5) {
    vec3 tx = texture(tArr, vec3(vUv2 / sc, L)).rgb;
    vec3 m = uMean[li]; float ml = max(lumi(m), 1e-3);
    col = mix(tint * mix(1.0, lumi(tx) / ml, 0.7), tx * (lumi(tint) / ml), uHue[li]);
    if (kind < 0.5 && li >= 6 && li <= 7) {                              // kiremit çatılar: sıra çizgileri uzaktan da okunur
      float pr = length(fwidth(vUv2));
      col = mix(tint * max(0.0, mix(1.0, lumi(tx) / ml, 1.3)), tx * (lumi(tint) / ml), uHue[li] * 0.6);
      float rows = fract(vUv2.y / 0.36);
      col *= 1.0 - 0.22 * smoothstep(0.72, 0.98, rows) * (1.0 - smoothstep(0.06, 0.25, pr));
    }
  }
  if (kind < 0.5 || kind > 1.5) {
    if (kind > 1.5) col *= 0.82 + 0.18 * smoothstep(0.0, 2.0, vUv2.y);    // düz duvar: dipte hafif gölge
    return col;
  }
  // ---- pencereler: ~3,2 m katlar, ~3 m gözler, her duvar kenarına ortalanmış ----
  float seed = floor(vWf.y * 10.0 + 0.5) / 10.0, u = vUv2.x, v = vUv2.y, wh = vWb.x, el = vWb.y, st = vWb.w;
  bool bal = mod(st, 2.0) >= 1.0, shop = mod(floor(st / 4.0), 2.0) >= 1.0, res = mod(floor(st / 8.0), 2.0) >= 1.0, wood = st >= 16.0;
  float fh = 3.2 * (0.95 + 0.1 * h1(seed * 17.0));
  float bw0 = (res ? 2.8 : 3.0) * (0.9 + 0.2 * h1(seed * 29.0));
  float nb = max(1.0, floor(el / bw0 + 0.3)), bw = el / nb;
  float px = max(length(vec2(dFdx(u), dFdy(u))), length(vec2(dFdx(v), dFdy(v)))); // piksel başına metre
  float ex = px / bw * 0.75, ey = px / fh * 0.75, pe = px * 0.75;
  float f = floor(v / fh), fy = fract(v / fh), bx = fract(u / bw), bi = floor(u / bw);
  float ww = res ? (h1(seed * 43.0) < 0.4 ? 0.58 + 0.08 * h1(seed * 41.0) : 0.40 + 0.06 * h1(seed * 41.0)) : 0.36 + 0.16 * h1(seed * 41.0);
  float wy0 = 0.26, wy1 = res ? 0.86 : 0.74 + 0.1 * h1(seed * 53.0);
  float wfrac = ww * (wy1 - wy0);
  vec3 avg = col * (1.0 - 0.5 * wfrac - (bal ? 0.12 : 0.0));
  float fade = smoothstep(0.38, 1.1, px);
  float nearF = 1.0 - smoothstep(0.025, 0.09, px);                       // ince ayrıntılar yalnız yakında
  col *= 0.84 + 0.16 * smoothstep(0.0, 2.0, v);                          // dipte hafif gölge
  if (v < 0.0) return col * (0.74 + 0.07 * step(0.5, fract(v / 0.9)) * nearF);  // yokuşta zemin kat çizgisinin altı: taş kaide
  if (wood) col *= 1.0 - 0.13 * mix(0.45, step(fract(v / 0.17), 0.14), nearF);    // ahşap ev: yatay kaplama tahtaları
  if (wh < 4.0 || bw < 1.6) return col;
  vec3 c = col;
  float style = h1(seed * 61.0);                                         // duvar başına cephe tarzı
  if (h1(seed * 91.0) < 0.3 && el > 5.0) c *= 1.0 - 0.38 * boxm(u, 0.24, 0.33, pe) * nearF; // yağmur borusu
  bool under = (f + 1.0) * fh < wh - 0.35;                               // kat saçağın altına sığıyor
  if (f >= 1.0 && under) {
    if (fy < 0.05) c *= 0.80;                                            // kat silmesi
    else if (fy < 0.09) c = mix(c, vec3(0.80, 0.78, 0.74), 0.35);
    // pencere ölçüleri metre cinsinden: (wx, wy) camın sol alt köşesinden
    float gw = ww * bw, gh = (wy1 - wy0) * fh, wx = (bx - 0.5) * bw + gw * 0.5, wy = (fy - wy0) * fh;
    float fwm = res ? 0.075 : 0.06;
    bool arch = style < (res ? 0.1 : 0.3) && gw < 1.5;                    // kemerli pencere (eski taş yapılar)
    float glass = rectm(wx, wy, 0.0, gw, 0.0, gh, pe), frame = rectm(wx, wy, -fwm, gw + fwm, -fwm, gh + fwm, pe);
    if (arch) { float r = gw * 0.5, dq = length(vec2(wx - r, max(wy - (gh - r), 0.0))); glass *= 1.0 - smoothstep(r - pe, r + pe, dq); frame *= 1.0 - smoothstep(r + fwm - pe, r + fwm + pe, dq); }
    float k = h1(bi * 7.1 + f * 3.7 + seed), k2 = h1(k * 13.7 + seed);
    vec3 fc = wood ? (style > 0.5 ? vec3(0.90, 0.88, 0.82) : vec3(0.16, 0.11, 0.08)) : style > 0.72 ? vec3(0.21, 0.14, 0.10) : (res ? vec3(0.88, 0.88, 0.86) : vec3(0.78, 0.76, 0.72)); // doğrama: ahşap / beyaz / taş
    c *= 1.0 - 0.3 * rectm(wx, wy, -0.12, gw + 0.12, -fwm - 0.17, -fwm - 0.07, pe);                           // denizlik gölgesi
    if (!arch && style > 0.45 && style < 0.72) {                                                             // pencere üstü silme (kornij)
      c = mix(c, col * 1.2, rectm(wx, wy, -0.2, gw + 0.2, gh + fwm + 0.03, gh + fwm + 0.12, pe));
      c *= 1.0 - 0.3 * rectm(wx, wy, -0.18, gw + 0.18, gh + fwm - 0.02, gh + fwm + 0.03, pe) * (1.0 - frame);
    }
    c = mix(c, fc, max(frame - glass, 0.0) * 0.9);
    c = mix(c, vec3(0.80, 0.78, 0.74), rectm(wx, wy, -0.14, gw + 0.14, -fwm - 0.07, -fwm, pe) * 0.9);          // denizlik
    // cam: aşağıda koyu, yukarıda gökyüzü yansıması; çapraz parlama şeridi
    float ty = clamp(wy / gh, 0.0, 1.0), sk = fract((wx + wy * 0.55) / 1.3 + k * 5.0);
    vec3 gl = mix(vec3(0.035, 0.045, 0.06), vec3(0.20, 0.24, 0.33), ty * ty * 0.8) * (0.7 + 0.6 * k);
    gl += 0.05 * smoothstep(0.40, 0.48, sk) * (1.0 - smoothstep(0.56, 0.64, sk)) * nearF;
    float litOK = 1.0;
    if (k2 < 0.30) {                                                     // iki yana toplanmış perde
      float cv = max(1.0 - smoothstep(gw * 0.19, gw * 0.25, wx), smoothstep(gw * 0.75, gw * 0.81, wx));
      vec3 cc = mix(vec3(0.84, 0.82, 0.76), vec3(0.62, 0.54, 0.50), h1(k2 * 31.0)) * (0.84 + 0.16 * sin(wx * 38.0) * nearF);
      gl = mix(gl, cc * 0.72, cv * 0.85);
    } else if (k2 < 0.46) {                                              // yarı inik stor
      float by = gh * (0.35 + 0.4 * h1(k2 * 17.0));
      gl = mix(gl, vec3(0.72, 0.71, 0.68) * (0.9 + 0.1 * sin(wy * 60.0) * nearF), smoothstep(by - 0.01, by + 0.01, wy) * 0.8);
    } else if (k2 < 0.54 && res) {                                       // kapalı ahşap panjur
      vec3 sc2 = h1(k2 * 7.0) < 0.5 ? vec3(0.15, 0.25, 0.19) : vec3(0.30, 0.20, 0.13);
      gl = sc2 * (0.78 + 0.22 * mix(0.6, step(0.45, fract(wy / 0.085)), nearF)) * (1.0 - 0.4 * boxm(wx, gw * 0.5 - 0.012, gw * 0.5 + 0.012, pe));
      litOK = 0.0;
    }
    gl *= 1.0 - 0.45 * smoothstep(gh - 0.17, gh - 0.02, wy);              // lento ve yan pervaz gölgesi: pencere içeri gömülü görünür
    gl *= 1.0 - 0.3 * (1.0 - smoothstep(0.0, 0.1, wx));
    c = mix(c, gl, glass);
    float mul = max(boxm(wx, gw * 0.5 - 0.018, gw * 0.5 + 0.018, pe), gh > 1.5 ? boxm(wy, gh * 0.68 - 0.016, gh * 0.68 + 0.016, pe) : 0.0);
    c = mix(c, fc, mul * glass * litOK * (1.0 - smoothstep(0.02, 0.07, px)) * 0.85);                           // kayıtlar (yalnız yakında)
    if (uNight > 0.01 && litOK > 0.5) {                                  // gece: pencerelerin ~%40'ı ışıklı; çoğu sıcak sarı, birkaçı soğuk (televizyon)
      float lk = h1(bi * 3.1 + f * 9.7 + seed * 2.0);
      if (lk < 0.42) { vec3 wc = lk < 0.045 ? vec3(0.5, 0.68, 1.0) : mix(vec3(1.0, 0.5, 0.18), vec3(1.0, 0.8, 0.52), h1(lk * 91.0)); gEmis += wc * (0.3 + 0.5 * h1(lk * 37.0)) * (0.35 + 2.2 * lumi(gl)) * glass * uNight * (1.0 - fade * 0.3); } // perde ve çerçeve ışıkta da seçilir
    }
    if (res && (bw - gw) * 0.5 > 0.95 && h1(bi * 9.7 + f * 4.1 + seed * 7.0) < 0.11) {                        // klima dış ünitesi
      float ax = wx - gw - 0.13, ay = wy + 0.66, am = rectm(ax, ay, 0.0, 0.72, 0.0, 0.48, pe);
      c *= 1.0 - 0.32 * rectm(ax, ay, 0.05, 0.8, -0.12, 0.0, pe);
      c = mix(c, vec3(0.80, 0.81, 0.80) * (0.92 + 0.08 * step(0.5, fract(ay / 0.06))), am);
      c = mix(c, vec3(0.22, 0.23, 0.24), (1.0 - smoothstep(0.15, 0.17, length(vec2(ax - 0.28, ay - 0.24)))) * am);
    }
    if (res && h1(bi * 5.3 + f * 1.9 + seed * 3.0) < 0.12) {             // bazı pencerelerde çizgili güneşlik
      float aw = boxm(bx, 0.5 - ww / 2.0 - 0.06, 0.5 + ww / 2.0 + 0.06, ex) * boxm(fy, wy1 - 0.2, wy1 + 0.04, ey);
      float stp = step(0.5, fract(u * 2.5));
      c = mix(c, mix(vec3(0.75, 0.73, 0.68), vec3(0.42, 0.40, 0.36), stp), aw);
    }
    if (bal && (h1(seed * 71.0) < 0.5 || mod(bi, 2.0) == 0.0)) {         // balkon (uzakta): koyu korkuluk bandı + döşeme kenarı
      float bwid = res ? 0.86 : 0.7;
      float rail = boxm(bx, 0.5 - bwid / 2.0, 0.5 + bwid / 2.0, ex) * boxm(fy, 0.07, 0.36, ey);
      c = mix(c, vec3(0.035, 0.035, 0.04), rail * 0.85);
      c = mix(c, vec3(0.70, 0.69, 0.66), boxm(bx, 0.5 - bwid / 2.0 - 0.02, 0.5 + bwid / 2.0 + 0.02, ex) * boxm(fy, 0.0, 0.07, ey) * 0.7);
    }
  } else if (f < 1.0 && wh >= 6.0) {                                      // zemin kat
    float gy = fy * fh, gx = bx * bw;
    if (shop) {                                                          // dükkân: vitrin, kapı, tabela
      float t = h1(seed * 83.0 + bi * 1.7), t2 = h1(t * 57.3);
      vec3 pal = t < 0.14 ? vec3(0.60, 0.09, 0.07) : t < 0.28 ? vec3(0.05, 0.13, 0.32) : t < 0.42 ? vec3(0.06, 0.28, 0.15) : t < 0.54 ? vec3(0.05, 0.05, 0.06) : t < 0.66 ? vec3(0.80, 0.74, 0.58) : t < 0.78 ? vec3(0.76, 0.34, 0.06) : t < 0.9 ? vec3(0.34, 0.06, 0.11) : vec3(0.05, 0.31, 0.34);
      c *= 0.9; c = mix(c, c * 0.6, boxm(gy, -1.0, 0.12, pe));                                               // kaide
      float open = rectm(gx, gy, 0.14, bw - 0.14, 0.12, 2.26, pe);
      vec3 fr = t2 < 0.5 ? vec3(0.09, 0.09, 0.10) : pal * 0.55 + 0.03;                                        // doğrama
      float dR = step(0.5, h1(t * 23.0)), dx0 = mix(0.14, bw - 1.09, dR), dx1 = dx0 + 0.95;
      float door = rectm(gx, gy, dx0 + 0.05, dx1 - 0.05, 0.14, 2.12, pe);
      float wx0 = mix(dx1 + 0.06, 0.2, dR), wx1 = mix(bw - 0.2, dx0 - 0.06, dR);
      float win = rectm(gx, gy, wx0, wx1, 0.56, 2.2, pe), knee = rectm(gx, gy, wx0 - 0.06, wx1 + 0.06, 0.12, 0.5, pe);
      // vitrin içi: sıcak loş iç mekân, raflarda renkli ürünler, üstte gökyüzü yansıması
      vec3 inn = mix(vec3(0.11, 0.085, 0.06), vec3(0.03, 0.035, 0.045), smoothstep(0.5, 2.2, gy));
      float sy = fract((gy - 0.56) / 0.42), row = floor((gy - 0.56) / 0.42), cell = floor(gx / 0.17);
      vec3 prod = 0.2 + 0.55 * vec3(h1(cell * 1.3 + t * 9.0 + row), h1(cell * 2.1 + t * 5.0 + row * 3.0), h1(cell * 3.7 + t + row * 7.0));
      inn = mix(inn, prod * 0.38, step(0.22, sy) * step(sy, 0.8) * step(0.14, fract(gx / 0.17)) * step(h1(cell + row * 11.0 + t), 0.8) * 0.75 * nearF);
      inn = mix(inn, vec3(0.16, 0.13, 0.10), step(0.84, sy) * nearF * 0.8);
      inn += vec3(0.15, 0.18, 0.25) * 0.55 * smoothstep(1.1, 2.2, gy);
      bool closed = t2 > 0.91;                                                                               // kepenk kapalı
      c = mix(c, fr, open); c = mix(c, pal * 0.45 + 0.02, knee);
      if (closed) c = mix(c, vec3(0.50, 0.51, 0.52) * (0.8 + 0.2 * mix(0.5, step(0.5, fract(gy / 0.1)), nearF)), rectm(gx, gy, 0.18, bw - 0.18, 0.14, 2.22, pe));
      else {
        c = mix(c, inn, win); c = mix(c, inn * 0.8 + 0.015, door);
        float hx = mix(dx1 - 0.2, dx0 + 0.16, dR); c = mix(c, vec3(0.75, 0.74, 0.70), rectm(gx, gy, hx, hx + 0.035, 0.95, 1.4, pe) * nearF);
        gEmis += vec3(1.0, 0.70, 0.40) * 0.75 * max(win, door) * uNight * step(t2, 0.62);
      }
      // tabela: renkli zemin, üstünde dükkân adı
      float sg = rectm(gx, gy, 0.08, bw - 0.08, 2.36, 2.94, pe);
      float tu = 0.5 + (gx - bw * 0.5) / (0.58 * 8.0) * uSignDir, tv = (floor(h1(t * 91.7 + seed) * 32.0) + 1.0 - (gy - 2.36) / 0.58) / 32.0;
      float txt = tu > 0.02 && tu < 0.98 ? texture(tSign, vec2(tu, 1.0 - tv)).r * (1.0 - smoothstep(0.05, 0.16, px)) : 0.0;
      vec3 tc = lumi(pal) > 0.3 ? vec3(0.10, 0.08, 0.07) : vec3(0.93, 0.90, 0.82), sc = mix(pal, tc, txt);
      sc = mix(sc, mix(pal, tc, 0.5), (1.0 - rectm(gx, gy, 0.11, bw - 0.11, 2.39, 2.91, pe)) * nearF);         // ince çerçeve
      c *= 1.0 - 0.3 * rectm(gx, gy, 0.08, bw - 0.08, 2.26, 2.36, pe);
      c = mix(c, sc, sg); gEmis += sc * 0.55 * sg * uNight;
    } else {                                                             // konut girişi: taş kaide, kapı ya da parmaklıklı pencere
      c *= 0.92; c = mix(c, c * 0.72, boxm(gy, -1.0, 0.5, pe)); c = mix(c, c * 1.18, boxm(gy, 0.5, 0.56, pe));
      bool door = el > 4.0 && bi == floor(nb * h1(seed * 3.1));
      if (door) {
        float dx = gx - bw * 0.5, k3 = h1(seed * 7.7);
        vec3 dc = k3 < 0.3 ? vec3(0.20, 0.11, 0.06) : k3 < 0.55 ? vec3(0.07, 0.16, 0.12) : k3 < 0.8 ? vec3(0.10, 0.13, 0.18) : vec3(0.05, 0.05, 0.055);
        c = mix(c, vec3(0.74, 0.72, 0.68), rectm(dx, gy, -0.68, 0.68, 0.0, 2.56, pe));                        // söve
        vec3 d = dc * (1.0 - 0.3 * boxm(dx, -0.012, 0.012, pe));                                              // iki kanat
        float ax = abs(dx);
        d *= 1.0 - 0.3 * (rectm(ax, gy, 0.1, 0.45, 0.3, 0.95, pe) + rectm(ax, gy, 0.1, 0.45, 1.1, 1.85, pe)) * nearF; // tablalar
        d = mix(d, vec3(0.78, 0.68, 0.40), rectm(ax, gy, 0.03, 0.06, 0.98, 1.12, pe) * nearF);                // kollar
        d = mix(d, mix(vec3(0.04, 0.05, 0.065), vec3(0.16, 0.19, 0.26), smoothstep(2.0, 2.4, gy)), boxm(gy, 2.02, 2.42, pe)); // üst cam
        gEmis += vec3(1.0, 0.72, 0.42) * 0.5 * rectm(dx, gy, -0.55, 0.55, 2.02, 2.42, pe) * uNight;
        c = mix(c, d, rectm(dx, gy, -0.56, 0.56, 0.1, 2.44, pe));
        c = mix(c, vec3(0.70, 0.69, 0.66), rectm(dx, gy, -0.8, 0.8, 0.0, 0.1, pe));                           // basamak
      } else {
        float gw = ww * bw, wx = gx - bw * 0.5 + gw * 0.5, wy = gy - 1.05, gh = 1.2;
        c *= 1.0 - 0.3 * rectm(wx, wy, -0.1, gw + 0.1, -0.2, -0.11, pe);
        c = mix(c, vec3(0.78, 0.76, 0.72), rectm(wx, wy, -0.07, gw + 0.07, -0.11, gh + 0.07, pe) * 0.9);
        vec3 gl = mix(vec3(0.035, 0.045, 0.06), vec3(0.15, 0.18, 0.25), wy / gh) * (1.0 - 0.4 * smoothstep(gh - 0.15, gh, wy));
        float bars = max(step(fract(wx / 0.13), 0.14), max(boxm(wy, 0.28, 0.31, pe), boxm(wy, 0.9, 0.93, pe)));
        gl = mix(gl, vec3(0.02, 0.02, 0.025), bars * nearF * 0.9);                                            // demir parmaklık
        c = mix(c, gl, rectm(wx, wy, 0.0, gw, 0.0, gh, pe));
      }
    }
  }
  if (wh >= 5.0) {                                                        // saçak: açık bant, altında gölge çizgisi
    c = mix(c, col * 1.12, boxm(v, wh - 0.5, wh + 2.0, px * 0.75));
    c = mix(c, col * 0.62, boxm(v, wh - 0.68, wh - 0.5, px * 0.75));
  }
  if (fade > 0.0) gEmis += vec3(1.0, 0.6, 0.27) * 0.42 * wfrac * uNight * fade; // uzakta: ortalama yumuşak ışıltı
  return mix(c, avg, fade);
}`,sx=["BAKKAL","ECZANE","KAFE","LOKANTA","BERBER","FIRIN","MARKET","KUAFÖR","ÇAY EVİ","KİTABEVİ","TERZİ","MANAV","KASAP","BÜFE","HALI KİLİM","ANTİKA","DÖNERCİ","TATLICI","ÇİÇEKÇİ","KIRTASİYE","NALBUR","KUYUMCU","BÖREKÇİ","PASTANE","TUHAFİYE","ÇANTACI","AYAKKABI","OPTİK","EMLAK","KEBAP","BALIKÇI","SAATÇİ"];function rx(s){const t=s?256:512,e=s?32:64,n=document.createElement("canvas");n.width=t,n.height=e*32;const i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,n.width,n.height),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",sx.forEach((o,a)=>{i.font=`bold ${e*(a%3===0?.66:.6)}px ${a%4===1?'Georgia, "Times New Roman", serif':'system-ui, "Segoe UI", Arial, sans-serif'}`,i.fillText(o,t/2,a*e+e*.54,t*.6)});const r=new _n(n);return r.wrapS=r.wrapT=Gn,r.anisotropy=4,r.generateMipmaps=!0,r.minFilter=Hn,r}function ox(){const s=new ce({vertexColors:!0});return ri.tSign.value||(ri.tSign.value=rx(matchMedia("(pointer: coarse)").matches)),s.onBeforeCompile=t=>{Object.assign(t.uniforms,ri),t.vertexShader=`attribute vec4 wa;
attribute vec4 wb;
varying vec2 vUv2;
flat out vec2 vWf;
flat out vec4 vWb;
`+t.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vUv2 = wa.xy; vWf = wa.zw; vWb = wb;`),t.fragmentShader=`precision highp sampler2DArray;
uniform sampler2DArray tArr;
uniform sampler2D tSign;
uniform float uSignDir;
uniform vec3 uMean[11];
uniform float uHue[11];
uniform float uNight;
uniform float uWet;
uniform float uTex;
varying vec2 vUv2;
flat in vec2 vWf;
flat in vec4 vWb;
`+ix+`
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = facade(diffuseColor.rgb) * (1.0 - uWet * 0.2);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += gEmis;`)},s}class ax{constructor(t,e,n,i,r,o){this.CH=i,this.group=new ve,this.mat=ox(),this.slots=new Map,this.reqId=0,this.inflight=0,this.colliders=new Map,this.onCollidersChanged=null,this.chunks=e.map((a,c)=>({ci:c,cx:(a[0]+.5)*i,cz:(a[1]+.5)*i})),this.w=new ex,this.w.postMessage({type:"init",buf:t,index:e,look:n,grid:r?.grid,gh:r?.gh,zones:o}),this.w.onmessage=a=>this.done(a.data),this.group.name="buildings"}done(t){this.inflight--;const e=this.slots.get(t.chunk);if(!e||e.pending!==t.id)return;e.pending=void 0,e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose());const n=new re;n.setAttribute("position",new ie(t.pos,3)),n.setAttribute("normal",new ie(t.nor,3)),n.setAttribute("color",new ie(t.col,3)),n.setAttribute("wa",new ie(t.wa,4)),n.setAttribute("wb",new ie(t.wb,4)),n.computeBoundingSphere();const i=new Qt(n,this.mat);i.matrixAutoUpdate=!1,i.castShadow=t.lod<2,i.receiveShadow=!0,this.group.add(i),e.mesh=i,e.lod=t.lod,t.lod<2&&(this.colliders.set(t.chunk,t.seg),this.onCollidersChanged?.())}update(t,e,n,i,r=0){const o=[];for(const c of this.chunks){const l=Math.max(0,Math.hypot(c.cx-t,c.cz-e)-this.CH*.71);l<i&&o.push([c.ci,l<r?0:l<n?1:2,l])}const a=new Set(o.map(c=>c[0]));for(const[c,l]of this.slots)a.has(c)||(l.mesh&&(this.group.remove(l.mesh),l.mesh.geometry.dispose()),this.slots.delete(c),this.colliders.delete(c)&&this.onCollidersChanged?.());o.sort((c,l)=>c[2]-l[2]);for(const[c,l]of o){if(this.inflight>=3)break;let h=this.slots.get(c);h&&(h.pending!==void 0?h.lod===l:h.lod===l&&h.mesh)||(h||(h={lod:l},this.slots.set(c,h)),h.lod=l,h.pending=++this.reqId,this.inflight++,l===2&&this.colliders.delete(c)&&this.onCollidersChanged?.(),this.w.postMessage({type:"build",id:h.pending,chunk:c,lod:l}))}}get busy(){return this.inflight>0}}function Yt(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new re;let l=0;for(let h=0;h<s.length;++h){const f=s[h];let d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in f.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const f=[];for(let d=0;d<s.length;++d){const u=s[d].index;for(let A=0;A<u.count;++A)f.push(u.getX(A)+h);h+=s[d].attributes.position.count}c.setIndex(f)}for(const h in r){const f=Gh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let m=0;m<o[h].length;++m)u.push(o[h][m][d]);const A=Gh(u);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(A)}}return c}function Gh(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new ie(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let d=0,u=h.count;d<u;d++)for(let A=0;A<e;A++){const m=h.getComponent(d,A);a.setComponent(d+f,A,m)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Uo(s,t){s=s.toNonIndexed();const e=new K(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new ie(i,3)),s}const Hh=["#7d9a3c","#6c8c36","#8aa53e","#5d8733","#9aa33e","#b9a23a","#c98e30","#b5672c","#86a046","#6f9440","#a8b04a","#c7742b"].map(s=>new K(s)),gf={uNight:{value:0}};function Fo(s=!0){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32),i=s?"255,190,110":"255,245,220";n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},0.45)`),n.addColorStop(1,`rgba(${i},0)`),e.fillStyle=n,e.fillRect(0,0,64,64);const r=new _n(t);return r.colorSpace=be,r}function Vh(s){const t=[],e=(r,o,a)=>{const c=Math.sin(r*12.9898+o*78.233+a*37.719)*43758.5453;return c-Math.floor(c)},n=s?[[0,5.3,0,2.5],[1.5,4.7,.6,1.8],[-1.3,4.9,-.7,1.9],[.2,6.6,-.4,1.9],[-.4,4.6,1.5,1.6]]:[[0,5.2,0,2.8],[.9,6.3,.3,1.9]];for(const[r,o,a,c]of n){const l=new Wi(c,s?1:0).toNonIndexed();l.deleteAttribute("uv");const h=l.attributes.position,f=l.attributes.normal,d=new Float32Array(h.count*3);for(let u=0;u<h.count;u++){let A=h.getX(u),m=h.getY(u)*.9,p=h.getZ(u);const g=1+(e(Math.round(A*20),Math.round(m*20),Math.round(p*20))-.5)*(s?.3:.16);A*=g,m*=g,p*=g,h.setXYZ(u,A+r,m+o,p+a);const x=Math.hypot(A,m,p)||1,M=A+r,E=m+o-5.2,w=p+a,v=Math.hypot(M,E,w)||1,I=A/x*.55+M/v*.45,B=m/x*.55+E/v*.45,_=p/x*.55+w/v*.45,y=Math.hypot(I,B,_)||1;f.setXYZ(u,I/y,B/y,_/y);const b=.55+.45*Math.min(1,Math.max(0,(m+o-3.2)/4.2))+(e(u,r,c)-.5)*.1;d[u*3]=d[u*3+1]=d[u*3+2]=b}l.setAttribute("color",new ie(d,3)),t.push(l)}const i=r=>{const o=Uo(r,"#3a2d25");return o.deleteAttribute("uv"),o};return t.push(i(new Gt(.16,.3,3.6,s?7:5).translate(0,1.8,0))),s&&(t.push(i(new Gt(.07,.13,2.2,5).translate(0,1.1,0).rotateZ(-.7).translate(.1,2.9,0))),t.push(i(new Gt(.07,.12,2,5).translate(0,1,0).rotateZ(.75).rotateY(1.9).translate(-.1,3.1,0)))),Yt(t)}function cx(){const s=[[.02,1],[.6,1.7],[.85,3.6],[.74,6.2],[.42,8.4],[.02,9.8]].map(([o,a])=>new At(o,a)),t=new br(s,8).toNonIndexed();t.deleteAttribute("uv");const e=t.attributes.position,n=new Float32Array(e.count*3),i=new K("#33502f");for(let o=0;o<e.count;o++){const a=.7+.45*(e.getY(o)/9.8);n[o*3]=i.r*a,n[o*3+1]=i.g*a,n[o*3+2]=i.b*a}t.setAttribute("color",new ie(n,3));const r=Uo(new Gt(.12,.18,1.3,5).translate(0,.65,0),"#4a3a2e");return r.deleteAttribute("uv"),Yt([t,r])}class lx{constructor(t,e,n,i,r,o=[]){this.lamps=e,this.G=n,this.maxTrees=i,this.maxLamps=r,this.group=new ve,this.nearCap=260,this.last=new At(1e9,1e9),this.cgrid=null;const a=new DataView(t);this.nTrees=t.byteLength/10,this.trees=new Float32Array(this.nTrees*4);for(let d=0;d<this.nTrees;d++)this.trees[d*4]=a.getFloat32(d*10,!0),this.trees[d*4+1]=a.getFloat32(d*10+4,!0),this.trees[d*4+2]=a.getUint8(d*10+8)/100,this.trees[d*4+3]=a.getUint8(d*10+9);const c=new ce({vertexColors:!0});this.treeMesh=new fe(Vh(0),c,i),this.treeNear=new fe(Vh(1),c,this.nearCap),this.pineMesh=new fe(cx(),c,Math.ceil(i/3));const l=Uo(new Gt(.07,.1,7,5).translate(0,3.5,0),"#3b3d40"),h=Uo(new Kt(1.4,.08,.08).translate(.7,7,0),"#3b3d40");this.lampMesh=new fe(Yt([l,h]),c,r);const f=new ce({color:"#d8d4c8",emissive:"#ffcf86",emissiveIntensity:0});f.onBeforeCompile=d=>{d.uniforms.uNight=gf.uNight,d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance = vec3(1.0, 0.82, 0.55) * uNight * 2.2;`)},this.bulbMesh=new fe(new Kt(.5,.15,.3).translate(1.3,6.9,0),f,r),this.poolMat=new ke({map:Fo(),transparent:!0,blending:Us,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12,fog:!0}),this.poolMesh=new fe(new ze(16,16).rotateX(-Math.PI/2),this.poolMat,r),this.poolMesh.renderOrder=4,this.group.add(this.poolMesh),this.poolMesh.count=0,this.poolMesh.frustumCulled=!1;{const d=[];for(const m of e){const p=m[2]??0;d.push(m[0]+Math.cos(p)*1.3,n.H(m[0],m[1])+6.85,m[1]-Math.sin(p)*1.3)}d.push(...o);const u=new re;u.setAttribute("position",new Wt(d,3)),this.cityMat=new qo({map:Fo(),size:4.2,sizeAttenuation:!0,transparent:!0,opacity:0,blending:Us,depthWrite:!1,fog:!1});const A=new el(u,this.cityMat);A.frustumCulled=!1,A.renderOrder=5,A.visible=!1,this.group.add(A),this.cityPts=A}for(const d of[this.treeMesh,this.treeNear,this.pineMesh,this.lampMesh,this.bulbMesh])d.count=0,d.castShadow=d!==this.bulbMesh,d.frustumCulled=!1,this.group.add(d)}query(t,e,n){if(!this.cgrid){this.cgrid=new Map;const o=(a,c,l)=>{const h=Math.floor(a/10)*100003+Math.floor(c/10);let f=this.cgrid.get(h);f||this.cgrid.set(h,f=[]),f.push(l)};for(let a=0;a<this.nTrees;a++)o(this.trees[a*4],this.trees[a*4+1],a);this.lamps.forEach((a,c)=>o(a[0],a[1],-(c+1)))}const i=Math.floor(t/10),r=Math.floor(e/10);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=this.cgrid.get((i+o)*100003+r+a);if(c)for(const l of c)if(l>=0){const h=this.trees[l*4],f=this.trees[l*4+1];Math.abs(h-t)<7&&Math.abs(f-e)<7&&n.push({x:h,z:f,r:.26*Math.max(.6,Math.min(1.6,this.trees[l*4+2]||1)),solid:!0,slow:0,dmg:0})}else{const h=this.lamps[-l-1];Math.abs(h[0]-t)<7&&Math.abs(h[1]-e)<7&&n.push({x:h[0],z:h[1],r:.14,solid:!0,slow:0,dmg:0})}}}night(t){this.poolMat.opacity=t*.6,this.poolMesh.visible=t>.05,this.cityMat.opacity=t,this.cityPts.visible=t>.05}update(t,e,n,i){if(this.last.distanceTo(new At(t,e))<60)return;this.last.set(t,e);const r=new $t,o=new $e,a=new N,c=new N,l=new N(0,1,0);let h=0,f=0,d=0;const u=this.trees,A=22500,m=n*n,p=[];for(let E=0;E<this.nTrees;E++){if(u[E*4+3]%3===2)continue;const w=u[E*4]-t,v=u[E*4+1]-e,I=w*w+v*v;I<A&&p.push(I)}p.sort((E,w)=>E-w);const g=p.length>this.nearCap?p[this.nearCap-1]:A;for(let E=0;E<this.nTrees;E++){const w=u[E*4],v=u[E*4+1],I=w-t,B=v-e;if(I*I+B*B>m)continue;const _=Math.max(.6,Math.min(1.6,u[E*4+2]||1)),y=u[E*4+3]%3===2;o.setFromAxisAngle(l,E*2.399%6.283),a.setScalar(_),c.set(w,this.G.H(w,v)-.2,v),r.compose(c,o,a);const b=Hh[(E*7+(E>>3))%Hh.length];y?f<this.pineMesh.instanceMatrix.count&&this.pineMesh.setMatrixAt(f++,r):I*I+B*B<=g&&d<this.nearCap?(this.treeNear.setColorAt(d,b),this.treeNear.setMatrixAt(d++,r)):h<this.treeMesh.instanceMatrix.count&&(this.treeMesh.setColorAt(h,b),this.treeMesh.setMatrixAt(h++,r))}this.treeMesh.count=h,this.pineMesh.count=f,this.treeNear.count=d,this.treeNear.instanceMatrix.needsUpdate=!0,this.treeNear.instanceColor&&(this.treeNear.instanceColor.needsUpdate=!0);let x=0;const M=i*i;for(const E of this.lamps){const w=E[0]-t,v=E[1]-e;if(w*w+v*v>M||x>=this.maxLamps)continue;o.setFromAxisAngle(l,E[2]??0),a.setScalar(1),c.set(E[0],this.G.H(E[0],E[1])-.1,E[1]),r.compose(c,o,a),this.lampMesh.setMatrixAt(x,r),this.bulbMesh.setMatrixAt(x,r);const I=E[0]+Math.cos(E[2]??0)*1.6,B=E[1]-Math.sin(E[2]??0)*1.6;c.set(I,this.G.H(I,B)+.25,B),r.compose(c,o,a),this.poolMesh.setMatrixAt(x,r),x++}this.lampMesh.count=this.bulbMesh.count=this.poolMesh.count=x,this.poolMesh.instanceMatrix.needsUpdate=!0;for(const E of[this.treeMesh,this.pineMesh,this.lampMesh,this.bulbMesh])E.instanceMatrix.needsUpdate=!0;this.treeMesh.instanceColor&&(this.treeMesh.instanceColor.needsUpdate=!0)}}const hl={value:0},hx={acik:"Açık",bulutlu:"Bulutlu",yagmur:"Yağmur",sis:"Sis"},ws=s=>new K(s),Cs={day:{top:ws("#b9b6d6"),hor:ws("#efc2a8")},set:{top:ws("#a99cc4"),hor:ws("#f0946a")},night:{top:ws("#060a1c"),hor:ws("#1b2346")}};class ux{constructor(t,e,n,i){if(this.scene=t,this.shadows=e,this.farFog=n,this.hour=14,this.timeScale=1/300,this.weather="acik",this.night=0,this.wet=0,this.rainAmt=0,this.fogAmt=0,this.sunDir=new N,this.snapV=new N,this.snapR=new N,this.snapU=new N,this.fog=new $c(14082794,200,n),t.fog=this.fog,this.hemi=new I1(14674160,9076070,1.2),t.add(this.hemi),this.sun=new D1(16773596,2.4),e){this.sun.castShadow=!0;const l=this.sun.shadow;l.mapSize.set(i?1024:2048,i?1024:2048);const h=l.camera;h.left=-90,h.right=90,h.top=90,h.bottom=-90,h.near=1,h.far=600,l.bias=-.0015,l.normalBias=.9}t.add(this.sun,this.sun.target),this.skyMat=new Wn({side:Ze,depthWrite:!1,fog:!1,uniforms:{top:{value:new K},hor:{value:new K},sunDir:{value:new N},moonDir:{value:new N(.42,.6,.68).normalize()},night:{value:0},cloud:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 moonDir; uniform float night; uniform float cloud; varying vec3 vD;
        void main(){ float h = clamp(vD.y, -0.1, 1.0); vec3 c = mix(hor, top, smoothstep(0.0, 0.6, h));
          float s = max(dot(normalize(vD), sunDir), 0.0); c += vec3(1.0, 0.85, 0.6) * (pow(s, 600.0) * 3.0 + pow(s, 12.0) * 0.25) * (1.0 - night) * (1.0 - cloud * 0.85);
          c = mix(c, vec3(dot(c, vec3(0.33))) * 0.95, cloud * 0.55);
          float mo = max(dot(normalize(vD), moonDir), 0.0); // ay: parlak teker + hale
          c += vec3(0.86, 0.9, 1.0) * (smoothstep(0.99955, 0.9997, mo) * 1.6 + pow(mo, 500.0) * 0.35 + pow(mo, 30.0) * 0.06) * night * (1.0 - cloud * 0.8);
          c += vec3(0.5, 0.3, 0.14) * night * 0.5 * exp(-max(vD.y, 0.0) * 8.0); // ufukta şehir ışığı
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}),this.sky=new Qt(new we(5e3,24,12),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky);const r=[];for(let l=0;l<900;l++){const h=Math.random()*2-1,f=Math.random()*Math.PI*2,d=Math.sqrt(1-h*h);h<.05||r.push(d*Math.cos(f)*4500,Math.abs(h)*4500,d*Math.sin(f)*4500)}const o=new re;o.setAttribute("position",new Wt(r,3)),this.stars=new el(o,new qo({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),this.stars.frustumCulled=!1,t.add(this.stars);const a=new Wn({transparent:!0,depthWrite:!1,fog:!1,uniforms:{t:{value:0},amt:{value:.25},col:{value:new K(1,1,1)}},vertexShader:"varying vec2 vU; varying float vF; void main(){ vU = position.xz; vec4 w = modelMatrix * vec4(position,1.0); vF = 1.0 - smoothstep(1500.0, 4000.0, length(position.xz)); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float t; uniform float amt; uniform vec3 col; varying vec2 vU; varying float vF;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        void main(){ vec2 p = vU * 0.0012 + vec2(t * 0.004, t * 0.002); float v = n(p)*0.5 + n(p*2.1)*0.3 + n(p*4.3)*0.2; float a = smoothstep(1.0 - amt, 1.0 - amt + 0.25, v) * vF; gl_FragColor = vec4(col, a * 0.9);
          #include <colorspace_fragment>
        }`});this.clouds=new Qt(new ze(9e3,9e3).rotateX(-Math.PI/2),a),this.clouds.position.y=600,this.clouds.frustumCulled=!1,this.clouds.renderOrder=-5,t.add(this.clouds),this.rainN=i?700:1800,this.rainPos=new Float32Array(this.rainN*6);for(let l=0;l<this.rainN;l++)this.respawnDrop(l,new N,!0);const c=new re;c.setAttribute("position",new ie(this.rainPos,3)),this.rain=new zg(c,new Gu({color:11187392,transparent:!0,opacity:.45,fog:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,t.add(this.rain)}respawnDrop(t,e,n){const i=e.x+(Math.random()-.5)*70,r=e.z+(Math.random()-.5)*70,o=e.y+(n?Math.random()*40-10:30),a=this.rainPos;a[t*6]=i,a[t*6+1]=o,a[t*6+2]=r,a[t*6+3]=i+.08,a[t*6+4]=o-.9,a[t*6+5]=r+.05}setWeather(t){this.weather=t}update(t,e,n){this.hour=(this.hour+t*this.timeScale)%24;const i=this.hour,r=an.clamp((i-7.2)/11.6,0,1),o=an.degToRad(Math.max(2,50*Math.sin(Math.PI*r))),a=an.degToRad(105+150*r);this.sunDir.set(Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)).normalize();const c=1-Math.min(1,Math.sin(o)/.5);this.night=Math.max(an.smoothstep(i,18.2,19.6),1-an.smoothstep(i,5.8,7.2));const l=c*(1-this.night),h={acik:[0,0,.18],bulutlu:[0,.15,.7],yagmur:[1,.25,.9],sis:[0,1,.5]}[this.weather],f=Math.min(1,t*.4);this.rainAmt+=(h[0]-this.rainAmt)*f,this.fogAmt+=(h[1]-this.fogAmt)*f;const d=this.weather==="acik"?.18:this.weather==="sis"?.5:this.weather==="bulutlu"?.7:.9,u=this.clouds.material;u.uniforms.amt.value+=(d-u.uniforms.amt.value)*f,u.uniforms.t.value+=t;const A=u.uniforms.amt.value;this.wet+=((this.weather==="yagmur"?1:0)-this.wet)*Math.min(1,t*(this.weather==="yagmur"?.15:.03));const m=Cs.day.top.clone().lerp(Cs.set.top,l*.7).lerp(Cs.night.top,this.night),p=Cs.day.hor.clone().lerp(Cs.set.hor,l*.8).lerp(Cs.night.hor,this.night),g=new K(10134443).multiplyScalar(1-this.night*.85);m.lerp(g,Math.max(0,A-.2)*.7),p.lerp(g.clone().multiplyScalar(1.1),Math.max(0,A-.2)*.6),this.fogAmt>.01&&(p.lerp(new K(12896459).multiplyScalar(1-this.night*.8),this.fogAmt*.8),m.lerp(p,this.fogAmt*.6)),this.skyMat.uniforms.top.value.copy(m),this.skyMat.uniforms.hor.value.copy(p),this.skyMat.uniforms.sunDir.value.copy(this.sunDir),this.skyMat.uniforms.night.value=this.night,this.skyMat.uniforms.cloud.value=Math.max(0,A-.2),u.uniforms.col.value.copy(p).lerp(new K(1,1,1),.5*(1-this.night)).multiplyScalar(1-A*.25),this.fog.color.set("#a49ca2").lerp(new K("#e0a07f"),c*.6*(1-this.night)).lerp(new K("#252c48"),this.night).lerp(p,Math.max(this.fogAmt,Math.max(0,A-.4))),this.fog.near=an.lerp(60,15,this.fogAmt)*(1-this.rainAmt*.4),this.fog.far=an.lerp(this.farFog,260,this.fogAmt)*(1-this.rainAmt*.35),this.stars.material.opacity=this.night*(1-A);const x=1-Math.max(0,A-.3)*.75,M=this.night;this.sun.color.set("#ffcf90").lerp(new K("#ff9a50"),c*.55),this.sun.intensity=(5.5-c*1.6)*(1-.8*M)*x,this.hemi.color.set("#b0a8b8").lerp(new K("#d0a585"),c*.6).lerp(new K("#5565a0"),M),this.hemi.groundColor.set("#7a6a5c").lerp(new K("#9a7458"),c*.6).lerp(new K("#2c3454"),M),this.hemi.intensity=(1.12+c*.15)*(1-.15*M)*(1+(1-x)*.5),M>.5&&this.sun.color.lerp(new K("#8fa6d8"),(M-.5)*2);const E=this.sunDir.clone().lerp(this.skyMat.uniforms.moonDir.value,an.smoothstep(M,.35,.9)).normalize(),w=this.snapV.copy(n);if(this.shadows){const v=180/this.sun.shadow.mapSize.x,I=this.snapR.set(E.z,0,-E.x).normalize(),B=this.snapU.crossVectors(E,I).normalize(),_=w.dot(I),y=w.dot(B),b=w.dot(E);w.set(0,0,0).addScaledVector(I,Math.round(_/v)*v).addScaledVector(B,Math.round(y/v)*v).addScaledVector(E,b)}if(this.sun.position.copy(w).addScaledVector(E,300),this.sun.target.position.copy(w),this.sky.position.copy(e),this.stars.position.copy(e),this.clouds.position.set(e.x,600,e.z),ri.uNight.value=an.smoothstep(this.night+(this.weather==="yagmur"||this.weather==="sis"?.15:0),.25,.8),ri.uWet.value=this.wet,gf.uNight.value=hl.value=ri.uNight.value,this.rain.visible=this.rainAmt>.05,this.rain.visible){const v=this.rainPos,I=t*26,B=Math.floor(this.rainN*this.rainAmt);for(let _=0;_<this.rainN;_++){if(_>=B){v[_*6+1]=v[_*6+4]=-999;continue}v[_*6+1]-=I,v[_*6+4]-=I,v[_*6]+=t*1.5,v[_*6+3]+=t*1.5,(v[_*6+1]<e.y-15||Math.abs(v[_*6]-e.x)>40||Math.abs(v[_*6+2]-e.z)>40)&&this.respawnDrop(_,e,v[_*6+1]<-900)}this.rain.geometry.attributes.position.needsUpdate=!0}}hourText(){const t=Math.floor(this.hour),e=Math.floor((this.hour-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}}class fx{constructor(t,e,n,i,r,o){this.wheelEl=t,this.c={throttle:0,brake:0,steer:0,handbrake:!1,horn:!1},this.keys=new Set,this.touchSteer=0,this.steerId=null,this.steerX0=0,this.gas=!1,this.brk=!1,this.hb=!1,this.hornT=!1,this.touch=!1,this.kSteer=0,this.tSm=0,this.onKey=null,addEventListener("keydown",h=>{if(["INPUT","TEXTAREA"].includes(h.target?.tagName))return;const f=h.key.toLowerCase();this.keys.has(f)||this.onKey?.(f),this.keys.add(f),["arrowup","arrowdown","arrowleft","arrowright"," "].includes(f)&&h.preventDefault()}),addEventListener("keyup",h=>this.keys.delete(h.key.toLowerCase())),addEventListener("blur",()=>this.keys.clear());const a=()=>Math.min(innerWidth*.22,130);e.addEventListener("pointerdown",h=>{this.touch=!0,this.steerId=h.pointerId,this.steerX0=h.clientX,e.setPointerCapture(h.pointerId),this.touchSteer=0,h.preventDefault()}),e.addEventListener("pointermove",h=>{h.pointerId===this.steerId&&(this.touchSteer=Math.max(-1,Math.min(1,(h.clientX-this.steerX0)/a())))});const c=h=>{h.pointerId===this.steerId&&(this.steerId=null,this.touchSteer=0)};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c);const l=(h,f)=>{h.addEventListener("pointerdown",u=>{this.touch=!0,f(!0),h.classList.add("on"),h.setPointerCapture(u.pointerId),u.preventDefault()});const d=()=>{f(!1),h.classList.remove("on")};h.addEventListener("pointerup",d),h.addEventListener("pointercancel",d),h.addEventListener("lostpointercapture",d)};l(n,h=>this.gas=h),l(i,h=>this.brk=h),l(r,h=>this.hb=h),l(o,h=>this.hornT=h)}has(...t){return t.some(e=>this.keys.has(e))}update(t){const e=this.c,n=(this.has("d","arrowright")?1:0)-(this.has("a","arrowleft")?1:0);n!==0?this.kSteer+=(n-this.kSteer)*Math.min(1,t*(n*this.kSteer<0?12:8)):this.kSteer+=(0-this.kSteer)*Math.min(1,t*12);const i=Math.sign(this.touchSteer)*Math.pow(Math.abs(this.touchSteer),1.35);this.tSm+=(i-this.tSm)*Math.min(1,t*16);let r=this.steerId!==null?this.tSm:this.kSteer;this.steerId===null&&(this.tSm=0);let o=this.has("w","arrowup")||this.gas?1:0,a=this.has("s","arrowdown")||this.brk?1:0,c=this.has(" ")||this.hb;const l=navigator.getGamepads?[...navigator.getGamepads()].find(h=>h):null;if(l){const h=l.axes[0]??0;Math.abs(h)>.12&&(r=h),o=Math.max(o,l.buttons[7]?.value??0),a=Math.max(a,l.buttons[6]?.value??0),c=c||!!l.buttons[0]?.pressed}e.steer=r,e.throttle=o,e.brake=a,e.handbrake=c,e.horn=this.has("h")||this.hornT,this.wheelEl.style.transform=`rotate(${r*120}deg)`}}const Ax="drv2_notes",Fc="notes";function dx(){return new Promise((s,t)=>{const e=indexedDB.open(Ax,1);e.onupgradeneeded=()=>e.result.createObjectStore(Fc,{keyPath:"id"}),e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error)})}async function vo(s,t){const e=await dx();return new Promise((n,i)=>{const r=e.transaction(Fc,s),o=t(r.objectStore(Fc));o.onsuccess=()=>n(o.result),o.onerror=()=>i(o.error)})}const Wh=()=>vo("readonly",s=>s.getAll()).catch(()=>[]),mi=s=>s.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),Mi=s=>String(s).padStart(2,"0"),Ga=(s=new Date)=>`${s.getFullYear()}-${Mi(s.getMonth()+1)}-${Mi(s.getDate())} ${Mi(s.getHours())}:${Mi(s.getMinutes())}`;class px{constructor(t,e,n){this.grab=t,this.info=e,this.toast=n,this.count=0,this.pending=null,this.open=!1;const i=document.getElementById("top");this.btn=document.createElement("button"),this.btn.id="b-note",this.btn.type="button",this.btn.title="Not al: o anın ekran görüntüsü + konum (N). Basılı tut: notlar",this.btn.innerHTML='📝<span id="note-n"></span>',i.insertBefore(this.btn,i.firstChild.nextSibling);let r=0;this.btn.addEventListener("pointerdown",()=>{r=window.setTimeout(()=>{r=-1,this.showList()},550)}),this.btn.addEventListener("pointerup",()=>{r>0&&(clearTimeout(r),this.take()),r=0}),this.btn.addEventListener("pointerleave",()=>{r>0&&clearTimeout(r),r=0}),this.btn.addEventListener("contextmenu",o=>{o.preventDefault()}),this.el=document.createElement("div"),this.el.id="notes",this.el.hidden=!0,document.body.appendChild(this.el);for(const o of["keydown","keyup","pointerdown","touchstart"])this.el.addEventListener(o,a=>a.stopPropagation());this.refresh()}async refresh(){this.count=(await Wh()).length;const t=document.getElementById("note-n");t.textContent=this.count?String(this.count):""}take(){if(this.open)return;let t="";try{t=this.grab()}catch{}this.pending={img:t,info:this.info(),screen:`${innerWidth}×${innerHeight}`};const e=this.pending.info;this.open=!0,this.el.hidden=!1,this.el.innerHTML=`<div class="nbox"><div class="nhead">Not <small>${mi(e.street||"")} · ${e.hourText}</small></div>
      ${t?`<img class="nshot" src="${t}" alt="">`:'<div class="nshot none">Ekran görüntüsü alınamadı</div>'}
      <textarea id="ntext" rows="3" placeholder="Ne yanlış? (örn. bina yolun ortasında, tabela ters, araba takıldı)"></textarea>
      <div class="nrow"><button id="nsave" class="pri">Kaydet</button><button id="ncancel">Vazgeç</button><button id="nlist">Notlar (${this.count})</button></div></div>`;const n=this.el.querySelector("#ntext");setTimeout(()=>n.focus(),50),this.el.querySelector("#nsave").onclick=()=>{this.save(n.value)},this.el.querySelector("#ncancel").onclick=()=>this.close(),this.el.querySelector("#nlist").onclick=()=>{this.showList()},n.onkeydown=i=>{i.key==="Enter"&&!i.shiftKey&&(i.preventDefault(),this.save(n.value)),i.key==="Escape"&&this.close()}}async save(t){if(!this.pending)return;const e=this.pending,n={id:Date.now(),text:t.trim()||"(yazı yok)",when:Ga(),img:e.img,screen:e.screen,device:navigator.userAgent.replace(/\s*\(.*?\)\s*/g," ").slice(0,80),...e.info};try{await vo("readwrite",i=>i.put(n))}catch{this.toast("Not kaydedilemedi");return}this.close(),await this.refresh(),this.toast(`Not kaydedildi (${this.count})`,1100)}close(){this.open=!1,this.el.hidden=!0,this.el.innerHTML="",this.pending=null}async showList(){const t=(await Wh()).sort((e,n)=>e.id-n.id);this.open=!0,this.el.hidden=!1,this.el.innerHTML=`<div class="nbox wide"><div class="nhead">Notlar <small>${t.length} not · bu cihazda saklı</small></div>
      <div class="nlist">${t.length?t.map((e,n)=>`<div class="nitem"><b>${n+1}</b>${e.img?`<img src="${e.img}" alt="">`:""}<div><div>${mi(e.text)}</div><small>${mi(e.street||"—")} · saat ${e.hourText} · ${e.when}</small></div><button data-del="${e.id}" title="Sil">✕</button></div>`).join(""):'<p class="nempty">Henüz not yok. Oynarken 📝 düğmesine bas.</p>'}</div>
      <div class="nrow"><button id="nshare" class="pri" ${t.length?"":"disabled"}>Paylaş / indir</button><button id="nclear" ${t.length?"":"disabled"}>Hepsini sil</button><button id="nclose">Kapat</button></div>
      <p class="nhint">“Paylaş / indir” bütün notları resimleriyle tek bir dosyada toplar. O dosyayı sohbete ekle.</p></div>`,this.el.querySelectorAll("[data-del]").forEach(e=>e.onclick=async()=>{await vo("readwrite",n=>n.delete(Number(e.dataset.del))),await this.refresh(),this.showList()}),this.el.querySelector("#nclose").onclick=()=>this.close(),this.el.querySelector("#nshare").onclick=()=>{this.share(t)},this.el.querySelector("#nclear").onclick=async()=>{const e=this.el.querySelector("#nclear");if(e.dataset.sure!=="1"){e.dataset.sure="1",e.textContent="Emin misin? Tekrar bas";return}await vo("readwrite",n=>n.clear()),await this.refresh(),this.showList()}}async share(t){const e=location.origin+location.pathname,n=new Date,i=`surus-notlari-${n.getFullYear()}${Mi(n.getMonth()+1)}${Mi(n.getDate())}-${Mi(n.getHours())}${Mi(n.getMinutes())}.html`,r=t.map((h,f)=>{const d=`${e}?at=${h.x.toFixed(1)},${h.z.toFixed(1)},${h.yaw.toFixed(2)}&hour=${h.hour.toFixed(1)}&weather=${h.weather}`;return`<section><h2>${f+1}. ${mi(h.text)}</h2>${h.img?`<img src="${h.img}" alt="">`:""}<p>${mi(h.street||"—")} · oyun saati ${h.hourText} · hava ${mi(h.weather)} · kalite ${mi(h.quality)} · ${Math.round(h.speed*3.6)} km/sa<br>konum x ${h.x.toFixed(1)}, z ${h.z.toFixed(1)}, yön ${h.yaw.toFixed(2)} · ${h.when} · ekran ${h.screen}<br><a href="${mi(d)}">Bu noktaya git</a></p></section>`}).join(`
`),o=JSON.stringify(t.map(({img:h,...f})=>({...f,hasImg:!!h}))),a=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sürüş notları · ${Ga(n)}</title>
<style>body{font:15px/1.45 system-ui,sans-serif;margin:0 auto;max-width:900px;padding:16px;background:#f4f2ee;color:#1d1d1f}section{background:#fff;border-radius:10px;padding:12px;margin:0 0 14px;box-shadow:0 1px 3px #0002}h2{font-size:17px;margin:0 0 8px}img{width:100%;border-radius:6px;display:block}p{margin:8px 0 0;color:#555;font-size:13px}</style></head>
<body><h1>İstanbul 3D Sürüş v2 · ${t.length} not · ${Ga(n)}</h1>
${r}
<script type="application/json" id="notes-data">${o.replace(/</g,"\\u003c")}<\/script></body></html>`,c=new File([a],i,{type:"text/html"});try{if(navigator.canShare?.({files:[c]})){await navigator.share({files:[c],title:"Sürüş notları"}),this.afterShare();return}}catch(h){if(h.name==="AbortError")return}const l=document.createElement("a");l.href=URL.createObjectURL(c),l.download=i,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(l.href),4e3),this.afterShare()}afterShare(){const t=this.el.querySelector(".nhint");t&&(t.textContent="Dosya hazır. Sohbete ekledikten sonra notları “Hepsini sil” ile temizleyebilirsin.")}}class mx{constructor(){this.ctx=null,this.muted=!1}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.7,this.master.connect(e.destination);const n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);const i=this.noise.getChannelData(0);for(let A=0;A<n;A++)i[A]=Math.random()*2-1;const r=()=>{const A=e.createBufferSource();return A.buffer=this.noise,A.loop=!0,A.start(),A};this.eng1=e.createOscillator(),this.eng1.type="sawtooth",this.eng2=e.createOscillator(),this.eng2.type="square";const o=e.createWaveShaper(),a=new Float32Array(256);for(let A=0;A<256;A++){const m=A/128-1;a[A]=Math.tanh(m*2.2)}o.curve=a,this.engF=e.createBiquadFilter(),this.engF.type="lowpass",this.engF.Q.value=2,this.engG=e.createGain(),this.engG.gain.value=0;const c=e.createGain();c.gain.value=.5,this.eng1.connect(o),this.eng2.connect(c).connect(o),o.connect(this.engF).connect(this.engG).connect(this.master),this.eng1.start(),this.eng2.start();const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1100,l.Q.value=6,this.tireG=e.createGain(),this.tireG.gain.value=0,r().connect(l).connect(this.tireG).connect(this.master),this.windF=e.createBiquadFilter(),this.windF.type="lowpass",this.windF.frequency.value=400,this.windG=e.createGain(),this.windG.gain.value=0,r().connect(this.windF).connect(this.windG).connect(this.master);const h=e.createBiquadFilter();h.type="highpass",h.frequency.value=2500,this.rainG=e.createGain(),this.rainG.gain.value=0,r().connect(h).connect(this.rainG).connect(this.master);const f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=500,this.seaG=e.createGain(),this.seaG.gain.value=0,r().connect(f).connect(this.seaG).connect(this.master);const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=170,this.cityG=e.createGain(),this.cityG.gain.value=0,r().connect(d).connect(this.cityG).connect(this.master),this.hornG=e.createGain(),this.hornG.gain.value=0;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=2200;for(const A of[415,494]){const m=e.createOscillator();m.type="square",m.frequency.value=A,m.connect(u),m.start()}u.connect(this.hornG).connect(this.master)}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.7)}update(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=.05,i=t.rpm/60*2;this.eng1.frequency.setTargetAtTime(i,e,n),this.eng2.frequency.setTargetAtTime(i*.5,e,n),this.engF.frequency.setTargetAtTime(300+t.throttle*1400+t.rpm*.25,e,n),this.engG.gain.setTargetAtTime(.07+t.throttle*.1,e,n),this.tireG.gain.setTargetAtTime(Math.min(.35,Math.max(0,t.slip-2.5)*.06),e,.04),this.windF.frequency.setTargetAtTime(300+t.speed*18,e,.1),this.windG.gain.setTargetAtTime(Math.min(.25,t.speed*t.speed*18e-5),e,.1),this.rainG.gain.setTargetAtTime(t.rain*.12,e,.3),this.seaG.gain.setTargetAtTime(t.sea*(.05+.04*Math.sin(t.t*.7)),e,.3),this.hornG.gain.setTargetAtTime(t.horn?.12:0,e,.01)}city(t,e){this.ctx&&this.cityG.gain.setTargetAtTime(t*(.1+.03*Math.sin(e*.31)),this.ctx.currentTime,.5)}tone(t,e,n,i,r=0,o=0){const a=this.ctx,c=a.currentTime+r,l=a.createOscillator(),h=a.createGain();l.type=t,e.forEach(([d,u],A)=>A?l.frequency.linearRampToValueAtTime(u,c+d*n):l.frequency.setValueAtTime(u,c)),h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(i,c+Math.min(.04,n*.2)),h.gain.exponentialRampToValueAtTime(8e-4,c+n);let f=l;if(o){const d=a.createBiquadFilter();d.type="bandpass",d.frequency.value=o,d.Q.value=2.5,l.connect(d),f=d}f.connect(h).connect(this.master),l.start(c),l.stop(c+n+.05)}gull(t){if(!this.ctx)return;const e=2+Math.floor(Math.random()*4),n=1500+Math.random()*500;this.tone("sawtooth",[[0,n*.8],[.25,n*1.25],[1,n*.9]],.55,t*.09,0,2200);for(let i=0;i<e;i++)this.tone("sawtooth",[[0,n],[.3,n*1.2],[1,n*.75]],.17,t*.08,.62+i*.21,2400)}ferryHorn(t){if(this.ctx)for(const e of[147,185])this.tone("sawtooth",[[0,e],[1,e*.995]],2.2,t*.11,0,420)}tramBell(t){if(this.ctx)for(const e of[0,.32])this.tone("sine",[[0,2090],[1,2085]],.5,t*.1,e),this.tone("sine",[[0,3140],[1,3130]],.3,t*.05,e)}meow(t){if(!this.ctx)return;const e=620+Math.random()*160;this.tone("sawtooth",[[0,e],[.3,e*1.45],[1,e*.85]],.55,t*.09,0,1500)}chirp(t){if(!this.ctx)return;const e=3200+Math.random()*1500;for(let n=0;n<3+Math.floor(Math.random()*3);n++)this.tone("sine",[[0,e],[.5,e*1.3],[1,e*.9]],.07,t*.05,n*.11+Math.random()*.03)}flutter(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.8;const o=e.createGain();o.gain.setValueAtTime(1e-4,n);for(let a=0;a<14;a++)o.gain.linearRampToValueAtTime(t*.16*(1-a/14),n+a*.07+.02),o.gain.linearRampToValueAtTime(t*.02,n+a*.07+.06);o.gain.linearRampToValueAtTime(1e-4,n+1.1),i.connect(r).connect(o).connect(this.master),i.start(n),i.stop(n+1.2)}farHorn(t){if(!this.ctx)return;const e=380+Math.random()*120;this.tone("square",[[0,e],[1,e]],.25+Math.random()*.3,t*.035,0,700)}bump(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=600+t*900;const o=e.createGain();o.gain.setValueAtTime(Math.min(.8,.15+t*.7),n),o.gain.exponentialRampToValueAtTime(.001,n+.35),i.connect(r).connect(o).connect(this.master),i.start(n,Math.random()),i.stop(n+.4);const a=e.createOscillator();a.frequency.setValueAtTime(90,n),a.frequency.exponentialRampToValueAtTime(40,n+.25);const c=e.createGain();c.gain.setValueAtTime(.5*t,n),c.gain.exponentialRampToValueAtTime(.001,n+.3),a.connect(c).connect(this.master),a.start(n),a.stop(n+.3)}chime(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime;(t?[660,880,1320]:[440,330]).forEach((i,r)=>{const o=e.createOscillator();o.type="triangle",o.frequency.value=i;const a=e.createGain();a.gain.setValueAtTime(0,n+r*.11),a.gain.linearRampToValueAtTime(.18,n+r*.11+.02),a.gain.exponentialRampToValueAtTime(.001,n+r*.11+.3),o.connect(a).connect(this.master),o.start(n+r*.11),o.stop(n+r*.11+.35)})}splash(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(3e3,e),i.frequency.exponentialRampToValueAtTime(200,e+1.2);const r=t.createGain();r.gain.setValueAtTime(.6,e),r.gain.exponentialRampToValueAtTime(.001,e+1.4),n.connect(i).connect(r).connect(this.master),n.start(e),n.stop(e+1.5)}}const Qc=(s,t,e)=>s+(t-s)*e,Qo=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)};function yo(s,t){if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<=s[e][0]){const n=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return Qc(s[e-1][1],s[e][1],n*n*(3-2*n))}return s[s.length-1][1]}function Nc(s,t,e,n=!0){const i=s.map(x=>{const M=[];for(let E=0;E<t;E++){const w=E/t*Math.PI*2-Math.PI/2,v=Math.cos(w),I=Math.sin(w),B=2/x.n,_=(x.y0+x.y1)/2,y=(x.y1-x.y0)/2,b=_+y*Math.sign(I)*Math.pow(Math.abs(I),B),S=1-x.taper*Qo(x.y0,x.y1,b);M.push([x.w*S*Math.sign(v)*Math.pow(Math.abs(v),B),b,x.z])}return M}),r=i.map((x,M)=>x.map((E,w)=>{const v=i[Math.min(i.length-1,M+1)][w],I=i[Math.max(0,M-1)][w],B=x[(w+1)%t],_=x[(w+t-1)%t],y=new N(v[0]-I[0],v[1]-I[1],v[2]-I[2]),b=new N(B[0]-_[0],B[1]-_[1],B[2]-_[2]),S=new N().crossVectors(y,b).normalize(),D=(s[M].y0+s[M].y1)/2;return S.lengthSq()<.5&&S.set(E[0],E[1]-D,0).normalize(),S.x*E[0]+S.y*(E[1]-D)<0&&S.negate(),S})),o=[],a=[],c=[],l=(x,M,E)=>{const w=i[x][M%t],v=r[x][M%t];o.push(w[0],w[1],w[2]),a.push(v.x,v.y,v.z),c.push(E.r,E.g,E.b)};for(let x=0;x<s.length-1;x++)for(let M=0;M<t;M++){const E=(s[x].z+s[x+1].z)/2,w=(i[x][M][1]+i[x][(M+1)%t][1]+i[x+1][M][1]+i[x+1][(M+1)%t][1])/4,v=e(E,(M+.5)/t,w);l(x,M,v),l(x,M+1,v),l(x+1,M+1,v),l(x,M,v),l(x+1,M+1,v),l(x+1,M,v)}if(n)for(const[x,M]of[[0,!1],[s.length-1,!0]]){const E=i[x],w=0,v=(s[x].y0+s[x].y1)/2,I=M?1:-1,B=e(s[x].z,.25,v);for(let _=0;_<t;_++){const y=E[_],b=E[(_+1)%t],S=M?[[w,v,s[x].z],y,b]:[[w,v,s[x].z],b,y];for(const D of S)o.push(D[0],D[1],D[2]),a.push(0,0,I),c.push(B.r,B.g,B.b)}}const h=new re;h.setAttribute("position",new Wt(o,3)),h.setAttribute("normal",new Wt(a,3)),h.setAttribute("color",new Wt(c,3));const f=h.attributes.position,d=h.attributes.normal,u=new N,A=new N,m=new N,p=new N,g=new N;for(let x=0;x<f.count;x+=3)if(u.fromBufferAttribute(f,x),A.fromBufferAttribute(f,x+1),m.fromBufferAttribute(f,x+2),p.crossVectors(A.clone().sub(u),m.clone().sub(u)),g.fromBufferAttribute(d,x),p.dot(g)<0)for(const M of[f,d,h.attributes.color]){const E=M.getX(x+1),w=M.getY(x+1),v=M.getZ(x+1);M.setXYZ(x+1,M.getX(x+2),M.getY(x+2),M.getZ(x+2)),M.setXYZ(x+2,E,w,v)}return h}function pe(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=s.attributes.position.count,n=new Float32Array(e*3);for(let i=0;i<e;i++)n[i*3]=t.r,n[i*3+1]=t.g,n[i*3+2]=t.b;return s.setAttribute("color",new ie(n,3)),s.clearGroups(),s}const Ft=(s,t,e,n,i,r,o)=>pe(new Kt(s,t,e).translate(n,i,r),o),Me={length:4.5,halfW:.9,wheelR:.33,wheelZ:1.36,wheelX:.8},Ha=new K("#0d1218"),Ui=new K("#0c0d0f"),Va=new K("#c8ccd2"),gx=new K("#0b0b0c"),sr=new K("#b9bdc4");function kc(s,t,e=!1){const n=new K(s),i=[],r=t?34:14,o=t?28:14,a=Me.length/2,c=[[-2.25,.9],[-2.16,.98],[-1.5,1.01],[-1.3,1],[1,.98],[1.6,.93],[2.1,.86],[2.25,.76]],l=[[-2.25,.38],[-2.1,.29],[2.05,.27],[2.25,.36]],h=[];for(let A=0;A<r;A++){const m=A/(r-1),p=-a+m*2*a,g=Math.abs(p)/a,x=Me.halfW*(1-.07*Math.pow(g,3))*(1-.13*Qo(.93,1,g));h.push({z:p,w:x,y0:yo(l,p),y1:yo(c,p),n:Qc(4.6,2.8,Qo(.8,1,g)),taper:.04})}i.push(Nc(h,o,(A,m,p)=>p<.4||Math.abs(A)>a-.16&&p<.56?Ui:n));const f=[[-1.5,.96],[-.95,1.43],[-.3,1.48],[.25,1.46],[1.12,.95]],d=[],u=t?22:9;for(let A=0;A<u;A++){const m=Qc(-1.5,1.12,A/(u-1));d.push({z:m,w:.86*(1-.05*Math.pow(Math.abs(m+.17)/1.3,3)),y0:.9,y1:Math.max(.93,yo(f,m)),n:4.2,taper:.17})}if(i.push(Nc(d,o,(A,m,p)=>{const g=m>.4&&m<.6;return A>-.95&&A<.27?g||p>1.37||p<1.01||Math.abs(A+.32)<.07?n:Ha:Math.abs(m-.5)>.17&&Math.abs(m-.5)<.22||p<1?n:Ha})),t){for(const A of[-1,1])for(const m of[Me.wheelZ,-1.36]){const p=new ss,g=Me.wheelR+.1,x=Math.asin((.3-Me.wheelR)/g);p.absarc(0,0,g,x,Math.PI-x,!1),p.closePath(),i.push(pe(new ol(p,14).rotateY(A*Math.PI/2).translate(A*(Me.halfW-.012),Me.wheelR,m),Ui)),i.push(Ft(.012,.6,.014,A*(Me.halfW-.004),.68,.28,Ui),Ft(.012,.56,.014,A*(Me.halfW-.004),.7,-.74,Ui)),i.push(Ft(.02,.03,.16,A*(Me.halfW+.002),.84,-.05,Va),Ft(.02,.03,.16,A*(Me.halfW+.002),.84,-1,Va)),i.push(Ft(.15,.09,.08,A*(Me.halfW+.02),1.04,.86,n),Ft(.13,.075,.012,A*(Me.halfW+.02),1.04,.815,Ha))}i.push(Ft(.9,.14,.04,0,.52,2.24,Ui)),i.push(Ft(.5,.03,.04,0,.72,2.235,Va)),i.push(Ft(.5,.11,.02,0,.42,2.235,new K("#e9e9e4")).translate(0,0,.03),Ft(.5,.11,.02,0,.62,-2.275,new K("#e9e9e4"))),i.push(Ft(.9,.04,.06,0,.34,-2.2,Ui)),e&&i.push(Ft(.6,.16,.24,0,1.52,-.3,new K("#f7f3e8")))}return Yt(i)}function ul(s){const t=Me.wheelR,e=.215,n=[],i=[[t*.58,-e/2],[t*.93,-e/2],[t,-e/2+.035],[t,e/2-.035],[t*.93,e/2],[t*.58,e/2]].map(([r,o])=>new At(r,o));if(n.push(pe(new br(i,s?22:12).rotateZ(Math.PI/2),gx)),n.push(pe(new Gt(t*.6,t*.6,e*.9,s?18:10,1,!1).rotateZ(Math.PI/2),s?new K("#2a2c30"):sr)),s){for(let r=0;r<5;r++){const o=r/5*Math.PI*2;n.push(pe(new Kt(e+.012,t*.52,.055).translate(0,t*.3,0).rotateX(o),sr))}n.push(pe(new Gt(.06,.06,e+.02,10).rotateZ(Math.PI/2),sr)),n.push(pe(new Hs(t*.6,.014,6,20).rotateY(Math.PI/2).translate(e/2,0,0),sr),pe(new Hs(t*.6,.014,6,20).rotateY(Math.PI/2).translate(-e/2,0,0),sr))}return Yt(n)}function xf(){return new Cr({vertexColors:!0,metalness:.45,roughness:.3,envMapIntensity:.9})}function xx(){return new Cr({vertexColors:!0,metalness:.5,roughness:.5,envMapIntensity:.7})}function No(s){const t=s?2.2:-2.21,e=s?.74:.84,n=[];for(const i of[-1,1]){const r=new we(1,10,8).scale(.2,s?.075:.07,.06).rotateY(i*(s?-.3:.3)).translate(i*.56,e,t);r.deleteAttribute("uv"),n.push(r.index?r.toNonIndexed():r)}return Yt(n)}class Mx{constructor(){this.grid=new Map,this.segs=[],this.C=16}rebuild(t){this.grid.clear(),this.segs=[...t],this.segs.forEach((e,n)=>{for(let i=0;i<e.length;i+=4){const r=Math.min(e[i],e[i+2]),o=Math.max(e[i],e[i+2]),a=Math.min(e[i+1],e[i+3]),c=Math.max(e[i+1],e[i+3]);for(let l=Math.floor(r/this.C);l<=Math.floor(o/this.C);l++)for(let h=Math.floor(a/this.C);h<=Math.floor(c/this.C);h++){const f=l*100003+h;let d=this.grid.get(f);d||this.grid.set(f,d=[]),d.push(n,i)}}})}push(t,e,n){let i=0,r=0,o=0;const a=new Set;for(let c=Math.floor((t-n)/this.C);c<=Math.floor((t+n)/this.C);c++)for(let l=Math.floor((e-n)/this.C);l<=Math.floor((e+n)/this.C);l++){const h=this.grid.get(c*100003+l);if(h)for(let f=0;f<h.length;f+=2){const d=h[f]*1e7+h[f+1];if(a.has(d))continue;a.add(d);const u=this.segs[h[f]],A=h[f+1],m=u[A],p=u[A+1],g=u[A+2]-m,x=u[A+3]-p,M=g*g+x*x||1e-6,E=Math.max(0,Math.min(1,((t-m)*g+(e-p)*x)/M)),w=t-(m+g*E),v=e-(p+x*E),I=Math.hypot(w,v);if(I<n&&I>1e-4){const B=n-I;i+=w/I*B,r+=v/I*B,o=Math.max(o,B)}}}return o>0?[i,r,o]:null}}const rr=[0,11,19,27,35,44],Ex=11.5,vx=.7;class yx{constructor(t,e,n,i){this.G=t,this.R=e,this.walls=n,this.x=0,this.z=0,this.y=0,this.vy=0,this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.rpm=900,this.gear=1,this.slip=0,this.pitch=0,this.roll=0,this.airborne=!1,this.vmax=39,this.damage=0,this.lastHit=0,this.inWater=0,this.broken=!1,this.wet=0,this.rx=0,this.rz=0,this.ry=0,this.ryaw=0,this.rpitch=0,this.rroll=0,this.pv={x:0,z:0,y:0,yaw:0,pitch:0,roll:0},this.thr=0,this.brk=0,this.gripK=7.5,this.stopT=0,this.brakedIn=!1,this.slide=0,this.aLong=0,this.offroad=0,this.offT=0,this.bodyP=0,this.bodyR=0,this.bodyPv=0,this.bodyRv=0,this.rumble=0,this.shell=new ve,this.safe={x:0,z:0,yaw:0},this.safeT=0,this.obj=new ve,this.wheels=[],this.spin=0,this.onHit=null,this.onSplash=null,this.extraGround=null,this.body=new Qt(kc("#1b4f8f",1),xf()),this.body.castShadow=!0,this.obj.add(this.shell),this.shell.add(this.body);const r=ul(1),o=xx();for(const[a,c]of[[-.8,Me.wheelZ],[Me.wheelX,Me.wheelZ],[-.8,-1.36],[Me.wheelX,-1.36]]){const l=new Qt(r,o);l.position.set(a,Me.wheelR,c),l.castShadow=!0,this.obj.add(l),this.wheels.push(l)}if(this.headMat=new ke({color:"#fff6dc"}),this.brakeMat=new ke({color:"#5a0d0d"}),this.shell.add(new Qt(No(!0),this.headMat),new Qt(No(!1),this.brakeMat)),i){const a=new b1(16773328,0,70,.55,.5,1.2);a.position.set(0,.9,2),a.target.position.set(0,0,20),this.obj.add(a,a.target),this.headlight=a}else this.headlight=null;this.poolMat=new ke({map:Fo(!1),transparent:!0,blending:Us,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12}),this.pool=new Qt(new ze(9,20).rotateX(-Math.PI/2).translate(0,0,13),this.poolMat),this.pool.renderOrder=4,this.pool.frustumCulled=!1}get groundFx(){return this.pool}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return[Math.sin(this.yaw),Math.cos(this.yaw)]}get vLong(){const[t,e]=this.fwd;return this.vx*t+this.vz*e}place(t,e,n,i){this.x=t,this.z=e,this.yaw=n,this.vx=this.vz=this.vy=0,this.yawRate=0,this.y=this.groundY(t,e,i??this.G.H(t,e)+2),this.inWater=0,this.airborne=!1,this.safe={x:t,z:e,yaw:n},this.pv={x:t,z:e,y:this.y,yaw:n,pitch:this.pitch,roll:this.roll},this.interp(1)}pose(t,e,n,i,r=0,o=0){this.x=t,this.y=e,this.z=n,this.yaw=i,this.vx=Math.sin(i)*r,this.vz=Math.cos(i)*r,this.vy=0,this.yawRate=0,this.pitch=this.roll=0,this.slip=0,this.rpm=900+r*90,this.gear=1,this.airborne=!1,this.inWater=0,this.offroad=0,this.aLong=0,this.steer=0,this.spin+=r*o/Me.wheelR;const a=this.pv;a.x=t,a.y=e,a.z=n,a.yaw=i,a.pitch=0,a.roll=0,this.interp(1)}interp(t){const e=this.pv;this.rx=e.x+(this.x-e.x)*t,this.rz=e.z+(this.z-e.z)*t,this.ry=e.y+(this.y-e.y)*t;let n=this.yaw-e.yaw;n=Math.atan2(Math.sin(n),Math.cos(n)),this.ryaw=e.yaw+n*t,this.rpitch=e.pitch+(this.pitch-e.pitch)*t,this.rroll=e.roll+(this.roll-e.roll)*t}get rfwd(){return[Math.sin(this.ryaw),Math.cos(this.ryaw)]}resetToRoad(){const t=this.R.nearest(this.safe.x,this.safe.z,80,e=>e.code<=7);if(t){const e=Math.atan2(t.dx,t.dz);this.place(t.px,t.pz,this.vLong<0?e+Math.PI:e,t.w.ys?t.y+.5:void 0)}else this.place(this.safe.x,this.safe.z,this.safe.yaw)}groundY(t,e,n){let i=this.G.H(t,e);this.extraGround&&i<4&&(i=Math.max(i,this.extraGround(t,e)));const r=this.R.deckAt(t,e,n);return r!==null&&r>i-.5?r+.05:i}step(t,e,n,i=[]){{const nt=this.pv;nt.x=this.x,nt.z=this.z,nt.y=this.y,nt.yaw=this.yaw,nt.pitch=this.pitch,nt.roll=this.roll}const[r,o]=this.fwd,a=-o,c=r;let l=this.vx*r+this.vz*o,h=this.vx*a+this.vz*c;const f=Math.abs(l),d=(1-.22*this.wet)*(1-.35*this.offroad),u=.6/(1+f/13);this.steer+=(e.steer*u-this.steer)*Math.min(1,t*(12-Math.min(6,f/6)));const A=this.broken?0:e.throttle,m=this.damage/100;this.thr+=(A-this.thr)*Math.min(1,t*(A>this.thr?7:14)),this.brk+=(e.brake-this.brk)*Math.min(1,t*(e.brake>this.brk?12:16));const p=!this.airborne;let g=0;if(p){const nt=this.thr,xt=this.brk;e.brake>0&&l>1.5?this.brakedIn=!0:e.brake===0&&(this.brakedIn=!1,this.stopT=0),nt>.02&&(l<-.5?g+=14*nt:g+=(8.2*Math.pow(Math.max(0,1-l/(this.vmax*(1-.3*m))),.75)+(l<6?2.2*(1-l/6):0))*nt*(.8+.2*d)*(1-.3*m)),xt>.02&&(l>.5?g-=12.5*xt*(.72+.28*d):e.throttle===0&&(this.brakedIn?(this.stopT+=t,l*=Math.max(0,1-t*10),this.stopT>.4&&(this.brakedIn=!1)):g-=5*xt*(l>-8.5?1:0))),e.handbrake&&Math.abs(l)>.2&&(g-=Math.sign(l)*4.5),g-=Math.sign(l)*(.25+.0012*l*l+(nt<.05?.75+.02*f:0))*(Math.abs(l)>.05?1:0),e.throttle===0&&e.brake===0&&Math.abs(l)<.5&&(l*=Math.max(0,1-t*4)),g-=9.81*Math.sin(this.pitch)*.9,g-=Math.sign(l)*this.offroad*(1+.02*l*l)*(Math.abs(l)>.3?1:0),g-=Math.sign(l)*this.slide*2.2}if(l+=g*t,this.aLong+=(g-this.aLong)*Math.min(1,t*6),this.offT-=t,this.offT<=0){this.offT=.05;const nt=this.R.nearest(this.x,this.z,16,void 0,this.y),xt=!!nt&&nt.d<this.R.halfAt(nt.w,nt.k,nt.t)+2.6;this.offroad+=((xt?0:1)-this.offroad)*.25}const x=(p?e.handbrake?1.3:7.5-Math.min(3,f/12):.2)*(.6+.4*d);this.gripK+=(x-this.gripK)*Math.min(1,t*(x<this.gripK?20:3.2));const M=h;h*=Math.exp(-this.gripK*t);let w=l*Math.tan(this.steer)/2.6;e.handbrake&&(w*=1.45);const v=Ex*d*(e.handbrake?1.9:1)/Math.max(3,f),I=Math.abs(w)/v;let B=0;I>1&&p&&(B=Math.min(1,(I-1)*1.2),w=Math.sign(w)*v*(1+.12*Math.min(1,I-1)),h-=Math.sign(w)*B*l*.5*t),this.slide+=(B-this.slide)*Math.min(1,t*8),this.slip=Math.abs(M)+this.slide*Math.min(5,f*.3)+(this.brk>.5&&f>8&&l>0?f*.15:0)+(e.handbrake&&f>4?4:0),p||(w=this.yawRate),this.yawRate+=(w-this.yawRate)*Math.min(1,t*(e.handbrake?4:10));const _=this.yaw-this.yawRate*t*(p?vx:1);this.yaw-=this.yawRate*t;{const nt=Math.sin(_),xt=Math.cos(_);this.vx=nt*l-xt*h,this.vz=xt*l+nt*h}const[y,b]=this.fwd,S=-b,D=y;this.x+=this.vx*t,this.z+=this.vz*t;let k=0,F=!1;for(const nt of[1.35,0,-1.35]){const xt=this.x+y*nt,gt=this.z+b*nt,dt=this.walls.push(xt,gt,1);if(dt){this.x+=dt[0],this.z+=dt[1];const j=Math.hypot(dt[0],dt[1])||1,ft=dt[0]/j,Q=dt[1]/j,wt=this.vx*ft+this.vz*Q;wt<0&&(this.vx-=wt*ft*1.12,this.vz-=wt*Q*1.12,k=Math.max(k,-wt)),F=!0,nt!==0&&(this.yaw-=Math.sign(nt)*(dt[0]*S+dt[1]*D)*.3)}}if(F){const nt=Math.exp(-t*.5);this.vx*=nt,this.vz*=nt;const xt=Math.hypot(this.vx,this.vz);if(xt>2&&this.vx*y+this.vz*b>0){let gt=Math.atan2(this.vx,this.vz)-this.yaw;gt=Math.atan2(Math.sin(gt),Math.cos(gt)),Math.abs(gt)<1.1&&(this.yaw+=gt*Math.min(1,t*5)*Math.min(1,xt/8))}}for(const nt of n){const xt=this.x-nt.x,gt=this.z-nt.z,dt=Math.hypot(xt,gt),j=2+nt.r;if(dt<j&&dt>.001){const ft=xt/dt,Q=gt/dt,wt=j-dt;this.x+=ft*wt*.7,this.z+=Q*wt*.7;const lt=(this.vx-nt.vx)*ft+(this.vz-nt.vz)*Q;lt<0&&(this.vx-=lt*ft*.9,this.vz-=lt*Q*.9,k=Math.max(k,-lt),nt.hit?.(-lt))}}for(const nt of i)for(const xt of[1.35,0,-1.35]){const gt=this.x+y*xt-nt.x,dt=this.z+b*xt-nt.z,j=Math.hypot(gt,dt),ft=.95+nt.r;if(j>=ft||j<.001)continue;const Q=Math.hypot(this.vx,this.vz);if(!nt.solid&&Q>1.5){nt.hit?.(this.vx/Q,this.vz/Q,Q);const Nt=1-nt.slow;this.vx*=Nt,this.vz*=Nt,this.damage=Math.min(100,this.damage+nt.dmg*Math.min(1.5,Q/12)),this.onHit?.(Math.min(.7,.15+Q/40));break}const wt=gt/j,lt=dt/j,vt=ft-j;this.x+=wt*vt,this.z+=lt*vt;const Mt=this.vx*wt+this.vz*lt;Mt<0&&(this.vx-=Mt*wt*1.2,this.vz-=Mt*lt*1.2,k=Math.max(k,-Mt*1.25)),xt!==0&&(this.yaw-=Math.sign(xt)*(wt*vt*S+lt*vt*D)*.3)}k>2.5&&performance.now()-this.lastHit>250&&(this.lastHit=performance.now(),this.damage=Math.min(100,this.damage+k*.8),this.onHit?.(Math.min(1,k/15)));const C=this.groundY(this.x,this.z,this.y);this.vy-=9.81*t,this.y+=this.vy*t,this.y<=C?(this.airborne&&this.vy<-6&&this.onHit?.(Math.min(1,-this.vy/20)),this.y=C,this.vy=0,this.airborne=!1):this.y>C+.35&&(this.airborne=!0);const G=this.groundY(this.x+y*1.35,this.z+b*1.35,this.y),O=this.groundY(this.x-y*1.35,this.z-b*1.35,this.y),X=this.groundY(this.x+S*.85,this.z+D*.85,this.y),Y=this.groundY(this.x-S*.85,this.z-D*.85,this.y),J=Math.atan2(G-O,2.7),tt=Math.atan2(X-Y,1.7);this.airborne||(this.pitch+=(J-this.pitch)*Math.min(1,t*12),this.roll+=(tt-this.roll)*Math.min(1,t*12)),this.G.kindAt(this.x,this.z)===1&&this.y<.6?(this.inWater+=t,this.vx*=1-t*3,this.vz*=1-t*3,this.inWater>0&&this.inWater-t<=0&&this.onSplash?.(),this.inWater>1.6&&this.resetToRoad()):(this.inWater=0,this.safeT+=t,this.safeT>1&&!this.airborne&&(this.safeT=0,this.R.nearest(this.x,this.z,6,void 0,this.y)&&(this.safe={x:this.x,z:this.z,yaw:this.yaw})));const W=Math.abs(l);for(;this.gear<rr.length-1&&W>rr[this.gear]*.93;)this.gear++;for(;this.gear>1&&W<rr[this.gear-1]*.62;)this.gear--;const et=rr[this.gear-1]*.5,ot=rr[this.gear],ht=l<-.3?900+W*260:850+Math.max(0,(W-et)/(ot-et))*5200+e.throttle*(this.gear===1&&W<3?1800:300);this.rpm+=(Math.min(6800,ht)-this.rpm)*Math.min(1,t*8),this.spin+=l*t/Me.wheelR}sync(t,e,n=1/60){this.obj.position.set(this.rx,this.ry,this.rz),this.obj.rotation.set(0,0,0),this.obj.rotateY(this.ryaw),this.obj.rotateX(-this.rpitch),this.obj.rotateZ(-this.rroll);const i=an.clamp(-this.aLong*.0045,-.05,.06),r=an.clamp(-this.yawRate*this.vLong*.011,-.075,.075),o=90,a=11,c=Math.min(n,1/30);this.bodyPv+=((i-this.bodyP)*o-this.bodyPv*a)*c,this.bodyP+=this.bodyPv*c,this.bodyRv+=((r-this.bodyR)*o-this.bodyRv*a)*c,this.bodyR+=this.bodyRv*c,this.rumble+=n*(8+this.speed*2.2);const l=this.offroad*Math.min(1,this.speed/8)*(this.airborne?0:1);this.shell.rotation.set(this.bodyP+Math.sin(this.rumble*1.7)*.008*l,0,this.bodyR+Math.sin(this.rumble*2.3)*.012*l),this.shell.position.y=Math.abs(Math.sin(this.rumble))*.035*l-Math.abs(this.bodyP)*.25,this.wheels.forEach((d,u)=>{d.rotation.set(this.spin,u<2?-this.steer:0,0,"YXZ")}),this.brakeMat.color.set(t.brake>0&&this.vLong>.3?"#ff2a1a":e>.3?"#b3160f":"#7a1210"),this.headMat.color.set(e>.3?"#ffffff":"#dfe3e6"),this.headlight&&(this.headlight.intensity=e*60),this.poolMat.opacity=e*(this.headlight?.25:.55),this.pool.visible=e>.05;const[h,f]=this.rfwd;this.pool.position.set(this.rx,this.G.H(this.rx+h*12,this.rz+f*12)+.3,this.rz),this.pool.rotation.set(0,this.ryaw,0)}}const Wa=s=>s<=4||s===9,qh=13,Xh=11,qa=3,Yh=1.5;class _x{constructor(t,e,n){this.R=t,this.G=e,this.list=[],this.byNode=new Map,this.t=0,this.shown=[],this.last=new At(1e9,1e9),this.redState=new Map,this.onRedRun=null;for(const r of t.nodes){const o=r.ways.filter(u=>$u.has(t.ways[u.w].code)&&t.ways[u.w].code!==7);if(o.length<3||!o.some(u=>Wa(t.ways[u.w].code)))continue;const a=o.map(u=>{const A=t.ways[u.w],[m,p]=t.dirAt(A,u.end);return{w:u.w,end:u.end,dx:m,dz:p,hw:A.width/2,phase:0}}),c=a.reduce((u,A)=>{const m=t.ways[u.w],p=t.ways[A.w],g=m.code===9?3.5:m.code,x=p.code===9?3.5:p.code;return x<g||x===g&&p.width>m.width?A:u}),l=Math.atan2(c.dz,c.dx);let h=0;for(const u of a){let A=Math.abs(((Math.atan2(u.dz,u.dx)-l)%Math.PI+Math.PI)%Math.PI);A=Math.min(A,Math.PI-A),u.phase=A<.7?0:1,h+=u.phase}if(h===0||h===a.length||!a.some(u=>u.phase===0&&Wa(t.ways[u.w].code))||!a.some(u=>u.phase===1&&Wa(t.ways[u.w].code)))continue;const f=Math.max(...a.map(u=>u.hw))+4,d={node:r,ap:a,stop:f,off:r.id*7.31%30,cycle:qh+Xh+2*(qa+Yh)};this.list.push(d),this.byNode.set(r.id,d)}{const r=new Map,o=(c,l)=>`${Math.floor(c/40)},${Math.floor(l/40)}`;for(const c of this.list){const l=o(c.node.x,c.node.z);let h=r.get(l);h||r.set(l,h=[]),h.push(c)}const a=new Set;for(const c of this.list){if(a.has(c))continue;const l=[c],h=[c];for(a.add(c);h.length;){const m=h.pop(),p=Math.floor(m.node.x/40),g=Math.floor(m.node.z/40);for(let x=p-1;x<=p+1;x++)for(let M=g-1;M<=g+1;M++)for(const E of r.get(`${x},${M}`)||[])!a.has(E)&&Math.hypot(E.node.x-m.node.x,E.node.z-m.node.z)<32&&(a.add(E),l.push(E),h.push(E))}if(l.length<2)continue;let f=c.ap[0],d=99,u=0;for(const m of l)for(const p of m.ap){const g=t.ways[p.w],x=g.code===9?3.5:g.code;(x<d||x===d&&g.width>u)&&(d=x,u=g.width,f=p)}const A=Math.atan2(f.dz,f.dx);for(const m of l){m.off=c.off;const p=m.ap.map(g=>{let x=Math.abs(((Math.atan2(g.dz,g.dx)-A)%Math.PI+Math.PI)%Math.PI);return x=Math.min(x,Math.PI-x),x<.7?0:1});p.some(g=>g===0)&&p.some(g=>g===1)&&m.ap.forEach((g,x)=>g.phase=p[x])}}}const i=new ce({color:"#30343a"});this.poles=new fe(new Gt(.08,.1,3.4,6).translate(0,1.7,0),i,600),this.heads=new fe(new Kt(.34,1,.26).translate(0,3.6,0),i,600),this.lamps=new fe(new we(.11,8,6),new ke({color:16777215}),1800),this.stripes=new fe(new Kt(1,.03,1),new ce({color:"#ecebe4",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),4e3);for(const r of[this.poles,this.heads,this.lamps,this.stripes])r.count=0,r.frustumCulled=!1,n.add(r);this.poles.castShadow=this.heads.castShadow=!0,this.stripes.receiveShadow=!0}state(t,e){const n=this.byNode.get(t);if(!n)return"g";const i=n.ap.find(r=>r.w===e);return i?this.phaseLight(n,i.phase):"g"}stateDir(t,e,n){const i=this.byNode.get(t);if(!i)return"g";let r=i.ap[0],o=1e9;for(const a of i.ap){const c=a.dx*e+a.dz*n;c<o&&(o=c,r=a)}return this.phaseLight(i,r.phase)}stopDist(t){return this.byNode.get(t)?.stop??0}phaseLight(t,e){const n=(this.t+t.off)%t.cycle,i=qh,r=i+qa,o=r+Yh,a=o+Xh,c=a+qa;return e===0?n<i?"g":n<r?"y":"r":n>=o&&n<a?"g":n>=a&&n<c?"y":"r"}rebuild(t,e){this.shown=[];let n=0,i=0;const r=new $t,o=new $e,a=new N(1,1,1),c=new N,l=new N(0,1,0);for(const h of this.list)if(!(Math.hypot(h.node.x-t,h.node.z-e)>420))for(const f of h.ap){if(n>=600)break;const d=this.R.ways[f.w];if(d.oneway&&f.end===0)continue;const u=f.dz,A=-f.dx,m=h.node.x+f.dx*(h.stop-1)+u*(f.hw+1.1),p=h.node.z+f.dz*(h.stop-1)+A*(f.hw+1.1),g=this.G.H(m,p),x=Math.atan2(f.dx,f.dz);o.setFromAxisAngle(l,x),c.set(m,g,p),r.compose(c,o,a),this.poles.setMatrixAt(n,r),this.heads.setMatrixAt(n,r),this.shown.push({s:h,a:f,i:n}),n++;const M=h.node.x+f.dx*h.stop,E=h.node.z+f.dz*h.stop;d.oneway&&f.hw;const w=d.oneway?d.width:f.hw,v=d.oneway?0:f.hw/2,I=M+u*v,B=E+A*v;o.setFromAxisAngle(l,x),c.set(I,this.G.H(I,B)+.08,B),a.set(w-.3,1,.4),r.compose(c,o,a),i<4e3&&this.stripes.setMatrixAt(i++,r);for(let _=-f.hw+.5;_<f.hw-.3&&i<4e3;_+=1){const y=h.node.x+f.dx*(h.stop-2.2)+u*_,b=h.node.z+f.dz*(h.stop-2.2)+A*_;c.set(y,this.G.H(y,b)+.08,b),a.set(.5,1,2.6),r.compose(c,o,a),this.stripes.setMatrixAt(i++,r)}a.set(1,1,1)}this.poles.count=this.heads.count=n,this.lamps.count=n*3,this.stripes.count=i,this.poles.instanceMatrix.needsUpdate=this.heads.instanceMatrix.needsUpdate=this.stripes.instanceMatrix.needsUpdate=!0}update(t,e){this.t+=t,this.last.distanceTo(new At(e.x,e.z))>80&&(this.last.set(e.x,e.z),this.rebuild(e.x,e.z));const n=new $t,i=new $e,r=new N(1,1,1),o=new N,a=new N(0,1,0),c=new K,l=new K("#2a2a2a"),h={r:new K("#ff3020"),y:new K("#ffb000"),g:new K("#30e070")};for(const{s:d,a:u,i:A}of this.shown){const m=this.phaseLight(d,u.phase),p=u.dz,g=-u.dx,x=d.node.x+u.dx*(d.stop-1)+p*(u.hw+1.1),M=d.node.z+u.dz*(d.stop-1)+g*(u.hw+1.1),E=this.G.H(x,M);i.setFromAxisAngle(a,Math.atan2(u.dx,u.dz)),["r","y","g"].forEach((w,v)=>{o.set(x+u.dx*.14,E+3.95-v*.33,M+u.dz*.14),n.compose(o,i,r),this.lamps.setMatrixAt(A*3+v,n),this.lamps.setColorAt(A*3+v,m===w?c.copy(h[w]).multiplyScalar(2.2):l)})}this.lamps.instanceMatrix.needsUpdate=!0,this.lamps.instanceColor&&(this.lamps.instanceColor.needsUpdate=!0);const f=this.R.nearest(e.x,e.z,10,void 0,e.y);for(const d of this.list){const u=Math.hypot(d.node.x-e.x,d.node.z-e.z);if(u>40){this.redState.delete(d.node.id);continue}const A=this.redState.get(d.node.id)||{inside:!1,light:"g"},m=u<d.stop-1.5;if(!m&&f&&(f.w.a===d.node.id||f.w.b===d.node.id)&&(A.light=this.state(d.node.id,f.w.i)),m&&!A.inside&&A.light==="r"&&e.vLong>3){const p=[(d.node.x-e.x)/(u||1),(d.node.z-e.z)/(u||1)];p[0]*e.fwd[0]+p[1]*e.fwd[1]>.3&&this.onRedRun?.()}A.inside=m,this.redState.set(d.node.id,A)}}}const Mn=new K(1,1,1),Zi=new K("#0d1218"),vn=new K("#131416"),Vs=new K("#fff1c8"),Ws=new K("#c8160c"),Mf=new K("#ffa726"),Jh=new K("#dfdfda"),Ir=new K("#ebe9e2"),co=(s,t,e,n)=>Math.abs(s-n.r)<.004&&Math.abs(t-n.g)<.004&&Math.abs(e-n.b)<.004;function Qn(s){const t=Yt(s.map(r=>{const o=r.index?r.toNonIndexed():r;return o.deleteAttribute("uv"),o})),e=t.attributes.color,n=e.count,i=new Float32Array(n*2);for(let r=0;r<n;r++){const o=e.getX(r),a=e.getY(r),c=e.getZ(r);i[2*r]=co(o,a,c,Mn)?1:0,i[2*r+1]=co(o,a,c,Vs)||co(o,a,c,Ws)||co(o,a,c,Mf)?1:0}return t.setAttribute("aFx",new ie(i,2)),t}function fl(s){return s.onBeforeCompile=t=>{t.uniforms.uNight=hl,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aFx; varying float vGlow;`).replace("#include <color_vertex>",`vColor = color;
#ifdef USE_INSTANCING_COLOR
 vColor *= mix(vec3(1.0), instanceColor.xyz, aFx.x);
#endif
 vGlow = aFx.y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow; uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * (0.5 + 1.8 * uNight);`)},s}const Ef=()=>fl(new Cr({vertexColors:!0,metalness:.3,roughness:.42,envMapIntensity:.8})),Ko=(s,t,e)=>s.flatMap(n=>(t?[-t,t]:[0]).map(i=>{const r=e/Me.wheelR;return ul(0).scale(t?r:r*.6,r,r).translate(i,e,n)})),Al=(s,t,e,n,i)=>[-1,1].flatMap(r=>[Ft(.3,.13,.05,r*s,t,n,Vs),Ft(.13,.26,.05,r*(s+.08),e,i,Ws)]);function Br(s,t,e,n,i,r,o,a,c=.08,l=-s,h=s){const f=[];for(let p=0;p<i;p++){const g=l+(h-l)*p/(i-1),x=Math.abs(g-(l+h)/2)/((h-l)/2);f.push({z:g,w:t*(1-c*Qo(.86,1,x)),y0:e,y1:yo(n,g),n:r,taper:.04})}const d=(h-l)/(i-1),u=a.glassFrom??l+d,A=a.glassTo??h-d,m=a.every??3;return Nc(f,16,(p,g,x)=>x<e+.16?vn:a.roof&&x>o[1]+.3?a.roof:x>o[0]&&x<o[1]&&p>u&&p<A?Math.floor((p-l)/d+.01)%m===0?a.low??Mn:Zi:a.stripe&&x>a.stripe[0]&&x<a.stripe[1]?a.stripe[2]:a.low??Mn,!1)}function wx(){const s=[Br(2.6,.95,.36,[[-2.6,1.98],[-2.45,2.1],[1.2,2.1],[1.8,1.72],[2.25,1.14],[2.6,.98]],16,6,[1.24,1.8],{glassFrom:-2.2,glassTo:2,every:4})];return s.push(Ft(1.72,1.5,.04,0,1.25,-2.58,Mn),Ft(1.5,.5,.04,0,1.55,-2.6,Zi),Ft(1.6,.5,.04,0,.66,2.585,Mn),Ft(1.7,.16,.1,0,.44,2.6,vn),Ft(1.7,.16,.1,0,.44,-2.6,vn)),s.push(...Al(.62,.84,1,2.61,-2.61),...Ko([1.62,-1.62],.84,.36)),Qn(s)}function Cx(){const t=[Br(5.75,1.26,.42,[[-5.75,3.05],[5.75,3.05]],24,10,[1.45,2.5],{roof:Jh,every:3},.02)];for(const e of[-1,1])t.push(Ft(2.44,1.05,.05,0,.98,e*5.75,Mn),Ft(2.36,1.1,.05,0,2.05,e*(5.75+.005),Zi),Ft(2.44,.42,.05,0,2.82,e*5.75,Jh));t.push(Ft(1.5,.26,.04,0,2.8,5.75+.04,Mf),Ft(2.5,.2,.12,0,.5,5.75,vn),Ft(2.5,.2,.12,0,.5,-5.75,vn));for(const e of[3.3,-.4])t.push(Ft(.03,1.9,1.2,1.262,1.42,e,vn));return t.push(...Al(.9,.82,1.05,5.75+.04,-5.75-.04),...Ko([3.7,-3.3],1.06,.5)),Qn(t)}function Ix(){const s=new K("#4f6f86"),t=[Br(0,.95,.4,[[.75,1.98],[.9,2.08],[1.75,2.08],[2.2,1.55],[2.55,1.2],[2.75,1.02]],9,6,[1.3,1.82],{glassFrom:.9,glassTo:2.3,every:9},.06,.75,2.75)];t.push(Ft(1.78,1.5,.04,0,1.3,.76,Mn),Ft(1.6,.46,.04,0,.66,2.74,Mn),Ft(1.7,.16,.1,0,.44,2.75,vn)),t.push(Ft(1.5,.22,3.6,0,.6,-1,vn),Ft(1.92,.08,3.5,0,.78,-1,vn));for(const e of[-1,1])t.push(Ft(.06,.42,3.5,e*.95,1.03,-1,Mn));return t.push(Ft(1.92,.42,.06,0,1.03,-2.74,Mn),Ft(1.92,.6,.06,0,1.12,.72,Mn)),t.push(Ft(1.74,.62,2.9,0,1.22,-1.15,s),Ft(1.5,.2,2.7,0,1.62,-1.15,s)),t.push(...Al(.62,.84,.92,2.76,-2.78),...Ko([1.8,-1.75],.84,.38)),Qn(t)}function Sx(){const s=new K("#2d3036"),t=new K("#2b3550"),e=new K("#d8a784"),n=(r,o,a,c,l)=>pe(new we(r,8,6).translate(o,a,c),l),i=[...Ko([.62,-.62],0,.24)];i.push(Ft(.26,.2,1,0,.42,-.02,vn),Ft(.34,.5,.07,0,.66,.46,Ir),Ft(.3,.3,.6,0,.5,-.4,Ir),Ft(.3,.07,.62,0,.7,-.28,vn)),i.push(Ft(.6,.035,.035,0,1,.44,vn),Ft(.05,.36,.05,0,.84,.46,vn),Ft(.14,.1,.05,0,.9,.52,Vs),Ft(.12,.06,.04,0,.62,-.72,Ws)),i.push(Ft(.46,.42,.42,0,.98,-.66,Mn)),i.push(Ft(.34,.16,.46,0,.8,-.02,t),Ft(.12,.4,.14,-.17,.56,.16,t),Ft(.12,.4,.14,.17,.56,.16,t)),i.push(pe(new Kt(.38,.54,.22).rotateX(.22).translate(0,1.13,-.08),s));for(const r of[-1,1])i.push(pe(new Kt(.1,.1,.5).rotateX(.35).translate(r*.24,1.15,.2),s),n(.05,r*.27,1.03,.43,e));return i.push(n(.135,0,1.56,.02,Mn),Ft(.2,.07,.03,0,1.56,.14,Zi)),Qn(i)}function bx(){const t=new K("#b3221c"),e=new K("#5c1512"),n=new K("#d9d2bd"),i=[Br(3.9,1.08,.36,[[-3.9,2.75],[-3.9+.45,2.98],[3.9-.45,2.98],[3.9,2.75]],16,7,[1.5,2.35],{low:t,roof:n,stripe:[1.34,1.5,Ir],every:2},.14)];for(const r of[-1,1])i.push(Ft(1.9,.95,.06,0,.86,r*3.9,t),Ft(1.7,.9,.05,0,1.95,r*(3.9-.02),Zi),Ft(.22,.22,.06,0,.8,r*(3.9+.04),r>0?Vs:Ws),Ft(2,.1,.5,0,.36,r*(3.9+.2),e));return i.push(Ft(1.1,.22,5.6,0,3.08,0,n),Ft(1.14,.1,5.7,0,3.02,0,Zi),Ft(.05,.05,3.4,0,3.6,-.9,e),Ft(.06,.5,.06,0,3.35,.8,e)),Qn(i)}function Bx(){const t=new K("#c23a2c"),e=new K("#8f959c"),n=[Br(4.7,1.22,.32,[[-4.7,3.1],[-4.7+.5,3.3],[4.7-.5,3.3],[4.7,3.1]],20,9,[1.4,2.6],{low:Ir,roof:e,stripe:[1.02,1.4,t],every:4},.16)];for(const i of[-1,1])n.push(Ft(2,2.7,.05,0,1.7,i*(4.7-.01),Zi),Ft(2.05,.5,.06,0,.6,i*4.7,Ir),Ft(.3,.12,.05,-.7,.86,i*(4.7+.03),i>0?Vs:Ws),Ft(.3,.12,.05,.7,.86,i*(4.7+.03),i>0?Vs:Ws));return n.push(Ft(1.6,.25,2.2,0,3.4,0,e)),Qn(n)}const Vn=new K(1,1,1),$i=new K("#d6a583"),dl=new K("#1c1c1e"),gr=(s,t,e,n,i,r,o=0)=>pe(new sl(s,t,2,8).scale(e,1,n).translate(0,i,o),r),lo={hip:.86,shoulder:1.4,shoulderX:.225,hipX:.085};function Tx(s){const t=[];return s===0?t.push(gr(.15,.34,1.22,.78,1.17,Vn)):s===1?t.push(gr(.15,.44,1.12,.8,1.1,Vn)):t.push(pe(new Gt(.17,.25,1.1,10).scale(1,1,.8).translate(0,.9,0),Vn),gr(.15,.1,1.15,.8,1.38,Vn)),t.push(pe(new Gt(.05,.055,.1,6).translate(0,1.51,0),$i),pe(new we(.112,10,8).scale(.95,1.08,1).translate(0,1.64,.005),$i)),s===0?t.push(pe(new we(.12,10,6,0,Math.PI*2,0,Math.PI*.52).translate(0,1.655,-.018),new K("#2a1e16"))):s===1?t.push(pe(new we(.125,10,6,0,Math.PI*2,0,Math.PI*.55).translate(0,1.655,-.02),new K("#4a2f1c")),pe(new we(.11,8,6).scale(1,1.5,.6).translate(0,1.52,-.08),new K("#4a2f1c"))):t.push(pe(new we(.128,10,8,0,Math.PI*2,0,Math.PI*.62).translate(0,1.65,-.02),new K("#c9c2b4")),pe(new we(.12,8,6).scale(1.05,1.2,.8).translate(0,1.5,-.04),new K("#c9c2b4"))),Qn(t)}function Kh(){return Qn([gr(.048,.42,1,1,-.26,Vn),pe(new we(.05,6,5).translate(0,-.56,0),$i)])}function jh(){return Qn([gr(.07,.6,1,1,-.4,Vn),pe(new Kt(.11,.08,.25).translate(0,-.82,.045),dl)])}function pl(){const s=new K("#30343c"),t=new K("#2a1e16"),e=(i,r,o,a,c,l,h)=>pe(new Kt(i,r,o).translate(a,c,l),h),n=[e(.36,.5,.2,0,.78,-.02,Vn),pe(new we(.11,8,6).translate(0,1.17,0),$i),pe(new we(.118,8,5,0,Math.PI*2,0,Math.PI*.52).translate(0,1.185,-.015),t)];for(const i of[-1,1])n.push(e(.14,.13,.44,i*.1,.53,.2,s),e(.12,.46,.12,i*.1,.24,.4,s),e(.11,.07,.24,i*.1,.035,.45,dl),pe(new Kt(.09,.36,.1).rotateX(-.7).translate(i*.22,.78,.1),Vn),pe(new we(.045,6,5).translate(i*.2,.62,.24),$i));return Qn(n)}function Tr(s,t){const e=new K(t),n=s.attributes.color,i=s.attributes.aFx;for(let r=0;r<n.count;r++)i.getX(r)>.5&&n.setXYZ(r,e.r,e.g,e.b);return s.deleteAttribute("aFx"),s}function ml(s="#30343c"){const t=new K(s),e=new K("#2a1e16"),n=(r,o,a,c,l,h,f)=>pe(new Kt(r,o,a).translate(c,l,h),f),i=[n(.38,.56,.21,0,1.17,0,Vn),pe(new we(.11,8,6).translate(0,1.62,0),$i),pe(new we(.118,8,5,0,Math.PI*2,0,Math.PI*.52).translate(0,1.635,-.015),e)];for(const r of[-1,1])i.push(n(.15,.86,.16,r*.095,.47,0,t),n(.12,.07,.25,r*.095,.035,.05,dl),pe(new Kt(.1,.5,.11).rotateX(-.9).translate(r*.24,1.22,.2),Vn),pe(new we(.048,6,5).translate(r*.24,1.07,.4),$i));return Qn(i)}const Zh={1:16,2:13.5,3:11.5,4:10,5:10,6:8,7:5,9:9.5},_o=["#f4f4f2","#f4f4f2","#d0d2d4","#2a2c30","#1f3b70","#8a1c1c","#7d8a93","#4a5a3a","#c9b48a","#9a9ea3"],Rx=[{len:4.4,r:1.3,sf:1,colors:_o},{len:11.5,r:2.6,sf:.85,colors:["#d8322a","#2f6db3","#e2b021","#2f9e97","#7a4fa3"]},{len:4.4,r:1.3,sf:1.05,colors:["#f2c200"]},{len:5.2,r:1.5,sf:.95,colors:["#f4f4f2","#e9e4d2","#2f6db3","#f4f4f2","#9aa0a6","#e2b021"]},{len:5.6,r:1.5,sf:.9,colors:["#f4f4f2","#f4f4f2","#2f5d9a","#b3261e","#d0d2d4"]},{len:1.9,r:.6,sf:1.15,colors:["#d8322a","#f2c200","#2f9e60","#f47b20","#f4f4f2"]}],$h=["#2b3550","#30343c","#1e1e1e","#5a5146","#6b6f78","#3d4a5c","#7a6a55","#22303f"],tu=["#2d4a7a","#7a2d2d","#3d3d3d","#d9d2c3","#5b7a3a","#a86b2d","#6b4a8a","#c94f3d","#1e1e1e","#8fa8c8","#e6e1d6"],eu=new $t().makeScale(0,0,0),Dx=new K(1.6,.12,.06),Lx=new K(.5,.03,.02),Px=s=>s.code>=2&&s.code<=7&&!s.bridge&&s.len>20;class Ux{constructor(t,e,n,i,r,o,a=90){this.R=t,this.G=e,this.sig=n,this.nCar=r,this.nPed=o,this.nPark=a,this.cars=[],this.peds=[],this.kindMesh=[],this.pedBodies=[],this.pedLimbs=[],this.obstacles=[],this.hold=new Map,this.jn=new Map,this.blockers=[],this.px=0,this.pz=0,this.tmpM=new $t,this.q=new $e,this.e=new qe,this.P=new N,this.S=new N(1,1,1),this.onPedHit=null,this.crowd=null,this.pedD=new Map,this.catMesh=null,this.cats=[],this.catAt=[1e9,1e9],this.meowT=6,this.onMeow=null,this.parkMesh=null,this.parked=[],this.parkAt=[1e9,1e9],this.driveWays=t.ways.filter(u=>u.code!==8&&u.code!==7&&u.len>25),this.walkWays=t.ways.filter(u=>u.code>=2&&u.code<=7&&!u.bridge&&u.len>20),new ce({vertexColors:!0});const c=(u,A,m,p=1)=>u.flatMap(g=>[-A,A].map(x=>ul(0).scale(p,p,p).translate(x,m,g)));this.carMesh=new fe(Yt([kc("#ffffff",0),...c([Me.wheelZ,-1.36],Me.wheelX,Me.wheelR)]),xf(),r);const l=Ef(),h=u=>Math.max(3,Math.ceil(r*u)+2),f=new fe(Yt([kc("#ffffff",0),Ft(.56,.15,.22,0,1.55,-.3,new K("#fff6c8")),...c([Me.wheelZ,-1.36],Me.wheelX,Me.wheelR)]),this.carMesh.material,h(.3));this.kindMesh=[this.carMesh,new fe(Cx(),l,h(.14)),f,new fe(wx(),l,h(.22)),new fe(Ix(),l,h(.18)),new fe(Sx(),l,h(.22))],this.headMesh=new fe(No(!0),new ke({color:"#fff4d6"}),r+4),this.tailMesh=new fe(No(!1),new ke({color:"#ffffff"}),r+4),this.beamMat=new ke({map:Fo(!1),transparent:!0,opacity:0,blending:Us,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12}),this.beamMesh=new fe(new ze(5,11).rotateX(-Math.PI/2).translate(0,.14,7),this.beamMat,r+4),this.beamMesh.count=0,this.beamMesh.frustumCulled=!1,this.beamMesh.renderOrder=4,this.beamMesh.visible=!1,i.add(this.beamMesh);const d=fl(new ce({vertexColors:!0}));this.pedBodies=[0,1,2].map(u=>new fe(Tx(u),d,o)),this.pedLimbs=[Kh(),Kh(),jh(),jh()].map(u=>new fe(u,d,o));for(const u of[...this.kindMesh,this.headMesh,this.tailMesh,...this.pedBodies,...this.pedLimbs])u.count=0,u.frustumCulled=!1,u.castShadow=u!==this.headMesh&&u!==this.tailMesh,i.add(u)}rank(t){return t===9?3.5:t}junc(t){let e=this.jn.get(t);if(!e){let n=0,i=99,r=0;const o=[];for(const c of this.R.nodes[t].ways){const l=this.R.ways[c.w];if(l.code===7||l.code===8)continue;n++;const h=this.rank(l.code);h<i&&(i=h,o.length=0),h===i&&o.push(this.R.dirAt(l,c.end)),r=Math.max(r,h)}const a=o.length===1||o.length===2&&o[0][0]*o[1][0]+o[0][1]*o[1][1]<-.5;this.jn.set(t,e={n,top:i,pri:r>i&&a})}return e}rnd(t){return t[Math.floor(Math.random()*t.length)]}pose(t,e,n,i){const r=n===1?e:t.len-e,o=t.cum;let a=0,c=0,l=o.length-1;for(;c<l;){const I=c+l+1>>1;o[I]<=r?c=I:l=I-1}a=Math.min(c,o.length-2);const h=Math.max(0,Math.min(1,(r-o[a])/(o[a+1]-o[a]||1))),f=t.pts[2*a],d=t.pts[2*a+1],u=t.pts[2*a+2],A=t.pts[2*a+3];let m=(u-f)*n,p=(A-d)*n;const g=Math.hypot(m,p)||1;m/=g,p/=g;const x=-p,M=m;if(t.hw){const I=this.R.halfAt(t,a,h),B=t.width/2;i=Math.abs(i)<=B?i*(I/B):Math.sign(i)*Math.max(.3,I-.5)}const E=f+(u-f)*h+x*i,w=d+(A-d)*h+M*i,v=t.ys?this.R.yAt(t,a)*(1-h)+this.R.yAt(t,a+1)*h:this.G.H(E,w);return{x:E,y:v,z:w,dx:m,dz:p}}parkSides(t){return t.bridge||t.code<4||t.code>6||t.len<30?0:(t.oneway?t.width>=8:t.width>=10)?2:t.oneway&&t.width>=6?1:0}laneOff(t){const e=this.parkSides(t),n=t.width/2;if(e&&t.oneway)return e===2?0:-Math.max(0,Math.min(.6,n-2.4));const i=t.oneway?t.lanes>=2?(Math.random()<.5?-1:1)*t.width/4:0:Math.min(t.width/4,2.2)*(t.lanes>=4?1.4:1);return e?Math.min(i,n-3.2):i}spawnCar(t,e,n,i,r,o){for(let a=0;a<30;a++){const c=Math.random()*Math.PI*2,l=(o?30:120)+Math.pow(Math.random(),1.4)*(o?330:260),h=Math.random()<.65,f=this.R.nearest(e+Math.cos(c)*l,n+Math.sin(c)*l,70,w=>w.code!==8&&w.code!==7&&w.len>25&&(!h||w.code<=4));if(!f)continue;const d=Math.hypot(f.px-e,f.pz-n);if(d<(o?25:110)||d>420||!o&&((f.px-e)*i+(f.pz-n)*r)/d>.5&&d<250)continue;const u=f.w,A=u.oneway||Math.random()<.5?1:-1,m=u.cum[f.k]+(u.cum[f.k+1]-u.cum[f.k])*f.t,p=A===1?m:u.len-m;if(this.cars.some(w=>w.alive&&Math.abs(w.x-f.px)<11&&Math.abs(w.z-f.pz)<11&&(w.way!==u||w.dir===A)))continue;const g=Math.random();let x=g<.17?2:g<.27?3:g<.34?4:g<.45?5:g<.52?1:0;x===1&&u.code>3&&(x=0),x===4&&u.code>5&&(x=3);const M=Rx[x],E=t||{};Object.assign(E,{way:u,dir:A,s:p,v:Zh[u.code]*.7,lane:this.laneOff(u)+(x===5?.5:0),kind:x,col:new K(this.rnd(M.colors)),stun:0,honk:0,len:M.len,alive:!0,x:0,y:0,z:0,yaw:0,pitch:0,ox:0,oz:0,brk:0,pedWait:0,sf:(.85+Math.random()*.3)*M.sf,nx:null,left:!1,nd:1,yieldT:0,faceT:0,stuckT:0,roll:0,ghostT:0,atRed:!1});{const w=this.pose(u,p,A,E.lane);E.x=w.x,E.z=w.z,E.yaw=Math.atan2(w.dx,w.dz)}return E.ob={x:E.x,z:E.z,r:M.r,vx:0,vz:0,hit:()=>{E.stun=2.5,E.v=0}},E}return null}pickNext(t){const e=t.way,n=t.dir===1?e.b:e.a,r=this.R.nodes[n].ways.filter(d=>d.w!==e.i&&this.R.ways[d.w].code!==8&&this.R.ways[d.w].code!==7&&!(this.R.ways[d.w].oneway&&d.end===1));if(t.nx=null,t.left=!1,t.nd=1,!r.length)return;const[o,a]=(()=>{const d=this.pose(e,Math.max(0,e.len-3),t.dir,0);return[d.dx,d.dz]})();let c=r[0],l=-1e9,h=0,f=1;for(const d of r){const u=this.R.ways[d.w],A=d.end===0?1:-1,m=this.pose(u,Math.min(3,u.len*.5),A,0),p=m.dx*o+m.dz*a,g=p*.6+(5-Math.min(5,u.code))*.15+Math.random()*1.1;g>l&&(l=g,c=d,f=p,h=m.dx*-a+m.dz*o)}t.nx={w:c.w,end:c.end},t.left=h<-.45,t.nd=f}nextWay(t){const e=t.way;t.nx||this.pickNext(t);const n=t.nx;return t.nx=null,t.left=!1,t.nd=1,t.yieldT=0,n?(t.way=this.R.ways[n.w],t.dir=n.end===0?1:-1,t.s=0,t.lane=this.laneOff(t.way),!0):e.oneway||Math.hypot(t.x-this.px,t.z-this.pz)>70?!1:(t.dir=t.dir===1?-1:1,t.s=0,!0)}update(t,e,n){const i=e.x,r=e.z,[o,a]=e.fwd;for(this.px=i,this.pz=r;this.cars.length<this.nCar;){const A=this.spawnCar(null,i,r,o,a,!0);if(!A)break;this.cars.push(A)}for(const A of this.cars)if(!A.alive||Math.hypot(A.x-i,A.z-r)>520){const m=this.spawnCar(A,i,r,o,a,!1);A.alive=!!m}for(const[A,m]of this.hold)m.t-=t,m.age+=t,(m.t<=0||!m.a.alive)&&this.hold.delete(A);for(const A of this.cars){if(!A.alive)continue;const m=A.way;let p=(Zh[m.code]??9)*A.sf;A.stun>0&&(A.stun-=t,p=0);const g=m.len-A.s,x=A.dir===1?m.b:m.a,M=this.sig.stopDist(x);if(A.atRed=!1,M>0){const tt=this.sig.state(x,m.i),rt=g-M;if(A.atRed=tt!=="g"&&rt>-1&&rt<60,tt!=="g"&&rt>-1&&!(tt==="y"&&rt<A.v*.9))p=Math.min(p,Math.max(0,Math.sqrt(Math.max(0,2*3.5*(rt-1)))));else if(tt==="g"&&rt>-1&&rt<16&&(!A.nx&&!A.left&&this.pickNext(A),A.left&&A.yieldT<7)){const W=this.pose(m,A.s,A.dir,0);let et=!1;for(const ot of this.cars){if(ot===A||!ot.alive||ot.way===m||(ot.dir===1?ot.way.b:ot.way.a)!==x)continue;const ht=ot.way.len-ot.s;if(!(ht>M+24||ot.v<1.2&&ht>M-1)&&Math.sin(ot.yaw)*W.dx+Math.cos(ot.yaw)*W.dz<-.6){et=!0;break}}if(!et&&e.speed>3){const ot=this.R.nodes[x],ht=ot.x-i,nt=ot.z-r,xt=Math.hypot(ht,nt);xt<M+30&&xt>2&&(e.vx*ht+e.vz*nt)/(xt*e.speed)>.8&&(e.vx*W.dx+e.vz*W.dz)/e.speed<-.6&&(et=!0)}et&&(p=Math.min(p,Math.max(0,Math.sqrt(Math.max(0,2*3.5*(rt-1))))),A.v<.5&&(A.yieldT+=t))}}else if(g<30){const tt=this.junc(x);if(tt.n>=3){const rt=this.hold.get(x),W=Math.max(0,Math.sqrt(Math.max(0,2*3.5*(g-7))));if(tt.pri&&this.rank(m.code)===tt.top)A.nx||this.pickNext(A),A.nd<.75&&g<18&&(p=Math.min(p,6.5)),rt&&rt.a!==A&&rt.in&&!rt.pri?p=Math.min(p,W):(!rt||!rt.pri||rt.a===A)&&this.hold.set(x,{a:A,t:2.5,pri:!0,in:g<7,age:rt&&rt.a===A?rt.age:0});else if(g<18){p=Math.min(p,6.5);const et=A.yieldT>9,ot=!!rt&&rt.a!==A&&rt.age>6;rt&&rt.a!==A&&!ot&&!(et&&!rt.in)?(p=Math.min(p,W),A.v<.5&&(A.yieldT+=t)):g<11&&this.hold.set(x,{a:A,t:5,pri:!1,in:g<7||et||ot||!!rt&&rt.a===A&&rt.in,age:rt&&rt.a===A?rt.age:0})}}}const E=this.pose(m,A.s,A.dir,A.lane);let w=1e9,v=!1;const I=(tt,rt,W,et)=>{const ot=tt-E.x,ht=rt-E.z,nt=ot*E.dx+ht*E.dz;if(nt<=0||nt>30)return;const xt=Math.abs(-ot*E.dz+ht*E.dx);if(!(xt>2.2)){if(et!==void 0&&Math.sin(et)*E.dx+Math.cos(et)*E.dz<-.5){if(xt>1.1)return;nt<14&&(v=!0)}w=Math.min(w,nt-W/2-A.len/2)}};A.ghostT>0?A.ghostT-=t:A.stuckT>30&&!A.atRed&&(A.ghostT=5,A.stuckT=0);const B=A.ghostT>0;if(!B)for(const tt of this.cars)tt!==A&&tt.alive&&Math.abs(tt.x-E.x)<32&&Math.abs(tt.z-E.z)<32&&I(tt.x,tt.z,tt.len,tt.yaw);if(v&&A.v<.4?(A.faceT+=t,A.faceT>2.5&&(A.ghostT=4,A.faceT=0)):A.faceT=0,I(i,r,4.4),!B){for(let tt=0;tt<this.blockers.length;tt+=4)if(Math.abs(this.blockers[tt]-E.x)<34&&Math.abs(this.blockers[tt+1]-E.z)<34){if(this.blockers[tt+2]*E.dx+this.blockers[tt+3]*E.dz<-.3)continue;I(this.blockers[tt],this.blockers[tt+1],9.6)}}if(A.pedWait<6){let tt=!1;for(const rt of this.peds){if(!rt.alive||Math.abs(rt.x-E.x)>16||Math.abs(rt.z-E.z)>16)continue;const W=rt.x-E.x,et=rt.z-E.z,ot=W*E.dx+et*E.dz;ot<=A.len/2||ot>14+A.len/2||Math.abs(-W*E.dz+et*E.dx)>1.35||(w=Math.min(w,ot-A.len/2-.4),tt=!0)}tt&&A.v<.5?A.pedWait+=t:tt||(A.pedWait=0)}else A.pedWait+=t,A.pedWait>9&&(A.pedWait=0);w<1e8&&(p=Math.min(p,Math.max(0,(w-3)*.9)),w<6&&Math.hypot(i-E.x,r-E.z)<9&&e.speed<1&&(A.honk+=t)),A.brk=p<A.v-.3||A.v<.3&&p<.3?1:Math.max(0,A.brk-t*4);const _=p>A.v?2.6:6;if(A.v+=Math.sign(p-A.v)*Math.min(Math.abs(p-A.v),_*t),A.s+=A.v*t,A.stuckT=A.v<.3&&!A.atRed?A.stuckT+t:A.v<.3?A.stuckT:0,A.stuckT>45&&Math.hypot(A.x-i,A.z-r)>90){A.alive=!1;continue}let y=!1;if(A.s>=m.len){const tt=this.hold.get(x);tt&&tt.a===A&&(tt.t=Math.min(tt.t,tt.pri?.7:1.6));const rt=A.s-m.len;if(!this.nextWay(A)){A.alive=!1;continue}A.s=rt,y=!0}const b=this.pose(A.way,A.s,A.dir,A.lane);y&&A.x!==0&&(A.ox=A.x+Math.sin(A.yaw)*A.v*t-b.x,A.oz=A.z+Math.cos(A.yaw)*A.v*t-b.z,Math.hypot(A.ox,A.oz)>9&&(A.ox=A.oz=0));const S=Math.exp(-t*Math.max(.8,A.v*.28));A.ox*=S,A.oz*=S;const D=b.x+A.ox,k=b.z+A.oz,F=D-A.x,C=k-A.z,G=Math.hypot(F,C);let X=(G>.02&&A.x!==0&&G<3?Math.atan2(F,C):Math.atan2(b.dx,b.dz))-A.yaw;X=Math.atan2(Math.sin(X),Math.cos(X)),A.yaw+=X*Math.min(1,t*7),A.ob.vx=F/Math.max(t,.001),A.ob.vz=C/Math.max(t,.001),A.x=D,A.z=k;const Y=A.way.ys?b.y:this.G.H(b.x+b.dx*1.5,b.z+b.dz*1.5),J=A.way.ys?b.y:this.G.H(b.x-b.dx*1.5,b.z-b.dz*1.5);if(A.y=A.way.ys?b.y+.05:(Y+J)/2,A.pitch=Math.atan2(Y-J,3),A.way.ys)A.roll=0;else{const tt=this.G.H(b.x-b.dz*.8,b.z+b.dx*.8),rt=this.G.H(b.x+b.dz*.8,b.z-b.dx*.8);A.roll+=(Math.atan2(tt-rt,1.6)-A.roll)*Math.min(1,t*8),A.y=Math.max(A.y,(tt+rt)/2-.05)}A.ob.x=A.x,A.ob.z=A.z}this.obstacles=this.cars.filter(A=>A.alive&&Math.hypot(A.x-i,A.z-r)<30).map(A=>A.ob),this.updateParked(i,r);let c=0;const l=[0,0,0,0,0,0],h=this.tmpM,f=this.q,d=this.P,u=this.S;for(const A of this.cars){if(!A.alive)continue;this.e.set(-A.pitch,A.yaw,-A.roll,"YXZ"),f.setFromEuler(this.e),d.set(A.x,A.y,A.z),h.compose(d,f,u);const m=this.kindMesh[A.kind];l[A.kind]>=m.instanceMatrix.count||(m.setMatrixAt(l[A.kind],h),m.setColorAt(l[A.kind]++,A.col),c<this.beamMesh.instanceMatrix.count&&(this.beamMesh.setMatrixAt(c,h),A.kind===0||A.kind===2?(this.headMesh.setMatrixAt(c,h),this.tailMesh.setMatrixAt(c,h),this.tailMesh.setColorAt(c,A.brk>.3?Dx:Lx)):(this.headMesh.setMatrixAt(c,eu),this.tailMesh.setMatrixAt(c,eu)),c++))}this.kindMesh.forEach((A,m)=>{A.count=l[m],A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0)}),this.headMesh.count=this.tailMesh.count=this.beamMesh.count=c,this.beamMat.opacity=n*.3,this.beamMesh.visible=n>.05;for(const A of[this.headMesh,this.tailMesh,this.beamMesh])A.instanceMatrix.needsUpdate=!0;this.tailMesh.instanceColor&&(this.tailMesh.instanceColor.needsUpdate=!0),this.updatePeds(t,e)}near(t,e,n){for(const i of this.cars)if(i.alive&&Math.abs(i.x-t)<n&&Math.abs(i.z-e)<n)return!0;return!1}pedSide(t,e=1){if(t.code===7)return(Math.random()-.5)*t.width*.8;const n=t.width/2+.7+Math.random()*1.3;return t.oneway&&t.code<=5?n*e:n*(Math.random()<.5?-1:1)}spawnPed(t,e,n,i){const r=!!this.crowd&&this.crowd.near(e,n)&&Math.random()<.7;for(let o=0;o<20;o++){const a=this.R.nearest(e+(Math.random()-.5)*360,n+(Math.random()-.5)*360,50,Px);if(!a||r&&o<13&&!this.crowd.in(a.px,a.pz))continue;const c=Math.hypot(a.px-e,a.pz-n);if(c<(i?12:80)||c>180)continue;const l=a.w,h=Math.random()<.5?1:-1,f=l.cum[a.k]+(l.cum[a.k+1]-l.cum[a.k])*a.t,d=t||{},u=Math.random()<.07;Object.assign(d,{way:l,dir:h,s:h===1?f:l.len-f,side:this.pedSide(l,h),v:1.05+Math.random()*.6,ex:0,ez:0,tx:0,tz:0,hold:0,ox:0,oz:0,nw:-1,ne:0,ns:0,cu:1,cx0:0,cz0:0,cd:1,chk:Math.random(),x:0,y:0,z:0,yaw:0,ph:Math.random()*6,col:new K(this.rnd(tu)),col2:new K(this.rnd($h)),variant:Math.random()<.45?0:Math.random()<.7?1:2,alive:!0,wait:0,sc:u?.6+Math.random()*.12:.9+Math.random()*.18,run:0});{const A=this.pose(d.way,d.s,d.dir,d.side);d.x=A.x,d.z=A.z,d.yaw=Math.atan2(A.dx,A.dz)}return d}return null}pedDist(t){const e=this.sig.stopDist(t);if(e>0)return e-2.2;let n=this.pedD.get(t);if(n===void 0){n=0;for(const i of this.R.nodes[t].ways){const r=this.R.ways[i.w];r.code!==7&&r.code!==8&&(n=Math.max(n,r.width/2))}n=Math.max(2,n+1.2),this.pedD.set(t,n)}return n}pedTurn(t){const e=t.way,n=t.dir===1?e.b:e.a,i=this.R.nodes[n],r=this.sig.stopDist(n),o=this.pedDist(n),a=t.x-t.ex,c=t.z-t.ez;if(t.nw<0){const A=i.ways.filter(E=>{const w=this.R.ways[E.w];return E.w!==e.i&&w.code>=2&&w.code<=7&&!w.bridge&&w.len>7});if(!A.length||Math.random()<.15){t.dir=t.dir===1?-1:1,t.s=Math.min(Math.max(.5,e.len-3),o),t.side=-t.side;return}const m=this.rnd(A),p=this.R.ways[m.w],g=m.end===0?1:-1,x=Math.max(.5,Math.min(p.len-3,o));let M=this.pedSide(p,g);if(p.code!==7&&!(p.oneway&&p.code<=5)){const E=this.pose(p,x,g,M),w=this.pose(p,x,g,-M);Math.hypot(w.x-a,w.z-c)<Math.hypot(E.x-a,E.z-c)&&(M=-M)}t.nw=m.w,t.ne=m.end,t.ns=M}const l=this.R.ways[t.nw],h=t.ne===0?1:-1,f=Math.max(.5,Math.min(l.len-3,o)),d=this.pose(l,f,h,t.ns),u=Math.hypot(d.x-a,d.z-c);if(r>0&&u>5){const A=this.pose(e,t.s,t.dir,0),m=(d.x-A.x)*-A.dz+(d.z-A.z)*A.dx,p=e.code!==7&&Math.abs(m)>1.5&&m*t.side<0,g=this.sig.state(n,e.i);if(p?g!=="r":g!=="g"){t.wait=.4;return}}t.way=l,t.dir=h,t.s=f,t.side=t.ns,t.nw=-1,t.ox=t.oz=0,u>.3&&u<45&&(t.cx0=a,t.cz0=c,t.cd=u,t.cu=0)}updatePeds(t,e){const n=e.x,i=e.z,r=e.speed;for(;this.peds.length<this.nPed;){const u=this.spawnPed(null,n,i,!0);if(!u)break;this.peds.push(u),Math.random()<.3&&this.peds.length<this.nPed&&this.peds.push({...u,side:u.side+(u.side<0?-.62:.62),ph:u.ph+1.7,col:new K(this.rnd(tu)),col2:new K(this.rnd($h)),variant:Math.floor(Math.random()*3),sc:.9+Math.random()*.18})}for(const u of this.peds)if(!u.alive||Math.hypot(u.x-n,u.z-i)>215){const A=this.spawnPed(u,n,i,!1);u.alive=!!A}let o=0;const a=[0,0,0],c=this.tmpM,l=this.q,h=this.P,f=new N,d=this.e;for(const u of this.peds){if(!u.alive)continue;f.setScalar(u.sc);const A=u.x-n,m=u.z-i,p=Math.hypot(A,m);if(u.run=Math.max(0,u.run-t*1.5),p<16&&r>1.5){const X=e.vx/r,Y=e.vz/r,J=A*X+m*Y,tt=-A*Y+m*X;if(J>-1.5&&J<3+r*1.25&&Math.abs(tt)<2.4){const rt=tt>=0?1:-1,W=3.1-Math.abs(tt);u.tx=u.ex-Y*rt*W,u.tz=u.ez+X*rt*W;const et=Math.hypot(u.tx,u.tz);et>5&&(u.tx*=5/et,u.tz*=5/et),u.hold=1.6,u.run=1}}if(u.hold>0)u.hold-=t;else{const X=Math.exp(-t*.9);u.tx*=X,u.tz*=X}const g=Math.min(1,t*6);u.ex+=(u.tx-u.ex)*g,u.ez+=(u.tz-u.ez)*g;const x=u.wait<=0;if(x?u.cu<1?u.cu=Math.min(1,u.cu+u.v*t/u.cd):u.s+=u.v*t:u.wait-=t,u.cu>=1&&x){const X=this.pedDist(u.dir===1?u.way.b:u.way.a);u.s>u.way.len-X&&(u.s=Math.max(0,u.way.len-X),this.pedTurn(u))}if(u.chk-=t,u.chk<=0&&u.cu>=1&&u.way.code!==7){u.chk=.8+Math.random()*.4;const X=this.pose(u.way,u.s,u.dir,u.side),Y=this.R.nearest(X.x,X.z,12,J=>J!==u.way&&J.code!==7&&J.code!==8&&!J.bridge);Y&&Y.d<this.R.halfAt(Y.w,Y.k,Y.t)+.4&&Math.abs(u.side)<u.way.width/2+9&&(u.side+=Math.sign(u.side||1)*1.2)}const M=this.pose(u.way,u.s,u.dir,u.side);let E=M.x+u.ex,w=M.z+u.ez;u.cu<1&&(E=u.cx0+(M.x-u.cx0)*u.cu+u.ex,w=u.cz0+(M.z-u.cz0)*u.cu+u.ez);{const X=E-n,Y=w-i,J=Math.hypot(X,Y);if(J<1.5&&J>.01){const tt=(1.5-J)/J;u.ex+=X*tt,u.ez+=Y*tt,u.tx=u.ex,u.tz=u.ez,u.hold=1,E+=X*tt,w+=Y*tt}}const v=E-u.x,I=w-u.z,B=Math.hypot(v,I),_=B/Math.max(t,.001);let b=(B>.004&&B<2?Math.atan2(v,I):Math.atan2(M.dx,M.dz))-u.yaw;b=Math.atan2(Math.sin(b),Math.cos(b)),u.yaw+=b*Math.min(1,t*9);const S=_>.25&&B<2;if(S&&(u.ph+=Math.min(_,5)*t*3.6),u.x=E,u.z=w,u.y=this.G.H(E,w)+(u.way.code!==7&&u.cu>=1?.12:.03),o>=this.nPed)continue;const D=S?Math.sin(u.ph)*(.5+.35*u.run):0,k=S?Math.abs(Math.cos(u.ph))*.035*u.sc:0,F=Math.sin(u.yaw),C=Math.cos(u.yaw),G=u.y+k;d.set(S?.05+.12*u.run:0,u.yaw,0,"YXZ"),l.setFromEuler(d),h.set(u.x,G,u.z),c.compose(h,l,f);const O=this.pedBodies[u.variant];O.setMatrixAt(a[u.variant],c),O.setColorAt(a[u.variant]++,u.col);for(let X=0;X<4;X++){const Y=X<2,J=(X%2?1:-1)*(Y?lo.shoulderX:lo.hipX)*u.sc,tt=(Y?lo.shoulder:lo.hip)*u.sc,rt=(X%2?1:-1)*(Y?-D*.8:D);!Y&&u.variant===2?d.set(rt*.35,u.yaw,0,"YXZ"):d.set(rt,u.yaw,0,"YXZ"),l.setFromEuler(d),h.set(u.x+C*J,G+tt,u.z-F*J),c.compose(h,l,f);const W=this.pedLimbs[X];W.setMatrixAt(o,c),W.setColorAt(o,Y?u.col:u.col2)}o++}this.pedBodies.forEach((u,A)=>{u.count=a[A],u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)});for(const u of this.pedLimbs)u.count=o,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0);this.updateCats(n,i,r)}updateCats(t,e,n){if(!this.catMesh){const i=o=>(o=o.index?o.toNonIndexed():o,o.deleteAttribute("uv"),o),r=Yt([i(new we(1,8,6).scale(.1,.15,.13).translate(0,.15,0)),i(new we(1,8,6).scale(.085,.1,.09).translate(0,.2,.05)),i(new we(.075,8,6).translate(0,.35,.07)),i(new Ji(.03,.06,4).translate(-.045,.43,.06)),i(new Ji(.03,.06,4).translate(.045,.43,.06)),i(new Gt(.018,.022,.3,5).rotateZ(Math.PI/2).rotateY(.5).translate(.1,.03,-.12))]);this.catMesh=new fe(r,new ce,14),this.catMesh.count=0,this.catMesh.frustumCulled=!1,this.catMesh.castShadow=!0,this.carMesh.parent.add(this.catMesh)}if(Math.hypot(t-this.catAt[0],e-this.catAt[1])>40){this.catAt=[t,e];const i=150,r=[],o=["#d98a3d","#2a2a2a","#f1ede4","#8a8a86","#c9a26b","#5b4a3a","#e6c9a0"],a=(l,h,f)=>{const d=Math.sin(l*12.9898+h*78.233+f*37.719)*43758.5453;return d-Math.floor(d)};for(const l of this.R.ways)if(!(l.code<4||l.code>7||l.bridge||l.len<24||Math.hypot(l.pts[0]-t,l.pts[1]-e)>i+l.len))for(let h=0,f=Math.max(1,Math.round(l.len/35));h<f;h++){if(a(l.i,h,3)>.16*Math.min(1,l.len/35))continue;const d=a(l.i,h,5)<.5?-1:1,u=this.pose(l,Math.min(l.len-6,12+h*35),1,d*(l.width/2+2.1)),A=Math.hypot(u.x-t,u.z-e);A<i&&r.push([u.x,u.z,Math.atan2(u.dx,u.dz)-d*(1.2+a(l.i,h,9)),Math.floor(a(l.i,h,11)*o.length),A])}r.sort((l,h)=>l[4]-h[4]),this.cats=r.slice(0,14);const c=new K;this.cats.forEach(([l,h,f,d],u)=>{this.q.setFromAxisAngle(new N(0,1,0),f),this.P.set(l,this.G.H(l,h)+.1,h),this.tmpM.compose(this.P,this.q,this.S),this.catMesh.setMatrixAt(u,this.tmpM),this.catMesh.setColorAt(u,c.set(o[d]))}),this.catMesh.count=this.cats.length,this.catMesh.instanceMatrix.needsUpdate=!0,this.catMesh.instanceColor&&(this.catMesh.instanceColor.needsUpdate=!0)}this.meowT-=1/60,this.meowT<0&&n<4&&this.cats.some(i=>Math.hypot(i[0]-t,i[1]-e)<9)&&(this.meowT=7+Math.random()*8,this.onMeow?.())}updateParked(t,e){if(this.parkMesh||(this.parkMesh=new fe(this.carMesh.geometry,this.carMesh.material,this.nPark),this.parkMesh.castShadow=!0,this.parkMesh.frustumCulled=!1,this.parkMesh.count=0,this.carMesh.parent.add(this.parkMesh)),Math.hypot(t-this.parkAt[0],e-this.parkAt[1])>50){this.parkAt=[t,e];const n=230,i=[],r=(d,u,A)=>{const m=Math.sin(d*12.9898+u*78.233+A*37.719)*43758.5453;return m-Math.floor(m)};for(const d of this.R.ways){const u=this.parkSides(d);if(!u)continue;const A=u===2;if(Math.hypot(d.pts[0]-t,d.pts[1]-e)>n+d.len)continue;const m=6.4,p=Math.floor((d.len-22)/m);for(let g=0;g<p;g++)for(const x of A?[-1,1]:[1]){if(r(d.i,g,x)>.42)continue;const M=11+(g+.5)*m,E=d.width/2,w=this.pose(d,M,1,x*(E-1.08));if(d.hw&&this.R.halfAt(d,Math.min(d.hw.length-2,Math.floor(M/5)))<E-.2)continue;const v=Math.hypot(w.x-t,w.z-e);v>n||i.push([w.x,w.z,Math.atan2(w.dx,w.dz)+(x<0&&!d.oneway?Math.PI:0),Math.floor(r(d.i,g,7)*_o.length),v])}}i.sort((d,u)=>d[4]-u[4]);const o=this.tmpM,a=this.q,c=this.P,l=this.S,h=new K;let f=0;this.parked=[];for(const[d,u,A,m]of i.slice(0,this.nPark)){const p=this.G.H(d+Math.sin(A)*1.4,u+Math.cos(A)*1.4),g=this.G.H(d-Math.sin(A)*1.4,u-Math.cos(A)*1.4);this.e.set(-Math.atan2(p-g,2.8),A,0,"YXZ"),a.setFromEuler(this.e),c.set(d,(p+g)/2,u),o.compose(c,a,l),this.parkMesh.setMatrixAt(f,o),this.parkMesh.setColorAt(f++,h.set(_o[m]==="#f2c200"?"#8a8f96":_o[m]));for(const x of[-1.1,1.1])this.parked.push({x:d+Math.sin(A)*x,z:u+Math.cos(A)*x,r:-.25,vx:0,vz:0})}this.parkMesh.count=f,this.parkMesh.instanceMatrix.needsUpdate=!0,this.parkMesh.instanceColor&&(this.parkMesh.instanceColor.needsUpdate=!0)}for(const n of this.parked)Math.abs(n.x-t)<12&&Math.abs(n.z-e)<12&&this.obstacles.push(n)}dots(){return this.cars.filter(t=>t.alive).map(t=>[t.x,t.z])}}const In=4;class Fx{constructor(t,e,n){this.cv=t;const[i,r,o,a]=n.bounds;this.x0=i,this.z0=r;const c=Math.ceil((o-i)/In),l=Math.ceil((a-r)/In);this.bg=document.createElement("canvas"),this.bg.width=c,this.bg.height=l;const h=this.bg.getContext("2d"),f=h.createImageData(c,l);for(let d=0;d<l;d++)for(let u=0;u<c;u++){const A=n.kindAt(i+u*In,r+d*In),m=(d*c+u)*4,p=A===1?[38,70,92]:A===2?[70,92,58]:[58,60,64];f.data[m]=p[0],f.data[m+1]=p[1],f.data[m+2]=p[2],f.data[m+3]=255}h.putImageData(f,0,0),h.lineCap=h.lineJoin="round";for(const d of[0,1])for(const u of e.ways){if(u.code===8)continue;const A=u.code<=3;if(d===0&&!A)h.strokeStyle="#8b8d92",h.lineWidth=Math.max(1.2,u.width/In);else if(d===1&&A)h.strokeStyle="#d9d2bd",h.lineWidth=Math.max(2,u.width/In);else continue;h.beginPath();for(let m=0;m<u.pts.length;m+=2){const p=(u.pts[m]-i)/In,g=(u.pts[m+1]-r)/In;m?h.lineTo(p,g):h.moveTo(p,g)}h.stroke()}this.ctx=t.getContext("2d")}draw(t,e,n,i,r=[],o=[]){const a=this.cv,c=this.ctx,l=a.classList.contains("big"),h=l?600:300;a.width!==h&&(a.width=a.height=h);const f=l?.5:1.15;c.save(),c.fillStyle="#26292e",c.fillRect(0,0,h,h),c.translate(h/2,h/2),l||c.rotate(Math.PI+t.yaw),c.scale(f,f);const d=(t.x-this.x0)/In,u=(t.z-this.z0)/In;c.drawImage(this.bg,-d,-u);const A=(m,p)=>[(m-this.x0)/In-d,(p-this.z0)/In-u];if(n.length>=4){c.strokeStyle="#ffd84a",c.lineWidth=3.2/f*1.6,c.lineJoin=c.lineCap="round",c.beginPath();for(let m=0;m<n.length;m+=2){const[p,g]=A(n[m],n[m+1]);m?c.lineTo(p,g):c.moveTo(p,g)}c.stroke()}c.fillStyle="#e8e8e8";for(const[m,p]of i.dots()){const[g,x]=A(m,p);c.fillRect(g-1.2,x-1.2,2.4,2.4)}c.textAlign="center",c.textBaseline="middle";for(const m of r){const[p,g]=A(m.x,m.z);c.save(),c.translate(p,g),l||c.rotate(-(Math.PI+t.yaw)),c.scale(1/f,1/f),c.font=`bold ${l?20:15}px system-ui, sans-serif`,c.lineWidth=3,c.strokeStyle="#1b1e24",c.fillStyle=m.found?"#ffd84a":"#ffffff";const x=m.found?"★":"?";c.strokeText(x,0,0),c.fillText(x,0,0),l&&m.found&&(c.font="12px system-ui, sans-serif",c.strokeText(m.name,0,16),c.fillStyle="#fff",c.fillText(m.name,0,16)),c.restore()}for(const m of o){const[p,g]=A(m.x,m.z);c.save(),c.translate(p,g),l||c.rotate(-(Math.PI+t.yaw)),c.scale(1/f,1/f),c.fillStyle="#14324f",c.strokeStyle="#ffffff",c.lineWidth=2,c.beginPath(),c.arc(0,0,l?12:10,0,Math.PI*2),c.fill(),c.stroke(),c.font=`${l?15:13}px system-ui, sans-serif`,c.fillStyle="#fff",c.fillText(m.icon,0,1),l&&(c.font="12px system-ui, sans-serif",c.lineWidth=3,c.strokeStyle="#1b1e24",c.strokeText(m.name,0,22),c.fillText(m.name,0,22)),c.restore()}if(e){const[m,p]=A(e.x,e.z);c.fillStyle="#ffd84a",c.strokeStyle="#1b1e24",c.lineWidth=2/f,c.beginPath(),c.arc(m,p,7/f,0,Math.PI*2),c.fill(),c.stroke()}c.restore(),c.save(),c.translate(h/2,h/2),l&&c.rotate(-t.yaw+Math.PI),c.fillStyle="#f2c200",c.strokeStyle="#1b1e24",c.lineWidth=2,c.beginPath(),c.moveTo(0,-12),c.lineTo(8,9),c.lineTo(0,4),c.lineTo(-8,9),c.closePath(),c.fill(),c.stroke(),c.restore()}}const nu=700;class Qx{constructor(){this.group=new ve,this.pos=new Float32Array(nu*18),this.head=0,this.last=[null,null],this.NS=90,this.sp=new Float32Array(270),this.sc=new Float32Array(360),this.age=new Float32Array(90).fill(9),this.sh=0,this.emit=0,this.shade=new Float32Array(90).fill(.82);const t=new re;t.setAttribute("position",new ie(this.pos,3)),this.mesh=new Qt(t,new ke({color:789517,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-10})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.group.add(this.mesh);const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(.5,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,64,64);const r=new re;r.setAttribute("position",new ie(this.sp,3)),r.setAttribute("color",new ie(this.sc,4)),this.smoke=new el(r,new qo({map:new _n(e),size:2.4,sizeAttenuation:!0,transparent:!0,vertexColors:!0,depthWrite:!1})),this.smoke.frustumCulled=!1,this.smoke.renderOrder=6,this.group.add(this.smoke);for(let o=0;o<this.NS;o++)this.sp[o*3+1]=-999}puff(t,e,n,i=.82){const r=this.sh;this.sh=(this.sh+1)%this.NS,this.sp[r*3]=t,this.sp[r*3+1]=e,this.sp[r*3+2]=n,this.age[r]=0,this.shade[r]=i}update(t,e,n,i,r){if(e>.12){for(let o=0;o<2;o++){const a=n[o],c=this.last[o];if(c&&Math.hypot(a[0]-c[0],a[2]-c[2])<3&&Math.hypot(a[0]-c[0],a[2]-c[2])>.12){const l=this.head*18,h=.11,f=this.pos;this.head=(this.head+1)%nu;const d=[c[0]-i*h,c[1]+.03,c[2]-r*h],u=[c[0]+i*h,c[1]+.03,c[2]+r*h],A=[a[0]-i*h,a[1]+.03,a[2]-r*h],m=[a[0]+i*h,a[1]+.03,a[2]+r*h];f.set([...d,...A,...u,...u,...A,...m],l),this.last[o]=a}else(!c||Math.hypot(a[0]-c[0],a[2]-c[2])>=3)&&(this.last[o]=a)}for(this.mesh.geometry.attributes.position.needsUpdate=!0,this.emit+=t*30*e;this.emit>1;){this.emit-=1;const o=n[Math.random()*2|0],a=this.sh;this.sh=(this.sh+1)%this.NS,this.sp[a*3]=o[0]+(Math.random()-.5)*.4,this.sp[a*3+1]=o[1]+.25,this.sp[a*3+2]=o[2]+(Math.random()-.5)*.4,this.age[a]=0,this.shade[a]=.82}}else this.last[0]=this.last[1]=null;for(let o=0;o<this.NS;o++){const a=this.age[o]+=t;if(a>1.6){this.sc[o*4+3]=0;continue}this.sp[o*3+1]+=t*.9;const c=1-a/1.6;this.sc[o*4]=this.sc[o*4+1]=this.sc[o*4+2]=this.shade[o],this.sc[o*4+3]=(this.shade[o]<.5?.5:.3)*c}this.smoke.geometry.attributes.position.needsUpdate=!0,this.smoke.geometry.attributes.color.needsUpdate=!0}}const Nx={ayasofya:"537’de İmparator I. Justinianus döneminde tamamlandı.",sultanahmet:"1609–1617 arasında yapıldı; altı minarelidir. Mimarı Sedefkâr Mehmed Ağa.",yenicami:"Yapımına 1597’de başlandı, 1665’te tamamlandı.",galata:"1348’de Cenevizliler tarafından yapıldı.",rustempasa:"Mimar Sinan’ın eseri (1560’lar); İznik çinileriyle ünlüdür.",nusretiye:"II. Mahmud yaptırdı, 1826’da tamamlandı. Mimarı Krikor Balyan.",ayatriada:"Taksim’deki Rum Ortodoks kilisesi; 1880’de ibadete açıldı.",stantoine:"İstiklal Caddesi’ndeki Katolik kilisesi; 1912’de tamamlandı. Mimarı Giulio Mongeri.",topkapi:"Fatih Sultan Mehmed 1460’larda yaptırdı; yaklaşık 400 yıl Osmanlı sarayı oldu.",dikilitas:"MÖ 15. yüzyılda Mısır’da III. Thutmose için yapıldı; 390’da I. Theodosius buraya diktirdi.",ormedikilitas:"Yapım tarihi kesin bilinmiyor; 10. yüzyılda VII. Konstantinos onarttı.",yilanlisutun:"MÖ 479’daki Plataia zaferi anısına Delfi’de dikildi; 4. yüzyılda buraya getirildi.",almancesmesi:"Alman İmparatoru II. Wilhelm’in hediyesi; 1901’de açıldı."},kx={topkapi:170,ayasofya:110,sultanahmet:110,yenicami:90,stantoine:70};class zx{constructor(t,e,n){this.R=t,this.lms=e,this.ui=n,this.found=new Set,this.ways=new Set,this.km=0,this.total=0,this.done=0,this.saveT=0,this.cardT=0,this.lastX=NaN,this.lastZ=NaN,this.chipT=0;for(const i of t.ways)i.code!==8&&(this.total+=i.len);try{const i=JSON.parse(localStorage.getItem("drv2_explore")||"null");if(i){for(const o of i.lm||[])e.some(a=>a.id===o)&&this.found.add(o);let r=i.ways||[];if(i.v!==2&&t.parts){const o=[];let a=0;for(const l of t.parts)o.push(a),a+=l;const c=r;r=[];for(const l of c)for(let h=0;h<(t.parts[l]??0);h++)r.push(o[l]+h)}for(const o of r)t.ways[o]&&!this.ways.has(o)&&(this.ways.add(o),t.ways[o].code!==8&&(this.done+=t.ways[o].len));this.km=i.km||0}}catch{}this.chip()}get markers(){return this.lms.map(t=>({x:t.x,z:t.z,found:this.found.has(t.id),name:t.name}))}get percent(){return this.total?this.done/this.total*100:0}chip(){this.ui.chip.textContent=`🧭 ${this.found.size}/${this.lms.length} · %${this.percent.toFixed(1).replace(".",",")} sokak · ${this.km.toFixed(1).replace(".",",")} km`}save(){try{localStorage.setItem("drv2_explore",JSON.stringify({v:2,lm:[...this.found],ways:[...this.ways],km:Math.round(this.km*100)/100}))}catch{}}reset(){this.found.clear(),this.ways.clear(),this.km=0,this.done=0,this.save(),this.chip()}update(t,e){if(!Number.isNaN(this.lastX)){const i=Math.hypot(e.x-this.lastX,e.z-this.lastZ);i<20&&(this.km+=i/1e3)}this.lastX=e.x,this.lastZ=e.z;const n=this.R.nearest(e.x,e.z,7,i=>i.code!==8,e.y);n&&!this.ways.has(n.w.i)&&(this.ways.add(n.w.i),this.done+=n.w.len);for(const i of this.lms)this.found.has(i.id)||Math.hypot(i.x-e.x,i.z-e.z)<(kx[i.id]??i.r??55)&&(this.found.add(i.id),this.save(),this.chip(),this.ui.cardTitle.textContent=`Keşfedildi: ${i.name}  (${this.found.size}/${this.lms.length})`,this.ui.cardText.textContent=i.fact||Nx[i.id]||"",this.ui.card.classList.add("on"),this.cardT=9,this.ui.chime());this.cardT>0&&(this.cardT-=t,this.cardT<=0&&this.ui.card.classList.remove("on")),this.chipT+=t,this.chipT>1&&(this.chipT=0,this.chip()),this.saveT+=t,this.saveT>15&&(this.saveT=0,this.save())}}function gl(s){s.index&&(s=s.toNonIndexed());const t=Object.keys(s.attributes);for(const e of t){const n=s.attributes[e],i=n.itemSize,r=n.array;for(let o=0;o<n.count;o+=3)for(let a=0;a<i;a++){const c=r[(o+1)*i+a];r[(o+1)*i+a]=r[(o+2)*i+a],r[(o+2)*i+a]=c}}return s.computeVertexNormals(),s}function He(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new K(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new ie(i,3)),s.clearGroups(),s}function Ox(){const s=(n,i,r,o,a)=>{const c=new ss;return c.moveTo(-n,-i*.42),c.lineTo(-n,i*.2),c.quadraticCurveTo(-n,i*.42,0,i*.5),c.quadraticCurveTo(n,i*.42,n,i*.2),c.lineTo(n,-i*.42),c.quadraticCurveTo(n*.9,-i*.5,0,-i*.5),c.quadraticCurveTo(-n*.9,-i*.5,-n,-i*.42),He(gl(new Ys(c,{depth:o,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,r,0)),a)},t=(n,i,r,o,a,c)=>He(new Kt(n,i,r).translate(0,o,a),c),e=[s(4.2,36,-.6,1,"#23262b"),s(4.3,36.4,.4,1.6,"#f3f1ea"),t(7.4,2.3,24,3.15,-1,"#f3f1ea"),t(7.5,.8,22,3.3,-1,"#1e2a36"),t(6.4,2.1,15,5.3,-2,"#f3f1ea"),t(6.5,.7,13.5,5.5,-2,"#1e2a36"),t(7.8,.14,25,4.34,-1,"#d9d5c8"),t(6.8,.14,16,6.4,-2,"#d9d5c8"),t(3.6,1.7,3.6,7.3,2.5,"#f3f1ea"),He(new Gt(.9,1.1,3.2,10).translate(0,8,-4),"#e0a020"),He(new Gt(.95,.95,.6,10).translate(0,9.5,-4),"#1b1b1d"),He(new Gt(.06,.06,4,5).translate(0,9.5,4),"#d9d5c8")];return Yt(e)}function jo(){const s=new ce({vertexColors:!0});return s.onBeforeCompile=t=>{t.uniforms.uNight=hl,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (vColor.b > vColor.r * 2.0 && vColor.b < 0.08) totalEmissiveRadiance += vec3(1.0, 0.75, 0.42) * 1.1 * uNight;`)},s}function vf(){const s=document.createElement("canvas");s.width=32,s.height=128;const t=s.getContext("2d"),e=t.createLinearGradient(0,128,0,0);return e.addColorStop(0,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(10,128),t.lineTo(22,128),t.lineTo(32,0),t.lineTo(0,0),t.fill(),new ke({map:new _n(s),transparent:!0,depthWrite:!1})}class Gx{constructor(t,e,n,i=[]){this.group=new ve,this.boats=[],this.onHorn=null;const[r,o,a,c]=t.bounds,l=40,h=Math.floor((a-r)/l),f=Math.floor((c-o)/l),d=new Uint8Array(h*f);for(let v=0;v<f;v++)for(let I=0;I<h;I++){const B=r+(I+.5)*l,_=o+(v+.5)*l;let y=1;for(const[b,S]of[[0,0],[45,0],[-45,0],[0,45],[0,-45],[32,32],[-32,32],[32,-32],[-32,-32]])if(t.kindAt(B+b,_+S)!==ji){y=0;break}d[v*h+I]=y}const u=(v,I)=>{const B=Math.floor((v-r)/l),_=Math.floor((I-o)/l);let y=-1,b=1e9;for(let S=Math.max(0,_-14);S<=Math.min(f-1,_+14);S++)for(let D=Math.max(0,B-14);D<=Math.min(h-1,B+14);D++)if(d[S*h+D]){const k=(D-B)**2+(S-_)**2;k<b&&(b=k,y=S*h+D)}return y},A=v=>{const I=new Int32Array(h*f).fill(-2);I[v]=-1;const B=[v];for(let _=0;_<B.length;_++){const y=B[_],b=y%h,S=y/h|0;for(const[D,k]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const F=b+D,C=S+k;if(F<0||C<0||F>=h||C>=f)continue;const G=C*h+F;!d[G]||I[G]!==-2||(I[G]=y,B.push(G))}}return{prev:I,reach:B}};for(const v of n)for(let I=0;I<v.length;I+=2){const B=Math.floor((v[I]-r)/l),_=Math.floor((v[I+1]-o)/l);for(let y=_-2;y<=_+2;y++)for(let b=B-2;b<=B+2;b++)b>=0&&y>=0&&b<h&&y<f&&(d[y*h+b]=0)}for(const[v,I,B]of i){const _=Math.floor((v-r)/l),y=Math.floor((I-o)/l),b=Math.ceil(B/l);for(let S=y-b;S<=y+b;S++)for(let D=_-b;D<=_+b;D++)D>=0&&S>=0&&D<h&&S<f&&Math.hypot(r+(D+.5)*l-v,o+(S+.5)*l-I)<B&&(d[S*h+D]=0)}this.route=(v,I,B,_)=>{const y=u(v,I),b=u(B,_);if(y<0||b<0)return null;const{prev:S}=A(y);if(S[b]===-2)return null;const D=[];for(let k=b;k>=0;k=S[k])D.push([r+(k%h+.5)*l,o+((k/h|0)+.5)*l]);return D.reverse()};const m=v=>e.find(I=>I.name===v),p=v=>[v.x+v.ox*51,v.z+v.oz*51],g=[],x=(v,I)=>{if(!v)return;const B=u(...p(v));if(B<0)return;if(I){const S=u(...p(I));S>=0&&g.push([B,S,p(v),p(I)]);return}const{reach:_}=A(B);let y=B,b=-1e9;for(const S of _){const D=S%h,k=S/h|0,F=D+k*.5;F>b&&(b=F,y=S)}g.push([B,y,p(v),null])};m("KADIKÖY")&&m("ÜSKÜDAR")?(x(m("KARAKÖY"),m("KADIKÖY")),x(m("EMİNÖNÜ"),m("ÜSKÜDAR")),x(m("BEŞİKTAŞ"),m("ÜSKÜDAR")),x(m("KABATAŞ"),m("KADIKÖY")),x(m("KASIMPAŞA"),m("BALAT")||m("FENER"))):(x(m("KARAKÖY"),m("BEŞİKTAŞ")),x(m("EMİNÖNÜ")),x(m("KASIMPAŞA"),m("BALAT")||m("FENER")),x(m("SİRKECİ"),m("KABATAŞ"))),this.nav={ok:d,nx:h,nz:f,x0:r,z0:o,ST:l};const M=Ox(),E=jo(),w=vf();g.forEach(([v,I,B,_],y)=>{const{prev:b}=A(v);if(b[I]===-2)return;let S=[];for(let C=I;C>=0;C=b[C])S.push([r+(C%h+.5)*l,o+((C/h|0)+.5)*l]);S.reverse();for(let C=0;C<3;C++){const G=[S[0]];for(let O=0;O<S.length-1;O++){const X=S[O],Y=S[O+1];G.push([X[0]*.75+Y[0]*.25,X[1]*.75+Y[1]*.25],[X[0]*.25+Y[0]*.75,X[1]*.25+Y[1]*.75])}G.push(S[S.length-1]),S=G}B&&S.unshift(B),_&&S.push(_);const D=[0];for(let C=1;C<S.length;C++)D.push(D[C-1]+Math.hypot(S[C][0]-S[C-1][0],S[C][1]-S[C-1][1]));if(D[D.length-1]<300)return;const k=D[D.length-1],F=S.flat();for(let C=0;C<(k>2600?2:1);C++){const G=new ve,O=new Qt(M,E);O.castShadow=!0,G.add(O);const X=new Qt(new ze(14,60).rotateX(-Math.PI/2).translate(0,.08,-46),w);X.renderOrder=2,G.add(X),this.group.add(G),this.boats.push({path:F,cum:D,len:k,s:(y*.37+C*.5)%1*k,dir:(y+C)%2?-1:1,wait:0,obj:G,ph:y*2.1+C*1.3})}})}update(t,e){for(const n of this.boats){n.wait>0?(n.wait-=t,n.wait<=0&&this.onHorn?.(n.obj.position.x,n.obj.position.z)):(n.s+=n.dir*6.5*t,n.s>=n.len?(n.s=n.len,n.dir=-1,n.wait=14):n.s<=0&&(n.s=0,n.dir=1,n.wait=14));let i=0,r=n.cum.length-1;for(;i<r;){const g=i+r+1>>1;n.cum[g]<=n.s?i=g:r=g-1}const o=Math.min(i,n.cum.length-2),a=(n.s-n.cum[o])/(n.cum[o+1]-n.cum[o]||1),c=n.path[2*o],l=n.path[2*o+1],h=n.path[2*o+2],f=n.path[2*o+3],d=Math.hypot(h-c,f-l)||1,u=Math.min(1,Math.max(0,(Math.min(n.s,n.len-n.s)-60)/220)),A=17*u*u*(3-2*u)*n.dir;n.obj.position.set(c+(h-c)*a-(f-l)/d*A,.15+Math.sin(e*.9+n.ph)*.12,l+(f-l)*a+(h-c)/d*A);let p=Math.atan2((h-c)*n.dir,(f-l)*n.dir)-n.obj.rotation.y;p=Math.atan2(Math.sin(p),Math.cos(p)),n.obj.rotation.y+=p*Math.min(1,t*.8),n.obj.rotation.z=Math.sin(e*.7+n.ph)*.012,n.obj.children[1].visible=n.wait<=0}}get count(){return this.boats.length}}const iu=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93","#8a8f96","#e07b39"],de=10.6,ho=.7,uo=.22,fo=-2.6;function Hx(s){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.fillStyle="#a39d92",n.fillRect(0,0,256,256);let i=7;const r=()=>(i=i*16807%2147483647,i/2147483647);for(let a=0;a<4;a++)for(let c=0;c<4;c++){const l=146+r()*13;n.fillStyle=`rgb(${l+3},${l+1},${l-5})`,n.fillRect(c*64+1,a*64+1,62,62)}for(let a=0;a<2600;a++){const c=r();n.fillStyle=c>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",n.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}n.strokeStyle="rgba(60,56,50,0.55)",n.lineWidth=1.5;for(let a=0;a<=4;a++)n.beginPath(),n.moveTo(a*64,0),n.lineTo(a*64,256),n.moveTo(0,a*64),n.lineTo(256,a*64),n.stroke();const o=new _n(e);return o.wrapS=o.wrapT=Ns,o.colorSpace=be,o.anisotropy=s,o}function sn(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new K(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new ie(i,3)),s.clearGroups(),s}function Vx(){const s=(t,e,n,i,r)=>{const o=new ss;return o.moveTo(-t*.8,-e/2),o.lineTo(-t,e*.1),o.quadraticCurveTo(-t*.8,e*.4,0,e/2),o.quadraticCurveTo(t*.8,e*.4,t,e*.1),o.lineTo(t*.8,-e/2),o.closePath(),sn(new Ys(o,{depth:i,bevelEnabled:!1,curveSegments:4}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,n,0),r)};return Yt([s(1.15,6.5,-.25,.75,"#ffffff"),s(1.2,6.6,.5,.14,"#5c4a3a"),sn(new Kt(1.5,1,1.7).translate(0,1.1,-1.4),"#e9e4d8"),sn(new Kt(1.7,.1,1.9).translate(0,1.65,-1.4),"#5c4a3a"),sn(new Gt(.035,.035,2.2,4).translate(0,1.7,.6),"#5c4a3a")])}function Wx(s){const t=document.createElement("canvas");t.width=512,t.height=96;const e=t.getContext("2d");e.fillStyle="#14365c",e.fillRect(0,0,512,96),e.strokeStyle="#f2efe6",e.lineWidth=4,e.strokeRect(5,5,502,86),e.fillStyle="#f2efe6",e.font='bold 54px system-ui, "Segoe UI", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(s,256,51,470);const n=new _n(t);return n.colorSpace=be,n.anisotropy=4,n}class qx{constructor(t,e,n=4,i=[]){this.G=e,this.group=new ve,this.bollards=[],this.boats=[],this.benches=[],this.last=new At(1e9,1e9),this.glow=[],this.lit=[],this.top=new Map;const r=(f,d,u)=>!i.some(A=>Math.hypot(A.x-f,A.z-d)<u);this.piers=t.piers;const o=new ce({map:Hx(n),vertexColors:!0,side:cn}),a=(f,d)=>e.H(f,d);let c=11;const l=()=>(c=c*16807%2147483647,c/2147483647);for(const f of t.lines){const d=f.p.length/2,u=!!f.c,A=f.p,m=new Float32Array(d*2),p=new Float32Array(d);for(let S=0;S<d;S++){const D=u?(S-1+d)%d:Math.max(0,S-1),k=u?(S+1)%d:Math.min(d-1,S+1),F=A[2*k]-A[2*D],C=A[2*k+1]-A[2*D+1],G=Math.hypot(F,C)||1;m[2*S]=-C/G,m[2*S+1]=F/G,p[S]=Math.max(1.25,a(A[2*S]-m[2*S]*1.5,A[2*S+1]-m[2*S+1]*1.5))+.06}{const S=p.slice(),D=k=>u?(k+d)%d:Math.max(0,Math.min(d-1,k));for(let k=0;k<d;k++){let F=0;for(let C=-3;C<=3;C++)F=Math.max(F,S[D(k+C)]);p[k]=F}for(let k=0;k<4;k++){const F=p.slice();for(let C=0;C<d;C++)p[C]=Math.max(S[C],(F[D(C-1)]+2*F[C]+F[D(C+1)])/4)}}const g=u?d:d-1;let x=[],M=[],E=[],w=0,v=0;const I=()=>{if(!x.length)return;const S=new re;S.setAttribute("position",new Wt(x,3)),S.setAttribute("uv",new Wt(M,2)),S.setAttribute("color",new Wt(E,3)),S.computeVertexNormals(),S.computeBoundingSphere();const D=new Qt(S,o);D.receiveShadow=!0,D.matrixAutoUpdate=!1,this.group.add(D),x=[],M=[],E=[],w=0},B=(S,D,k,F,C,G,O,X,Y)=>{x.push(...S,...D,...k,...S,...k,...F),M.push(...C,...G,...O,...C,...O,...X);for(let J=0;J<6;J++)E.push(Y,Y,Y*.985)},_=4.4,y=S=>{const D=A[2*S],k=A[2*S+1],F=m[2*S],C=m[2*S+1],G=p[S];return{in:[D-F*.3,G,k-C*.3],mid:[D+F*(de-ho),G,k+C*(de-ho)],midT:[D+F*(de-ho),G+uo,k+C*(de-ho)],outT:[D+F*de,G+uo,k+C*de],outB:[D+F*de,fo,k+C*de],inB:[D-F*.3,fo,k-C*.3],y:G}},b=S=>B(S.in,S.outT,S.outB,S.inB,[0,0],[de/_,0],[de/_,.6],[0,.6],.62);for(let S=0;S<g;S++){const D=(S+1)%d,k=f.n[S]!=="1"&&f.n[D]!=="1",F=Math.hypot(A[2*D]-A[2*S],A[2*D+1]-A[2*S+1]);if(!k){v+=F;continue}const C=y(S),G=y(D),O=J=>[J[0]/_,J[2]/_],X=S>0||u?f.n[(S-1+d)%d]!=="1":!1,Y=D<d-1||u?f.n[(D+1)%d]!=="1":!1;X||b(C),Y||b(G),B(C.in,G.in,G.mid,C.mid,O(C.in),O(G.in),O(G.mid),O(C.mid),.92),B(C.mid,G.mid,G.midT,C.midT,[v/_,0],[(v+F)/_,0],[(v+F)/_,.05],[v/_,.05],.8),B(C.midT,G.midT,G.outT,C.outT,O(C.midT),O(G.midT),O(G.outT),O(C.outT),1.08),B(C.outT,G.outT,G.outB,C.outB,[v/_,0],[(v+F)/_,0],[(v+F)/_,(G.y+uo-fo)/_],[v/_,(C.y+uo-fo)/_],.66),v+=F;for(let J=0;J<=1.001;J+=.34)for(let tt=-.3;tt<=de-.2;tt+=1.7){const rt=m[2*S]+(m[2*D]-m[2*S])*J,W=m[2*S+1]+(m[2*D+1]-m[2*S+1])*J,et=A[2*S]+(A[2*D]-A[2*S])*J+rt*tt,ot=A[2*S+1]+(A[2*D+1]-A[2*S+1])*J+W*tt,ht=C.y+(G.y-C.y)*J;for(const[nt,xt]of[[0,0],[1.25,0],[0,1.25],[-1.25,0],[0,-1.25]]){const gt=Math.floor((et+nt)/2.5)*100003+Math.floor((ot+xt)/2.5);tt+1.3<de&&(this.top.get(gt)??-1e9)<ht&&this.top.set(gt,ht)}}S%9===5&&r(A[2*S],A[2*S+1],22)&&!t.piers.some(J=>Math.hypot(J.x-A[2*S],J.z-A[2*S+1])<26)&&this.benches.push(A[2*S]+m[2*S]*(de-3.4),C.y,A[2*S+1]+m[2*S+1]*(de-3.4),Math.atan2(m[2*S],m[2*S+1])),S%3===0&&r(A[2*S],A[2*S+1],9)&&this.bollards.push(C.mid[0]-m[2*S]*.45,C.y,C.mid[2]-m[2*S+1]*.45,0),l()<.045&&r(A[2*S],A[2*S+1],80)&&!t.piers.some(J=>Math.hypot(J.x-A[2*S],J.z-A[2*S+1])<70)&&e.kindAt(A[2*S]+m[2*S]*(de+14),A[2*S+1]+m[2*S+1]*(de+14))===1&&this.boats.push(A[2*S]+m[2*S]*(de+1.9),0,A[2*S+1]+m[2*S+1]*(de+1.9),Math.atan2(-m[2*S+1],m[2*S])+(l()<.5?Math.PI:0)+(l()-.5)*.2),++w>=60&&I()}I()}const h=new ce({color:"#2b2d31"});this.bollMesh=new fe(Yt([new Gt(.15,.2,.5,8).translate(0,.25,0),new Gt(.26,.2,.14,8).translate(0,.57,0)]),h,260),this.boatMesh=new fe(Vx(),new ce({vertexColors:!0}),48);{const f="#8a5a33",d="#2b2d31",u=[sn(new Kt(1.7,.06,.46).translate(0,.46,0),f),sn(new Kt(1.7,.36,.05).rotateX(-.18).translate(0,.78,-.25),f)];for(const A of[-.72,.72])u.push(sn(new Kt(.06,.46,.4).translate(A,.23,0),d),sn(new Kt(.06,.5,.05).rotateX(-.18).translate(A,.72,-.24),d));this.benchMesh=new fe(Yt(u),new ce({vertexColors:!0}),40)}this.sitMesh=new fe(pl(),fl(new ce({vertexColors:!0})),40);for(const f of[this.bollMesh,this.boatMesh,this.benchMesh,this.sitMesh])f.count=0,f.frustumCulled=!1,f.castShadow=!0,this.group.add(f);for(const f of t.piers)this.buildPier(f)}topAt(t,e){return this.top.get(Math.floor(t/2.5)*100003+Math.floor(e/2.5))??-1/0}buildPier(t){const e=new ve,n=Math.max(1.25,this.G.H(t.x-t.ox*1.5,t.z-t.oz*1.5));e.position.set(t.x+t.ox*de,0,t.z+t.oz*de),e.rotation.y=Math.atan2(t.ox,t.oz);const i=(M,E,w,v,I,B,_)=>sn(new Kt(M,E,w).translate(v,I,B),_),r=[],o=7,a=34,c=10,l=1.05;for(const M of[-9,9]){const E=new Kt(2.6,.18,o+1.2);E.rotateX(Math.atan2(n+.2-l,o+1)),r.push(sn(E.translate(M,(n+.2+l)/2,o/2-.2),"#8a8478"));for(const w of[-1.25,1.25]){const v=new Kt(.06,.06,o+1.2);v.rotateX(Math.atan2(n+.2-l,o+1)),r.push(sn(v.translate(M+w,(n+.2+l)/2+1,o/2-.2),"#d8d4c8"))}}r.push(i(a,1.5,c,0,l-.75,o+c/2,"#4b4f55"),i(a+.3,.12,c+.3,0,l+.02,o+c/2,"#9a958c"));for(let M=-3;M<=3;M++)r.push(sn(new Hs(.45,.16,5,10).rotateY(0).translate(M*5,l-.55,o+c+.12),"#17181a"));const h=22,f=3.3,d=5.2,u=o+3.4;r.push(i(h,f,d,0,l+f/2,u,"#ece6d6"),i(h+1.6,.16,d+1.8,0,l+f+.08,u,"#d8d2c2"));{const M=new Gt(.01,1,1.5,4,1).rotateY(Math.PI/4);M.scale((h+1.2)/Math.SQRT2,1,(d+1.4)/Math.SQRT2),r.push(sn(M.translate(0,l+f+.9,u),"#a9482f"))}for(const M of[-14.5,14.5])r.push(sn(new Gt(.06,.08,5,5).translate(M,l+2.5,o+1.2),"#3b3d40"));for(let M=-3;M<=3;M++)for(const E of[o+.2,o+c-.2])r.push(sn(new Gt(.04,.04,1,4).translate(M*5.5,l+.5,E),"#d8d4c8"));for(const M of[o+.2])for(const[E,w]of[[-16.5,-10.4],[-7.6,7.6],[10.4,16.5]])r.push(i(w-E,.05,.05,(E+w)/2,l+1,M,"#d8d4c8"));const A=new Qt(Yt(r),new ce({vertexColors:!0}));A.castShadow=!0,A.receiveShadow=!0,e.add(A);const m=new ce({color:"#27323c",emissive:"#ffc070",emissiveIntensity:0});this.lit.push(m);const p=[];for(let M=-4;M<=4;M++)for(const E of[-1,1])p.push(new ze(1.7,1.5).rotateY(E>0?0:Math.PI).translate(M*2.3,l+1.85,u+E*(d/2+.02)));e.add(new Qt(Yt(p),m));const g=new ce({map:Wx(t.name),emissive:"#ffffff",emissiveMap:null,emissiveIntensity:0});g.emissiveMap=g.map,this.lit.push(g);for(const M of[-1,1]){const E=new Qt(new ze(9,1.7),g);E.position.set(0,l+f+2.6,u+M*.12),E.rotation.y=M>0?0:Math.PI,e.add(E)}e.add(new Qt(new Kt(9.3,1.9,.18).translate(0,l+f+2.6,u),new ce({color:"#0f2a48"})));for(const M of[-3.8,3.8])e.add(new Qt(new Kt(.14,1.3,.14).translate(M,l+f+1.2,u),new ce({color:"#0f2a48"})));const x=new ke({color:"#ffd9a0",transparent:!0,opacity:0});this.glow.push(x);for(const M of[-14.5,14.5])e.add(new Qt(new we(.28,8,6).translate(M,l+5.1,o+1.2),x));this.group.add(e)}berth(t,e=30){return[t.x+t.ox*(de+e),t.z+t.oz*(de+e)]}night(t){for(const e of this.lit)e.emissiveIntensity=t*.9;for(const e of this.glow)e.opacity=.25+.75*t,e.color.set(t>.3?"#ffd9a0":"#d8d4c8")}update(t,e,n){if(this.boatMesh.position.y=Math.sin(n*1.1)*.05,this.last.distanceTo(new At(t,e))<50)return;this.last.set(t,e);const i=new $t,r=new $e,o=new N(1,1,1),a=new N,c=new N(0,1,0),l=new K;let h=0;const f=this.bollards,d=260*260;for(let g=0;g<f.length&&h<260;g+=4){const x=f[g]-t,M=f[g+2]-e;x*x+M*M>d||(a.set(f[g],f[g+1],f[g+2]),r.identity(),i.compose(a,r,o),this.bollMesh.setMatrixAt(h++,i))}this.bollMesh.count=h,this.bollMesh.instanceMatrix.needsUpdate=!0;{let g=0,x=0;const M=this.benches;for(let E=0;E<M.length&&g<40;E+=4){const w=M[E]-t,v=M[E+2]-e;if(w*w+v*v>d)continue;a.set(M[E],M[E+1],M[E+2]),r.setFromAxisAngle(c,M[E+3]),i.compose(a,r,o),this.benchMesh.setMatrixAt(g,i),g++;const I=Math.abs(Math.sin(M[E]*12.9898+M[E+2]*78.233)*43758.5453)%1;for(let B=0;B<2;B++)if(I<(B?.22:.5)&&x<40){const _=B?.42:-.38,y=Math.cos(M[E+3]),b=Math.sin(M[E+3]);a.set(M[E]+y*_,M[E+1],M[E+2]-b*_),i.compose(a,r,o),this.sitMesh.setMatrixAt(x,i),this.sitMesh.setColorAt(x++,l.set(iu[Math.floor(I*97+B*3)%iu.length]))}}this.benchMesh.count=g,this.benchMesh.instanceMatrix.needsUpdate=!0,this.sitMesh.count=x,this.sitMesh.instanceMatrix.needsUpdate=!0,this.sitMesh.instanceColor&&(this.sitMesh.instanceColor.needsUpdate=!0)}let u=0;const A=this.boats,m=700*700,p=["#ffffff","#3a6ea5","#c0392b","#2a9d8f","#f2e9d0","#1f3a5f"];for(let g=0;g<A.length&&u<48;g+=4){const x=A[g]-t,M=A[g+2]-e;x*x+M*M>m||(a.set(A[g],0,A[g+2]),r.setFromAxisAngle(c,A[g+3]),i.compose(a,r,o),this.boatMesh.setMatrixAt(u,i),this.boatMesh.setColorAt(u,l.set(p[g/4%p.length])),u++)}this.boatMesh.count=u,this.boatMesh.instanceMatrix.needsUpdate=!0,this.boatMesh.instanceColor&&(this.boatMesh.instanceColor.needsUpdate=!0)}}const gi=44,gn=6.6,rn=1.5,Is=4,or=5.2,Xa=.22,Xx=24,Ya={sirkeci:"Sirkeci'ye",harem:"Harem'e"},ar=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),Ja=s=>Math.atan2(Math.sin(s),Math.cos(s));function Yx(){const s=document.createElement("canvas");s.width=64,s.height=256;const t=s.getContext("2d"),e=t.createLinearGradient(0,256,0,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.06,"rgba(255,255,255,0.78)"),e.addColorStop(.4,"rgba(255,255,255,0.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(20,256),t.lineTo(44,256),t.lineTo(64,0),t.lineTo(0,0),t.fill(),t.globalCompositeOperation="destination-out";const n=t.createLinearGradient(0,256,0,0);n.addColorStop(0,"rgba(0,0,0,0.15)"),n.addColorStop(1,"rgba(0,0,0,0.75)"),t.fillStyle=n,t.beginPath(),t.moveTo(29,256),t.lineTo(35,256),t.lineTo(50,0),t.lineTo(14,0),t.fill();let i=5;const r=()=>(i=i*16807%2147483647,i/2147483647);for(let a=0;a<260;a++){t.fillStyle=`rgba(0,0,0,${.1+r()*.3})`;const c=r()*256;t.fillRect(r()*64,c,1+r()*3,2+r()*9)}const o=new _n(s);return o.colorSpace=be,new ke({map:o,transparent:!0,depthWrite:!1})}function Jx(){const s=(c,l,h,f,d,u,A)=>He(new Kt(c,l,h).translate(f,d,u),A),t=(c,l,h,f)=>{const d=new ss,u=gi/2,A=1.5,m=5;return d.moveTo(-c,-u+m),d.lineTo(-c,u-m),d.lineTo(-c+A,u),d.lineTo(c-A,u),d.lineTo(c,u-m),d.lineTo(c,-u+m),d.lineTo(c-A,-u),d.lineTo(-c+A,-u),d.closePath(),He(gl(new Ys(d,{depth:h,bevelEnabled:!1}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,l,0)),f)},e="#f1efe8",n="#1e2a36",i="#565b60",r=rn+4.3,o=[t(gn-.1,-.9,1.25,"#23262b"),t(gn,.35,rn-.35,e),s(2*gn-1.2,.06,gi-1.2,0,rn+.02,0,i),s(2*gn+.1,.22,gi-9,0,.75,0,"#1f5f8a")];for(const c of[-1,1]){o.push(s(1.7,4.3,20,c*(gn-.95),rn+2.15,0,e),s(1.76,.75,18.6,c*(gn-.95),rn+1.75,0,n),s(1.76,.6,18.6,c*(gn-.95),rn+3.35,0,n));for(const l of[-1,1])o.push(s(.22,1.05,9.2,c*(gn-.14),rn+.52,l*14.7,e),s(.14,.05,30,c*1.55,rn+.06,0,"#d8c25a"));o.push(He(new Gt(.72,.85,2.7,10).translate(c*3.4,r+2.5+1.35,0),"#e0a020"),He(new Gt(.76,.76,.5,10).translate(c*3.4,r+2.5+2.9,0),"#1b1b1d"))}o.push(s(2*gn+.3,.3,13,0,r+.15,0,e),s(2*gn-1.4,2.2,10.4,0,r+1.4,0,e),s(2*gn-1.34,.8,9.6,0,r+1.55,0,n),s(2*gn-.7,.14,11.4,0,r+2.57,0,"#d9d5c8"),s(4.4,1.9,3.6,0,r+3.6,0,e),s(4.46,.75,3.66,0,r+3.85,0,n),s(4.9,.12,4.1,0,r+4.6,0,"#d9d5c8"),He(new Gt(.05,.05,3.2,5).translate(0,r+6.2,0),"#d9d5c8"));for(const c of[-1,1])o.push(s(2*gn+.3,.9,.12,0,r+.75,c*6.45,e));const a=[[-3.15,-15.5,"#b23a2e"],[-3.15,-4.2,"#d9d9d6"],[-3.15,3.6,"#2f4e77"],[-3.15,15.2,"#e8e4da"],[3.15,-16,"#3c3f44"],[3.15,-9.3,"#e3b43a"],[3.15,2.4,"#7f8a8f"],[3.15,14.6,"#8a2f2a"]];for(const[c,l,h]of a)o.push(s(1.74,.6,4.1,c,rn+.64,l,h),s(1.52,.5,2.1,c,rn+1.18,l-.2,"#20262c"),s(1.78,.34,3.3,c,rn+.2,l,"#17181a"));return Yt(o)}class su{constructor(t,e,n){this.ferries=e,this.ground=n,this.group=new ve,this.pins=[],this.prompt=null,this.phase="idle",this.cam={x:0,y:0,z:0,lx:0,ly:0,lz:0},this.label="",this.cruise=0,this.onHorn=null,this.onToast=null,this.terms=[],this.boats=[],this.path=[],this.cum=[],this.len=0,this.ride=0,this.dest=0,this.u=0,this.rideZ=0,this.cool=!1,this.anim=null,this.camA=.9,this.camD=34,this.camH=13,this.camYaw=0,this.tmp=[0,0];const i=240,r=x=>ar(x/.2)*ar((1-x)/.26);this.ease=new Float32Array(i+1);for(let x=1;x<=i;x++)this.ease[x]=this.ease[x-1]+r((x-.5)/i);for(let x=1;x<=i;x++)this.ease[x]/=this.ease[i];if(t.length<2)return;this.terms=t.slice(0,2).map((x,M)=>{const E=x.x+x.ox*de,w=x.z+x.oz*de;return{...x,i:M,ex:E,ez:w,cx:E+x.ox*(Is+gi/2),cz:w+x.oz*(Is+gi/2),qy:Math.max(1.3,n(E-x.ox*2.6,w-x.oz*2.6)),hint:!1}});const[o,a]=this.terms,c=e.route(o.cx+o.ox*120,o.cz+o.oz*120,a.cx+a.ox*120,a.cz+a.oz*120);if(!c)return;const l=e.nav,h=(x,M)=>{const E=Math.floor((x-l.x0)/l.ST),w=Math.floor((M-l.z0)/l.ST);return E>=0&&w>=0&&E<l.nx&&w<l.nz&&l.ok[w*l.nx+E]===1},f=(x,M)=>{const E=Math.hypot(M[0]-x[0],M[1]-x[1]),w=Math.ceil(E/14);for(let v=1;v<w;v++)if(!h(x[0]+(M[0]-x[0])*v/w,x[1]+(M[1]-x[1])*v/w))return!1;return!0},d=[c[0]];for(let x=0;x<c.length-1;){let M=c.length-1;for(;M>x+1&&!f(c[x],c[M]);)M--;d.push(c[M]),x=M}let u=[[o.cx,o.cz],[o.cx+o.ox*95,o.cz+o.oz*95],...d.filter(x=>Math.hypot(x[0]-o.cx,x[1]-o.cz)>190&&Math.hypot(x[0]-a.cx,x[1]-a.cz)>190),[a.cx+a.ox*95,a.cz+a.oz*95],[a.cx,a.cz]];{const x=[u[0]];for(let M=1;M<u.length;M++){const E=u[M-1],w=u[M],v=Math.hypot(w[0]-E[0],w[1]-E[1]),I=Math.max(1,Math.round(v/160));for(let B=1;B<=I;B++)x.push([E[0]+(w[0]-E[0])*B/I,E[1]+(w[1]-E[1])*B/I])}u=x}for(let x=0;x<4;x++){const M=[u[0]];for(let E=0;E<u.length-1;E++){const w=u[E],v=u[E+1];M.push([w[0]*.75+v[0]*.25,w[1]*.75+v[1]*.25],[w[0]*.25+v[0]*.75,w[1]*.25+v[1]*.75])}M.push(u[u.length-1]),u=M}this.path=u.flat(),this.cum=[0];for(let x=1;x<u.length;x++)this.cum.push(this.cum[x-1]+Math.hypot(u[x][0]-u[x-1][0],u[x][1]-u[x-1][1]));this.len=this.cum[this.cum.length-1];const A=Jx(),m=jo(),p=Yx(),g=Yt([He(new Kt(8.8,.16,or).translate(0,-.02,or/2),"#6b7076"),...[-1,1].map(x=>He(new Kt(.16,.5,or).translate(x*4.4,.25,or/2),"#e0a020"))]);for(const x of this.terms){const M=new ve,E=new Qt(A,m);E.castShadow=!0,E.receiveShadow=!0,M.add(E);const w=[1,-1].map(B=>{const _=new ve;_.position.set(0,rn,B*gi/2),_.rotation.y=B>0?0:Math.PI;const y=new Qt(g,m);return y.castShadow=!0,_.add(y),M.add(_),_}),v=new Qt(new ze(24,100).rotateX(-Math.PI/2).translate(0,.08,-50),p);v.renderOrder=2,v.visible=!1,M.add(v);const I={obj:M,ramps:w,wake:v,at:x.i,sgn:1,yaw:Math.atan2(x.ox,x.oz)};M.position.set(x.cx,.12,x.cz),M.rotation.y=I.yaw,this.boats.push(I),this.group.add(M),this.pins.push({x:x.ex,z:x.ez,icon:"⛴",name:`Arabalı vapur · ${x.name}`}),this.group.add(this.gantry(x,this.terms[1-x.i]))}this.setRamps(1)}static blocked(t){return t.map(e=>[e.x+e.ox*(de+Is+gi/2),e.z+e.oz*(de+Is+gi/2),62])}get ready(){return this.boats.length===2}get hulls(){return this.boats.map(t=>t.obj)}get active(){return this.phase!=="idle"}gantry(t,e){const n=new ve,i=Math.max(1.2,this.ground(t.x-t.ox*2,t.z-t.oz*2));n.position.set(t.x-t.ox*1.5,i,t.z-t.oz*1.5),n.rotation.y=Math.atan2(t.ox,t.oz);const r=(f,d,u,A,m,p)=>He(new Kt(f,d,u).translate(A,m,0),p),o=new Qt(Yt([r(.34,6,.34,-5.6,3,"#3a4a5c"),r(.34,6,.34,5.6,3,"#3a4a5c"),r(11.6,.3,.3,0,6,"#3a4a5c"),r(10.9,1.7,.16,0,5,"#14324f")]),new ce({vertexColors:!0}));o.castShadow=!0,n.add(o);const a=document.createElement("canvas");a.width=1024,a.height=160;const c=a.getContext("2d");c.fillStyle="#14324f",c.fillRect(0,0,1024,160),c.strokeStyle="#ffffff",c.lineWidth=6,c.strokeRect(8,8,1008,144),c.fillStyle="#ffffff",c.textAlign="center",c.textBaseline="middle",c.font='bold 76px system-ui, "Segoe UI", Arial, sans-serif',c.fillText(`ARABALI VAPUR  ›  ${e.name.toLocaleUpperCase("tr")}`,512,84,960);const l=new _n(a);l.colorSpace=be,l.anisotropy=4;const h=new ke({map:l});for(const f of[1,-1]){const d=new Qt(new ze(10.7,1.55),h);d.position.set(0,5,f*.09),d.rotation.y=f>0?0:Math.PI,n.add(d)}return n}at(t,e,n){t=Math.min(this.len,Math.max(0,t));let i=0,r=this.cum.length-1;for(;i<r;){const u=i+r+1>>1;this.cum[u]<=t?i=u:r=u-1}const o=Math.min(i,this.cum.length-2),a=(t-this.cum[o])/(this.cum[o+1]-this.cum[o]||1),c=this.path,l=c[2*o+2]-c[2*o],h=c[2*o+3]-c[2*o+1],f=Math.hypot(l,h)||1,d=30*ar((Math.min(t,this.len-t)-130)/330)*e;n[0]=c[2*o]+l*a-h/f*d,n[1]=c[2*o+1]+h*a+l/f*d}setRamps(t){for(const e of this.boats){const n=this.terms[e.at];e.ramps.forEach((i,r)=>{const o=r===0?1:-1,a=this.phase!=="sail"&&o===-e.sgn,c=(a?-Math.asin(Math.max(-.5,Math.min(.5,(n.qy+Xa+.06-rn-e.obj.position.y)/or))):-.95)*o;i.rotation.x+=(c-i.rotation.x)*t})}}yAt(t,e,n,i,r,o){const a=(t-n.ex)*n.ox+(e-n.ez)*n.oz,c=i.obj.position.y+rn+.05;return a<=-1?o.groundY(t,e,r):n.qy+Xa*ar((a+1)/.8)+(c-n.qy-Xa)*ar((a-.2)/(Is-.2))}slotWorld(t,e){e[0]=t.obj.position.x+Math.sin(t.yaw)*this.rideZ,e[1]=t.obj.position.z+Math.cos(t.yaw)*this.rideZ}polyline(t,e,n,i=0){const r=t.flat(),o=[0];for(let l=1;l<t.length;l++)o.push(o[l-1]+Math.hypot(t[l][0]-t[l-1][0],t[l][1]-t[l-1][1]));const a=o[o.length-1],c=Math.min(5.5,Math.max(2.6,a/e));this.anim={p:r,cum:o,dur:c,t:0,yaw:n,a:Math.min(1.6,Math.max(0,i*c/a))}}board(t){if(!this.ready||this.phase!=="idle")return!1;const e=this.terms.find(g=>Math.hypot(t.x-(g.ex-g.ox*4),t.z-(g.ez-g.oz*4))<20);if(!e)return!1;const n=this.boats.findIndex(g=>g.at===e.i);if(n<0)return!1;const i=this.boats[n];this.ride=n,this.dest=1-e.i,this.rideZ=-14.5*i.sgn,this.u=0;const r=(t.x-e.ex)*e.ox+(t.z-e.ez)*e.oz,o=Math.abs((t.x-e.ex)*-e.oz+(t.z-e.ez)*e.ox),a=r<-3.5?-.5:Math.min(Is+6,r+3+o*.7),c=[e.ex+e.ox*a,e.ez+e.oz*a],[l,h]=t.fwd,f=Math.hypot(c[0]-t.x,c[1]-t.z),d=Math.min(9,Math.max(1.5,f*.45)),u=[t.x,t.z],A=[t.x+l*d,t.z+h*d],m=[c[0]-e.ox*d,c[1]-e.oz*d],p=[];for(let g=0;g<=18;g++){const x=g/18,M=1-x;p.push([M*M*M*u[0]+3*M*M*x*A[0]+3*M*x*x*m[0]+x*x*x*c[0],M*M*M*u[1]+3*M*M*x*A[1]+3*M*x*x*m[1]+x*x*x*c[1]])}return this.slotWorld(i,this.tmp),p.push([this.tmp[0],this.tmp[1]]),this.polyline(p,9,t.yaw,Math.max(2.5,t.vLong)),this.phase="board",this.prompt=null,this.label=`Arabalı vapur · ${e.name} → ${this.terms[this.dest].name}`,this.camYaw=Math.atan2(e.ox,e.oz),this.camA=.95,this.camD=34,this.camH=13,this.onToast?.(`⛴ ${e.name} → ${this.terms[this.dest].name}
Vapura biniliyor`,2600),!0}update(t,e,n){if(!this.ready)return!1;const i=(o,a)=>.12+Math.sin(e*.8+a*2.3)*.07;if(this.phase==="idle"){this.boats.forEach((a,c)=>{a.obj.position.y=i(a,c),a.obj.rotation.z=Math.sin(e*.6+c)*.006}),this.setRamps(1-Math.exp(-t*2.5));let o=null;for(const a of this.terms){const c=Math.hypot(n.x-(a.ex-a.ox*4),n.z-(a.ez-a.oz*4));c<150&&!a.hint?(a.hint=!0,this.onToast?.(`⛴ Arabalı vapur iskelesi
${Ya[this.terms[1-a.i].id]||this.terms[1-a.i].name} geçmek için rampaya yanaş`,3200)):c>320&&(a.hint=!1),c<15&&(o=a);const l=(n.x-a.ex)*a.ox+(n.z-a.ez)*a.oz,h=(n.x-a.ex)*-a.oz+(n.z-a.ez)*a.ox,[f,d]=n.fwd;if(l>-7&&l<-1.2&&Math.abs(h)<3.6&&f*a.ox+d*a.oz>.6&&n.vLong>1.2&&!n.inWater)return this.board(n),this.active}return this.cool&&this.terms.every(a=>Math.hypot(n.x-a.ex,n.z-a.ez)>34)&&(this.cool=!1),this.prompt=o&&!this.cool&&n.speed<8&&!n.inWater?{to:this.terms[1-o.i].name,label:`⛴ Vapura bin · ${Ya[this.terms[1-o.i].id]||this.terms[1-o.i].name} geç`}:null,!1}const r=this.boats[this.ride];if(this.phase==="sail"){const o=this.u;this.u=Math.min(1,this.u+t/Xx);const a=l=>{const h=l*240,f=Math.min(239,Math.floor(h));return this.ease[f]+(this.ease[f+1]-this.ease[f])*(h-f)},c=a(this.u);if(this.cruise=Math.min(1,(c-a(o))/Math.max(1e-6,this.u-o)/1.3),this.boats.forEach((l,h)=>{const f=l.at===0?1:-1,d=f>0?c*this.len:(1-c)*this.len;this.at(d,f,this.tmp);const u=this.tmp[0],A=this.tmp[1];this.at(d+16*f,f,this.tmp);let m=this.tmp[0],p=this.tmp[1];this.at(d-16*f,f,this.tmp),m-=this.tmp[0],p-=this.tmp[1],l.obj.position.set(u,i(l,h)+this.cruise*.1,A),Math.hypot(m,p)>.5&&(l.yaw+=Ja(Math.atan2(m*l.sgn,p*l.sgn)-l.yaw)*(1-Math.exp(-t*7))),l.obj.rotation.y=l.yaw,l.wake.visible=this.cruise>.03,l.wake.rotation.y=l.sgn>0?0:Math.PI,l.wake.position.z=-19*l.sgn,l.wake.scale.set(1,1,.3+this.cruise*1.3)}),this.setRamps(1-Math.exp(-t*2.2)),this.slotWorld(r,this.tmp),n.pose(this.tmp[0],r.obj.position.y+rn+.05,this.tmp[1],r.yaw+(r.sgn>0?0:Math.PI)),this.u>=1){for(const h of this.boats){h.at=1-h.at;const f=this.terms[h.at];h.obj.position.x=f.cx,h.obj.position.z=f.cz,h.yaw=Math.atan2(-f.ox*h.sgn,-f.oz*h.sgn),h.obj.rotation.y=h.yaw,h.sgn=-h.sgn,h.wake.visible=!1}const l=this.terms[this.dest];this.slotWorld(r,this.tmp),this.cruise=0,this.polyline([[this.tmp[0],this.tmp[1]],[l.ex+l.ox*2,l.ez+l.oz*2],[l.ex-l.ox*(de+6),l.ez-l.oz*(de+6)]],7.5,Math.atan2(-l.ox,-l.oz)),this.phase="land",this.onHorn?.()}}else{const o=this.anim,a=this.terms[this.phase==="board"?r.at:this.dest];o.t=Math.min(o.dur,o.t+t);const c=o.cum[o.cum.length-1],l=o.t/o.dur,h=o.a,f=c*(h*l+(3-2*h)*l*l+(h-2)*l*l*l),d=c/o.dur*(h+2*(3-2*h)*l+3*(h-2)*l*l),u=(g,x)=>{g=Math.min(c,Math.max(0,g));let M=0;for(;M<o.cum.length-2&&o.cum[M+1]<g;)M++;const E=(g-o.cum[M])/(o.cum[M+1]-o.cum[M]||1);x[0]=o.p[2*M]+(o.p[2*M+2]-o.p[2*M])*E,x[1]=o.p[2*M+1]+(o.p[2*M+3]-o.p[2*M+1])*E},A=[0,0],m=[0,0],p=[0,0];if(u(f,A),u(f+1.3,m),u(f-1.3,p),Math.hypot(m[0]-p[0],m[1]-p[1])>.4&&(o.yaw+=Ja(Math.atan2(m[0]-p[0],m[1]-p[1])-o.yaw)*(1-Math.exp(-t*9))),this.boats.forEach((g,x)=>{g.obj.position.y=i(g,x)}),this.setRamps(1-Math.exp(-t*2.5)),n.pose(A[0],this.yAt(A[0],A[1],a,r,n.y,n),A[1],o.yaw,d,t),o.t>=o.dur)if(this.phase==="board")this.phase="sail",this.u=0,this.onHorn?.(),this.onToast?.(`⛴ Vapur kalkıyor
${a.name} → ${this.terms[this.dest].name}`,2400);else return this.phase="idle",this.label="",this.cool=!0,this.anim=null,n.place(A[0],A[1],o.yaw),this.onToast?.(`${Ya[a.id]||a.name} vardın`,2200),!1}{const o=this.phase==="sail",a=this.terms[this.phase==="land"?this.dest:r.at],c=o?r.yaw+(r.sgn>0?0:Math.PI):this.phase==="board"?Math.atan2(a.ox,a.oz):Math.atan2(-a.ox,-a.oz),l=1-Math.exp(-t*1.6);this.camYaw+=Ja(c-this.camYaw)*(1-Math.exp(-t*3)),this.camA+=((this.phase==="board"?.95:.42)-this.camA)*l,this.camD+=((this.phase==="board"?34:48+46*this.cruise)-this.camD)*l,this.camH+=((this.phase==="board"?13:17+24*this.cruise)-this.camH)*l;const h=r.obj.position.x,f=r.obj.position.z,d=this.camYaw+Math.PI-this.camA,u=Math.sin(this.camYaw),A=Math.cos(this.camYaw),m=4+26*this.cruise;this.cam.x=h+Math.sin(d)*this.camD,this.cam.z=f+Math.cos(d)*this.camD,this.cam.y=this.camH,this.cam.lx=h+u*m,this.cam.ly=3.5,this.cam.lz=f+A*m}return!0}}function xl(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new K(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new ie(i,3)),s.clearGroups(),s}const ge=(s,t,e,n,i,r,o)=>xl(new Kt(s,t,e).translate(n,i,r),o),Ka=(s,t,e,n,i,r,o=8)=>xl(new Gt(s,s,t,o).translate(e,n+t/2,i),r),ru={M:{bg:"#c8201c",fg:"#ffffff",letter:"M",label:"Metro",frame:"#27445f"},R:{bg:"#0d8f94",fg:"#ffffff",letter:"M",label:"Marmaray",frame:"#1e5a5e"},T:{bg:"#6a2a22",fg:"#f3dfb0",letter:"T",label:"Tünel · 1875",frame:"#4a2a22"},F:{bg:"#e07b1a",fg:"#ffffff",letter:"F",label:"Füniküler",frame:"#27445f"}},Ml=32,Hi=512,on=64;function Kx(s){const t=document.createElement("canvas");t.width=Hi,t.height=Ml*on;const e=t.getContext("2d");e.textBaseline="middle",s.forEach((i,r)=>{const o=r*on;e.fillStyle=i.board,e.fillRect(0,o,Hi,on),e.fillStyle=i.bg,e.fillRect(0,o,on,on),e.fillStyle=i.fg,e.textAlign="center",e.font='900 46px system-ui, "Segoe UI", Arial, sans-serif',e.fillText(i.badge,on/2,o+on/2+3,on-8),e.fillStyle=i.ink,e.textAlign="left",e.font='800 36px system-ui, "Segoe UI", Arial, sans-serif',e.fillText(i.text,on+14,o+on/2+2,Hi-on-24)});const n=new _n(t);return n.colorSpace=be,n.anisotropy=4,n}function kn(s,t,e,n,i,r,o=0,a=1,c=!1){const l=new ze(s,t);c&&l.rotateY(Math.PI),l.translate(e,n,i);const h=l.attributes.uv;for(let f=0;f<h.count;f++)h.setX(f,o+h.getX(f)*(a-o)),h.setY(f,1-(r+1-h.getY(f))/Ml);return l.toNonIndexed()}const Ao=(s,t,e,n,i)=>s.rotateY(i).translate(t,e,n);class jx{constructor(t,e){this.group=new ve,this.pins=[],this.onToast=null,this.onRepair=null,this.solid=[],this.grid=new Map,this.fuel=[];const n=[],i=[],r=[],o=(f,d,u)=>{const A=this.solid.length;this.solid.push({x:f,z:d,r:u});const m=Math.floor(f/12)*100003+Math.floor(d/12);let p=this.grid.get(m);p||this.grid.set(m,p=[]),p.push(A)},a=(f,d,u,A,m)=>[f+A*Math.cos(u)+m*Math.sin(u),d-A*Math.sin(u)+m*Math.cos(u)];for(const f of t.stations){const d=ru[f.t]||ru.M,u=n.length;if(u>=Ml-4)break;n.push({bg:d.bg,fg:d.fg,badge:d.letter,text:`${f.n} · ${d.label}`,board:"#f4f1e8",ink:"#1c232b"});const A=e(f.x,f.z)+.05,m=f.t==="T",p=d.frame,g=[ge(.22,1.05,5,-1.45,.52,-.2,m?"#b9ad96":"#c9ccd0"),ge(.22,1.05,5,1.45,.52,-.2,m?"#b9ad96":"#c9ccd0"),ge(3.1,1.05,.22,0,.52,-2.7,m?"#b9ad96":"#c9ccd0"),ge(2.7,.04,4.9,0,.03,-.2,"#17191d"),...[0,1,2,3].map(x=>ge(2.7,.16,.45,0,.05-x*.02,1.9-x*.5,x%2?"#3a3d42":"#55595f")),...[[-1.5,-2.7],[1.5,-2.7],[-1.5,2.3],[1.5,2.3]].map(([x,M])=>Ka(.06,2.9,x,0,M,p,6)),m?ge(3.5,.2,5.6,0,3,-.2,"#6a2a22"):ge(3.5,.08,5.6,0,2.94,-.2,"#9fc4d0"),ge(3.5,.5,.1,0,2.62,2.55,"#f4f1e8"),ge(3.5,.5,.1,0,2.62,-2.95,"#f4f1e8"),Ka(.07,4.6,2.5,0,2.2,p,6),ge(1.02,1.02,.12,2.5,4.2,2.2,d.bg)];i.push(Ao(Yt(g),f.x,A,f.z,f.yaw)),r.push(Ao(Yt([kn(3.3,.41,0,2.62,2.61,u),kn(3.3,.41,0,2.62,-3.01,u,0,1,!0),kn(.9,.9,2.5,4.2,2.27,u,0,on/Hi),kn(.9,.9,2.5,4.2,2.13,u,0,on/Hi,!0)]),f.x,A,f.z,f.yaw));for(const[x,M]of[[-1.45,-1.5],[-1.45,.8],[1.45,-1.5],[1.45,.8],[0,-2.7],[2.5,2.2]]){const[E,w]=a(f.x,f.z,f.yaw,x,M);o(E,w,x===2.5?.25:.75)}this.pins.push({x:f.x,z:f.z,icon:d.letter==="M"?"Ⓜ":d.letter,name:`${f.n} (${d.label})`})}const c=n.length;n.push({bg:"#c8201c",fg:"#ffffff",badge:"⛽",text:"BOĞAZ PETROL",board:"#ffffff",ink:"#c8201c"});const l=n.length;n.push({bg:"#f1c21b",fg:"#1c232b",badge:"🔧",text:"OTO TAMİR",board:"#f1c21b",ink:"#1c232b"});const h=n.length;n.push({bg:"#1d5fb4",fg:"#ffffff",badge:"☕",text:"MARKET · ÇAY",board:"#ffffff",ink:"#1d5fb4"});for(const f of t.fuel){let d=-1e9;for(const[p,g]of[[0,0],[-13,-7],[13,-7],[-13,6],[13,6]]){const[x,M]=a(f.x,f.z,f.yaw,p,g);d=Math.max(d,e(x,M))}d+=.06;const u="#f4f2ec",A="#c8201c",m=[ge(28.5,1.6,18.5,0,-.8,-1,"#3b3e44"),ge(16,.55,8.2,0,5.3,1,u),ge(16.1,.2,8.3,0,5.12,1,A),...[-6.6,6.6].map(p=>Ka(.3,5.05,p,0,1,u,8)),ge(12.4,.18,1.25,0,.09,1,"#9a9da2"),...[-3.4,0,3.4].flatMap(p=>[ge(.55,1.55,.75,p,.95,1,u),ge(.57,.28,.77,p,1.86,1,A),ge(.3,.4,.79,p,1.3,1,"#1c2530")]),ge(9,3.4,5,-8.6,1.7,-5.6,u),ge(7.4,2.1,.08,-8.6,1.35,-3.08,"#22384c"),ge(9.2,.62,5.2,-8.6,3.72,-5.6,"#1d5fb4"),ge(8.2,4.3,5.6,7.6,2.15,-5.5,"#d2d5d8"),ge(4.4,3.3,.1,6.6,1.65,-2.68,"#15181c"),ge(8.4,.7,5.8,7.6,4.65,-5.5,"#f1c21b"),ge(1.75,.62,3.6,6.6,.72,-2.4,"#8a2f2a"),ge(1.5,.5,1.8,6.6,1.28,-2.6,"#20262c"),ge(1.8,.3,3,6.6,.26,-2.4,"#17181a"),...[0,1,2].map(p=>xl(new Gt(.34,.34,.22,12).translate(10.9,.11+p*.22,-2.3),"#17181a")),ge(.45,6.4,.45,-13,3.2,6.4,u),ge(2,2.5,.3,-13,5.2,6.4,A)];i.push(Ao(Yt(m),f.x,d,f.z,f.yaw)),r.push(Ao(Yt([kn(7.2,.5,0,5.3,5.13,c),kn(7.2,.5,0,5.3,-3.13,c,0,1,!0),kn(1.8,1.8,-13,5.2,6.56,c,0,on/Hi),kn(1.8,1.8,-13,5.2,6.24,c,0,on/Hi,!0),kn(5.6,.56,7.6,4.65,-2.58,l),kn(4.6,.5,-8.6,3.72,-2.98,h)]),f.x,d,f.z,f.yaw));for(const[p,g,x]of[[-6.6,1,.4],[6.6,1,.4],...[-5.2,-3.9,-2.6,-1.3,0,1.3,2.6,3.9,5.2].map(M=>[M,1,.62]),[6.6,-1.6,1.1],[-11.2,-5.6,2.3],[-8.6,-5.6,2.3],[-6,-5.6,2.3],[5.2,-5.5,2.5],[7.6,-5.7,2.5],[10,-5.5,2.5],[-13,6.4,.4]]){const[M,E]=a(f.x,f.z,f.yaw,p,g);o(M,E,x)}this.fuel.push({x:f.x,z:f.z,c:Math.cos(f.yaw),s:Math.sin(f.yaw),t:0,hint:!1}),this.pins.push({x:f.x,z:f.z,icon:"⛽",name:"Benzinlik · tamirci"})}if(i.length){const f=new Qt(Yt(i),new ce({vertexColors:!0}));f.castShadow=!0,f.receiveShadow=!0,this.group.add(f)}this.signMat=new ce({map:Kx(n),emissive:16777215,emissiveIntensity:0}),this.signMat.emissiveMap=this.signMat.map,r.length&&this.group.add(new Qt(Yt(r),this.signMat))}night(t){this.signMat.emissiveIntensity=t*.7}query(t,e,n){const i=Math.floor(t/12),r=Math.floor(e/12);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=this.grid.get((i+o)*100003+r+a);if(c)for(const l of c){const h=this.solid[l];Math.abs(h.x-t)<9&&Math.abs(h.z-e)<9&&n.push({x:h.x,z:h.z,r:h.r,solid:!0,slow:0,dmg:0})}}}update(t,e){for(const n of this.fuel){const i=e.x-n.x,r=e.z-n.z;if(Math.abs(i)>40||Math.abs(r)>40){n.hint=!1,n.t=0;continue}const o=i*n.c-r*n.s,a=i*n.s+r*n.c,c=Math.abs(o)<7.8&&a>-3&&a<5;!n.hint&&Math.abs(o)<15&&a>-3&&a<9&&(n.hint=!0,e.damage>1&&this.onToast?.(`⛽ Benzinlik · tamirci
Pompanın yanında dur: araba onarılır`,2600)),c&&e.speed<2.5&&e.damage>.5?(n.t+=t,n.t>1.1&&(n.t=0,e.damage=0,this.onRepair?.(),this.onToast?.(`🔧 Araba onarıldı
İyi yolculuklar!`,2200))):n.t=0}}}function Zx(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&r!=="color"&&s.deleteAttribute(r);const e=new K(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new ie(i,3)),s.clearGroups(),s}const je=(s,t,e,n,i,r,o)=>Zx(new Kt(s,t,e).translate(n,i,r),o),$x=["BALIK EKMEK","LOKANTA","MEYHANE","ÇAY · KAHVE","BALIKÇI","MEZE EVİ","NARGİLE","IZGARA"],ja=["#b3261e","#1d5fb4","#2f7d4a","#8a4a22","#0d6f74","#6a2a5a","#c47a12","#3a4a5c"],Le=1,ou=9;function tM(s){const t=s.ways.filter(F=>F.bridge&&F.ys&&(F.name||"").includes("Galata Köprüsü"));if(t.length<1)return null;const e=F=>{const C=F.pts.length;return F.pts[1]>F.pts[C-1]?[F.pts[0],F.pts[1],F.pts[C-2],F.pts[C-1]]:[F.pts[C-2],F.pts[C-1],F.pts[0],F.pts[1]]};let n=0,i=0,r=0,o=0;for(const F of t){const C=e(F);n+=C[0],i+=C[1],r+=C[2],o+=C[3]}n/=t.length,i/=t.length,r/=t.length,o/=t.length;const a=Math.hypot(r-n,o-i),c=(r-n)/a,l=(o-i)/a,h=-l,f=c;let d=0;for(const F of t)for(let C=0;C<F.pts.length;C+=2)d=Math.max(d,Math.abs((F.pts[C]-n)*h+(F.pts[C+1]-i)*f)+F.width/2);const u=t[0],A=[];for(let F=0;F<u.pts.length/2;F++)u.ys[F]>=Le+3.3&&A.push((u.pts[2*F]-n)*c+(u.pts[2*F+1]-i)*l);if(A.length<10)return null;const m=Math.min(...A)+4,p=Math.max(...A)-4,g=a/2,x=38,M=[],E=[],w=(F,C)=>[n+c*F+h*C,i+l*F+f*C],v=F=>{let C=Tr(pl(),F);C.index&&(C=C.toNonIndexed()),C.deleteAttribute("uv");for(const G of Object.keys(C.attributes))G!=="position"&&G!=="normal"&&G!=="color"&&C.deleteAttribute(G);return C.clearGroups(),C},I=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93"];let B=0;for(const[F,C]of[[m,g-x],[g+x,p]]){if(C-F<ou*2)continue;{const X=d+3.3,Y=(F+C)/2,[J,tt]=w(Y,0),rt=je(C-F+1,.3,2*X,0,Le-.15,0,"#8f8b82");rt.rotateY(Math.atan2(c,l)-Math.PI/2).translate(J,0,tt),M.push(rt);const W=je(C-F+1.4,.5,.5,0,Le-.4,0,"#6f6b63");for(const et of[-1,1]){const[ot,ht]=w(Y,et*X);M.push(W.clone().rotateY(Math.atan2(c,l)-Math.PI/2).translate(ot,0,ht))}}const G=Math.floor((C-F)/ou),O=(C-F)/G;for(let X=0;X<G;X++)for(const Y of[-1,1]){const J=F+O*(X+.5),[tt,rt]=w(J,Y*d),W=Math.atan2(h*Y,f*Y),et=(B++*5+(Y>0?0:3))%8,ot=O-.6,ht=et%2?"#f2efe6":ja[et],nt=[je(ot,2.3,6,0,Le+1.15,-3.5,"#e9e2d0"),je(ot-.9,.5,.1,0,Le+.25,-.46,"#d9d2bd"),je(ot-.9,1.25,.06,0,Le+1.12,-.47,"#1e2a36"),je(ot,.4,.14,0,Le+2,-.43,ja[et]),...[0,1,2,3,4,5].map(dt=>je(ot/6,.06,2.6,-ot/2+(dt+.5)*(ot/6),Le+1.8,.92,dt%2?ht:"#f2efe6")),je(O,.07,.07,0,Le+1,3.15,"#3a3f45"),je(O,.05,.05,0,Le+.55,3.15,"#3a3f45"),...[-O/2,0].map(dt=>je(.07,1,.07,dt,Le+.5,3.15,"#3a3f45")),je(.5,3.5,.5,-O/2,Le+1.75,-.2,"#a9a59b")];{const dt=Math.max(2,Math.round((ot-.9)/1.4));for(let j=0;j<=dt;j++)nt.push(je(.09,1.25,.1,-(ot-.9)/2+j*(ot-.9)/dt,Le+1.12,-.43,"#f2efe6"))}for(const dt of[-ot/4,ot/4])nt.push(je(.85,.05,.85,dt,Le+.74,1.7,"#f2efe6"),je(.08,.72,.08,dt,Le+.37,1.7,"#4a4d52"),je(.4,.05,.4,dt-.75,Le+.45,1.7,"#8a5a33"),je(.4,.05,.4,dt+.75,Le+.45,1.7,"#8a5a33")),(B+(dt>0?1:0))%3&&nt.push(v(I[(B+(dt>0?2:0))%I.length]).rotateY(dt>0?-Math.PI/2:Math.PI/2).translate(dt+(dt>0?.75:-.75),Le-.05,1.7));M.push(Yt(nt).rotateY(W).translate(tt,0,rt));const xt=new ze(Math.min(6,ot-1.2),.34).translate(0,Le+2,-.35),gt=xt.attributes.uv;for(let dt=0;dt<gt.count;dt++)gt.setY(dt,1-(et+1-gt.getY(dt))/8);E.push(xt.toNonIndexed().rotateY(W).translate(tt,0,rt))}}if(!M.length)return null;const _=document.createElement("canvas");_.width=512,_.height=320;const y=_.getContext("2d");y.textAlign="center",y.textBaseline="middle",y.font='800 28px system-ui, "Segoe UI", Arial, sans-serif',$x.forEach((F,C)=>{y.fillStyle=ja[C],y.fillRect(0,C*40,512,40),y.fillStyle="#fff6dc",y.fillText(F,256,C*40+21,490)});const b=new _n(_);b.colorSpace=be,b.anisotropy=4;const S=new ce({map:b,emissive:16777215,emissiveIntensity:0});S.emissiveMap=b;const D=new ve,k=new Qt(Yt(M),jo());return k.castShadow=!0,k.receiveShadow=!0,D.add(k,new Qt(Yt(E),S)),{group:D,night:F=>{S.emissiveIntensity=F*.8}}}function eM(s){const t=document.createElement("canvas");t.width=t.height=s;const e=t.getContext("2d"),n=e.createImageData(s,s),i=new Float32Array(s*s);for(let o=0;o<4;o++){const a=4<<o,c=1/(o+1),l=[];for(let h=0;h<(a+1)*(a+1);h++)l.push(Math.random());for(let h=0;h<s;h++)for(let f=0;f<s;f++){const d=f/s*a,u=h/s*a,A=Math.floor(d),m=Math.floor(u),p=d-A,g=u-m,x=l[m*(a+1)+A],M=l[m*(a+1)+(A+1)%a],E=l[(m+1)%a*(a+1)+A],w=l[(m+1)%a*(a+1)+(A+1)%a],v=I=>I*I*(3-2*I);i[h*s+f]+=(x*(1-v(p))+M*v(p))*(1-v(g))*c+(E*(1-v(p))+w*v(p))*v(g)*c}}for(let o=0;o<s;o++)for(let a=0;a<s;a++){const c=i[o*s+(a+1)%s]-i[o*s+(a-1+s)%s],l=i[(o+1)%s*s+a]-i[(o-1+s)%s*s+a],h=(o*s+a)*4;n.data[h]=128+c*160,n.data[h+1]=128+l*160,n.data[h+2]=255,n.data[h+3]=255}e.putImageData(n,0,0);const r=new _n(t);return r.wrapS=r.wrapT=Ns,r}class nM{constructor(t){this.tex=eM(t?128:256),this.tex.repeat.set(160,160),this.mat=new y1({color:"#3f8ba3",specular:"#cfd8dc",shininess:170,normalMap:this.tex,normalScale:new At(.5,.5),transparent:!0,opacity:.94}),this.mesh=new Qt(new ze(16e3,16e3).rotateX(-Math.PI/2),this.mat),this.mesh.position.y=0,this.mesh.receiveShadow=!1,this.mesh.renderOrder=1,this.mesh.name="sea"}update(t,e,n){this.mesh.position.set(Math.round(n.x/100)*100,0,Math.round(n.z/100)*100),this.tex.offset.set(t*.004%1+this.mesh.position.x/100,t*.0025%1+this.mesh.position.z/100);const i=new K("#3f8ba3"),r=new K("#081320");this.mat.color.copy(i).lerp(r,e.night).lerp(new K("#4d5d66"),Math.max(0,e.fogAmt*.5)),this.mat.specular.setScalar((.24*(1-e.night)+.22*e.night)*(1-e.rainAmt*.5)),this.mat.normalScale.setScalar(.5+e.rainAmt*.4)}}const oi="#0c1420";function Fn(s,t,e,n,i,r=.3){const o=new ss,a=t*(.5-r);return o.moveTo(-s,-t*.45),o.lineTo(-s,a),o.quadraticCurveTo(-s,t*.42,0,t*.5),o.quadraticCurveTo(s,t*.42,s,a),o.lineTo(s,-t*.45),o.quadraticCurveTo(s*.9,-t*.5,0,-t*.5),o.quadraticCurveTo(-s*.9,-t*.5,-s,-t*.45),He(gl(new Ys(o,{depth:n,bevelEnabled:!1,curveSegments:5}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,e,0)),i)}const Ce=(s,t,e,n,i,r,o=0)=>He(new Kt(s,t,e).translate(o,n,i),r),Sr=(s,t,e,n,i,r=0)=>He(new Gt(s,s,t,6).translate(r,e,n),i);function au(s,t){const e=new re,[n,i,r]=s;return e.setAttribute("position",new Wt([.02,n[0],n[1],.02,i[0],i[1],.02,r[0],r[1],-.02,n[0],n[1],-.02,r[0],r[1],-.02,i[0],i[1]],3)),e.computeVertexNormals(),He(e,t)}function iM(){return Yt([Fn(1.3,7.5,-.35,.75,"#f2efe6"),Fn(1.36,7.6,.4,.22,"#2b6ea8"),Ce(1.5,1.15,1.7,1.15,-1.4,"#f2efe6"),Ce(1.54,.4,1.3,1.35,-1.35,oi),Ce(1.7,.08,1.9,1.76,-1.4,"#d7d2c4"),Sr(.04,2.6,2,.9,"#6b5a48"),Ce(.9,.3,1.1,.75,1.6,"#c9772e")])}function sM(){return Yt([Fn(1.45,9,-.3,.8,"#f1c21b",.38),Fn(1.5,9.1,.5,.18,"#1b1b1d",.38),Ce(2.2,.9,3.6,1.1,-.8,"#f4f1e8"),Ce(2.24,.42,3.2,1.2,-.8,oi),Ce(2.3,.08,3.8,1.6,-.8,"#f1c21b"),Ce(1.9,.5,.08,1.1,1.05,oi)])}function rM(){const s=[Fn(2.9,22,-.5,1,"#1d2733"),Fn(3,22.2,.5,1,"#f4f1ea"),Fn(3.03,22.3,.95,.18,"#b3261e"),Ce(5.2,1.9,13,2.45,-1.5,"#f4f1ea"),Ce(5.26,.8,12,2.6,-1.5,oi),Ce(5.6,.12,14,3.46,-1.5,"#d9d5c8"),Ce(5.4,.1,11,5.4,-2,"#b3261e"),Ce(2.4,1.5,2.4,4.25,3.6,"#f4f1ea"),Ce(2.44,.6,2,4.4,3.7,oi)];for(const t of[-2.6,2.6])for(const e of[-7,-3.5,0,3])s.push(Sr(.05,1.9,4.45,e,"#d9d5c8",t));return Yt(s)}function oM(){return Yt([Fn(1.5,11,-.3,.9,"#f6f4ee",.4),Fn(1.54,11.1,.6,.12,"#1f3f66",.4),Ce(1.7,.5,3.4,.95,-.6,"#f6f4ee"),Ce(1.74,.2,2.8,1,-.6,oi),Sr(.07,13,7.1,.9,"#c8c8c4"),Ce(.08,.08,4.6,1.9,-1.4,"#c8c8c4"),au([[2,.8],[13.3,.8],[2,-3.6]],"#f7f5ef"),au([[1.4,1.1],[11.5,1],[1.2,5.2]],"#efeee6")])}function cu(s){const t=r=>{const o=Math.sin(r*91.7+s*13.3)*43758.5;return o-Math.floor(o)},e=[Fn(8,110,-1.2,2.2,"#7a1f1c",.16),Fn(8.1,110.4,1,3.6,s%2?"#1f2a38":"#22262b",.16),Ce(15.6,.3,96,4.75,-3,"#5d6166"),Ce(13,11,9,10.3,-44,"#f0eee8"),Ce(13.1,.8,8,13.6,-44,oi),Ce(13.1,.8,8,11.2,-44,oi),Ce(13.1,.8,8,8.8,-44,oi),Ce(17,.5,5,15.9,-43,"#f0eee8"),Sr(1.4,4.5,18,-47,s%2?"#c9772e":"#1d5fb4"),Sr(.12,9,9.4,46,"#d9d5c8")],n=["#b3402a","#2f6f9f","#3f8f5a","#d8a531","#8a8f96","#a34d7a","#d9d5c8"];let i=0;for(let r=-32;r<=38;r+=6.6)for(const o of[-5.4,-1.8,1.8,5.4]){const a=1+Math.floor(t(i++)*3.4);for(let c=0;c<a;c++)e.push(Ce(3.3,2.5,6.1,6.2+c*2.55,r,n[Math.floor(t(i++*3+c)*n.length)],o))}return Yt(e)}class aM{constructor(t,e,n,i){this.nav=e,this.group=new ve,this.boats=[],this.near=new Uint8Array(0),this.edges=[],this.anch=[],this.M=new $t,this.q=new $e,this.e=new qe,this.P=new N,this.S=new N(1,1,1);const{ok:r,nx:o,nz:a}=e,c=jo(),l=vf();let h=r;for(let S=0;S<2;S++){const D=new Uint8Array(o*a);for(let k=1;k<a-1;k++)for(let F=1;F<o-1;F++){let C=h[k*o+F];for(let G=-1;G<=1&&C;G++)for(let O=-1;O<=1;O++)if(!h[(k+G)*o+F+O]){C=0;break}D[k*o+F]=C}h=D}this.wide=h;const f=new Int32Array(o*a).fill(-1),d=[];for(let S=0;S<o*a;S++){if(!r[S]||f[S]>=0)continue;const D=d.length;let k=0;const F=[S];f[S]=D;for(let C=0;C<F.length;C++){const G=F[C];k++;const O=G%o,X=G/o|0;for(const[Y,J]of[[1,0],[-1,0],[0,1],[0,-1]]){const tt=O+Y,rt=X+J;if(tt<0||rt<0||tt>=o||rt>=a)continue;const W=rt*o+tt;r[W]&&f[W]<0&&(f[W]=D,F.push(W))}}d.push(k)}const u=d.indexOf(Math.max(...d,0)),A=[],m=[];for(let S=0;S<o*a;S++)r[S]&&(f[S]===u?A.push(S):d[f[S]]>60&&m.push(S));for(let S=0;S<o*a;S++){const D=S%o,k=S/o|0;h[S]&&f[S]===u&&(D<3||k<3||D>o-4||k>a-4)&&this.edges.push(S)}if(!A.length){this.anchored=new fe(new re,c,1),this.anchored.count=0;return}const p={fish:{geom:iM(),v:2.4,turn:.9,len:7.5,bob:.1,wake:[3,12,-9],wide:!1,heel:0},taxi:{geom:sM(),v:11,turn:1.3,len:9,bob:.12,wake:[5,30,-19],wide:!1,heel:0},tour:{geom:rM(),v:5,turn:.7,len:22,bob:.1,wake:[9,40,-30],wide:!1,heel:0},sail:{geom:oM(),v:3.2,turn:.6,len:11,bob:.1,wake:[3,14,-12],wide:!1,heel:.12},cargo0:{geom:cu(0),v:5.5,turn:.22,len:110,bob:.03,wake:[22,120,-112],wide:!0,heel:0},cargo1:{geom:cu(1),v:5,turn:.22,len:110,bob:.03,wake:[22,120,-112],wide:!0,heel:0}};{const S=new Int16Array(o*a).fill(-1),D=[];for(let F=0;F<o*a;F++)r[F]||(S[F]=0,D.push(F));for(let F=0;F<D.length;F++){const C=D[F],G=C%o,O=C/o|0;if(!(S[C]>=15))for(const[X,Y]of[[1,0],[-1,0],[0,1],[0,-1]]){const J=G+X,tt=O+Y;if(J<0||tt<0||J>=o||tt>=a)continue;const rt=tt*o+J;S[rt]<0&&(S[rt]=S[C]+1,D.push(rt))}}const k=F=>{const C=F%o,G=F/o|0;for(let O=0;O<8;O++){const X=e.x0+(C+.5)*e.ST+Math.cos(O*.785)*520,Y=e.z0+(G+.5)*e.ST+Math.sin(O*.785)*520;if(t.kindAt(X,Y)!==ji&&X>t.bounds[0]+60&&X<t.bounds[2]-60&&Y>t.bounds[1]+60&&Y<t.bounds[3]-60)return!0}return!1};this.near=new Uint8Array(o*a);for(const F of A)S[F]>0&&S[F]<=15&&k(F)&&(this.near[F]=1)}const g=A.filter(S=>this.near[S]),x=g.length>30?g:A,M=S=>S[Math.floor(Math.random()*S.length)],E=(S,D,k=!1)=>{const F=new ve,C=new Qt(S.geom,c);if(C.castShadow=S.len>15,F.add(C),S.wake){const O=new Qt(new ze(S.wake[0],S.wake[1]).rotateX(-Math.PI/2).translate(0,.08,S.wake[2]),l);O.renderOrder=2,F.add(O)}const G={k:S,path:[],cum:[],len:0,s:0,v:S.v,obj:F,ph:Math.random()*6,end:D,edge:k};if(this.route(G)){G.s=Math.random()*G.len*.8;{const O=this.at(G);F.position.set(O[0],.1,O[1]),F.rotation.y=O[2]}this.group.add(F),this.boats.push(G)}},w=S=>Math.max(1,Math.round(S*i));for(let S=0;S<w(5);S++)E(p.fish,M(x));for(let S=0;S<w(4);S++)E(p.taxi,M(x));for(let S=0;S<w(3);S++)E(p.tour,M(x));for(let S=0;S<w(4);S++)E(p.sail,M(x));m.length&&(E(p.fish,M(m)),E(p.taxi,M(m)),E(p.fish,M(m))),this.edges.length>4&&(E(p.cargo0,M(this.edges),!0),E(p.cargo1,M(this.edges),!0));const[v,I,B,_]=t.bounds,y=(S,D)=>t.kindAt(S,D)===ji;for(let S=0;S<6e3&&this.anch.length<Math.round(30*i);S++){const D=v+Math.random()*(B-v),k=I+Math.random()*(_-I);if(!y(D,k))continue;let F=!0,C=!1;for(let G=0;G<8;G++){const O=Math.cos(G*.785),X=Math.sin(G*.785);if(!y(D+O*18,k+X*18)||!y(D+O*32,k+X*32)){F=!1;break}y(D+O*85,k+X*85)||(C=!0)}!F||!C||n.some(G=>Math.hypot(G.x-D,G.z-k)<150)||this.anch.some(G=>Math.hypot(G[0]-D,G[1]-k)<45)||this.anch.push([D,k,Math.random()*6.28,Math.random()*6])}this.anchored=new fe(p.fish.geom,c,Math.max(1,this.anch.length)),this.anchored.count=this.anch.length,this.anchored.frustumCulled=!1;const b=["#ffffff","#ffe9e2","#e6f1ff","#eaf7e6","#fff4d8"];this.anch.forEach((S,D)=>this.anchored.setColorAt(D,new K(b[D%b.length]))),this.group.add(this.anchored)}route(t){const{nx:e,nz:n,x0:i,z0:r,ST:o}=this.nav,a=t.k.wide?this.wide:this.nav.ok;let c=t.end;if(t.edge&&t.len>0)for(let p=0;p<30;p++){const g=this.edges[Math.floor(Math.random()*this.edges.length)];if(Math.hypot(g%e-c%e,(g/e|0)-(c/e|0))>40){c=g;break}}if(!a[c])return!1;const l=new Int32Array(e*n).fill(-2),h=new Int32Array(e*n);l[c]=-1;const f=[c];for(let p=0;p<f.length;p++){const g=f[p],x=g%e,M=g/e|0;for(const[E,w]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const v=x+E,I=M+w;if(v<0||I<0||v>=e||I>=n)continue;const B=I*e+v;!a[B]||l[B]!==-2||(l[B]=g,h[B]=h[g]+1,f.push(B))}}let d=t.edge?this.edges.filter(p=>l[p]!==-2&&h[p]>40):f.filter(p=>h[p]>14&&this.near[p]);if(!d.length&&!t.edge&&(d=f.filter(p=>h[p]>14)),!d.length){if(f.length<8)return!1;d=f.slice(Math.floor(f.length*.7))}const u=d[Math.floor(Math.random()*d.length)];let A=[];for(let p=u;p>=0;p=l[p])A.push([i+(p%e+.5)*o,r+((p/e|0)+.5)*o]);if(A.reverse(),A.length<2)return!1;t.len>0&&!t.edge&&(A[0]=[t.obj.position.x,t.obj.position.z]);for(let p=0;p<3;p++){const g=[A[0]];for(let x=0;x<A.length-1;x++){const M=A[x],E=A[x+1];g.push([M[0]*.75+E[0]*.25,M[1]*.75+E[1]*.25],[M[0]*.25+E[0]*.75,M[1]*.25+E[1]*.75])}g.push(A[A.length-1]),A=g}const m=[0];for(let p=1;p<A.length;p++)m.push(m[p-1]+Math.hypot(A[p][0]-A[p-1][0],A[p][1]-A[p-1][1]));return t.path=A.flat(),t.cum=m,t.len=m[m.length-1],t.s=0,t.end=u,t.len>1}at(t){let e=0,n=t.cum.length-1;for(;e<n;){const h=e+n+1>>1;t.cum[h]<=t.s?e=h:n=h-1}const i=Math.min(e,t.cum.length-2),r=(t.s-t.cum[i])/(t.cum[i+1]-t.cum[i]||1),o=t.path[2*i],a=t.path[2*i+1],c=t.path[2*i+2],l=t.path[2*i+3];return[o+(c-o)*r,a+(l-a)*r,Math.atan2(c-o,l-a)]}update(t,e,n){for(const i of this.boats){const r=i.obj,o=i.k,a=Math.sin(r.rotation.y),c=Math.cos(r.rotation.y);let l=o.v;const h=(A,m,p)=>{const g=A-r.position.x,x=m-r.position.z,M=g*a+x*c;M>0&&M<o.len*1.2+p+30&&Math.abs(g*c-x*a)<p+8&&(l=Math.min(l,o.v*.15))};if(!o.wide){for(const A of this.boats)A!==i&&A.k.len>=o.len&&h(A.obj.position.x,A.obj.position.z,A.k.len*.5);for(const A of n)h(A.position.x,A.position.z,18)}if(i.v+=(l-i.v)*Math.min(1,t*.8),i.s+=i.v*t,i.s>=i.len){const A=i.edge;if(this.route(i)||(i.s=0),A){const m=this.at(i);r.position.set(m[0],.1,m[1]),r.rotation.y=m[2]}}const f=this.at(i);r.position.set(f[0],.1+Math.sin(e*1.1+i.ph)*o.bob,f[1]);let d=f[2]-r.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));const u=d*Math.min(1,t*o.turn);r.rotation.y+=u,r.rotation.z=Math.sin(e*.9+i.ph)*(o.len>50?.004:.03)+(o.turn>1?-u/Math.max(t,.001)*.25:0)+o.heel,r.rotation.x=Math.sin(e*1.3+i.ph*2)*(o.len>50?.002:.015)-(o.turn>1?.03*i.v/o.v:0),r.children[1]&&(r.children[1].visible=i.v>o.v*.3)}for(let i=0;i<this.anch.length;i++){const r=this.anch[i];this.e.set(Math.sin(e*1.2+r[3])*.03,r[2]+Math.sin(e*.13+r[3])*.25,Math.sin(e*.9+r[3]*2)*.05,"YXZ"),this.q.setFromEuler(this.e),this.P.set(r[0],.05+Math.sin(e*1.1+r[3])*.08,r[1]),this.M.compose(this.P,this.q,this.S),this.anchored.setMatrixAt(i,this.M)}this.anchored.instanceMatrix.needsUpdate=!0}get count(){return this.boats.length+this.anch.length}}function Te(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new K(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new ie(i,3)),s.clearGroups(),s}const Ot=(s,t,e,n,i,r,o)=>Te(new Kt(s,t,e).translate(n,i,r),o),Se=(s,t,e,n,i,r=0)=>Te(new Gt(s,s,t,6).translate(e,r+t/2,n),i),po=(s,t,e,n,i,r=0)=>Te(new Gt(s,s,.03,t).rotateY(r).rotateX(Math.PI/2).translate(0,e,n),i),xn=s=>Yt(s),Vi=(s,t,e,n,i,r=1)=>Te(new Wi(s,0).scale(1,r,1).translate(t,e,n),i),Ts=(s,t,e,n,i=0)=>{let r=Tr(ml(t),s);r.index&&(r=r.toNonIndexed()),r.deleteAttribute("uv");for(const o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&o!=="color"&&r.deleteAttribute(o);return r.clearGroups(),r.rotateY(i).translate(e,0,n)},yf=(s,t,e,n,i,r=6)=>Array.from({length:r},(o,a)=>Ot(s/r,.05,t,-s/2+(a+.5)*(s/r),e,.1,a%2?n:i)),cM=[["#2f7d4a","#f2efe6"],["#2f6f9f","#f2efe6"],["#b3261e","#f2efe6"],["#d8a23a","#f2efe6"]];function lM(s){const[t,e]=cM[s],n=[Ot(2.3,.08,1,0,.86,0,"#8a5a33"),Ot(2.3,.5,.04,0,.58,.5,t),...[[-1.1,-.45],[1.1,-.45],[-1.1,.45],[1.1,.45]].map(([i,r])=>Se(.035,.84,i,r,"#5a4632")),...[[-1.15,-.55],[1.15,-.55],[-1.15,.75],[1.15,.75]].map(([i,r])=>Se(.03,2.3,i,r,"#4a4d52")),...yf(2.5,1.6,2.32,t,e),Ts(["#c0392b","#2e6f9e","#3d8b5f","#6a4c93"][s],"#30343c",.5,-.85)];if(s===0){const i=["#e8891c","#c8302a","#6aa53a","#f0c330"];for(let r=0;r<4;r++){const o=-.84+r*.56;n.push(Ot(.5,.16,.78,o,.98,0,"#b08a5a"));for(let a=0;a<6;a++)n.push(Vi(.1,o-.12+a%2*.24,1.1+(a>3?.1:0),-.24+a%3*.24,i[r]))}}else if(s===1){n.push(Ot(2.1,.1,.84,0,.95,0,"#dfeef5"));for(let i=0;i<9;i++)n.push(Ot(.36,.05,.1,-.8+i%5*.4,1.03,-.2+Math.floor(i/5)*.34,i%3?"#9aa7b0":"#d58b84"));n.push(Vi(.07,.9,1.06,.3,"#f0c330"),Vi(.07,-.95,1.06,.28,"#f0c330"))}else if(s===2){const i=["#c8302a","#e0a020","#8a4a22","#d0652a","#6a8a2a","#e8c9a0"];for(let r=0;r<6;r++)n.push(Te(new Ji(.16,.3,8).translate(-.9+r*.36,1.05,.18),i[r]),Ot(.3,.1,.3,-.9+r*.36,.95,-.25,r%2?"#e9a6b8":"#f3ead8"))}else{const i=["#c8302a","#2f6f9f","#e0a020","#3d8b5f","#6a4c93","#f2efe6"];for(let r=0;r<6;r++)n.push(Ot(.3,.62,.02,-.9+r*.36,1.95,.84,i[r]));for(let r=0;r<5;r++)n.push(Te(new Gt(.09,.09,.03,10).rotateX(Math.PI/2).translate(-.8+r*.4,1.02,.3),"#1d5fb4"),Vi(.1,-.8+r*.4,1,-.15,r%2?"#d8a23a":"#b3261e",.7))}return xn(n)}function hM(s){const t=[],e=(i,r)=>Te(new Gt(.26,.26,.06,12).rotateX(Math.PI/2).translate(i,.26,r),"#2a2c30"),n=i=>[Se(.025,2.3,0,-.1,"#4a4d52"),Te(new Ji(1.05,.36,8).translate(0,2.42,-.1),i)];if(s===0){t.push(Ot(1.15,.5,.72,0,.78,0,"#a8281e"),Ot(1.2,.05,.78,0,1.05,0,"#3a3d42"),e(-.45,.4),e(.45,.4),e(-.45,-.4),e(.45,-.4),Te(new Gt(.2,.16,.22,8).translate(.32,1.18,0),"#2a2c30"),...n("#b3261e"));for(let i=0;i<9;i++)t.push(Vi(.05,-.38+i%3*.12,1.11+(i>5?.05:0),-.14+Math.floor(i/3)*.12,i%2?"#5a3a22":"#7a4a26"));t.push(Ts("#e9e4d2","#4a5568",0,-.8))}else if(s===1){t.push(Ot(1.2,.5,.74,0,.78,0,"#f1c21b"),Ot(1.25,.05,.8,0,1.05,0,"#f6f4ee"),Ot(.7,.4,.6,-.2,1.28,0,"#cfe3ea"),e(-.45,.4),e(.45,.4),e(-.45,-.4),e(.45,-.4),Te(new Gt(.17,.17,.26,10).translate(.38,1.2,0),"#9aa0a6"),...n("#f0c330"));for(let i=0;i<5;i++)t.push(Te(new Gt(.035,.03,.2,6).rotateZ(Math.PI/2).translate(-.2,1.14+i%2*.07,-.2+i*.1),"#f0c330"));t.push(Ts("#f1ede4","#30343c",0,-.8))}else if(s===2){t.push(Se(.02,.95,-.3,-.25,"#4a4d52"),Se(.02,.95,.3,-.25,"#4a4d52"),Se(.02,.95,-.3,.25,"#4a4d52"),Se(.02,.95,.3,.25,"#4a4d52"),Te(new Gt(.48,.48,.06,14).translate(0,.98,0),"#b8bcc0"));for(let i=0;i<14;i++){const r=i*.45,o=.12+i%3*.12;t.push(Vi(.05,Math.cos(r)*o,1.04,Math.sin(r)*o,"#1b1d22",.6))}for(let i=0;i<3;i++)t.push(Vi(.045,Math.cos(i*2.1)*.38,1.05,Math.sin(i*2.1)*.38,"#f0c330"));t.push(Ts("#2e6f9e","#30343c",0,-.62))}else{t.push(Ot(1.5,.95,.62,0,.48,0,"#8a5a33"),Ot(1.6,.05,.72,0,.98,0,"#5a4632"),Te(new Gt(.15,.17,.36,10).translate(-.4,1.18,0),"#c9a24a"),Te(new Gt(.08,.1,.16,8).translate(-.4,1.44,0),"#e8e2d2"),...yf(1.9,1.3,2.2,"#b3261e","#f2efe6",5),Se(.03,2.2,-.9,-.5,"#4a4d52"),Se(.03,2.2,.9,-.5,"#4a4d52"),Se(.03,2.2,-.9,.7,"#4a4d52"),Se(.03,2.2,.9,.7,"#4a4d52"));for(let i=0;i<5;i++)t.push(Te(new Gt(.028,.02,.08,6).translate(.05+i*.13,1.05,.12),"#9c2a1c"));for(const i of[-.6,.6])t.push(Te(new Gt(.17,.17,.42,8).translate(i,.21,1.05),"#6a4c2a"));t.push(Ts("#3d8b5f","#30343c",.3,-.75))}return xn(t)}const uM=[[["#c0392b","#30343c",-1.2,.15,.3]],[["#2e6f9e","#4a5568",.9,.2,-.2],["#e9e4d2","#30343c",1.5,.35,.4]],[["#3d8b5f","#30343c",-.3,.3,0],["#d8a23a","#4a5568",.5,.1,.5],["#6a4c93","#30343c",2.9,.4,-.6]]],Fi={bin:()=>xn([Se(.035,1,0,0,"#3b3d40"),Ot(.36,.5,.28,0,.82,.12,"#4d6b58"),Ot(.38,.05,.3,0,1.09,.12,"#33473b"),Ot(.2,.06,.01,0,.98,.265,"#1d2a22")]),shelter:()=>xn([Ot(4.3,.1,1.7,0,2.55,0,"#3a3f45"),Ot(4.3,.22,.12,0,2.42,.8,"#c8302a"),Ot(4,1.75,.05,0,1.45,-.78,"#a9c7d2"),Ot(.05,1.75,1.3,-2,1.45,-.1,"#a9c7d2"),Se(.05,2.5,-2.05,-.78,"#3a3f45"),Se(.05,2.5,2.05,-.78,"#3a3f45"),Se(.05,2.5,-2.05,.6,"#3a3f45"),Se(.05,2.5,2.05,.6,"#3a3f45"),Ot(2.6,.07,.42,-.4,.5,-.5,"#8a5a33"),Ot(.06,.5,.36,-1.5,.25,-.5,"#3a3f45"),Ot(.06,.5,.36,.7,.25,-.5,"#3a3f45"),Se(.04,2.9,2.6,.5,"#8d9399"),Ot(.5,.5,.05,2.6,2.65,.5,"#1d5fb4"),Ot(.24,.3,.06,2.6,2.65,.5,"#f3f1ea"),Ot(.5,.22,.05,2.6,2.24,.5,"#f3f1ea")]),bench:()=>xn([Ot(1.8,.07,.5,0,.46,0,"#8a5a33"),Ot(1.8,.42,.06,0,.78,-.24,"#8a5a33"),Ot(.07,.46,.5,-.8,.23,0,"#2f3134"),Ot(.07,.46,.5,.8,.23,0,"#2f3134"),Ot(.07,.5,.07,-.8,.72,-.24,"#2f3134"),Ot(.07,.5,.07,.8,.72,-.24,"#2f3134")]),planter:()=>xn([Ot(.9,.5,.9,0,.25,0,"#b8b2a6"),Ot(.96,.07,.96,0,.5,0,"#a39c8e"),Te(new Wi(.46,1).scale(1,.75,1).translate(0,.82,0),"#4d7d3a"),...[[.2,1.1,.15,"#e2476b"],[-.22,1.05,-.1,"#f0c330"],[.05,1.14,-.25,"#f2f0ea"],[-.1,1.08,.28,"#e2476b"],[.3,.98,-.2,"#f0c330"],[-.3,.96,.18,"#f2f0ea"]].map(([s,t,e,n])=>Te(new Wi(.09,0).translate(s,t,e),n))]),board:()=>xn([Se(.05,.9,-.45,0,"#3a3f45"),Se(.05,.9,.45,0,"#3a3f45"),Ot(1.36,1.96,.16,0,1.88,0,"#2f3134")]),kiosk:()=>xn([Ot(2.6,2.3,2,0,1.15,0,"#ffffff"),Ot(2.9,.14,2.5,0,2.38,.15,"#c8302a"),Ot(2,.9,.05,0,1.55,1,"#1c2530"),Ot(2.3,.08,.5,0,1.05,1.2,"#d9d5c8"),Ot(2.4,.38,.06,0,2.12,1.02,"#f1c21b"),Ot(.5,.9,.4,-1.75,.45,.7,"#c8302a"),Ot(.5,.5,.4,1.75,.25,.6,"#2f6f9f")]),sign0:()=>xn([Se(.03,2.5,0,0,"#8d9399"),po(.34,8,2.25,.03,"#c8201c",Math.PI/8),Ot(.4,.1,.02,0,2.25,.055,"#f6f4ee")]),sign1:()=>xn([Se(.03,2.5,0,0,"#8d9399"),po(.33,16,2.25,.03,"#c8201c"),po(.25,16,2.25,.045,"#f6f4ee"),Ot(.09,.2,.02,-.08,2.25,.065,"#15171a"),Ot(.13,.2,.02,.07,2.25,.065,"#15171a"),Ot(.05,.1,.022,.07,2.25,.066,"#f6f4ee")]),sign2:()=>xn([Se(.03,2.5,0,0,"#8d9399"),po(.32,16,2.25,.03,"#1d5fb4"),Ot(.08,.3,.02,0,2.2,.055,"#f6f4ee"),Te(new Gt(.13,.13,.02,3).rotateX(Math.PI/2).rotateZ(Math.PI).translate(0,2.4,.055),"#f6f4ee")]),sign3:()=>xn([Se(.03,2.5,0,0,"#8d9399"),Ot(.6,.6,.03,0,2.2,.03,"#1d5fb4"),Te(new Gt(.26,.26,.02,3).rotateX(Math.PI/2).translate(0,2.17,.05),"#f6f4ee"),Ot(.06,.2,.022,0,2.15,.062,"#15171a"),Te(new Wi(.045,0).translate(0,2.3,.06),"#15171a")])};function fM(){const s=document.createElement("canvas");s.width=1024,s.height=384;const t=s.getContext("2d");[["#0e4c7a","#ffffff","BOĞAZ","TURU","her gün 10.00"],["#b3261e","#fff3d6","TAZE","ÇAY","demlikte"],["#f1c21b","#2a1b10","LOKUM","BAKLAVA","1890’dan beri"],["#1f6b4a","#f6f4ee","KONSER","CUMARTESİ","sahilde 21.00"]].forEach(([i,r,o,a,c],l)=>{const h=l*256;t.fillStyle=i,t.fillRect(h,0,256,384),t.fillStyle="rgba(255,255,255,0.10)",t.beginPath(),t.arc(h+200,70,120,0,7),t.fill(),t.beginPath(),t.arc(h+40,340,90,0,7),t.fill(),t.fillStyle=r,t.textAlign="center",t.font="800 54px system-ui, sans-serif",t.fillText(o,h+128,150,230),t.fillText(a,h+128,215,230),t.font="500 26px system-ui, sans-serif",t.fillText(c,h+128,280,230),t.fillRect(h+78,300,100,5)});const n=new _n(s);return n.colorSpace=be,n.anisotropy=4,n}function AM(s){const t=e=>{const n=new ze(1.24,1.84);e&&n.rotateY(Math.PI),n.translate(0,1.88,e?-.085:.085);const i=n.attributes.uv;for(let r=0;r<i.count;r++)i.setX(r,(s+i.getX(r))/4);return n};return Yt([t(!1),t(!0)])}const dM=["#efe6d2","#d6e3ec"].map(s=>new K(s)),pM={0:[.3,!1,.05,1.5,[0]],1:[.8,!0,0,0,[-1.5,0,1.5]],2:[.5,!1,.16,4,[-.5,.5]],3:[.55,!1,.22,5,[0]],4:[.3,!0,0,0,[-.45,.45]],5:[1.2,!0,0,0,[-.6,.6]],6:[.2,!1,.04,2,[0]],7:[.8,!1,.2,4,[-.6,.6]],8:[.6,!1,.14,3,[0]]};class mM{constructor(t,e,n){this.items=t,this.heightAt=e,this.radius=n,this.group=new ve,this.down=new Map,this.anim=0,this.cgrid=new Map,this.qa=new $e,this.ax=new N,this.onKnock=null,this.cells=new Map,this.last=new At(1e9,1e9),this.mesh={},this.m4=new $t,this.q=new $e,this.P=new N,this.S=new N(1,1,1),this.up=new N(0,1,0);for(let a=0;a<t.length;a+=5){const c=Math.floor(t[a+1]/2e3)*4096+Math.floor(t[a+2]/2e3);let l=this.cells.get(c);l||this.cells.set(c,l=[]),l.push(a)}for(let a=0;a<t.length;a+=5){const c=Math.floor(t[a+1]/100)*100003+Math.floor(t[a+2]/100);let l=this.cgrid.get(c);l||this.cgrid.set(c,l=[]),l.push(a)}const i=new ce({vertexColors:!0}),r=(a,c,l,h,f=i)=>{const d=new fe(c,f,l);d.count=0,d.frustumCulled=!1,d.castShadow=h,d.receiveShadow=!0,this.group.add(d),this.mesh[a]=d},o=n>240?1:.6;r("0",Fi.bin(),Math.round(520*o),!1),r("1",Fi.shelter(),Math.round(60*o),!0),r("2",Fi.bench(),Math.round(140*o),!1),r("3",Fi.planter(),Math.round(320*o),!1),r("4",Fi.board(),Math.round(48*o),!0),r("5",Fi.kiosk(),12,!0);for(let a=0;a<4;a++)r("6"+a,Fi["sign"+a](),Math.round(110*o),!1);this.adMat=new ce({map:fM(),emissive:16777215,emissiveIntensity:0}),this.adMat.emissiveMap=this.adMat.map;for(let a=0;a<4;a++)r("a"+a,AM(a),Math.round(16*o),!1,this.adMat);for(let a=0;a<4;a++)r("7"+a,lM(a),Math.round(70*o),!0),r("8"+a,hM(a),Math.round(40*o),!0);for(let a=0;a<3;a++)r("w"+a,xn(uM[a].map(([c,l,h,f,d])=>Ts(c,l,h,f,d))),Math.round(26*o),!1)}night(t){this.adMat.emissiveIntensity=t*.75}query(t,e,n){const i=Math.floor(t/10),r=Math.floor(e/10);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=this.cgrid.get((i+o)*100003+r+a);if(c)for(const l of c){if(this.down.has(l))continue;const h=this.items[l+1]/10,f=this.items[l+2]/10;if(Math.abs(h-t)>8||Math.abs(f-e)>8)continue;const d=this.items[l],u=pM[d];if(!u)continue;const A=this.items[l+3]/100,m=Math.cos(A),p=-Math.sin(A);for(const g of u[4])n.push({x:h+m*g,z:f+p*g,r:u[0],solid:u[1],slow:u[2],dmg:u[3],hit:u[1]?void 0:(x,M,E)=>{this.down.has(l)||(this.down.set(l,{dx:x,dz:M,t:0}),this.anim++,this.onKnock?.(d,E))}})}}}tick(t,e,n){if(!this.anim)return;let i=0;for(const r of this.down.values())r.t<1&&(r.t=Math.min(1,r.t+t*2.8),r.t<1&&i++);this.anim=i,this.update(e,n,!0)}update(t,e,n=!1){if(!n&&Math.hypot(this.last.x-t,this.last.y-e)<45)return;if(!n)this.last.set(t,e);else if(this.last.x>1e8)return;t=this.last.x,e=this.last.y;const i={};for(const d in this.mesh)i[d]=0;const r=this.radius,o=Math.floor((t-r)/200),a=Math.floor((t+r)/200),c=Math.floor((e-r)/200),l=Math.floor((e+r)/200);let h;const f=(d,u,A,m,p,g)=>{const x=this.mesh[d],M=i[d];if(!(M>=x.instanceMatrix.count)){if(this.q.setFromAxisAngle(this.up,p),h){const E=1-(1-h.t)*(1-h.t);this.qa.setFromAxisAngle(this.ax.set(h.dz,0,-h.dx),1.48*E),this.q.premultiply(this.qa),A+=.12*E}this.P.set(u,A,m),this.m4.compose(this.P,this.q,this.S),x.setMatrixAt(M,this.m4),g&&x.setColorAt(M,g),i[d]=M+1}};for(let d=o;d<=a;d++)for(let u=c;u<=l;u++){const A=this.cells.get(d*4096+u);if(A)for(const m of A){const p=this.items[m+1]/10,g=this.items[m+2]/10,x=Math.hypot(p-t,g-e);if(x>r)continue;const M=this.items[m],E=this.items[m+3]/100,w=this.items[m+4];if(x>r*.6&&(M===0||M===3||M===2))continue;const v=this.heightAt(p,g)+(M===6||M===4||M===0?.1:.12);h=this.down.get(m),M===6?f("6"+w,p,v,g,E):M===4?(f("4",p,v,g,E),f("a"+w,p,v,g,E)):M===5?f("5",p,v,g,E,dM[w%2]):M===7||M===8?f(String(M)+(w&3),p,v,g,E):M===1?(f("1",p,v,g,E),h||f("w"+w%3,p,v,g,E)):f(String(M),p,v,g,E)}}for(const d in this.mesh){const u=this.mesh[d];u.count=i[d],u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)}}}const gM=3,xM=9.75;class lu{constructor(t,e,n,i={}){this.group=new ve,this.obstacles=[],this.carPos=[],this.lines=[],this.trams=[],this.onBell=null,this.blocked=null,this.light=null,this.A=new N,this.B=new N,this.M=new $t,this.q=new $e,this.e=new qe,this.S=new N(1,1,1),this.nCars=i.cars??gM,this.vmax=i.speed??9.5;const r=[];for(const c of t){const l=[];for(let A=0;A+2<c.length;A+=2){const m=Math.hypot(c[A+2]-c[A],c[A+3]-c[A+1]),p=Math.max(1,Math.round(m/4));for(let g=A===0?0:1;g<=p;g++){const x=c[A]+(c[A+2]-c[A])*g/p,M=c[A+1]+(c[A+3]-c[A+1])*g/p,E=n.H(x,M),w=e.deckAt(x,M,E+6);l.push(x,(w!==null&&w>E+.8?w:Math.max(E,.4))+.05,M)}}const h=l.length/3;if(h<3)continue;for(let A=0;A<2;A++)for(let m=1;m<h-1;m++)l[3*m+1]=(l[3*m-2]+2*l[3*m+1]+l[3*m+4])/4;const f=new Float32Array(l),d=new Float32Array(h);for(let A=1;A<h;A++)d[A]=d[A-1]+Math.hypot(f[3*A]-f[3*A-3],f[3*A+2]-f[3*A-1]);const u={p:f,cum:d,len:d[h-1]};this.lines.push(u);for(let A=0;A<h-1;A++){const m=f[3*A],p=f[3*A+1],g=f[3*A+2],x=f[3*A+3],M=f[3*A+4],E=f[3*A+5];let w=-(E-g),v=x-m;const I=Math.hypot(w,v)||1;w/=I,v/=I;for(const B of[-.72,.72]){const _=[m+w*(B-.05),p,g+v*(B-.05)],y=[m+w*(B+.05),p,g+v*(B+.05)],b=[x+w*(B-.05),M,E+v*(B-.05)],S=[x+w*(B+.05),M,E+v*(B+.05)];r.push(..._,...b,...S,..._,...S,...y)}}if(u.len>=(i.minLen??600)&&!(i.firstOnly&&this.trams.length)){const A=i.firstOnly?1:Math.max(1,Math.round(u.len/1700));for(let m=0;m<A;m++)this.trams.push({line:u,s:30+(u.len-60)*(m+.37)/A,wait:0,next:0,v:0})}}for(const c of this.trams)c.next=c.s+200+Math.random()*250;for(const c of this.lines){const l=c.p.length/3,h=c.p[3*l-3],f=c.p[3*l-1];let d=90;for(const u of this.lines){if(u===c||u.len<300)continue;const A=Math.hypot(u.p[0]-h,u.p[2]-f);A<d&&(d=A,c.next=u)}}const o=new re;o.setAttribute("position",new Wt(r,3)),o.computeVertexNormals();const a=new Qt(o,new ce({color:"#2c2e33",side:cn,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-10}));a.frustumCulled=!1,a.renderOrder=3,this.group.add(a),this.mesh=new fe(i.geom??Bx(),Ef(),Math.max(1,this.trams.length*this.nCars)),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.group.add(this.mesh)}setSignals(t,e){this.light=e;for(const n of this.lines){n.sig=[];const i=n.cum.length;for(const r of t){let o=-1,a=6;for(let u=0;u<i;u++){const A=n.p[3*u]-r.node.x;if(A>6||A<-6)continue;const m=Math.hypot(A,n.p[3*u+2]-r.node.z);m<a&&(a=m,o=u)}if(o<0)continue;const c=Math.max(0,o-2),l=Math.min(i-1,o+2);let h=n.p[3*l]-n.p[3*c],f=n.p[3*l+2]-n.p[3*c+2];const d=Math.hypot(h,f)||1;h/=d,f/=d,n.sig.push({s:n.cum[o],node:r.node.id,stop:r.stop,dx:h,dz:f})}n.sig.sort((r,o)=>r.s-o.s)}}at(t,e,n){e=Math.max(0,Math.min(t.len-.01,e));let i=0,r=t.cum.length-1;for(;i<r;){const c=i+r+1>>1;t.cum[c]<=e?i=c:r=c-1}const o=Math.min(i,t.cum.length-2),a=(e-t.cum[o])/(t.cum[o+1]-t.cum[o]||1);return n.set(t.p[3*o]+(t.p[3*o+3]-t.p[3*o])*a,t.p[3*o+1]+(t.p[3*o+4]-t.p[3*o+1])*a,t.p[3*o+2]+(t.p[3*o+5]-t.p[3*o+2])*a)}update(t,e,n){let i=0;this.obstacles.length=0,this.carPos.length=0;for(const r of this.trams){const o=this.at(r.line,r.s,this.A),a=Math.hypot(o.x-e,o.z-n);if(r.wait>0)r.wait-=t,r.v=0,r.wait<=0&&a<170&&this.onBell?.(a);else{if(r.v+=Math.sign(this.vmax-r.v)*Math.min(Math.abs(this.vmax-r.v),1.2*t),r.next-r.s<30&&(r.v=Math.min(r.v,Math.max(.6,Math.sqrt(2*Math.max(0,r.next-r.s))))),this.light&&r.line.sig)for(const c of r.line.sig){const l=c.s-c.stop-1-(r.s+4.7);if(l<-2)continue;if(l>45)break;const h=this.light(c.node,c.dx,c.dz);h!=="g"&&!(h==="y"&&l<r.v*1.2)&&(r.v=Math.min(r.v,Math.sqrt(2*1.3*Math.max(0,l))));break}if(r.stuck=r.v<.2?(r.stuck||0)+t:0,(r.stuck||0)>14&&(r.stuck=0),a<320&&this.blocked&&(r.stuck||0)<8){const c=this.at(r.line,r.s+4.7+5,this.B),l=this.blocked(c.x,c.z),h=this.at(r.line,r.s+4.7+11,this.B);l?r.v=Math.max(0,r.v-9*t):this.blocked(h.x,h.z)&&(r.v=Math.min(r.v,2.5))}r.s+=r.v*t,r.s>=r.line.len-2?(r.line.next&&(r.line=r.line.next),r.s=this.nCars>1?30:3.4,r.next=150+Math.random()*250,r.wait=9,r.v=0):r.s>=r.next&&(r.wait=7,r.next=r.s+380+Math.random()*220)}if(!(a>700))for(let c=0;c<this.nCars;c++){const l=r.s-c*xM;if(l<(this.nCars>1?5:3.3))continue;const h=this.at(r.line,l+3.2,this.A),f=this.at(r.line,l-3.2,this.B),d=h.x-f.x,u=h.y-f.y,A=h.z-f.z;if(this.e.set(-Math.atan2(u,Math.hypot(d,A)),Math.atan2(d,A),0,"YXZ"),this.q.setFromEuler(this.e),h.add(f).multiplyScalar(.5),this.M.compose(h,this.q,this.S),this.mesh.setMatrixAt(i++,this.M),this.carPos.push(h.x,h.z,d/6.4,A/6.4),a<70)for(const m of[-3,0,3])this.obstacles.push({x:h.x+d/6.4*m,z:h.z+A/6.4*m,r:1.55,vx:d/6.4*r.v,vz:A/6.4*r.v})}}this.mesh.count=i,this.mesh.instanceMatrix.needsUpdate=!0}dots(){const t=[];for(const e of this.trams){const n=this.at(e.line,e.s,this.A);t.push([n.x,n.z])}return t}}class MM{constructor(t,e){this.G=t,this.gulls=[],this.flocks=[],this.timer=0,this.uTime={value:0},this.nearest={d:1e9,sea:!1},this.follow=null,this.M=new $t,this.q=new $e,this.e=new qe,this.P=new N,this.S=new N(1.5,1.5,1.5);const n=(c,l)=>{c=c.index?c.toNonIndexed():c,c.deleteAttribute("uv"),c.deleteAttribute("normal");const h=new K(l),f=c.attributes.position.count,d=new Float32Array(f*3);for(let u=0;u<f;u++)d[3*u]=h.r,d[3*u+1]=h.g,d[3*u+2]=h.b;return c.setAttribute("color",new ie(d,3)),c},i=c=>{const l=new re,h=.05*c,f=.36*c,d=.68*c;l.setAttribute("position",new Wt([h,0,.12,f,0,.1,f,0,-.1,h,0,.12,f,0,-.1,h,0,-.1,f,0,.1,d,0,-.02,f,0,-.1],3));const u=[.86,.88,.9],A=[.2,.21,.23];return l.setAttribute("color",new Wt([...u,...u,...u,...u,...u,...u,...u,...A,...u],3)),l},r=Yt([n(new we(1,6,5).scale(.07,.065,.24),"#f4f4f0"),n(new Ji(.02,.07,4).rotateX(Math.PI/2).translate(0,0,.27),"#e0a020"),i(1),i(-1)]),o=new ke({vertexColors:!0,side:cn});o.onBeforeCompile=c=>{c.uniforms.uTime=this.uTime,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 float fl = sin(uTime * 6.5 + instanceMatrix[3][0] * 0.31 + instanceMatrix[3][2] * 0.17);
 transformed.y += abs(position.x) * (0.25 + fl * 0.55) - 0.1 * step(0.3, abs(position.x)) * (abs(position.x) - 0.3) * (1.0 + fl);
#endif`)},this.mesh=new fe(r,o,e),this.mesh.frustumCulled=!1,this.mesh.count=0;const a=Math.max(2,Math.round(e/6));for(let c=0;c<a;c++)this.flocks.push({x:1e9,z:0,tx:0,tz:0,sea:!1});for(let c=0;c<e;c++)this.gulls.push({f:c%a,r:7+Math.random()*24,h:9+Math.random()*20,a:Math.random()*6.28,w:(Math.random()<.5?-1:1)*(6+Math.random()*3)})}update(t,e,n,i,r){if(this.uTime.value=e,this.mesh.visible=r<.75,!this.mesh.visible){this.nearest.d=1e9;return}if(this.timer-=t,this.timer<=0&&(this.timer=5,this.flocks.forEach((o,a)=>{let c=null;for(let l=0;l<14;l++){const h=Math.random()*6.28,f=50+Math.random()*220,d=n+Math.cos(h)*f,u=i+Math.sin(h)*f;this.G.kindAt(d,u)===1&&(!c||f<c[2])&&(c=[d,u,f])}if(o.sea=!!c,!c){const l=a*2.4+e*.05;c=[n+Math.cos(l)*70,i+Math.sin(l)*70,0]}o.tx=c[0],o.tz=c[1],Math.hypot(o.x-n,o.z-i)>600&&(o.x=o.tx,o.z=o.tz)})),this.follow){const o=this.follow().filter(c=>Math.hypot(c.position.x-n,c.position.z-i)<520).sort((c,l)=>Math.hypot(c.position.x-n,c.position.z-i)-Math.hypot(l.position.x-n,l.position.z-i)),a=Math.ceil(this.flocks.length/2);this.flocks.forEach((c,l)=>{const h=l<a?o[l]:void 0;if(c.fol=!!h,h){c.tx=h.position.x,c.tz=h.position.z,c.sea=!0;const f=Math.min(1,t*1.6);Math.hypot(c.x-c.tx,c.z-c.tz)>400&&(c.x=c.tx,c.z=c.tz),c.x+=(c.tx-c.x)*f,c.z+=(c.tz-c.z)*f}})}this.nearest.d=1e9;for(const o of this.flocks){const a=Math.min(1,t*.25);o.x+=(o.tx-o.x)*a,o.z+=(o.tz-o.z)*a;const c=Math.hypot(o.x-n,o.z-i);c<this.nearest.d&&(this.nearest.d=c,this.nearest.sea=o.sea)}this.gulls.forEach((o,a)=>{const c=this.flocks[o.f];o.a+=o.w/o.r*t*(c.fol?1.6:1);const l=o.r*(1+.25*Math.sin(o.a*.37+a))*(c.fol?.55:1);this.P.set(c.x+Math.cos(o.a)*l,(c.fol?7+o.h*.4:o.h+(c.sea?0:14))+Math.sin(o.a*.6+a)*2.5,c.z+Math.sin(o.a)*l);const h=Math.sign(o.w);this.e.set(0,Math.atan2(-Math.sin(o.a)*h,Math.cos(o.a)*h),-.4*h,"YXZ"),this.q.setFromEuler(this.e),this.M.compose(this.P,this.q,this.S),this.mesh.setMatrixAt(a,this.M)}),this.mesh.count=this.gulls.length,this.mesh.instanceMatrix.needsUpdate=!0}}function EM(s){const t=c=>new K(c),e=[],n=(c,l)=>{c=c.index?c.toNonIndexed():c,c.deleteAttribute("uv");const h=c.attributes.position.count,f=new Float32Array(h*3);for(let d=0;d<h;d++)f[3*d]=l.r,f[3*d+1]=l.g,f[3*d+2]=l.b;return c.setAttribute("color",new ie(f,3)),c},i=(c,l,h,f,d,u,A)=>n(new Kt(c,l,h).translate(f,d,u),t(A)),r=[];r.push(i(1.5,.55,.78,0,.82,0,"#b3261e"),i(1.56,.05,.84,0,1.11,0,"#e8e2d2"),i(1.5,.05,.78,0,1.65,0,"#b3261e"));for(const[c,l]of[[-.72,-.36],[.72,-.36],[-.72,.36],[.72,.36]])r.push(i(.04,1,.04,c,1.62,l,"#e8e2d2"));for(let c=0;c<6;c++)r.push(i(.3,.05,1.06,-.75+c*.3,2.14,0,c%2?"#f2efe6":"#c8281e"));for(const c of[-.5,.5])r.push(n(new Gt(.24,.24,.06,14).rotateX(Math.PI/2).translate(c,.24,.42),t("#2a2c30")),n(new Gt(.24,.24,.06,14).rotateX(Math.PI/2).translate(c,.24,-.42),t("#2a2c30")));for(let c=0;c<18;c++){const l=Math.floor(c/6),h=c%6;r.push(n(new Hs(.09,.034,5,10).rotateX(Math.PI/2-.25).translate(-.58+h*.232,1.19+l*.075,.18-l*.14),t(c%4?"#b5732a":"#9c5f1f")))}r.push(Tr(ml(),"#f1ede4").translate(0,0,-.85));const o=Yt(r);for(const[c,l,h,f]of s)e.push(o.clone().rotateY(f).translate(c,l,h));const a=new Qt(e.length?Yt(e):new re,new ce({vertexColors:!0}));return a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a}const On=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");const e=new K(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[3*r]=e.r,i[3*r+1]=e.g,i[3*r+2]=e.b;return s.setAttribute("color",new ie(i,3)),s},ko=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93","#8a8f96","#30343c","#e07b39"];function vM(s,t,e){const n=[];if(!e)return new ve;let i=0;const r=(a,c)=>{const l=Math.sin(a*12.9898+c*78.233)*43758.5453;return l-Math.floor(l)};for(const a of s.ways){if(!a.bridge||!a.ys||a.code>3)continue;let c=!1;for(let l=0;l<a.pts.length;l+=2)if(Math.hypot(a.pts[l]-e.x,a.pts[l+1]-e.z)<230){c=!0;break}if(c)for(let l=1;l<a.pts.length/2-1&&i<40;l++){const h=a.pts[2*l],f=a.pts[2*l+1];if(t.kindAt(h,f)!==1||Math.hypot(h-e.x,f-e.z)>230)continue;let d=a.pts[2*l+2]-a.pts[2*l-2],u=a.pts[2*l+3]-a.pts[2*l-1];const A=Math.hypot(d,u)||1;d/=A,u/=A;for(const m of[-1,1]){if(r(h+m,f)>.42||i>=40)continue;const p=a.width/2+.45,g=h-u*m*p+d*(r(f,h)-.5)*3,x=f+d*m*p+u*(r(f,h)-.5)*3,M=Math.atan2(-u*m,d*m),E=a.ys[l]+.08,w=Yt([Tr(ml(i%3?"#30343c":"#4a5568"),ko[i%ko.length]),On(new Gt(.012,.02,3.4,4).rotateX(.95).translate(.18,1.75,1.55),"#2a2a2a"),On(new Kt(.28,.3,.2).translate(.45,.15,.1),i%2?"#2e6f9e":"#c9ccd0")]);n.push(w.rotateY(M).translate(g,E,x)),i++}}}const o=new Qt(n.length?Yt(n):new re,new ce({vertexColors:!0}));return o.castShadow=!0,o}function yM(s){const t=[];let e=0;for(const[i,r,o,a]of s){const c=[];for(let l=0;l<4;l++){const h=l%2*2.6-1.3,f=Math.floor(l/2)*2.6;c.push(On(new Gt(.42,.42,.04,10).translate(h,.72,f),"#e8e2d2"),On(new Gt(.03,.03,.7,5).translate(h,.36,f),"#2b2d31"),On(new Gt(.035,.03,.09,6).translate(h+.12,.78,f+.05),"#b3261e"),On(new Gt(.035,.03,.09,6).translate(h-.14,.78,f-.08),"#b3261e"));for(let d=0;d<3;d++){const u=d*2.1+l,A=h+Math.cos(u)*.85,m=f+Math.sin(u)*.85;c.push(On(new Gt(.17,.15,.44,8).translate(A,.22,m),"#8a5a33")),(e+d+l)%4!==0&&c.push(Tr(pl(),ko[(e+d*2+l)%ko.length]).rotateY(Math.atan2(h-A,f-m)).translate(A,0,m))}}t.push(Yt(c).rotateY(a).translate(i,r,o)),e++}const n=new Qt(t.length?Yt(t):new re,new ce({vertexColors:!0}));return n.castShadow=!0,n.receiveShadow=!0,n}class _M{constructor(t,e){this.G=t,this.R=e,this.uTime={value:0},this.N=16,this.fx=0,this.fz=0,this.state="none",this.t=0,this.cool=2,this.b=[],this.onFlush=null,this.M=new $t,this.q=new $e,this.e=new qe,this.P=new N,this.S=new N;const n=o=>{const a=new re;return a.setAttribute("position",new Wt([.03*o,.02,.07,.3*o,.02,.02,.03*o,.02,-.08],3)),On(a,"#6f7782")},i=Yt([On(new we(1,6,5).scale(.06,.065,.13).translate(0,.07,0),"#8a919c"),On(new we(.04,5,4).translate(0,.14,.11),"#5d6b78"),n(1),n(-1)].map(o=>(o.deleteAttribute("normal"),o))),r=new ke({vertexColors:!0,side:cn});r.onBeforeCompile=o=>{o.uniforms.uTime=this.uTime,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += abs(position.x) * sin(uTime * 22.0 + instanceMatrix[3][0] * 3.1) * 0.9;
#endif`)},this.mesh=new fe(i,r,this.N),this.mesh.count=0,this.mesh.frustumCulled=!1;for(let o=0;o<this.N;o++)this.b.push({ox:0,oz:0,a:0,va:0,vx:0,vz:0})}update(t,e,n,i){if(this.uTime.value=e,this.t+=t,this.state==="none"||this.state==="ground"&&Math.hypot(this.fx-n.x,this.fz-n.z)>170){if(this.state="none",this.mesh.count=0,this.cool-=t,this.cool>0||i>.6)return;this.cool=2.5;for(let o=0;o<24;o++){const a=Math.random()*6.28,c=25+Math.random()*90,l=n.x+Math.cos(a)*c,h=n.z+Math.sin(a)*c;if(!(this.G.kindAt(l,h)!==3||this.R.nearest(l,h,5,f=>f.code<=6))){this.fx=l,this.fz=h,this.state="ground";for(const f of this.b){const d=Math.random()*6.28,u=Math.sqrt(Math.random())*4.5;f.ox=Math.cos(d)*u,f.oz=Math.sin(d)*u,f.a=Math.random()*6.28,f.va=0}break}}if(this.state==="none")return}if(this.state==="ground"&&n.speed>1.5&&Math.hypot(this.fx-n.x,this.fz-n.z)<11){this.state="fly",this.t=0,this.onFlush?.();const o=Math.atan2(this.fz-n.z,this.fx-n.x);for(const a of this.b){const c=o+(Math.random()-.5)*1.6,l=6+Math.random()*3;a.vx=Math.cos(c)*l,a.vz=Math.sin(c)*l}}if(this.state==="fly"&&this.t>7){this.state="none",this.cool=5,this.mesh.count=0;return}const r=this.G.H(this.fx,this.fz);this.b.forEach((o,a)=>{if(this.state==="ground"){Math.random()<t*.5&&(o.va=(Math.random()-.5)*3),o.a+=o.va*t,o.va*=.96;const c=Math.abs(o.va)>.3?0:.25;o.ox+=Math.sin(o.a)*c*t,o.oz+=Math.cos(o.a)*c*t;const l=this.fx+o.ox,h=this.fz+o.oz;this.P.set(l,this.G.H(l,h)+.03,h),this.e.set(.25+.25*Math.max(0,Math.sin(e*5+a*1.7)),o.a,0,"YXZ"),this.S.set(.3,1.3,1.3)}else{const c=this.t,l=this.fx+o.ox+o.vx*c,h=this.fz+o.oz+o.vz*c,f=r+.2+9*(1-Math.exp(-c*.7))+Math.sin(c*2+a)*.4;this.P.set(l,f,h),this.e.set(-.25,Math.atan2(o.vx,o.vz),0,"YXZ"),this.S.set(1.5,1.5,1.5)}this.q.setFromEuler(this.e),this.M.compose(this.P,this.q,this.S),this.mesh.setMatrixAt(a,this.M)}),this.mesh.count=this.N,this.mesh.instanceMatrix.needsUpdate=!0}}class wM{constructor(t,e){this.base=t,this.far=e,this.group=new ve,this.tiles=[],this.mat=new ce({vertexColors:!0,flatShading:!0,side:cn}),this.wallKeys=new Set,this.wallData=new Map,this.CS=500,this.near=[],this.nearKey="",this.busy=0,this.ready=!1,this.onWalls=null,fetch(t+"index.json").then(n=>n.json()).then(n=>{this.tiles=n.tiles.map(i=>({i:i[0],j:i[1],x:i[2],z:i[3],mesh:null,state:0})),this.CS=n.wallChunk;for(const i of n.walls)this.wallKeys.add(i);this.ready=!0}).catch(n=>console.warn("lm index",n))}get segs(){return this.near}get loading(){return!this.ready||this.busy>0}async load(t){t.state=1,this.busy++;try{const e=await(await fetch(`${this.base}lm_${t.i}_${t.j}.bin`)).arrayBuffer(),n=new DataView(e),i=n.getUint32(0,!0),r=n.getUint32(4,!0),o=n.getFloat32(8,!0),a=n.getFloat32(12,!0);let c=16;const l=new Uint16Array(e,c,i*3);c+=i*6;const h=new Uint8Array(e,c,i*3);c+=i*3,c+=(4-c%4)%4;const f=new re;f.setAttribute("position",new ie(l,3)),f.setAttribute("color",new ie(h,3,!0)),f.setIndex(new ie(i<65536?new Uint16Array(e,c,r):new Uint32Array(e,c,r),1));const d=new Qt(f,this.mat);d.scale.setScalar(.05),d.position.set(o,-60,a),d.matrixAutoUpdate=!1,d.updateMatrix(),d.updateMatrixWorld(),f.computeBoundingSphere(),d.castShadow=d.receiveShadow=!0,this.group.add(d),t.mesh=d,t.state=2}catch(e){console.warn("lm",t.i,t.j,e),t.state=0}this.busy--}update(t,e){if(!this.ready)return;let n=null,i=this.far;for(const h of this.tiles){const f=Math.hypot(h.x-t,h.z-e);h.state===0?f<i&&(i=f,n=h):h.state===2&&h.mesh&&(f>this.far+600?(this.group.remove(h.mesh),h.mesh.geometry.dispose(),h.mesh=null,h.state=0):h.mesh.visible=f<this.far+200)}n&&this.busy<3&&this.load(n);const r=Math.floor(t/this.CS),o=Math.floor(e/this.CS),a=[];for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++){const d=`${r+h}_${o+f}`;this.wallKeys.has(d)&&a.push(d)}for(const h of a)this.wallData.has(h)||(this.wallData.set(h,null),fetch(`${this.base}lmc_${h}.bin`).then(f=>f.arrayBuffer()).then(f=>{this.wallData.set(h,new Float32Array(f)),this.nearKey=""}).catch(()=>this.wallData.delete(h)));const c=a.filter(h=>this.wallData.get(h)),l=c.join(",");l!==this.nearKey&&(this.nearKey=l,this.near=c.map(h=>this.wallData.get(h)),this.onWalls?.())}}const Dn=new URLSearchParams(location.search),ne=s=>document.getElementById(s),zc="./data/",CM=new URL("../istanbul3d/",location.href).href,mo=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820||innerWidth<700,_f={dusuk:{park:50,mask:512,detail:90,pr:1.25,shadows:!0,near:330,far:900,groundNear:500,fog:900,trees:600,lamps:120,cars:24,peds:45,lights:!1},orta:{park:90,mask:1024,detail:160,pr:1.5,shadows:!0,near:450,far:1300,groundNear:700,fog:1300,trees:1400,lamps:220,cars:42,peds:90,lights:!0},yuksek:{park:150,mask:1024,detail:280,pr:2,shadows:!0,near:650,far:1900,groundNear:950,fog:1900,trees:2600,lamps:360,cars:70,peds:150,lights:!0}},xr=(()=>{try{return localStorage.getItem("drv2_q")}catch{return null}})(),go=!Dn.get("q")&&(!xr||xr==="oto");let Ps=Dn.get("q")||(xr&&xr!=="oto"?xr:"orta");_f[Ps]||(Ps="orta");const ue=_f[Ps],wf=ne("lbar"),zo=ne("ltext");let hu=0;const IM=7,SM=s=>{hu++,wf.style.width=`${hu/(IM+1)*100}%`,zo.textContent=s};async function Qi(s,t,e){const n=await fetch(zc+s);if(!n.ok)throw new Error(`${s}: ${n.status}`);const i=t==="json"?await n.json():await n.arrayBuffer();return SM(e),i}async function bM(){const[s,t,e,n,i,r,o,a]=await Promise.all([Qi("meta.json","json","Bilgiler"),Qi("ground.bin","bin","Zemin"),Qi("roads.json","json","Yollar"),Qi("buildings.bin","bin","Binalar"),Qi("trees.bin","bin","Ağaçlar"),Qi("shore.json","json","Kıyı"),Qi("furniture.json","json","Sokaklar").catch(()=>({items:[]})),fetch(zc+"citylife.json").then(U=>U.ok?U.json():null).catch(()=>null).then(U=>U||{stations:[],fuel:[]})]);zo.textContent="Şehir kuruluyor…",await new Promise(U=>setTimeout(U,30));const c=new Qg({antialias:!0,powerPreference:"high-performance"});let l=Math.min(devicePixelRatio,ue.pr);c.setPixelRatio(l);const h=Math.min(devicePixelRatio,1.1);c.setSize(innerWidth,innerHeight),c.shadowMap.enabled=ue.shadows,c.shadowMap.type=fu,c.outputColorSpace=be,c.toneMapping=Au,c.toneMappingExposure=1,ne("app").appendChild(c.domElement);const f=new Ou;{const U=new bc(c);f.environment=U.fromScene(new L1,.04).texture,U.dispose()}const d=new un(60,innerWidth/innerHeight,.3,6e3);addEventListener("resize",()=>{d.aspect=innerWidth/innerHeight,d.updateProjectionMatrix(),c.setSize(innerWidth,innerHeight)});const u=new U1(s.grid,t),A=new N1(u);f.add(A.group);const m=new z1(e,u);f.add(m.group),A.painter=k1(m,Math.min(8,c.capabilities.getMaxAnisotropy())),A.res=[ue.mask,192];const p=new ax(n,s.chunks,s.look,s.chunk,{grid:s.grid,gh:t.slice(0,s.grid.nx*s.grid.nz*2)},s.zones);f.add(p.group);const g=[];for(const U of m.ways)if(!(!U.bridge||!U.ys||U.code>6))for(let z=3;z<U.pts.length/2-1;z+=7){const L=U.pts[2*z+2]-U.pts[2*z],$=U.pts[2*z+3]-U.pts[2*z+1],ct=Math.hypot(L,$)||1;for(const mt of[-1,1])g.push(U.pts[2*z]-$/ct*(U.width/2+.6)*mt,U.ys[z]+6.5,U.pts[2*z+1]+L/ct*(U.width/2+.6)*mt)}const x=new lx(i,m.lamps,u,ue.trees,ue.lamps,g);f.add(x.group);const M=new nM(mo);f.add(M.mesh);const E=s.carferry||[],w=new qx(r,u,Math.min(8,c.capabilities.getMaxAnisotropy()),E.map(U=>({x:U.x,z:U.z})));f.add(w.group);const v=new Gx(u,r.piers,m.ways.filter(U=>U.bridge).map(U=>U.pts),su.blocked(E));f.add(v.group);const I=new aM(u,v.nav,r.piers,ue.cars>50?1.3:ue.cars>30?1:.6);f.add(I.group);const B=new mM(o.items,(U,z)=>{const L=u.H(U,z);return L<4?Math.max(L,w.topAt(U,z)):L},ue.cars>50?330:ue.cars>30?260:190);f.add(B.group);const _=new jx(a,(U,z)=>{const L=u.H(U,z);return L<4?Math.max(L,w.topAt(U,z)):L});f.add(_.group);const y=tM(m);y&&f.add(y.group);const b=new ux(f,ue.shadows,ue.fog,mo),S=new Mx;p.onCollidersChanged=()=>{D=!0};let D=!1;const k=new fx(ne("wheel"),ne("steerzone"),ne("gas"),ne("brake"),ne("hb"),ne("horn")),F=new mx,C=new yx(u,m,S,ue.lights);f.add(C.obj,C.groundFx),C.extraGround=(U,z)=>w.topAt(U,z);const G=new _x(m,u,f),O=new Ux(m,u,G,f,ue.cars,ue.peds,ue.park),X=new Fx(ne("minimap"),m,u),Y=(U,z=1800)=>{const L=ne("toast");L.textContent=U,L.classList.add("on"),clearTimeout(Y.h),Y.h=window.setTimeout(()=>L.classList.remove("on"),z)},J=new su(E,v,(U,z)=>Math.max(u.H(U,z),w.topAt(U,z)));f.add(J.group),J.onToast=Y,J.onHorn=()=>F.ferryHorn(.9),_.onToast=Y,_.onRepair=()=>F.chime(!0);const tt=J.pins.concat(_.pins);ne("b-ferry").onclick=()=>{F.start(),J.board(C)};let rt=0;C.onHit=U=>{F.bump(U),rt=Math.min(1,rt+.35+U*.8)};const W=new Qx;f.add(W.group);const et=new zx(m,s.landmarks,{chip:ne("explore"),card:ne("card"),cardTitle:ne("card-title"),cardText:ne("card-text"),chime:()=>F.chime(!0)});C.onSplash=()=>{F.splash(),Y(`Denize düştün!
Yola geri alınıyorsun`,1600)},O.onMeow=()=>F.meow(1);const ot=e.trams||[],ht=U=>[0,U.length-2].every(z=>U[z]>-470&&U[z]<530&&U[z+1]>-1510&&U[z+1]<-520),nt=ot.filter(ht),xt=[];{const U=new Set;let z=nt.filter($=>$.length>30).sort(($,ct)=>Math.hypot($[0]-495,$[1]+1447)-Math.hypot(ct[0]-495,ct[1]+1447))[0];const L=[];for(;z;){U.add(z),L.push(...L.length?z.slice(2):z);const $=L[L.length-2],ct=L[L.length-1];z=nt.find(mt=>!U.has(mt)&&Math.hypot(mt[0]-$,mt[1]-ct)<8&&Math.hypot(mt[mt.length-2]-495,mt[mt.length-1]+1447)>Math.hypot($-495,ct+1447)+5)}if(L.length>60){const $=[];for(let ct=L.length-2;ct>=0;ct-=2)$.push(L[ct],L[ct+1]);xt.push(L,$,...nt.filter(ct=>!U.has(ct)))}}const gt=new lu(xt.length?ot.filter(U=>!ht(U)):ot,m,u);f.add(gt.group);const dt=new lu(xt,m,u,{cars:1,speed:4.2,geom:bx(),minLen:700,firstOnly:!0});f.add(dt.group);const j=new MM(u,ue.cars>50?24:ue.cars>30?18:10);f.add(j.mesh);{const U=[];for(const z of r.piers){const L=z.x+z.ox*(de-5)-z.oz*15,$=z.z+z.oz*(de-5)+z.ox*15;U.push([L,Math.max(u.H(L,$),w.topAt(L,$)),$,Math.atan2(-z.ox,-z.oz)])}for(const z of s.landmarks){const L=m.nearest(z.x,z.z,170,_t=>_t.code>=3&&_t.code<=7&&!_t.bridge);if(!L)continue;const $=(z.x-L.px)*-L.dz+(z.z-L.pz)*L.dx>0?1:-1,ct=m.halfAt(L.w,L.k,L.t)+1.9,mt=L.px-L.dz*$*ct,Et=L.pz+L.dx*$*ct;U.push([mt,u.H(mt,Et)+.1,Et,Math.atan2(L.dz*$,-L.dx*$)])}f.add(EM(U)),f.add(yM(r.piers.map(z=>{const L=z.x+z.ox*(de-6.5)+z.oz*19,$=z.z+z.oz*(de-6.5)-z.ox*19;return[L,Math.max(u.H(L,$),w.topAt(L,$)),$,Math.atan2(-z.oz,z.ox)]}))),f.add(vM(m,u,s.landmarks.find(z=>z.id==="galatakoprusu")))}const ft=new _M(u,m);f.add(ft.mesh),ft.onFlush=()=>F.flutter(1),gt.blocked=(U,z)=>Math.hypot(C.x-U,C.z-z)<3.2||O.near(U,z,3),gt.setSignals(G.list,(U,z,L)=>G.stateDir(U,z,L)),gt.onBell=U=>F.tramBell(Math.max(.15,1-U/170)),dt.blocked=gt.blocked,dt.onBell=gt.onBell;{const U=[[3823,3649,240],[2215,-2190,175],[-700,760,300],[-800,1150,260],[-126,-1194,135],[3151,-299,155],[3990,-2660,100]],z=[[495,-1447],[-90,-1137],[-143,-1111],[-395,-550]],L=($,ct)=>{let mt=1e9;for(let Et=0;Et+1<z.length;Et++){const[_t,bt]=z[Et],[Rt,Xt]=z[Et+1],oe=(Rt-_t)**2+(Xt-bt)**2,se=Math.max(0,Math.min(1,(($-_t)*(Rt-_t)+(ct-bt)*(Xt-bt))/oe));mt=Math.min(mt,Math.hypot($-_t-(Rt-_t)*se,ct-bt-(Xt-bt)*se))}return mt};O.crowd={near:($,ct)=>L($,ct)<230||U.some(([mt,Et,_t])=>Math.hypot($-mt,ct-Et)<_t+190),in:($,ct)=>L($,ct)<16||U.some(([mt,Et,_t])=>Math.hypot($-mt,ct-Et)<_t)}}j.follow=()=>v.group.children.concat(J.hulls),v.onHorn=(U,z)=>{const L=Math.hypot(U-C.x,z-C.z);L<900&&F.ferryHorn(Math.max(.12,1-L/900))};let Q=4,wt=6,lt=15;const vt=s.spawns.find(U=>U.id===(Dn.get("spawn")||"eminonu"))||s.spawns[0];if(Dn.get("at")){const[U,z,L]=Dn.get("at").split(",").map(Number);vt.x=U,vt.z=z,vt.yaw=L||0}C.place(vt.x,vt.z,vt.yaw);const Mt=nx(CM,c,mo),Nt=new wM(zc+"lm/",ue.far+500);f.add(Nt.group),Nt.onWalls=()=>{D=!0},matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch"),addEventListener("pointerdown",U=>{U.pointerType==="touch"&&document.body.classList.add("touch"),F.start()},{capture:!0}),addEventListener("keydown",()=>F.start(),{capture:!0});let St=0;const P=["Takip","Uzak","Kaput"],T=["acik","bulutlu","yagmur","sis"],q={acik:"🌤",bulutlu:"☁︎",yagmur:"🌧",sis:"🌫"},it=()=>{const U=T[(T.indexOf(b.weather)+1)%T.length];b.setWeather(U),ne("b-weather").textContent=q[U],Y(`Hava: ${hx[U]}`)},ut=[[8,"Sabah","🌅"],[14,"Öğle","☀️"],[18.3,"Gün batımı","🌇"],[22,"Gece","🌙"]],st=()=>{const U=b.hour;ne("b-time").textContent=U>=19.2||U<6.5?"🌙":U>=17.5?"🌇":U<10?"🌅":"☀️"},Ut=()=>{const U=b.hour,z=ut.find(([L])=>L>U+.4)||ut[0];b.hour=z[0],st(),Y(`${z[1]} · ${b.hourText()}`,1100)},Ct=()=>{St=(St+1)%P.length,Y(`Kamera: ${P[St]}`,900)};ne("b-weather").onclick=it,ne("b-time").onclick=Ut,ne("b-cam").onclick=Ct,ne("b-reset").onclick=()=>{J.active||C.resetToRoad()};const Dt=new px(()=>{c.render(f,d);const U=c.domElement,z=Math.min(1,1280/U.width),L=document.createElement("canvas");return L.width=Math.round(U.width*z),L.height=Math.round(U.height*z),L.getContext("2d").drawImage(U,0,0,L.width,L.height),L.toDataURL("image/jpeg",.72)},()=>({x:C.x,z:C.z,yaw:C.yaw,hour:b.hour,hourText:b.hourText(),weather:b.weather,quality:go?"oto":Ps,street:ne("street").textContent||"",speed:C.speed,spawn:Dn.get("spawn")||""}),Y);ne("b-sound").onclick=()=>{F.start(),F.setMuted(!F.muted),ne("b-sound").textContent=F.muted?"🔇":"🔊"};const te={oto:"Oto",dusuk:"Düşük",orta:"Orta",yuksek:"Yüksek"};ne("b-q").textContent=go?"Oto":te[Ps],ne("b-q").onclick=()=>{const U=["oto","dusuk","orta","yuksek"],z=go?"oto":Ps,L=U[(U.indexOf(z)+1)%U.length];try{localStorage.setItem("drv2_q",L)}catch{}Y(`Kalite: ${te[L]} — yeniden yükleniyor`,1200),setTimeout(()=>location.reload(),700)},ne("minimap").onclick=()=>ne("minimap").classList.toggle("big"),k.onKey=U=>{if(U==="n"&&!Dt.open){Dt.take();return}if(U==="e"||U==="enter"){J.board(C);return}if(J.active){U==="c"?Ct():U==="t"?Ut():U==="y"&&it();return}U==="c"?Ct():U==="r"?C.resetToRoad():U==="t"?Ut():U==="y"?it():U==="m"&&ne("minimap").classList.toggle("big")},Dn.get("hour")&&(b.hour=Number(Dn.get("hour"))),st(),Dn.get("weather")&&T.includes(Dn.get("weather"))&&(b.setWeather(Dn.get("weather")),b.rainAmt=b.weather==="yagmur"?1:0,ne("b-weather").textContent=q[b.weather]),await(async()=>{for(let U=0;U<60;U++){const z=A.update(C.x,C.z,ue.groundNear,ue.far+400,40);if(p.update(C.x,C.z,ue.near,ue.far,ue.detail),Nt.update(C.x,C.z),!z&&!p.busy&&!Nt.loading&&U>3)break;zo.textContent="Binalar kuruluyor…",wf.style.width=`${(7+Math.min(1,U/20))/8*100}%`,await new Promise(L=>setTimeout(L,60))}S.rebuild([...p.colliders.values(),...Nt.segs]),D=!1,C.place(vt.x,vt.z,vt.yaw)})(),await Promise.race([Mt,new Promise(U=>setTimeout(U,6e3))]),x.update(C.x,C.z,260,300),B.update(C.x,C.z),ne("loading").classList.add("done"),Y(mo||document.body.classList.contains("touch")?"Sağda gaz/fren, solda sürükle: direksiyon":"W A S D ile sür",3500);const Pt=new N,zt=new N;let Ht=!1,Lt=0,ee=0,qt=0,he=1,H=0,yt=0,Z=0,at=0;const Bt=new N,Tt=U=>{const[z,L]=C.rfwd,$=C.speed,ct=C.rx,mt=C.ry,Et=C.rz;let _t=7.6,bt=2.7,Rt=1.4;St===1&&(_t=14,bt=5.5,Rt=1.2);const Xt=d.aspect<.8;if(Xt&&(_t*=1.25,bt*=1.25),H+=($-H)*(1-Math.exp(-U*3)),St===2)Pt.set(ct+z*.3,mt+1.45,Et+L*.3),zt.set(ct+z*20,mt+1.2+Math.sin(C.rpitch)*20,Et+L*20),Ht=!1;else{const ye=C.vLong>0?.3*an.smoothstep($,3,9):0,jt=Math.atan2(C.vx,C.vz),kt=Math.atan2(z*(1-ye)+Math.sin(jt)*ye,L*(1-ye)+Math.cos(jt)*ye),wn=mt+bt+H*.02;Ht||(Lt=kt,ee=wn,qt=mt+Rt,he=1,yt=0,Ht=!0);let ae=kt-Lt;ae=Math.atan2(Math.sin(ae),Math.cos(ae)),Lt+=ae*(1-Math.exp(-U*5.5));const hn=_t+Math.min(2.4,H*.07),Xn=ct-Math.sin(Lt)*hn,Ye=Et-Math.cos(Lt)*hn;let Yn=1;for(let Ge=1;Ge<=8;Ge++){const bn=Ge/8;if(S.push(ct+(Xn-ct)*bn,Et+(Ye-Et)*bn,.6)){Yn=Math.max(.25,(Ge-1)/8);break}}he+=(Yn-he)*(1-Math.exp(-U*(Yn<he?14:2.5)));const me=ct+(Xn-ct)*he,dn=Et+(Ye-Et)*he;ee+=(Math.max(wn,u.H(me,dn)+1.2)-ee)*(1-Math.exp(-U*7)),Pt.set(me,ee,dn);const bi=an.clamp(C.yawRate*2.2,-3,3)*Math.min(1,$/8);yt+=(bi-yt)*(1-Math.exp(-U*5)),qt+=(mt+Rt-qt)*(1-Math.exp(-U*10)),zt.set(ct+z*4+L*yt,qt,Et+L*4-z*yt)}if(at=an.clamp(at+(J.active?U/1.2:-U/1.4),0,1),at>0){const ye=at*at*(3-2*at),jt=J.cam;Pt.lerp(Bt.set(jt.x,jt.y,jt.z),ye),zt.lerp(Bt.set(jt.lx,jt.ly,jt.lz),ye)}d.position.copy(Pt),d.lookAt(zt),rt*=Math.exp(-U*5),Z+=U;const oe=rt*.22+C.offroad*Math.min(1,$/10)*.02;oe>.002&&(d.position.x+=Math.sin(Z*53)*oe*.5,d.position.y+=Math.sin(Z*41+1.3)*oe*.5,d.rotation.z+=Math.sin(Z*37+.6)*oe*.03);const se=(St===2?70:58)+(Xt?16:0)+Math.min(14,H*.32);Math.abs(d.fov-se)>.05&&(d.fov+=(se-d.fov)*Math.min(1,U*3),d.updateProjectionMatrix())};let Vt=0,_e=0,Ie=1/60;const le=1/120,Oe=[];let fn=0,rs=0;const wi=ne("dmg");let An=16,Ci=0,os=0,as=0,Xe=0,Ii=0,ci=9;const Rr=ne("kmh"),Dr=ne("gear"),Zo=ne("clock"),$o=ne("street"),Si=ne("b-ferry"),R={throttle:0,brake:0,steer:0,handbrake:!1,horn:!1},V=U=>{const z=Math.min(.1,_e?Math.max(.001,(U-_e)/1e3):.016666666666666666);_e=U,Math.abs(z-Ie)>Ie*.6?Ie=z:Ie+=(z-Ie)*.12;const L=Ie;Xe+=L,k.update(L),Vt+=L;let $=0;const ct=gt.obstacles.length||dt.obstacles.length?O.obstacles.concat(gt.obstacles,dt.obstacles):O.obstacles;Oe.length=0,B.query(C.x,C.z,Oe),x.query(C.x,C.z,Oe),_.query(C.x,C.z,Oe);const mt=J.update(L,Xe,C),Et=mt?R:k.c;if(mt)Vt=0,J.phase==="sail"&&(b.hour=(b.hour+L*(14/60)/24)%24);else{for(;Vt>=le&&$<12;)C.step(le,k.c,ct,Oe),Vt-=le,$++;$===12&&(Vt=0),C.interp(Math.min(1,Vt/le))}C.wet=b.wet,D&&(S.rebuild([...p.colliders.values(),...Nt.segs]),D=!1),G.update(L,C),gt.update(L,C.x,C.z),dt.update(L,C.x,C.z),_.update(L,C),O.blockers=dt.carPos.length?gt.carPos.concat(dt.carPos):gt.carPos,O.update(L,C,b.night),j.update(L,Xe,C.x,C.z,b.night),ft.update(L,Xe,C,b.night);{const _t=1-b.night;F.city(.35+.65*_t,Xe),Q-=L,Q<0&&(Q=5+Math.random()*9,j.nearest.d<260&&_t>.3&&F.gull(Math.max(.2,1-j.nearest.d/260)*(j.nearest.sea?1:.5))),wt-=L,wt<0&&(wt=3+Math.random()*7,_t>.5&&b.rainAmt<.2&&[0,25,-25].some(bt=>u.kindAt(C.x+bt,C.z+bt)===2||u.kindAt(C.x-bt,C.z+bt)===2)&&F.chirp(C.speed<8?1:.5)),lt-=L,lt<0&&(lt=14+Math.random()*30,_t>.2&&F.farHorn(.5+Math.random()*.5))}b.update(L,d.position,C.obj.position.set(C.rx,C.ry,C.rz)),M.update(Xe,b,d.position),x.night(b.night),v.update(L,Xe),I.update(L,Xe,v.group.children),B.night(b.night),_.night(b.night),y?.night(b.night),w.update(C.x,C.z,Xe),w.night(b.night),C.sync(Et,b.night,L),f.environmentIntensity=1-.8*b.night;{const[_t,bt]=C.fwd,Rt=-bt,Xt=_t,oe=C.airborne?0:an.clamp((C.slip-3.2)/5,0,1)*Math.min(1,C.speed/5),se=[C.x-_t*1.36-Rt*.8,0,C.z-bt*1.36-Xt*.8],ye=[C.x-_t*1.36+Rt*.8,0,C.z-bt*1.36+Xt*.8];se[1]=C.groundY(se[0],se[2],C.y),ye[1]=C.groundY(ye[0],ye[2],C.y),W.update(L,oe*(1-C.offroad),[se,ye],Rt,Xt)}B.tick(L,C.x,C.z);{const _t=C.damage;if(_t>55&&!C.inWater)for(rs+=L*(_t-45)*.35;rs>1;){rs-=1;const[bt,Rt]=C.rfwd;W.puff(C.rx+bt*1.7+(Math.random()-.5)*.5,C.ry+.95,C.rz+Rt*1.7+(Math.random()-.5)*.5,_t>80?.16:.4)}_t>=100&&!C.broken&&(C.broken=!0,fn=3.2,Y(`Araba hurdaya döndü!
Onarılıp yola konuyor…`,3e3)),C.broken&&(fn-=L,fn<=0&&(C.broken=!1,C.damage=0,C.resetToRoad(),Y("Araba onarıldı",1400)))}if(et.update(L,C),Tt(L),os+=L,os>.15&&(os=0,A.update(C.x,C.z,ue.groundNear,ue.far+400,3),p.update(C.x,C.z,ue.near,ue.far,ue.detail),m.update(C.x,C.z,ue.far),x.update(C.x,C.z,ue.trees>1e3?380:260,ue.lamps>200?320:230),B.update(C.x,C.z),Nt.update(C.x,C.z)),m.asphalt.color.setScalar(1-b.wet*.3),Po.uWet.value=b.wet,Po.uTime.value=Xe,F.update({rpm:C.rpm,throttle:Et.throttle,speed:C.speed,slip:C.slip,horn:k.c.horn,rain:b.rainAmt,sea:u.kindAt(C.x+C.fwd[0]*30,C.z+C.fwd[1]*30)===1?1:0,t:Xe}),as+=L,as>.1){as=0;{const bt=Math.round(C.damage);bt>0?(wi.hidden=!1,wi.textContent=`🔧 ${bt}%`,wi.classList.toggle("bad",bt>=70)):wi.hidden=!0}Rr.textContent=String(Math.round(C.speed*3.6)),Dr.textContent=C.vLong<-.5?"G":String(C.gear),Zo.textContent=b.hourText(),st(),X.draw(C,null,[],O,et.markers,tt);const _t=m.nearest(C.x,C.z,12,void 0,C.y);$o.textContent=J.active?J.label:_t?.w.name||"";{const bt=J.prompt;Si.hidden!==!bt&&(Si.hidden=!bt),bt&&Si.dataset.t!==bt.label&&(Si.dataset.t=bt.label,Si.firstChild.textContent=bt.label)}}c.render(f,d),An+=(z*1e3-An)*.05,Ci+=z,Ii+=z,go&&Ci>1.5&&(Ci=0,An>22.5&&l>h?(Ii<6&&(ci=Math.max(h,l-.15)),l=Math.max(h,l-.15),c.setPixelRatio(l)):An<18.2&&Ii>8&&l<Math.min(ci,devicePixelRatio,ue.pr)&&(l=Math.min(ci,devicePixelRatio,ue.pr,l+.15),c.setPixelRatio(l),Ii=0)),requestAnimationFrame(V)};window.__drv2={carFerry:J,city:_,nostalgic:dt,seaTraffic:I,furniture:B,props:x,skid:W,trams:gt,gulls:j,pigeons:ft,monuments:Nt,shore:w,groundView:A,explore:et,ferries:v,car:C,env:b,roads:m,G:u,traffic:O,signals:G,blds:p,camera:d,renderer:c,scene:f,setCam:U=>St=U,get ft(){return An},get pr(){return l}},requestAnimationFrame(V)}bM().catch(s=>{console.error(s),zo.textContent=`Hata: ${s.message}`});
