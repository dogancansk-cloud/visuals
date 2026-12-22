(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const qc="170",Sf=0,_l=1,bf=2,Au=1,du=2,ei=3,bi=0,$e=1,Ve=2,Ci=0,Ls=1,si=2,wl=3,Cl=4,Bf=5,Oi=100,Tf=101,Rf=102,Df=103,Lf=104,Pf=200,Uf=201,Ff=202,Nf=203,sc=204,rc=205,Qf=206,kf=207,zf=208,Of=209,Gf=210,Hf=211,Vf=212,Wf=213,qf=214,oc=0,ac=1,cc=2,Ns=3,lc=4,hc=5,uc=6,fc=7,Vo=0,Xf=1,Yf=2,Ii=0,Jf=1,Kf=2,jf=3,pu=4,Zf=5,$f=6,tA=7,mu=300,Xi=301,Qs=302,Ac=303,dc=304,Wo=306,ks=1e3,Vn=1001,pc=1002,wn=1003,eA=1004,Fr=1005,yn=1006,sa=1007,Wn=1008,Oe=1009,gu=1010,xu=1011,_r=1012,Xc=1013,Yi=1014,hn=1015,Fn=1016,Yc=1017,Jc=1018,zs=1020,Mu=35902,vu=1021,Eu=1022,qe=1023,yu=1024,_u=1025,Ps=1026,Os=1027,_i=1028,Kc=1029,Hi=1030,jc=1031,Zc=1033,Eo=33776,dr=33777,yo=33778,pr=33779,bo=35840,mc=35841,Bo=35842,gc=35843,To=36196,Ro=37492,Do=37496,wr=37808,xc=37809,Mc=37810,vc=37811,Cr=37812,Ec=37813,yc=37814,_c=37815,wc=37816,Cc=37817,Ic=37818,Sc=37819,bc=37820,Bc=37821,mr=36492,Tc=36494,Lo=36495,wu=36283,Rc=36284,Dc=36285,Lc=36286,nA=3200,iA=3201,qo=0,sA=1,Pn="",we="srgb",es="srgb-linear",Xo="linear",Me="srgb",hs=7680,Il=519,rA=512,oA=513,aA=514,Cu=515,cA=516,lA=517,hA=518,uA=519,Sl=35044,bl="300 es",ii=2e3,Po=2001;class Js{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Bl=1234567;const gr=Math.PI/180,Gs=180/Math.PI;function ns(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ke[s&255]+Ke[s>>8&255]+Ke[s>>16&255]+Ke[s>>24&255]+"-"+Ke[t&255]+Ke[t>>8&255]+"-"+Ke[t>>16&15|64]+Ke[t>>24&255]+"-"+Ke[e&63|128]+Ke[e>>8&255]+"-"+Ke[e>>16&255]+Ke[e>>24&255]+Ke[n&255]+Ke[n>>8&255]+Ke[n>>16&255]+Ke[n>>24&255]).toLowerCase()}function Ge(s,t,e){return Math.max(t,Math.min(e,s))}function $c(s,t){return(s%t+t)%t}function fA(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function AA(s,t,e){return s!==t?(e-s)/(t-s):0}function xr(s,t,e){return(1-e)*s+e*t}function dA(s,t,e,n){return xr(s,t,1-Math.exp(-e*n))}function pA(s,t=1){return t-Math.abs($c(s,t*2)-t)}function mA(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function gA(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function xA(s,t){return s+Math.floor(Math.random()*(t-s+1))}function MA(s,t){return s+Math.random()*(t-s)}function vA(s){return s*(.5-Math.random())}function EA(s){s!==void 0&&(Bl=s);let t=Bl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function yA(s){return s*gr}function _A(s){return s*Gs}function wA(s){return(s&s-1)===0&&s!==0}function CA(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function IA(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function SA(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),A=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*f,c*d,a*l);break;case"YZY":s.set(c*d,a*h,c*f,a*l);break;case"ZXZ":s.set(c*f,c*d,a*h,a*l);break;case"XZX":s.set(a*h,c*A,c*u,a*l);break;case"YXY":s.set(c*u,a*h,c*A,a*l);break;case"ZYZ":s.set(c*A,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Bs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function sn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const ln={DEG2RAD:gr,RAD2DEG:Gs,generateUUID:ns,clamp:Ge,euclideanModulo:$c,mapLinear:fA,inverseLerp:AA,lerp:xr,damp:dA,pingpong:pA,smoothstep:mA,smootherstep:gA,randInt:xA,randFloat:MA,randFloatSpread:vA,seededRandom:EA,degToRad:yA,radToDeg:_A,isPowerOfTwo:wA,ceilPowerOfTwo:CA,floorPowerOfTwo:IA,setQuaternionFromProperEuler:SA,normalize:sn,denormalize:Bs};class pt{constructor(t=0,e=0){pt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Kt{constructor(t,e,n,i,r,o,a,c,l){Kt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],f=n[7],d=n[2],u=n[5],A=n[8],g=i[0],p=i[3],m=i[6],x=i[1],M=i[4],v=i[7],w=i[2],E=i[5],C=i[8];return r[0]=o*g+a*x+c*w,r[3]=o*p+a*M+c*E,r[6]=o*m+a*v+c*C,r[1]=l*g+h*x+f*w,r[4]=l*p+h*M+f*E,r[7]=l*m+h*v+f*C,r[2]=d*g+u*x+A*w,r[5]=d*p+u*M+A*E,r[8]=d*m+u*v+A*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=h*o-a*l,d=a*c-h*r,u=l*r-o*c,A=e*f+n*d+i*u;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/A;return t[0]=f*g,t[1]=(i*l-h*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(h*e-i*c)*g,t[5]=(i*r-a*e)*g,t[6]=u*g,t[7]=(n*c-l*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(ra.makeScale(t,e)),this}rotate(t){return this.premultiply(ra.makeRotation(-t)),this}translate(t,e){return this.premultiply(ra.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ra=new Kt;function Iu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Uo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function bA(){const s=Uo("canvas");return s.style.display="block",s}const Tl={};function fr(s){s in Tl||(Tl[s]=!0,console.warn(s))}function BA(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function TA(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function RA(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const fe={enabled:!0,workingColorSpace:es,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Me&&(s.r=ri(s.r),s.g=ri(s.g),s.b=ri(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Me&&(s.r=Us(s.r),s.g=Us(s.g),s.b=Us(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Pn?Xo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ri(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Us(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Rl=[.64,.33,.3,.6,.15,.06],Dl=[.2126,.7152,.0722],Ll=[.3127,.329],Pl=new Kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ul=new Kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);fe.define({[es]:{primaries:Rl,whitePoint:Ll,transfer:Xo,toXYZ:Pl,fromXYZ:Ul,luminanceCoefficients:Dl,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:Rl,whitePoint:Ll,transfer:Me,toXYZ:Pl,fromXYZ:Ul,luminanceCoefficients:Dl,outputColorSpaceConfig:{drawingBufferColorSpace:we}}});let us;class DA{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{us===void 0&&(us=Uo("canvas")),us.width=t.width,us.height=t.height;const n=us.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=us}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Uo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ri(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ri(e[n]/255)*255):e[n]=ri(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let LA=0;class Su{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:LA++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(oa(i[o].image)):r.push(oa(i[o]))}else r=oa(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function oa(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?DA.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let PA=0;class Xe extends Js{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,n=Vn,i=Vn,r=yn,o=Wn,a=qe,c=Oe,l=Xe.DEFAULT_ANISOTROPY,h=Pn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:PA++}),this.uuid=ns(),this.name="",this.source=new Su(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==mu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ks:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case pc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ks:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case pc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=mu;Xe.DEFAULT_ANISOTROPY=1;class Ee{constructor(t=0,e=0,n=0,i=1){Ee.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],f=c[8],d=c[1],u=c[5],A=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(h-d)<.01&&Math.abs(f-g)<.01&&Math.abs(A-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+g)<.1&&Math.abs(A+p)<.1&&Math.abs(l+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(l+1)/2,v=(u+1)/2,w=(m+1)/2,E=(h+d)/4,C=(f+g)/4,S=(A+p)/4;return M>v&&M>w?M<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(M),i=E/n,r=C/n):v>w?v<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(v),n=E/i,r=S/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=C/r,i=S/r),this.set(n,i,r,e),this}let x=Math.sqrt((p-A)*(p-A)+(f-g)*(f-g)+(d-h)*(d-h));return Math.abs(x)<.001&&(x=1),this.x=(p-A)/x,this.y=(f-g)/x,this.z=(d-h)/x,this.w=Math.acos((l+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class UA extends Js{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ee(0,0,t,e),this.scissorTest=!1,this.viewport=new Ee(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Xe(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Su(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ji extends UA{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class tl extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class bu extends Xe{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=wn,this.minFilter=wn,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tn{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],f=n[i+3];const d=r[o+0],u=r[o+1],A=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=A,t[e+3]=g;return}if(f!==g||c!==d||l!==u||h!==A){let p=1-a;const m=c*d+l*u+h*A+f*g,x=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){const w=Math.sqrt(M),E=Math.atan2(w,m*x);p=Math.sin(p*E)/w,a=Math.sin(a*E)/w}const v=a*x;if(c=c*p+d*v,l=l*p+u*v,h=h*p+A*v,f=f*p+g*v,p===1-a){const w=1/Math.sqrt(c*c+l*l+h*h+f*f);c*=w,l*=w,h*=w,f*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],f=r[o],d=r[o+1],u=r[o+2],A=r[o+3];return t[e]=a*A+h*f+c*u-l*d,t[e+1]=c*A+h*d+l*f-a*u,t[e+2]=l*A+h*u+a*d-c*f,t[e+3]=h*A-a*f-c*d-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),f=a(r/2),d=c(n/2),u=c(i/2),A=c(r/2);switch(o){case"XYZ":this._x=d*h*f+l*u*A,this._y=l*u*f-d*h*A,this._z=l*h*A+d*u*f,this._w=l*h*f-d*u*A;break;case"YXZ":this._x=d*h*f+l*u*A,this._y=l*u*f-d*h*A,this._z=l*h*A-d*u*f,this._w=l*h*f+d*u*A;break;case"ZXY":this._x=d*h*f-l*u*A,this._y=l*u*f+d*h*A,this._z=l*h*A+d*u*f,this._w=l*h*f-d*u*A;break;case"ZYX":this._x=d*h*f-l*u*A,this._y=l*u*f+d*h*A,this._z=l*h*A-d*u*f,this._w=l*h*f+d*u*A;break;case"YZX":this._x=d*h*f+l*u*A,this._y=l*u*f+d*h*A,this._z=l*h*A-d*u*f,this._w=l*h*f-d*u*A;break;case"XZY":this._x=d*h*f-l*u*A,this._y=l*u*f-d*h*A,this._z=l*h*A+d*u*f,this._w=l*h*f+d*u*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],f=e[10],d=n+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-i)*u}else if(n>a&&n>f){const u=2*Math.sqrt(1+n-a-f);this._w=(h-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+l)/u}else if(a>f){const u=2*Math.sqrt(1+a-n-f);this._w=(r-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ge(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),f=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(t=0,e=0,n=0){N.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*h,this.y=n+c*h+a*l-r*f,this.z=i+c*f+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const aa=new N,Fl=new tn;class is{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Nr.copy(n.boundingBox)),Nr.applyMatrix4(t.matrixWorld),this.union(Nr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter($s),Qr.subVectors(this.max,$s),fs.subVectors(t.a,$s),As.subVectors(t.b,$s),ds.subVectors(t.c,$s),pi.subVectors(As,fs),mi.subVectors(ds,As),Ti.subVectors(fs,ds);let e=[0,-pi.z,pi.y,0,-mi.z,mi.y,0,-Ti.z,Ti.y,pi.z,0,-pi.x,mi.z,0,-mi.x,Ti.z,0,-Ti.x,-pi.y,pi.x,0,-mi.y,mi.x,0,-Ti.y,Ti.x,0];return!ca(e,fs,As,ds,Qr)||(e=[1,0,0,0,1,0,0,0,1],!ca(e,fs,As,ds,Qr))?!1:(kr.crossVectors(pi,mi),e=[kr.x,kr.y,kr.z],ca(e,fs,As,ds,Qr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Jn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Jn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Jn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Jn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Jn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Jn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Jn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Jn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Jn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Jn=[new N,new N,new N,new N,new N,new N,new N,new N],Tn=new N,Nr=new is,fs=new N,As=new N,ds=new N,pi=new N,mi=new N,Ti=new N,$s=new N,Qr=new N,kr=new N,Ri=new N;function ca(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ri.fromArray(s,r);const a=i.x*Math.abs(Ri.x)+i.y*Math.abs(Ri.y)+i.z*Math.abs(Ri.z),c=t.dot(Ri),l=e.dot(Ri),h=n.dot(Ri);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const FA=new is,tr=new N,la=new N;class ss{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):FA.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;tr.subVectors(t,this.center);const e=tr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(tr,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(la.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(tr.copy(t.center).add(la)),this.expandByPoint(tr.copy(t.center).sub(la))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Kn=new N,ha=new N,zr=new N,gi=new N,ua=new N,Or=new N,fa=new N;class el{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Kn.copy(this.origin).addScaledVector(this.direction,e),Kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ha.copy(t).add(e).multiplyScalar(.5),zr.copy(e).sub(t).normalize(),gi.copy(this.origin).sub(ha);const r=t.distanceTo(e)*.5,o=-this.direction.dot(zr),a=gi.dot(this.direction),c=-gi.dot(zr),l=gi.lengthSq(),h=Math.abs(1-o*o);let f,d,u,A;if(h>0)if(f=o*c-a,d=o*a-c,A=r*h,f>=0)if(d>=-A)if(d<=A){const g=1/h;f*=g,d*=g,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+l}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;else d<=-A?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l):d<=A?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+l):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+l);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(ha).addScaledVector(zr,d),u}intersectSphere(t,e){Kn.subVectors(t.center,this.origin);const n=Kn.dot(this.direction),i=Kn.dot(Kn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Kn)!==null}intersectTriangle(t,e,n,i,r){ua.subVectors(e,t),Or.subVectors(n,t),fa.crossVectors(ua,Or);let o=this.direction.dot(fa),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;gi.subVectors(this.origin,t);const c=a*this.direction.dot(Or.crossVectors(gi,Or));if(c<0)return null;const l=a*this.direction.dot(ua.cross(gi));if(l<0||c+l>o)return null;const h=-a*gi.dot(fa);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ee{constructor(t,e,n,i,r,o,a,c,l,h,f,d,u,A,g,p){ee.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,f,d,u,A,g,p)}set(t,e,n,i,r,o,a,c,l,h,f,d,u,A,g,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=l,m[6]=h,m[10]=f,m[14]=d,m[3]=u,m[7]=A,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ee().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/ps.setFromMatrixColumn(t,0).length(),r=1/ps.setFromMatrixColumn(t,1).length(),o=1/ps.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*h,u=o*f,A=a*h,g=a*f;e[0]=c*h,e[4]=-c*f,e[8]=l,e[1]=u+A*l,e[5]=d-g*l,e[9]=-a*c,e[2]=g-d*l,e[6]=A+u*l,e[10]=o*c}else if(t.order==="YXZ"){const d=c*h,u=c*f,A=l*h,g=l*f;e[0]=d+g*a,e[4]=A*a-u,e[8]=o*l,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=u*a-A,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*h,u=c*f,A=l*h,g=l*f;e[0]=d-g*a,e[4]=-o*f,e[8]=A+u*a,e[1]=u+A*a,e[5]=o*h,e[9]=g-d*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*h,u=o*f,A=a*h,g=a*f;e[0]=c*h,e[4]=A*l-u,e[8]=d*l+g,e[1]=c*f,e[5]=g*l+d,e[9]=u*l-A,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,u=o*l,A=a*c,g=a*l;e[0]=c*h,e[4]=g-d*f,e[8]=A*f+u,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*f+A,e[10]=d-g*f}else if(t.order==="XZY"){const d=o*c,u=o*l,A=a*c,g=a*l;e[0]=c*h,e[4]=-f,e[8]=l*h,e[1]=d*f+g,e[5]=o*h,e[9]=u*f-A,e[2]=A*f-u,e[6]=a*h,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(NA,t,QA)}lookAt(t,e,n){const i=this.elements;return gn.subVectors(t,e),gn.lengthSq()===0&&(gn.z=1),gn.normalize(),xi.crossVectors(n,gn),xi.lengthSq()===0&&(Math.abs(n.z)===1?gn.x+=1e-4:gn.z+=1e-4,gn.normalize(),xi.crossVectors(n,gn)),xi.normalize(),Gr.crossVectors(gn,xi),i[0]=xi.x,i[4]=Gr.x,i[8]=gn.x,i[1]=xi.y,i[5]=Gr.y,i[9]=gn.y,i[2]=xi.z,i[6]=Gr.z,i[10]=gn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],f=n[5],d=n[9],u=n[13],A=n[2],g=n[6],p=n[10],m=n[14],x=n[3],M=n[7],v=n[11],w=n[15],E=i[0],C=i[4],S=i[8],_=i[12],y=i[1],B=i[5],I=i[9],R=i[13],k=i[2],Q=i[6],P=i[10],z=i[14],T=i[3],q=i[7],j=i[11],nt=i[15];return r[0]=o*E+a*y+c*k+l*T,r[4]=o*C+a*B+c*Q+l*q,r[8]=o*S+a*I+c*P+l*j,r[12]=o*_+a*R+c*z+l*nt,r[1]=h*E+f*y+d*k+u*T,r[5]=h*C+f*B+d*Q+u*q,r[9]=h*S+f*I+d*P+u*j,r[13]=h*_+f*R+d*z+u*nt,r[2]=A*E+g*y+p*k+m*T,r[6]=A*C+g*B+p*Q+m*q,r[10]=A*S+g*I+p*P+m*j,r[14]=A*_+g*R+p*z+m*nt,r[3]=x*E+M*y+v*k+w*T,r[7]=x*C+M*B+v*Q+w*q,r[11]=x*S+M*I+v*P+w*j,r[15]=x*_+M*R+v*z+w*nt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],f=t[6],d=t[10],u=t[14],A=t[3],g=t[7],p=t[11],m=t[15];return A*(+r*c*f-i*l*f-r*a*d+n*l*d+i*a*u-n*c*u)+g*(+e*c*u-e*l*d+r*o*d-i*o*u+i*l*h-r*c*h)+p*(+e*l*f-e*a*u-r*o*f+n*o*u+r*a*h-n*l*h)+m*(-i*a*h-e*c*f+e*a*d+i*o*f-n*o*d+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],f=t[9],d=t[10],u=t[11],A=t[12],g=t[13],p=t[14],m=t[15],x=f*p*l-g*d*l+g*c*u-a*p*u-f*c*m+a*d*m,M=A*d*l-h*p*l-A*c*u+o*p*u+h*c*m-o*d*m,v=h*g*l-A*f*l+A*a*u-o*g*u-h*a*m+o*f*m,w=A*f*c-h*g*c-A*a*d+o*g*d+h*a*p-o*f*p,E=e*x+n*M+i*v+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return t[0]=x*C,t[1]=(g*d*r-f*p*r-g*i*u+n*p*u+f*i*m-n*d*m)*C,t[2]=(a*p*r-g*c*r+g*i*l-n*p*l-a*i*m+n*c*m)*C,t[3]=(f*c*r-a*d*r-f*i*l+n*d*l+a*i*u-n*c*u)*C,t[4]=M*C,t[5]=(h*p*r-A*d*r+A*i*u-e*p*u-h*i*m+e*d*m)*C,t[6]=(A*c*r-o*p*r-A*i*l+e*p*l+o*i*m-e*c*m)*C,t[7]=(o*d*r-h*c*r+h*i*l-e*d*l-o*i*u+e*c*u)*C,t[8]=v*C,t[9]=(A*f*r-h*g*r-A*n*u+e*g*u+h*n*m-e*f*m)*C,t[10]=(o*g*r-A*a*r+A*n*l-e*g*l-o*n*m+e*a*m)*C,t[11]=(h*a*r-o*f*r-h*n*l+e*f*l+o*n*u-e*a*u)*C,t[12]=w*C,t[13]=(h*g*i-A*f*i+A*n*d-e*g*d-h*n*p+e*f*p)*C,t[14]=(A*a*i-o*g*i-A*n*c+e*g*c+o*n*p-e*a*p)*C,t[15]=(o*f*i-h*a*i+h*n*c-e*f*c-o*n*d+e*a*d)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,f=a+a,d=r*l,u=r*h,A=r*f,g=o*h,p=o*f,m=a*f,x=c*l,M=c*h,v=c*f,w=n.x,E=n.y,C=n.z;return i[0]=(1-(g+m))*w,i[1]=(u+v)*w,i[2]=(A-M)*w,i[3]=0,i[4]=(u-v)*E,i[5]=(1-(d+m))*E,i[6]=(p+x)*E,i[7]=0,i[8]=(A+M)*C,i[9]=(p-x)*C,i[10]=(1-(d+g))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=ps.set(i[0],i[1],i[2]).length();const o=ps.set(i[4],i[5],i[6]).length(),a=ps.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Rn.copy(this);const l=1/r,h=1/o,f=1/a;return Rn.elements[0]*=l,Rn.elements[1]*=l,Rn.elements[2]*=l,Rn.elements[4]*=h,Rn.elements[5]*=h,Rn.elements[6]*=h,Rn.elements[8]*=f,Rn.elements[9]*=f,Rn.elements[10]*=f,e.setFromRotationMatrix(Rn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ii){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let u,A;if(a===ii)u=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===Po)u=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ii){const c=this.elements,l=1/(e-t),h=1/(n-i),f=1/(o-r),d=(e+t)*l,u=(n+i)*h;let A,g;if(a===ii)A=(o+r)*f,g=-2*f;else if(a===Po)A=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=g,c[14]=-A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const ps=new N,Rn=new ee,NA=new N(0,0,0),QA=new N(1,1,1),xi=new N,Gr=new N,gn=new N,Nl=new ee,Ql=new tn;class Ye{constructor(t=0,e=0,n=0,i=Ye.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ge(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ge(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Nl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Nl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ye.DEFAULT_ORDER="XYZ";class Bu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let kA=0;const kl=new N,ms=new tn,jn=new ee,Hr=new N,er=new N,zA=new N,OA=new tn,zl=new N(1,0,0),Ol=new N(0,1,0),Gl=new N(0,0,1),Hl={type:"added"},GA={type:"removed"},gs={type:"childadded",child:null},Aa={type:"childremoved",child:null};class Re extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kA++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new N,e=new Ye,n=new tn,i=new N(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ee},normalMatrix:{value:new Kt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.multiply(ms),this}rotateOnWorldAxis(t,e){return ms.setFromAxisAngle(t,e),this.quaternion.premultiply(ms),this}rotateX(t){return this.rotateOnAxis(zl,t)}rotateY(t){return this.rotateOnAxis(Ol,t)}rotateZ(t){return this.rotateOnAxis(Gl,t)}translateOnAxis(t,e){return kl.copy(t).applyQuaternion(this.quaternion),this.position.add(kl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zl,t)}translateY(t){return this.translateOnAxis(Ol,t)}translateZ(t){return this.translateOnAxis(Gl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Hr.copy(t):Hr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),er.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(er,Hr,this.up):jn.lookAt(Hr,er,this.up),this.quaternion.setFromRotationMatrix(jn),i&&(jn.extractRotation(i.matrixWorld),ms.setFromRotationMatrix(jn),this.quaternion.premultiply(ms.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hl),gs.child=t,this.dispatchEvent(gs),gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(GA),Aa.child=t,this.dispatchEvent(Aa),Aa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),jn.multiply(t.parent.matrixWorld)),t.applyMatrix4(jn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hl),gs.child=t,this.dispatchEvent(gs),gs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,t,zA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(er,OA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),A=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),A.length>0&&(n.nodes=A)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new N(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Dn=new N,Zn=new N,da=new N,$n=new N,xs=new N,Ms=new N,Vl=new N,pa=new N,ma=new N,ga=new N,xa=new Ee,Ma=new Ee,va=new Ee;class Un{constructor(t=new N,e=new N,n=new N){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Dn.subVectors(t,e),i.cross(Dn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Dn.subVectors(i,e),Zn.subVectors(n,e),da.subVectors(t,e);const o=Dn.dot(Dn),a=Dn.dot(Zn),c=Dn.dot(da),l=Zn.dot(Zn),h=Zn.dot(da),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(l*c-a*h)*d,A=(o*h-a*c)*d;return r.set(1-u-A,A,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$n.x),c.addScaledVector(o,$n.y),c.addScaledVector(a,$n.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return xa.setScalar(0),Ma.setScalar(0),va.setScalar(0),xa.fromBufferAttribute(t,e),Ma.fromBufferAttribute(t,n),va.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(xa,r.x),o.addScaledVector(Ma,r.y),o.addScaledVector(va,r.z),o}static isFrontFacing(t,e,n,i){return Dn.subVectors(n,e),Zn.subVectors(t,e),Dn.cross(Zn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),Zn.subVectors(this.a,this.b),Dn.cross(Zn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Un.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Un.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Un.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Un.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Un.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;xs.subVectors(i,n),Ms.subVectors(r,n),pa.subVectors(t,n);const c=xs.dot(pa),l=Ms.dot(pa);if(c<=0&&l<=0)return e.copy(n);ma.subVectors(t,i);const h=xs.dot(ma),f=Ms.dot(ma);if(h>=0&&f<=h)return e.copy(i);const d=c*f-h*l;if(d<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(xs,o);ga.subVectors(t,r);const u=xs.dot(ga),A=Ms.dot(ga);if(A>=0&&u<=A)return e.copy(r);const g=u*l-c*A;if(g<=0&&l>=0&&A<=0)return a=l/(l-A),e.copy(n).addScaledVector(Ms,a);const p=h*A-u*f;if(p<=0&&f-h>=0&&u-A>=0)return Vl.subVectors(r,i),a=(f-h)/(f-h+(u-A)),e.copy(i).addScaledVector(Vl,a);const m=1/(p+g+d);return o=g*m,a=d*m,e.copy(n).addScaledVector(xs,o).addScaledVector(Ms,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Tu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Mi={h:0,s:0,l:0},Vr={h:0,s:0,l:0};function Ea(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Z{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,fe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=fe.workingColorSpace){return this.r=t,this.g=e,this.b=n,fe.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=fe.workingColorSpace){if(t=$c(t,1),e=Ge(e,0,1),n=Ge(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Ea(o,r,t+1/3),this.g=Ea(o,r,t),this.b=Ea(o,r,t-1/3)}return fe.toWorkingColorSpace(this,i),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){const n=Tu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ri(t.r),this.g=ri(t.g),this.b=ri(t.b),this}copyLinearToSRGB(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return fe.fromWorkingColorSpace(je.copy(this),t),Math.round(Ge(je.r*255,0,255))*65536+Math.round(Ge(je.g*255,0,255))*256+Math.round(Ge(je.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=fe.workingColorSpace){fe.fromWorkingColorSpace(je.copy(this),e);const n=je.r,i=je.g,r=je.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const f=o-a;switch(l=h<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=fe.workingColorSpace){return fe.fromWorkingColorSpace(je.copy(this),e),t.r=je.r,t.g=je.g,t.b=je.b,t}getStyle(t=we){fe.fromWorkingColorSpace(je.copy(this),t);const e=je.r,n=je.g,i=je.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Mi),this.setHSL(Mi.h+t,Mi.s+e,Mi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Mi),t.getHSL(Vr);const n=xr(Mi.h,Vr.h,e),i=xr(Mi.s,Vr.s,e),r=xr(Mi.l,Vr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const je=new Z;Z.NAMES=Tu;let HA=0;class ci extends Js{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:HA++}),this.uuid=ns(),this.name="",this.blending=Ls,this.side=bi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=rc,this.blendEquation=Oi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Z(0,0,0),this.blendAlpha=0,this.depthFunc=Ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Il,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ls&&(n.blending=this.blending),this.side!==bi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sc&&(n.blendSrc=this.blendSrc),this.blendDst!==rc&&(n.blendDst=this.blendDst),this.blendEquation!==Oi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ns&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Il&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ue extends ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new N,Wr=new pt;class se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Sl,this.updateRanges=[],this.gpuType=hn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wr.fromBufferAttribute(this,e),Wr.applyMatrix3(t),this.setXY(e,Wr.x,Wr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Bs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=sn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Bs(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Bs(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Bs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Bs(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),n=sn(n,this.array),i=sn(i,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Sl&&(t.usage=this.usage),t}}class Ru extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class Du extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Wt extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let VA=0;const Cn=new ee,ya=new Re,vs=new N,xn=new is,nr=new is,ze=new N;class re extends Js{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:VA++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Iu(t)?Du:Ru)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Cn.makeRotationFromQuaternion(t),this.applyMatrix4(Cn),this}rotateX(t){return Cn.makeRotationX(t),this.applyMatrix4(Cn),this}rotateY(t){return Cn.makeRotationY(t),this.applyMatrix4(Cn),this}rotateZ(t){return Cn.makeRotationZ(t),this.applyMatrix4(Cn),this}translate(t,e,n){return Cn.makeTranslation(t,e,n),this.applyMatrix4(Cn),this}scale(t,e,n){return Cn.makeScale(t,e,n),this.applyMatrix4(Cn),this}lookAt(t){return ya.lookAt(t),ya.updateMatrix(),this.applyMatrix4(ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vs).negate(),this.translate(vs.x,vs.y,vs.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Wt(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(ze.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(ze),ze.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(ze)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];nr.setFromBufferAttribute(a),this.morphTargetsRelative?(ze.addVectors(xn.min,nr.min),xn.expandByPoint(ze),ze.addVectors(xn.max,nr.max),xn.expandByPoint(ze)):(xn.expandByPoint(nr.min),xn.expandByPoint(nr.max))}xn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ze.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ze));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ze.fromBufferAttribute(a,l),c&&(vs.fromBufferAttribute(t,l),ze.add(vs)),i=Math.max(i,n.distanceToSquared(ze))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<n.count;S++)a[S]=new N,c[S]=new N;const l=new N,h=new N,f=new N,d=new pt,u=new pt,A=new pt,g=new N,p=new N;function m(S,_,y){l.fromBufferAttribute(n,S),h.fromBufferAttribute(n,_),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,S),u.fromBufferAttribute(r,_),A.fromBufferAttribute(r,y),h.sub(l),f.sub(l),u.sub(d),A.sub(d);const B=1/(u.x*A.y-A.x*u.y);isFinite(B)&&(g.copy(h).multiplyScalar(A.y).addScaledVector(f,-u.y).multiplyScalar(B),p.copy(f).multiplyScalar(u.x).addScaledVector(h,-A.x).multiplyScalar(B),a[S].add(g),a[_].add(g),a[y].add(g),c[S].add(p),c[_].add(p),c[y].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let S=0,_=x.length;S<_;++S){const y=x[S],B=y.start,I=y.count;for(let R=B,k=B+I;R<k;R+=3)m(t.getX(R+0),t.getX(R+1),t.getX(R+2))}const M=new N,v=new N,w=new N,E=new N;function C(S){w.fromBufferAttribute(i,S),E.copy(w);const _=a[S];M.copy(_),M.sub(w.multiplyScalar(w.dot(_))).normalize(),v.crossVectors(E,_);const B=v.dot(c[S])<0?-1:1;o.setXYZW(S,M.x,M.y,M.z,B)}for(let S=0,_=x.length;S<_;++S){const y=x[S],B=y.start,I=y.count;for(let R=B,k=B+I;R<k;R+=3)C(t.getX(R+0)),C(t.getX(R+1)),C(t.getX(R+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const i=new N,r=new N,o=new N,a=new N,c=new N,l=new N,h=new N,f=new N;if(t)for(let d=0,u=t.count;d<u;d+=3){const A=t.getX(d+0),g=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,A),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),a.fromBufferAttribute(n,A),c.fromBufferAttribute(n,g),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),f.subVectors(i,r),h.cross(f),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ze.fromBufferAttribute(t,e),ze.normalize(),t.setXYZ(e,ze.x,ze.y,ze.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,f=a.normalized,d=new l.constructor(c.length*h);let u=0,A=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*h;for(let m=0;m<h;m++)d[A++]=l[u++]}return new se(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new re,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,f=l.length;h<f;h++){const d=l[h],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let f=0,d=l.length;f<d;f++){const u=l[f];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],f=r[l];for(let d=0,u=f.length;d<u;d++)h.push(f[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Wl=new ee,Di=new el,qr=new ss,ql=new N,Xr=new N,Yr=new N,Jr=new N,_a=new N,Kr=new N,Xl=new N,jr=new N;class kt extends Re{constructor(t=new re,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Kr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],f=r[c];h!==0&&(_a.fromBufferAttribute(f,t),o?Kr.addScaledVector(_a,h):Kr.addScaledVector(_a.sub(e),h))}e.add(Kr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(r),Di.copy(t.ray).recast(t.near),!(qr.containsPoint(Di.origin)===!1&&(Di.intersectSphere(qr,ql)===null||Di.origin.distanceToSquared(ql)>(t.far-t.near)**2))&&(Wl.copy(r).invert(),Di.copy(t.ray).applyMatrix4(Wl),!(n.boundingBox!==null&&Di.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Di)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,g=d.length;A<g;A++){const p=d[A],m=o[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let v=x,w=M;v<w;v+=3){const E=a.getX(v),C=a.getX(v+1),S=a.getX(v+2);i=Zr(this,m,t,n,l,h,f,E,C,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const A=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let p=A,m=g;p<m;p+=3){const x=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);i=Zr(this,o,t,n,l,h,f,x,M,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let A=0,g=d.length;A<g;A++){const p=d[A],m=o[p.materialIndex],x=Math.max(p.start,u.start),M=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let v=x,w=M;v<w;v+=3){const E=v,C=v+1,S=v+2;i=Zr(this,m,t,n,l,h,f,E,C,S),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const A=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let p=A,m=g;p<m;p+=3){const x=p,M=p+1,v=p+2;i=Zr(this,o,t,n,l,h,f,x,M,v),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function WA(s,t,e,n,i,r,o,a){let c;if(t.side===$e?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===bi,a),c===null)return null;jr.copy(a),jr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(jr);return l<e.near||l>e.far?null:{distance:l,point:jr.clone(),object:s}}function Zr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Xr),s.getVertexPosition(c,Yr),s.getVertexPosition(l,Jr);const h=WA(s,t,e,n,Xr,Yr,Jr,Xl);if(h){const f=new N;Un.getBarycoord(Xl,Xr,Yr,Jr,f),i&&(h.uv=Un.getInterpolatedAttribute(i,a,c,l,f,new pt)),r&&(h.uv1=Un.getInterpolatedAttribute(r,a,c,l,f,new pt)),o&&(h.normal=Un.getInterpolatedAttribute(o,a,c,l,f,new N),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:c,c:l,normal:new N,materialIndex:0};Un.getNormal(Xr,Yr,Jr,d.normal),h.face=d,h.barycoord=f}return h}class jt extends re{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],f=[];let d=0,u=0;A("z","y","x",-1,-1,n,e,t,o,r,0),A("z","y","x",1,-1,n,e,-t,o,r,1),A("x","z","y",1,1,t,n,e,i,o,2),A("x","z","y",1,-1,t,n,-e,i,o,3),A("x","y","z",1,-1,t,e,n,i,r,4),A("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Wt(l,3)),this.setAttribute("normal",new Wt(h,3)),this.setAttribute("uv",new Wt(f,2));function A(g,p,m,x,M,v,w,E,C,S,_){const y=v/C,B=w/S,I=v/2,R=w/2,k=E/2,Q=C+1,P=S+1;let z=0,T=0;const q=new N;for(let j=0;j<P;j++){const nt=j*B-R;for(let K=0;K<Q;K++){const et=K*y-I;q[g]=et*x,q[p]=nt*M,q[m]=k,l.push(q.x,q.y,q.z),q[g]=0,q[p]=0,q[m]=E>0?1:-1,h.push(q.x,q.y,q.z),f.push(K/C),f.push(1-j/S),z+=1}}for(let j=0;j<S;j++)for(let nt=0;nt<C;nt++){const K=d+nt+Q*j,et=d+nt+Q*(j+1),W=d+(nt+1)+Q*(j+1),it=d+(nt+1)+Q*j;c.push(K,et,it),c.push(et,W,it),T+=6}a.addGroup(u,T,_),u+=T,d+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new jt(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Hs(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function rn(s){const t={};for(let e=0;e<s.length;e++){const n=Hs(s[e]);for(const i in n)t[i]=n[i]}return t}function qA(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Lu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:fe.workingColorSpace}const XA={clone:Hs,merge:rn};var YA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,JA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Xn extends ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=YA,this.fragmentShader=JA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=qA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Pu extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=ii}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const vi=new N,Yl=new pt,Jl=new pt;class dn extends Pu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Gs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(gr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Gs*2*Math.atan(Math.tan(gr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(vi.x,vi.y).multiplyScalar(-t/vi.z),vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vi.x,vi.y).multiplyScalar(-t/vi.z)}getViewSize(t,e){return this.getViewBounds(t,Yl,Jl),e.subVectors(Jl,Yl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(gr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Es=-90,ys=1;class KA extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new dn(Es,ys,t,e);i.layers=this.layers,this.add(i);const r=new dn(Es,ys,t,e);r.layers=this.layers,this.add(r);const o=new dn(Es,ys,t,e);o.layers=this.layers,this.add(o);const a=new dn(Es,ys,t,e);a.layers=this.layers,this.add(a);const c=new dn(Es,ys,t,e);c.layers=this.layers,this.add(c);const l=new dn(Es,ys,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ii)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Po)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(f,d,u),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}}class Uu extends Xe{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Xi,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class jA extends Ji{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Uu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:yn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jt(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:Hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$e,blending:Ci});r.uniforms.tEquirect.value=e;const o=new kt(i,r),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=yn),new KA(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const wa=new N,ZA=new N,$A=new Kt;class ki{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=wa.subVectors(n,e).cross(ZA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(wa),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||$A.getNormalMatrix(t),i=this.coplanarPoint(wa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Li=new ss,$r=new N;class nl{constructor(t=new ki,e=new ki,n=new ki,i=new ki,r=new ki,o=new ki){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ii){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],f=i[6],d=i[7],u=i[8],A=i[9],g=i[10],p=i[11],m=i[12],x=i[13],M=i[14],v=i[15];if(n[0].setComponents(c-r,d-l,p-u,v-m).normalize(),n[1].setComponents(c+r,d+l,p+u,v+m).normalize(),n[2].setComponents(c+o,d+h,p+A,v+x).normalize(),n[3].setComponents(c-o,d-h,p-A,v-x).normalize(),n[4].setComponents(c-a,d-f,p-g,v-M).normalize(),e===ii)n[5].setComponents(c+a,d+f,p+g,v+M).normalize();else if(e===Po)n[5].setComponents(a,f,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Li.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Li.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Li)}intersectsSprite(t){return Li.center.set(0,0,0),Li.radius=.7071067811865476,Li.applyMatrix4(t.matrixWorld),this.intersectsSphere(Li)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if($r.x=i.normal.x>0?t.max.x:t.min.x,$r.y=i.normal.y>0?t.max.y:t.min.y,$r.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint($r)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Fu(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function td(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,f=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){const h=c.array,f=c.updateRanges;if(s.bindBuffer(l,a),f.length===0)s.bufferSubData(l,0,h);else{f.sort((u,A)=>u.start-A.start);let d=0;for(let u=1;u<f.length;u++){const A=f[d],g=f[u];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++d,f[d]=g)}f.length=d+1;for(let u=0,A=f.length;u<A;u++){const g=f[u];s.bufferSubData(l,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class Fe extends re{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,f=t/a,d=e/c,u=[],A=[],g=[],p=[];for(let m=0;m<h;m++){const x=m*d-o;for(let M=0;M<l;M++){const v=M*f-r;A.push(v,-x,0),g.push(0,0,1),p.push(M/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const M=x+l*m,v=x+l*(m+1),w=x+1+l*(m+1),E=x+1+l*m;u.push(M,v,E),u.push(v,w,E)}this.setIndex(u),this.setAttribute("position",new Wt(A,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fe(t.width,t.height,t.widthSegments,t.heightSegments)}}var ed=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,nd=`#ifdef USE_ALPHAHASH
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
#endif`,id=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,sd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,rd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,od=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ad=`#ifdef USE_AOMAP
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
#endif`,cd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ld=`#ifdef USE_BATCHING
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
#endif`,hd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ad=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,dd=`#ifdef USE_IRIDESCENCE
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
#endif`,pd=`#ifdef USE_BUMPMAP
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
#endif`,md=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,vd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,_d=`#if defined( USE_COLOR_ALPHA )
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
#endif`,wd=`#define PI 3.141592653589793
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
} // validated`,Cd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Id=`vec3 transformedNormal = objectNormal;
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
#endif`,Sd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Pd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Nd=`#ifdef USE_ENVMAP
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
#endif`,Qd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Od=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gd=`#ifdef USE_GRADIENTMAP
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
}`,Hd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Wd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,qd=`uniform bool receiveShadow;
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
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,Yd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zd=`PhysicalMaterial material;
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
#endif`,$d=`struct PhysicalMaterial {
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
}`,t0=`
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
#endif`,e0=`#if defined( RE_IndirectDiffuse )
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
#endif`,n0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,i0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,s0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,r0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,o0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,a0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,c0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,l0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,h0=`#if defined( USE_POINTS_UV )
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
#endif`,u0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,f0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,d0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,p0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,m0=`#ifdef USE_MORPHTARGETS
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
#endif`,g0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,x0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,M0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,v0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,E0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,y0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_0=`#ifdef USE_NORMALMAP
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
#endif`,w0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,C0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,I0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,S0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,b0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,B0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,T0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,R0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,D0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,L0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,P0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,U0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,F0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,N0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Q0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,k0=`float getShadowMask() {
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
}`,z0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,O0=`#ifdef USE_SKINNING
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
#endif`,G0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,H0=`#ifdef USE_SKINNING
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
#endif`,V0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,W0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,X0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Y0=`#ifdef USE_TRANSMISSION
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
#endif`,J0=`#ifdef USE_TRANSMISSION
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
#endif`,K0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,j0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Z0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const tp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ep=`uniform sampler2D t2D;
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`#ifdef ENVMAP_TYPE_CUBE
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,op=`#include <common>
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
}`,ap=`#if DEPTH_PACKING == 3200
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
}`,cp=`#define DISTANCE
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
}`,lp=`#define DISTANCE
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
}`,hp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fp=`uniform float scale;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,dp=`#include <common>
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
}`,pp=`uniform vec3 diffuse;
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define LAMBERT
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
}`,xp=`#define MATCAP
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
}`,Mp=`#define MATCAP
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
}`,vp=`#define NORMAL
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
}`,Ep=`#define NORMAL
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
}`,yp=`#define PHONG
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
}`,_p=`#define PHONG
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
}`,wp=`#define STANDARD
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
}`,Cp=`#define STANDARD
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
}`,Ip=`#define TOON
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
}`,Sp=`#define TOON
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
}`,bp=`uniform float size;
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
}`,Bp=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,Rp=`uniform vec3 color;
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
}`,Dp=`uniform float rotation;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:ed,alphahash_pars_fragment:nd,alphamap_fragment:id,alphamap_pars_fragment:sd,alphatest_fragment:rd,alphatest_pars_fragment:od,aomap_fragment:ad,aomap_pars_fragment:cd,batching_pars_vertex:ld,batching_vertex:hd,begin_vertex:ud,beginnormal_vertex:fd,bsdfs:Ad,iridescence_fragment:dd,bumpmap_pars_fragment:pd,clipping_planes_fragment:md,clipping_planes_pars_fragment:gd,clipping_planes_pars_vertex:xd,clipping_planes_vertex:Md,color_fragment:vd,color_pars_fragment:Ed,color_pars_vertex:yd,color_vertex:_d,common:wd,cube_uv_reflection_fragment:Cd,defaultnormal_vertex:Id,displacementmap_pars_vertex:Sd,displacementmap_vertex:bd,emissivemap_fragment:Bd,emissivemap_pars_fragment:Td,colorspace_fragment:Rd,colorspace_pars_fragment:Dd,envmap_fragment:Ld,envmap_common_pars_fragment:Pd,envmap_pars_fragment:Ud,envmap_pars_vertex:Fd,envmap_physical_pars_fragment:Xd,envmap_vertex:Nd,fog_vertex:Qd,fog_pars_vertex:kd,fog_fragment:zd,fog_pars_fragment:Od,gradientmap_pars_fragment:Gd,lightmap_pars_fragment:Hd,lights_lambert_fragment:Vd,lights_lambert_pars_fragment:Wd,lights_pars_begin:qd,lights_toon_fragment:Yd,lights_toon_pars_fragment:Jd,lights_phong_fragment:Kd,lights_phong_pars_fragment:jd,lights_physical_fragment:Zd,lights_physical_pars_fragment:$d,lights_fragment_begin:t0,lights_fragment_maps:e0,lights_fragment_end:n0,logdepthbuf_fragment:i0,logdepthbuf_pars_fragment:s0,logdepthbuf_pars_vertex:r0,logdepthbuf_vertex:o0,map_fragment:a0,map_pars_fragment:c0,map_particle_fragment:l0,map_particle_pars_fragment:h0,metalnessmap_fragment:u0,metalnessmap_pars_fragment:f0,morphinstance_vertex:A0,morphcolor_vertex:d0,morphnormal_vertex:p0,morphtarget_pars_vertex:m0,morphtarget_vertex:g0,normal_fragment_begin:x0,normal_fragment_maps:M0,normal_pars_fragment:v0,normal_pars_vertex:E0,normal_vertex:y0,normalmap_pars_fragment:_0,clearcoat_normal_fragment_begin:w0,clearcoat_normal_fragment_maps:C0,clearcoat_pars_fragment:I0,iridescence_pars_fragment:S0,opaque_fragment:b0,packing:B0,premultiplied_alpha_fragment:T0,project_vertex:R0,dithering_fragment:D0,dithering_pars_fragment:L0,roughnessmap_fragment:P0,roughnessmap_pars_fragment:U0,shadowmap_pars_fragment:F0,shadowmap_pars_vertex:N0,shadowmap_vertex:Q0,shadowmask_pars_fragment:k0,skinbase_vertex:z0,skinning_pars_vertex:O0,skinning_vertex:G0,skinnormal_vertex:H0,specularmap_fragment:V0,specularmap_pars_fragment:W0,tonemapping_fragment:q0,tonemapping_pars_fragment:X0,transmission_fragment:Y0,transmission_pars_fragment:J0,uv_pars_fragment:K0,uv_pars_vertex:j0,uv_vertex:Z0,worldpos_vertex:$0,background_vert:tp,background_frag:ep,backgroundCube_vert:np,backgroundCube_frag:ip,cube_vert:sp,cube_frag:rp,depth_vert:op,depth_frag:ap,distanceRGBA_vert:cp,distanceRGBA_frag:lp,equirect_vert:hp,equirect_frag:up,linedashed_vert:fp,linedashed_frag:Ap,meshbasic_vert:dp,meshbasic_frag:pp,meshlambert_vert:mp,meshlambert_frag:gp,meshmatcap_vert:xp,meshmatcap_frag:Mp,meshnormal_vert:vp,meshnormal_frag:Ep,meshphong_vert:yp,meshphong_frag:_p,meshphysical_vert:wp,meshphysical_frag:Cp,meshtoon_vert:Ip,meshtoon_frag:Sp,points_vert:bp,points_frag:Bp,shadow_vert:Tp,shadow_frag:Rp,sprite_vert:Dp,sprite_frag:Lp},St={common:{diffuse:{value:new Z(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Kt}},envmap:{envMap:{value:null},envMapRotation:{value:new Kt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Kt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Z(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Z(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0},uvTransform:{value:new Kt}},sprite:{diffuse:{value:new Z(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Kt},alphaMap:{value:null},alphaMapTransform:{value:new Kt},alphaTest:{value:0}}},Gn={basic:{uniforms:rn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:rn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Z(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:rn([St.common,St.specularmap,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.fog,St.lights,{emissive:{value:new Z(0)},specular:{value:new Z(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:rn([St.common,St.envmap,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.roughnessmap,St.metalnessmap,St.fog,St.lights,{emissive:{value:new Z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:rn([St.common,St.aomap,St.lightmap,St.emissivemap,St.bumpmap,St.normalmap,St.displacementmap,St.gradientmap,St.fog,St.lights,{emissive:{value:new Z(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:rn([St.common,St.bumpmap,St.normalmap,St.displacementmap,St.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:rn([St.points,St.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:rn([St.common,St.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:rn([St.common,St.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:rn([St.common,St.bumpmap,St.normalmap,St.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:rn([St.sprite,St.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Kt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:rn([St.common,St.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:rn([St.lights,St.fog,{color:{value:new Z(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Gn.physical={uniforms:rn([Gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Kt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Kt},sheen:{value:0},sheenColor:{value:new Z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Kt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Kt},attenuationDistance:{value:0},attenuationColor:{value:new Z(0)},specularColor:{value:new Z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Kt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Kt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};const to={r:0,b:0,g:0},Pi=new Ye,Pp=new ee;function Up(s,t,e,n,i,r,o){const a=new Z(0);let c=r===!0?0:1,l,h,f=null,d=0,u=null;function A(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function g(x){let M=!1;const v=A(x);v===null?m(a,c):v&&v.isColor&&(m(v,1),M=!0);const w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,o):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(x,M){const v=A(M);v&&(v.isCubeTexture||v.mapping===Wo)?(h===void 0&&(h=new kt(new jt(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:Hs(Gn.backgroundCube.uniforms),vertexShader:Gn.backgroundCube.vertexShader,fragmentShader:Gn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Pi.copy(M.backgroundRotation),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pp.makeRotationFromEuler(Pi)),h.material.toneMapped=fe.getTransfer(v.colorSpace)!==Me,(f!==v||d!==v.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,u=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new kt(new Fe(2,2),new Xn({name:"BackgroundMaterial",uniforms:Hs(Gn.background.uniforms),vertexShader:Gn.background.vertexShader,fragmentShader:Gn.background.fragmentShader,side:bi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=fe.getTransfer(v.colorSpace)!==Me,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function m(x,M){x.getRGB(to,Lu(s)),n.buffers.color.setClear(to.r,to.g,to.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(x,M=1){a.set(x),c=M,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:g,addToRenderList:p}}function Fp(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(y,B,I,R,k){let Q=!1;const P=f(R,I,B);r!==P&&(r=P,l(r.object)),Q=u(y,R,I,k),Q&&A(y,R,I,k),k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,v(y,B,I,R),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function c(){return s.createVertexArray()}function l(y){return s.bindVertexArray(y)}function h(y){return s.deleteVertexArray(y)}function f(y,B,I){const R=I.wireframe===!0;let k=n[y.id];k===void 0&&(k={},n[y.id]=k);let Q=k[B.id];Q===void 0&&(Q={},k[B.id]=Q);let P=Q[R];return P===void 0&&(P=d(c()),Q[R]=P),P}function d(y){const B=[],I=[],R=[];for(let k=0;k<e;k++)B[k]=0,I[k]=0,R[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:I,attributeDivisors:R,object:y,attributes:{},index:null}}function u(y,B,I,R){const k=r.attributes,Q=B.attributes;let P=0;const z=I.getAttributes();for(const T in z)if(z[T].location>=0){const j=k[T];let nt=Q[T];if(nt===void 0&&(T==="instanceMatrix"&&y.instanceMatrix&&(nt=y.instanceMatrix),T==="instanceColor"&&y.instanceColor&&(nt=y.instanceColor)),j===void 0||j.attribute!==nt||nt&&j.data!==nt.data)return!0;P++}return r.attributesNum!==P||r.index!==R}function A(y,B,I,R){const k={},Q=B.attributes;let P=0;const z=I.getAttributes();for(const T in z)if(z[T].location>=0){let j=Q[T];j===void 0&&(T==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),T==="instanceColor"&&y.instanceColor&&(j=y.instanceColor));const nt={};nt.attribute=j,j&&j.data&&(nt.data=j.data),k[T]=nt,P++}r.attributes=k,r.attributesNum=P,r.index=R}function g(){const y=r.newAttributes;for(let B=0,I=y.length;B<I;B++)y[B]=0}function p(y){m(y,0)}function m(y,B){const I=r.newAttributes,R=r.enabledAttributes,k=r.attributeDivisors;I[y]=1,R[y]===0&&(s.enableVertexAttribArray(y),R[y]=1),k[y]!==B&&(s.vertexAttribDivisor(y,B),k[y]=B)}function x(){const y=r.newAttributes,B=r.enabledAttributes;for(let I=0,R=B.length;I<R;I++)B[I]!==y[I]&&(s.disableVertexAttribArray(I),B[I]=0)}function M(y,B,I,R,k,Q,P){P===!0?s.vertexAttribIPointer(y,B,I,k,Q):s.vertexAttribPointer(y,B,I,R,k,Q)}function v(y,B,I,R){g();const k=R.attributes,Q=I.getAttributes(),P=B.defaultAttributeValues;for(const z in Q){const T=Q[z];if(T.location>=0){let q=k[z];if(q===void 0&&(z==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),z==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),q!==void 0){const j=q.normalized,nt=q.itemSize,K=t.get(q);if(K===void 0)continue;const et=K.buffer,W=K.type,it=K.bytesPerElement,at=W===s.INT||W===s.UNSIGNED_INT||q.gpuType===Xc;if(q.isInterleavedBufferAttribute){const ht=q.data,rt=ht.stride,vt=q.offset;if(ht.isInstancedInterleavedBuffer){for(let Et=0;Et<T.locationSize;Et++)m(T.location+Et,ht.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Et=0;Et<T.locationSize;Et++)p(T.location+Et);s.bindBuffer(s.ARRAY_BUFFER,et);for(let Et=0;Et<T.locationSize;Et++)M(T.location+Et,nt/T.locationSize,W,j,rt*it,(vt+nt/T.locationSize*Et)*it,at)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<T.locationSize;ht++)m(T.location+ht,q.meshPerAttribute);y.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<T.locationSize;ht++)p(T.location+ht);s.bindBuffer(s.ARRAY_BUFFER,et);for(let ht=0;ht<T.locationSize;ht++)M(T.location+ht,nt/T.locationSize,W,j,nt*it,nt/T.locationSize*ht*it,at)}}else if(P!==void 0){const j=P[z];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(T.location,j);break;case 3:s.vertexAttrib3fv(T.location,j);break;case 4:s.vertexAttrib4fv(T.location,j);break;default:s.vertexAttrib1fv(T.location,j)}}}}x()}function w(){S();for(const y in n){const B=n[y];for(const I in B){const R=B[I];for(const k in R)h(R[k].object),delete R[k];delete B[I]}delete n[y]}}function E(y){if(n[y.id]===void 0)return;const B=n[y.id];for(const I in B){const R=B[I];for(const k in R)h(R[k].object),delete R[k];delete B[I]}delete n[y.id]}function C(y){for(const B in n){const I=n[B];if(I[y.id]===void 0)continue;const R=I[y.id];for(const k in R)h(R[k].object),delete R[k];delete I[y.id]}}function S(){_(),o=!0,r!==i&&(r=i,l(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:S,resetDefaultState:_,dispose:w,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:g,enableAttribute:p,disableUnusedAttributes:x}}function Np(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,f){f!==0&&(s.drawArraysInstanced(n,l,h,f),e.update(h,n,f))}function a(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,f);let u=0;for(let A=0;A<f;A++)u+=h[A];e.update(u,n,1)}function c(l,h,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let A=0;A<l.length;A++)o(l[A],h[A],d[A]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,f);let A=0;for(let g=0;g<f;g++)A+=h[g]*d[g];e.update(A,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Qp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==qe&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const S=C===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Oe&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==hn&&!S)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),M=s.getParameter(s.MAX_VARYING_VECTORS),v=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=A>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:w,maxSamples:E}}function kp(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new ki,a=new Kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=h(f,d,0)},this.setState=function(f,d,u){const A=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,m=s.get(f);if(!i||A===null||A.length===0||r&&!p)r?h(null):l();else{const x=r?0:n,M=x*4;let v=m.clippingState||null;c.value=v,v=h(A,d,M,u);for(let w=0;w!==M;++w)v[w]=e[w];m.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(f,d,u,A){const g=f!==null?f.length:0;let p=null;if(g!==0){if(p=c.value,A!==!0||p===null){const m=u+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=u;M!==g;++M,v+=4)o.copy(f[M]).applyMatrix4(x,a),o.normal.toArray(p,v),p[v+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function zp(s){let t=new WeakMap;function e(o,a){return a===Ac?o.mapping=Xi:a===dc&&(o.mapping=Qs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ac||a===dc)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new jA(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class Nu extends Pu{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ts=4,Kl=[.125,.215,.35,.446,.526,.582],Gi=20,Ca=new Nu,jl=new Z;let Ia=null,Sa=0,ba=0,Ba=!1;const zi=(1+Math.sqrt(5))/2,_s=1/zi,Zl=[new N(-zi,_s,0),new N(zi,_s,0),new N(-_s,0,zi),new N(_s,0,zi),new N(0,zi,-_s),new N(0,zi,_s),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class Pc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Ia=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ia,Sa,ba),this._renderer.xr.enabled=Ba,t.scissorTest=!1,eo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Xi||t.mapping===Qs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ia=this._renderer.getRenderTarget(),Sa=this._renderer.getActiveCubeFace(),ba=this._renderer.getActiveMipmapLevel(),Ba=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:yn,minFilter:yn,generateMipmaps:!1,type:Fn,format:qe,colorSpace:es,depthBuffer:!1},i=$l(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$l(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Op(r)),this._blurMaterial=Gp(r,t,e)}return i}_compileMaterial(t){const e=new kt(this._lodPlanes[0],t);this._renderer.compile(e,Ca)}_sceneToCubeUV(t,e,n,i){const a=new dn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,d=h.toneMapping;h.getClearColor(jl),h.toneMapping=Ii,h.autoClear=!1;const u=new Ue({name:"PMREM.Background",side:$e,depthWrite:!1,depthTest:!1}),A=new kt(new jt,u);let g=!1;const p=t.background;p?p.isColor&&(u.color.copy(p),t.background=null,g=!0):(u.color.copy(jl),g=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(l[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,l[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,l[m]));const M=this._cubeSize;eo(i,x*M,m>2?M:0,M,M),h.setRenderTarget(i),g&&h.render(A,a),h.render(t,a)}A.geometry.dispose(),A.material.dispose(),h.toneMapping=d,h.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Xi||t.mapping===Qs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new kt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;eo(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Ca)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Zl[(i-r-1)%Zl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new kt(this._lodPlanes[i],l),d=l.uniforms,u=this._sizeLods[n]-1,A=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Gi-1),g=r/A,p=isFinite(r)?1+Math.floor(h*g):Gi;p>Gi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Gi}`);const m=[];let x=0;for(let C=0;C<Gi;++C){const S=C/g,_=Math.exp(-S*S/2);m.push(_),C===0?x+=_:C<p&&(x+=2*_)}for(let C=0;C<m.length;C++)m[C]=m[C]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:M}=this;d.dTheta.value=A,d.mipInt.value=M-n;const v=this._sizeLods[i],w=3*v*(i>M-Ts?i-M+Ts:0),E=4*(this._cubeSize-v);eo(e,w,E,3*v,2*v),c.setRenderTarget(e),c.render(f,Ca)}}function Op(s){const t=[],e=[],n=[];let i=s;const r=s-Ts+1+Kl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-Ts?c=Kl[o-s+Ts-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,f=1+l,d=[h,h,f,h,f,f,h,h,f,f,h,f],u=6,A=6,g=3,p=2,m=1,x=new Float32Array(g*A*u),M=new Float32Array(p*A*u),v=new Float32Array(m*A*u);for(let E=0;E<u;E++){const C=E%3*2/3-1,S=E>2?0:-1,_=[C,S,0,C+2/3,S,0,C+2/3,S+1,0,C,S,0,C+2/3,S+1,0,C,S+1,0];x.set(_,g*A*E),M.set(d,p*A*E);const y=[E,E,E,E,E,E];v.set(y,m*A*E)}const w=new re;w.setAttribute("position",new se(x,g)),w.setAttribute("uv",new se(M,p)),w.setAttribute("faceIndex",new se(v,m)),t.push(w),i>Ts&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function $l(s,t,e){const n=new Ji(s,t,e);return n.texture.mapping=Wo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function eo(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Gp(s,t,e){const n=new Float32Array(Gi),i=new N(0,1,0);return new Xn({name:"SphericalGaussianBlur",defines:{n:Gi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:il(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function th(){return new Xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:il(),fragmentShader:`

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
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function eh(){return new Xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:il(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ci,depthTest:!1,depthWrite:!1})}function il(){return`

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
	`}function Hp(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ac||c===dc,h=c===Xi||c===Qs;if(l||h){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new Pc(s)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new Pc(s)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Vp(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&fr("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Wp(s,t,e,n){const i={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const A in d.attributes)t.remove(d.attributes[A]);for(const A in d.morphAttributes){const g=d.morphAttributes[A];for(let p=0,m=g.length;p<m;p++)t.remove(g[p])}d.removeEventListener("dispose",o),delete i[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const A in d)t.update(d[A],s.ARRAY_BUFFER);const u=f.morphAttributes;for(const A in u){const g=u[A];for(let p=0,m=g.length;p<m;p++)t.update(g[p],s.ARRAY_BUFFER)}}function l(f){const d=[],u=f.index,A=f.attributes.position;let g=0;if(u!==null){const x=u.array;g=u.version;for(let M=0,v=x.length;M<v;M+=3){const w=x[M+0],E=x[M+1],C=x[M+2];d.push(w,E,E,C,C,w)}}else if(A!==void 0){const x=A.array;g=A.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const w=M+0,E=M+1,C=M+2;d.push(w,E,E,C,C,w)}}else return;const p=new(Iu(d)?Du:Ru)(d,1);p.version=g;const m=r.get(f);m&&t.remove(m),r.set(f,p)}function h(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:h}}function qp(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function l(d,u,A){A!==0&&(s.drawElementsInstanced(n,u,r,d*o,A),e.update(u,n,A))}function h(d,u,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,A);let p=0;for(let m=0;m<A;m++)p+=u[m];e.update(p,n,1)}function f(d,u,A,g){if(A===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)l(d[m]/o,u[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,g,0,A);let m=0;for(let x=0;x<A;x++)m+=u[x]*g[x];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function Xp(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Yp(s,t,e){const n=new WeakMap,i=new Ee;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let _=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();const u=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let M=0;u===!0&&(M=1),A===!0&&(M=2),g===!0&&(M=3);let v=a.attributes.position.count*M,w=1;v>t.maxTextureSize&&(w=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);const E=new Float32Array(v*w*4*f),C=new tl(E,v,w,f);C.type=hn,C.needsUpdate=!0;const S=M*4;for(let y=0;y<f;y++){const B=p[y],I=m[y],R=x[y],k=v*w*4*y;for(let Q=0;Q<B.count;Q++){const P=Q*S;u===!0&&(i.fromBufferAttribute(B,Q),E[k+P+0]=i.x,E[k+P+1]=i.y,E[k+P+2]=i.z,E[k+P+3]=0),A===!0&&(i.fromBufferAttribute(I,Q),E[k+P+4]=i.x,E[k+P+5]=i.y,E[k+P+6]=i.z,E[k+P+7]=0),g===!0&&(i.fromBufferAttribute(R,Q),E[k+P+8]=i.x,E[k+P+9]=i.y,E[k+P+10]=i.z,E[k+P+11]=R.itemSize===4?i.w:1)}}d={count:f,texture:C,size:new pt(v,w)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<l.length;g++)u+=l[g];const A=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",A),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Jp(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,f=t.get(c,h);if(i.get(f)!==l&&(t.update(f),i.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return f}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class Qu extends Xe{constructor(t,e,n,i,r,o,a,c,l,h=Ps){if(h!==Ps&&h!==Os)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ps&&(n=Yi),n===void 0&&h===Os&&(n=zs),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:wn,this.minFilter=c!==void 0?c:wn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const ku=new Xe,nh=new Qu(1,1),zu=new tl,Ou=new bu,Gu=new Uu,ih=[],sh=[],rh=new Float32Array(16),oh=new Float32Array(9),ah=new Float32Array(4);function Ks(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=ih[i];if(r===void 0&&(r=new Float32Array(i),ih[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ne(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Qe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Yo(s,t){let e=sh[t];e===void 0&&(e=new Int32Array(t),sh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Kp(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function jp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2fv(this.addr,t),Qe(e,t)}}function Zp(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;s.uniform3fv(this.addr,t),Qe(e,t)}}function $p(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4fv(this.addr,t),Qe(e,t)}}function tm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ne(e,n))return;ah.set(n),s.uniformMatrix2fv(this.addr,!1,ah),Qe(e,n)}}function em(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ne(e,n))return;oh.set(n),s.uniformMatrix3fv(this.addr,!1,oh),Qe(e,n)}}function nm(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ne(e,n))return;rh.set(n),s.uniformMatrix4fv(this.addr,!1,rh),Qe(e,n)}}function im(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function sm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2iv(this.addr,t),Qe(e,t)}}function rm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3iv(this.addr,t),Qe(e,t)}}function om(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4iv(this.addr,t),Qe(e,t)}}function am(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function cm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;s.uniform2uiv(this.addr,t),Qe(e,t)}}function lm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;s.uniform3uiv(this.addr,t),Qe(e,t)}}function hm(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;s.uniform4uiv(this.addr,t),Qe(e,t)}}function um(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(nh.compareFunction=Cu,r=nh):r=ku,e.setTexture2D(t||r,i)}function fm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ou,i)}function Am(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||Gu,i)}function dm(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||zu,i)}function pm(s){switch(s){case 5126:return Kp;case 35664:return jp;case 35665:return Zp;case 35666:return $p;case 35674:return tm;case 35675:return em;case 35676:return nm;case 5124:case 35670:return im;case 35667:case 35671:return sm;case 35668:case 35672:return rm;case 35669:case 35673:return om;case 5125:return am;case 36294:return cm;case 36295:return lm;case 36296:return hm;case 35678:case 36198:case 36298:case 36306:case 35682:return um;case 35679:case 36299:case 36307:return fm;case 35680:case 36300:case 36308:case 36293:return Am;case 36289:case 36303:case 36311:case 36292:return dm}}function mm(s,t){s.uniform1fv(this.addr,t)}function gm(s,t){const e=Ks(t,this.size,2);s.uniform2fv(this.addr,e)}function xm(s,t){const e=Ks(t,this.size,3);s.uniform3fv(this.addr,e)}function Mm(s,t){const e=Ks(t,this.size,4);s.uniform4fv(this.addr,e)}function vm(s,t){const e=Ks(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Em(s,t){const e=Ks(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function ym(s,t){const e=Ks(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function _m(s,t){s.uniform1iv(this.addr,t)}function wm(s,t){s.uniform2iv(this.addr,t)}function Cm(s,t){s.uniform3iv(this.addr,t)}function Im(s,t){s.uniform4iv(this.addr,t)}function Sm(s,t){s.uniform1uiv(this.addr,t)}function bm(s,t){s.uniform2uiv(this.addr,t)}function Bm(s,t){s.uniform3uiv(this.addr,t)}function Tm(s,t){s.uniform4uiv(this.addr,t)}function Rm(s,t,e){const n=this.cache,i=t.length,r=Yo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||ku,r[o])}function Dm(s,t,e){const n=this.cache,i=t.length,r=Yo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||Ou,r[o])}function Lm(s,t,e){const n=this.cache,i=t.length,r=Yo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||Gu,r[o])}function Pm(s,t,e){const n=this.cache,i=t.length,r=Yo(e,i);Ne(n,r)||(s.uniform1iv(this.addr,r),Qe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||zu,r[o])}function Um(s){switch(s){case 5126:return mm;case 35664:return gm;case 35665:return xm;case 35666:return Mm;case 35674:return vm;case 35675:return Em;case 35676:return ym;case 5124:case 35670:return _m;case 35667:case 35671:return wm;case 35668:case 35672:return Cm;case 35669:case 35673:return Im;case 5125:return Sm;case 36294:return bm;case 36295:return Bm;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Dm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Pm}}class Fm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pm(e.type)}}class Nm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Um(e.type)}}class Qm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const Ta=/(\w+)(\])?(\[|\.)?/g;function ch(s,t){s.seq.push(t),s.map[t.id]=t}function km(s,t,e){const n=s.name,i=n.length;for(Ta.lastIndex=0;;){const r=Ta.exec(n),o=Ta.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){ch(e,l===void 0?new Fm(a,s,t):new Nm(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Qm(a),ch(e,f)),e=f}}}class _o{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);km(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function lh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const zm=37297;let Om=0;function Gm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const hh=new Kt;function Hm(s){fe._getMatrix(hh,fe.workingColorSpace,s);const t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(fe.getTransfer(s)){case Xo:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function uh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Gm(s.getShaderSource(t),o)}else return i}function Vm(s,t){const e=Hm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wm(s,t){let e;switch(t){case Jf:e="Linear";break;case Kf:e="Reinhard";break;case jf:e="Cineon";break;case pu:e="ACESFilmic";break;case $f:e="AgX";break;case tA:e="Neutral";break;case Zf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const no=new N;function qm(){fe.getLuminanceCoefficients(no);const s=no.x.toFixed(4),t=no.y.toFixed(4),e=no.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ar).join(`
`)}function Ym(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Jm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ar(s){return s!==""}function fh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ah(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Km=/^[ \t]*#include +<([\w\d./]+)>/gm;function Uc(s){return s.replace(Km,Zm)}const jm=new Map;function Zm(s,t){let e=te[t];if(e===void 0){const n=jm.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Uc(e)}const $m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function dh(s){return s.replace($m,tg)}function tg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function ph(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function eg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Au?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===du?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===ei&&(t="SHADOWMAP_TYPE_VSM"),t}function ng(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Xi:case Qs:t="ENVMAP_TYPE_CUBE";break;case Wo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ig(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Qs&&(t="ENVMAP_MODE_REFRACTION"),t}function sg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Vo:t="ENVMAP_BLENDING_MULTIPLY";break;case Xf:t="ENVMAP_BLENDING_MIX";break;case Yf:t="ENVMAP_BLENDING_ADD";break}return t}function rg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function og(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=eg(e),l=ng(e),h=ig(e),f=sg(e),d=rg(e),u=Xm(e),A=Ym(r),g=i.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Ar).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Ar).join(`
`),m.length>0&&(m+=`
`)):(p=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ar).join(`
`),m=[ph(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?te.tonemapping_pars_fragment:"",e.toneMapping!==Ii?Wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,Vm("linearToOutputTexel",e.outputColorSpace),qm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ar).join(`
`)),o=Uc(o),o=fh(o,e),o=Ah(o,e),a=Uc(a),a=fh(a,e),a=Ah(a,e),o=dh(o),a=dh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===bl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===bl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=x+p+o,v=x+m+a,w=lh(i,i.VERTEX_SHADER,M),E=lh(i,i.FRAGMENT_SHADER,v);i.attachShader(g,w),i.attachShader(g,E),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function C(B){if(s.debug.checkShaderErrors){const I=i.getProgramInfoLog(g).trim(),R=i.getShaderInfoLog(w).trim(),k=i.getShaderInfoLog(E).trim();let Q=!0,P=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,w,E);else{const z=uh(i,w,"vertex"),T=uh(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+I+`
`+z+`
`+T)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(R===""||k==="")&&(P=!1);P&&(B.diagnostics={runnable:Q,programLog:I,vertexShader:{log:R,prefix:p},fragmentShader:{log:k,prefix:m}})}i.deleteShader(w),i.deleteShader(E),S=new _o(i,g),_=Jm(i,g)}let S;this.getUniforms=function(){return S===void 0&&C(this),S};let _;this.getAttributes=function(){return _===void 0&&C(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,zm)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Om++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=w,this.fragmentShader=E,this}let ag=0;class cg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new lg(t),e.set(t,n)),n}}class lg{constructor(t){this.id=ag++,this.code=t,this.usedTimes=0}}function hg(s,t,e,n,i,r,o){const a=new Bu,c=new cg,l=new Set,h=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures;let u=i.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return l.add(_),_===0?"uv":`uv${_}`}function p(_,y,B,I,R){const k=I.fog,Q=R.geometry,P=_.isMeshStandardMaterial?I.environment:null,z=(_.isMeshStandardMaterial?e:t).get(_.envMap||P),T=z&&z.mapping===Wo?z.image.height:null,q=A[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const j=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,nt=j!==void 0?j.length:0;let K=0;Q.morphAttributes.position!==void 0&&(K=1),Q.morphAttributes.normal!==void 0&&(K=2),Q.morphAttributes.color!==void 0&&(K=3);let et,W,it,at;if(q){const ce=Gn[q];et=ce.vertexShader,W=ce.fragmentShader}else et=_.vertexShader,W=_.fragmentShader,c.update(_),it=c.getVertexShaderID(_),at=c.getFragmentShaderID(_);const ht=s.getRenderTarget(),rt=s.state.buffers.depth.getReversed(),vt=R.isInstancedMesh===!0,Et=R.isBatchedMesh===!0,Mt=!!_.map,$=!!_.matcap,lt=!!z,F=!!_.aoMap,_t=!!_.lightMap,ut=!!_.bumpMap,bt=!!_.normalMap,xt=!!_.displacementMap,zt=!!_.emissiveMap,Dt=!!_.metalnessMap,U=!!_.roughnessMap,b=_.anisotropy>0,X=_.clearcoat>0,st=_.dispersion>0,ft=_.iridescence>0,ot=_.sheen>0,Qt=_.transmission>0,wt=b&&!!_.anisotropyMap,Tt=X&&!!_.clearcoatMap,Zt=X&&!!_.clearcoatNormalMap,mt=X&&!!_.clearcoatRoughnessMap,Pt=ft&&!!_.iridescenceMap,Vt=ft&&!!_.iridescenceThicknessMap,Ht=ot&&!!_.sheenColorMap,Lt=ot&&!!_.sheenRoughnessMap,ne=!!_.specularMap,qt=!!_.specularColorMap,pe=!!_.specularIntensityMap,O=Qt&&!!_.transmissionMap,yt=Qt&&!!_.thicknessMap,tt=!!_.gradientMap,ct=!!_.alphaMap,Bt=_.alphaTest>0,Ct=!!_.alphaHash,Xt=!!_.extensions;let _e=Ii;_.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(_e=s.toneMapping);const Ie={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:et,fragmentShader:W,defines:_.defines,customVertexShaderID:it,customFragmentShaderID:at,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Et,batchingColor:Et&&R._colorsTexture!==null,instancing:vt,instancingColor:vt&&R.instanceColor!==null,instancingMorph:vt&&R.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:es,alphaToCoverage:!!_.alphaToCoverage,map:Mt,matcap:$,envMap:lt,envMapMode:lt&&z.mapping,envMapCubeUVHeight:T,aoMap:F,lightMap:_t,bumpMap:ut,normalMap:bt,displacementMap:d&&xt,emissiveMap:zt,normalMapObjectSpace:bt&&_.normalMapType===sA,normalMapTangentSpace:bt&&_.normalMapType===qo,metalnessMap:Dt,roughnessMap:U,anisotropy:b,anisotropyMap:wt,clearcoat:X,clearcoatMap:Tt,clearcoatNormalMap:Zt,clearcoatRoughnessMap:mt,dispersion:st,iridescence:ft,iridescenceMap:Pt,iridescenceThicknessMap:Vt,sheen:ot,sheenColorMap:Ht,sheenRoughnessMap:Lt,specularMap:ne,specularColorMap:qt,specularIntensityMap:pe,transmission:Qt,transmissionMap:O,thicknessMap:yt,gradientMap:tt,opaque:_.transparent===!1&&_.blending===Ls&&_.alphaToCoverage===!1,alphaMap:ct,alphaTest:Bt,alphaHash:Ct,combine:_.combine,mapUv:Mt&&g(_.map.channel),aoMapUv:F&&g(_.aoMap.channel),lightMapUv:_t&&g(_.lightMap.channel),bumpMapUv:ut&&g(_.bumpMap.channel),normalMapUv:bt&&g(_.normalMap.channel),displacementMapUv:xt&&g(_.displacementMap.channel),emissiveMapUv:zt&&g(_.emissiveMap.channel),metalnessMapUv:Dt&&g(_.metalnessMap.channel),roughnessMapUv:U&&g(_.roughnessMap.channel),anisotropyMapUv:wt&&g(_.anisotropyMap.channel),clearcoatMapUv:Tt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:mt&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Pt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&g(_.sheenRoughnessMap.channel),specularMapUv:ne&&g(_.specularMap.channel),specularColorMapUv:qt&&g(_.specularColorMap.channel),specularIntensityMapUv:pe&&g(_.specularIntensityMap.channel),transmissionMapUv:O&&g(_.transmissionMap.channel),thicknessMapUv:yt&&g(_.thicknessMap.channel),alphaMapUv:ct&&g(_.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(bt||b),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!Q.attributes.uv&&(Mt||ct),fog:!!k,useFog:_.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:rt,skinning:R.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:K,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&B.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:Mt&&_.map.isVideoTexture===!0&&fe.getTransfer(_.map.colorSpace)===Me,decodeVideoTextureEmissive:zt&&_.emissiveMap.isVideoTexture===!0&&fe.getTransfer(_.emissiveMap.colorSpace)===Me,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ve,flipSided:_.side===$e,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Xt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xt&&_.extensions.multiDraw===!0||Et)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function m(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const B in _.defines)y.push(B),y.push(_.defines[B]);return _.isRawShaderMaterial===!1&&(x(y,_),M(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function x(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function M(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function v(_){const y=A[_.type];let B;if(y){const I=Gn[y];B=XA.clone(I.uniforms)}else B=_.uniforms;return B}function w(_,y){let B;for(let I=0,R=h.length;I<R;I++){const k=h[I];if(k.cacheKey===y){B=k,++B.usedTimes;break}}return B===void 0&&(B=new og(s,y,_,r),h.push(B)),B}function E(_){if(--_.usedTimes===0){const y=h.indexOf(_);h[y]=h[h.length-1],h.pop(),_.destroy()}}function C(_){c.remove(_)}function S(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:v,acquireProgram:w,releaseProgram:E,releaseShaderCache:C,programs:h,dispose:S}}function ug(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function fg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function mh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function gh(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,u,A,g,p){let m=s[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:A,renderOrder:f.renderOrder,z:g,group:p},s[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=A,m.renderOrder=f.renderOrder,m.z=g,m.group=p),t++,m}function a(f,d,u,A,g,p){const m=o(f,d,u,A,g,p);u.transmission>0?n.push(m):u.transparent===!0?i.push(m):e.push(m)}function c(f,d,u,A,g,p){const m=o(f,d,u,A,g,p);u.transmission>0?n.unshift(m):u.transparent===!0?i.unshift(m):e.unshift(m)}function l(f,d){e.length>1&&e.sort(f||fg),n.length>1&&n.sort(d||mh),i.length>1&&i.sort(d||mh)}function h(){for(let f=t,d=s.length;f<d;f++){const u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function Ag(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new gh,s.set(n,[o])):i>=r.length?(o=new gh,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function dg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new N,color:new Z};break;case"SpotLight":e={position:new N,direction:new N,color:new Z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new Z,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new Z,groundColor:new Z};break;case"RectAreaLight":e={color:new Z,position:new N,halfWidth:new N,halfHeight:new N};break}return s[t.id]=e,e}}}function pg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let mg=0;function gg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function xg(s){const t=new dg,e=pg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new N);const i=new N,r=new ee,o=new ee;function a(l){let h=0,f=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let u=0,A=0,g=0,p=0,m=0,x=0,M=0,v=0,w=0,E=0,C=0;l.sort(gg);for(let _=0,y=l.length;_<y;_++){const B=l[_],I=B.color,R=B.intensity,k=B.distance,Q=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)h+=I.r*R,f+=I.g*R,d+=I.b*R;else if(B.isLightProbe){for(let P=0;P<9;P++)n.probe[P].addScaledVector(B.sh.coefficients[P],R);C++}else if(B.isDirectionalLight){const P=t.get(B);if(P.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const z=B.shadow,T=e.get(B);T.shadowIntensity=z.intensity,T.shadowBias=z.bias,T.shadowNormalBias=z.normalBias,T.shadowRadius=z.radius,T.shadowMapSize=z.mapSize,n.directionalShadow[u]=T,n.directionalShadowMap[u]=Q,n.directionalShadowMatrix[u]=B.shadow.matrix,x++}n.directional[u]=P,u++}else if(B.isSpotLight){const P=t.get(B);P.position.setFromMatrixPosition(B.matrixWorld),P.color.copy(I).multiplyScalar(R),P.distance=k,P.coneCos=Math.cos(B.angle),P.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),P.decay=B.decay,n.spot[g]=P;const z=B.shadow;if(B.map&&(n.spotLightMap[w]=B.map,w++,z.updateMatrices(B),B.castShadow&&E++),n.spotLightMatrix[g]=z.matrix,B.castShadow){const T=e.get(B);T.shadowIntensity=z.intensity,T.shadowBias=z.bias,T.shadowNormalBias=z.normalBias,T.shadowRadius=z.radius,T.shadowMapSize=z.mapSize,n.spotShadow[g]=T,n.spotShadowMap[g]=Q,v++}g++}else if(B.isRectAreaLight){const P=t.get(B);P.color.copy(I).multiplyScalar(R),P.halfWidth.set(B.width*.5,0,0),P.halfHeight.set(0,B.height*.5,0),n.rectArea[p]=P,p++}else if(B.isPointLight){const P=t.get(B);if(P.color.copy(B.color).multiplyScalar(B.intensity),P.distance=B.distance,P.decay=B.decay,B.castShadow){const z=B.shadow,T=e.get(B);T.shadowIntensity=z.intensity,T.shadowBias=z.bias,T.shadowNormalBias=z.normalBias,T.shadowRadius=z.radius,T.shadowMapSize=z.mapSize,T.shadowCameraNear=z.camera.near,T.shadowCameraFar=z.camera.far,n.pointShadow[A]=T,n.pointShadowMap[A]=Q,n.pointShadowMatrix[A]=B.shadow.matrix,M++}n.point[A]=P,A++}else if(B.isHemisphereLight){const P=t.get(B);P.skyColor.copy(B.color).multiplyScalar(R),P.groundColor.copy(B.groundColor).multiplyScalar(R),n.hemi[m]=P,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=St.LTC_FLOAT_1,n.rectAreaLTC2=St.LTC_FLOAT_2):(n.rectAreaLTC1=St.LTC_HALF_1,n.rectAreaLTC2=St.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=d;const S=n.hash;(S.directionalLength!==u||S.pointLength!==A||S.spotLength!==g||S.rectAreaLength!==p||S.hemiLength!==m||S.numDirectionalShadows!==x||S.numPointShadows!==M||S.numSpotShadows!==v||S.numSpotMaps!==w||S.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=p,n.point.length=A,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+w-E,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,S.directionalLength=u,S.pointLength=A,S.spotLength=g,S.rectAreaLength=p,S.hemiLength=m,S.numDirectionalShadows=x,S.numPointShadows=M,S.numSpotShadows=v,S.numSpotMaps=w,S.numLightProbes=C,n.version=mg++)}function c(l,h){let f=0,d=0,u=0,A=0,g=0;const p=h.matrixWorldInverse;for(let m=0,x=l.length;m<x;m++){const M=l[m];if(M.isDirectionalLight){const v=n.directional[f];v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),f++}else if(M.isSpotLight){const v=n.spot[u];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(M.matrixWorld),i.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),u++}else if(M.isRectAreaLight){const v=n.rectArea[A];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),o.identity(),r.copy(M.matrixWorld),r.premultiply(p),o.extractRotation(r),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),A++}else if(M.isPointLight){const v=n.point[d];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(p),d++}else if(M.isHemisphereLight){const v=n.hemi[g];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function xh(s){const t=new xg(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Mg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new xh(s),t.set(i,[a])):r>=o.length?(a=new xh(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class vg extends ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=nA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Eg extends ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_g=`uniform sampler2D shadow_pass;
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
}`;function wg(s,t,e){let n=new nl;const i=new pt,r=new pt,o=new Ee,a=new vg({depthPacking:iA}),c=new Eg,l={},h=e.maxTextureSize,f={[bi]:$e,[$e]:bi,[Ve]:Ve},d=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:yg,fragmentShader:_g}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const A=new re;A.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new kt(A,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Au;let m=this.type;this.render=function(E,C,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;const _=s.getRenderTarget(),y=s.getActiveCubeFace(),B=s.getActiveMipmapLevel(),I=s.state;I.setBlending(Ci),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const R=m!==ei&&this.type===ei,k=m===ei&&this.type!==ei;for(let Q=0,P=E.length;Q<P;Q++){const z=E[Q],T=z.shadow;if(T===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(T.autoUpdate===!1&&T.needsUpdate===!1)continue;i.copy(T.mapSize);const q=T.getFrameExtents();if(i.multiply(q),r.copy(T.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/q.x),i.x=r.x*q.x,T.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/q.y),i.y=r.y*q.y,T.mapSize.y=r.y)),T.map===null||R===!0||k===!0){const nt=this.type!==ei?{minFilter:wn,magFilter:wn}:{};T.map!==null&&T.map.dispose(),T.map=new Ji(i.x,i.y,nt),T.map.texture.name=z.name+".shadowMap",T.camera.updateProjectionMatrix()}s.setRenderTarget(T.map),s.clear();const j=T.getViewportCount();for(let nt=0;nt<j;nt++){const K=T.getViewport(nt);o.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),I.viewport(o),T.updateMatrices(z,nt),n=T.getFrustum(),v(C,S,T.camera,z,this.type)}T.isPointLightShadow!==!0&&this.type===ei&&x(T,S),T.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(_,y,B)};function x(E,C){const S=t.update(g);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,u.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Ji(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(C,null,S,d,g,null),u.uniforms.shadow_pass.value=E.mapPass.texture,u.uniforms.resolution.value=E.mapSize,u.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(C,null,S,u,g,null)}function M(E,C,S,_){let y=null;const B=S.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)y=B;else if(y=S.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const I=y.uuid,R=C.uuid;let k=l[I];k===void 0&&(k={},l[I]=k);let Q=k[R];Q===void 0&&(Q=y.clone(),k[R]=Q,C.addEventListener("dispose",w)),y=Q}if(y.visible=C.visible,y.wireframe=C.wireframe,_===ei?y.side=C.shadowSide!==null?C.shadowSide:C.side:y.side=C.shadowSide!==null?C.shadowSide:f[C.side],y.alphaMap=C.alphaMap,y.alphaTest=C.alphaTest,y.map=C.map,y.clipShadows=C.clipShadows,y.clippingPlanes=C.clippingPlanes,y.clipIntersection=C.clipIntersection,y.displacementMap=C.displacementMap,y.displacementScale=C.displacementScale,y.displacementBias=C.displacementBias,y.wireframeLinewidth=C.wireframeLinewidth,y.linewidth=C.linewidth,S.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const I=s.properties.get(y);I.light=S}return y}function v(E,C,S,_,y){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&y===ei)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,E.matrixWorld);const R=t.update(E),k=E.material;if(Array.isArray(k)){const Q=R.groups;for(let P=0,z=Q.length;P<z;P++){const T=Q[P],q=k[T.materialIndex];if(q&&q.visible){const j=M(E,q,_,y);E.onBeforeShadow(s,E,C,S,R,j,T),s.renderBufferDirect(S,null,R,j,E,T),E.onAfterShadow(s,E,C,S,R,j,T)}}}else if(k.visible){const Q=M(E,k,_,y);E.onBeforeShadow(s,E,C,S,R,Q,null),s.renderBufferDirect(S,null,R,Q,E,null),E.onAfterShadow(s,E,C,S,R,Q,null)}}const I=E.children;for(let R=0,k=I.length;R<k;R++)v(I[R],C,S,_,y)}function w(E){E.target.removeEventListener("dispose",w);for(const S in l){const _=l[S],y=E.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}const Cg={[oc]:ac,[cc]:uc,[lc]:fc,[Ns]:hc,[ac]:oc,[uc]:cc,[fc]:lc,[hc]:Ns};function Ig(s,t){function e(){let O=!1;const yt=new Ee;let tt=null;const ct=new Ee(0,0,0,0);return{setMask:function(Bt){tt!==Bt&&!O&&(s.colorMask(Bt,Bt,Bt,Bt),tt=Bt)},setLocked:function(Bt){O=Bt},setClear:function(Bt,Ct,Xt,_e,Ie){Ie===!0&&(Bt*=_e,Ct*=_e,Xt*=_e),yt.set(Bt,Ct,Xt,_e),ct.equals(yt)===!1&&(s.clearColor(Bt,Ct,Xt,_e),ct.copy(yt))},reset:function(){O=!1,tt=null,ct.set(-1,0,0,0)}}}function n(){let O=!1,yt=!1,tt=null,ct=null,Bt=null;return{setReversed:function(Ct){if(yt!==Ct){const Xt=t.get("EXT_clip_control");yt?Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.ZERO_TO_ONE_EXT):Xt.clipControlEXT(Xt.LOWER_LEFT_EXT,Xt.NEGATIVE_ONE_TO_ONE_EXT);const _e=Bt;Bt=null,this.setClear(_e)}yt=Ct},getReversed:function(){return yt},setTest:function(Ct){Ct?ht(s.DEPTH_TEST):rt(s.DEPTH_TEST)},setMask:function(Ct){tt!==Ct&&!O&&(s.depthMask(Ct),tt=Ct)},setFunc:function(Ct){if(yt&&(Ct=Cg[Ct]),ct!==Ct){switch(Ct){case oc:s.depthFunc(s.NEVER);break;case ac:s.depthFunc(s.ALWAYS);break;case cc:s.depthFunc(s.LESS);break;case Ns:s.depthFunc(s.LEQUAL);break;case lc:s.depthFunc(s.EQUAL);break;case hc:s.depthFunc(s.GEQUAL);break;case uc:s.depthFunc(s.GREATER);break;case fc:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ct=Ct}},setLocked:function(Ct){O=Ct},setClear:function(Ct){Bt!==Ct&&(yt&&(Ct=1-Ct),s.clearDepth(Ct),Bt=Ct)},reset:function(){O=!1,tt=null,ct=null,Bt=null,yt=!1}}}function i(){let O=!1,yt=null,tt=null,ct=null,Bt=null,Ct=null,Xt=null,_e=null,Ie=null;return{setTest:function(ce){O||(ce?ht(s.STENCIL_TEST):rt(s.STENCIL_TEST))},setMask:function(ce){yt!==ce&&!O&&(s.stencilMask(ce),yt=ce)},setFunc:function(ce,ke,un){(tt!==ce||ct!==ke||Bt!==un)&&(s.stencilFunc(ce,ke,un),tt=ce,ct=ke,Bt=un)},setOp:function(ce,ke,un){(Ct!==ce||Xt!==ke||_e!==un)&&(s.stencilOp(ce,ke,un),Ct=ce,Xt=ke,_e=un)},setLocked:function(ce){O=ce},setClear:function(ce){Ie!==ce&&(s.clearStencil(ce),Ie=ce)},reset:function(){O=!1,yt=null,tt=null,ct=null,Bt=null,Ct=null,Xt=null,_e=null,Ie=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},f={},d=new WeakMap,u=[],A=null,g=!1,p=null,m=null,x=null,M=null,v=null,w=null,E=null,C=new Z(0,0,0),S=0,_=!1,y=null,B=null,I=null,R=null,k=null;const Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,z=0;const T=s.getParameter(s.VERSION);T.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(T)[1]),P=z>=1):T.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(T)[1]),P=z>=2);let q=null,j={};const nt=s.getParameter(s.SCISSOR_BOX),K=s.getParameter(s.VIEWPORT),et=new Ee().fromArray(nt),W=new Ee().fromArray(K);function it(O,yt,tt,ct){const Bt=new Uint8Array(4),Ct=s.createTexture();s.bindTexture(O,Ct),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Xt=0;Xt<tt;Xt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(yt,0,s.RGBA,1,1,ct,0,s.RGBA,s.UNSIGNED_BYTE,Bt):s.texImage2D(yt+Xt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Bt);return Ct}const at={};at[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),at[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),at[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),at[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(Ns),ut(!1),bt(_l),ht(s.CULL_FACE),F(Ci);function ht(O){h[O]!==!0&&(s.enable(O),h[O]=!0)}function rt(O){h[O]!==!1&&(s.disable(O),h[O]=!1)}function vt(O,yt){return f[O]!==yt?(s.bindFramebuffer(O,yt),f[O]=yt,O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=yt),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=yt),!0):!1}function Et(O,yt){let tt=u,ct=!1;if(O){tt=d.get(yt),tt===void 0&&(tt=[],d.set(yt,tt));const Bt=O.textures;if(tt.length!==Bt.length||tt[0]!==s.COLOR_ATTACHMENT0){for(let Ct=0,Xt=Bt.length;Ct<Xt;Ct++)tt[Ct]=s.COLOR_ATTACHMENT0+Ct;tt.length=Bt.length,ct=!0}}else tt[0]!==s.BACK&&(tt[0]=s.BACK,ct=!0);ct&&s.drawBuffers(tt)}function Mt(O){return A!==O?(s.useProgram(O),A=O,!0):!1}const $={[Oi]:s.FUNC_ADD,[Tf]:s.FUNC_SUBTRACT,[Rf]:s.FUNC_REVERSE_SUBTRACT};$[Df]=s.MIN,$[Lf]=s.MAX;const lt={[Pf]:s.ZERO,[Uf]:s.ONE,[Ff]:s.SRC_COLOR,[sc]:s.SRC_ALPHA,[Gf]:s.SRC_ALPHA_SATURATE,[zf]:s.DST_COLOR,[Qf]:s.DST_ALPHA,[Nf]:s.ONE_MINUS_SRC_COLOR,[rc]:s.ONE_MINUS_SRC_ALPHA,[Of]:s.ONE_MINUS_DST_COLOR,[kf]:s.ONE_MINUS_DST_ALPHA,[Hf]:s.CONSTANT_COLOR,[Vf]:s.ONE_MINUS_CONSTANT_COLOR,[Wf]:s.CONSTANT_ALPHA,[qf]:s.ONE_MINUS_CONSTANT_ALPHA};function F(O,yt,tt,ct,Bt,Ct,Xt,_e,Ie,ce){if(O===Ci){g===!0&&(rt(s.BLEND),g=!1);return}if(g===!1&&(ht(s.BLEND),g=!0),O!==Bf){if(O!==p||ce!==_){if((m!==Oi||v!==Oi)&&(s.blendEquation(s.FUNC_ADD),m=Oi,v=Oi),ce)switch(O){case Ls:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case si:s.blendFunc(s.ONE,s.ONE);break;case wl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Ls:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case si:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case wl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Cl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,M=null,w=null,E=null,C.set(0,0,0),S=0,p=O,_=ce}return}Bt=Bt||yt,Ct=Ct||tt,Xt=Xt||ct,(yt!==m||Bt!==v)&&(s.blendEquationSeparate($[yt],$[Bt]),m=yt,v=Bt),(tt!==x||ct!==M||Ct!==w||Xt!==E)&&(s.blendFuncSeparate(lt[tt],lt[ct],lt[Ct],lt[Xt]),x=tt,M=ct,w=Ct,E=Xt),(_e.equals(C)===!1||Ie!==S)&&(s.blendColor(_e.r,_e.g,_e.b,Ie),C.copy(_e),S=Ie),p=O,_=!1}function _t(O,yt){O.side===Ve?rt(s.CULL_FACE):ht(s.CULL_FACE);let tt=O.side===$e;yt&&(tt=!tt),ut(tt),O.blending===Ls&&O.transparent===!1?F(Ci):F(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const ct=O.stencilWrite;a.setTest(ct),ct&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),zt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):rt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ut(O){y!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),y=O)}function bt(O){O!==Sf?(ht(s.CULL_FACE),O!==B&&(O===_l?s.cullFace(s.BACK):O===bf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):rt(s.CULL_FACE),B=O}function xt(O){O!==I&&(P&&s.lineWidth(O),I=O)}function zt(O,yt,tt){O?(ht(s.POLYGON_OFFSET_FILL),(R!==yt||k!==tt)&&(s.polygonOffset(yt,tt),R=yt,k=tt)):rt(s.POLYGON_OFFSET_FILL)}function Dt(O){O?ht(s.SCISSOR_TEST):rt(s.SCISSOR_TEST)}function U(O){O===void 0&&(O=s.TEXTURE0+Q-1),q!==O&&(s.activeTexture(O),q=O)}function b(O,yt,tt){tt===void 0&&(q===null?tt=s.TEXTURE0+Q-1:tt=q);let ct=j[tt];ct===void 0&&(ct={type:void 0,texture:void 0},j[tt]=ct),(ct.type!==O||ct.texture!==yt)&&(q!==tt&&(s.activeTexture(tt),q=tt),s.bindTexture(O,yt||at[O]),ct.type=O,ct.texture=yt)}function X(){const O=j[q];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function st(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ot(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Qt(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function wt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Zt(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function mt(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Vt(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ht(O){et.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),et.copy(O))}function Lt(O){W.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),W.copy(O))}function ne(O,yt){let tt=l.get(yt);tt===void 0&&(tt=new WeakMap,l.set(yt,tt));let ct=tt.get(O);ct===void 0&&(ct=s.getUniformBlockIndex(yt,O.name),tt.set(O,ct))}function qt(O,yt){const ct=l.get(yt).get(O);c.get(yt)!==ct&&(s.uniformBlockBinding(yt,ct,O.__bindingPointIndex),c.set(yt,ct))}function pe(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},q=null,j={},f={},d=new WeakMap,u=[],A=null,g=!1,p=null,m=null,x=null,M=null,v=null,w=null,E=null,C=new Z(0,0,0),S=0,_=!1,y=null,B=null,I=null,R=null,k=null,et.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:rt,bindFramebuffer:vt,drawBuffers:Et,useProgram:Mt,setBlending:F,setMaterial:_t,setFlipSided:ut,setCullFace:bt,setLineWidth:xt,setPolygonOffset:zt,setScissorTest:Dt,activeTexture:U,bindTexture:b,unbindTexture:X,compressedTexImage2D:st,compressedTexImage3D:ft,texImage2D:Pt,texImage3D:Vt,updateUBOMapping:ne,uniformBlockBinding:qt,texStorage2D:Zt,texStorage3D:mt,texSubImage2D:ot,texSubImage3D:Qt,compressedTexSubImage2D:wt,compressedTexSubImage3D:Tt,scissor:Ht,viewport:Lt,reset:pe}}function Mh(s,t,e,n){const i=Sg(n);switch(e){case vu:return s*t;case yu:return s*t;case _u:return s*t*2;case _i:return s*t/i.components*i.byteLength;case Kc:return s*t/i.components*i.byteLength;case Hi:return s*t*2/i.components*i.byteLength;case jc:return s*t*2/i.components*i.byteLength;case Eu:return s*t*3/i.components*i.byteLength;case qe:return s*t*4/i.components*i.byteLength;case Zc:return s*t*4/i.components*i.byteLength;case Eo:case dr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case yo:case pr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case mc:case gc:return Math.max(s,16)*Math.max(t,8)/4;case bo:case Bo:return Math.max(s,8)*Math.max(t,8)/2;case To:case Ro:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Do:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case wr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case xc:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Mc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case vc:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Cr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ec:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case yc:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case _c:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Sc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case bc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case mr:case Tc:case Lo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case wu:case Rc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Dc:case Lc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Sg(s){switch(s){case Oe:case gu:return{byteLength:1,components:1};case _r:case xu:case Fn:return{byteLength:2,components:1};case Yc:case Jc:return{byteLength:2,components:4};case Yi:case Xc:case hn:return{byteLength:4,components:1};case Mu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function bg(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new pt,h=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(U,b){return u?new OffscreenCanvas(U,b):Uo("canvas")}function g(U,b,X){let st=1;const ft=Dt(U);if((ft.width>X||ft.height>X)&&(st=X/Math.max(ft.width,ft.height)),st<1)if(typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&U instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&U instanceof ImageBitmap||typeof VideoFrame<"u"&&U instanceof VideoFrame){const ot=Math.floor(st*ft.width),Qt=Math.floor(st*ft.height);f===void 0&&(f=A(ot,Qt));const wt=b?A(ot,Qt):f;return wt.width=ot,wt.height=Qt,wt.getContext("2d").drawImage(U,0,0,ot,Qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+ot+"x"+Qt+")."),wt}else return"data"in U&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),U;return U}function p(U){return U.generateMipmaps}function m(U){s.generateMipmap(U)}function x(U){return U.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:U.isWebGL3DRenderTarget?s.TEXTURE_3D:U.isWebGLArrayRenderTarget||U.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(U,b,X,st,ft=!1){if(U!==null){if(s[U]!==void 0)return s[U];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+U+"'")}let ot=b;if(b===s.RED&&(X===s.FLOAT&&(ot=s.R32F),X===s.HALF_FLOAT&&(ot=s.R16F),X===s.UNSIGNED_BYTE&&(ot=s.R8)),b===s.RED_INTEGER&&(X===s.UNSIGNED_BYTE&&(ot=s.R8UI),X===s.UNSIGNED_SHORT&&(ot=s.R16UI),X===s.UNSIGNED_INT&&(ot=s.R32UI),X===s.BYTE&&(ot=s.R8I),X===s.SHORT&&(ot=s.R16I),X===s.INT&&(ot=s.R32I)),b===s.RG&&(X===s.FLOAT&&(ot=s.RG32F),X===s.HALF_FLOAT&&(ot=s.RG16F),X===s.UNSIGNED_BYTE&&(ot=s.RG8)),b===s.RG_INTEGER&&(X===s.UNSIGNED_BYTE&&(ot=s.RG8UI),X===s.UNSIGNED_SHORT&&(ot=s.RG16UI),X===s.UNSIGNED_INT&&(ot=s.RG32UI),X===s.BYTE&&(ot=s.RG8I),X===s.SHORT&&(ot=s.RG16I),X===s.INT&&(ot=s.RG32I)),b===s.RGB_INTEGER&&(X===s.UNSIGNED_BYTE&&(ot=s.RGB8UI),X===s.UNSIGNED_SHORT&&(ot=s.RGB16UI),X===s.UNSIGNED_INT&&(ot=s.RGB32UI),X===s.BYTE&&(ot=s.RGB8I),X===s.SHORT&&(ot=s.RGB16I),X===s.INT&&(ot=s.RGB32I)),b===s.RGBA_INTEGER&&(X===s.UNSIGNED_BYTE&&(ot=s.RGBA8UI),X===s.UNSIGNED_SHORT&&(ot=s.RGBA16UI),X===s.UNSIGNED_INT&&(ot=s.RGBA32UI),X===s.BYTE&&(ot=s.RGBA8I),X===s.SHORT&&(ot=s.RGBA16I),X===s.INT&&(ot=s.RGBA32I)),b===s.RGB&&X===s.UNSIGNED_INT_5_9_9_9_REV&&(ot=s.RGB9_E5),b===s.RGBA){const Qt=ft?Xo:fe.getTransfer(st);X===s.FLOAT&&(ot=s.RGBA32F),X===s.HALF_FLOAT&&(ot=s.RGBA16F),X===s.UNSIGNED_BYTE&&(ot=Qt===Me?s.SRGB8_ALPHA8:s.RGBA8),X===s.UNSIGNED_SHORT_4_4_4_4&&(ot=s.RGBA4),X===s.UNSIGNED_SHORT_5_5_5_1&&(ot=s.RGB5_A1)}return(ot===s.R16F||ot===s.R32F||ot===s.RG16F||ot===s.RG32F||ot===s.RGBA16F||ot===s.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function v(U,b){let X;return U?b===null||b===Yi||b===zs?X=s.DEPTH24_STENCIL8:b===hn?X=s.DEPTH32F_STENCIL8:b===_r&&(X=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Yi||b===zs?X=s.DEPTH_COMPONENT24:b===hn?X=s.DEPTH_COMPONENT32F:b===_r&&(X=s.DEPTH_COMPONENT16),X}function w(U,b){return p(U)===!0||U.isFramebufferTexture&&U.minFilter!==wn&&U.minFilter!==yn?Math.log2(Math.max(b.width,b.height))+1:U.mipmaps!==void 0&&U.mipmaps.length>0?U.mipmaps.length:U.isCompressedTexture&&Array.isArray(U.image)?b.mipmaps.length:1}function E(U){const b=U.target;b.removeEventListener("dispose",E),S(b),b.isVideoTexture&&h.delete(b)}function C(U){const b=U.target;b.removeEventListener("dispose",C),y(b)}function S(U){const b=n.get(U);if(b.__webglInit===void 0)return;const X=U.source,st=d.get(X);if(st){const ft=st[b.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&_(U),Object.keys(st).length===0&&d.delete(X)}n.remove(U)}function _(U){const b=n.get(U);s.deleteTexture(b.__webglTexture);const X=U.source,st=d.get(X);delete st[b.__cacheKey],o.memory.textures--}function y(U){const b=n.get(U);if(U.depthTexture&&(U.depthTexture.dispose(),n.remove(U.depthTexture)),U.isWebGLCubeRenderTarget)for(let st=0;st<6;st++){if(Array.isArray(b.__webglFramebuffer[st]))for(let ft=0;ft<b.__webglFramebuffer[st].length;ft++)s.deleteFramebuffer(b.__webglFramebuffer[st][ft]);else s.deleteFramebuffer(b.__webglFramebuffer[st]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[st])}else{if(Array.isArray(b.__webglFramebuffer))for(let st=0;st<b.__webglFramebuffer.length;st++)s.deleteFramebuffer(b.__webglFramebuffer[st]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let st=0;st<b.__webglColorRenderbuffer.length;st++)b.__webglColorRenderbuffer[st]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[st]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const X=U.textures;for(let st=0,ft=X.length;st<ft;st++){const ot=n.get(X[st]);ot.__webglTexture&&(s.deleteTexture(ot.__webglTexture),o.memory.textures--),n.remove(X[st])}n.remove(U)}let B=0;function I(){B=0}function R(){const U=B;return U>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+U+" texture units while this GPU supports only "+i.maxTextures),B+=1,U}function k(U){const b=[];return b.push(U.wrapS),b.push(U.wrapT),b.push(U.wrapR||0),b.push(U.magFilter),b.push(U.minFilter),b.push(U.anisotropy),b.push(U.internalFormat),b.push(U.format),b.push(U.type),b.push(U.generateMipmaps),b.push(U.premultiplyAlpha),b.push(U.flipY),b.push(U.unpackAlignment),b.push(U.colorSpace),b.join()}function Q(U,b){const X=n.get(U);if(U.isVideoTexture&&xt(U),U.isRenderTargetTexture===!1&&U.version>0&&X.__version!==U.version){const st=U.image;if(st===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(st.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(X,U,b);return}}e.bindTexture(s.TEXTURE_2D,X.__webglTexture,s.TEXTURE0+b)}function P(U,b){const X=n.get(U);if(U.version>0&&X.__version!==U.version){W(X,U,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,X.__webglTexture,s.TEXTURE0+b)}function z(U,b){const X=n.get(U);if(U.version>0&&X.__version!==U.version){W(X,U,b);return}e.bindTexture(s.TEXTURE_3D,X.__webglTexture,s.TEXTURE0+b)}function T(U,b){const X=n.get(U);if(U.version>0&&X.__version!==U.version){it(X,U,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+b)}const q={[ks]:s.REPEAT,[Vn]:s.CLAMP_TO_EDGE,[pc]:s.MIRRORED_REPEAT},j={[wn]:s.NEAREST,[eA]:s.NEAREST_MIPMAP_NEAREST,[Fr]:s.NEAREST_MIPMAP_LINEAR,[yn]:s.LINEAR,[sa]:s.LINEAR_MIPMAP_NEAREST,[Wn]:s.LINEAR_MIPMAP_LINEAR},nt={[rA]:s.NEVER,[uA]:s.ALWAYS,[oA]:s.LESS,[Cu]:s.LEQUAL,[aA]:s.EQUAL,[hA]:s.GEQUAL,[cA]:s.GREATER,[lA]:s.NOTEQUAL};function K(U,b){if(b.type===hn&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===yn||b.magFilter===sa||b.magFilter===Fr||b.magFilter===Wn||b.minFilter===yn||b.minFilter===sa||b.minFilter===Fr||b.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(U,s.TEXTURE_WRAP_S,q[b.wrapS]),s.texParameteri(U,s.TEXTURE_WRAP_T,q[b.wrapT]),(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)&&s.texParameteri(U,s.TEXTURE_WRAP_R,q[b.wrapR]),s.texParameteri(U,s.TEXTURE_MAG_FILTER,j[b.magFilter]),s.texParameteri(U,s.TEXTURE_MIN_FILTER,j[b.minFilter]),b.compareFunction&&(s.texParameteri(U,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(U,s.TEXTURE_COMPARE_FUNC,nt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===wn||b.minFilter!==Fr&&b.minFilter!==Wn||b.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const X=t.get("EXT_texture_filter_anisotropic");s.texParameterf(U,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function et(U,b){let X=!1;U.__webglInit===void 0&&(U.__webglInit=!0,b.addEventListener("dispose",E));const st=b.source;let ft=d.get(st);ft===void 0&&(ft={},d.set(st,ft));const ot=k(b);if(ot!==U.__cacheKey){ft[ot]===void 0&&(ft[ot]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,X=!0),ft[ot].usedTimes++;const Qt=ft[U.__cacheKey];Qt!==void 0&&(ft[U.__cacheKey].usedTimes--,Qt.usedTimes===0&&_(b)),U.__cacheKey=ot,U.__webglTexture=ft[ot].texture}return X}function W(U,b,X){let st=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(st=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(st=s.TEXTURE_3D);const ft=et(U,b),ot=b.source;e.bindTexture(st,U.__webglTexture,s.TEXTURE0+X);const Qt=n.get(ot);if(ot.version!==Qt.__version||ft===!0){e.activeTexture(s.TEXTURE0+X);const wt=fe.getPrimaries(fe.workingColorSpace),Tt=b.colorSpace===Pn?null:fe.getPrimaries(b.colorSpace),Zt=b.colorSpace===Pn||wt===Tt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let mt=g(b.image,!1,i.maxTextureSize);mt=zt(b,mt);const Pt=r.convert(b.format,b.colorSpace),Vt=r.convert(b.type);let Ht=M(b.internalFormat,Pt,Vt,b.colorSpace,b.isVideoTexture);K(st,b);let Lt;const ne=b.mipmaps,qt=b.isVideoTexture!==!0,pe=Qt.__version===void 0||ft===!0,O=ot.dataReady,yt=w(b,mt);if(b.isDepthTexture)Ht=v(b.format===Os,b.type),pe&&(qt?e.texStorage2D(s.TEXTURE_2D,1,Ht,mt.width,mt.height):e.texImage2D(s.TEXTURE_2D,0,Ht,mt.width,mt.height,0,Pt,Vt,null));else if(b.isDataTexture)if(ne.length>0){qt&&pe&&e.texStorage2D(s.TEXTURE_2D,yt,Ht,ne[0].width,ne[0].height);for(let tt=0,ct=ne.length;tt<ct;tt++)Lt=ne[tt],qt?O&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,Lt.width,Lt.height,Pt,Vt,Lt.data):e.texImage2D(s.TEXTURE_2D,tt,Ht,Lt.width,Lt.height,0,Pt,Vt,Lt.data);b.generateMipmaps=!1}else qt?(pe&&e.texStorage2D(s.TEXTURE_2D,yt,Ht,mt.width,mt.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt.width,mt.height,Pt,Vt,mt.data)):e.texImage2D(s.TEXTURE_2D,0,Ht,mt.width,mt.height,0,Pt,Vt,mt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){qt&&pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Ht,ne[0].width,ne[0].height,mt.depth);for(let tt=0,ct=ne.length;tt<ct;tt++)if(Lt=ne[tt],b.format!==qe)if(Pt!==null)if(qt){if(O)if(b.layerUpdates.size>0){const Bt=Mh(Lt.width,Lt.height,b.format,b.type);for(const Ct of b.layerUpdates){const Xt=Lt.data.subarray(Ct*Bt/Lt.data.BYTES_PER_ELEMENT,(Ct+1)*Bt/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,Ct,Lt.width,Lt.height,1,Pt,Xt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,Lt.width,Lt.height,mt.depth,Pt,Lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,tt,Ht,Lt.width,Lt.height,mt.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,tt,0,0,0,Lt.width,Lt.height,mt.depth,Pt,Vt,Lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,tt,Ht,Lt.width,Lt.height,mt.depth,0,Pt,Vt,Lt.data)}else{qt&&pe&&e.texStorage2D(s.TEXTURE_2D,yt,Ht,ne[0].width,ne[0].height);for(let tt=0,ct=ne.length;tt<ct;tt++)Lt=ne[tt],b.format!==qe?Pt!==null?qt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,tt,0,0,Lt.width,Lt.height,Pt,Lt.data):e.compressedTexImage2D(s.TEXTURE_2D,tt,Ht,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?O&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,Lt.width,Lt.height,Pt,Vt,Lt.data):e.texImage2D(s.TEXTURE_2D,tt,Ht,Lt.width,Lt.height,0,Pt,Vt,Lt.data)}else if(b.isDataArrayTexture)if(qt){if(pe&&e.texStorage3D(s.TEXTURE_2D_ARRAY,yt,Ht,mt.width,mt.height,mt.depth),O)if(b.layerUpdates.size>0){const tt=Mh(mt.width,mt.height,b.format,b.type);for(const ct of b.layerUpdates){const Bt=mt.data.subarray(ct*tt/mt.data.BYTES_PER_ELEMENT,(ct+1)*tt/mt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ct,mt.width,mt.height,1,Pt,Vt,Bt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Pt,Vt,mt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ht,mt.width,mt.height,mt.depth,0,Pt,Vt,mt.data);else if(b.isData3DTexture)qt?(pe&&e.texStorage3D(s.TEXTURE_3D,yt,Ht,mt.width,mt.height,mt.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Pt,Vt,mt.data)):e.texImage3D(s.TEXTURE_3D,0,Ht,mt.width,mt.height,mt.depth,0,Pt,Vt,mt.data);else if(b.isFramebufferTexture){if(pe)if(qt)e.texStorage2D(s.TEXTURE_2D,yt,Ht,mt.width,mt.height);else{let tt=mt.width,ct=mt.height;for(let Bt=0;Bt<yt;Bt++)e.texImage2D(s.TEXTURE_2D,Bt,Ht,tt,ct,0,Pt,Vt,null),tt>>=1,ct>>=1}}else if(ne.length>0){if(qt&&pe){const tt=Dt(ne[0]);e.texStorage2D(s.TEXTURE_2D,yt,Ht,tt.width,tt.height)}for(let tt=0,ct=ne.length;tt<ct;tt++)Lt=ne[tt],qt?O&&e.texSubImage2D(s.TEXTURE_2D,tt,0,0,Pt,Vt,Lt):e.texImage2D(s.TEXTURE_2D,tt,Ht,Pt,Vt,Lt);b.generateMipmaps=!1}else if(qt){if(pe){const tt=Dt(mt);e.texStorage2D(s.TEXTURE_2D,yt,Ht,tt.width,tt.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Pt,Vt,mt)}else e.texImage2D(s.TEXTURE_2D,0,Ht,Pt,Vt,mt);p(b)&&m(st),Qt.__version=ot.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function it(U,b,X){if(b.image.length!==6)return;const st=et(U,b),ft=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,U.__webglTexture,s.TEXTURE0+X);const ot=n.get(ft);if(ft.version!==ot.__version||st===!0){e.activeTexture(s.TEXTURE0+X);const Qt=fe.getPrimaries(fe.workingColorSpace),wt=b.colorSpace===Pn?null:fe.getPrimaries(b.colorSpace),Tt=b.colorSpace===Pn||Qt===wt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Tt);const Zt=b.isCompressedTexture||b.image[0].isCompressedTexture,mt=b.image[0]&&b.image[0].isDataTexture,Pt=[];for(let ct=0;ct<6;ct++)!Zt&&!mt?Pt[ct]=g(b.image[ct],!0,i.maxCubemapSize):Pt[ct]=mt?b.image[ct].image:b.image[ct],Pt[ct]=zt(b,Pt[ct]);const Vt=Pt[0],Ht=r.convert(b.format,b.colorSpace),Lt=r.convert(b.type),ne=M(b.internalFormat,Ht,Lt,b.colorSpace),qt=b.isVideoTexture!==!0,pe=ot.__version===void 0||st===!0,O=ft.dataReady;let yt=w(b,Vt);K(s.TEXTURE_CUBE_MAP,b);let tt;if(Zt){qt&&pe&&e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,ne,Vt.width,Vt.height);for(let ct=0;ct<6;ct++){tt=Pt[ct].mipmaps;for(let Bt=0;Bt<tt.length;Bt++){const Ct=tt[Bt];b.format!==qe?Ht!==null?qt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,0,0,Ct.width,Ct.height,Ht,Ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,ne,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,0,0,Ct.width,Ct.height,Ht,Lt,Ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt,ne,Ct.width,Ct.height,0,Ht,Lt,Ct.data)}}}else{if(tt=b.mipmaps,qt&&pe){tt.length>0&&yt++;const ct=Dt(Pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,yt,ne,ct.width,ct.height)}for(let ct=0;ct<6;ct++)if(mt){qt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Pt[ct].width,Pt[ct].height,Ht,Lt,Pt[ct].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ne,Pt[ct].width,Pt[ct].height,0,Ht,Lt,Pt[ct].data);for(let Bt=0;Bt<tt.length;Bt++){const Xt=tt[Bt].image[ct].image;qt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,0,0,Xt.width,Xt.height,Ht,Lt,Xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,ne,Xt.width,Xt.height,0,Ht,Lt,Xt.data)}}else{qt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,0,0,Ht,Lt,Pt[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0,ne,Ht,Lt,Pt[ct]);for(let Bt=0;Bt<tt.length;Bt++){const Ct=tt[Bt];qt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,0,0,Ht,Lt,Ct.image[ct]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Bt+1,ne,Ht,Lt,Ct.image[ct])}}}p(b)&&m(s.TEXTURE_CUBE_MAP),ot.__version=ft.version,b.onUpdate&&b.onUpdate(b)}U.__version=b.version}function at(U,b,X,st,ft,ot){const Qt=r.convert(X.format,X.colorSpace),wt=r.convert(X.type),Tt=M(X.internalFormat,Qt,wt,X.colorSpace),Zt=n.get(b),mt=n.get(X);if(mt.__renderTarget=b,!Zt.__hasExternalTextures){const Pt=Math.max(1,b.width>>ot),Vt=Math.max(1,b.height>>ot);ft===s.TEXTURE_3D||ft===s.TEXTURE_2D_ARRAY?e.texImage3D(ft,ot,Tt,Pt,Vt,b.depth,0,Qt,wt,null):e.texImage2D(ft,ot,Tt,Pt,Vt,0,Qt,wt,null)}e.bindFramebuffer(s.FRAMEBUFFER,U),bt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,st,ft,mt.__webglTexture,0,ut(b)):(ft===s.TEXTURE_2D||ft>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,st,ft,mt.__webglTexture,ot),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(U,b,X){if(s.bindRenderbuffer(s.RENDERBUFFER,U),b.depthBuffer){const st=b.depthTexture,ft=st&&st.isDepthTexture?st.type:null,ot=v(b.stencilBuffer,ft),Qt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,wt=ut(b);bt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,wt,ot,b.width,b.height):X?s.renderbufferStorageMultisample(s.RENDERBUFFER,wt,ot,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,ot,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Qt,s.RENDERBUFFER,U)}else{const st=b.textures;for(let ft=0;ft<st.length;ft++){const ot=st[ft],Qt=r.convert(ot.format,ot.colorSpace),wt=r.convert(ot.type),Tt=M(ot.internalFormat,Qt,wt,ot.colorSpace),Zt=ut(b);X&&bt(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Zt,Tt,b.width,b.height):bt(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Zt,Tt,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,Tt,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function rt(U,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,U),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const st=n.get(b.depthTexture);st.__renderTarget=b,(!st.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Q(b.depthTexture,0);const ft=st.__webglTexture,ot=ut(b);if(b.depthTexture.format===Ps)bt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ft,0);else if(b.depthTexture.format===Os)bt(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0,ot):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function vt(U){const b=n.get(U),X=U.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==U.depthTexture){const st=U.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),st){const ft=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,st.removeEventListener("dispose",ft)};st.addEventListener("dispose",ft),b.__depthDisposeCallback=ft}b.__boundDepthTexture=st}if(U.depthTexture&&!b.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");rt(b.__webglFramebuffer,U)}else if(X){b.__webglDepthbuffer=[];for(let st=0;st<6;st++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[st]),b.__webglDepthbuffer[st]===void 0)b.__webglDepthbuffer[st]=s.createRenderbuffer(),ht(b.__webglDepthbuffer[st],U,!1);else{const ft=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=b.__webglDepthbuffer[st];s.bindRenderbuffer(s.RENDERBUFFER,ot),s.framebufferRenderbuffer(s.FRAMEBUFFER,ft,s.RENDERBUFFER,ot)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ht(b.__webglDepthbuffer,U,!1);else{const st=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ft),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,ft)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Et(U,b,X){const st=n.get(U);b!==void 0&&at(st.__webglFramebuffer,U,U.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),X!==void 0&&vt(U)}function Mt(U){const b=U.texture,X=n.get(U),st=n.get(b);U.addEventListener("dispose",C);const ft=U.textures,ot=U.isWebGLCubeRenderTarget===!0,Qt=ft.length>1;if(Qt||(st.__webglTexture===void 0&&(st.__webglTexture=s.createTexture()),st.__version=b.version,o.memory.textures++),ot){X.__webglFramebuffer=[];for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer[wt]=[];for(let Tt=0;Tt<b.mipmaps.length;Tt++)X.__webglFramebuffer[wt][Tt]=s.createFramebuffer()}else X.__webglFramebuffer[wt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){X.__webglFramebuffer=[];for(let wt=0;wt<b.mipmaps.length;wt++)X.__webglFramebuffer[wt]=s.createFramebuffer()}else X.__webglFramebuffer=s.createFramebuffer();if(Qt)for(let wt=0,Tt=ft.length;wt<Tt;wt++){const Zt=n.get(ft[wt]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=s.createTexture(),o.memory.textures++)}if(U.samples>0&&bt(U)===!1){X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let wt=0;wt<ft.length;wt++){const Tt=ft[wt];X.__webglColorRenderbuffer[wt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,X.__webglColorRenderbuffer[wt]);const Zt=r.convert(Tt.format,Tt.colorSpace),mt=r.convert(Tt.type),Pt=M(Tt.internalFormat,Zt,mt,Tt.colorSpace,U.isXRRenderTarget===!0),Vt=ut(U);s.renderbufferStorageMultisample(s.RENDERBUFFER,Vt,Pt,U.width,U.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+wt,s.RENDERBUFFER,X.__webglColorRenderbuffer[wt])}s.bindRenderbuffer(s.RENDERBUFFER,null),U.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(X.__webglDepthRenderbuffer,U,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ot){e.bindTexture(s.TEXTURE_CUBE_MAP,st.__webglTexture),K(s.TEXTURE_CUBE_MAP,b);for(let wt=0;wt<6;wt++)if(b.mipmaps&&b.mipmaps.length>0)for(let Tt=0;Tt<b.mipmaps.length;Tt++)at(X.__webglFramebuffer[wt][Tt],U,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,Tt);else at(X.__webglFramebuffer[wt],U,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0);p(b)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Qt){for(let wt=0,Tt=ft.length;wt<Tt;wt++){const Zt=ft[wt],mt=n.get(Zt);e.bindTexture(s.TEXTURE_2D,mt.__webglTexture),K(s.TEXTURE_2D,Zt),at(X.__webglFramebuffer,U,Zt,s.COLOR_ATTACHMENT0+wt,s.TEXTURE_2D,0),p(Zt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let wt=s.TEXTURE_2D;if((U.isWebGL3DRenderTarget||U.isWebGLArrayRenderTarget)&&(wt=U.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(wt,st.__webglTexture),K(wt,b),b.mipmaps&&b.mipmaps.length>0)for(let Tt=0;Tt<b.mipmaps.length;Tt++)at(X.__webglFramebuffer[Tt],U,b,s.COLOR_ATTACHMENT0,wt,Tt);else at(X.__webglFramebuffer,U,b,s.COLOR_ATTACHMENT0,wt,0);p(b)&&m(wt),e.unbindTexture()}U.depthBuffer&&vt(U)}function $(U){const b=U.textures;for(let X=0,st=b.length;X<st;X++){const ft=b[X];if(p(ft)){const ot=x(U),Qt=n.get(ft).__webglTexture;e.bindTexture(ot,Qt),m(ot),e.unbindTexture()}}}const lt=[],F=[];function _t(U){if(U.samples>0){if(bt(U)===!1){const b=U.textures,X=U.width,st=U.height;let ft=s.COLOR_BUFFER_BIT;const ot=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Qt=n.get(U),wt=b.length>1;if(wt)for(let Tt=0;Tt<b.length;Tt++)e.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Qt.__webglFramebuffer);for(let Tt=0;Tt<b.length;Tt++){if(U.resolveDepthBuffer&&(U.depthBuffer&&(ft|=s.DEPTH_BUFFER_BIT),U.stencilBuffer&&U.resolveStencilBuffer&&(ft|=s.STENCIL_BUFFER_BIT)),wt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Qt.__webglColorRenderbuffer[Tt]);const Zt=n.get(b[Tt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Zt,0)}s.blitFramebuffer(0,0,X,st,0,0,X,st,ft,s.NEAREST),c===!0&&(lt.length=0,F.length=0,lt.push(s.COLOR_ATTACHMENT0+Tt),U.depthBuffer&&U.resolveDepthBuffer===!1&&(lt.push(ot),F.push(ot),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,F)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),wt)for(let Tt=0;Tt<b.length;Tt++){e.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.RENDERBUFFER,Qt.__webglColorRenderbuffer[Tt]);const Zt=n.get(b[Tt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Qt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Tt,s.TEXTURE_2D,Zt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Qt.__webglMultisampledFramebuffer)}else if(U.depthBuffer&&U.resolveDepthBuffer===!1&&c){const b=U.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ut(U){return Math.min(i.maxSamples,U.samples)}function bt(U){const b=n.get(U);return U.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function xt(U){const b=o.render.frame;h.get(U)!==b&&(h.set(U,b),U.update())}function zt(U,b){const X=U.colorSpace,st=U.format,ft=U.type;return U.isCompressedTexture===!0||U.isVideoTexture===!0||X!==es&&X!==Pn&&(fe.getTransfer(X)===Me?(st!==qe||ft!==Oe)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),b}function Dt(U){return typeof HTMLImageElement<"u"&&U instanceof HTMLImageElement?(l.width=U.naturalWidth||U.width,l.height=U.naturalHeight||U.height):typeof VideoFrame<"u"&&U instanceof VideoFrame?(l.width=U.displayWidth,l.height=U.displayHeight):(l.width=U.width,l.height=U.height),l}this.allocateTextureUnit=R,this.resetTextureUnits=I,this.setTexture2D=Q,this.setTexture2DArray=P,this.setTexture3D=z,this.setTextureCube=T,this.rebindTextures=Et,this.setupRenderTarget=Mt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=at,this.useMultisampledRTT=bt}function Bg(s,t){function e(n,i=Pn){let r;const o=fe.getTransfer(i);if(n===Oe)return s.UNSIGNED_BYTE;if(n===Yc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Jc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return s.BYTE;if(n===xu)return s.SHORT;if(n===_r)return s.UNSIGNED_SHORT;if(n===Xc)return s.INT;if(n===Yi)return s.UNSIGNED_INT;if(n===hn)return s.FLOAT;if(n===Fn)return s.HALF_FLOAT;if(n===vu)return s.ALPHA;if(n===Eu)return s.RGB;if(n===qe)return s.RGBA;if(n===yu)return s.LUMINANCE;if(n===_u)return s.LUMINANCE_ALPHA;if(n===Ps)return s.DEPTH_COMPONENT;if(n===Os)return s.DEPTH_STENCIL;if(n===_i)return s.RED;if(n===Kc)return s.RED_INTEGER;if(n===Hi)return s.RG;if(n===jc)return s.RG_INTEGER;if(n===Zc)return s.RGBA_INTEGER;if(n===Eo||n===dr||n===yo||n===pr)if(o===Me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===yo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===bo||n===mc||n===Bo||n===gc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===bo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===gc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===To||n===Ro||n===Do)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===To||n===Ro)return o===Me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Do)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wr||n===xc||n===Mc||n===vc||n===Cr||n===Ec||n===yc||n===_c||n===wc||n===Cc||n===Ic||n===Sc||n===bc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wr)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Mc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Cr)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ec)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===yc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===_c)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Cc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ic)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Sc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===bc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===Me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===mr||n===Tc||n===Lo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===mr)return o===Me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Tc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wu||n===Rc||n===Dc||n===Lc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Rc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Dc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Lc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===zs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class Tg extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class me extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Rg={type:"move"};class Ra{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const g of t.hand.values()){const p=e.getJointPose(g,n),m=this._getHandJoint(l,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const h=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],d=h.position.distanceTo(f.position),u=.02,A=.005;l.inputState.pinching&&d>u+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=u-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Rg)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new me;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const Dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Lg=`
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

}`;class Pg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new Xe,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Xn({vertexShader:Dg,fragmentShader:Lg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new kt(new Fe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ug extends Js{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,f=null,d=null,u=null,A=null;const g=new Pg,p=e.getContextAttributes();let m=null,x=null;const M=[],v=[],w=new pt;let E=null;const C=new dn;C.viewport=new Ee;const S=new dn;S.viewport=new Ee;const _=[C,S],y=new Tg;let B=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let it=M[W];return it===void 0&&(it=new Ra,M[W]=it),it.getTargetRaySpace()},this.getControllerGrip=function(W){let it=M[W];return it===void 0&&(it=new Ra,M[W]=it),it.getGripSpace()},this.getHand=function(W){let it=M[W];return it===void 0&&(it=new Ra,M[W]=it),it.getHandSpace()};function R(W){const it=v.indexOf(W.inputSource);if(it===-1)return;const at=M[it];at!==void 0&&(at.update(W.inputSource,W.frame,l||o),at.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){i.removeEventListener("select",R),i.removeEventListener("selectstart",R),i.removeEventListener("selectend",R),i.removeEventListener("squeeze",R),i.removeEventListener("squeezestart",R),i.removeEventListener("squeezeend",R),i.removeEventListener("end",k),i.removeEventListener("inputsourceschange",Q);for(let W=0;W<M.length;W++){const it=v[W];it!==null&&(v[W]=null,M[W].disconnect(it))}B=null,I=null,g.reset(),t.setRenderTarget(m),u=null,d=null,f=null,i=null,x=null,et.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return A},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",R),i.addEventListener("selectstart",R),i.addEventListener("selectend",R),i.addEventListener("squeeze",R),i.addEventListener("squeezestart",R),i.addEventListener("squeezeend",R),i.addEventListener("end",k),i.addEventListener("inputsourceschange",Q),p.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(w),i.renderState.layers===void 0){const it={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,it),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new Ji(u.framebufferWidth,u.framebufferHeight,{format:qe,type:Oe,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let it=null,at=null,ht=null;p.depth&&(ht=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=p.stencil?Os:Ps,at=p.stencil?zs:Yi);const rt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(rt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ji(d.textureWidth,d.textureHeight,{format:qe,type:Oe,depthTexture:new Qu(d.textureWidth,d.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),et.setContext(i),et.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Q(W){for(let it=0;it<W.removed.length;it++){const at=W.removed[it],ht=v.indexOf(at);ht>=0&&(v[ht]=null,M[ht].disconnect(at))}for(let it=0;it<W.added.length;it++){const at=W.added[it];let ht=v.indexOf(at);if(ht===-1){for(let vt=0;vt<M.length;vt++)if(vt>=v.length){v.push(at),ht=vt;break}else if(v[vt]===null){v[vt]=at,ht=vt;break}if(ht===-1)break}const rt=M[ht];rt&&rt.connect(at)}}const P=new N,z=new N;function T(W,it,at){P.setFromMatrixPosition(it.matrixWorld),z.setFromMatrixPosition(at.matrixWorld);const ht=P.distanceTo(z),rt=it.projectionMatrix.elements,vt=at.projectionMatrix.elements,Et=rt[14]/(rt[10]-1),Mt=rt[14]/(rt[10]+1),$=(rt[9]+1)/rt[5],lt=(rt[9]-1)/rt[5],F=(rt[8]-1)/rt[0],_t=(vt[8]+1)/vt[0],ut=Et*F,bt=Et*_t,xt=ht/(-F+_t),zt=xt*-F;if(it.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(zt),W.translateZ(xt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),rt[10]===-1)W.projectionMatrix.copy(it.projectionMatrix),W.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Dt=Et+xt,U=Mt+xt,b=ut-zt,X=bt+(ht-zt),st=$*Mt/U*Dt,ft=lt*Mt/U*Dt;W.projectionMatrix.makePerspective(b,X,st,ft,Dt,U),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function q(W,it){it===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(it.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let it=W.near,at=W.far;g.texture!==null&&(g.depthNear>0&&(it=g.depthNear),g.depthFar>0&&(at=g.depthFar)),y.near=S.near=C.near=it,y.far=S.far=C.far=at,(B!==y.near||I!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),B=y.near,I=y.far),C.layers.mask=W.layers.mask|2,S.layers.mask=W.layers.mask|4,y.layers.mask=C.layers.mask|S.layers.mask;const ht=W.parent,rt=y.cameras;q(y,ht);for(let vt=0;vt<rt.length;vt++)q(rt[vt],ht);rt.length===2?T(y,C,S):y.projectionMatrix.copy(C.projectionMatrix),j(W,y,ht)};function j(W,it,at){at===null?W.matrix.copy(it.matrixWorld):(W.matrix.copy(at.matrixWorld),W.matrix.invert(),W.matrix.multiply(it.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(it.projectionMatrix),W.projectionMatrixInverse.copy(it.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Gs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(W){c=W,d!==null&&(d.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let nt=null;function K(W,it){if(h=it.getViewerPose(l||o),A=it,h!==null){const at=h.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let ht=!1;at.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let vt=0;vt<at.length;vt++){const Et=at[vt];let Mt=null;if(u!==null)Mt=u.getViewport(Et);else{const lt=f.getViewSubImage(d,Et);Mt=lt.viewport,vt===0&&(t.setRenderTargetTextures(x,lt.colorTexture,d.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(x))}let $=_[vt];$===void 0&&($=new dn,$.layers.enable(vt),$.viewport=new Ee,_[vt]=$),$.matrix.fromArray(Et.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Et.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Mt.x,Mt.y,Mt.width,Mt.height),vt===0&&(y.matrix.copy($.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push($)}const rt=i.enabledFeatures;if(rt&&rt.includes("depth-sensing")){const vt=f.getDepthInformation(at[0]);vt&&vt.isValid&&vt.texture&&g.init(t,vt,i.renderState)}}for(let at=0;at<M.length;at++){const ht=v[at],rt=M[at];ht!==null&&rt!==void 0&&rt.update(ht,it,l||o)}nt&&nt(W,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),A=null}const et=new Fu;et.setAnimationLoop(K),this.setAnimationLoop=function(W){nt=W},this.dispose=function(){}}}const Ui=new Ye,Fg=new ee;function Ng(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Lu(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,M,v){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),A(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,M):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===$e&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===$e&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),M=x.envMap,v=x.envMapRotation;M&&(p.envMap.value=M,Ui.copy(v),Ui.x*=-1,Ui.y*=-1,Ui.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Ui.y*=-1,Ui.z*=-1),p.envMapRotation.value.setFromMatrix4(Fg.makeRotationFromEuler(Ui)),p.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Qg(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function l(x,M){let v=i[x.id];v===void 0&&(A(x),v=h(x),i[x.id]=v,x.addEventListener("dispose",p));const w=M.program;n.updateUBOMapping(x,w);const E=t.render.frame;r[x.id]!==E&&(d(x),r[x.id]=E)}function h(x){const M=f();x.__bindingPointIndex=M;const v=s.createBuffer(),w=x.__size,E=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,v),s.bufferData(s.UNIFORM_BUFFER,w,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,M,v),v}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const M=i[x.id],v=x.uniforms,w=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,M);for(let E=0,C=v.length;E<C;E++){const S=Array.isArray(v[E])?v[E]:[v[E]];for(let _=0,y=S.length;_<y;_++){const B=S[_];if(u(B,E,_,w)===!0){const I=B.__offset,R=Array.isArray(B.value)?B.value:[B.value];let k=0;for(let Q=0;Q<R.length;Q++){const P=R[Q],z=g(P);typeof P=="number"||typeof P=="boolean"?(B.__data[0]=P,s.bufferSubData(s.UNIFORM_BUFFER,I+k,B.__data)):P.isMatrix3?(B.__data[0]=P.elements[0],B.__data[1]=P.elements[1],B.__data[2]=P.elements[2],B.__data[3]=0,B.__data[4]=P.elements[3],B.__data[5]=P.elements[4],B.__data[6]=P.elements[5],B.__data[7]=0,B.__data[8]=P.elements[6],B.__data[9]=P.elements[7],B.__data[10]=P.elements[8],B.__data[11]=0):(P.toArray(B.__data,k),k+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,I,B.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,M,v,w){const E=x.value,C=M+"_"+v;if(w[C]===void 0)return typeof E=="number"||typeof E=="boolean"?w[C]=E:w[C]=E.clone(),!0;{const S=w[C];if(typeof E=="number"||typeof E=="boolean"){if(S!==E)return w[C]=E,!0}else if(S.equals(E)===!1)return S.copy(E),!0}return!1}function A(x){const M=x.uniforms;let v=0;const w=16;for(let C=0,S=M.length;C<S;C++){const _=Array.isArray(M[C])?M[C]:[M[C]];for(let y=0,B=_.length;y<B;y++){const I=_[y],R=Array.isArray(I.value)?I.value:[I.value];for(let k=0,Q=R.length;k<Q;k++){const P=R[k],z=g(P),T=v%w,q=T%z.boundary,j=T+q;v+=q,j!==0&&w-j<z.storage&&(v+=w-j),I.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=v,v+=z.storage}}}const E=v%w;return E>0&&(v+=w-E),x.__size=v,x.__cache={},this}function g(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function p(x){const M=x.target;M.removeEventListener("dispose",p);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),s.deleteBuffer(i[M.id]),delete i[M.id],delete r[M.id]}function m(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:l,dispose:m}}class kg{constructor(t={}){const{canvas:e=bA(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const A=new Uint32Array(4),g=new Int32Array(4);let p=null,m=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this.toneMapping=Ii,this.toneMappingExposure=1;const v=this;let w=!1,E=0,C=0,S=null,_=-1,y=null;const B=new Ee,I=new Ee;let R=null;const k=new Z(0);let Q=0,P=e.width,z=e.height,T=1,q=null,j=null;const nt=new Ee(0,0,P,z),K=new Ee(0,0,P,z);let et=!1;const W=new nl;let it=!1,at=!1;const ht=new ee,rt=new ee,vt=new N,Et=new Ee,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function lt(){return S===null?T:1}let F=n;function _t(D,G){return e.getContext(D,G)}try{const D={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${qc}`),e.addEventListener("webglcontextlost",ct,!1),e.addEventListener("webglcontextrestored",Bt,!1),e.addEventListener("webglcontextcreationerror",Ct,!1),F===null){const G="webgl2";if(F=_t(G,D),F===null)throw _t(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(D){throw console.error("THREE.WebGLRenderer: "+D.message),D}let ut,bt,xt,zt,Dt,U,b,X,st,ft,ot,Qt,wt,Tt,Zt,mt,Pt,Vt,Ht,Lt,ne,qt,pe,O;function yt(){ut=new Vp(F),ut.init(),qt=new Bg(F,ut),bt=new Qp(F,ut,t,qt),xt=new Ig(F,ut),bt.reverseDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),zt=new Xp(F),Dt=new ug,U=new bg(F,ut,xt,Dt,bt,qt,zt),b=new zp(v),X=new Hp(v),st=new td(F),pe=new Fp(F,st),ft=new Wp(F,st,zt,pe),ot=new Jp(F,ft,st,zt),Ht=new Yp(F,bt,U),mt=new kp(Dt),Qt=new hg(v,b,X,ut,bt,pe,mt),wt=new Ng(v,Dt),Tt=new Ag,Zt=new Mg(ut),Vt=new Up(v,b,X,xt,ot,u,c),Pt=new wg(v,ot,bt),O=new Qg(F,zt,bt,xt),Lt=new Np(F,ut,zt),ne=new qp(F,ut,zt),zt.programs=Qt.programs,v.capabilities=bt,v.extensions=ut,v.properties=Dt,v.renderLists=Tt,v.shadowMap=Pt,v.state=xt,v.info=zt}yt();const tt=new Ug(v,F);this.xr=tt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){const D=ut.get("WEBGL_lose_context");D&&D.loseContext()},this.forceContextRestore=function(){const D=ut.get("WEBGL_lose_context");D&&D.restoreContext()},this.getPixelRatio=function(){return T},this.setPixelRatio=function(D){D!==void 0&&(T=D,this.setSize(P,z,!1))},this.getSize=function(D){return D.set(P,z)},this.setSize=function(D,G,Y=!0){if(tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}P=D,z=G,e.width=Math.floor(D*T),e.height=Math.floor(G*T),Y===!0&&(e.style.width=D+"px",e.style.height=G+"px"),this.setViewport(0,0,D,G)},this.getDrawingBufferSize=function(D){return D.set(P*T,z*T).floor()},this.setDrawingBufferSize=function(D,G,Y){P=D,z=G,T=Y,e.width=Math.floor(D*Y),e.height=Math.floor(G*Y),this.setViewport(0,0,D,G)},this.getCurrentViewport=function(D){return D.copy(B)},this.getViewport=function(D){return D.copy(nt)},this.setViewport=function(D,G,Y,J){D.isVector4?nt.set(D.x,D.y,D.z,D.w):nt.set(D,G,Y,J),xt.viewport(B.copy(nt).multiplyScalar(T).round())},this.getScissor=function(D){return D.copy(K)},this.setScissor=function(D,G,Y,J){D.isVector4?K.set(D.x,D.y,D.z,D.w):K.set(D,G,Y,J),xt.scissor(I.copy(K).multiplyScalar(T).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(D){xt.setScissorTest(et=D)},this.setOpaqueSort=function(D){q=D},this.setTransparentSort=function(D){j=D},this.getClearColor=function(D){return D.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(D=!0,G=!0,Y=!0){let J=0;if(D){let L=!1;if(S!==null){const H=S.texture.format;L=H===Zc||H===jc||H===Kc}if(L){const H=S.texture.type,V=H===Oe||H===Yi||H===_r||H===zs||H===Yc||H===Jc,At=Vt.getClearColor(),dt=Vt.getClearAlpha(),It=At.r,Ut=At.g,gt=At.b;V?(A[0]=It,A[1]=Ut,A[2]=gt,A[3]=dt,F.clearBufferuiv(F.COLOR,0,A)):(g[0]=It,g[1]=Ut,g[2]=gt,g[3]=dt,F.clearBufferiv(F.COLOR,0,g))}else J|=F.COLOR_BUFFER_BIT}G&&(J|=F.DEPTH_BUFFER_BIT),Y&&(J|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ct,!1),e.removeEventListener("webglcontextrestored",Bt,!1),e.removeEventListener("webglcontextcreationerror",Ct,!1),Tt.dispose(),Zt.dispose(),Dt.dispose(),b.dispose(),X.dispose(),ot.dispose(),pe.dispose(),O.dispose(),Qt.dispose(),tt.dispose(),tt.removeEventListener("sessionstart",li),tt.removeEventListener("sessionend",os),bn.stop()};function ct(D){D.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;const D=zt.autoReset,G=Pt.enabled,Y=Pt.autoUpdate,J=Pt.needsUpdate,L=Pt.type;yt(),zt.autoReset=D,Pt.enabled=G,Pt.autoUpdate=Y,Pt.needsUpdate=J,Pt.type=L}function Ct(D){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",D.statusMessage)}function Xt(D){const G=D.target;G.removeEventListener("dispose",Xt),_e(G)}function _e(D){Ie(D),Dt.remove(D)}function Ie(D){const G=Dt.get(D).programs;G!==void 0&&(G.forEach(function(Y){Qt.releaseProgram(Y)}),D.isShaderMaterial&&Qt.releaseShaderCache(D))}this.renderBufferDirect=function(D,G,Y,J,L,H){G===null&&(G=Mt);const V=L.isMesh&&L.matrixWorld.determinant()<0,At=ea(D,G,Y,J,L);xt.setMaterial(J,V);let dt=Y.index,It=1;if(J.wireframe===!0){if(dt=ft.getWireframeAttribute(Y),dt===void 0)return;It=2}const Ut=Y.drawRange,gt=Y.attributes.position;let Ft=Ut.start*It,$t=(Ut.start+Ut.count)*It;H!==null&&(Ft=Math.max(Ft,H.start*It),$t=Math.min($t,(H.start+H.count)*It)),dt!==null?(Ft=Math.max(Ft,0),$t=Math.min($t,dt.count)):gt!=null&&(Ft=Math.max(Ft,0),$t=Math.min($t,gt.count));const oe=$t-Ft;if(oe<0||oe===1/0)return;pe.setup(L,J,At,Y,dt);let Se,Jt=Lt;if(dt!==null&&(Se=st.get(dt),Jt=ne,Jt.setIndex(Se)),L.isMesh)J.wireframe===!0?(xt.setLineWidth(J.wireframeLinewidth*lt()),Jt.setMode(F.LINES)):Jt.setMode(F.TRIANGLES);else if(L.isLine){let Rt=J.linewidth;Rt===void 0&&(Rt=1),xt.setLineWidth(Rt*lt()),L.isLineSegments?Jt.setMode(F.LINES):L.isLineLoop?Jt.setMode(F.LINE_LOOP):Jt.setMode(F.LINE_STRIP)}else L.isPoints?Jt.setMode(F.POINTS):L.isSprite&&Jt.setMode(F.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Jt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(ut.get("WEBGL_multi_draw"))Jt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{const Rt=L._multiDrawStarts,Le=L._multiDrawCounts,le=L._multiDrawCount,fn=dt?st.get(dt).bytesPerElement:1,Bn=Dt.get(J).currentProgram.getUniforms();for(let Je=0;Je<le;Je++)Bn.setValue(F,"_gl_DrawID",Je),Jt.render(Rt[Je]/fn,Le[Je])}else if(L.isInstancedMesh)Jt.renderInstances(Ft,oe,L.count);else if(Y.isInstancedBufferGeometry){const Rt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Le=Math.min(Y.instanceCount,Rt);Jt.renderInstances(Ft,oe,Le)}else Jt.render(Ft,oe)};function ce(D,G,Y){D.transparent===!0&&D.side===Ve&&D.forceSinglePass===!1?(D.side=$e,D.needsUpdate=!0,He(D,G,Y),D.side=bi,D.needsUpdate=!0,He(D,G,Y),D.side=Ve):He(D,G,Y)}this.compile=function(D,G,Y=null){Y===null&&(Y=D),m=Zt.get(Y),m.init(G),M.push(m),Y.traverseVisible(function(L){L.isLight&&L.layers.test(G.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),D!==Y&&D.traverseVisible(function(L){L.isLight&&L.layers.test(G.layers)&&(m.pushLight(L),L.castShadow&&m.pushShadow(L))}),m.setupLights();const J=new Set;return D.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;const H=L.material;if(H)if(Array.isArray(H))for(let V=0;V<H.length;V++){const At=H[V];ce(At,Y,L),J.add(At)}else ce(H,Y,L),J.add(H)}),M.pop(),m=null,J},this.compileAsync=function(D,G,Y=null){const J=this.compile(D,G,Y);return new Promise(L=>{function H(){if(J.forEach(function(V){Dt.get(V).currentProgram.isReady()&&J.delete(V)}),J.size===0){L(D);return}setTimeout(H,10)}ut.get("KHR_parallel_shader_compile")!==null?H():setTimeout(H,10)})};let ke=null;function un(D){ke&&ke(D)}function li(){bn.stop()}function os(){bn.start()}const bn=new Fu;bn.setAnimationLoop(un),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(D){ke=D,tt.setAnimationLoop(D),D===null?bn.stop():bn.start()},tt.addEventListener("sessionstart",li),tt.addEventListener("sessionend",os),this.render=function(D,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),tt.enabled===!0&&tt.isPresenting===!0&&(tt.cameraAutoUpdate===!0&&tt.updateCamera(G),G=tt.getCamera()),D.isScene===!0&&D.onBeforeRender(v,D,G,S),m=Zt.get(D,M.length),m.init(G),M.push(m),rt.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),W.setFromProjectionMatrix(rt),at=this.localClippingEnabled,it=mt.init(this.clippingPlanes,at),p=Tt.get(D,x.length),p.init(),x.push(p),tt.enabled===!0&&tt.isPresenting===!0){const H=v.xr.getDepthSensingMesh();H!==null&&hi(H,G,-1/0,v.sortObjects)}hi(D,G,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort(q,j),$=tt.enabled===!1||tt.isPresenting===!1||tt.hasDepthSensing()===!1,$&&Vt.addToRenderList(p,D),this.info.render.frame++,it===!0&&mt.beginShadows();const Y=m.state.shadowsArray;Pt.render(Y,D,G),it===!0&&mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=p.opaque,L=p.transmissive;if(m.setupLights(),G.isArrayCamera){const H=G.cameras;if(L.length>0)for(let V=0,At=H.length;V<At;V++){const dt=H[V];as(J,L,D,dt)}$&&Vt.render(D);for(let V=0,At=H.length;V<At;V++){const dt=H[V];ui(p,D,dt,dt.viewport)}}else L.length>0&&as(J,L,D,G),$&&Vt.render(D),ui(p,D,G);S!==null&&(U.updateMultisampleRenderTarget(S),U.updateRenderTargetMipmap(S)),D.isScene===!0&&D.onAfterRender(v,D,G),pe.resetDefaultState(),_=-1,y=null,M.pop(),M.length>0?(m=M[M.length-1],it===!0&&mt.setGlobalState(v.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function hi(D,G,Y,J){if(D.visible===!1)return;if(D.layers.test(G.layers)){if(D.isGroup)Y=D.renderOrder;else if(D.isLOD)D.autoUpdate===!0&&D.update(G);else if(D.isLight)m.pushLight(D),D.castShadow&&m.pushShadow(D);else if(D.isSprite){if(!D.frustumCulled||W.intersectsSprite(D)){J&&Et.setFromMatrixPosition(D.matrixWorld).applyMatrix4(rt);const V=ot.update(D),At=D.material;At.visible&&p.push(D,V,At,Y,Et.z,null)}}else if((D.isMesh||D.isLine||D.isPoints)&&(!D.frustumCulled||W.intersectsObject(D))){const V=ot.update(D),At=D.material;if(J&&(D.boundingSphere!==void 0?(D.boundingSphere===null&&D.computeBoundingSphere(),Et.copy(D.boundingSphere.center)):(V.boundingSphere===null&&V.computeBoundingSphere(),Et.copy(V.boundingSphere.center)),Et.applyMatrix4(D.matrixWorld).applyMatrix4(rt)),Array.isArray(At)){const dt=V.groups;for(let It=0,Ut=dt.length;It<Ut;It++){const gt=dt[It],Ft=At[gt.materialIndex];Ft&&Ft.visible&&p.push(D,V,Ft,Y,Et.z,gt)}}else At.visible&&p.push(D,V,At,Y,Et.z,null)}}const H=D.children;for(let V=0,At=H.length;V<At;V++)hi(H[V],G,Y,J)}function ui(D,G,Y,J){const L=D.opaque,H=D.transmissive,V=D.transparent;m.setupLightsView(Y),it===!0&&mt.setGlobalState(v.clippingPlanes,Y),J&&xt.viewport(B.copy(J)),L.length>0&&fi(L,G,Y),H.length>0&&fi(H,G,Y),V.length>0&&fi(V,G,Y),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function as(D,G,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[J.id]===void 0&&(m.state.transmissionRenderTarget[J.id]=new Ji(1,1,{generateMipmaps:!0,type:ut.has("EXT_color_buffer_half_float")||ut.has("EXT_color_buffer_float")?Fn:Oe,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:fe.workingColorSpace}));const H=m.state.transmissionRenderTarget[J.id],V=J.viewport||B;H.setSize(V.z,V.w);const At=v.getRenderTarget();v.setRenderTarget(H),v.getClearColor(k),Q=v.getClearAlpha(),Q<1&&v.setClearColor(16777215,.5),v.clear(),$&&Vt.render(Y);const dt=v.toneMapping;v.toneMapping=Ii;const It=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),m.setupLightsView(J),it===!0&&mt.setGlobalState(v.clippingPlanes,J),fi(D,Y,J),U.updateMultisampleRenderTarget(H),U.updateRenderTargetMipmap(H),ut.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let gt=0,Ft=G.length;gt<Ft;gt++){const $t=G[gt],oe=$t.object,Se=$t.geometry,Jt=$t.material,Rt=$t.group;if(Jt.side===Ve&&oe.layers.test(J.layers)){const Le=Jt.side;Jt.side=$e,Jt.needsUpdate=!0,cs(oe,Y,J,Se,Jt,Rt),Jt.side=Le,Jt.needsUpdate=!0,Ut=!0}}Ut===!0&&(U.updateMultisampleRenderTarget(H),U.updateRenderTargetMipmap(H))}v.setRenderTarget(At),v.setClearColor(k,Q),It!==void 0&&(J.viewport=It),v.toneMapping=dt}function fi(D,G,Y){const J=G.isScene===!0?G.overrideMaterial:null;for(let L=0,H=D.length;L<H;L++){const V=D[L],At=V.object,dt=V.geometry,It=J===null?V.material:J,Ut=V.group;At.layers.test(Y.layers)&&cs(At,G,Y,dt,It,Ut)}}function cs(D,G,Y,J,L,H){D.onBeforeRender(v,G,Y,J,L,H),D.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,D.matrixWorld),D.normalMatrix.getNormalMatrix(D.modelViewMatrix),L.onBeforeRender(v,G,Y,J,D,H),L.transparent===!0&&L.side===Ve&&L.forceSinglePass===!1?(L.side=$e,L.needsUpdate=!0,v.renderBufferDirect(Y,G,J,L,D,H),L.side=bi,L.needsUpdate=!0,v.renderBufferDirect(Y,G,J,L,D,H),L.side=Ve):v.renderBufferDirect(Y,G,J,L,D,H),D.onAfterRender(v,G,Y,J,L,H)}function He(D,G,Y){G.isScene!==!0&&(G=Mt);const J=Dt.get(D),L=m.state.lights,H=m.state.shadowsArray,V=L.state.version,At=Qt.getParameters(D,L.state,H,G,Y),dt=Qt.getProgramCacheKey(At);let It=J.programs;J.environment=D.isMeshStandardMaterial?G.environment:null,J.fog=G.fog,J.envMap=(D.isMeshStandardMaterial?X:b).get(D.envMap||J.environment),J.envMapRotation=J.environment!==null&&D.envMap===null?G.environmentRotation:D.envMapRotation,It===void 0&&(D.addEventListener("dispose",Xt),It=new Map,J.programs=It);let Ut=It.get(dt);if(Ut!==void 0){if(J.currentProgram===Ut&&J.lightsStateVersion===V)return ls(D,At),Ut}else At.uniforms=Qt.getUniforms(D),D.onBeforeCompile(At,v),Ut=Qt.acquireProgram(At,dt),It.set(dt,Ut),J.uniforms=At.uniforms;const gt=J.uniforms;return(!D.isShaderMaterial&&!D.isRawShaderMaterial||D.clipping===!0)&&(gt.clippingPlanes=mt.uniform),ls(D,At),J.needsLights=ia(D),J.lightsStateVersion=V,J.needsLights&&(gt.ambientLightColor.value=L.state.ambient,gt.lightProbe.value=L.state.probe,gt.directionalLights.value=L.state.directional,gt.directionalLightShadows.value=L.state.directionalShadow,gt.spotLights.value=L.state.spot,gt.spotLightShadows.value=L.state.spotShadow,gt.rectAreaLights.value=L.state.rectArea,gt.ltc_1.value=L.state.rectAreaLTC1,gt.ltc_2.value=L.state.rectAreaLTC2,gt.pointLights.value=L.state.point,gt.pointLightShadows.value=L.state.pointShadow,gt.hemisphereLights.value=L.state.hemi,gt.directionalShadowMap.value=L.state.directionalShadowMap,gt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,gt.spotShadowMap.value=L.state.spotShadowMap,gt.spotLightMatrix.value=L.state.spotLightMatrix,gt.spotLightMap.value=L.state.spotLightMap,gt.pointShadowMap.value=L.state.pointShadowMap,gt.pointShadowMatrix.value=L.state.pointShadowMatrix),J.currentProgram=Ut,J.uniformsList=null,Ut}function Bi(D){if(D.uniformsList===null){const G=D.currentProgram.getUniforms();D.uniformsList=_o.seqWithValue(G.seq,D.uniforms)}return D.uniformsList}function ls(D,G){const Y=Dt.get(D);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function ea(D,G,Y,J,L){G.isScene!==!0&&(G=Mt),U.resetTextureUnits();const H=G.fog,V=J.isMeshStandardMaterial?G.environment:null,At=S===null?v.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:es,dt=(J.isMeshStandardMaterial?X:b).get(J.envMap||V),It=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ut=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),gt=!!Y.morphAttributes.position,Ft=!!Y.morphAttributes.normal,$t=!!Y.morphAttributes.color;let oe=Ii;J.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(oe=v.toneMapping);const Se=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Jt=Se!==void 0?Se.length:0,Rt=Dt.get(J),Le=m.state.lights;if(it===!0&&(at===!0||D!==y)){const en=D===y&&J.id===_;mt.setState(J,D,en)}let le=!1;J.version===Rt.__version?(Rt.needsLights&&Rt.lightsStateVersion!==Le.state.version||Rt.outputColorSpace!==At||L.isBatchedMesh&&Rt.batching===!1||!L.isBatchedMesh&&Rt.batching===!0||L.isBatchedMesh&&Rt.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&Rt.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&Rt.instancing===!1||!L.isInstancedMesh&&Rt.instancing===!0||L.isSkinnedMesh&&Rt.skinning===!1||!L.isSkinnedMesh&&Rt.skinning===!0||L.isInstancedMesh&&Rt.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&Rt.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&Rt.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&Rt.instancingMorph===!1&&L.morphTexture!==null||Rt.envMap!==dt||J.fog===!0&&Rt.fog!==H||Rt.numClippingPlanes!==void 0&&(Rt.numClippingPlanes!==mt.numPlanes||Rt.numIntersection!==mt.numIntersection)||Rt.vertexAlphas!==It||Rt.vertexTangents!==Ut||Rt.morphTargets!==gt||Rt.morphNormals!==Ft||Rt.morphColors!==$t||Rt.toneMapping!==oe||Rt.morphTargetsCount!==Jt)&&(le=!0):(le=!0,Rt.__version=J.version);let fn=Rt.currentProgram;le===!0&&(fn=He(J,G,L));let Bn=!1,Je=!1,Ai=!1;const ge=fn.getUniforms(),An=Rt.uniforms;if(xt.useProgram(fn.program)&&(Bn=!0,Je=!0,Ai=!0),J.id!==_&&(_=J.id,Je=!0),Bn||y!==D){xt.buffers.depth.getReversed()?(ht.copy(D.projectionMatrix),TA(ht),RA(ht),ge.setValue(F,"projectionMatrix",ht)):ge.setValue(F,"projectionMatrix",D.projectionMatrix),ge.setValue(F,"viewMatrix",D.matrixWorldInverse);const kn=ge.map.cameraPosition;kn!==void 0&&kn.setValue(F,vt.setFromMatrixPosition(D.matrixWorld)),bt.logarithmicDepthBuffer&&ge.setValue(F,"logDepthBufFC",2/(Math.log(D.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&ge.setValue(F,"isOrthographic",D.isOrthographicCamera===!0),y!==D&&(y=D,Je=!0,Ai=!0)}if(L.isSkinnedMesh){ge.setOptional(F,L,"bindMatrix"),ge.setOptional(F,L,"bindMatrixInverse");const en=L.skeleton;en&&(en.boneTexture===null&&en.computeBoneTexture(),ge.setValue(F,"boneTexture",en.boneTexture,U))}L.isBatchedMesh&&(ge.setOptional(F,L,"batchingTexture"),ge.setValue(F,"batchingTexture",L._matricesTexture,U),ge.setOptional(F,L,"batchingIdTexture"),ge.setValue(F,"batchingIdTexture",L._indirectTexture,U),ge.setOptional(F,L,"batchingColorTexture"),L._colorsTexture!==null&&ge.setValue(F,"batchingColorTexture",L._colorsTexture,U));const di=Y.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&Ht.update(L,Y,fn),(Je||Rt.receiveShadow!==L.receiveShadow)&&(Rt.receiveShadow=L.receiveShadow,ge.setValue(F,"receiveShadow",L.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(An.envMap.value=dt,An.flipEnvMap.value=dt.isCubeTexture&&dt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&G.environment!==null&&(An.envMapIntensity.value=G.environmentIntensity),Je&&(ge.setValue(F,"toneMappingExposure",v.toneMappingExposure),Rt.needsLights&&na(An,Ai),H&&J.fog===!0&&wt.refreshFogUniforms(An,H),wt.refreshMaterialUniforms(An,J,T,z,m.state.transmissionRenderTarget[D.id]),_o.upload(F,Bi(Rt),An,U)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(_o.upload(F,Bi(Rt),An,U),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&ge.setValue(F,"center",L.center),ge.setValue(F,"modelViewMatrix",L.modelViewMatrix),ge.setValue(F,"normalMatrix",L.normalMatrix),ge.setValue(F,"modelMatrix",L.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const en=J.uniformsGroups;for(let kn=0,mn=en.length;kn<mn;kn++){const Zs=en[kn];O.update(Zs,fn),O.bind(Zs,fn)}}return fn}function na(D,G){D.ambientLightColor.needsUpdate=G,D.lightProbe.needsUpdate=G,D.directionalLights.needsUpdate=G,D.directionalLightShadows.needsUpdate=G,D.pointLights.needsUpdate=G,D.pointLightShadows.needsUpdate=G,D.spotLights.needsUpdate=G,D.spotLightShadows.needsUpdate=G,D.rectAreaLights.needsUpdate=G,D.hemisphereLights.needsUpdate=G}function ia(D){return D.isMeshLambertMaterial||D.isMeshToonMaterial||D.isMeshPhongMaterial||D.isMeshStandardMaterial||D.isShadowMaterial||D.isShaderMaterial&&D.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(D,G,Y){Dt.get(D.texture).__webglTexture=G,Dt.get(D.depthTexture).__webglTexture=Y;const J=Dt.get(D);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Y===void 0,J.__autoAllocateDepthBuffer||ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(D,G){const Y=Dt.get(D);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(D,G=0,Y=0){S=D,E=G,C=Y;let J=!0,L=null,H=!1,V=!1;if(D){const dt=Dt.get(D);if(dt.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(F.FRAMEBUFFER,null),J=!1;else if(dt.__webglFramebuffer===void 0)U.setupRenderTarget(D);else if(dt.__hasExternalTextures)U.rebindTextures(D,Dt.get(D.texture).__webglTexture,Dt.get(D.depthTexture).__webglTexture);else if(D.depthBuffer){const gt=D.depthTexture;if(dt.__boundDepthTexture!==gt){if(gt!==null&&Dt.has(gt)&&(D.width!==gt.image.width||D.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");U.setupDepthRenderbuffer(D)}}const It=D.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(V=!0);const Ut=Dt.get(D).__webglFramebuffer;D.isWebGLCubeRenderTarget?(Array.isArray(Ut[G])?L=Ut[G][Y]:L=Ut[G],H=!0):D.samples>0&&U.useMultisampledRTT(D)===!1?L=Dt.get(D).__webglMultisampledFramebuffer:Array.isArray(Ut)?L=Ut[Y]:L=Ut,B.copy(D.viewport),I.copy(D.scissor),R=D.scissorTest}else B.copy(nt).multiplyScalar(T).floor(),I.copy(K).multiplyScalar(T).floor(),R=et;if(xt.bindFramebuffer(F.FRAMEBUFFER,L)&&J&&xt.drawBuffers(D,L),xt.viewport(B),xt.scissor(I),xt.setScissorTest(R),H){const dt=Dt.get(D.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+G,dt.__webglTexture,Y)}else if(V){const dt=Dt.get(D.texture),It=G||0;F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,dt.__webglTexture,Y||0,It)}_=-1},this.readRenderTargetPixels=function(D,G,Y,J,L,H,V){if(!(D&&D.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Dt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&V!==void 0&&(At=At[V]),At){xt.bindFramebuffer(F.FRAMEBUFFER,At);try{const dt=D.texture,It=dt.format,Ut=dt.type;if(!bt.textureFormatReadable(It)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!bt.textureTypeReadable(Ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=D.width-J&&Y>=0&&Y<=D.height-L&&F.readPixels(G,Y,J,L,qt.convert(It),qt.convert(Ut),H)}finally{const dt=S!==null?Dt.get(S).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,dt)}}},this.readRenderTargetPixelsAsync=async function(D,G,Y,J,L,H,V){if(!(D&&D.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Dt.get(D).__webglFramebuffer;if(D.isWebGLCubeRenderTarget&&V!==void 0&&(At=At[V]),At){const dt=D.texture,It=dt.format,Ut=dt.type;if(!bt.textureFormatReadable(It))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!bt.textureTypeReadable(Ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(G>=0&&G<=D.width-J&&Y>=0&&Y<=D.height-L){xt.bindFramebuffer(F.FRAMEBUFFER,At);const gt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.bufferData(F.PIXEL_PACK_BUFFER,H.byteLength,F.STREAM_READ),F.readPixels(G,Y,J,L,qt.convert(It),qt.convert(Ut),0);const Ft=S!==null?Dt.get(S).__webglFramebuffer:null;xt.bindFramebuffer(F.FRAMEBUFFER,Ft);const $t=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await BA(F,$t,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,gt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,H),F.deleteBuffer(gt),F.deleteSync($t),H}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(D,G=null,Y=0){D.isTexture!==!0&&(fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),G=arguments[0]||null,D=arguments[1]);const J=Math.pow(2,-Y),L=Math.floor(D.image.width*J),H=Math.floor(D.image.height*J),V=G!==null?G.x:0,At=G!==null?G.y:0;U.setTexture2D(D,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,V,At,L,H),xt.unbindTexture()},this.copyTextureToTexture=function(D,G,Y=null,J=null,L=0){D.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,D=arguments[1],G=arguments[2],L=arguments[3]||0,Y=null);let H,V,At,dt,It,Ut,gt,Ft,$t;const oe=D.isCompressedTexture?D.mipmaps[L]:D.image;Y!==null?(H=Y.max.x-Y.min.x,V=Y.max.y-Y.min.y,At=Y.isBox3?Y.max.z-Y.min.z:1,dt=Y.min.x,It=Y.min.y,Ut=Y.isBox3?Y.min.z:0):(H=oe.width,V=oe.height,At=oe.depth||1,dt=0,It=0,Ut=0),J!==null?(gt=J.x,Ft=J.y,$t=J.z):(gt=0,Ft=0,$t=0);const Se=qt.convert(G.format),Jt=qt.convert(G.type);let Rt;G.isData3DTexture?(U.setTexture3D(G,0),Rt=F.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(U.setTexture2DArray(G,0),Rt=F.TEXTURE_2D_ARRAY):(U.setTexture2D(G,0),Rt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,G.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,G.unpackAlignment);const Le=F.getParameter(F.UNPACK_ROW_LENGTH),le=F.getParameter(F.UNPACK_IMAGE_HEIGHT),fn=F.getParameter(F.UNPACK_SKIP_PIXELS),Bn=F.getParameter(F.UNPACK_SKIP_ROWS),Je=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,oe.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,oe.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,dt),F.pixelStorei(F.UNPACK_SKIP_ROWS,It),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ut);const Ai=D.isDataArrayTexture||D.isData3DTexture,ge=G.isDataArrayTexture||G.isData3DTexture;if(D.isRenderTargetTexture||D.isDepthTexture){const An=Dt.get(D),di=Dt.get(G),en=Dt.get(An.__renderTarget),kn=Dt.get(di.__renderTarget);xt.bindFramebuffer(F.READ_FRAMEBUFFER,en.__webglFramebuffer),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let mn=0;mn<At;mn++)Ai&&F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(D).__webglTexture,L,Ut+mn),D.isDepthTexture?(ge&&F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dt.get(G).__webglTexture,L,$t+mn),F.blitFramebuffer(dt,It,H,V,gt,Ft,H,V,F.DEPTH_BUFFER_BIT,F.NEAREST)):ge?F.copyTexSubImage3D(Rt,L,gt,Ft,$t+mn,dt,It,H,V):F.copyTexSubImage2D(Rt,L,gt,Ft,$t+mn,dt,It,H,V);xt.bindFramebuffer(F.READ_FRAMEBUFFER,null),xt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ge?D.isDataTexture||D.isData3DTexture?F.texSubImage3D(Rt,L,gt,Ft,$t,H,V,At,Se,Jt,oe.data):G.isCompressedArrayTexture?F.compressedTexSubImage3D(Rt,L,gt,Ft,$t,H,V,At,Se,oe.data):F.texSubImage3D(Rt,L,gt,Ft,$t,H,V,At,Se,Jt,oe):D.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,L,gt,Ft,H,V,Se,Jt,oe.data):D.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,L,gt,Ft,oe.width,oe.height,Se,oe.data):F.texSubImage2D(F.TEXTURE_2D,L,gt,Ft,H,V,Se,Jt,oe);F.pixelStorei(F.UNPACK_ROW_LENGTH,Le),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,le),F.pixelStorei(F.UNPACK_SKIP_PIXELS,fn),F.pixelStorei(F.UNPACK_SKIP_ROWS,Bn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Je),L===0&&G.generateMipmaps&&F.generateMipmap(Rt),xt.unbindTexture()},this.copyTextureToTexture3D=function(D,G,Y=null,J=null,L=0){return D.isTexture!==!0&&(fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),Y=arguments[0]||null,J=arguments[1]||null,D=arguments[2],G=arguments[3],L=arguments[4]||0),fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(D,G,Y,J,L)},this.initRenderTarget=function(D){Dt.get(D).__webglFramebuffer===void 0&&U.setupRenderTarget(D)},this.initTexture=function(D){D.isCubeTexture?U.setTextureCube(D,0):D.isData3DTexture?U.setTexture3D(D,0):D.isDataArrayTexture||D.isCompressedArrayTexture?U.setTexture2DArray(D,0):U.setTexture2D(D,0),xt.unbindTexture()},this.resetState=function(){E=0,C=0,S=null,xt.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ii}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=fe._getDrawingBufferColorSpace(t),e.unpackColorSpace=fe._getUnpackColorSpace()}}class sl{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Z(t),this.near=e,this.far=n}clone(){return new sl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Hu extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ye,this.environmentIntensity=1,this.environmentRotation=new Ye,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class rl extends Xe{constructor(t=null,e=1,n=1,i,r,o,a,c,l=wn,h=wn,f,d){super(null,o,a,c,l,h,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class vh extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ws=new ee,Eh=new ee,io=[],yh=new is,zg=new ee,ir=new kt,sr=new ss;class ue extends kt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vh(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,zg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new is),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),yh.copy(t.boundingBox).applyMatrix4(ws),this.boundingBox.union(yh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ws),sr.copy(t.boundingSphere).applyMatrix4(ws),this.boundingSphere.union(sr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ir.geometry=this.geometry,ir.material=this.material,ir.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),sr.copy(this.boundingSphere),sr.applyMatrix4(n),t.ray.intersectsSphere(sr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ws),Eh.multiplyMatrices(n,ws),ir.matrixWorld=Eh,ir.raycast(t,io);for(let o=0,a=io.length;o<a;o++){const c=io[o];c.instanceId=r,c.object=this,e.push(c)}io.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new vh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new rl(new Float32Array(i*this.count),i,this.count,_i,hn));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Vu extends ci{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Z(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const Fo=new N,No=new N,_h=new ee,rr=new el,so=new ss,Da=new N,wh=new N;class Og extends Re{constructor(t=new re,e=new Vu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)Fo.fromBufferAttribute(e,i-1),No.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=Fo.distanceTo(No);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),so.copy(n.boundingSphere),so.applyMatrix4(i),so.radius+=r,t.ray.intersectsSphere(so)===!1)return;_h.copy(i).invert(),rr.copy(t.ray).applyMatrix4(_h);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),A=Math.min(h.count,o.start+o.count);for(let g=u,p=A-1;g<p;g+=l){const m=h.getX(g),x=h.getX(g+1),M=ro(this,t,rr,c,m,x);M&&e.push(M)}if(this.isLineLoop){const g=h.getX(A-1),p=h.getX(u),m=ro(this,t,rr,c,g,p);m&&e.push(m)}}else{const u=Math.max(0,o.start),A=Math.min(d.count,o.start+o.count);for(let g=u,p=A-1;g<p;g+=l){const m=ro(this,t,rr,c,g,g+1);m&&e.push(m)}if(this.isLineLoop){const g=ro(this,t,rr,c,A-1,u);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ro(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(Fo.fromBufferAttribute(o,i),No.fromBufferAttribute(o,r),e.distanceSqToSegment(Fo,No,Da,wh)>n)return;Da.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(Da);if(!(c<t.near||c>t.far))return{distance:c,point:wh.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Ch=new N,Ih=new N;class Gg extends Og{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Ch.fromBufferAttribute(e,i),Ih.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Ch.distanceTo(Ih);t.setAttribute("lineDistance",new Wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Vs extends ci{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Z(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Sh=new ee,Fc=new el,oo=new ss,ao=new N;class Jo extends Re{constructor(t=new re,e=new Vs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),oo.copy(n.boundingSphere),oo.applyMatrix4(i),oo.radius+=r,t.ray.intersectsSphere(oo)===!1)return;Sh.copy(i).invert(),Fc.copy(t.ray).applyMatrix4(Sh);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,f=n.attributes.position;if(l!==null){const d=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let A=d,g=u;A<g;A++){const p=l.getX(A);ao.fromBufferAttribute(f,p),bh(ao,p,c,i,t,e,this)}}else{const d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let A=d,g=u;A<g;A++)ao.fromBufferAttribute(f,A),bh(ao,A,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function bh(s,t,e,n,i,r,o){const a=Fc.distanceSqToPoint(s);if(a<e){const c=new N;Fc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Ko extends Xe{constructor(t,e,n,i,r,o,a,c,l,h,f,d){super(null,o,a,c,l,h,i,r,f,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class Hg extends Ko{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Vn,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Vg extends Ko{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Xi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class pn extends Xe{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Yn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],d=n[i+1]-h,u=(o-h)/d;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new pt:new N);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new N,i=[],r=[],o=[],a=new N,c=new ee;for(let u=0;u<=t;u++){const A=u/t;i[u]=this.getTangentAt(A,new N)}r[0]=new N,o[0]=new N;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),d<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const A=Math.acos(Ge(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,A))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Ge(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let A=1;A<=t;A++)r[A].applyMatrix4(c.makeRotationAxis(i[A],u*A)),o[A].crossVectors(i[A],r[A])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class ol extends Yn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new pt){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=l-this.aY;c=d*h-u*f+this.aX,l=d*f+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Wg extends ol{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function al(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,f){let d=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+f)+(c-a)/f;d*=h,u*=h,i(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const co=new N,La=new al,Pa=new al,Ua=new al;class qg extends Yn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new N){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(co.subVectors(i[0],i[1]).add(i[0]),l=co);const f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(co.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=co),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let A=Math.pow(l.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(h),u);g<1e-4&&(g=1),A<1e-4&&(A=g),p<1e-4&&(p=g),La.initNonuniformCatmullRom(l.x,f.x,d.x,h.x,A,g,p),Pa.initNonuniformCatmullRom(l.y,f.y,d.y,h.y,A,g,p),Ua.initNonuniformCatmullRom(l.z,f.z,d.z,h.z,A,g,p)}else this.curveType==="catmullrom"&&(La.initCatmullRom(l.x,f.x,d.x,h.x,this.tension),Pa.initCatmullRom(l.y,f.y,d.y,h.y,this.tension),Ua.initCatmullRom(l.z,f.z,d.z,h.z,this.tension));return n.set(La.calc(c),Pa.calc(c),Ua.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new N().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Bh(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Xg(s,t){const e=1-s;return e*e*t}function Yg(s,t){return 2*(1-s)*s*t}function Jg(s,t){return s*s*t}function Mr(s,t,e,n){return Xg(s,t)+Yg(s,e)+Jg(s,n)}function Kg(s,t){const e=1-s;return e*e*e*t}function jg(s,t){const e=1-s;return 3*e*e*s*t}function Zg(s,t){return 3*(1-s)*s*s*t}function $g(s,t){return s*s*s*t}function vr(s,t,e,n,i){return Kg(s,t)+jg(s,e)+Zg(s,n)+$g(s,i)}class Wu extends Yn{constructor(t=new pt,e=new pt,n=new pt,i=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(t,i.x,r.x,o.x,a.x),vr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class t1 extends Yn{constructor(t=new N,e=new N,n=new N,i=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(vr(t,i.x,r.x,o.x,a.x),vr(t,i.y,r.y,o.y,a.y),vr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class qu extends Yn{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class e1 extends Yn{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Xu extends Yn{constructor(t=new pt,e=new pt,n=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new pt){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,i.x,r.x,o.x),Mr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class n1 extends Yn{constructor(t=new N,e=new N,n=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new N){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Mr(t,i.x,r.x,o.x),Mr(t,i.y,r.y,o.y),Mr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Yu extends Yn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(Bh(a,c.x,l.x,h.x,f.x),Bh(a,c.y,l.y,h.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new pt().fromArray(i))}return this}}var Nc=Object.freeze({__proto__:null,ArcCurve:Wg,CatmullRomCurve3:qg,CubicBezierCurve:Wu,CubicBezierCurve3:t1,EllipseCurve:ol,LineCurve:qu,LineCurve3:e1,QuadraticBezierCurve:Xu,QuadraticBezierCurve3:n1,SplineCurve:Yu});class i1 extends Yn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Nc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new Nc[i.type]().fromJSON(i))}return this}}class Qc extends i1{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new qu(this.currentPoint.clone(),new pt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Xu(this.currentPoint.clone(),new pt(t,e),new pt(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Wu(this.currentPoint.clone(),new pt(t,e),new pt(n,i),new pt(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new Yu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new ol(t,e,n,i,r,o,a,c);if(this.curves.length>0){const f=l.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Dr extends re{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ge(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,f=new N,d=new pt,u=new N,A=new N,g=new N;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-p,u.z=m*0,A.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(A)}for(let x=0;x<=e;x++){const M=n+x*h*i,v=Math.sin(M),w=Math.cos(M);for(let E=0;E<=t.length-1;E++){f.x=t[E].x*v,f.y=t[E].y,f.z=t[E].x*w,o.push(f.x,f.y,f.z),d.x=x/e,d.y=E/(t.length-1),a.push(d.x,d.y);const C=c[3*E+0]*v,S=c[3*E+1],_=c[3*E+0]*w;l.push(C,S,_)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const v=M+x*t.length,w=v,E=v+t.length,C=v+t.length+1,S=v+1;r.push(w,E,S),r.push(C,S,E)}this.setIndex(r),this.setAttribute("position",new Wt(o,3)),this.setAttribute("uv",new Wt(a,2)),this.setAttribute("normal",new Wt(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dr(t.points,t.segments,t.phiStart,t.phiLength)}}class cl extends Dr{constructor(t=1,e=1,n=4,i=8){const r=new Qc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new cl(t.radius,t.length,t.capSegments,t.radialSegments)}}class Gt extends re{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],f=[],d=[],u=[];let A=0;const g=[],p=n/2;let m=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Wt(f,3)),this.setAttribute("normal",new Wt(d,3)),this.setAttribute("uv",new Wt(u,2));function x(){const v=new N,w=new N;let E=0;const C=(e-t)/n;for(let S=0;S<=r;S++){const _=[],y=S/r,B=y*(e-t)+t;for(let I=0;I<=i;I++){const R=I/i,k=R*c+a,Q=Math.sin(k),P=Math.cos(k);w.x=B*Q,w.y=-y*n+p,w.z=B*P,f.push(w.x,w.y,w.z),v.set(Q,C,P).normalize(),d.push(v.x,v.y,v.z),u.push(R,1-y),_.push(A++)}g.push(_)}for(let S=0;S<i;S++)for(let _=0;_<r;_++){const y=g[_][S],B=g[_+1][S],I=g[_+1][S+1],R=g[_][S+1];(t>0||_!==0)&&(h.push(y,B,R),E+=3),(e>0||_!==r-1)&&(h.push(B,I,R),E+=3)}l.addGroup(m,E,0),m+=E}function M(v){const w=A,E=new pt,C=new N;let S=0;const _=v===!0?t:e,y=v===!0?1:-1;for(let I=1;I<=i;I++)f.push(0,p*y,0),d.push(0,y,0),u.push(.5,.5),A++;const B=A;for(let I=0;I<=i;I++){const k=I/i*c+a,Q=Math.cos(k),P=Math.sin(k);C.x=_*P,C.y=p*y,C.z=_*Q,f.push(C.x,C.y,C.z),d.push(0,y,0),E.x=Q*.5+.5,E.y=P*.5*y+.5,u.push(E.x,E.y),A++}for(let I=0;I<i;I++){const R=w+I,k=B+I;v===!0?h.push(k,k+1,R):h.push(k+1,k,R),S+=3}l.addGroup(m,S,v===!0?1:2),m+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Gt(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ki extends Gt{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Ki(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ll extends re{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Wt(r,3)),this.setAttribute("normal",new Wt(r.slice(),3)),this.setAttribute("uv",new Wt(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const M=new N,v=new N,w=new N;for(let E=0;E<e.length;E+=3)u(e[E+0],M),u(e[E+1],v),u(e[E+2],w),c(M,v,w,x)}function c(x,M,v,w){const E=w+1,C=[];for(let S=0;S<=E;S++){C[S]=[];const _=x.clone().lerp(v,S/E),y=M.clone().lerp(v,S/E),B=E-S;for(let I=0;I<=B;I++)I===0&&S===E?C[S][I]=_:C[S][I]=_.clone().lerp(y,I/B)}for(let S=0;S<E;S++)for(let _=0;_<2*(E-S)-1;_++){const y=Math.floor(_/2);_%2===0?(d(C[S][y+1]),d(C[S+1][y]),d(C[S][y])):(d(C[S][y+1]),d(C[S+1][y+1]),d(C[S+1][y]))}}function l(x){const M=new N;for(let v=0;v<r.length;v+=3)M.x=r[v+0],M.y=r[v+1],M.z=r[v+2],M.normalize().multiplyScalar(x),r[v+0]=M.x,r[v+1]=M.y,r[v+2]=M.z}function h(){const x=new N;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];const v=p(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;o.push(v,1-w)}A(),f()}function f(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],w=o[x+4],E=Math.max(M,v,w),C=Math.min(M,v,w);E>.9&&C<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function A(){const x=new N,M=new N,v=new N,w=new N,E=new pt,C=new pt,S=new pt;for(let _=0,y=0;_<r.length;_+=9,y+=6){x.set(r[_+0],r[_+1],r[_+2]),M.set(r[_+3],r[_+4],r[_+5]),v.set(r[_+6],r[_+7],r[_+8]),E.set(o[y+0],o[y+1]),C.set(o[y+2],o[y+3]),S.set(o[y+4],o[y+5]),w.copy(x).add(M).add(v).divideScalar(3);const B=p(w);g(E,y+0,x,B),g(C,y+2,M,B),g(S,y+4,v,B)}}function g(x,M,v,w){w<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ll(t.vertices,t.indices,t.radius,t.details)}}class rs extends Qc{constructor(t){super(t),this.uuid=ns(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Qc().fromJSON(i))}return this}}const s1={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Ju(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,f,d,u;if(n&&(r=l1(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let A=e;A<i;A+=e)f=s[A],d=s[A+1],f<a&&(a=f),d<c&&(c=d),f>l&&(l=f),d>h&&(h=d);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return Ir(r,o,e,a,c,u,0),o}};function Ju(s,t,e,n,i){let r,o;if(i===v1(s,t,e,n)>0)for(r=t;r<e;r+=n)o=Th(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=Th(r,s[r],s[r+1],o);return o&&jo(o,o.next)&&(br(o),o=o.next),o}function ji(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(jo(e,e.next)||Be(e.prev,e,e.next)===0)){if(br(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ir(s,t,e,n,i,r,o){if(!s)return;!o&&r&&d1(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?o1(s,n,i,r):r1(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),br(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=a1(ji(s),t,e),Ir(s,t,e,n,i,r,2)):o===2&&c1(s,t,e,n,i,r):Ir(ji(s),t,e,n,i,r,1);break}}}function r1(s){const t=s.prev,e=s,n=s.next;if(Be(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,f=a<c?a<l?a:l:c<l?c:l,d=i>r?i>o?i:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l;let A=n.next;for(;A!==t;){if(A.x>=h&&A.x<=d&&A.y>=f&&A.y<=u&&Rs(i,a,r,c,o,l,A.x,A.y)&&Be(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function o1(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Be(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,f=r.y,d=o.y,u=a<c?a<l?a:l:c<l?c:l,A=h<f?h<d?h:d:f<d?f:d,g=a>c?a>l?a:l:c>l?c:l,p=h>f?h>d?h:d:f>d?f:d,m=kc(u,A,t,e,n),x=kc(g,p,t,e,n);let M=s.prevZ,v=s.nextZ;for(;M&&M.z>=m&&v&&v.z<=x;){if(M.x>=u&&M.x<=g&&M.y>=A&&M.y<=p&&M!==i&&M!==o&&Rs(a,h,c,f,l,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=g&&v.y>=A&&v.y<=p&&v!==i&&v!==o&&Rs(a,h,c,f,l,d,v.x,v.y)&&Be(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=u&&M.x<=g&&M.y>=A&&M.y<=p&&M!==i&&M!==o&&Rs(a,h,c,f,l,d,M.x,M.y)&&Be(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=x;){if(v.x>=u&&v.x<=g&&v.y>=A&&v.y<=p&&v!==i&&v!==o&&Rs(a,h,c,f,l,d,v.x,v.y)&&Be(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function a1(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!jo(i,r)&&Ku(i,n,n.next,r)&&Sr(i,r)&&Sr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),br(n),br(n.next),n=s=r),n=n.next}while(n!==s);return ji(n)}function c1(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&g1(o,a)){let c=ju(o,a);o=ji(o,o.next),c=ji(c,c.next),Ir(o,t,e,n,i,r,0),Ir(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function l1(s,t,e,n){const i=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=Ju(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(m1(l));for(i.sort(h1),r=0;r<i.length;r++)e=u1(i[r],e);return e}function h1(s,t){return s.x-t.x}function u1(s,t){const e=f1(s,t);if(!e)return t;const n=ju(e,s);return ji(n,n.next),ji(e,e.next)}function f1(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,f;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Rs(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Sr(e,s)&&(f<h||f===h&&(e.x>i.x||e.x===i.x&&A1(i,e)))&&(i=e,h=f)),e=e.next;while(e!==a);return i}function A1(s,t){return Be(s.prev,s,t.prev)<0&&Be(t.next,s,s.next)<0}function d1(s,t,e,n){let i=s;do i.z===0&&(i.z=kc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,p1(i)}function p1(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function kc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function m1(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Rs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function g1(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!x1(s,t)&&(Sr(s,t)&&Sr(t,s)&&M1(s,t)&&(Be(s.prev,s,t.prev)||Be(s,t.prev,t))||jo(s,t)&&Be(s.prev,s,s.next)>0&&Be(t.prev,t,t.next)>0)}function Be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function jo(s,t){return s.x===t.x&&s.y===t.y}function Ku(s,t,e,n){const i=ho(Be(s,t,e)),r=ho(Be(s,t,n)),o=ho(Be(e,n,s)),a=ho(Be(e,n,t));return!!(i!==r&&o!==a||i===0&&lo(s,e,t)||r===0&&lo(s,n,t)||o===0&&lo(e,s,n)||a===0&&lo(e,t,n))}function lo(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function ho(s){return s>0?1:s<0?-1:0}function x1(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Ku(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Sr(s,t){return Be(s.prev,s,s.next)<0?Be(s,t,s.next)>=0&&Be(s,s.prev,t)>=0:Be(s,t,s.prev)<0||Be(s,s.next,t)<0}function M1(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function ju(s,t){const e=new zc(s.i,s.x,s.y),n=new zc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Th(s,t,e,n){const i=new zc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function br(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function zc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function v1(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Si{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Si.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Rh(t),Dh(n,t);let o=t.length;e.forEach(Rh);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,Dh(n,e[c]);const a=s1.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Rh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Dh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class js extends re{constructor(t=new rs([new pt(.5,.5),new pt(-.5,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Wt(i,3)),this.setAttribute("uv",new Wt(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:E1;let M,v=!1,w,E,C,S;m&&(M=m.getSpacedPoints(h),v=!0,d=!1,w=m.computeFrenetFrames(h,!1),E=new N,C=new N,S=new N),d||(p=0,u=0,A=0,g=0);const _=a.extractPoints(l);let y=_.shape;const B=_.holes;if(!Si.isClockWise(y)){y=y.reverse();for(let $=0,lt=B.length;$<lt;$++){const F=B[$];Si.isClockWise(F)&&(B[$]=F.reverse())}}const R=Si.triangulateShape(y,B),k=y;for(let $=0,lt=B.length;$<lt;$++){const F=B[$];y=y.concat(F)}function Q($,lt,F){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(lt,F)}const P=y.length,z=R.length;function T($,lt,F){let _t,ut,bt;const xt=$.x-lt.x,zt=$.y-lt.y,Dt=F.x-$.x,U=F.y-$.y,b=xt*xt+zt*zt,X=xt*U-zt*Dt;if(Math.abs(X)>Number.EPSILON){const st=Math.sqrt(b),ft=Math.sqrt(Dt*Dt+U*U),ot=lt.x-zt/st,Qt=lt.y+xt/st,wt=F.x-U/ft,Tt=F.y+Dt/ft,Zt=((wt-ot)*U-(Tt-Qt)*Dt)/(xt*U-zt*Dt);_t=ot+xt*Zt-$.x,ut=Qt+zt*Zt-$.y;const mt=_t*_t+ut*ut;if(mt<=2)return new pt(_t,ut);bt=Math.sqrt(mt/2)}else{let st=!1;xt>Number.EPSILON?Dt>Number.EPSILON&&(st=!0):xt<-Number.EPSILON?Dt<-Number.EPSILON&&(st=!0):Math.sign(zt)===Math.sign(U)&&(st=!0),st?(_t=-zt,ut=xt,bt=Math.sqrt(b)):(_t=xt,ut=zt,bt=Math.sqrt(b/2))}return new pt(_t/bt,ut/bt)}const q=[];for(let $=0,lt=k.length,F=lt-1,_t=$+1;$<lt;$++,F++,_t++)F===lt&&(F=0),_t===lt&&(_t=0),q[$]=T(k[$],k[F],k[_t]);const j=[];let nt,K=q.concat();for(let $=0,lt=B.length;$<lt;$++){const F=B[$];nt=[];for(let _t=0,ut=F.length,bt=ut-1,xt=_t+1;_t<ut;_t++,bt++,xt++)bt===ut&&(bt=0),xt===ut&&(xt=0),nt[_t]=T(F[_t],F[bt],F[xt]);j.push(nt),K=K.concat(nt)}for(let $=0;$<p;$++){const lt=$/p,F=u*Math.cos(lt*Math.PI/2),_t=A*Math.sin(lt*Math.PI/2)+g;for(let ut=0,bt=k.length;ut<bt;ut++){const xt=Q(k[ut],q[ut],_t);ht(xt.x,xt.y,-F)}for(let ut=0,bt=B.length;ut<bt;ut++){const xt=B[ut];nt=j[ut];for(let zt=0,Dt=xt.length;zt<Dt;zt++){const U=Q(xt[zt],nt[zt],_t);ht(U.x,U.y,-F)}}}const et=A+g;for(let $=0;$<P;$++){const lt=d?Q(y[$],K[$],et):y[$];v?(C.copy(w.normals[0]).multiplyScalar(lt.x),E.copy(w.binormals[0]).multiplyScalar(lt.y),S.copy(M[0]).add(C).add(E),ht(S.x,S.y,S.z)):ht(lt.x,lt.y,0)}for(let $=1;$<=h;$++)for(let lt=0;lt<P;lt++){const F=d?Q(y[lt],K[lt],et):y[lt];v?(C.copy(w.normals[$]).multiplyScalar(F.x),E.copy(w.binormals[$]).multiplyScalar(F.y),S.copy(M[$]).add(C).add(E),ht(S.x,S.y,S.z)):ht(F.x,F.y,f/h*$)}for(let $=p-1;$>=0;$--){const lt=$/p,F=u*Math.cos(lt*Math.PI/2),_t=A*Math.sin(lt*Math.PI/2)+g;for(let ut=0,bt=k.length;ut<bt;ut++){const xt=Q(k[ut],q[ut],_t);ht(xt.x,xt.y,f+F)}for(let ut=0,bt=B.length;ut<bt;ut++){const xt=B[ut];nt=j[ut];for(let zt=0,Dt=xt.length;zt<Dt;zt++){const U=Q(xt[zt],nt[zt],_t);v?ht(U.x,U.y+M[h-1].y,M[h-1].x+F):ht(U.x,U.y,f+F)}}}W(),it();function W(){const $=i.length/3;if(d){let lt=0,F=P*lt;for(let _t=0;_t<z;_t++){const ut=R[_t];rt(ut[2]+F,ut[1]+F,ut[0]+F)}lt=h+p*2,F=P*lt;for(let _t=0;_t<z;_t++){const ut=R[_t];rt(ut[0]+F,ut[1]+F,ut[2]+F)}}else{for(let lt=0;lt<z;lt++){const F=R[lt];rt(F[2],F[1],F[0])}for(let lt=0;lt<z;lt++){const F=R[lt];rt(F[0]+P*h,F[1]+P*h,F[2]+P*h)}}n.addGroup($,i.length/3-$,0)}function it(){const $=i.length/3;let lt=0;at(k,lt),lt+=k.length;for(let F=0,_t=B.length;F<_t;F++){const ut=B[F];at(ut,lt),lt+=ut.length}n.addGroup($,i.length/3-$,1)}function at($,lt){let F=$.length;for(;--F>=0;){const _t=F;let ut=F-1;ut<0&&(ut=$.length-1);for(let bt=0,xt=h+p*2;bt<xt;bt++){const zt=P*bt,Dt=P*(bt+1),U=lt+_t+zt,b=lt+ut+zt,X=lt+ut+Dt,st=lt+_t+Dt;vt(U,b,X,st)}}}function ht($,lt,F){c.push($),c.push(lt),c.push(F)}function rt($,lt,F){Et($),Et(lt),Et(F);const _t=i.length/3,ut=x.generateTopUV(n,i,_t-3,_t-2,_t-1);Mt(ut[0]),Mt(ut[1]),Mt(ut[2])}function vt($,lt,F,_t){Et($),Et(lt),Et(_t),Et(lt),Et(F),Et(_t);const ut=i.length/3,bt=x.generateSideWallUV(n,i,ut-6,ut-3,ut-2,ut-1);Mt(bt[0]),Mt(bt[1]),Mt(bt[3]),Mt(bt[1]),Mt(bt[2]),Mt(bt[3])}function Et($){i.push(c[$*3+0]),i.push(c[$*3+1]),i.push(c[$*3+2])}function Mt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return y1(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Nc[i.type]().fromJSON(i)),new js(n,t.options)}}const E1={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new pt(r,o),new pt(a,c),new pt(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],f=t[n*3+2],d=t[i*3],u=t[i*3+1],A=t[i*3+2],g=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new pt(o,1-c),new pt(l,1-f),new pt(d,1-A),new pt(g,1-m)]:[new pt(a,1-c),new pt(h,1-f),new pt(u,1-A),new pt(p,1-m)]}};function y1(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class qi extends ll{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new qi(t.radius,t.detail)}}class hl extends re{constructor(t=new rs([new pt(0,.5),new pt(-.5,-.5),new pt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Wt(i,3)),this.setAttribute("normal",new Wt(r,3)),this.setAttribute("uv",new Wt(o,2));function l(h){const f=i.length/3,d=h.extractPoints(e);let u=d.shape;const A=d.holes;Si.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=A.length;p<m;p++){const x=A[p];Si.isClockWise(x)===!0&&(A[p]=x.reverse())}const g=Si.triangulateShape(u,A);for(let p=0,m=A.length;p<m;p++){const x=A[p];u=u.concat(x)}for(let p=0,m=u.length;p<m;p++){const x=u[p];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=g.length;p<m;p++){const x=g[p],M=x[0]+f,v=x[1]+f,w=x[2]+f;n.push(M,v,w),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return _1(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new hl(n,t.curveSegments)}}function _1(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class ye extends re{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],f=new N,d=new N,u=[],A=[],g=[],p=[];for(let m=0;m<=n;m++){const x=[],M=m/n;let v=0;m===0&&o===0?v=.5/e:m===n&&c===Math.PI&&(v=-.5/e);for(let w=0;w<=e;w++){const E=w/e;f.x=-t*Math.cos(i+E*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(i+E*r)*Math.sin(o+M*a),A.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),p.push(E+v,1-M),x.push(l++)}h.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const M=h[m][x+1],v=h[m][x],w=h[m+1][x],E=h[m+1][x+1];(m!==0||o>0)&&u.push(M,v,E),(m!==n-1||c<Math.PI)&&u.push(v,w,E)}this.setIndex(u),this.setAttribute("position",new Wt(A,3)),this.setAttribute("normal",new Wt(g,3)),this.setAttribute("uv",new Wt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ye(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Ws extends re{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new N,f=new N,d=new N;for(let u=0;u<=n;u++)for(let A=0;A<=i;A++){const g=A/i*r,p=u/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(g),f.y=(t+e*Math.cos(p))*Math.sin(g),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),h.x=t*Math.cos(g),h.y=t*Math.sin(g),d.subVectors(f,h).normalize(),c.push(d.x,d.y,d.z),l.push(A/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let A=1;A<=i;A++){const g=(i+1)*u+A-1,p=(i+1)*(u-1)+A-1,m=(i+1)*(u-1)+A,x=(i+1)*u+A;o.push(g,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new Wt(a,3)),this.setAttribute("normal",new Wt(c,3)),this.setAttribute("uv",new Wt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ws(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Br extends ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Z(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class w1 extends ci{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Z(16777215),this.specular=new Z(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ae extends ci{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Z(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=qo,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ye,this.combine=Vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const Lh={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class C1{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,f){return l.push(h,f),this},this.removeHandler=function(h){const f=l.indexOf(h);return f!==-1&&l.splice(f,2),this},this.getHandler=function(h){for(let f=0,d=l.length;f<d;f+=2){const u=l[f],A=l[f+1];if(u.global&&(u.lastIndex=0),u.test(h))return A}return null}}}const I1=new C1;class ul{constructor(t){this.manager=t!==void 0?t:I1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}ul.DEFAULT_MATERIAL_NAME="__DEFAULT";const ti={};class S1 extends Error{constructor(t,e){super(t),this.response=e}}class Fa extends ul{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=Lh.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(ti[t]!==void 0){ti[t].push({onLoad:e,onProgress:n,onError:i});return}ti[t]=[],ti[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=ti[t],f=l.body.getReader(),d=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=d?parseInt(d):0,A=u!==0;let g=0;const p=new ReadableStream({start(m){x();function x(){f.read().then(({done:M,value:v})=>{if(M)m.close();else{g+=v.byteLength;const w=new ProgressEvent("progress",{lengthComputable:A,loaded:g,total:u});for(let E=0,C=h.length;E<C;E++){const S=h[E];S.onProgress&&S.onProgress(w)}m.enqueue(v),x()}},M=>{m.error(M)})}}});return new Response(p)}else throw new S1(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return l.arrayBuffer().then(A=>u.decode(A))}}}).then(l=>{Lh.add(t,l);const h=ti[t];delete ti[t];for(let f=0,d=h.length;f<d;f++){const u=h[f];u.onLoad&&u.onLoad(l)}}).catch(l=>{const h=ti[t];if(h===void 0)throw this.manager.itemError(t),l;delete ti[t];for(let f=0,d=h.length;f<d;f++){const u=h[f];u.onError&&u.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Zo extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Z(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class b1 extends Zo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Z(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Na=new ee,Ph=new N,Uh=new N;class fl{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new nl,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new Ee(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Ph.setFromMatrixPosition(t.matrixWorld),e.position.copy(Ph),Uh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Uh),e.updateMatrixWorld(),Na.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Na),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Na)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class B1 extends fl{constructor(){super(new dn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Gs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class T1 extends Zo{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new B1}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Fh=new ee,or=new N,Qa=new N;class R1 extends fl{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new pt(4,2),this._viewportCount=6,this._viewports=[new Ee(2,1,1,1),new Ee(0,1,1,1),new Ee(3,1,1,1),new Ee(1,1,1,1),new Ee(3,0,1,1),new Ee(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),or.setFromMatrixPosition(t.matrixWorld),n.position.copy(or),Qa.copy(n.position),Qa.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Qa),n.updateMatrixWorld(),i.makeTranslation(-or.x,-or.y,-or.z),Fh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Fh)}}class D1 extends Zo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new R1}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class L1 extends fl{constructor(){super(new Nu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class P1 extends Zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new L1}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qc);class U1 extends Hu{constructor(){super();const t=new jt;t.deleteAttribute("uv");const e=new Br({side:$e}),n=new Br,i=new D1(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new kt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new kt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new kt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new kt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new kt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new kt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const f=new kt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const d=new kt(t,Cs(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const u=new kt(t,Cs(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const A=new kt(t,Cs(17));A.position.set(14.904,12.198,-1.832),A.scale.set(.15,4.265,6.331),this.add(A);const g=new kt(t,Cs(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const p=new kt(t,Cs(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new kt(t,Cs(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Cs(s){const t=new Ue;return t.color.setScalar(s),t}const F1=0,Zi=1,Zu=2,$u=3,zn=320;class N1{constructor(t,e){this.g=t;const n=t.nx*t.nz,i=new Int16Array(e,0,n);this.h=new Float32Array(n);for(let r=0;r<n;r++)this.h[r]=i[r]/100;this.kind=new Uint8Array(e,n*2,n)}H(t,e){const n=this.g;let i=(t-n.x0)/n.step,r=(e-n.z0)/n.step;i=i<0?0:i>n.nx-1.001?n.nx-1.001:i,r=r<0?0:r>n.nz-1.001?n.nz-1.001:r;const o=i|0,a=r|0,c=i-o,l=r-a,h=n.nx,f=this.h,d=a*h+o;return c+l<=1?f[d]+(f[d+1]-f[d])*c+(f[d+h]-f[d])*l:f[d+h+1]+(f[d+h]-f[d+h+1])*(1-c)+(f[d+1]-f[d+h+1])*(1-l)}kindAt(t,e){const n=this.g,i=Math.round((t-n.x0)/n.step),r=Math.round((e-n.z0)/n.step);return i<0||r<0||i>=n.nx||r>=n.nz?Zi:this.kind[r*n.nx+i]}get bounds(){const t=this.g;return[t.x0,t.z0,t.x0+(t.nx-1)*t.step,t.z0+(t.nz-1)*t.step]}}const Nh={[F1]:new Z("#978b80"),[Zi]:new Z("#5e7476"),[Zu]:new Z("#86a63a"),[$u]:new Z("#a89c8c")},Qo={uWet:{value:0},uTime:{value:0}},tf=new rl(new Uint8Array([0,0,0,255]),1,1);tf.needsUpdate=!0;function Q1(s){s.uniforms.uWet=Qo.uWet,s.uniforms.uTime=Qo.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
  diffuseColor.rgb = gc;`)}function k1(s){const t=new ae({vertexColors:!0,map:s||tf});return t.onBeforeCompile=Q1,t.customProgramCacheKey=()=>"ground-v3",t}class z1{constructor(t){this.G=t,this.group=new me,this.tiles=new Map,this.painter=null,this.res=[1024,192],this.maskNear=230,this.group.name="ground"}build(t,e,n,i){const r=this.G,o=r.g,a=n===0?o.step:o.step*4,c=Math.round(zn/a)+1,l=o.x0+t*zn,h=o.z0+e*zn,f=[],d=[],u=[],A=[],g=[],p=new Z;for(let E=0;E<c;E++)for(let C=0;C<c;C++){const S=l+C*a,_=h+E*a,y=r.H(S,_);f.push(S,y,_),u.push(C/(c-1),E/(c-1));const B=r.kindAt(S,_);p.copy(Nh[B]??Nh[0]),B===Zi&&p.multiplyScalar(.8),d.push(p.r,p.g,p.b),A.push(B===Zu?1:0,B===$u?1:0,B===Zi?1:0)}for(let E=0;E<c-1;E++)for(let C=0;C<c-1;C++){const S=E*c+C;g.push(S,S+c,S+1,S+1,S+c,S+c+1)}const m=[];for(let E=0;E<c;E++)m.push(E);for(let E=1;E<c;E++)m.push(E*c+c-1);for(let E=c-2;E>=0;E--)m.push((c-1)*c+E);for(let E=c-2;E>=0;E--)m.push(E*c);const x=f.length/3;for(const E of m)f.push(f[E*3],f[E*3+1]-8,f[E*3+2]),d.push(d[E*3],d[E*3+1],d[E*3+2]),u.push(u[E*2],u[E*2+1]),A.push(A[E*3],A[E*3+1],A[E*3+2]);for(let E=0;E<m.length-1;E++){const C=m[E],S=m[E+1],_=x+E,y=x+E+1;g.push(C,S,_,S,y,_,C,_,S,S,_,y)}const M=new re;M.setAttribute("position",new Wt(f,3)),M.setAttribute("color",new Wt(d,3)),M.setAttribute("uv",new Wt(u,2)),M.setAttribute("kw",new Wt(A,3)),M.setIndex(g),M.computeVertexNormals(),M.computeBoundingSphere();const v=this.painter?this.painter(l,h,zn,i):null,w=new kt(M,k1(v));return w.receiveShadow=!0,w.matrixAutoUpdate=!1,w.name=`ground_${t}_${e}_${n}`,{mesh:w,lod:n,mask:v,res:i,x0:l,z0:h}}freeMask(t){if(t.mask){const e=t.mask.image;t.mask.dispose(),e&&"width"in e&&(e.width=e.height=0),t.mask=null}}drop(t){this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),this.freeMask(t)}update(t,e,n,i,r=4){const o=this.G.g,a=Math.ceil((o.nx-1)*o.step/zn),c=Math.ceil((o.nz-1)*o.step/zn),l=new Map;for(let d=0;d<c;d++)for(let u=0;u<a;u++){const A=o.x0+(u+.5)*zn,g=o.z0+(d+.5)*zn,p=Math.max(0,Math.hypot(A-t,g-e)-zn*.71);p<i&&l.set(`${u},${d}`,[p<n?0:1,p])}for(const[d,u]of this.tiles)l.has(d)||(this.drop(u),this.tiles.delete(d));const h=[...l].filter(([d,u])=>this.tiles.get(d)?.lod!==u[0]).sort((d,u)=>d[1][1]-u[1][1]);for(const[d,[u,A]]of h.slice(0,r)){const[g,p]=d.split(",").map(Number),m=this.tiles.get(d);m&&this.drop(m);const x=this.build(g,p,u,A<this.maskNear?this.res[0]:this.res[1]);this.group.add(x.mesh),this.tiles.set(d,x)}let f=0;if(this.painter)for(const[d,[,u]]of[...l].sort((A,g)=>A[1][1]-g[1][1])){const A=this.tiles.get(d);if(!A)continue;const g=u<this.maskNear?this.res[0]:u>this.maskNear+120?this.res[1]:A.res;if(g===A.res)continue;this.freeMask(A),A.mask=this.painter(A.x0,A.z0,zn,g),A.res=g;const p=A.mesh.material;if(p.map=A.mask,p.needsUpdate=!1,++f>=Math.max(1,r>>1))break}return h.length+f}}const Qh=2.3;function O1(s,t){const n=new Map,i=(o,a)=>o*100003+a;for(const o of s.ways){if(o.bridge)continue;let a=1e9,c=-1e9,l=1e9,h=-1e9;const f=o.pts;for(let u=0;u<f.length;u+=2)a=Math.min(a,f[u]),c=Math.max(c,f[u]),l=Math.min(l,f[u+1]),h=Math.max(h,f[u+1]);const d=o.width/2+Qh+2;for(let u=Math.floor((a-d)/160);u<=Math.floor((c+d)/160);u++)for(let A=Math.floor((l-d)/160);A<=Math.floor((h+d)/160);A++){const g=i(u,A);let p=n.get(g);p||n.set(g,p=[]),p.push(o.i)}}const r=(o,a,c,l,h,f,d)=>{const u=a.pts,A=u.length/2;if(!a.hw){o.lineWidth=(a.width+2*c)*l,o.beginPath();for(let M=0;M<A;M++){const v=(u[2*M]-h)*l,w=(u[2*M+1]-f)*l;M?o.lineTo(v,w):o.moveTo(v,w)}o.stroke();return}const g=a.width/2,p=[],m=[],x=()=>{if(p.length>=4){o.beginPath(),o.moveTo(p[0],p[1]);for(let M=2;M<p.length;M+=2)o.lineTo(p[M],p[M+1]);for(let M=m.length-2;M>=0;M-=2)o.lineTo(m[M],m[M+1]);o.closePath(),o.fill()}p.length=0,m.length=0};for(let M=0;M<A;M++){const v=Math.max(0,M-1),w=Math.min(A-1,M+1);let E=u[2*w]-u[2*v],C=u[2*w+1]-u[2*v+1];const S=Math.hypot(E,C)||1;E/=S,C/=S;const _=a.hw[M]<g-.3;if(d&&_){x();continue}const y=(a.hw[M]+c)*l,B=(u[2*M]-h)*l,I=(u[2*M+1]-f)*l;p.push(B-C*y,I+E*y),m.push(B+C*y,I-E*y),(M===0||M===A-1)&&(o.beginPath(),o.arc(B,I,y,0,Math.PI*2),o.fill())}x()};return(o,a,c,l)=>{const h=document.createElement("canvas");h.width=h.height=l;const f=h.getContext("2d"),d=l/c;f.fillStyle="#000",f.fillRect(0,0,l,l),f.lineCap=f.lineJoin="round",f.globalCompositeOperation="lighter";const u=new Set,A=[];for(let p=Math.floor(o/160);p<=Math.floor((o+c)/160);p++)for(let m=Math.floor(a/160);m<=Math.floor((a+c)/160);m++)for(const x of n.get(i(p,m))||[])u.has(x)||(u.add(x),A.push(s.ways[x]));f.strokeStyle=f.fillStyle="#00ff00";for(const p of A)p.code>=2&&p.code<=6&&r(f,p,Qh,d,o,a,!0);f.strokeStyle=f.fillStyle="#0000ff";for(const p of A)p.code===7&&r(f,p,0,d,o,a,!1);f.strokeStyle=f.fillStyle="#ff0000";for(const p of A)p.code!==7&&r(f,p,0,d,o,a,!1);const g=new pn(h);return g.flipY=!1,g.colorSpace=Pn,g.wrapS=g.wrapT=Vn,g.generateMipmaps=!0,g.minFilter=Wn,g.magFilter=yn,g.anisotropy=l>=512?t:2,g}}const ef=new Set([1,2,3,4,5,6,7,9]);class G1{constructor(t,e){this.G=e,this.ways=[],this.nodes=[],this.grid=new Map,this.CELL=40,this.group=new me,this.chunks=[],this.names=t.names,this.lamps=t.lamps,this.parts=t.parts??null;const n=new Map,i=(r,o)=>{const a=`${Math.round(r*2)},${Math.round(o*2)}`;let c=n.get(a);return c===void 0&&(c=this.nodes.length,n.set(a,c),this.nodes.push({id:c,x:r,z:o,ways:[]})),c};t.ways.forEach((r,o)=>{const a=r[5];let c=a;if(r[4]!==1&&!r[7]){c=[];for(let u=0;u+2<a.length;u+=2){const A=Math.hypot(a[u+2]-a[u],a[u+3]-a[u+1]),g=Math.max(1,Math.ceil(A/5));for(let p=0;p<g;p++)c.push(a[u]+(a[u+2]-a[u])*p/g,a[u+1]+(a[u+3]-a[u+1])*p/g)}c.push(a[a.length-2],a[a.length-1])}const l=new Float32Array(c),h=l.length/2,f=new Float32Array(h);for(let u=1;u<h;u++)f[u]=f[u-1]+Math.hypot(l[2*u]-l[2*u-2],l[2*u+1]-l[2*u-1]);const d={i:o,code:r[0],width:r[1],lanes:r[2],oneway:r[3]===1,bridge:r[4]===1,pts:l,ys:r[6]?new Float32Array(r[6]):null,hw:r[7]?new Float32Array(r[7]):null,len:f[h-1],cum:f,name:t.names[o],a:0,b:0};d.a=i(l[0],l[1]),d.b=i(l[2*h-2],l[2*h-1]),this.nodes[d.a].ways.push({w:o,end:0}),this.nodes[d.b].ways.push({w:o,end:1}),this.ways.push(d);for(let u=0;u<h-1;u++){const A=(l[2*u]+l[2*u+2])/2,g=(l[2*u+1]+l[2*u+3])/2,p=this.cellKey(A,g);let m=this.grid.get(p);m||this.grid.set(p,m=[]),m.push(o,u)}}),this.asphalt=new ae({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),this.buildMeshes()}cellKey(t,e){return Math.floor(t/this.CELL)*100003+Math.floor(e/this.CELL)}halfAt(t,e,n=0){return t.hw?t.hw[e]+(t.hw[Math.min(e+1,t.hw.length-1)]-t.hw[e])*n:t.width/2}dirAt(t,e){const n=t.pts.length/2,i=e===0?1:-1;let r=e===0?0:n-1;const o=t.pts[2*r],a=t.pts[2*r+1];let c=0,l=0;for(;r+i>=0&&r+i<n&&Math.hypot(c,l)<8;)r+=i,c=t.pts[2*r]-o,l=t.pts[2*r+1]-a;const h=Math.hypot(c,l)||1;return[c/h,l/h]}yAt(t,e){return t.ys?t.ys[e]:this.G.H(t.pts[2*e],t.pts[2*e+1])}nearest(t,e,n=20,i,r){let o=null;const a=Math.ceil(n/this.CELL),c=Math.floor(t/this.CELL),l=Math.floor(e/this.CELL);for(let h=-a;h<=a;h++)for(let f=-a;f<=a;f++){const d=this.grid.get((c+h)*100003+(l+f));if(d)for(let u=0;u<d.length;u+=2){const A=this.ways[d[u]],g=d[u+1];if(i&&!i(A))continue;const p=A.pts[2*g],m=A.pts[2*g+1],x=A.pts[2*g+2]-p,M=A.pts[2*g+3]-m,v=x*x+M*M||1e-6,w=Math.max(0,Math.min(1,((t-p)*x+(e-m)*M)/v)),E=p+x*w,C=m+M*w;let S=Math.hypot(t-E,e-C);const _=this.yAt(A,g)*(1-w)+this.yAt(A,g+1)*w;if(!(r!==void 0&&Math.abs(_-r)>4)&&(r!==void 0&&(S+=Math.abs(_-r)*.5),S<n&&(!o||S<o.d))){const y=Math.sqrt(v);o={w:A,k:g,t:w,d:S,px:E,pz:C,y:_,dx:x/y,dz:M/y}}}}return o}deckAt(t,e,n){const i=this.nearest(t,e,14,r=>r.bridge,n);return!i||i.d>i.w.width/2+1.2?null:i.y}buildMeshes(){const e=new Map,n=(g,p)=>{const m=`${Math.floor(g/500)},${Math.floor(p/500)}`;let x=e.get(m);return x||e.set(m,x={road:[[],[]],walk:[[],[]],mark:[[],[]],deck:[[],[]]}),x};new Z,new Z("#b7aa9c");const i=new Z("#f2ead8");new Z("#f2ead8");const r=new Z("#8f877b"),o=new Z("#6f6a64"),a=(g,p,m,x,M,v)=>{g[0].push(...p,...m,...x,...m,...M,...x);for(let w=0;w<6;w++)g[1].push(v.r,v.g,v.b)},c=(g,p,m,x,M,v,w=0,E=1/0,C=0,S=0)=>{const _=g.width/2,y=g.pts.length/2,B=g.pts,I=R=>{const k=Math.max(0,R-1),Q=Math.min(y-1,R+1),P=B[2*Q]-B[2*k],z=B[2*Q+1]-B[2*k+1],T=Math.hypot(P,z)||1;return[-z/T,P/T]};for(let R=0;R<y-1;R++){const k=g.cum[R],Q=g.cum[R+1];if(Q<w||k>E||C>0&&Math.floor((k+Q)/2/C)%2===1)continue;const P=Math.max(0,(w-k)/(Q-k||1)),z=Math.min(1,(E-k)/(Q-k||1)),T=[B[2*R]+(B[2*R+2]-B[2*R])*P,B[2*R+1]+(B[2*R+3]-B[2*R+1])*P],q=[B[2*R]+(B[2*R+2]-B[2*R])*z,B[2*R+1]+(B[2*R+3]-B[2*R+1])*z],j=I(R),nt=I(R+1),K=g.ys?this.yAt(g,R)*(1-P)+this.yAt(g,R+1)*P:null,et=g.ys?this.yAt(g,R)*(1-z)+this.yAt(g,R+1)*z:null,W=(Et,Mt,$,lt)=>{const F=Et[0]+Mt[0]*$,_t=Et[1]+Mt[1]*$;return[F,(lt??this.G.H(F,_t))+x,_t]},it=n(T[0],T[1]);let at=p,ht=p,rt=m,vt=m;if(g.hw&&S){const Et=g.hw[R]+(g.hw[R+1]-g.hw[R])*P,Mt=g.hw[R]+(g.hw[R+1]-g.hw[R])*z;if(S===1)at*=Et/_,ht*=Mt/_,rt*=Et/_,vt*=Mt/_;else if(Math.min(Et,Mt)<_-.3)continue}a(it[v],W(T,j,at-rt/2,K),W(T,j,at+rt/2,K),W(q,nt,ht-vt/2,et),W(q,nt,ht+vt/2,et),M)}},l=(g,p)=>{const[m,x]=this.dirAt(g,p);let M=0;for(const v of this.nodes[p===0?g.a:g.b].ways){const w=this.ways[v.w];if(w===g||w.code===7||w.code===8)continue;const[E,C]=this.dirAt(w,v.end);m*E+x*C<-.9||(M=Math.max(M,w.width/2+(w.code<=4||w.code===9?3.5:1.8)))}return M},h=new Z("#56575c");for(const g of this.ways){const p=g.width/2;if(g.bridge&&(c(g,0,g.width+1.6,.02,r,"deck"),this.bridgeSides(g,n,o),c(g,0,g.width,.06,h,"road")),g.code>6&&g.code!==9)continue;const m=l(g,0),x=g.len-l(g,1);if(x-m<4)continue;const M=g.bridge?.09:.06;if(!g.oneway&&g.lanes>=2&&g.width>=5.5&&c(g,0,.16,M,i,"mark",m,x,g.code<=3?0:4,1),g.code<=3&&(c(g,-(p-.3),.14,M,i,"mark",m,x,0,2),c(g,p-.3,.14,M,i,"mark",m,x,0,2)),g.lanes>=3||g.oneway&&g.lanes>=2){const v=g.width/g.lanes;for(let w=1;w<g.lanes;w++){const E=-p+w*v;Math.abs(E)<.3&&!g.oneway||c(g,E,.13,M,i,"mark",m,x,4,1)}}}const f=(g,p,m,x=!1)=>{if(!g[0].length)return null;const M=new re;M.setAttribute("position",new Wt(g[0],3)),M.setAttribute("color",new Wt(g[1],3)),M.computeVertexNormals(),M.computeBoundingSphere();const v=new kt(M,p);return v.renderOrder=m,v.receiveShadow=!0,v.castShadow=x,v.matrixAutoUpdate=!1,v},d=new ae({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),u=new ae({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),A=new ae({vertexColors:!0,side:Ve});this.roadMat=this.asphalt,this.markMat=u,this.walkMat=d;for(const[g,p]of e){const[m,x]=g.split(",").map(Number),M=new me;M.name=`roads_${g}`;for(const v of[f(p.road,this.asphalt,2),f(p.mark,u,3),f(p.deck,A,0,!0)])v&&M.add(v);this.group.add(M),this.chunks.push({mesh:M,cx:(m+.5)*500,cz:(x+.5)*500})}}bridgeSides(t,e,n){const i=t.pts.length/2,r=t.pts,o=t.width/2+.8;for(let a=0;a<i-1;a++){const c=r[2*a+2]-r[2*a],l=r[2*a+3]-r[2*a+1],h=Math.hypot(c,l)||1,f=-l/h,d=c/h,u=this.yAt(t,a),A=this.yAt(t,a+1),g=e(r[2*a],r[2*a+1]).deck;for(const p of[-1,1]){const m=r[2*a]+f*o*p,x=r[2*a+1]+d*o*p,M=r[2*a+2]+f*o*p,v=r[2*a+3]+d*o*p,w=[[m,u-1,x],[M,A-1,v],[m,u+1,x],[M,A+1,v]];g[0].push(...w[0],...w[1],...w[2],...w[1],...w[3],...w[2]);for(let E=0;E<6;E++)g[1].push(n.r,n.g,n.b)}if(Math.floor(t.cum[a]/45)!==Math.floor(t.cum[a+1]/45)){const p=this.G.H(r[2*a],r[2*a+1]),m=u-1,x=Math.min(p,0)-3;if(m-x<2.5||m-Math.max(p,0)>22)continue;const M=1.4,v=r[2*a],w=r[2*a+1],E=this.nearest(v,w,14,S=>!S.bridge);if(E&&E.d<E.w.width/2+2.2)continue;const C=[[-M,-M],[M,-M],[M,M],[-M,M]].map(([S,_])=>[v+f*S*(t.width/4)+c/h*_,w+d*S*(t.width/4)+l/h*_]);for(let S=0;S<4;S++){const _=C[S],y=C[(S+1)%4];g[0].push(_[0],x,_[1],y[0],x,y[1],_[0],m,_[1],y[0],x,y[1],y[0],m,y[1],_[0],m,_[1]);for(let B=0;B<6;B++)g[1].push(n.r*.9,n.g*.9,n.b*.9)}}}}update(t,e,n){for(const i of this.chunks)i.mesh.visible=Math.hypot(i.cx-t,i.cz-e)<n+360}isJunction(t){return t.ways.filter(e=>ef.has(this.ways[e.w].code)).length>=3}}class H1{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(t){if(!this.workers[t]){const e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){const n=this.workersResolve[t];if(n&&n(e),this.queue.length){const{resolve:i,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=i,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{const i=this._getIdleWorker();i!==-1?(this._initWorker(i),this.workerStatus|=1<<i,this.workersResolve[i]=n,this.workers[i].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const V1=0,kh=2,W1=1,zh=2,q1=0,X1=1,Y1=10,J1=0,nf=9,sf=15,rf=16,of=22,af=37,cf=43,lf=76,hf=83,uf=97,ff=100,Af=103,df=109,pf=165,mf=166,Al=1000066e3;class K1{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}}class ar{constructor(t,e,n,i){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=i,this._offset=0}_nextUint8(){const t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){const t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){const t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){const t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){const t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){const e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e){e===void 0&&(e=0);const n=this._offset;let i=0;for(;this._dataView.getUint8(this._offset)!==e&&i<t;)i++,this._offset++;return i<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,i)}}const nn=[171,75,84,88,32,50,48,187,13,10,26,10];function Oh(s){return new TextDecoder().decode(s)}function j1(s){const t=new Uint8Array(s.buffer,s.byteOffset,nn.length);if(t[0]!==nn[0]||t[1]!==nn[1]||t[2]!==nn[2]||t[3]!==nn[3]||t[4]!==nn[4]||t[5]!==nn[5]||t[6]!==nn[6]||t[7]!==nn[7]||t[8]!==nn[8]||t[9]!==nn[9]||t[10]!==nn[10]||t[11]!==nn[11])throw new Error("Missing KTX 2.0 identifier.");const e=new K1,n=17*Uint32Array.BYTES_PER_ELEMENT,i=new ar(s,nn.length,n,!0);e.vkFormat=i._nextUint32(),e.typeSize=i._nextUint32(),e.pixelWidth=i._nextUint32(),e.pixelHeight=i._nextUint32(),e.pixelDepth=i._nextUint32(),e.layerCount=i._nextUint32(),e.faceCount=i._nextUint32();const r=i._nextUint32();e.supercompressionScheme=i._nextUint32();const o=i._nextUint32(),a=i._nextUint32(),c=i._nextUint32(),l=i._nextUint32(),h=i._nextUint64(),f=i._nextUint64(),d=new ar(s,nn.length+n,3*r*8,!0);for(let z=0;z<r;z++)e.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+d._nextUint64(),d._nextUint64()),uncompressedByteLength:d._nextUint64()});const u=new ar(s,o,a,!0),A={vendorId:u._skip(4)._nextUint16(),descriptorType:u._nextUint16(),versionNumber:u._nextUint16(),descriptorBlockSize:u._nextUint16(),colorModel:u._nextUint8(),colorPrimaries:u._nextUint8(),transferFunction:u._nextUint8(),flags:u._nextUint8(),texelBlockDimension:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],bytesPlane:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],samples:[]},g=(A.descriptorBlockSize/4-6)/4;for(let z=0;z<g;z++){const T={bitOffset:u._nextUint16(),bitLength:u._nextUint8(),channelType:u._nextUint8(),samplePosition:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&T.channelType?(T.sampleLower=u._nextInt32(),T.sampleUpper=u._nextInt32()):(T.sampleLower=u._nextUint32(),T.sampleUpper=u._nextUint32()),A.samples[z]=T}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(A);const p=new ar(s,c,l,!0);for(;p._offset<l;){const z=p._nextUint32(),T=p._scan(z),q=Oh(T);if(e.keyValue[q]=p._nextUint8Array(z-T.byteLength-1),q.match(/^ktx/i)){const j=Oh(e.keyValue[q]);e.keyValue[q]=j.substring(0,j.lastIndexOf("\0"))}p._skip(z%4?4-z%4:0)}if(f<=0)return e;const m=new ar(s,h,f,!0),x=m._nextUint16(),M=m._nextUint16(),v=m._nextUint32(),w=m._nextUint32(),E=m._nextUint32(),C=m._nextUint32(),S=[];for(let z=0;z<r;z++)S.push({imageFlags:m._nextUint32(),rgbSliceByteOffset:m._nextUint32(),rgbSliceByteLength:m._nextUint32(),alphaSliceByteOffset:m._nextUint32(),alphaSliceByteLength:m._nextUint32()});const _=h+m._offset,y=_+v,B=y+w,I=B+E,R=new Uint8Array(s.buffer,s.byteOffset+_,v),k=new Uint8Array(s.buffer,s.byteOffset+y,w),Q=new Uint8Array(s.buffer,s.byteOffset+B,E),P=new Uint8Array(s.buffer,s.byteOffset+I,C);return e.globalData={endpointCount:x,selectorCount:M,imageDescs:S,endpointsData:R,selectorsData:k,tablesData:Q,extendedData:P},e}let ka,ni,Oc;const za={env:{emscripten_notify_memory_growth:function(s){Oc=new Uint8Array(ni.exports.memory.buffer)}}};let Z1=class{init(){return ka||(ka=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Gh).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,za)).then(this._init):WebAssembly.instantiate(Buffer.from(Gh,"base64"),za).then(this._init),ka)}_init(t){ni=t.instance,za.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!ni)throw new Error("ZSTDDecoder: Await .init() before decoding.");const n=t.byteLength,i=ni.exports.malloc(n);Oc.set(t,i),e=e||Number(ni.exports.ZSTD_findDecompressedSize(i,n));const r=ni.exports.malloc(e),o=ni.exports.ZSTD_decompress(r,e,i,n),a=Oc.slice(r,r+o);return ni.exports.free(i),ni.exports.free(r),a}};const Gh="AGFzbQEAAAABpQEVYAF/AX9gAn9/AGADf39/AX9gBX9/f39/AX9gAX8AYAJ/fwF/YAR/f39/AX9gA39/fwBgBn9/f39/fwF/YAd/f39/f39/AX9gAn9/AX5gAn5+AX5gAABgBX9/f39/AGAGf39/f39/AGAIf39/f39/f38AYAl/f39/f39/f38AYAABf2AIf39/f39/f38Bf2ANf39/f39/f39/f39/fwF/YAF/AX4CJwEDZW52H2Vtc2NyaXB0ZW5fbm90aWZ5X21lbW9yeV9ncm93dGgABANpaAEFAAAFAgEFCwACAQABAgIFBQcAAwABDgsBAQcAEhMHAAUBDAQEAAANBwQCAgYCBAgDAwMDBgEACQkHBgICAAYGAgQUBwYGAwIGAAMCAQgBBwUGCgoEEQAEBAEIAwgDBQgDEA8IAAcABAUBcAECAgUEAQCAAgYJAX8BQaCgwAILB2AHBm1lbW9yeQIABm1hbGxvYwAoBGZyZWUAJgxaU1REX2lzRXJyb3IAaBlaU1REX2ZpbmREZWNvbXByZXNzZWRTaXplAFQPWlNURF9kZWNvbXByZXNzAEoGX3N0YXJ0ACQJBwEAQQELASQKussBaA8AIAAgACgCBCABajYCBAsZACAAKAIAIAAoAgRBH3F0QQAgAWtBH3F2CwgAIABBiH9LC34BBH9BAyEBIAAoAgQiA0EgTQRAIAAoAggiASAAKAIQTwRAIAAQDQ8LIAAoAgwiAiABRgRAQQFBAiADQSBJGw8LIAAgASABIAJrIANBA3YiBCABIARrIAJJIgEbIgJrIgQ2AgggACADIAJBA3RrNgIEIAAgBCgAADYCAAsgAQsUAQF/IAAgARACIQIgACABEAEgAgv3AQECfyACRQRAIABCADcCACAAQQA2AhAgAEIANwIIQbh/DwsgACABNgIMIAAgAUEEajYCECACQQRPBEAgACABIAJqIgFBfGoiAzYCCCAAIAMoAAA2AgAgAUF/ai0AACIBBEAgAEEIIAEQFGs2AgQgAg8LIABBADYCBEF/DwsgACABNgIIIAAgAS0AACIDNgIAIAJBfmoiBEEBTQRAIARBAWtFBEAgACABLQACQRB0IANyIgM2AgALIAAgAS0AAUEIdCADajYCAAsgASACakF/ai0AACIBRQRAIABBADYCBEFsDwsgAEEoIAEQFCACQQN0ams2AgQgAgsWACAAIAEpAAA3AAAgACABKQAINwAICy8BAX8gAUECdEGgHWooAgAgACgCAEEgIAEgACgCBGprQR9xdnEhAiAAIAEQASACCyEAIAFCz9bTvtLHq9lCfiAAfEIfiUKHla+vmLbem55/fgsdAQF/IAAoAgggACgCDEYEfyAAKAIEQSBGBUEACwuCBAEDfyACQYDAAE8EQCAAIAEgAhBnIAAPCyAAIAJqIQMCQCAAIAFzQQNxRQRAAkAgAkEBSARAIAAhAgwBCyAAQQNxRQRAIAAhAgwBCyAAIQIDQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADTw0BIAJBA3ENAAsLAkAgA0F8cSIEQcAASQ0AIAIgBEFAaiIFSw0AA0AgAiABKAIANgIAIAIgASgCBDYCBCACIAEoAgg2AgggAiABKAIMNgIMIAIgASgCEDYCECACIAEoAhQ2AhQgAiABKAIYNgIYIAIgASgCHDYCHCACIAEoAiA2AiAgAiABKAIkNgIkIAIgASgCKDYCKCACIAEoAiw2AiwgAiABKAIwNgIwIAIgASgCNDYCNCACIAEoAjg2AjggAiABKAI8NgI8IAFBQGshASACQUBrIgIgBU0NAAsLIAIgBE8NAQNAIAIgASgCADYCACABQQRqIQEgAkEEaiICIARJDQALDAELIANBBEkEQCAAIQIMAQsgA0F8aiIEIABJBEAgACECDAELIAAhAgNAIAIgAS0AADoAACACIAEtAAE6AAEgAiABLQACOgACIAIgAS0AAzoAAyABQQRqIQEgAkEEaiICIARNDQALCyACIANJBEADQCACIAEtAAA6AAAgAUEBaiEBIAJBAWoiAiADRw0ACwsgAAsMACAAIAEpAAA3AAALQQECfyAAKAIIIgEgACgCEEkEQEEDDwsgACAAKAIEIgJBB3E2AgQgACABIAJBA3ZrIgE2AgggACABKAAANgIAQQALDAAgACABKAIANgAAC/cCAQJ/AkAgACABRg0AAkAgASACaiAASwRAIAAgAmoiBCABSw0BCyAAIAEgAhALDwsgACABc0EDcSEDAkACQCAAIAFJBEAgAwRAIAAhAwwDCyAAQQNxRQRAIAAhAwwCCyAAIQMDQCACRQ0EIAMgAS0AADoAACABQQFqIQEgAkF/aiECIANBAWoiA0EDcQ0ACwwBCwJAIAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQhBSAGQQR2IQRBICAAdCIAQQFyIQkgASgCACEPQQAhAiADIQYCQANAIAlBAkggAiAPS3JFBEAgAiEHAkAgCARAA0AgBEH//wNxQf//A0YEQCAHQRhqIQcgBiAQSQR/IAZBAmoiBigAACAFdgUgBUEQaiEFIARBEHYLIQQMAQsLA0AgBEEDcSIIQQNGBEAgBUECaiEFIARBAnYhBCAHQQNqIQcMAQsLIAcgCGoiByAPSw0EIAVBAmohBQNAIAIgB0kEQCANIAJBAXRqQQA7AQAgAkEBaiECDAELCyAGIA5LQQAgBiAFQQN1aiIHIAxLG0UEQCAHKAAAIAVBB3EiBXYhBAwCCyAEQQJ2IQQLIAYhBwsCfyALQX9qIAQgAEF/anEiBiAAQQF0QX9qIgggCWsiEUkNABogBCAIcSIEQQAgESAEIABIG2shBiALCyEIIA0gAkEBdGogBkF/aiIEOwEAIAlBASAGayAEIAZBAUgbayEJA0AgCSAASARAIABBAXUhACALQX9qIQsMAQsLAn8gByAOS0EAIAcgBSAIaiIFQQN1aiIGIAxLG0UEQCAFQQdxDAELIAUgDCIGIAdrQQN0awshBSACQQFqIQIgBEUhCCAGKAAAIAVBH3F2IQQMAQsLQWwgCUEBRyAFQSBKcg0BGiABIAJBf2o2AgAgBiAFQQdqQQN1aiADawwBC0FQCyEAIApBEGokACAACwkAQQFBBSAAGwsMACAAIAEoAAA2AAALqgMBCn8jAEHwAGsiCiQAIAJBAWohDiAAQQhqIQtBgIAEIAVBf2p0QRB1IQxBACECQQEhBkEBIAV0IglBf2oiDyEIA0AgAiAORkUEQAJAIAEgAkEBdCINai8BACIHQf//A0YEQCALIAhBA3RqIAI2AgQgCEF/aiEIQQEhBwwBCyAGQQAgDCAHQRB0QRB1ShshBgsgCiANaiAHOwEAIAJBAWohAgwBCwsgACAFNgIEIAAgBjYCACAJQQN2IAlBAXZqQQNqIQxBACEAQQAhBkEAIQIDQCAGIA5GBEADQAJAIAAgCUYNACAKIAsgAEEDdGoiASgCBCIGQQF0aiICIAIvAQAiAkEBajsBACABIAUgAhAUayIIOgADIAEgAiAIQf8BcXQgCWs7AQAgASAEIAZBAnQiAmooAgA6AAIgASACIANqKAIANgIEIABBAWohAAwBCwsFIAEgBkEBdGouAQAhDUEAIQcDQCAHIA1ORQRAIAsgAkEDdGogBjYCBANAIAIgDGogD3EiAiAISw0ACyAHQQFqIQcMAQsLIAZBAWohBgwBCwsgCkHwAGokAAsjAEIAIAEQCSAAhUKHla+vmLbem55/fkLj3MqV/M7y9YV/fAsQACAAQn43AwggACABNgIACyQBAX8gAARAIAEoAgQiAgRAIAEoAgggACACEQEADwsgABAmCwsfACAAIAEgAi8BABAINgIAIAEQBBogACACQQRqNgIEC0oBAX9BoCAoAgAiASAAaiIAQX9MBEBBiCBBMDYCAEF/DwsCQCAAPwBBEHRNDQAgABBmDQBBiCBBMDYCAEF/DwtBoCAgADYCACABC9cBAQh/Qbp/IQoCQCACKAIEIgggAigCACIJaiIOIAEgAGtLDQBBbCEKIAkgBCADKAIAIgtrSw0AIAAgCWoiBCACKAIIIgxrIQ0gACABQWBqIg8gCyAJQQAQKSADIAkgC2o2AgACQAJAIAwgBCAFa00EQCANIQUMAQsgDCAEIAZrSw0CIAcgDSAFayIAaiIBIAhqIAdNBEAgBCABIAgQDxoMAgsgBCABQQAgAGsQDyEBIAIgACAIaiIINgIEIAEgAGshBAsgBCAPIAUgCEEBECkLIA4hCgsgCgubAgEBfyMAQYABayINJAAgDSADNgJ8AkAgAkEDSwRAQX8hCQwBCwJAAkACQAJAIAJBAWsOAwADAgELIAZFBEBBuH8hCQwEC0FsIQkgBS0AACICIANLDQMgACAHIAJBAnQiAmooAgAgAiAIaigCABA7IAEgADYCAEEBIQkMAwsgASAJNgIAQQAhCQwCCyAKRQRAQWwhCQwCC0EAIQkgC0UgDEEZSHINAUEIIAR0QQhqIQBBACECA0AgAiAATw0CIAJBQGshAgwAAAsAC0FsIQkgDSANQfwAaiANQfgAaiAFIAYQFSICEAMNACANKAJ4IgMgBEsNACAAIA0gDSgCfCAHIAggAxAYIAEgADYCACACIQkLIA1BgAFqJAAgCQsLACAAIAEgAhALGgsQACAALwAAIAAtAAJBEHRyCy8AAn9BuH8gAUEISQ0AGkFyIAAoAAQiAEF3Sw0AGkG4fyAAQQhqIgAgACABSxsLCwkAIAAgATsAAAsDAAELigYBBX8gACAAKAIAIgVBfnE2AgBBACAAIAVBAXZqQYQgKAIAIgQgAEYbIQECQAJAIAAoAgQiAkUNACACKAIAIgNBAXENACACQQhqIgUgA0EBdkF4aiIDQQggA0EISxtnQR9zQQJ0QYAfaiIDKAIARgRAIAMgAigCDDYCAAsgAigCCCIDBEAgAyACKAIMNgIECyACKAIMIgMEQCADIAIoAgg2AgALIAIgAigCACAAKAIAQX5xajYCAEGEICEAAkACQCABRQ0AIAEgAjYCBCABKAIAIgNBAXENASADQQF2QXhqIgNBCCADQQhLG2dBH3NBAnRBgB9qIgMoAgAgAUEIakYEQCADIAEoAgw2AgALIAEoAggiAwRAIAMgASgCDDYCBAsgASgCDCIDBEAgAyABKAIINgIAQYQgKAIAIQQLIAIgAigCACABKAIAQX5xajYCACABIARGDQAgASABKAIAQQF2akEEaiEACyAAIAI2AgALIAIoAgBBAXZBeGoiAEEIIABBCEsbZ0Efc0ECdEGAH2oiASgCACEAIAEgBTYCACACIAA2AgwgAkEANgIIIABFDQEgACAFNgIADwsCQCABRQ0AIAEoAgAiAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAigCACABQQhqRgRAIAIgASgCDDYCAAsgASgCCCICBEAgAiABKAIMNgIECyABKAIMIgIEQCACIAEoAgg2AgBBhCAoAgAhBAsgACAAKAIAIAEoAgBBfnFqIgI2AgACQCABIARHBEAgASABKAIAQQF2aiAANgIEIAAoAgAhAgwBC0GEICAANgIACyACQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgIoAgAhASACIABBCGoiAjYCACAAIAE2AgwgAEEANgIIIAFFDQEgASACNgIADwsgBUEBdkF4aiIBQQggAUEISxtnQR9zQQJ0QYAfaiICKAIAIQEgAiAAQQhqIgI2AgAgACABNgIMIABBADYCCCABRQ0AIAEgAjYCAAsLDgAgAARAIABBeGoQJQsLgAIBA38CQCAAQQ9qQXhxQYQgKAIAKAIAQQF2ayICEB1Bf0YNAAJAQYQgKAIAIgAoAgAiAUEBcQ0AIAFBAXZBeGoiAUEIIAFBCEsbZ0Efc0ECdEGAH2oiASgCACAAQQhqRgRAIAEgACgCDDYCAAsgACgCCCIBBEAgASAAKAIMNgIECyAAKAIMIgFFDQAgASAAKAIINgIAC0EBIQEgACAAKAIAIAJBAXRqIgI2AgAgAkEBcQ0AIAJBAXZBeGoiAkEIIAJBCEsbZ0Efc0ECdEGAH2oiAygCACECIAMgAEEIaiIDNgIAIAAgAjYCDCAAQQA2AgggAkUNACACIAM2AgALIAELtwIBA38CQAJAIABBASAAGyICEDgiAA0AAkACQEGEICgCACIARQ0AIAAoAgAiA0EBcQ0AIAAgA0EBcjYCACADQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgAgAEEIakYEQCABIAAoAgw2AgALIAAoAggiAQRAIAEgACgCDDYCBAsgACgCDCIBBEAgASAAKAIINgIACyACECchAkEAIQFBhCAoAgAhACACDQEgACAAKAIAQX5xNgIAQQAPCyACQQ9qQXhxIgMQHSICQX9GDQIgAkEHakF4cSIAIAJHBEAgACACaxAdQX9GDQMLAkBBhCAoAgAiAUUEQEGAICAANgIADAELIAAgATYCBAtBhCAgADYCACAAIANBAXRBAXI2AgAMAQsgAEUNAQsgAEEIaiEBCyABC7kDAQJ/IAAgA2ohBQJAIANBB0wEQANAIAAgBU8NAiAAIAItAAA6AAAgAEEBaiEAIAJBAWohAgwAAAsACyAEQQFGBEACQCAAIAJrIgZBB00EQCAAIAItAAA6AAAgACACLQABOgABIAAgAi0AAjoAAiAAIAItAAM6AAMgAEEEaiACIAZBAnQiBkHAHmooAgBqIgIQFyACIAZB4B5qKAIAayECDAELIAAgAhAMCyACQQhqIQIgAEEIaiEACwJAAkACQAJAIAUgAU0EQCAAIANqIQEgBEEBRyAAIAJrQQ9Kcg0BA0AgACACEAwgAkEIaiECIABBCGoiACABSQ0ACwwFCyAAIAFLBEAgACEBDAQLIARBAUcgACACa0EPSnINASAAIQMgAiEEA0AgAyAEEAwgBEEIaiEEIANBCGoiAyABSQ0ACwwCCwNAIAAgAhAHIAJBEGohAiAAQRBqIgAgAUkNAAsMAwsgACEDIAIhBANAIAMgBBAHIARBEGohBCADQRBqIgMgAUkNAAsLIAIgASAAa2ohAgsDQCABIAVPDQEgASACLQAAOgAAIAFBAWohASACQQFqIQIMAAALAAsLQQECfyAAIAAoArjgASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigCACACaiAAQQZ2IgFBAnRBsB5qKAIAaiAAQSBxIgBFaiABRSAAQQV2cWoFQbh/CwsdACAAKAKQ4gEQWiAAQQA2AqDiASAAQgA3A5DiAQu1AwEFfyMAQZACayIKJABBuH8hBgJAIAVFDQAgBCwAACIIQf8BcSEHAkAgCEF/TARAIAdBgn9qQQF2IgggBU8NAkFsIQYgB0GBf2oiBUGAAk8NAiAEQQFqIQdBACEGA0AgBiAFTwRAIAUhBiAIIQcMAwUgACAGaiAHIAZBAXZqIgQtAABBBHY6AAAgACAGQQFyaiAELQAAQQ9xOgAAIAZBAmohBgwBCwAACwALIAcgBU8NASAAIARBAWogByAKEFMiBhADDQELIAYhBEEAIQYgAUEAQTQQECEJQQAhBQNAIAQgBkcEQCAAIAZqIggtAAAiAUELSwRAQWwhBgwDBSAJIAFBAnRqIgEgASgCAEEBajYCACAGQQFqIQZBASAILQAAdEEBdSAFaiEFDAILAAsLQWwhBiAFRQ0AIAUQFEEBaiIBQQxLDQAgAyABNgIAQQFBASABdCAFayIDEBQiAXQgA0cNACAAIARqIAFBAWoiADoAACAJIABBAnRqIgAgACgCAEEBajYCACAJKAIEIgBBAkkgAEEBcXINACACIARBAWo2AgAgB0EBaiEGCyAKQZACaiQAIAYLxhEBDH8jAEHwAGsiBSQAQWwhCwJAIANBCkkNACACLwAAIQogAi8AAiEJIAIvAAQhByAFQQhqIAQQDgJAIAMgByAJIApqakEGaiIMSQ0AIAUtAAohCCAFQdgAaiACQQZqIgIgChAGIgsQAw0BIAVBQGsgAiAKaiICIAkQBiILEAMNASAFQShqIAIgCWoiAiAHEAYiCxADDQEgBUEQaiACIAdqIAMgDGsQBiILEAMNASAAIAFqIg9BfWohECAEQQRqIQZBASELIAAgAUEDakECdiIDaiIMIANqIgIgA2oiDiEDIAIhBCAMIQcDQCALIAMgEElxBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgCS0AAyELIAcgBiAFQUBrIAgQAkECdGoiCS8BADsAACAFQUBrIAktAAIQASAJLQADIQogBCAGIAVBKGogCBACQQJ0aiIJLwEAOwAAIAVBKGogCS0AAhABIAktAAMhCSADIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgDS0AAyENIAAgC2oiCyAGIAVB2ABqIAgQAkECdGoiAC8BADsAACAFQdgAaiAALQACEAEgAC0AAyEAIAcgCmoiCiAGIAVBQGsgCBACQQJ0aiIHLwEAOwAAIAVBQGsgBy0AAhABIActAAMhByAEIAlqIgkgBiAFQShqIAgQAkECdGoiBC8BADsAACAFQShqIAQtAAIQASAELQADIQQgAyANaiIDIAYgBUEQaiAIEAJBAnRqIg0vAQA7AAAgBUEQaiANLQACEAEgACALaiEAIAcgCmohByAEIAlqIQQgAyANLQADaiEDIAVB2ABqEA0gBUFAaxANciAFQShqEA1yIAVBEGoQDXJFIQsMAQsLIAQgDksgByACS3INAEFsIQsgACAMSw0BIAxBfWohCQNAQQAgACAJSSAFQdgAahAEGwRAIAAgBiAFQdgAaiAIEAJBAnRqIgovAQA7AAAgBUHYAGogCi0AAhABIAAgCi0AA2oiACAGIAVB2ABqIAgQAkECdGoiCi8BADsAACAFQdgAaiAKLQACEAEgACAKLQADaiEADAEFIAxBfmohCgNAIAVB2ABqEAQgACAKS3JFBEAgACAGIAVB2ABqIAgQAkECdGoiCS8BADsAACAFQdgAaiAJLQACEAEgACAJLQADaiEADAELCwNAIAAgCk0EQCAAIAYgBUHYAGogCBACQQJ0aiIJLwEAOwAAIAVB2ABqIAktAAIQASAAIAktAANqIQAMAQsLAkAgACAMTw0AIAAgBiAFQdgAaiAIEAIiAEECdGoiDC0AADoAACAMLQADQQFGBEAgBUHYAGogDC0AAhABDAELIAUoAlxBH0sNACAFQdgAaiAGIABBAnRqLQACEAEgBSgCXEEhSQ0AIAVBIDYCXAsgAkF9aiEMA0BBACAHIAxJIAVBQGsQBBsEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiIAIAYgBUFAayAIEAJBAnRqIgcvAQA7AAAgBUFAayAHLQACEAEgACAHLQADaiEHDAEFIAJBfmohDANAIAVBQGsQBCAHIAxLckUEQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwNAIAcgDE0EQCAHIAYgBUFAayAIEAJBAnRqIgAvAQA7AAAgBUFAayAALQACEAEgByAALQADaiEHDAELCwJAIAcgAk8NACAHIAYgBUFAayAIEAIiAEECdGoiAi0AADoAACACLQADQQFGBEAgBUFAayACLQACEAEMAQsgBSgCREEfSw0AIAVBQGsgBiAAQQJ0ai0AAhABIAUoAkRBIUkNACAFQSA2AkQLIA5BfWohAgNAQQAgBCACSSAFQShqEAQbBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2oiACAGIAVBKGogCBACQQJ0aiIELwEAOwAAIAVBKGogBC0AAhABIAAgBC0AA2ohBAwBBSAOQX5qIQIDQCAFQShqEAQgBCACS3JFBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsDQCAEIAJNBEAgBCAGIAVBKGogCBACQQJ0aiIALwEAOwAAIAVBKGogAC0AAhABIAQgAC0AA2ohBAwBCwsCQCAEIA5PDQAgBCAGIAVBKGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBKGogAi0AAhABDAELIAUoAixBH0sNACAFQShqIAYgAEECdGotAAIQASAFKAIsQSFJDQAgBUEgNgIsCwNAQQAgAyAQSSAFQRBqEAQbBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2oiACAGIAVBEGogCBACQQJ0aiICLwEAOwAAIAVBEGogAi0AAhABIAAgAi0AA2ohAwwBBSAPQX5qIQIDQCAFQRBqEAQgAyACS3JFBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsDQCADIAJNBEAgAyAGIAVBEGogCBACQQJ0aiIALwEAOwAAIAVBEGogAC0AAhABIAMgAC0AA2ohAwwBCwsCQCADIA9PDQAgAyAGIAVBEGogCBACIgBBAnRqIgItAAA6AAAgAi0AA0EBRgRAIAVBEGogAi0AAhABDAELIAUoAhRBH0sNACAFQRBqIAYgAEECdGotAAIQASAFKAIUQSFJDQAgBUEgNgIUCyABQWwgBUHYAGoQCiAFQUBrEApxIAVBKGoQCnEgBUEQahAKcRshCwwJCwAACwALAAALAAsAAAsACwAACwALQWwhCwsgBUHwAGokACALC7UEAQ5/IwBBEGsiBiQAIAZBBGogABAOQVQhBQJAIARB3AtJDQAgBi0ABCEHIANB8ARqQQBB7AAQECEIIAdBDEsNACADQdwJaiIJIAggBkEIaiAGQQxqIAEgAhAxIhAQA0UEQCAGKAIMIgQgB0sNASADQdwFaiEPIANBpAVqIREgAEEEaiESIANBqAVqIQEgBCEFA0AgBSICQX9qIQUgCCACQQJ0aigCAEUNAAsgAkEBaiEOQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgASALaiAKNgIAIAVBAWohBSAKIAxqIQoMAQsLIAEgCjYCAEEAIQUgBigCCCELA0AgBSALRkUEQCABIAUgCWotAAAiDEECdGoiDSANKAIAIg1BAWo2AgAgDyANQQF0aiINIAw6AAEgDSAFOgAAIAVBAWohBQwBCwtBACEBIANBADYCqAUgBEF/cyAHaiEJQQEhBQNAIAUgDk9FBEAgCCAFQQJ0IgtqKAIAIQwgAyALaiABNgIAIAwgBSAJanQgAWohASAFQQFqIQUMAQsLIAcgBEEBaiIBIAJrIgRrQQFqIQgDQEEBIQUgBCAIT0UEQANAIAUgDk9FBEAgBUECdCIJIAMgBEE0bGpqIAMgCWooAgAgBHY2AgAgBUEBaiEFDAELCyAEQQFqIQQMAQsLIBIgByAPIAogESADIAIgARBkIAZBAToABSAGIAc6AAYgACAGKAIENgIACyAQIQULIAZBEGokACAFC8ENAQt/IwBB8ABrIgUkAEFsIQkCQCADQQpJDQAgAi8AACEKIAIvAAIhDCACLwAEIQYgBUEIaiAEEA4CQCADIAYgCiAMampBBmoiDUkNACAFLQAKIQcgBUHYAGogAkEGaiICIAoQBiIJEAMNASAFQUBrIAIgCmoiAiAMEAYiCRADDQEgBUEoaiACIAxqIgIgBhAGIgkQAw0BIAVBEGogAiAGaiADIA1rEAYiCRADDQEgACABaiIOQX1qIQ8gBEEEaiEGQQEhCSAAIAFBA2pBAnYiAmoiCiACaiIMIAJqIg0hAyAMIQQgCiECA0AgCSADIA9JcQRAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAACAGIAVBQGsgBxACQQF0aiIILQAAIQsgBUFAayAILQABEAEgAiALOgAAIAYgBUEoaiAHEAJBAXRqIggtAAAhCyAFQShqIAgtAAEQASAEIAs6AAAgBiAFQRBqIAcQAkEBdGoiCC0AACELIAVBEGogCC0AARABIAMgCzoAACAGIAVB2ABqIAcQAkEBdGoiCC0AACELIAVB2ABqIAgtAAEQASAAIAs6AAEgBiAFQUBrIAcQAkEBdGoiCC0AACELIAVBQGsgCC0AARABIAIgCzoAASAGIAVBKGogBxACQQF0aiIILQAAIQsgBUEoaiAILQABEAEgBCALOgABIAYgBUEQaiAHEAJBAXRqIggtAAAhCyAFQRBqIAgtAAEQASADIAs6AAEgA0ECaiEDIARBAmohBCACQQJqIQIgAEECaiEAIAkgBUHYAGoQDUVxIAVBQGsQDUVxIAVBKGoQDUVxIAVBEGoQDUVxIQkMAQsLIAQgDUsgAiAMS3INAEFsIQkgACAKSw0BIApBfWohCQNAIAVB2ABqEAQgACAJT3JFBEAgBiAFQdgAaiAHEAJBAXRqIggtAAAhCyAFQdgAaiAILQABEAEgACALOgAAIAYgBUHYAGogBxACQQF0aiIILQAAIQsgBUHYAGogCC0AARABIAAgCzoAASAAQQJqIQAMAQsLA0AgBUHYAGoQBCAAIApPckUEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCwNAIAAgCkkEQCAGIAVB2ABqIAcQAkEBdGoiCS0AACEIIAVB2ABqIAktAAEQASAAIAg6AAAgAEEBaiEADAELCyAMQX1qIQADQCAFQUBrEAQgAiAAT3JFBEAgBiAFQUBrIAcQAkEBdGoiCi0AACEJIAVBQGsgCi0AARABIAIgCToAACAGIAVBQGsgBxACQQF0aiIKLQAAIQkgBUFAayAKLQABEAEgAiAJOgABIAJBAmohAgwBCwsDQCAFQUBrEAQgAiAMT3JFBEAgBiAFQUBrIAcQAkEBdGoiAC0AACEKIAVBQGsgAC0AARABIAIgCjoAACACQQFqIQIMAQsLA0AgAiAMSQRAIAYgBUFAayAHEAJBAXRqIgAtAAAhCiAFQUBrIAAtAAEQASACIAo6AAAgAkEBaiECDAELCyANQX1qIQADQCAFQShqEAQgBCAAT3JFBEAgBiAFQShqIAcQAkEBdGoiAi0AACEKIAVBKGogAi0AARABIAQgCjoAACAGIAVBKGogBxACQQF0aiICLQAAIQogBUEoaiACLQABEAEgBCAKOgABIARBAmohBAwBCwsDQCAFQShqEAQgBCANT3JFBEAgBiAFQShqIAcQAkEBdGoiAC0AACECIAVBKGogAC0AARABIAQgAjoAACAEQQFqIQQMAQsLA0AgBCANSQRAIAYgBUEoaiAHEAJBAXRqIgAtAAAhAiAFQShqIAAtAAEQASAEIAI6AAAgBEEBaiEEDAELCwNAIAVBEGoQBCADIA9PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIAYgBUEQaiAHEAJBAXRqIgAtAAAhAiAFQRBqIAAtAAEQASADIAI6AAEgA0ECaiEDDAELCwNAIAVBEGoQBCADIA5PckUEQCAGIAVBEGogBxACQQF0aiIALQAAIQIgBUEQaiAALQABEAEgAyACOgAAIANBAWohAwwBCwsDQCADIA5JBEAgBiAFQRBqIAcQAkEBdGoiAC0AACECIAVBEGogAC0AARABIAMgAjoAACADQQFqIQMMAQsLIAFBbCAFQdgAahAKIAVBQGsQCnEgBUEoahAKcSAFQRBqEApxGyEJDAELQWwhCQsgBUHwAGokACAJC8oCAQR/IwBBIGsiBSQAIAUgBBAOIAUtAAIhByAFQQhqIAIgAxAGIgIQA0UEQCAEQQRqIQIgACABaiIDQX1qIQQDQCAFQQhqEAQgACAET3JFBEAgAiAFQQhqIAcQAkEBdGoiBi0AACEIIAVBCGogBi0AARABIAAgCDoAACACIAVBCGogBxACQQF0aiIGLQAAIQggBUEIaiAGLQABEAEgACAIOgABIABBAmohAAwBCwsDQCAFQQhqEAQgACADT3JFBEAgAiAFQQhqIAcQAkEBdGoiBC0AACEGIAVBCGogBC0AARABIAAgBjoAACAAQQFqIQAMAQsLA0AgACADT0UEQCACIAVBCGogBxACQQF0aiIELQAAIQYgBUEIaiAELQABEAEgACAGOgAAIABBAWohAAwBCwsgAUFsIAVBCGoQChshAgsgBUEgaiQAIAILtgMBCX8jAEEQayIGJAAgBkEANgIMIAZBADYCCEFUIQQCQAJAIANBQGsiDCADIAZBCGogBkEMaiABIAIQMSICEAMNACAGQQRqIAAQDiAGKAIMIgcgBi0ABEEBaksNASAAQQRqIQogBkEAOgAFIAYgBzoABiAAIAYoAgQ2AgAgB0EBaiEJQQEhBANAIAQgCUkEQCADIARBAnRqIgEoAgAhACABIAU2AgAgACAEQX9qdCAFaiEFIARBAWohBAwBCwsgB0EBaiEHQQAhBSAGKAIIIQkDQCAFIAlGDQEgAyAFIAxqLQAAIgRBAnRqIgBBASAEdEEBdSILIAAoAgAiAWoiADYCACAHIARrIQhBACEEAkAgC0EDTQRAA0AgBCALRg0CIAogASAEakEBdGoiACAIOgABIAAgBToAACAEQQFqIQQMAAALAAsDQCABIABPDQEgCiABQQF0aiIEIAg6AAEgBCAFOgAAIAQgCDoAAyAEIAU6AAIgBCAIOgAFIAQgBToABCAEIAg6AAcgBCAFOgAGIAFBBGohAQwAAAsACyAFQQFqIQUMAAALAAsgAiEECyAGQRBqJAAgBAutAQECfwJAQYQgKAIAIABHIAAoAgBBAXYiAyABa0F4aiICQXhxQQhHcgR/IAIFIAMQJ0UNASACQQhqC0EQSQ0AIAAgACgCACICQQFxIAAgAWpBD2pBeHEiASAAa0EBdHI2AgAgASAANgIEIAEgASgCAEEBcSAAIAJBAXZqIAFrIgJBAXRyNgIAQYQgIAEgAkH/////B3FqQQRqQYQgKAIAIABGGyABNgIAIAEQJQsLygIBBX8CQAJAAkAgAEEIIABBCEsbZ0EfcyAAaUEBR2oiAUEESSAAIAF2cg0AIAFBAnRB/B5qKAIAIgJFDQADQCACQXhqIgMoAgBBAXZBeGoiBSAATwRAIAIgBUEIIAVBCEsbZ0Efc0ECdEGAH2oiASgCAEYEQCABIAIoAgQ2AgALDAMLIARBHksNASAEQQFqIQQgAigCBCICDQALC0EAIQMgAUEgTw0BA0AgAUECdEGAH2ooAgAiAkUEQCABQR5LIQIgAUEBaiEBIAJFDQEMAwsLIAIgAkF4aiIDKAIAQQF2QXhqIgFBCCABQQhLG2dBH3NBAnRBgB9qIgEoAgBGBEAgASACKAIENgIACwsgAigCACIBBEAgASACKAIENgIECyACKAIEIgEEQCABIAIoAgA2AgALIAMgAygCAEEBcjYCACADIAAQNwsgAwvhCwINfwV+IwBB8ABrIgckACAHIAAoAvDhASIINgJcIAEgAmohDSAIIAAoAoDiAWohDwJAAkAgBUUEQCABIQQMAQsgACgCxOABIRAgACgCwOABIREgACgCvOABIQ4gAEEBNgKM4QFBACEIA0AgCEEDRwRAIAcgCEECdCICaiAAIAJqQazQAWooAgA2AkQgCEEBaiEIDAELC0FsIQwgB0EYaiADIAQQBhADDQEgB0EsaiAHQRhqIAAoAgAQEyAHQTRqIAdBGGogACgCCBATIAdBPGogB0EYaiAAKAIEEBMgDUFgaiESIAEhBEEAIQwDQCAHKAIwIAcoAixBA3RqKQIAIhRCEIinQf8BcSEIIAcoAkAgBygCPEEDdGopAgAiFUIQiKdB/wFxIQsgBygCOCAHKAI0QQN0aikCACIWQiCIpyEJIBVCIIghFyAUQiCIpyECAkAgFkIQiKdB/wFxIgNBAk8EQAJAIAZFIANBGUlyRQRAIAkgB0EYaiADQSAgBygCHGsiCiAKIANLGyIKEAUgAyAKayIDdGohCSAHQRhqEAQaIANFDQEgB0EYaiADEAUgCWohCQwBCyAHQRhqIAMQBSAJaiEJIAdBGGoQBBoLIAcpAkQhGCAHIAk2AkQgByAYNwNIDAELAkAgA0UEQCACBEAgBygCRCEJDAMLIAcoAkghCQwBCwJAAkAgB0EYakEBEAUgCSACRWpqIgNBA0YEQCAHKAJEQX9qIgMgA0VqIQkMAQsgA0ECdCAHaigCRCIJIAlFaiEJIANBAUYNAQsgByAHKAJINgJMCwsgByAHKAJENgJIIAcgCTYCRAsgF6chAyALBEAgB0EYaiALEAUgA2ohAwsgCCALakEUTwRAIAdBGGoQBBoLIAgEQCAHQRhqIAgQBSACaiECCyAHQRhqEAQaIAcgB0EYaiAUQhiIp0H/AXEQCCAUp0H//wNxajYCLCAHIAdBGGogFUIYiKdB/wFxEAggFadB//8DcWo2AjwgB0EYahAEGiAHIAdBGGogFkIYiKdB/wFxEAggFqdB//8DcWo2AjQgByACNgJgIAcoAlwhCiAHIAk2AmggByADNgJkAkACQAJAIAQgAiADaiILaiASSw0AIAIgCmoiEyAPSw0AIA0gBGsgC0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEEdCAAbiECCyAAQQh2IgEgAkEYbCIAQYwIaigCAGwgAEGICGooAgBqIgJBA3YgAmogAEGACGooAgAgAEGECGooAgAgAWxqSQs3ACAAIAMgBCAFQYAQEDMiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQMgVBuH8LC78DAQN/IwBBIGsiBSQAIAVBCGogAiADEAYiAhADRQRAIAAgAWoiB0F9aiEGIAUgBBAOIARBBGohAiAFLQACIQMDQEEAIAAgBkkgBUEIahAEGwRAIAAgAiAFQQhqIAMQAkECdGoiBC8BADsAACAFQQhqIAQtAAIQASAAIAQtAANqIgQgAiAFQQhqIAMQAkECdGoiAC8BADsAACAFQQhqIAAtAAIQASAEIAAtAANqIQAMAQUgB0F+aiEEA0AgBUEIahAEIAAgBEtyRQRAIAAgAiAFQQhqIAMQAkECdGoiBi8BADsAACAFQQhqIAYtAAIQASAAIAYtAANqIQAMAQsLA0AgACAES0UEQCAAIAIgBUEIaiADEAJBAnRqIgYvAQA7AAAgBUEIaiAGLQACEAEgACAGLQADaiEADAELCwJAIAAgB08NACAAIAIgBUEIaiADEAIiA0ECdGoiAC0AADoAACAALQADQQFGBEAgBUEIaiAALQACEAEMAQsgBSgCDEEfSw0AIAVBCGogAiADQQJ0ai0AAhABIAUoAgxBIUkNACAFQSA2AgwLIAFBbCAFQQhqEAobIQILCwsgBUEgaiQAIAILkgIBBH8jAEFAaiIJJAAgCSADQTQQCyEDAkAgBEECSA0AIAMgBEECdGooAgAhCSADQTxqIAgQIyADQQE6AD8gAyACOgA+QQAhBCADKAI8IQoDQCAEIAlGDQEgACAEQQJ0aiAKNgEAIARBAWohBAwAAAsAC0EAIQkDQCAGIAlGRQRAIAMgBSAJQQF0aiIKLQABIgtBAnRqIgwoAgAhBCADQTxqIAotAABBCHQgCGpB//8DcRAjIANBAjoAPyADIAcgC2siCiACajoAPiAEQQEgASAKa3RqIQogAygCPCELA0AgACAEQQJ0aiALNgEAIARBAWoiBCAKSQ0ACyAMIAo2AgAgCUEBaiEJDAELCyADQUBrJAALowIBCX8jAEHQAGsiCSQAIAlBEGogBUE0EAsaIAcgBmshDyAHIAFrIRADQAJAIAMgCkcEQEEBIAEgByACIApBAXRqIgYtAAEiDGsiCGsiC3QhDSAGLQAAIQ4gCUEQaiAMQQJ0aiIMKAIAIQYgCyAPTwRAIAAgBkECdGogCyAIIAUgCEE0bGogCCAQaiIIQQEgCEEBShsiCCACIAQgCEECdGooAgAiCEEBdGogAyAIayAHIA4QYyAGIA1qIQgMAgsgCUEMaiAOECMgCUEBOgAPIAkgCDoADiAGIA1qIQggCSgCDCELA0AgBiAITw0CIAAgBkECdGogCzYBACAGQQFqIQYMAAALAAsgCUHQAGokAA8LIAwgCDYCACAKQQFqIQoMAAALAAs0ACAAIAMgBCAFEDYiBRADBEAgBQ8LIAUgBEkEfyABIAIgAyAFaiAEIAVrIAAQNAVBuH8LCyMAIAA/AEEQdGtB//8DakEQdkAAQX9GBEBBAA8LQQAQAEEBCzsBAX8gAgRAA0AgACABIAJBgCAgAkGAIEkbIgMQCyEAIAFBgCBqIQEgAEGAIGohACACIANrIgINAAsLCwYAIAAQAwsLqBUJAEGICAsNAQAAAAEAAAACAAAAAgBBoAgLswYBAAAAAQAAAAIAAAACAAAAJgAAAIIAAAAhBQAASgAAAGcIAAAmAAAAwAEAAIAAAABJBQAASgAAAL4IAAApAAAALAIAAIAAAABJBQAASgAAAL4IAAAvAAAAygIAAIAAAACKBQAASgAAAIQJAAA1AAAAcwMAAIAAAACdBQAASgAAAKAJAAA9AAAAgQMAAIAAAADrBQAASwAAAD4KAABEAAAAngMAAIAAAABNBgAASwAAAKoKAABLAAAAswMAAIAAAADBBgAATQAAAB8NAABNAAAAUwQAAIAAAAAjCAAAUQAAAKYPAABUAAAAmQQAAIAAAABLCQAAVwAAALESAABYAAAA2gQAAIAAAABvCQAAXQAAACMUAABUAAAARQUAAIAAAABUCgAAagAAAIwUAABqAAAArwUAAIAAAAB2CQAAfAAAAE4QAAB8AAAA0gIAAIAAAABjBwAAkQAAAJAHAACSAAAAAAAAAAEAAAABAAAABQAAAA0AAAAdAAAAPQAAAH0AAAD9AAAA/QEAAP0DAAD9BwAA/Q8AAP0fAAD9PwAA/X8AAP3/AAD9/wEA/f8DAP3/BwD9/w8A/f8fAP3/PwD9/38A/f//AP3//wH9//8D/f//B/3//w/9//8f/f//P/3//38AAAAAAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABEAAAASAAAAEwAAABQAAAAVAAAAFgAAABcAAAAYAAAAGQAAABoAAAAbAAAAHAAAAB0AAAAeAAAAHwAAAAMAAAAEAAAABQAAAAYAAAAHAAAACAAAAAkAAAAKAAAACwAAAAwAAAANAAAADgAAAA8AAAAQAAAAEQAAABIAAAATAAAAFAAAABUAAAAWAAAAFwAAABgAAAAZAAAAGgAAABsAAAAcAAAAHQAAAB4AAAAfAAAAIAAAACEAAAAiAAAAIwAAACUAAAAnAAAAKQAAACsAAAAvAAAAMwAAADsAAABDAAAAUwAAAGMAAACDAAAAAwEAAAMCAAADBAAAAwgAAAMQAAADIAAAA0AAAAOAAAADAAEAQeAPC1EBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAEAAAABQAAAAcAAAAIAAAACQAAAAoAAAALAAAADAAAAA0AAAAOAAAADwAAABAAQcQQC4sBAQAAAAIAAAADAAAABAAAAAUAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAABIAAAAUAAAAFgAAABgAAAAcAAAAIAAAACgAAAAwAAAAQAAAAIAAAAAAAQAAAAIAAAAEAAAACAAAABAAAAAgAAAAQAAAAIAAAAAAAQBBkBIL5gQBAAAAAQAAAAEAAAABAAAAAgAAAAIAAAADAAAAAwAAAAQAAAAGAAAABwAAAAgAAAAJAAAACgAAAAsAAAAMAAAADQAAAA4AAAAPAAAAEAAAAAEAAAAEAAAACAAAAAAAAAABAAEBBgAAAAAAAAQAAAAAEAAABAAAAAAgAAAFAQAAAAAAAAUDAAAAAAAABQQAAAAAAAAFBgAAAAAAAAUHAAAAAAAABQkAAAAAAAAFCgAAAAAAAAUMAAAAAAAABg4AAAAAAAEFEAAAAAAAAQUUAAAAAAABBRYAAAAAAAIFHAAAAAAAAwUgAAAAAAAEBTAAAAAgAAYFQAAAAAAABwWAAAAAAAAIBgABAAAAAAoGAAQAAAAADAYAEAAAIAAABAAAAAAAAAAEAQAAAAAAAAUCAAAAIAAABQQAAAAAAAAFBQAAACAAAAUHAAAAAAAABQgAAAAgAAAFCgAAAAAAAAULAAAAAAAABg0AAAAgAAEFEAAAAAAAAQUSAAAAIAABBRYAAAAAAAIFGAAAACAAAwUgAAAAAAADBSgAAAAAAAYEQAAAABAABgRAAAAAIAAHBYAAAAAAAAkGAAIAAAAACwYACAAAMAAABAAAAAAQAAAEAQAAACAAAAUCAAAAIAAABQMAAAAgAAAFBQAAACAAAAUGAAAAIAAABQgAAAAgAAAFCQAAACAAAAULAAAAIAAABQwAAAAAAAAGDwAAACAAAQUSAAAAIAABBRQAAAAgAAIFGAAAACAAAgUcAAAAIAADBSgAAAAgAAQFMAAAAAAAEAYAAAEAAAAPBgCAAAAAAA4GAEAAAAAADQYAIABBgBcLhwIBAAEBBQAAAAAAAAUAAAAAAAAGBD0AAAAAAAkF/QEAAAAADwX9fwAAAAAVBf3/HwAAAAMFBQAAAAAABwR9AAAAAAAMBf0PAAAAABIF/f8DAAAAFwX9/38AAAAFBR0AAAAAAAgE/QAAAAAADgX9PwAAAAAUBf3/DwAAAAIFAQAAABAABwR9AAAAAAALBf0HAAAAABEF/f8BAAAAFgX9/z8AAAAEBQ0AAAAQAAgE/QAAAAAADQX9HwAAAAATBf3/BwAAAAEFAQAAABAABgQ9AAAAAAAKBf0DAAAAABAF/f8AAAAAHAX9//8PAAAbBf3//wcAABoF/f//AwAAGQX9//8BAAAYBf3//wBBkBkLhgQBAAEBBgAAAAAAAAYDAAAAAAAABAQAAAAgAAAFBQAAAAAAAAUGAAAAAAAABQgAAAAAAAAFCQAAAAAAAAULAAAAAAAABg0AAAAAAAAGEAAAAAAAAAYTAAAAAAAABhYAAAAAAAAGGQAAAAAAAAYcAAAAAAAABh8AAAAAAAAGIgAAAAAAAQYlAAAAAAABBikAAAAAAAIGLwAAAAAAAwY7AAAAAAAEBlMAAAAAAAcGgwAAAAAACQYDAgAAEAAABAQAAAAAAAAEBQAAACAAAAUGAAAAAAAABQcAAAAgAAAFCQAAAAAAAAUKAAAAAAAABgwAAAAAAAAGDwAAAAAAAAYSAAAAAAAABhUAAAAAAAAGGAAAAAAAAAYbAAAAAAAABh4AAAAAAAAGIQAAAAAAAQYjAAAAAAABBicAAAAAAAIGKwAAAAAAAwYzAAAAAAAEBkMAAAAAAAUGYwAAAAAACAYDAQAAIAAABAQAAAAwAAAEBAAAABAAAAQFAAAAIAAABQcAAAAgAAAFCAAAACAAAAUKAAAAIAAABQsAAAAAAAAGDgAAAAAAAAYRAAAAAAAABhQAAAAAAAAGFwAAAAAAAAYaAAAAAAAABh0AAAAAAAAGIAAAAAAAEAYDAAEAAAAPBgOAAAAAAA4GA0AAAAAADQYDIAAAAAAMBgMQAAAAAAsGAwgAAAAACgYDBABBpB0L2QEBAAAAAwAAAAcAAAAPAAAAHwAAAD8AAAB/AAAA/wAAAP8BAAD/AwAA/wcAAP8PAAD/HwAA/z8AAP9/AAD//wAA//8BAP//AwD//wcA//8PAP//HwD//z8A//9/AP///wD///8B////A////wf///8P////H////z////9/AAAAAAEAAAACAAAABAAAAAAAAAACAAAABAAAAAgAAAAAAAAAAQAAAAIAAAABAAAABAAAAAQAAAAEAAAABAAAAAgAAAAIAAAACAAAAAcAAAAIAAAACQAAAAoAAAALAEGgIAsDwBBQ",$1="display-p3",tx="display-p3-linear",Oa=new WeakMap;let Ga=0,Ha;class Sn extends ul{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new H1,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){const t=new Fa(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);const e=t.loadAsync("basis_transcoder.js"),n=new Fa(this.manager);n.setPath(this.transcoderPath),n.setResponseType("arraybuffer"),n.setWithCredentials(this.withCredentials);const i=n.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([e,i]).then(([r,o])=>{const a=Sn.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(Sn.EngineFormat),"let _EngineType = "+JSON.stringify(Sn.EngineType),"let _TranscoderFormat = "+JSON.stringify(Sn.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(Sn.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{const l=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),l})}),Ga>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Ga++}return this.transcoderPending}load(t,e,n,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const r=new Fa(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(t,o=>{this.parse(o,e,i)},n,i)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Oa.has(t))return Oa.get(t).promise.then(e).catch(n);this._createTexture(t).then(i=>e?e(i):null).catch(n)}_createTextureFrom(t,e){const{type:n,error:i,data:{faces:r,width:o,height:a,format:c,type:l,dfdFlags:h}}=t;if(n==="error")return Promise.reject(i);let f;if(e.faceCount===6)f=new Vg(r,c,l);else{const d=r[0].mipmaps;f=e.layerCount>1?new Hg(d,o,a,e.layerCount,c,l):new Ko(d,o,a,c,l)}return f.minFilter=r[0].mipmaps.length===1?yn:Wn,f.magFilter=yn,f.generateMipmaps=!1,f.needsUpdate=!0,f.colorSpace=gf(e),f.premultiplyAlpha=!!(h&W1),f}async _createTexture(t,e={}){const n=j1(new Uint8Array(t)),i=n.vkFormat===Al&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===J1||i&&!this.workerConfig.astcHDRSupported))return nx(n);const o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,n));return Oa.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Ga--,this}}Sn.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};Sn.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};Sn.EngineFormat={RGBAFormat:qe,RGBA_ASTC_4x4_Format:wr,RGB_BPTC_UNSIGNED_Format:Lo,RGBA_BPTC_Format:mr,RGBA_ETC2_EAC_Format:Do,RGBA_PVRTC_4BPPV1_Format:Bo,RGBA_S3TC_DXT5_Format:pr,RGB_ETC1_Format:To,RGB_ETC2_Format:Ro,RGB_PVRTC_4BPPV1_Format:bo,RGBA_S3TC_DXT1_Format:dr};Sn.EngineType={UnsignedByteType:Oe,HalfFloatType:Fn,FloatType:hn};Sn.BasisWorker=function(){let s,t,e;const n=_EngineFormat,i=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(A){const g=A.data;switch(g.type){case"init":s=g.config,a(g.transcoderBinary);break;case"transcode":t.then(()=>{try{const{faces:p,buffers:m,width:x,height:M,hasAlpha:v,format:w,type:E,dfdFlags:C}=c(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:p,width:x,height:M,hasAlpha:v,format:w,type:E,dfdFlags:C}},m)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function a(A){t=new Promise(g=>{e={wasmBinary:A,onRuntimeInitialized:g},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(A){const g=new e.KTX2File(new Uint8Array(A));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let m;if(g.isUASTC())m=o.UASTC;else if(g.isETC1S())m=o.ETC1S;else if(g.isHDR())m=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const x=g.getWidth(),M=g.getHeight(),v=g.getLayers()||1,w=g.getLevels(),E=g.getFaces(),C=g.getHasAlpha(),S=g.getDFDFlags(),{transcoderFormat:_,engineFormat:y,engineType:B}=f(m,x,M,C);if(!x||!M||!w)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");const I=[],R=[];for(let k=0;k<E;k++){const Q=[];for(let P=0;P<w;P++){const z=[];let T,q;for(let nt=0;nt<v;nt++){const K=g.getImageLevelInfo(P,nt,k);k===0&&P===0&&nt===0&&(K.origWidth%4!==0||K.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),w>1?(T=K.origWidth,q=K.origHeight):(T=K.width,q=K.height);let et=new Uint8Array(g.getImageTranscodedSizeInBytes(P,nt,0,_));const W=g.transcodeImage(et,P,nt,k,_,0,-1,-1);if(B===i.HalfFloatType&&(et=new Uint16Array(et.buffer,et.byteOffset,et.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!W)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");z.push(et)}const j=u(z);Q.push({data:j,width:T,height:q}),R.push(j.buffer)}I.push({mipmaps:Q,width:x,height:M,format:y,type:B})}return p(),{faces:I,buffers:R,width:x,height:M,hasAlpha:C,dfdFlags:S,format:y,type:B}}const l=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[o.ETC1S]:l.filter(A=>A.basisFormat.includes(o.ETC1S)).sort((A,g)=>A.priorityUASTC-g.priorityUASTC),[o.UASTC]:l.filter(A=>A.basisFormat.includes(o.UASTC)).sort((A,g)=>A.priorityUASTC-g.priorityUASTC),[o.UASTC_HDR]:l.filter(A=>A.basisFormat.includes(o.UASTC_HDR)).sort((A,g)=>A.priorityHDR-g.priorityHDR)};function f(A,g,p,m){const x=h[A];for(let M=0;M<x.length;M++){const v=x[M];if(v.if&&!s[v.if]||!v.basisFormat.includes(A)||m&&v.transcoderFormat.length<2||v.needsPowerOfTwo&&!(d(g)&&d(p)))continue;const w=v.transcoderFormat[m?1:0],E=v.engineFormat[m?1:0],C=v.engineType[0];return{transcoderFormat:w,engineFormat:E,engineType:C}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function d(A){return A<=2?!0:(A&A-1)===0&&A!==0}function u(A){if(A.length===1)return A[0];let g=0;for(let x=0;x<A.length;x++){const M=A[x];g+=M.byteLength}const p=new Uint8Array(g);let m=0;for(let x=0;x<A.length;x++){const M=A[x];p.set(M,m),m+=M.byteLength}return p}};const ex=new Set([qe,Hi,_i]),Va={[df]:qe,[uf]:qe,[af]:qe,[cf]:qe,[Af]:Hi,[hf]:Hi,[rf]:Hi,[of]:Hi,[ff]:_i,[lf]:_i,[sf]:_i,[nf]:_i,[Al]:wr,[mf]:Cr,[pf]:Cr},Wa={[df]:hn,[uf]:Fn,[af]:Oe,[cf]:Oe,[Af]:hn,[hf]:Fn,[rf]:Oe,[of]:Oe,[ff]:hn,[lf]:Fn,[sf]:Oe,[nf]:Oe,[Al]:Fn,[mf]:Oe,[pf]:Oe};async function nx(s){const{vkFormat:t}=s;if(Va[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let e;s.supercompressionScheme===kh&&(Ha||(Ha=new Promise(async r=>{const o=new Z1;await o.init(),r(o)})),e=await Ha);const n=[];for(let r=0;r<s.levels.length;r++){const o=Math.max(1,s.pixelWidth>>r),a=Math.max(1,s.pixelHeight>>r),c=s.pixelDepth?Math.max(1,s.pixelDepth>>r):0,l=s.levels[r];let h;if(s.supercompressionScheme===V1)h=l.levelData;else if(s.supercompressionScheme===kh)h=e.decode(l.levelData,l.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;Wa[t]===hn?f=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):Wa[t]===Fn?f=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=h,n.push({data:f,width:o,height:a,depth:c})}let i;if(ex.has(Va[t]))i=s.pixelDepth===0?new rl(n[0].data,s.pixelWidth,s.pixelHeight):new bu(n[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");i=new Ko(n,s.pixelWidth,s.pixelHeight)}return i.mipmaps=n,i.type=Wa[t],i.format=Va[t],i.colorSpace=gf(s),i.needsUpdate=!0,Promise.resolve(i)}function gf(s){const t=s.dataFormatDescriptor[0];return t.colorPrimaries===X1?t.transferFunction===zh?we:es:t.colorPrimaries===Y1?t.transferFunction===zh?$1:tx:(t.colorPrimaries===q1||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Pn)}function ix(s){return new Worker(""+new URL("buildings.worker-B3dfI0Xm.js",import.meta.url).href,{type:"module",name:s?.name})}const xf=new tl(new Uint8Array([128,128,128,255]),1,1,1);xf.needsUpdate=!0;const Hh=[0,.2,0,.32,.32,.4,.1,.12,.35,.1,.45],oi={uNight:{value:0},uWet:{value:0},uTex:{value:0},uSignDir:{value:1},tSign:{value:null},tArr:{value:xf},uMean:{value:Hh.map(()=>new N(.5,.5,.5))},uHue:{value:Hh}};async function sx(s,t,e){try{const n=await(await fetch(`${s}tex/tex.json`)).json(),i=new Sn().setTranscoderPath(`${s}basis/`).detectSupport(t),r=await i.loadAsync(`${s}tex/walls_${e?512:1024}.ktx2`);return r.wrapS=r.wrapT=ks,r.anisotropy=e?2:4,r.colorSpace=we,r.needsUpdate=!0,i.dispose(),oi.uMean.value=n.means.map(o=>new N(o[0],o[1],o[2])),oi.tArr.value=r,oi.uTex.value=1,!0}catch(n){return console.warn("cephe dokuları yüklenemedi, düz renk kullanılıyor",n),!1}}const rx=`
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
      col = mix(vec3(lumi(col)), col, 0.74);                              // akşam ışığında turuncuya patlamasın: mat kiremit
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
  bool bal = mod(st, 2.0) >= 1.0, shop = mod(floor(st / 4.0), 2.0) >= 1.0, res = mod(floor(st / 8.0), 2.0) >= 1.0, wood = mod(floor(st / 16.0), 2.0) >= 1.0, tower = st >= 32.0;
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
  if (tower) {                                                           // ofis kulesi: kat boyu cam, ince kayıtlar, kat döşemesi bantları
    float mw = el / max(1.0, floor(el / 1.5 + 0.5)), mx = fract(u / mw) * mw, my = fy * fh, k = h1(floor(u / mw) * 3.1 + f * 7.7 + seed);
    vec3 gl = mix(vec3(0.05, 0.075, 0.10), vec3(0.22, 0.29, 0.37), 0.25 + 0.5 * fract(k * 7.0) * nearF + 0.25 * clamp(v / wh, 0.0, 1.0));
    float pane = boxm(my, 0.62, fh - 0.06, pe) * boxm(mx, 0.05, mw - 0.05, pe); if (v > wh - 1.2) pane = 0.0;
    vec3 tc = mix(col * 0.9, gl, pane), ta = mix(col * 0.9, vec3(0.15, 0.20, 0.26), 0.74);
    if (uNight > 0.01) gEmis += vec3(1.0, 0.86, 0.66) * 0.55 * step(k, 0.34) * pane * uNight * (1.0 - fade * 0.6);
    return mix(tc, ta, smoothstep(0.3, 0.9, px));
  }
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
}`,ox=["BAKKAL","ECZANE","KAFE","LOKANTA","BERBER","FIRIN","MARKET","KUAFÖR","ÇAY EVİ","KİTABEVİ","TERZİ","MANAV","KASAP","BÜFE","HALI KİLİM","ANTİKA","DÖNERCİ","TATLICI","ÇİÇEKÇİ","KIRTASİYE","NALBUR","KUYUMCU","BÖREKÇİ","PASTANE","TUHAFİYE","ÇANTACI","AYAKKABI","OPTİK","EMLAK","KEBAP","BALIKÇI","SAATÇİ"];function ax(s){const t=s?256:512,e=s?32:64,n=document.createElement("canvas");n.width=t,n.height=e*32;const i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,n.width,n.height),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",ox.forEach((o,a)=>{i.font=`bold ${e*(a%3===0?.66:.6)}px ${a%4===1?'Georgia, "Times New Roman", serif':'system-ui, "Segoe UI", Arial, sans-serif'}`,i.fillText(o,t/2,a*e+e*.54,t*.6)});const r=new pn(n);return r.wrapS=r.wrapT=Vn,r.anisotropy=4,r.generateMipmaps=!0,r.minFilter=Wn,r}function cx(){const s=new ae({vertexColors:!0});return oi.tSign.value||(oi.tSign.value=ax(matchMedia("(pointer: coarse)").matches)),s.onBeforeCompile=t=>{Object.assign(t.uniforms,oi),t.vertexShader=`attribute vec4 wa;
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
`+rx+`
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = facade(diffuseColor.rgb) * (1.0 - uWet * 0.2);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += gEmis;`)},s}class lx{constructor(t,e,n,i,r,o){this.CH=i,this.group=new me,this.mat=cx(),this.slots=new Map,this.reqId=0,this.inflight=0,this.colliders=new Map,this.onCollidersChanged=null,this.chunks=e.map((a,c)=>({ci:c,cx:(a[0]+.5)*i,cz:(a[1]+.5)*i})),this.w=new ix,this.w.postMessage({type:"init",buf:t,index:e,look:n,grid:r?.grid,gh:r?.gh,zones:o}),this.w.onmessage=a=>this.done(a.data),this.group.name="buildings"}done(t){this.inflight--;const e=this.slots.get(t.chunk);if(!e||e.pending!==t.id)return;e.pending=void 0,e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose());const n=new re;n.setAttribute("position",new se(t.pos,3)),n.setAttribute("normal",new se(t.nor,3)),n.setAttribute("color",new se(t.col,3)),n.setAttribute("wa",new se(t.wa,4)),n.setAttribute("wb",new se(t.wb,4)),n.computeBoundingSphere();const i=new kt(n,this.mat);i.matrixAutoUpdate=!1,i.castShadow=t.lod<2,i.receiveShadow=!0,this.group.add(i),e.mesh=i,e.lod=t.lod,t.lod<2&&(this.colliders.set(t.chunk,t.seg),this.onCollidersChanged?.())}update(t,e,n,i,r=0){const o=[];for(const c of this.chunks){const l=Math.max(0,Math.hypot(c.cx-t,c.cz-e)-this.CH*.71);l<i&&o.push([c.ci,l<r?0:l<n?1:2,l])}const a=new Set(o.map(c=>c[0]));for(const[c,l]of this.slots)a.has(c)||(l.mesh&&(this.group.remove(l.mesh),l.mesh.geometry.dispose()),this.slots.delete(c),this.colliders.delete(c)&&this.onCollidersChanged?.());o.sort((c,l)=>c[2]-l[2]);for(const[c,l]of o){if(this.inflight>=3)break;let h=this.slots.get(c);h&&(h.pending!==void 0?h.lod===l:h.lod===l&&h.mesh)||(h||(h={lod:l},this.slots.set(c,h)),h.lod=l,h.pending=++this.reqId,this.inflight++,l===2&&this.colliders.delete(c)&&this.onCollidersChanged?.(),this.w.postMessage({type:"build",id:h.pending,chunk:c,lod:l}))}}get busy(){return this.inflight>0}}function Yt(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new re;let l=0;for(let h=0;h<s.length;++h){const f=s[h];let d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in f.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const f=[];for(let d=0;d<s.length;++d){const u=s[d].index;for(let A=0;A<u.count;++A)f.push(u.getX(A)+h);h+=s[d].attributes.position.count}c.setIndex(f)}for(const h in r){const f=Vh(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,f)}for(const h in o){const f=o[h][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let d=0;d<f;++d){const u=[];for(let g=0;g<o[h].length;++g)u.push(o[h][g][d]);const A=Vh(u);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(A)}}return c}function Vh(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new se(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const f=c/e;for(let d=0,u=h.count;d<u;d++)for(let A=0;A<e;A++){const g=h.getComponent(d,A);a.setComponent(d+f,A,g)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function ko(s,t){s=s.toNonIndexed();const e=new Z(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new se(i,3)),s}const Wh=["#7d9a3c","#6c8c36","#8aa53e","#5d8733","#9aa33e","#b9a23a","#c98e30","#b5672c","#86a046","#6f9440","#a8b04a","#c7742b"].map(s=>new Z(s)),Mf={uNight:{value:0}};function qs(s=!0){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32),i=s?"255,190,110":"255,245,220";n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},0.45)`),n.addColorStop(1,`rgba(${i},0)`),e.fillStyle=n,e.fillRect(0,0,64,64);const r=new pn(t);return r.colorSpace=we,r}function qh(s){const t=[],e=(r,o,a)=>{const c=Math.sin(r*12.9898+o*78.233+a*37.719)*43758.5453;return c-Math.floor(c)},n=s?[[0,5.3,0,2.5],[1.5,4.7,.6,1.8],[-1.3,4.9,-.7,1.9],[.2,6.6,-.4,1.9],[-.4,4.6,1.5,1.6]]:[[0,5.2,0,2.8],[.9,6.3,.3,1.9]];for(const[r,o,a,c]of n){const l=new qi(c,s?1:0).toNonIndexed();l.deleteAttribute("uv");const h=l.attributes.position,f=l.attributes.normal,d=new Float32Array(h.count*3);for(let u=0;u<h.count;u++){let A=h.getX(u),g=h.getY(u)*.9,p=h.getZ(u);const m=1+(e(Math.round(A*20),Math.round(g*20),Math.round(p*20))-.5)*(s?.3:.16);A*=m,g*=m,p*=m,h.setXYZ(u,A+r,g+o,p+a);const x=Math.hypot(A,g,p)||1,M=A+r,v=g+o-5.2,w=p+a,E=Math.hypot(M,v,w)||1,C=A/x*.55+M/E*.45,S=g/x*.55+v/E*.45,_=p/x*.55+w/E*.45,y=Math.hypot(C,S,_)||1;f.setXYZ(u,C/y,S/y,_/y);const B=.55+.45*Math.min(1,Math.max(0,(g+o-3.2)/4.2))+(e(u,r,c)-.5)*.1;d[u*3]=d[u*3+1]=d[u*3+2]=B}l.setAttribute("color",new se(d,3)),t.push(l)}const i=r=>{const o=ko(r,"#3a2d25");return o.deleteAttribute("uv"),o};return t.push(i(new Gt(.16,.3,3.6,s?7:5).translate(0,1.8,0))),s&&(t.push(i(new Gt(.07,.13,2.2,5).translate(0,1.1,0).rotateZ(-.7).translate(.1,2.9,0))),t.push(i(new Gt(.07,.12,2,5).translate(0,1,0).rotateZ(.75).rotateY(1.9).translate(-.1,3.1,0)))),Yt(t)}function hx(){const s=[[.02,1],[.6,1.7],[.85,3.6],[.74,6.2],[.42,8.4],[.02,9.8]].map(([o,a])=>new pt(o,a)),t=new Dr(s,8).toNonIndexed();t.deleteAttribute("uv");const e=t.attributes.position,n=new Float32Array(e.count*3),i=new Z("#33502f");for(let o=0;o<e.count;o++){const a=.7+.45*(e.getY(o)/9.8);n[o*3]=i.r*a,n[o*3+1]=i.g*a,n[o*3+2]=i.b*a}t.setAttribute("color",new se(n,3));const r=ko(new Gt(.12,.18,1.3,5).translate(0,.65,0),"#4a3a2e");return r.deleteAttribute("uv"),Yt([t,r])}class ux{constructor(t,e,n,i,r,o=[]){this.lamps=e,this.G=n,this.maxTrees=i,this.maxLamps=r,this.group=new me,this.nearCap=260,this.last=new pt(1e9,1e9),this.cgrid=null;const a=new DataView(t);this.nTrees=t.byteLength/10,this.trees=new Float32Array(this.nTrees*4);for(let d=0;d<this.nTrees;d++)this.trees[d*4]=a.getFloat32(d*10,!0),this.trees[d*4+1]=a.getFloat32(d*10+4,!0),this.trees[d*4+2]=a.getUint8(d*10+8)/100,this.trees[d*4+3]=a.getUint8(d*10+9);const c=new ae({vertexColors:!0});this.treeMesh=new ue(qh(0),c,i),this.treeNear=new ue(qh(1),c,this.nearCap),this.pineMesh=new ue(hx(),c,Math.ceil(i/3));const l=ko(new Gt(.07,.1,7,5).translate(0,3.5,0),"#3b3d40"),h=ko(new jt(1.4,.08,.08).translate(.7,7,0),"#3b3d40");this.lampMesh=new ue(Yt([l,h]),c,r);const f=new ae({color:"#d8d4c8",emissive:"#ffcf86",emissiveIntensity:0});f.onBeforeCompile=d=>{d.uniforms.uNight=Mf.uNight,d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance = vec3(1.0, 0.82, 0.55) * uNight * 2.2;`)},this.bulbMesh=new ue(new jt(.5,.15,.3).translate(1.3,6.9,0),f,r),this.poolMat=new Ue({map:qs(),transparent:!0,blending:si,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12,fog:!0}),this.poolMesh=new ue(new Fe(16,16).rotateX(-Math.PI/2),this.poolMat,r),this.poolMesh.renderOrder=4,this.group.add(this.poolMesh),this.poolMesh.count=0,this.poolMesh.frustumCulled=!1;{const d=[];for(const g of e){const p=g[2]??0;d.push(g[0]+Math.cos(p)*1.3,n.H(g[0],g[1])+6.85,g[1]-Math.sin(p)*1.3)}d.push(...o);const u=new re;u.setAttribute("position",new Wt(d,3)),this.cityMat=new Vs({map:qs(),size:4.2,sizeAttenuation:!0,transparent:!0,opacity:0,blending:si,depthWrite:!1,fog:!1});const A=new Jo(u,this.cityMat);A.frustumCulled=!1,A.renderOrder=5,A.visible=!1,this.group.add(A),this.cityPts=A}for(const d of[this.treeMesh,this.treeNear,this.pineMesh,this.lampMesh,this.bulbMesh])d.count=0,d.castShadow=d!==this.bulbMesh,d.frustumCulled=!1,this.group.add(d)}query(t,e,n){if(!this.cgrid){this.cgrid=new Map;const o=(a,c,l)=>{const h=Math.floor(a/10)*100003+Math.floor(c/10);let f=this.cgrid.get(h);f||this.cgrid.set(h,f=[]),f.push(l)};for(let a=0;a<this.nTrees;a++)o(this.trees[a*4],this.trees[a*4+1],a);this.lamps.forEach((a,c)=>o(a[0],a[1],-(c+1)))}const i=Math.floor(t/10),r=Math.floor(e/10);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=this.cgrid.get((i+o)*100003+r+a);if(c)for(const l of c)if(l>=0){const h=this.trees[l*4],f=this.trees[l*4+1];Math.abs(h-t)<7&&Math.abs(f-e)<7&&n.push({x:h,z:f,r:.26*Math.max(.6,Math.min(1.6,this.trees[l*4+2]||1)),solid:!0,slow:0,dmg:0})}else{const h=this.lamps[-l-1];Math.abs(h[0]-t)<7&&Math.abs(h[1]-e)<7&&n.push({x:h[0],z:h[1],r:.14,solid:!0,slow:0,dmg:0})}}}night(t){this.poolMat.opacity=t*.6,this.poolMesh.visible=t>.05,this.cityMat.opacity=t,this.cityPts.visible=t>.05}update(t,e,n,i){if(this.last.distanceTo(new pt(t,e))<60)return;this.last.set(t,e);const r=new ee,o=new tn,a=new N,c=new N,l=new N(0,1,0);let h=0,f=0,d=0;const u=this.trees,A=22500,g=n*n,p=[];for(let v=0;v<this.nTrees;v++){if(u[v*4+3]%3===2)continue;const w=u[v*4]-t,E=u[v*4+1]-e,C=w*w+E*E;C<A&&p.push(C)}p.sort((v,w)=>v-w);const m=p.length>this.nearCap?p[this.nearCap-1]:A;for(let v=0;v<this.nTrees;v++){const w=u[v*4],E=u[v*4+1],C=w-t,S=E-e;if(C*C+S*S>g)continue;const _=Math.max(.6,Math.min(1.6,u[v*4+2]||1)),y=u[v*4+3]%3===2;o.setFromAxisAngle(l,v*2.399%6.283),a.setScalar(_),c.set(w,this.G.H(w,E)-.2,E),r.compose(c,o,a);const B=Wh[(v*7+(v>>3))%Wh.length];y?f<this.pineMesh.instanceMatrix.count&&this.pineMesh.setMatrixAt(f++,r):C*C+S*S<=m&&d<this.nearCap?(this.treeNear.setColorAt(d,B),this.treeNear.setMatrixAt(d++,r)):h<this.treeMesh.instanceMatrix.count&&(this.treeMesh.setColorAt(h,B),this.treeMesh.setMatrixAt(h++,r))}this.treeMesh.count=h,this.pineMesh.count=f,this.treeNear.count=d,this.treeNear.instanceMatrix.needsUpdate=!0,this.treeNear.instanceColor&&(this.treeNear.instanceColor.needsUpdate=!0);let x=0;const M=i*i;for(const v of this.lamps){const w=v[0]-t,E=v[1]-e;if(w*w+E*E>M||x>=this.maxLamps)continue;o.setFromAxisAngle(l,v[2]??0),a.setScalar(1),c.set(v[0],this.G.H(v[0],v[1])-.1,v[1]),r.compose(c,o,a),this.lampMesh.setMatrixAt(x,r),this.bulbMesh.setMatrixAt(x,r);const C=v[0]+Math.cos(v[2]??0)*1.6,S=v[1]-Math.sin(v[2]??0)*1.6;c.set(C,this.G.H(C,S)+.25,S),r.compose(c,o,a),this.poolMesh.setMatrixAt(x,r),x++}this.lampMesh.count=this.bulbMesh.count=this.poolMesh.count=x,this.poolMesh.instanceMatrix.needsUpdate=!0;for(const v of[this.treeMesh,this.pineMesh,this.lampMesh,this.bulbMesh])v.instanceMatrix.needsUpdate=!0;this.treeMesh.instanceColor&&(this.treeMesh.instanceColor.needsUpdate=!0)}}const Lr={value:0},fx={acik:"Açık",bulutlu:"Bulutlu",yagmur:"Yağmur",sis:"Sis"},Is=s=>new Z(s),Ss={day:{top:Is("#b9b6d6"),hor:Is("#efc2a8")},set:{top:Is("#a99cc4"),hor:Is("#f0946a")},night:{top:Is("#060a1c"),hor:Is("#1b2346")}};class Ax{constructor(t,e,n,i){if(this.scene=t,this.shadows=e,this.farFog=n,this.hour=14,this.timeScale=1/300,this.weather="acik",this.night=0,this.wet=0,this.rainAmt=0,this.fogAmt=0,this.sunDir=new N,this.snapV=new N,this.snapR=new N,this.snapU=new N,this.fog=new sl(14082794,200,n),t.fog=this.fog,this.hemi=new b1(14674160,9076070,1.2),t.add(this.hemi),this.sun=new P1(16773596,2.4),e){this.sun.castShadow=!0;const l=this.sun.shadow;l.mapSize.set(i?1024:2048,i?1024:2048);const h=l.camera;h.left=-90,h.right=90,h.top=90,h.bottom=-90,h.near=1,h.far=600,l.bias=-.0015,l.normalBias=.9}t.add(this.sun,this.sun.target),this.skyMat=new Xn({side:$e,depthWrite:!1,fog:!1,uniforms:{top:{value:new Z},hor:{value:new Z},sunDir:{value:new N},moonDir:{value:new N(.42,.6,.68).normalize()},night:{value:0},cloud:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 moonDir; uniform float night; uniform float cloud; varying vec3 vD;
        void main(){ float h = clamp(vD.y, -0.1, 1.0); vec3 c = mix(hor, top, smoothstep(0.0, 0.6, h));
          float s = max(dot(normalize(vD), sunDir), 0.0); c += vec3(1.0, 0.85, 0.6) * (pow(s, 600.0) * 3.0 + pow(s, 12.0) * 0.25) * (1.0 - night) * (1.0 - cloud * 0.85);
          c = mix(c, vec3(dot(c, vec3(0.33))) * 0.95, cloud * 0.55);
          float mo = max(dot(normalize(vD), moonDir), 0.0); // ay: parlak teker + hale
          c += vec3(0.86, 0.9, 1.0) * (smoothstep(0.99955, 0.9997, mo) * 1.6 + pow(mo, 500.0) * 0.35 + pow(mo, 30.0) * 0.06) * night * (1.0 - cloud * 0.8);
          c += vec3(0.5, 0.3, 0.14) * night * 0.5 * exp(-max(vD.y, 0.0) * 8.0); // ufukta şehir ışığı
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}),this.sky=new kt(new ye(5e3,24,12),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky);const r=[];for(let l=0;l<900;l++){const h=Math.random()*2-1,f=Math.random()*Math.PI*2,d=Math.sqrt(1-h*h);h<.05||r.push(d*Math.cos(f)*4500,Math.abs(h)*4500,d*Math.sin(f)*4500)}const o=new re;o.setAttribute("position",new Wt(r,3)),this.stars=new Jo(o,new Vs({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),this.stars.frustumCulled=!1,t.add(this.stars);const a=new Xn({transparent:!0,depthWrite:!1,fog:!1,uniforms:{t:{value:0},amt:{value:.25},col:{value:new Z(1,1,1)}},vertexShader:"varying vec2 vU; varying float vF; void main(){ vU = position.xz; vec4 w = modelMatrix * vec4(position,1.0); vF = 1.0 - smoothstep(1500.0, 4000.0, length(position.xz)); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float t; uniform float amt; uniform vec3 col; varying vec2 vU; varying float vF;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        void main(){ vec2 p = vU * 0.0012 + vec2(t * 0.004, t * 0.002); float v = n(p)*0.5 + n(p*2.1)*0.3 + n(p*4.3)*0.2; float a = smoothstep(1.0 - amt, 1.0 - amt + 0.25, v) * vF; gl_FragColor = vec4(col, a * 0.9);
          #include <colorspace_fragment>
        }`});this.clouds=new kt(new Fe(9e3,9e3).rotateX(-Math.PI/2),a),this.clouds.position.y=600,this.clouds.frustumCulled=!1,this.clouds.renderOrder=-5,t.add(this.clouds),this.rainN=i?700:1800,this.rainPos=new Float32Array(this.rainN*6);for(let l=0;l<this.rainN;l++)this.respawnDrop(l,new N,!0);const c=new re;c.setAttribute("position",new se(this.rainPos,3)),this.rain=new Gg(c,new Vu({color:11187392,transparent:!0,opacity:.45,fog:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,t.add(this.rain)}respawnDrop(t,e,n){const i=e.x+(Math.random()-.5)*70,r=e.z+(Math.random()-.5)*70,o=e.y+(n?Math.random()*40-10:30),a=this.rainPos;a[t*6]=i,a[t*6+1]=o,a[t*6+2]=r,a[t*6+3]=i+.08,a[t*6+4]=o-.9,a[t*6+5]=r+.05}setWeather(t){this.weather=t}update(t,e,n){this.hour=(this.hour+t*this.timeScale)%24;const i=this.hour,r=ln.clamp((i-7.2)/11.6,0,1),o=ln.degToRad(Math.max(2,50*Math.sin(Math.PI*r))),a=ln.degToRad(105+150*r);this.sunDir.set(Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)).normalize();const c=1-Math.min(1,Math.sin(o)/.5);this.night=Math.max(ln.smoothstep(i,18.2,19.6),1-ln.smoothstep(i,5.8,7.2));const l=c*(1-this.night),h={acik:[0,0,.18],bulutlu:[0,.15,.7],yagmur:[1,.25,.9],sis:[0,1,.5]}[this.weather],f=Math.min(1,t*.4);this.rainAmt+=(h[0]-this.rainAmt)*f,this.fogAmt+=(h[1]-this.fogAmt)*f;const d=this.weather==="acik"?.18:this.weather==="sis"?.5:this.weather==="bulutlu"?.7:.9,u=this.clouds.material;u.uniforms.amt.value+=(d-u.uniforms.amt.value)*f,u.uniforms.t.value+=t;const A=u.uniforms.amt.value;this.wet+=((this.weather==="yagmur"?1:0)-this.wet)*Math.min(1,t*(this.weather==="yagmur"?.15:.03));const g=Ss.day.top.clone().lerp(Ss.set.top,l*.7).lerp(Ss.night.top,this.night),p=Ss.day.hor.clone().lerp(Ss.set.hor,l*.8).lerp(Ss.night.hor,this.night),m=new Z(10134443).multiplyScalar(1-this.night*.85);g.lerp(m,Math.max(0,A-.2)*.7),p.lerp(m.clone().multiplyScalar(1.1),Math.max(0,A-.2)*.6),this.fogAmt>.01&&(p.lerp(new Z(12896459).multiplyScalar(1-this.night*.8),this.fogAmt*.8),g.lerp(p,this.fogAmt*.6)),this.skyMat.uniforms.top.value.copy(g),this.skyMat.uniforms.hor.value.copy(p),this.skyMat.uniforms.sunDir.value.copy(this.sunDir),this.skyMat.uniforms.night.value=this.night,this.skyMat.uniforms.cloud.value=Math.max(0,A-.2),u.uniforms.col.value.copy(p).lerp(new Z(1,1,1),.5*(1-this.night)).multiplyScalar(1-A*.25),this.fog.color.set("#a49ca2").lerp(new Z("#e0a07f"),c*.6*(1-this.night)).lerp(new Z("#252c48"),this.night).lerp(p,Math.max(this.fogAmt,Math.max(0,A-.4))),this.fog.near=ln.lerp(60,15,this.fogAmt)*(1-this.rainAmt*.4),this.fog.far=ln.lerp(this.farFog,260,this.fogAmt)*(1-this.rainAmt*.35),this.stars.material.opacity=this.night*(1-A);const x=1-Math.max(0,A-.3)*.75,M=this.night;this.sun.color.set("#ffcf90").lerp(new Z("#ff9a50"),c*.55),this.sun.intensity=(5.5-c*1.6)*(1-.8*M)*x,this.hemi.color.set("#b0a8b8").lerp(new Z("#d0a585"),c*.6).lerp(new Z("#5565a0"),M),this.hemi.groundColor.set("#7a6a5c").lerp(new Z("#9a7458"),c*.6).lerp(new Z("#2c3454"),M),this.hemi.intensity=(1.12+c*.15)*(1-.15*M)*(1+(1-x)*.5),M>.5&&this.sun.color.lerp(new Z("#8fa6d8"),(M-.5)*2);const v=this.sunDir.clone().lerp(this.skyMat.uniforms.moonDir.value,ln.smoothstep(M,.35,.9)).normalize(),w=this.snapV.copy(n);if(this.shadows){const E=180/this.sun.shadow.mapSize.x,C=this.snapR.set(v.z,0,-v.x).normalize(),S=this.snapU.crossVectors(v,C).normalize(),_=w.dot(C),y=w.dot(S),B=w.dot(v);w.set(0,0,0).addScaledVector(C,Math.round(_/E)*E).addScaledVector(S,Math.round(y/E)*E).addScaledVector(v,B)}if(this.sun.position.copy(w).addScaledVector(v,300),this.sun.target.position.copy(w),this.sky.position.copy(e),this.stars.position.copy(e),this.clouds.position.set(e.x,600,e.z),oi.uNight.value=ln.smoothstep(this.night+(this.weather==="yagmur"||this.weather==="sis"?.15:0),.25,.8),oi.uWet.value=this.wet,Mf.uNight.value=Lr.value=oi.uNight.value,this.rain.visible=this.rainAmt>.05,this.rain.visible){const E=this.rainPos,C=t*26,S=Math.floor(this.rainN*this.rainAmt);for(let _=0;_<this.rainN;_++){if(_>=S){E[_*6+1]=E[_*6+4]=-999;continue}E[_*6+1]-=C,E[_*6+4]-=C,E[_*6]+=t*1.5,E[_*6+3]+=t*1.5,(E[_*6+1]<e.y-15||Math.abs(E[_*6]-e.x)>40||Math.abs(E[_*6+2]-e.z)>40)&&this.respawnDrop(_,e,E[_*6+1]<-900)}this.rain.geometry.attributes.position.needsUpdate=!0}}hourText(){const t=Math.floor(this.hour),e=Math.floor((this.hour-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}}class dx{constructor(t,e,n,i,r,o){this.wheelEl=t,this.c={throttle:0,brake:0,steer:0,handbrake:!1,horn:!1},this.keys=new Set,this.touchSteer=0,this.steerId=null,this.steerX0=0,this.gas=!1,this.brk=!1,this.hb=!1,this.hornT=!1,this.touch=!1,this.kSteer=0,this.tSm=0,this.onKey=null,addEventListener("keydown",h=>{if(["INPUT","TEXTAREA"].includes(h.target?.tagName))return;const f=h.key.toLowerCase();this.keys.has(f)||this.onKey?.(f),this.keys.add(f),["arrowup","arrowdown","arrowleft","arrowright"," "].includes(f)&&h.preventDefault()}),addEventListener("keyup",h=>this.keys.delete(h.key.toLowerCase())),addEventListener("blur",()=>this.keys.clear());const a=()=>Math.min(innerWidth*.22,130);e.addEventListener("pointerdown",h=>{this.touch=!0,this.steerId=h.pointerId,this.steerX0=h.clientX,e.setPointerCapture(h.pointerId),this.touchSteer=0,h.preventDefault()}),e.addEventListener("pointermove",h=>{h.pointerId===this.steerId&&(this.touchSteer=Math.max(-1,Math.min(1,(h.clientX-this.steerX0)/a())))});const c=h=>{h.pointerId===this.steerId&&(this.steerId=null,this.touchSteer=0)};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c);const l=(h,f)=>{h.addEventListener("pointerdown",u=>{this.touch=!0,f(!0),h.classList.add("on"),h.setPointerCapture(u.pointerId),u.preventDefault()});const d=()=>{f(!1),h.classList.remove("on")};h.addEventListener("pointerup",d),h.addEventListener("pointercancel",d),h.addEventListener("lostpointercapture",d)};l(n,h=>this.gas=h),l(i,h=>this.brk=h),l(r,h=>this.hb=h),l(o,h=>this.hornT=h)}has(...t){return t.some(e=>this.keys.has(e))}update(t){const e=this.c,n=(this.has("d","arrowright")?1:0)-(this.has("a","arrowleft")?1:0);n!==0?this.kSteer+=(n-this.kSteer)*Math.min(1,t*(n*this.kSteer<0?12:8)):this.kSteer+=(0-this.kSteer)*Math.min(1,t*12);const i=Math.sign(this.touchSteer)*Math.pow(Math.abs(this.touchSteer),1.35);this.tSm+=(i-this.tSm)*Math.min(1,t*16);let r=this.steerId!==null?this.tSm:this.kSteer;this.steerId===null&&(this.tSm=0);let o=this.has("w","arrowup")||this.gas?1:0,a=this.has("s","arrowdown")||this.brk?1:0,c=this.has(" ")||this.hb;const l=navigator.getGamepads?[...navigator.getGamepads()].find(h=>h):null;if(l){const h=l.axes[0]??0;Math.abs(h)>.12&&(r=h),o=Math.max(o,l.buttons[7]?.value??0),a=Math.max(a,l.buttons[6]?.value??0),c=c||!!l.buttons[0]?.pressed}e.steer=r,e.throttle=o,e.brake=a,e.handbrake=c,e.horn=this.has("h")||this.hornT,this.wheelEl.style.transform=`rotate(${r*120}deg)`}}const px="drv2_notes",Gc="notes";function mx(){return new Promise((s,t)=>{const e=indexedDB.open(px,1);e.onupgradeneeded=()=>e.result.createObjectStore(Gc,{keyPath:"id"}),e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error)})}async function wo(s,t){const e=await mx();return new Promise((n,i)=>{const r=e.transaction(Gc,s),o=t(r.objectStore(Gc));o.onsuccess=()=>n(o.result),o.onerror=()=>i(o.error)})}const Xh=()=>wo("readonly",s=>s.getAll()).catch(()=>[]),Ei=s=>s.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),wi=s=>String(s).padStart(2,"0"),qa=(s=new Date)=>`${s.getFullYear()}-${wi(s.getMonth()+1)}-${wi(s.getDate())} ${wi(s.getHours())}:${wi(s.getMinutes())}`;class gx{constructor(t,e,n){this.grab=t,this.info=e,this.toast=n,this.count=0,this.pending=null,this.open=!1;const i=document.getElementById("top");this.btn=document.createElement("button"),this.btn.id="b-note",this.btn.type="button",this.btn.title="Not al: o anın ekran görüntüsü + konum (N). Basılı tut: notlar",this.btn.innerHTML='📝<span id="note-n"></span>',i.insertBefore(this.btn,i.firstChild.nextSibling);let r=0;this.btn.addEventListener("pointerdown",()=>{r=window.setTimeout(()=>{r=-1,this.showList()},550)}),this.btn.addEventListener("pointerup",()=>{r>0&&(clearTimeout(r),this.take()),r=0}),this.btn.addEventListener("pointerleave",()=>{r>0&&clearTimeout(r),r=0}),this.btn.addEventListener("contextmenu",o=>{o.preventDefault()}),this.el=document.createElement("div"),this.el.id="notes",this.el.hidden=!0,document.body.appendChild(this.el);for(const o of["keydown","keyup","pointerdown","touchstart"])this.el.addEventListener(o,a=>a.stopPropagation());this.refresh()}async refresh(){this.count=(await Xh()).length;const t=document.getElementById("note-n");t.textContent=this.count?String(this.count):""}take(){if(this.open)return;let t="";try{t=this.grab()}catch{}this.pending={img:t,info:this.info(),screen:`${innerWidth}×${innerHeight}`};const e=this.pending.info;this.open=!0,this.el.hidden=!1,this.el.innerHTML=`<div class="nbox"><div class="nhead">Not <small>${Ei(e.street||"")} · ${e.hourText}</small></div>
      ${t?`<img class="nshot" src="${t}" alt="">`:'<div class="nshot none">Ekran görüntüsü alınamadı</div>'}
      <textarea id="ntext" rows="3" placeholder="Ne yanlış? (örn. bina yolun ortasında, tabela ters, araba takıldı)"></textarea>
      <div class="nrow"><button id="nsave" class="pri">Kaydet</button><button id="ncancel">Vazgeç</button><button id="nlist">Notlar (${this.count})</button></div></div>`;const n=this.el.querySelector("#ntext");setTimeout(()=>n.focus(),50),this.el.querySelector("#nsave").onclick=()=>{this.save(n.value)},this.el.querySelector("#ncancel").onclick=()=>this.close(),this.el.querySelector("#nlist").onclick=()=>{this.showList()},n.onkeydown=i=>{i.key==="Enter"&&!i.shiftKey&&(i.preventDefault(),this.save(n.value)),i.key==="Escape"&&this.close()}}async save(t){if(!this.pending)return;const e=this.pending,n={id:Date.now(),text:t.trim()||"(yazı yok)",when:qa(),img:e.img,screen:e.screen,device:navigator.userAgent.replace(/\s*\(.*?\)\s*/g," ").slice(0,80),...e.info};try{await wo("readwrite",i=>i.put(n))}catch{this.toast("Not kaydedilemedi");return}this.close(),await this.refresh(),this.toast(`Not kaydedildi (${this.count})`,1100)}close(){this.open=!1,this.el.hidden=!0,this.el.innerHTML="",this.pending=null}async showList(){const t=(await Xh()).sort((e,n)=>e.id-n.id);this.open=!0,this.el.hidden=!1,this.el.innerHTML=`<div class="nbox wide"><div class="nhead">Notlar <small>${t.length} not · bu cihazda saklı</small></div>
      <div class="nlist">${t.length?t.map((e,n)=>`<div class="nitem"><b>${n+1}</b>${e.img?`<img src="${e.img}" alt="">`:""}<div><div>${Ei(e.text)}</div><small>${Ei(e.street||"—")} · saat ${e.hourText} · ${e.when}</small></div><button data-del="${e.id}" title="Sil">✕</button></div>`).join(""):'<p class="nempty">Henüz not yok. Oynarken 📝 düğmesine bas.</p>'}</div>
      <div class="nrow"><button id="nshare" class="pri" ${t.length?"":"disabled"}>Paylaş / indir</button><button id="nclear" ${t.length?"":"disabled"}>Hepsini sil</button><button id="nclose">Kapat</button></div>
      <p class="nhint">“Paylaş / indir” bütün notları resimleriyle tek bir dosyada toplar. O dosyayı sohbete ekle.</p></div>`,this.el.querySelectorAll("[data-del]").forEach(e=>e.onclick=async()=>{await wo("readwrite",n=>n.delete(Number(e.dataset.del))),await this.refresh(),this.showList()}),this.el.querySelector("#nclose").onclick=()=>this.close(),this.el.querySelector("#nshare").onclick=()=>{this.share(t)},this.el.querySelector("#nclear").onclick=async()=>{const e=this.el.querySelector("#nclear");if(e.dataset.sure!=="1"){e.dataset.sure="1",e.textContent="Emin misin? Tekrar bas";return}await wo("readwrite",n=>n.clear()),await this.refresh(),this.showList()}}async share(t){const e=location.origin+location.pathname,n=new Date,i=`surus-notlari-${n.getFullYear()}${wi(n.getMonth()+1)}${wi(n.getDate())}-${wi(n.getHours())}${wi(n.getMinutes())}.html`,r=t.map((h,f)=>{const d=`${e}?at=${h.x.toFixed(1)},${h.z.toFixed(1)},${h.yaw.toFixed(2)}&hour=${h.hour.toFixed(1)}&weather=${h.weather}`;return`<section><h2>${f+1}. ${Ei(h.text)}</h2>${h.img?`<img src="${h.img}" alt="">`:""}<p>${Ei(h.street||"—")} · oyun saati ${h.hourText} · hava ${Ei(h.weather)} · kalite ${Ei(h.quality)} · ${Math.round(h.speed*3.6)} km/sa<br>konum x ${h.x.toFixed(1)}, z ${h.z.toFixed(1)}, yön ${h.yaw.toFixed(2)} · ${h.when} · ekran ${h.screen}<br><a href="${Ei(d)}">Bu noktaya git</a></p></section>`}).join(`
`),o=JSON.stringify(t.map(({img:h,...f})=>({...f,hasImg:!!h}))),a=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sürüş notları · ${qa(n)}</title>
<style>body{font:15px/1.45 system-ui,sans-serif;margin:0 auto;max-width:900px;padding:16px;background:#f4f2ee;color:#1d1d1f}section{background:#fff;border-radius:10px;padding:12px;margin:0 0 14px;box-shadow:0 1px 3px #0002}h2{font-size:17px;margin:0 0 8px}img{width:100%;border-radius:6px;display:block}p{margin:8px 0 0;color:#555;font-size:13px}</style></head>
<body><h1>İstanbul 3D Sürüş v2 · ${t.length} not · ${qa(n)}</h1>
${r}
<script type="application/json" id="notes-data">${o.replace(/</g,"\\u003c")}<\/script></body></html>`,c=new File([a],i,{type:"text/html"});try{if(navigator.canShare?.({files:[c]})){await navigator.share({files:[c],title:"Sürüş notları"}),this.afterShare();return}}catch(h){if(h.name==="AbortError")return}const l=document.createElement("a");l.href=URL.createObjectURL(c),l.download=i,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(l.href),4e3),this.afterShare()}afterShare(){const t=this.el.querySelector(".nhint");t&&(t.textContent="Dosya hazır. Sohbete ekledikten sonra notları “Hepsini sil” ile temizleyebilirsin.")}}class xx{constructor(){this.ctx=null,this.muted=!1}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.7,this.master.connect(e.destination);const n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);const i=this.noise.getChannelData(0);for(let A=0;A<n;A++)i[A]=Math.random()*2-1;const r=()=>{const A=e.createBufferSource();return A.buffer=this.noise,A.loop=!0,A.start(),A};this.eng1=e.createOscillator(),this.eng1.type="sawtooth",this.eng2=e.createOscillator(),this.eng2.type="square";const o=e.createWaveShaper(),a=new Float32Array(256);for(let A=0;A<256;A++){const g=A/128-1;a[A]=Math.tanh(g*2.2)}o.curve=a,this.engF=e.createBiquadFilter(),this.engF.type="lowpass",this.engF.Q.value=2,this.engG=e.createGain(),this.engG.gain.value=0;const c=e.createGain();c.gain.value=.5,this.eng1.connect(o),this.eng2.connect(c).connect(o),o.connect(this.engF).connect(this.engG).connect(this.master),this.eng1.start(),this.eng2.start();const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1100,l.Q.value=6,this.tireG=e.createGain(),this.tireG.gain.value=0,r().connect(l).connect(this.tireG).connect(this.master),this.windF=e.createBiquadFilter(),this.windF.type="lowpass",this.windF.frequency.value=400,this.windG=e.createGain(),this.windG.gain.value=0,r().connect(this.windF).connect(this.windG).connect(this.master);const h=e.createBiquadFilter();h.type="highpass",h.frequency.value=2500,this.rainG=e.createGain(),this.rainG.gain.value=0,r().connect(h).connect(this.rainG).connect(this.master);const f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=500,this.seaG=e.createGain(),this.seaG.gain.value=0,r().connect(f).connect(this.seaG).connect(this.master);const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=170,this.cityG=e.createGain(),this.cityG.gain.value=0,r().connect(d).connect(this.cityG).connect(this.master),this.hornG=e.createGain(),this.hornG.gain.value=0;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=2200;for(const A of[415,494]){const g=e.createOscillator();g.type="square",g.frequency.value=A,g.connect(u),g.start()}u.connect(this.hornG).connect(this.master)}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.7)}update(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=.05,i=t.rpm/60*2;this.eng1.frequency.setTargetAtTime(i,e,n),this.eng2.frequency.setTargetAtTime(i*.5,e,n),this.engF.frequency.setTargetAtTime(300+t.throttle*1400+t.rpm*.25,e,n),this.engG.gain.setTargetAtTime(.07+t.throttle*.1,e,n),this.tireG.gain.setTargetAtTime(Math.min(.35,Math.max(0,t.slip-2.5)*.06),e,.04),this.windF.frequency.setTargetAtTime(300+t.speed*18,e,.1),this.windG.gain.setTargetAtTime(Math.min(.25,t.speed*t.speed*18e-5),e,.1),this.rainG.gain.setTargetAtTime(t.rain*.12,e,.3),this.seaG.gain.setTargetAtTime(t.sea*(.05+.04*Math.sin(t.t*.7)),e,.3),this.hornG.gain.setTargetAtTime(t.horn?.12:0,e,.01)}city(t,e){this.ctx&&this.cityG.gain.setTargetAtTime(t*(.1+.03*Math.sin(e*.31)),this.ctx.currentTime,.5)}tone(t,e,n,i,r=0,o=0){const a=this.ctx,c=a.currentTime+r,l=a.createOscillator(),h=a.createGain();l.type=t,e.forEach(([d,u],A)=>A?l.frequency.linearRampToValueAtTime(u,c+d*n):l.frequency.setValueAtTime(u,c)),h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(i,c+Math.min(.04,n*.2)),h.gain.exponentialRampToValueAtTime(8e-4,c+n);let f=l;if(o){const d=a.createBiquadFilter();d.type="bandpass",d.frequency.value=o,d.Q.value=2.5,l.connect(d),f=d}f.connect(h).connect(this.master),l.start(c),l.stop(c+n+.05)}gull(t){if(!this.ctx)return;const e=2+Math.floor(Math.random()*4),n=1500+Math.random()*500;this.tone("sawtooth",[[0,n*.8],[.25,n*1.25],[1,n*.9]],.55,t*.09,0,2200);for(let i=0;i<e;i++)this.tone("sawtooth",[[0,n],[.3,n*1.2],[1,n*.75]],.17,t*.08,.62+i*.21,2400)}ferryHorn(t){if(this.ctx)for(const e of[147,185])this.tone("sawtooth",[[0,e],[1,e*.995]],2.2,t*.11,0,420)}tramBell(t){if(this.ctx)for(const e of[0,.32])this.tone("sine",[[0,2090],[1,2085]],.5,t*.1,e),this.tone("sine",[[0,3140],[1,3130]],.3,t*.05,e)}meow(t){if(!this.ctx)return;const e=620+Math.random()*160;this.tone("sawtooth",[[0,e],[.3,e*1.45],[1,e*.85]],.55,t*.09,0,1500)}chirp(t){if(!this.ctx)return;const e=3200+Math.random()*1500;for(let n=0;n<3+Math.floor(Math.random()*3);n++)this.tone("sine",[[0,e],[.5,e*1.3],[1,e*.9]],.07,t*.05,n*.11+Math.random()*.03)}flutter(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.8;const o=e.createGain();o.gain.setValueAtTime(1e-4,n);for(let a=0;a<14;a++)o.gain.linearRampToValueAtTime(t*.16*(1-a/14),n+a*.07+.02),o.gain.linearRampToValueAtTime(t*.02,n+a*.07+.06);o.gain.linearRampToValueAtTime(1e-4,n+1.1),i.connect(r).connect(o).connect(this.master),i.start(n),i.stop(n+1.2)}farHorn(t){if(!this.ctx)return;const e=380+Math.random()*120;this.tone("square",[[0,e],[1,e]],.25+Math.random()*.3,t*.035,0,700)}bump(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=600+t*900;const o=e.createGain();o.gain.setValueAtTime(Math.min(.8,.15+t*.7),n),o.gain.exponentialRampToValueAtTime(.001,n+.35),i.connect(r).connect(o).connect(this.master),i.start(n,Math.random()),i.stop(n+.4);const a=e.createOscillator();a.frequency.setValueAtTime(90,n),a.frequency.exponentialRampToValueAtTime(40,n+.25);const c=e.createGain();c.gain.setValueAtTime(.5*t,n),c.gain.exponentialRampToValueAtTime(.001,n+.3),a.connect(c).connect(this.master),a.start(n),a.stop(n+.3)}chime(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime;(t?[660,880,1320]:[440,330]).forEach((i,r)=>{const o=e.createOscillator();o.type="triangle",o.frequency.value=i;const a=e.createGain();a.gain.setValueAtTime(0,n+r*.11),a.gain.linearRampToValueAtTime(.18,n+r*.11+.02),a.gain.exponentialRampToValueAtTime(.001,n+r*.11+.3),o.connect(a).connect(this.master),o.start(n+r*.11),o.stop(n+r*.11+.35)})}splash(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(3e3,e),i.frequency.exponentialRampToValueAtTime(200,e+1.2);const r=t.createGain();r.gain.setValueAtTime(.6,e),r.gain.exponentialRampToValueAtTime(.001,e+1.4),n.connect(i).connect(r).connect(this.master),n.start(e),n.stop(e+1.5)}}const Hc=(s,t,e)=>s+(t-s)*e,zo=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)};function Co(s,t){if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<=s[e][0]){const n=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return Hc(s[e-1][1],s[e][1],n*n*(3-2*n))}return s[s.length-1][1]}function Vc(s,t,e,n=!0){const i=s.map(x=>{const M=[];for(let v=0;v<t;v++){const w=v/t*Math.PI*2-Math.PI/2,E=Math.cos(w),C=Math.sin(w),S=2/x.n,_=(x.y0+x.y1)/2,y=(x.y1-x.y0)/2,B=_+y*Math.sign(C)*Math.pow(Math.abs(C),S),I=1-x.taper*zo(x.y0,x.y1,B);M.push([x.w*I*Math.sign(E)*Math.pow(Math.abs(E),S),B,x.z])}return M}),r=i.map((x,M)=>x.map((v,w)=>{const E=i[Math.min(i.length-1,M+1)][w],C=i[Math.max(0,M-1)][w],S=x[(w+1)%t],_=x[(w+t-1)%t],y=new N(E[0]-C[0],E[1]-C[1],E[2]-C[2]),B=new N(S[0]-_[0],S[1]-_[1],S[2]-_[2]),I=new N().crossVectors(y,B).normalize(),R=(s[M].y0+s[M].y1)/2;return I.lengthSq()<.5&&I.set(v[0],v[1]-R,0).normalize(),I.x*v[0]+I.y*(v[1]-R)<0&&I.negate(),I})),o=[],a=[],c=[],l=(x,M,v)=>{const w=i[x][M%t],E=r[x][M%t];o.push(w[0],w[1],w[2]),a.push(E.x,E.y,E.z),c.push(v.r,v.g,v.b)};for(let x=0;x<s.length-1;x++)for(let M=0;M<t;M++){const v=(s[x].z+s[x+1].z)/2,w=(i[x][M][1]+i[x][(M+1)%t][1]+i[x+1][M][1]+i[x+1][(M+1)%t][1])/4,E=e(v,(M+.5)/t,w);l(x,M,E),l(x,M+1,E),l(x+1,M+1,E),l(x,M,E),l(x+1,M+1,E),l(x+1,M,E)}if(n)for(const[x,M]of[[0,!1],[s.length-1,!0]]){const v=i[x],w=0,E=(s[x].y0+s[x].y1)/2,C=M?1:-1,S=e(s[x].z,.25,E);for(let _=0;_<t;_++){const y=v[_],B=v[(_+1)%t],I=M?[[w,E,s[x].z],y,B]:[[w,E,s[x].z],B,y];for(const R of I)o.push(R[0],R[1],R[2]),a.push(0,0,C),c.push(S.r,S.g,S.b)}}const h=new re;h.setAttribute("position",new Wt(o,3)),h.setAttribute("normal",new Wt(a,3)),h.setAttribute("color",new Wt(c,3));const f=h.attributes.position,d=h.attributes.normal,u=new N,A=new N,g=new N,p=new N,m=new N;for(let x=0;x<f.count;x+=3)if(u.fromBufferAttribute(f,x),A.fromBufferAttribute(f,x+1),g.fromBufferAttribute(f,x+2),p.crossVectors(A.clone().sub(u),g.clone().sub(u)),m.fromBufferAttribute(d,x),p.dot(m)<0)for(const M of[f,d,h.attributes.color]){const v=M.getX(x+1),w=M.getY(x+1),E=M.getZ(x+1);M.setXYZ(x+1,M.getX(x+2),M.getY(x+2),M.getZ(x+2)),M.setXYZ(x+2,v,w,E)}return h}function de(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=s.attributes.position.count,n=new Float32Array(e*3);for(let i=0;i<e;i++)n[i*3]=t.r,n[i*3+1]=t.g,n[i*3+2]=t.b;return s.setAttribute("color",new se(n,3)),s.clearGroups(),s}const Nt=(s,t,e,n,i,r,o)=>de(new jt(s,t,e).translate(n,i,r),o),ve={length:4.5,halfW:.9,wheelR:.33,wheelZ:1.36,wheelX:.8},Xa=new Z("#0d1218"),Fi=new Z("#0c0d0f"),Ya=new Z("#c8ccd2"),Mx=new Z("#0b0b0c"),cr=new Z("#b9bdc4");function Wc(s,t,e=!1){const n=new Z(s),i=[],r=t?34:14,o=t?28:14,a=ve.length/2,c=[[-2.25,.9],[-2.16,.98],[-1.5,1.01],[-1.3,1],[1,.98],[1.6,.93],[2.1,.86],[2.25,.76]],l=[[-2.25,.38],[-2.1,.29],[2.05,.27],[2.25,.36]],h=[];for(let A=0;A<r;A++){const g=A/(r-1),p=-a+g*2*a,m=Math.abs(p)/a,x=ve.halfW*(1-.07*Math.pow(m,3))*(1-.13*zo(.93,1,m));h.push({z:p,w:x,y0:Co(l,p),y1:Co(c,p),n:Hc(4.6,2.8,zo(.8,1,m)),taper:.04})}i.push(Vc(h,o,(A,g,p)=>p<.4||Math.abs(A)>a-.16&&p<.56?Fi:n));const f=[[-1.5,.96],[-.95,1.43],[-.3,1.48],[.25,1.46],[1.12,.95]],d=[],u=t?22:9;for(let A=0;A<u;A++){const g=Hc(-1.5,1.12,A/(u-1));d.push({z:g,w:.86*(1-.05*Math.pow(Math.abs(g+.17)/1.3,3)),y0:.9,y1:Math.max(.93,Co(f,g)),n:4.2,taper:.17})}if(i.push(Vc(d,o,(A,g,p)=>{const m=g>.4&&g<.6;return A>-.95&&A<.27?m||p>1.37||p<1.01||Math.abs(A+.32)<.07?n:Xa:Math.abs(g-.5)>.17&&Math.abs(g-.5)<.22||p<1?n:Xa})),t){for(const A of[-1,1])for(const g of[ve.wheelZ,-1.36]){const p=new rs,m=ve.wheelR+.1,x=Math.asin((.3-ve.wheelR)/m);p.absarc(0,0,m,x,Math.PI-x,!1),p.closePath(),i.push(de(new hl(p,14).rotateY(A*Math.PI/2).translate(A*(ve.halfW-.012),ve.wheelR,g),Fi)),i.push(Nt(.012,.6,.014,A*(ve.halfW-.004),.68,.28,Fi),Nt(.012,.56,.014,A*(ve.halfW-.004),.7,-.74,Fi)),i.push(Nt(.02,.03,.16,A*(ve.halfW+.002),.84,-.05,Ya),Nt(.02,.03,.16,A*(ve.halfW+.002),.84,-1,Ya)),i.push(Nt(.15,.09,.08,A*(ve.halfW+.02),1.04,.86,n),Nt(.13,.075,.012,A*(ve.halfW+.02),1.04,.815,Xa))}i.push(Nt(.9,.14,.04,0,.52,2.24,Fi)),i.push(Nt(.5,.03,.04,0,.72,2.235,Ya)),i.push(Nt(.5,.11,.02,0,.42,2.235,new Z("#e9e9e4")).translate(0,0,.03),Nt(.5,.11,.02,0,.62,-2.275,new Z("#e9e9e4"))),i.push(Nt(.9,.04,.06,0,.34,-2.2,Fi)),e&&i.push(Nt(.6,.16,.24,0,1.52,-.3,new Z("#f7f3e8")))}return Yt(i)}function dl(s){const t=ve.wheelR,e=.215,n=[],i=[[t*.58,-e/2],[t*.93,-e/2],[t,-e/2+.035],[t,e/2-.035],[t*.93,e/2],[t*.58,e/2]].map(([r,o])=>new pt(r,o));if(n.push(de(new Dr(i,s?22:12).rotateZ(Math.PI/2),Mx)),n.push(de(new Gt(t*.6,t*.6,e*.9,s?18:10,1,!1).rotateZ(Math.PI/2),s?new Z("#2a2c30"):cr)),s){for(let r=0;r<5;r++){const o=r/5*Math.PI*2;n.push(de(new jt(e+.012,t*.52,.055).translate(0,t*.3,0).rotateX(o),cr))}n.push(de(new Gt(.06,.06,e+.02,10).rotateZ(Math.PI/2),cr)),n.push(de(new Ws(t*.6,.014,6,20).rotateY(Math.PI/2).translate(e/2,0,0),cr),de(new Ws(t*.6,.014,6,20).rotateY(Math.PI/2).translate(-e/2,0,0),cr))}return Yt(n)}function vf(){return new Br({vertexColors:!0,metalness:.45,roughness:.3,envMapIntensity:.9})}function vx(){return new Br({vertexColors:!0,metalness:.5,roughness:.5,envMapIntensity:.7})}function Oo(s){const t=s?2.2:-2.21,e=s?.74:.84,n=[];for(const i of[-1,1]){const r=new ye(1,10,8).scale(.2,s?.075:.07,.06).rotateY(i*(s?-.3:.3)).translate(i*.56,e,t);r.deleteAttribute("uv"),n.push(r.index?r.toNonIndexed():r)}return Yt(n)}class Ex{constructor(){this.grid=new Map,this.segs=[],this.C=16}rebuild(t){this.grid.clear(),this.segs=[...t],this.segs.forEach((e,n)=>{for(let i=0;i<e.length;i+=4){const r=Math.min(e[i],e[i+2]),o=Math.max(e[i],e[i+2]),a=Math.min(e[i+1],e[i+3]),c=Math.max(e[i+1],e[i+3]);for(let l=Math.floor(r/this.C);l<=Math.floor(o/this.C);l++)for(let h=Math.floor(a/this.C);h<=Math.floor(c/this.C);h++){const f=l*100003+h;let d=this.grid.get(f);d||this.grid.set(f,d=[]),d.push(n,i)}}})}push(t,e,n){let i=0,r=0,o=0;const a=new Set;for(let c=Math.floor((t-n)/this.C);c<=Math.floor((t+n)/this.C);c++)for(let l=Math.floor((e-n)/this.C);l<=Math.floor((e+n)/this.C);l++){const h=this.grid.get(c*100003+l);if(h)for(let f=0;f<h.length;f+=2){const d=h[f]*1e7+h[f+1];if(a.has(d))continue;a.add(d);const u=this.segs[h[f]],A=h[f+1],g=u[A],p=u[A+1],m=u[A+2]-g,x=u[A+3]-p,M=m*m+x*x||1e-6,v=Math.max(0,Math.min(1,((t-g)*m+(e-p)*x)/M)),w=t-(g+m*v),E=e-(p+x*v),C=Math.hypot(w,E);if(C<n&&C>1e-4){const S=n-C;i+=w/C*S,r+=E/C*S,o=Math.max(o,S)}}}return o>0?[i,r,o]:null}}const lr=[0,11,19,27,35,44],yx=11.5,_x=.7;class wx{constructor(t,e,n,i){this.G=t,this.R=e,this.walls=n,this.x=0,this.z=0,this.y=0,this.vy=0,this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.rpm=900,this.gear=1,this.slip=0,this.pitch=0,this.roll=0,this.airborne=!1,this.vmax=39,this.damage=0,this.lastHit=0,this.inWater=0,this.broken=!1,this.wet=0,this.rx=0,this.rz=0,this.ry=0,this.ryaw=0,this.rpitch=0,this.rroll=0,this.pv={x:0,z:0,y:0,yaw:0,pitch:0,roll:0},this.thr=0,this.brk=0,this.gripK=7.5,this.stopT=0,this.brakedIn=!1,this.slide=0,this.aLong=0,this.offroad=0,this.offT=0,this.bodyP=0,this.bodyR=0,this.bodyPv=0,this.bodyRv=0,this.rumble=0,this.shell=new me,this.safe={x:0,z:0,yaw:0},this.safeT=0,this.obj=new me,this.wheels=[],this.spin=0,this.onHit=null,this.onSplash=null,this.extraGround=null,this.body=new kt(Wc("#1b4f8f",1),vf()),this.body.castShadow=!0,this.obj.add(this.shell),this.shell.add(this.body);const r=dl(1),o=vx();for(const[a,c]of[[-.8,ve.wheelZ],[ve.wheelX,ve.wheelZ],[-.8,-1.36],[ve.wheelX,-1.36]]){const l=new kt(r,o);l.position.set(a,ve.wheelR,c),l.castShadow=!0,this.obj.add(l),this.wheels.push(l)}if(this.headMat=new Ue({color:"#fff6dc"}),this.brakeMat=new Ue({color:"#5a0d0d"}),this.shell.add(new kt(Oo(!0),this.headMat),new kt(Oo(!1),this.brakeMat)),i){const a=new T1(16773328,0,70,.55,.5,1.2);a.position.set(0,.9,2),a.target.position.set(0,0,20),this.obj.add(a,a.target),this.headlight=a}else this.headlight=null;this.poolMat=new Ue({map:qs(!1),transparent:!0,blending:si,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12}),this.pool=new kt(new Fe(9,20).rotateX(-Math.PI/2).translate(0,0,13),this.poolMat),this.pool.renderOrder=4,this.pool.frustumCulled=!1}get groundFx(){return this.pool}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return[Math.sin(this.yaw),Math.cos(this.yaw)]}get vLong(){const[t,e]=this.fwd;return this.vx*t+this.vz*e}place(t,e,n,i){this.x=t,this.z=e,this.yaw=n,this.vx=this.vz=this.vy=0,this.yawRate=0,this.y=this.groundY(t,e,i??this.G.H(t,e)+2),this.inWater=0,this.airborne=!1,this.safe={x:t,z:e,yaw:n},this.pv={x:t,z:e,y:this.y,yaw:n,pitch:this.pitch,roll:this.roll},this.interp(1)}pose(t,e,n,i,r=0,o=0){this.x=t,this.y=e,this.z=n,this.yaw=i,this.vx=Math.sin(i)*r,this.vz=Math.cos(i)*r,this.vy=0,this.yawRate=0,this.pitch=this.roll=0,this.slip=0,this.rpm=900+r*90,this.gear=1,this.airborne=!1,this.inWater=0,this.offroad=0,this.aLong=0,this.steer=0,this.spin+=r*o/ve.wheelR;const a=this.pv;a.x=t,a.y=e,a.z=n,a.yaw=i,a.pitch=0,a.roll=0,this.interp(1)}interp(t){const e=this.pv;this.rx=e.x+(this.x-e.x)*t,this.rz=e.z+(this.z-e.z)*t,this.ry=e.y+(this.y-e.y)*t;let n=this.yaw-e.yaw;n=Math.atan2(Math.sin(n),Math.cos(n)),this.ryaw=e.yaw+n*t,this.rpitch=e.pitch+(this.pitch-e.pitch)*t,this.rroll=e.roll+(this.roll-e.roll)*t}get rfwd(){return[Math.sin(this.ryaw),Math.cos(this.ryaw)]}resetToRoad(){const t=this.R.nearest(this.safe.x,this.safe.z,80,e=>e.code<=7);if(t){const e=Math.atan2(t.dx,t.dz);this.place(t.px,t.pz,this.vLong<0?e+Math.PI:e,t.w.ys?t.y+.5:void 0)}else this.place(this.safe.x,this.safe.z,this.safe.yaw)}groundY(t,e,n){let i=this.G.H(t,e);this.extraGround&&i<4&&(i=Math.max(i,this.extraGround(t,e)));const r=this.R.deckAt(t,e,n);return r!==null&&r>i-.5?r+.05:i}step(t,e,n,i=[]){{const rt=this.pv;rt.x=this.x,rt.z=this.z,rt.y=this.y,rt.yaw=this.yaw,rt.pitch=this.pitch,rt.roll=this.roll}const[r,o]=this.fwd,a=-o,c=r;let l=this.vx*r+this.vz*o,h=this.vx*a+this.vz*c;const f=Math.abs(l),d=(1-.22*this.wet)*(1-.35*this.offroad),u=.6/(1+f/13);this.steer+=(e.steer*u-this.steer)*Math.min(1,t*(12-Math.min(6,f/6)));const A=this.broken?0:e.throttle,g=this.damage/100;this.thr+=(A-this.thr)*Math.min(1,t*(A>this.thr?7:14)),this.brk+=(e.brake-this.brk)*Math.min(1,t*(e.brake>this.brk?12:16));const p=!this.airborne;let m=0;if(p){const rt=this.thr,vt=this.brk;e.brake>0&&l>1.5?this.brakedIn=!0:e.brake===0&&(this.brakedIn=!1,this.stopT=0),rt>.02&&(l<-.5?m+=14*rt:m+=(8.2*Math.pow(Math.max(0,1-l/(this.vmax*(1-.3*g))),.75)+(l<6?2.2*(1-l/6):0))*rt*(.8+.2*d)*(1-.3*g)),vt>.02&&(l>.5?m-=12.5*vt*(.72+.28*d):e.throttle===0&&(this.brakedIn?(this.stopT+=t,l*=Math.max(0,1-t*10),this.stopT>.4&&(this.brakedIn=!1)):m-=5*vt*(l>-8.5?1:0))),e.handbrake&&Math.abs(l)>.2&&(m-=Math.sign(l)*4.5),m-=Math.sign(l)*(.25+.0012*l*l+(rt<.05?.75+.02*f:0))*(Math.abs(l)>.05?1:0),e.throttle===0&&e.brake===0&&Math.abs(l)<.5&&(l*=Math.max(0,1-t*4)),m-=9.81*Math.sin(this.pitch)*.9,m-=Math.sign(l)*this.offroad*(1+.02*l*l)*(Math.abs(l)>.3?1:0),m-=Math.sign(l)*this.slide*2.2}if(l+=m*t,this.aLong+=(m-this.aLong)*Math.min(1,t*6),this.offT-=t,this.offT<=0){this.offT=.05;const rt=this.R.nearest(this.x,this.z,16,void 0,this.y),vt=!!rt&&rt.d<this.R.halfAt(rt.w,rt.k,rt.t)+2.6;this.offroad+=((vt?0:1)-this.offroad)*.25}const x=(p?e.handbrake?1.3:7.5-Math.min(3,f/12):.2)*(.6+.4*d);this.gripK+=(x-this.gripK)*Math.min(1,t*(x<this.gripK?20:3.2));const M=h;h*=Math.exp(-this.gripK*t);let w=l*Math.tan(this.steer)/2.6;e.handbrake&&(w*=1.45);const E=yx*d*(e.handbrake?1.9:1)/Math.max(3,f),C=Math.abs(w)/E;let S=0;C>1&&p&&(S=Math.min(1,(C-1)*1.2),w=Math.sign(w)*E*(1+.12*Math.min(1,C-1)),h-=Math.sign(w)*S*l*.5*t),this.slide+=(S-this.slide)*Math.min(1,t*8),this.slip=Math.abs(M)+this.slide*Math.min(5,f*.3)+(this.brk>.5&&f>8&&l>0?f*.15:0)+(e.handbrake&&f>4?4:0),p||(w=this.yawRate),this.yawRate+=(w-this.yawRate)*Math.min(1,t*(e.handbrake?4:10));const _=this.yaw-this.yawRate*t*(p?_x:1);this.yaw-=this.yawRate*t;{const rt=Math.sin(_),vt=Math.cos(_);this.vx=rt*l-vt*h,this.vz=vt*l+rt*h}const[y,B]=this.fwd,I=-B,R=y;this.x+=this.vx*t,this.z+=this.vz*t;let k=0,Q=!1;for(const rt of[1.35,0,-1.35]){const vt=this.x+y*rt,Et=this.z+B*rt,Mt=this.walls.push(vt,Et,1);if(Mt){this.x+=Mt[0],this.z+=Mt[1];const $=Math.hypot(Mt[0],Mt[1])||1,lt=Mt[0]/$,F=Mt[1]/$,_t=this.vx*lt+this.vz*F;_t<0&&(this.vx-=_t*lt*1.12,this.vz-=_t*F*1.12,k=Math.max(k,-_t)),Q=!0,rt!==0&&(this.yaw-=Math.sign(rt)*(Mt[0]*I+Mt[1]*R)*.3)}}if(Q){const rt=Math.exp(-t*.5);this.vx*=rt,this.vz*=rt;const vt=Math.hypot(this.vx,this.vz);if(vt>2&&this.vx*y+this.vz*B>0){let Et=Math.atan2(this.vx,this.vz)-this.yaw;Et=Math.atan2(Math.sin(Et),Math.cos(Et)),Math.abs(Et)<1.1&&(this.yaw+=Et*Math.min(1,t*5)*Math.min(1,vt/8))}}for(const rt of n){const vt=this.x-rt.x,Et=this.z-rt.z,Mt=Math.hypot(vt,Et),$=2+rt.r;if(Mt<$&&Mt>.001){const lt=vt/Mt,F=Et/Mt,_t=$-Mt;this.x+=lt*_t*.7,this.z+=F*_t*.7;const ut=(this.vx-rt.vx)*lt+(this.vz-rt.vz)*F;ut<0&&(this.vx-=ut*lt*.9,this.vz-=ut*F*.9,k=Math.max(k,-ut),rt.hit?.(-ut))}}for(const rt of i)for(const vt of[1.35,0,-1.35]){const Et=this.x+y*vt-rt.x,Mt=this.z+B*vt-rt.z,$=Math.hypot(Et,Mt),lt=.95+rt.r;if($>=lt||$<.001)continue;const F=Math.hypot(this.vx,this.vz);if(!rt.solid&&F>1.5){rt.hit?.(this.vx/F,this.vz/F,F);const zt=1-rt.slow;this.vx*=zt,this.vz*=zt,this.damage=Math.min(100,this.damage+rt.dmg*Math.min(1.5,F/12)),this.onHit?.(Math.min(.7,.15+F/40));break}const _t=Et/$,ut=Mt/$,bt=lt-$;this.x+=_t*bt,this.z+=ut*bt;const xt=this.vx*_t+this.vz*ut;xt<0&&(this.vx-=xt*_t*1.2,this.vz-=xt*ut*1.2,k=Math.max(k,-xt*1.25)),vt!==0&&(this.yaw-=Math.sign(vt)*(_t*bt*I+ut*bt*R)*.3)}k>2.5&&performance.now()-this.lastHit>250&&(this.lastHit=performance.now(),this.damage=Math.min(100,this.damage+k*.8),this.onHit?.(Math.min(1,k/15)));const P=this.groundY(this.x,this.z,this.y);this.vy-=9.81*t,this.y+=this.vy*t,this.y<=P?(this.airborne&&this.vy<-6&&this.onHit?.(Math.min(1,-this.vy/20)),this.y=P,this.vy=0,this.airborne=!1):this.y>P+.35&&(this.airborne=!0);const z=this.groundY(this.x+y*1.35,this.z+B*1.35,this.y),T=this.groundY(this.x-y*1.35,this.z-B*1.35,this.y),q=this.groundY(this.x+I*.85,this.z+R*.85,this.y),j=this.groundY(this.x-I*.85,this.z-R*.85,this.y),nt=Math.atan2(z-T,2.7),K=Math.atan2(q-j,1.7);this.airborne||(this.pitch+=(nt-this.pitch)*Math.min(1,t*12),this.roll+=(K-this.roll)*Math.min(1,t*12)),this.G.kindAt(this.x,this.z)===1&&this.y<.6?(this.inWater+=t,this.vx*=1-t*3,this.vz*=1-t*3,this.inWater>0&&this.inWater-t<=0&&this.onSplash?.(),this.inWater>1.6&&this.resetToRoad()):(this.inWater=0,this.safeT+=t,this.safeT>1&&!this.airborne&&(this.safeT=0,this.R.nearest(this.x,this.z,6,void 0,this.y)&&(this.safe={x:this.x,z:this.z,yaw:this.yaw})));const W=Math.abs(l);for(;this.gear<lr.length-1&&W>lr[this.gear]*.93;)this.gear++;for(;this.gear>1&&W<lr[this.gear-1]*.62;)this.gear--;const it=lr[this.gear-1]*.5,at=lr[this.gear],ht=l<-.3?900+W*260:850+Math.max(0,(W-it)/(at-it))*5200+e.throttle*(this.gear===1&&W<3?1800:300);this.rpm+=(Math.min(6800,ht)-this.rpm)*Math.min(1,t*8),this.spin+=l*t/ve.wheelR}sync(t,e,n=1/60){this.obj.position.set(this.rx,this.ry,this.rz),this.obj.rotation.set(0,0,0),this.obj.rotateY(this.ryaw),this.obj.rotateX(-this.rpitch),this.obj.rotateZ(-this.rroll);const i=ln.clamp(-this.aLong*.0045,-.05,.06),r=ln.clamp(-this.yawRate*this.vLong*.011,-.075,.075),o=90,a=11,c=Math.min(n,1/30);this.bodyPv+=((i-this.bodyP)*o-this.bodyPv*a)*c,this.bodyP+=this.bodyPv*c,this.bodyRv+=((r-this.bodyR)*o-this.bodyRv*a)*c,this.bodyR+=this.bodyRv*c,this.rumble+=n*(8+this.speed*2.2);const l=this.offroad*Math.min(1,this.speed/8)*(this.airborne?0:1);this.shell.rotation.set(this.bodyP+Math.sin(this.rumble*1.7)*.008*l,0,this.bodyR+Math.sin(this.rumble*2.3)*.012*l),this.shell.position.y=Math.abs(Math.sin(this.rumble))*.035*l-Math.abs(this.bodyP)*.25,this.wheels.forEach((d,u)=>{d.rotation.set(this.spin,u<2?-this.steer:0,0,"YXZ")}),this.brakeMat.color.set(t.brake>0&&this.vLong>.3?"#ff2a1a":e>.3?"#b3160f":"#7a1210"),this.headMat.color.set(e>.3?"#ffffff":"#dfe3e6"),this.headlight&&(this.headlight.intensity=e*60),this.poolMat.opacity=e*(this.headlight?.25:.55),this.pool.visible=e>.05;const[h,f]=this.rfwd;this.pool.position.set(this.rx,this.G.H(this.rx+h*12,this.rz+f*12)+.3,this.rz),this.pool.rotation.set(0,this.ryaw,0)}}const Ja=s=>s<=4||s===9,Yh=13,Jh=11,Ka=3,Kh=1.5;class Cx{constructor(t,e,n){this.R=t,this.G=e,this.list=[],this.byNode=new Map,this.t=0,this.shown=[],this.last=new pt(1e9,1e9),this.redState=new Map,this.onRedRun=null;for(const r of t.nodes){const o=r.ways.filter(u=>ef.has(t.ways[u.w].code)&&t.ways[u.w].code!==7);if(o.length<3||!o.some(u=>Ja(t.ways[u.w].code)))continue;const a=o.map(u=>{const A=t.ways[u.w],[g,p]=t.dirAt(A,u.end);return{w:u.w,end:u.end,dx:g,dz:p,hw:A.width/2,phase:0}}),c=a.reduce((u,A)=>{const g=t.ways[u.w],p=t.ways[A.w],m=g.code===9?3.5:g.code,x=p.code===9?3.5:p.code;return x<m||x===m&&p.width>g.width?A:u}),l=Math.atan2(c.dz,c.dx);let h=0;for(const u of a){let A=Math.abs(((Math.atan2(u.dz,u.dx)-l)%Math.PI+Math.PI)%Math.PI);A=Math.min(A,Math.PI-A),u.phase=A<.7?0:1,h+=u.phase}if(h===0||h===a.length||!a.some(u=>u.phase===0&&Ja(t.ways[u.w].code))||!a.some(u=>u.phase===1&&Ja(t.ways[u.w].code)))continue;const f=Math.max(...a.map(u=>u.hw))+4,d={node:r,ap:a,stop:f,off:r.id*7.31%30,cycle:Yh+Jh+2*(Ka+Kh)};this.list.push(d),this.byNode.set(r.id,d)}{const r=new Map,o=(c,l)=>`${Math.floor(c/40)},${Math.floor(l/40)}`;for(const c of this.list){const l=o(c.node.x,c.node.z);let h=r.get(l);h||r.set(l,h=[]),h.push(c)}const a=new Set;for(const c of this.list){if(a.has(c))continue;const l=[c],h=[c];for(a.add(c);h.length;){const g=h.pop(),p=Math.floor(g.node.x/40),m=Math.floor(g.node.z/40);for(let x=p-1;x<=p+1;x++)for(let M=m-1;M<=m+1;M++)for(const v of r.get(`${x},${M}`)||[])!a.has(v)&&Math.hypot(v.node.x-g.node.x,v.node.z-g.node.z)<32&&(a.add(v),l.push(v),h.push(v))}if(l.length<2)continue;let f=c.ap[0],d=99,u=0;for(const g of l)for(const p of g.ap){const m=t.ways[p.w],x=m.code===9?3.5:m.code;(x<d||x===d&&m.width>u)&&(d=x,u=m.width,f=p)}const A=Math.atan2(f.dz,f.dx);for(const g of l){g.off=c.off;const p=g.ap.map(m=>{let x=Math.abs(((Math.atan2(m.dz,m.dx)-A)%Math.PI+Math.PI)%Math.PI);return x=Math.min(x,Math.PI-x),x<.7?0:1});p.some(m=>m===0)&&p.some(m=>m===1)&&g.ap.forEach((m,x)=>m.phase=p[x])}}}const i=new ae({color:"#30343a"});this.poles=new ue(new Gt(.08,.1,3.4,6).translate(0,1.7,0),i,600),this.heads=new ue(new jt(.34,1,.26).translate(0,3.6,0),i,600),this.lamps=new ue(new ye(.11,8,6),new Ue({color:16777215}),1800),this.stripes=new ue(new jt(1,.03,1),new ae({color:"#ecebe4",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),4e3);for(const r of[this.poles,this.heads,this.lamps,this.stripes])r.count=0,r.frustumCulled=!1,n.add(r);this.poles.castShadow=this.heads.castShadow=!0,this.stripes.receiveShadow=!0}state(t,e){const n=this.byNode.get(t);if(!n)return"g";const i=n.ap.find(r=>r.w===e);return i?this.phaseLight(n,i.phase):"g"}stateDir(t,e,n){const i=this.byNode.get(t);if(!i)return"g";let r=i.ap[0],o=1e9;for(const a of i.ap){const c=a.dx*e+a.dz*n;c<o&&(o=c,r=a)}return this.phaseLight(i,r.phase)}stopDist(t){return this.byNode.get(t)?.stop??0}phaseLight(t,e){const n=(this.t+t.off)%t.cycle,i=Yh,r=i+Ka,o=r+Kh,a=o+Jh,c=a+Ka;return e===0?n<i?"g":n<r?"y":"r":n>=o&&n<a?"g":n>=a&&n<c?"y":"r"}rebuild(t,e){this.shown=[];let n=0,i=0;const r=new ee,o=new tn,a=new N(1,1,1),c=new N,l=new N(0,1,0);for(const h of this.list)if(!(Math.hypot(h.node.x-t,h.node.z-e)>420))for(const f of h.ap){if(n>=600)break;const d=this.R.ways[f.w];if(d.oneway&&f.end===0)continue;const u=f.dz,A=-f.dx,g=h.node.x+f.dx*(h.stop-1)+u*(f.hw+1.1),p=h.node.z+f.dz*(h.stop-1)+A*(f.hw+1.1),m=this.G.H(g,p),x=Math.atan2(f.dx,f.dz);o.setFromAxisAngle(l,x),c.set(g,m,p),r.compose(c,o,a),this.poles.setMatrixAt(n,r),this.heads.setMatrixAt(n,r),this.shown.push({s:h,a:f,i:n}),n++;const M=h.node.x+f.dx*h.stop,v=h.node.z+f.dz*h.stop;d.oneway&&f.hw;const w=d.oneway?d.width:f.hw,E=d.oneway?0:f.hw/2,C=M+u*E,S=v+A*E;o.setFromAxisAngle(l,x),c.set(C,this.G.H(C,S)+.08,S),a.set(w-.3,1,.4),r.compose(c,o,a),i<4e3&&this.stripes.setMatrixAt(i++,r);for(let _=-f.hw+.5;_<f.hw-.3&&i<4e3;_+=1){const y=h.node.x+f.dx*(h.stop-2.2)+u*_,B=h.node.z+f.dz*(h.stop-2.2)+A*_;c.set(y,this.G.H(y,B)+.08,B),a.set(.5,1,2.6),r.compose(c,o,a),this.stripes.setMatrixAt(i++,r)}a.set(1,1,1)}this.poles.count=this.heads.count=n,this.lamps.count=n*3,this.stripes.count=i,this.poles.instanceMatrix.needsUpdate=this.heads.instanceMatrix.needsUpdate=this.stripes.instanceMatrix.needsUpdate=!0}update(t,e){this.t+=t,this.last.distanceTo(new pt(e.x,e.z))>80&&(this.last.set(e.x,e.z),this.rebuild(e.x,e.z));const n=new ee,i=new tn,r=new N(1,1,1),o=new N,a=new N(0,1,0),c=new Z,l=new Z("#2a2a2a"),h={r:new Z("#ff3020"),y:new Z("#ffb000"),g:new Z("#30e070")};for(const{s:d,a:u,i:A}of this.shown){const g=this.phaseLight(d,u.phase),p=u.dz,m=-u.dx,x=d.node.x+u.dx*(d.stop-1)+p*(u.hw+1.1),M=d.node.z+u.dz*(d.stop-1)+m*(u.hw+1.1),v=this.G.H(x,M);i.setFromAxisAngle(a,Math.atan2(u.dx,u.dz)),["r","y","g"].forEach((w,E)=>{o.set(x+u.dx*.14,v+3.95-E*.33,M+u.dz*.14),n.compose(o,i,r),this.lamps.setMatrixAt(A*3+E,n),this.lamps.setColorAt(A*3+E,g===w?c.copy(h[w]).multiplyScalar(2.2):l)})}this.lamps.instanceMatrix.needsUpdate=!0,this.lamps.instanceColor&&(this.lamps.instanceColor.needsUpdate=!0);const f=this.R.nearest(e.x,e.z,10,void 0,e.y);for(const d of this.list){const u=Math.hypot(d.node.x-e.x,d.node.z-e.z);if(u>40){this.redState.delete(d.node.id);continue}const A=this.redState.get(d.node.id)||{inside:!1,light:"g"},g=u<d.stop-1.5;if(!g&&f&&(f.w.a===d.node.id||f.w.b===d.node.id)&&(A.light=this.state(d.node.id,f.w.i)),g&&!A.inside&&A.light==="r"&&e.vLong>3){const p=[(d.node.x-e.x)/(u||1),(d.node.z-e.z)/(u||1)];p[0]*e.fwd[0]+p[1]*e.fwd[1]>.3&&this.onRedRun?.()}A.inside=g,this.redState.set(d.node.id,A)}}}const En=new Z(1,1,1),$i=new Z("#0d1218"),_n=new Z("#131416"),Xs=new Z("#fff1c8"),Ys=new Z("#c8160c"),Ef=new Z("#ffa726"),jh=new Z("#dfdfda"),Tr=new Z("#ebe9e2"),uo=(s,t,e,n)=>Math.abs(s-n.r)<.004&&Math.abs(t-n.g)<.004&&Math.abs(e-n.b)<.004;function Qn(s){const t=Yt(s.map(r=>{const o=r.index?r.toNonIndexed():r;return o.deleteAttribute("uv"),o})),e=t.attributes.color,n=e.count,i=new Float32Array(n*2);for(let r=0;r<n;r++){const o=e.getX(r),a=e.getY(r),c=e.getZ(r);i[2*r]=uo(o,a,c,En)?1:0,i[2*r+1]=uo(o,a,c,Xs)||uo(o,a,c,Ys)||uo(o,a,c,Ef)?1:0}return t.setAttribute("aFx",new se(i,2)),t}function pl(s){return s.onBeforeCompile=t=>{t.uniforms.uNight=Lr,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aFx; varying float vGlow;`).replace("#include <color_vertex>",`vColor = color;
#ifdef USE_INSTANCING_COLOR
 vColor *= mix(vec3(1.0), instanceColor.xyz, aFx.x);
#endif
 vGlow = aFx.y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow; uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * (0.5 + 1.8 * uNight);`)},s}const yf=()=>pl(new Br({vertexColors:!0,metalness:.3,roughness:.42,envMapIntensity:.8})),$o=(s,t,e)=>s.flatMap(n=>(t?[-t,t]:[0]).map(i=>{const r=e/ve.wheelR;return dl(0).scale(t?r:r*.6,r,r).translate(i,e,n)})),ml=(s,t,e,n,i)=>[-1,1].flatMap(r=>[Nt(.3,.13,.05,r*s,t,n,Xs),Nt(.13,.26,.05,r*(s+.08),e,i,Ys)]);function Pr(s,t,e,n,i,r,o,a,c=.08,l=-s,h=s){const f=[];for(let p=0;p<i;p++){const m=l+(h-l)*p/(i-1),x=Math.abs(m-(l+h)/2)/((h-l)/2);f.push({z:m,w:t*(1-c*zo(.86,1,x)),y0:e,y1:Co(n,m),n:r,taper:.04})}const d=(h-l)/(i-1),u=a.glassFrom??l+d,A=a.glassTo??h-d,g=a.every??3;return Vc(f,16,(p,m,x)=>x<e+.16?_n:a.roof&&x>o[1]+.3?a.roof:x>o[0]&&x<o[1]&&p>u&&p<A?Math.floor((p-l)/d+.01)%g===0?a.low??En:$i:a.stripe&&x>a.stripe[0]&&x<a.stripe[1]?a.stripe[2]:a.low??En,!1)}function Ix(){const s=[Pr(2.6,.95,.36,[[-2.6,1.98],[-2.45,2.1],[1.2,2.1],[1.8,1.72],[2.25,1.14],[2.6,.98]],16,6,[1.24,1.8],{glassFrom:-2.2,glassTo:2,every:4})];return s.push(Nt(1.72,1.5,.04,0,1.25,-2.58,En),Nt(1.5,.5,.04,0,1.55,-2.6,$i),Nt(1.6,.5,.04,0,.66,2.585,En),Nt(1.7,.16,.1,0,.44,2.6,_n),Nt(1.7,.16,.1,0,.44,-2.6,_n)),s.push(...ml(.62,.84,1,2.61,-2.61),...$o([1.62,-1.62],.84,.36)),Qn(s)}function Sx(){const t=[Pr(5.75,1.26,.42,[[-5.75,3.05],[5.75,3.05]],24,10,[1.45,2.5],{roof:jh,every:3},.02)];for(const e of[-1,1])t.push(Nt(2.44,1.05,.05,0,.98,e*5.75,En),Nt(2.36,1.1,.05,0,2.05,e*(5.75+.005),$i),Nt(2.44,.42,.05,0,2.82,e*5.75,jh));t.push(Nt(1.5,.26,.04,0,2.8,5.75+.04,Ef),Nt(2.5,.2,.12,0,.5,5.75,_n),Nt(2.5,.2,.12,0,.5,-5.75,_n));for(const e of[3.3,-.4])t.push(Nt(.03,1.9,1.2,1.262,1.42,e,_n));return t.push(...ml(.9,.82,1.05,5.75+.04,-5.75-.04),...$o([3.7,-3.3],1.06,.5)),Qn(t)}function bx(){const s=new Z("#4f6f86"),t=[Pr(0,.95,.4,[[.75,1.98],[.9,2.08],[1.75,2.08],[2.2,1.55],[2.55,1.2],[2.75,1.02]],9,6,[1.3,1.82],{glassFrom:.9,glassTo:2.3,every:9},.06,.75,2.75)];t.push(Nt(1.78,1.5,.04,0,1.3,.76,En),Nt(1.6,.46,.04,0,.66,2.74,En),Nt(1.7,.16,.1,0,.44,2.75,_n)),t.push(Nt(1.5,.22,3.6,0,.6,-1,_n),Nt(1.92,.08,3.5,0,.78,-1,_n));for(const e of[-1,1])t.push(Nt(.06,.42,3.5,e*.95,1.03,-1,En));return t.push(Nt(1.92,.42,.06,0,1.03,-2.74,En),Nt(1.92,.6,.06,0,1.12,.72,En)),t.push(Nt(1.74,.62,2.9,0,1.22,-1.15,s),Nt(1.5,.2,2.7,0,1.62,-1.15,s)),t.push(...ml(.62,.84,.92,2.76,-2.78),...$o([1.8,-1.75],.84,.38)),Qn(t)}function Bx(){const s=new Z("#2d3036"),t=new Z("#2b3550"),e=new Z("#d8a784"),n=(r,o,a,c,l)=>de(new ye(r,8,6).translate(o,a,c),l),i=[...$o([.62,-.62],0,.24)];i.push(Nt(.26,.2,1,0,.42,-.02,_n),Nt(.34,.5,.07,0,.66,.46,Tr),Nt(.3,.3,.6,0,.5,-.4,Tr),Nt(.3,.07,.62,0,.7,-.28,_n)),i.push(Nt(.6,.035,.035,0,1,.44,_n),Nt(.05,.36,.05,0,.84,.46,_n),Nt(.14,.1,.05,0,.9,.52,Xs),Nt(.12,.06,.04,0,.62,-.72,Ys)),i.push(Nt(.46,.42,.42,0,.98,-.66,En)),i.push(Nt(.34,.16,.46,0,.8,-.02,t),Nt(.12,.4,.14,-.17,.56,.16,t),Nt(.12,.4,.14,.17,.56,.16,t)),i.push(de(new jt(.38,.54,.22).rotateX(.22).translate(0,1.13,-.08),s));for(const r of[-1,1])i.push(de(new jt(.1,.1,.5).rotateX(.35).translate(r*.24,1.15,.2),s),n(.05,r*.27,1.03,.43,e));return i.push(n(.135,0,1.56,.02,En),Nt(.2,.07,.03,0,1.56,.14,$i)),Qn(i)}function Tx(){const t=new Z("#b3221c"),e=new Z("#5c1512"),n=new Z("#d9d2bd"),i=[Pr(3.9,1.08,.36,[[-3.9,2.75],[-3.9+.45,2.98],[3.9-.45,2.98],[3.9,2.75]],16,7,[1.5,2.35],{low:t,roof:n,stripe:[1.34,1.5,Tr],every:2},.14)];for(const r of[-1,1])i.push(Nt(1.9,.95,.06,0,.86,r*3.9,t),Nt(1.7,.9,.05,0,1.95,r*(3.9-.02),$i),Nt(.22,.22,.06,0,.8,r*(3.9+.04),r>0?Xs:Ys),Nt(2,.1,.5,0,.36,r*(3.9+.2),e));return i.push(Nt(1.1,.22,5.6,0,3.08,0,n),Nt(1.14,.1,5.7,0,3.02,0,$i),Nt(.05,.05,3.4,0,3.6,-.9,e),Nt(.06,.5,.06,0,3.35,.8,e)),Qn(i)}function Rx(){const t=new Z("#c23a2c"),e=new Z("#8f959c"),n=[Pr(4.7,1.22,.32,[[-4.7,3.1],[-4.7+.5,3.3],[4.7-.5,3.3],[4.7,3.1]],20,9,[1.4,2.6],{low:Tr,roof:e,stripe:[1.02,1.4,t],every:4},.16)];for(const i of[-1,1])n.push(Nt(2,2.7,.05,0,1.7,i*(4.7-.01),$i),Nt(2.05,.5,.06,0,.6,i*4.7,Tr),Nt(.3,.12,.05,-.7,.86,i*(4.7+.03),i>0?Xs:Ys),Nt(.3,.12,.05,.7,.86,i*(4.7+.03),i>0?Xs:Ys));return n.push(Nt(1.6,.25,2.2,0,3.4,0,e)),Qn(n)}const qn=new Z(1,1,1),ts=new Z("#d6a583"),gl=new Z("#1c1c1e"),Er=(s,t,e,n,i,r,o=0)=>de(new cl(s,t,2,8).scale(e,1,n).translate(0,i,o),r),fo={hip:.86,shoulder:1.4,shoulderX:.225,hipX:.085};function Dx(s){const t=[];return s===0?t.push(Er(.15,.34,1.22,.78,1.17,qn)):s===1?t.push(Er(.15,.44,1.12,.8,1.1,qn)):t.push(de(new Gt(.17,.25,1.1,10).scale(1,1,.8).translate(0,.9,0),qn),Er(.15,.1,1.15,.8,1.38,qn)),t.push(de(new Gt(.05,.055,.1,6).translate(0,1.51,0),ts),de(new ye(.112,10,8).scale(.95,1.08,1).translate(0,1.64,.005),ts)),s===0?t.push(de(new ye(.12,10,6,0,Math.PI*2,0,Math.PI*.52).translate(0,1.655,-.018),new Z("#2a1e16"))):s===1?t.push(de(new ye(.125,10,6,0,Math.PI*2,0,Math.PI*.55).translate(0,1.655,-.02),new Z("#4a2f1c")),de(new ye(.11,8,6).scale(1,1.5,.6).translate(0,1.52,-.08),new Z("#4a2f1c"))):t.push(de(new ye(.128,10,8,0,Math.PI*2,0,Math.PI*.62).translate(0,1.65,-.02),new Z("#c9c2b4")),de(new ye(.12,8,6).scale(1.05,1.2,.8).translate(0,1.5,-.04),new Z("#c9c2b4"))),Qn(t)}function Zh(){return Qn([Er(.048,.42,1,1,-.26,qn),de(new ye(.05,6,5).translate(0,-.56,0),ts)])}function $h(){return Qn([Er(.07,.6,1,1,-.4,qn),de(new jt(.11,.08,.25).translate(0,-.82,.045),gl)])}function xl(){const s=new Z("#30343c"),t=new Z("#2a1e16"),e=(i,r,o,a,c,l,h)=>de(new jt(i,r,o).translate(a,c,l),h),n=[e(.36,.5,.2,0,.78,-.02,qn),de(new ye(.11,8,6).translate(0,1.17,0),ts),de(new ye(.118,8,5,0,Math.PI*2,0,Math.PI*.52).translate(0,1.185,-.015),t)];for(const i of[-1,1])n.push(e(.14,.13,.44,i*.1,.53,.2,s),e(.12,.46,.12,i*.1,.24,.4,s),e(.11,.07,.24,i*.1,.035,.45,gl),de(new jt(.09,.36,.1).rotateX(-.7).translate(i*.22,.78,.1),qn),de(new ye(.045,6,5).translate(i*.2,.62,.24),ts));return Qn(n)}function Ur(s,t){const e=new Z(t),n=s.attributes.color,i=s.attributes.aFx;for(let r=0;r<n.count;r++)i.getX(r)>.5&&n.setXYZ(r,e.r,e.g,e.b);return s.deleteAttribute("aFx"),s}function Ml(s="#30343c"){const t=new Z(s),e=new Z("#2a1e16"),n=(r,o,a,c,l,h,f)=>de(new jt(r,o,a).translate(c,l,h),f),i=[n(.38,.56,.21,0,1.17,0,qn),de(new ye(.11,8,6).translate(0,1.62,0),ts),de(new ye(.118,8,5,0,Math.PI*2,0,Math.PI*.52).translate(0,1.635,-.015),e)];for(const r of[-1,1])i.push(n(.15,.86,.16,r*.095,.47,0,t),n(.12,.07,.25,r*.095,.035,.05,gl),de(new jt(.1,.5,.11).rotateX(-.9).translate(r*.24,1.22,.2),qn),de(new ye(.048,6,5).translate(r*.24,1.07,.4),ts));return Qn(i)}const tu={1:16,2:13.5,3:11.5,4:10,5:10,6:8,7:5,9:9.5},Io=["#f4f4f2","#f4f4f2","#d0d2d4","#2a2c30","#1f3b70","#8a1c1c","#7d8a93","#4a5a3a","#c9b48a","#9a9ea3"],Lx=[{len:4.4,r:1.3,sf:1,colors:Io},{len:11.5,r:2.6,sf:.85,colors:["#d8322a","#2f6db3","#e2b021","#2f9e97","#7a4fa3"]},{len:4.4,r:1.3,sf:1.05,colors:["#f2c200"]},{len:5.2,r:1.5,sf:.95,colors:["#f4f4f2","#e9e4d2","#2f6db3","#f4f4f2","#9aa0a6","#e2b021"]},{len:5.6,r:1.5,sf:.9,colors:["#f4f4f2","#f4f4f2","#2f5d9a","#b3261e","#d0d2d4"]},{len:1.9,r:.6,sf:1.15,colors:["#d8322a","#f2c200","#2f9e60","#f47b20","#f4f4f2"]}],eu=["#2b3550","#30343c","#1e1e1e","#5a5146","#6b6f78","#3d4a5c","#7a6a55","#22303f"],nu=["#2d4a7a","#7a2d2d","#3d3d3d","#d9d2c3","#5b7a3a","#a86b2d","#6b4a8a","#c94f3d","#1e1e1e","#8fa8c8","#e6e1d6"],iu=new ee().makeScale(0,0,0),Px=new Z(1.6,.12,.06),Ux=new Z(.5,.03,.02),Fx=s=>s.code>=2&&s.code<=7&&!s.bridge&&s.len>20;class Nx{constructor(t,e,n,i,r,o,a=90){this.R=t,this.G=e,this.sig=n,this.nCar=r,this.nPed=o,this.nPark=a,this.cars=[],this.peds=[],this.kindMesh=[],this.pedBodies=[],this.pedLimbs=[],this.obstacles=[],this.hold=new Map,this.jn=new Map,this.blockers=[],this.px=0,this.pz=0,this.tmpM=new ee,this.q=new tn,this.e=new Ye,this.P=new N,this.S=new N(1,1,1),this.onPedHit=null,this.crowd=null,this.pedD=new Map,this.catMesh=null,this.cats=[],this.catAt=[1e9,1e9],this.meowT=6,this.onMeow=null,this.parkMesh=null,this.parked=[],this.parkAt=[1e9,1e9],this.driveWays=t.ways.filter(u=>u.code!==8&&u.code!==7&&u.len>25),this.walkWays=t.ways.filter(u=>u.code>=2&&u.code<=7&&!u.bridge&&u.len>20),new ae({vertexColors:!0});const c=(u,A,g,p=1)=>u.flatMap(m=>[-A,A].map(x=>dl(0).scale(p,p,p).translate(x,g,m)));this.carMesh=new ue(Yt([Wc("#ffffff",0),...c([ve.wheelZ,-1.36],ve.wheelX,ve.wheelR)]),vf(),r);const l=yf(),h=u=>Math.max(3,Math.ceil(r*u)+2),f=new ue(Yt([Wc("#ffffff",0),Nt(.56,.15,.22,0,1.55,-.3,new Z("#fff6c8")),...c([ve.wheelZ,-1.36],ve.wheelX,ve.wheelR)]),this.carMesh.material,h(.3));this.kindMesh=[this.carMesh,new ue(Sx(),l,h(.14)),f,new ue(Ix(),l,h(.22)),new ue(bx(),l,h(.18)),new ue(Bx(),l,h(.22))],this.headMesh=new ue(Oo(!0),new Ue({color:"#fff4d6"}),r+4),this.tailMesh=new ue(Oo(!1),new Ue({color:"#ffffff"}),r+4),this.beamMat=new Ue({map:qs(!1),transparent:!0,opacity:0,blending:si,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12}),this.beamMesh=new ue(new Fe(5,11).rotateX(-Math.PI/2).translate(0,.14,7),this.beamMat,r+4),this.beamMesh.count=0,this.beamMesh.frustumCulled=!1,this.beamMesh.renderOrder=4,this.beamMesh.visible=!1,i.add(this.beamMesh);const d=pl(new ae({vertexColors:!0}));this.pedBodies=[0,1,2].map(u=>new ue(Dx(u),d,o)),this.pedLimbs=[Zh(),Zh(),$h(),$h()].map(u=>new ue(u,d,o));for(const u of[...this.kindMesh,this.headMesh,this.tailMesh,...this.pedBodies,...this.pedLimbs])u.count=0,u.frustumCulled=!1,u.castShadow=u!==this.headMesh&&u!==this.tailMesh,i.add(u)}rank(t){return t===9?3.5:t}junc(t){let e=this.jn.get(t);if(!e){let n=0,i=99,r=0;const o=[];for(const c of this.R.nodes[t].ways){const l=this.R.ways[c.w];if(l.code===7||l.code===8)continue;n++;const h=this.rank(l.code);h<i&&(i=h,o.length=0),h===i&&o.push(this.R.dirAt(l,c.end)),r=Math.max(r,h)}const a=o.length===1||o.length===2&&o[0][0]*o[1][0]+o[0][1]*o[1][1]<-.5;this.jn.set(t,e={n,top:i,pri:r>i&&a})}return e}rnd(t){return t[Math.floor(Math.random()*t.length)]}pose(t,e,n,i){const r=n===1?e:t.len-e,o=t.cum;let a=0,c=0,l=o.length-1;for(;c<l;){const C=c+l+1>>1;o[C]<=r?c=C:l=C-1}a=Math.min(c,o.length-2);const h=Math.max(0,Math.min(1,(r-o[a])/(o[a+1]-o[a]||1))),f=t.pts[2*a],d=t.pts[2*a+1],u=t.pts[2*a+2],A=t.pts[2*a+3];let g=(u-f)*n,p=(A-d)*n;const m=Math.hypot(g,p)||1;g/=m,p/=m;const x=-p,M=g;if(t.hw){const C=this.R.halfAt(t,a,h),S=t.width/2;i=Math.abs(i)<=S?i*(C/S):Math.sign(i)*Math.max(.3,C-.5)}const v=f+(u-f)*h+x*i,w=d+(A-d)*h+M*i,E=t.ys?this.R.yAt(t,a)*(1-h)+this.R.yAt(t,a+1)*h:this.G.H(v,w);return{x:v,y:E,z:w,dx:g,dz:p}}parkSides(t){return t.bridge||t.code<4||t.code>6||t.len<30?0:(t.oneway?t.width>=8:t.width>=10)?2:t.oneway&&t.width>=6?1:0}laneOff(t){const e=this.parkSides(t),n=t.width/2;if(e&&t.oneway)return e===2?0:-Math.max(0,Math.min(.6,n-2.4));const i=t.oneway?t.lanes>=2?(Math.random()<.5?-1:1)*t.width/4:0:Math.min(t.width/4,2.2)*(t.lanes>=4?1.4:1);return e?Math.min(i,n-3.2):i}spawnCar(t,e,n,i,r,o){for(let a=0;a<30;a++){const c=Math.random()*Math.PI*2,l=(o?30:120)+Math.pow(Math.random(),1.4)*(o?330:260),h=Math.random()<.65,f=this.R.nearest(e+Math.cos(c)*l,n+Math.sin(c)*l,70,w=>w.code!==8&&w.code!==7&&w.len>25&&(!h||w.code<=4));if(!f)continue;const d=Math.hypot(f.px-e,f.pz-n);if(d<(o?25:110)||d>420||!o&&((f.px-e)*i+(f.pz-n)*r)/d>.5&&d<250)continue;const u=f.w,A=u.oneway||Math.random()<.5?1:-1,g=u.cum[f.k]+(u.cum[f.k+1]-u.cum[f.k])*f.t,p=A===1?g:u.len-g;if(this.cars.some(w=>w.alive&&Math.abs(w.x-f.px)<11&&Math.abs(w.z-f.pz)<11&&(w.way!==u||w.dir===A)))continue;const m=Math.random();let x=m<.17?2:m<.27?3:m<.34?4:m<.45?5:m<.52?1:0;x===1&&u.code>3&&(x=0),x===4&&u.code>5&&(x=3);const M=Lx[x],v=t||{};Object.assign(v,{way:u,dir:A,s:p,v:tu[u.code]*.7,lane:this.laneOff(u)+(x===5?.5:0),kind:x,col:new Z(this.rnd(M.colors)),stun:0,honk:0,len:M.len,alive:!0,x:0,y:0,z:0,yaw:0,pitch:0,ox:0,oz:0,brk:0,pedWait:0,sf:(.85+Math.random()*.3)*M.sf,nx:null,left:!1,nd:1,yieldT:0,faceT:0,stuckT:0,roll:0,ghostT:0,atRed:!1});{const w=this.pose(u,p,A,v.lane);v.x=w.x,v.z=w.z,v.yaw=Math.atan2(w.dx,w.dz)}return v.ob={x:v.x,z:v.z,r:M.r,vx:0,vz:0,hit:()=>{v.stun=2.5,v.v=0}},v}return null}pickNext(t){const e=t.way,n=t.dir===1?e.b:e.a,r=this.R.nodes[n].ways.filter(d=>d.w!==e.i&&this.R.ways[d.w].code!==8&&this.R.ways[d.w].code!==7&&!(this.R.ways[d.w].oneway&&d.end===1));if(t.nx=null,t.left=!1,t.nd=1,!r.length)return;const[o,a]=(()=>{const d=this.pose(e,Math.max(0,e.len-3),t.dir,0);return[d.dx,d.dz]})();let c=r[0],l=-1e9,h=0,f=1;for(const d of r){const u=this.R.ways[d.w],A=d.end===0?1:-1,g=this.pose(u,Math.min(3,u.len*.5),A,0),p=g.dx*o+g.dz*a,m=p*.6+(5-Math.min(5,u.code))*.15+Math.random()*1.1;m>l&&(l=m,c=d,f=p,h=g.dx*-a+g.dz*o)}t.nx={w:c.w,end:c.end},t.left=h<-.45,t.nd=f}nextWay(t){const e=t.way;t.nx||this.pickNext(t);const n=t.nx;return t.nx=null,t.left=!1,t.nd=1,t.yieldT=0,n?(t.way=this.R.ways[n.w],t.dir=n.end===0?1:-1,t.s=0,t.lane=this.laneOff(t.way),!0):e.oneway||Math.hypot(t.x-this.px,t.z-this.pz)>70?!1:(t.dir=t.dir===1?-1:1,t.s=0,!0)}update(t,e,n){const i=e.x,r=e.z,[o,a]=e.fwd;for(this.px=i,this.pz=r;this.cars.length<this.nCar;){const A=this.spawnCar(null,i,r,o,a,!0);if(!A)break;this.cars.push(A)}for(const A of this.cars)if(!A.alive||Math.hypot(A.x-i,A.z-r)>520){const g=this.spawnCar(A,i,r,o,a,!1);A.alive=!!g}for(const[A,g]of this.hold)g.t-=t,g.age+=t,(g.t<=0||!g.a.alive)&&this.hold.delete(A);for(const A of this.cars){if(!A.alive)continue;const g=A.way;let p=(tu[g.code]??9)*A.sf;A.stun>0&&(A.stun-=t,p=0);const m=g.len-A.s,x=A.dir===1?g.b:g.a,M=this.sig.stopDist(x);if(A.atRed=!1,M>0){const K=this.sig.state(x,g.i),et=m-M;if(A.atRed=K!=="g"&&et>-1&&et<60,K!=="g"&&et>-1&&!(K==="y"&&et<A.v*.9))p=Math.min(p,Math.max(0,Math.sqrt(Math.max(0,2*3.5*(et-1)))));else if(K==="g"&&et>-1&&et<16&&(!A.nx&&!A.left&&this.pickNext(A),A.left&&A.yieldT<7)){const W=this.pose(g,A.s,A.dir,0);let it=!1;for(const at of this.cars){if(at===A||!at.alive||at.way===g||(at.dir===1?at.way.b:at.way.a)!==x)continue;const ht=at.way.len-at.s;if(!(ht>M+24||at.v<1.2&&ht>M-1)&&Math.sin(at.yaw)*W.dx+Math.cos(at.yaw)*W.dz<-.6){it=!0;break}}if(!it&&e.speed>3){const at=this.R.nodes[x],ht=at.x-i,rt=at.z-r,vt=Math.hypot(ht,rt);vt<M+30&&vt>2&&(e.vx*ht+e.vz*rt)/(vt*e.speed)>.8&&(e.vx*W.dx+e.vz*W.dz)/e.speed<-.6&&(it=!0)}it&&(p=Math.min(p,Math.max(0,Math.sqrt(Math.max(0,2*3.5*(et-1))))),A.v<.5&&(A.yieldT+=t))}}else if(m<30){const K=this.junc(x);if(K.n>=3){const et=this.hold.get(x),W=Math.max(0,Math.sqrt(Math.max(0,2*3.5*(m-7))));if(K.pri&&this.rank(g.code)===K.top)A.nx||this.pickNext(A),A.nd<.75&&m<18&&(p=Math.min(p,6.5)),et&&et.a!==A&&et.in&&!et.pri?p=Math.min(p,W):(!et||!et.pri||et.a===A)&&this.hold.set(x,{a:A,t:2.5,pri:!0,in:m<7,age:et&&et.a===A?et.age:0});else if(m<18){p=Math.min(p,6.5);const it=A.yieldT>9,at=!!et&&et.a!==A&&et.age>6;et&&et.a!==A&&!at&&!(it&&!et.in)?(p=Math.min(p,W),A.v<.5&&(A.yieldT+=t)):m<11&&this.hold.set(x,{a:A,t:5,pri:!1,in:m<7||it||at||!!et&&et.a===A&&et.in,age:et&&et.a===A?et.age:0})}}}const v=this.pose(g,A.s,A.dir,A.lane);let w=1e9,E=!1;const C=(K,et,W,it)=>{const at=K-v.x,ht=et-v.z,rt=at*v.dx+ht*v.dz;if(rt<=0||rt>30)return;const vt=Math.abs(-at*v.dz+ht*v.dx);if(!(vt>2.2)){if(it!==void 0&&Math.sin(it)*v.dx+Math.cos(it)*v.dz<-.5){if(vt>1.1)return;rt<14&&(E=!0)}w=Math.min(w,rt-W/2-A.len/2)}};A.ghostT>0?A.ghostT-=t:A.stuckT>30&&!A.atRed&&(A.ghostT=5,A.stuckT=0);const S=A.ghostT>0;if(!S)for(const K of this.cars)K!==A&&K.alive&&Math.abs(K.x-v.x)<32&&Math.abs(K.z-v.z)<32&&C(K.x,K.z,K.len,K.yaw);if(E&&A.v<.4?(A.faceT+=t,A.faceT>2.5&&(A.ghostT=4,A.faceT=0)):A.faceT=0,C(i,r,4.4),!S){for(let K=0;K<this.blockers.length;K+=4)if(Math.abs(this.blockers[K]-v.x)<34&&Math.abs(this.blockers[K+1]-v.z)<34){if(this.blockers[K+2]*v.dx+this.blockers[K+3]*v.dz<-.3)continue;C(this.blockers[K],this.blockers[K+1],9.6)}}if(A.pedWait<6){let K=!1;for(const et of this.peds){if(!et.alive||Math.abs(et.x-v.x)>16||Math.abs(et.z-v.z)>16)continue;const W=et.x-v.x,it=et.z-v.z,at=W*v.dx+it*v.dz;at<=A.len/2||at>14+A.len/2||Math.abs(-W*v.dz+it*v.dx)>1.35||(w=Math.min(w,at-A.len/2-.4),K=!0)}K&&A.v<.5?A.pedWait+=t:K||(A.pedWait=0)}else A.pedWait+=t,A.pedWait>9&&(A.pedWait=0);w<1e8&&(p=Math.min(p,Math.max(0,(w-3)*.9)),w<6&&Math.hypot(i-v.x,r-v.z)<9&&e.speed<1&&(A.honk+=t)),A.brk=p<A.v-.3||A.v<.3&&p<.3?1:Math.max(0,A.brk-t*4);const _=p>A.v?2.6:6;if(A.v+=Math.sign(p-A.v)*Math.min(Math.abs(p-A.v),_*t),A.s+=A.v*t,A.stuckT=A.v<.3&&!A.atRed?A.stuckT+t:A.v<.3?A.stuckT:0,A.stuckT>45&&Math.hypot(A.x-i,A.z-r)>90){A.alive=!1;continue}let y=!1;if(A.s>=g.len){const K=this.hold.get(x);K&&K.a===A&&(K.t=Math.min(K.t,K.pri?.7:1.6));const et=A.s-g.len;if(!this.nextWay(A)){A.alive=!1;continue}A.s=et,y=!0}const B=this.pose(A.way,A.s,A.dir,A.lane);y&&A.x!==0&&(A.ox=A.x+Math.sin(A.yaw)*A.v*t-B.x,A.oz=A.z+Math.cos(A.yaw)*A.v*t-B.z,Math.hypot(A.ox,A.oz)>9&&(A.ox=A.oz=0));const I=Math.exp(-t*Math.max(.8,A.v*.28));A.ox*=I,A.oz*=I;const R=B.x+A.ox,k=B.z+A.oz,Q=R-A.x,P=k-A.z,z=Math.hypot(Q,P);let q=(z>.02&&A.x!==0&&z<3?Math.atan2(Q,P):Math.atan2(B.dx,B.dz))-A.yaw;q=Math.atan2(Math.sin(q),Math.cos(q)),A.yaw+=q*Math.min(1,t*7),A.ob.vx=Q/Math.max(t,.001),A.ob.vz=P/Math.max(t,.001),A.x=R,A.z=k;const j=A.way.ys?B.y:this.G.H(B.x+B.dx*1.5,B.z+B.dz*1.5),nt=A.way.ys?B.y:this.G.H(B.x-B.dx*1.5,B.z-B.dz*1.5);if(A.y=A.way.ys?B.y+.05:(j+nt)/2,A.pitch=Math.atan2(j-nt,3),A.way.ys)A.roll=0;else{const K=this.G.H(B.x-B.dz*.8,B.z+B.dx*.8),et=this.G.H(B.x+B.dz*.8,B.z-B.dx*.8);A.roll+=(Math.atan2(K-et,1.6)-A.roll)*Math.min(1,t*8),A.y=Math.max(A.y,(K+et)/2-.05)}A.ob.x=A.x,A.ob.z=A.z}this.obstacles=this.cars.filter(A=>A.alive&&Math.hypot(A.x-i,A.z-r)<30).map(A=>A.ob),this.updateParked(i,r);let c=0;const l=[0,0,0,0,0,0],h=this.tmpM,f=this.q,d=this.P,u=this.S;for(const A of this.cars){if(!A.alive)continue;this.e.set(-A.pitch,A.yaw,-A.roll,"YXZ"),f.setFromEuler(this.e),d.set(A.x,A.y,A.z),h.compose(d,f,u);const g=this.kindMesh[A.kind];l[A.kind]>=g.instanceMatrix.count||(g.setMatrixAt(l[A.kind],h),g.setColorAt(l[A.kind]++,A.col),c<this.beamMesh.instanceMatrix.count&&(this.beamMesh.setMatrixAt(c,h),A.kind===0||A.kind===2?(this.headMesh.setMatrixAt(c,h),this.tailMesh.setMatrixAt(c,h),this.tailMesh.setColorAt(c,A.brk>.3?Px:Ux)):(this.headMesh.setMatrixAt(c,iu),this.tailMesh.setMatrixAt(c,iu)),c++))}this.kindMesh.forEach((A,g)=>{A.count=l[g],A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0)}),this.headMesh.count=this.tailMesh.count=this.beamMesh.count=c,this.beamMat.opacity=n*.3,this.beamMesh.visible=n>.05;for(const A of[this.headMesh,this.tailMesh,this.beamMesh])A.instanceMatrix.needsUpdate=!0;this.tailMesh.instanceColor&&(this.tailMesh.instanceColor.needsUpdate=!0),this.updatePeds(t,e)}near(t,e,n){for(const i of this.cars)if(i.alive&&Math.abs(i.x-t)<n&&Math.abs(i.z-e)<n)return!0;return!1}pedSide(t,e=1){if(t.code===7)return(Math.random()-.5)*t.width*.8;const n=t.width/2+.7+Math.random()*1.3;return t.oneway&&t.code<=5?n*e:n*(Math.random()<.5?-1:1)}spawnPed(t,e,n,i){const r=!!this.crowd&&this.crowd.near(e,n)&&Math.random()<.7;for(let o=0;o<20;o++){const a=this.R.nearest(e+(Math.random()-.5)*360,n+(Math.random()-.5)*360,50,Fx);if(!a||r&&o<13&&!this.crowd.in(a.px,a.pz))continue;const c=Math.hypot(a.px-e,a.pz-n);if(c<(i?12:80)||c>180)continue;const l=a.w,h=Math.random()<.5?1:-1,f=l.cum[a.k]+(l.cum[a.k+1]-l.cum[a.k])*a.t,d=t||{},u=Math.random()<.07;Object.assign(d,{way:l,dir:h,s:h===1?f:l.len-f,side:this.pedSide(l,h),v:1.05+Math.random()*.6,ex:0,ez:0,tx:0,tz:0,hold:0,ox:0,oz:0,nw:-1,ne:0,ns:0,cu:1,cx0:0,cz0:0,cd:1,chk:Math.random(),x:0,y:0,z:0,yaw:0,ph:Math.random()*6,col:new Z(this.rnd(nu)),col2:new Z(this.rnd(eu)),variant:Math.random()<.45?0:Math.random()<.7?1:2,alive:!0,wait:0,sc:u?.6+Math.random()*.12:.9+Math.random()*.18,run:0});{const A=this.pose(d.way,d.s,d.dir,d.side);d.x=A.x,d.z=A.z,d.yaw=Math.atan2(A.dx,A.dz)}return d}return null}pedDist(t){const e=this.sig.stopDist(t);if(e>0)return e-2.2;let n=this.pedD.get(t);if(n===void 0){n=0;for(const i of this.R.nodes[t].ways){const r=this.R.ways[i.w];r.code!==7&&r.code!==8&&(n=Math.max(n,r.width/2))}n=Math.max(2,n+1.2),this.pedD.set(t,n)}return n}pedTurn(t){const e=t.way,n=t.dir===1?e.b:e.a,i=this.R.nodes[n],r=this.sig.stopDist(n),o=this.pedDist(n),a=t.x-t.ex,c=t.z-t.ez;if(t.nw<0){const A=i.ways.filter(v=>{const w=this.R.ways[v.w];return v.w!==e.i&&w.code>=2&&w.code<=7&&!w.bridge&&w.len>7});if(!A.length||Math.random()<.15){t.dir=t.dir===1?-1:1,t.s=Math.min(Math.max(.5,e.len-3),o),t.side=-t.side;return}const g=this.rnd(A),p=this.R.ways[g.w],m=g.end===0?1:-1,x=Math.max(.5,Math.min(p.len-3,o));let M=this.pedSide(p,m);if(p.code!==7&&!(p.oneway&&p.code<=5)){const v=this.pose(p,x,m,M),w=this.pose(p,x,m,-M);Math.hypot(w.x-a,w.z-c)<Math.hypot(v.x-a,v.z-c)&&(M=-M)}t.nw=g.w,t.ne=g.end,t.ns=M}const l=this.R.ways[t.nw],h=t.ne===0?1:-1,f=Math.max(.5,Math.min(l.len-3,o)),d=this.pose(l,f,h,t.ns),u=Math.hypot(d.x-a,d.z-c);if(r>0&&u>5){const A=this.pose(e,t.s,t.dir,0),g=(d.x-A.x)*-A.dz+(d.z-A.z)*A.dx,p=e.code!==7&&Math.abs(g)>1.5&&g*t.side<0,m=this.sig.state(n,e.i);if(p?m!=="r":m!=="g"){t.wait=.4;return}}t.way=l,t.dir=h,t.s=f,t.side=t.ns,t.nw=-1,t.ox=t.oz=0,u>.3&&u<45&&(t.cx0=a,t.cz0=c,t.cd=u,t.cu=0)}updatePeds(t,e){const n=e.x,i=e.z,r=e.speed;for(;this.peds.length<this.nPed;){const u=this.spawnPed(null,n,i,!0);if(!u)break;this.peds.push(u),Math.random()<.3&&this.peds.length<this.nPed&&this.peds.push({...u,side:u.side+(u.side<0?-.62:.62),ph:u.ph+1.7,col:new Z(this.rnd(nu)),col2:new Z(this.rnd(eu)),variant:Math.floor(Math.random()*3),sc:.9+Math.random()*.18})}for(const u of this.peds)if(!u.alive||Math.hypot(u.x-n,u.z-i)>215){const A=this.spawnPed(u,n,i,!1);u.alive=!!A}let o=0;const a=[0,0,0],c=this.tmpM,l=this.q,h=this.P,f=new N,d=this.e;for(const u of this.peds){if(!u.alive)continue;f.setScalar(u.sc);const A=u.x-n,g=u.z-i,p=Math.hypot(A,g);if(u.run=Math.max(0,u.run-t*1.5),p<16&&r>1.5){const q=e.vx/r,j=e.vz/r,nt=A*q+g*j,K=-A*j+g*q;if(nt>-1.5&&nt<3+r*1.25&&Math.abs(K)<2.4){const et=K>=0?1:-1,W=3.1-Math.abs(K);u.tx=u.ex-j*et*W,u.tz=u.ez+q*et*W;const it=Math.hypot(u.tx,u.tz);it>5&&(u.tx*=5/it,u.tz*=5/it),u.hold=1.6,u.run=1}}if(u.hold>0)u.hold-=t;else{const q=Math.exp(-t*.9);u.tx*=q,u.tz*=q}const m=Math.min(1,t*6);u.ex+=(u.tx-u.ex)*m,u.ez+=(u.tz-u.ez)*m;const x=u.wait<=0;if(x?u.cu<1?u.cu=Math.min(1,u.cu+u.v*t/u.cd):u.s+=u.v*t:u.wait-=t,u.cu>=1&&x){const q=this.pedDist(u.dir===1?u.way.b:u.way.a);u.s>u.way.len-q&&(u.s=Math.max(0,u.way.len-q),this.pedTurn(u))}if(u.chk-=t,u.chk<=0&&u.cu>=1&&u.way.code!==7){u.chk=.8+Math.random()*.4;const q=this.pose(u.way,u.s,u.dir,u.side),j=this.R.nearest(q.x,q.z,12,nt=>nt!==u.way&&nt.code!==7&&nt.code!==8&&!nt.bridge);j&&j.d<this.R.halfAt(j.w,j.k,j.t)+.4&&Math.abs(u.side)<u.way.width/2+9&&(u.side+=Math.sign(u.side||1)*1.2)}const M=this.pose(u.way,u.s,u.dir,u.side);let v=M.x+u.ex,w=M.z+u.ez;u.cu<1&&(v=u.cx0+(M.x-u.cx0)*u.cu+u.ex,w=u.cz0+(M.z-u.cz0)*u.cu+u.ez);{const q=v-n,j=w-i,nt=Math.hypot(q,j);if(nt<1.5&&nt>.01){const K=(1.5-nt)/nt;u.ex+=q*K,u.ez+=j*K,u.tx=u.ex,u.tz=u.ez,u.hold=1,v+=q*K,w+=j*K}}const E=v-u.x,C=w-u.z,S=Math.hypot(E,C),_=S/Math.max(t,.001);let B=(S>.004&&S<2?Math.atan2(E,C):Math.atan2(M.dx,M.dz))-u.yaw;B=Math.atan2(Math.sin(B),Math.cos(B)),u.yaw+=B*Math.min(1,t*9);const I=_>.25&&S<2;if(I&&(u.ph+=Math.min(_,5)*t*3.6),u.x=v,u.z=w,u.y=this.G.H(v,w)+(u.way.code!==7&&u.cu>=1?.12:.03),o>=this.nPed)continue;const R=I?Math.sin(u.ph)*(.5+.35*u.run):0,k=I?Math.abs(Math.cos(u.ph))*.035*u.sc:0,Q=Math.sin(u.yaw),P=Math.cos(u.yaw),z=u.y+k;d.set(I?.05+.12*u.run:0,u.yaw,0,"YXZ"),l.setFromEuler(d),h.set(u.x,z,u.z),c.compose(h,l,f);const T=this.pedBodies[u.variant];T.setMatrixAt(a[u.variant],c),T.setColorAt(a[u.variant]++,u.col);for(let q=0;q<4;q++){const j=q<2,nt=(q%2?1:-1)*(j?fo.shoulderX:fo.hipX)*u.sc,K=(j?fo.shoulder:fo.hip)*u.sc,et=(q%2?1:-1)*(j?-R*.8:R);!j&&u.variant===2?d.set(et*.35,u.yaw,0,"YXZ"):d.set(et,u.yaw,0,"YXZ"),l.setFromEuler(d),h.set(u.x+P*nt,z+K,u.z-Q*nt),c.compose(h,l,f);const W=this.pedLimbs[q];W.setMatrixAt(o,c),W.setColorAt(o,j?u.col:u.col2)}o++}this.pedBodies.forEach((u,A)=>{u.count=a[A],u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)});for(const u of this.pedLimbs)u.count=o,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0);this.updateCats(n,i,r)}updateCats(t,e,n){if(!this.catMesh){const i=o=>(o=o.index?o.toNonIndexed():o,o.deleteAttribute("uv"),o),r=Yt([i(new ye(1,8,6).scale(.1,.15,.13).translate(0,.15,0)),i(new ye(1,8,6).scale(.085,.1,.09).translate(0,.2,.05)),i(new ye(.075,8,6).translate(0,.35,.07)),i(new Ki(.03,.06,4).translate(-.045,.43,.06)),i(new Ki(.03,.06,4).translate(.045,.43,.06)),i(new Gt(.018,.022,.3,5).rotateZ(Math.PI/2).rotateY(.5).translate(.1,.03,-.12))]);this.catMesh=new ue(r,new ae,14),this.catMesh.count=0,this.catMesh.frustumCulled=!1,this.catMesh.castShadow=!0,this.carMesh.parent.add(this.catMesh)}if(Math.hypot(t-this.catAt[0],e-this.catAt[1])>40){this.catAt=[t,e];const i=150,r=[],o=["#d98a3d","#2a2a2a","#f1ede4","#8a8a86","#c9a26b","#5b4a3a","#e6c9a0"],a=(l,h,f)=>{const d=Math.sin(l*12.9898+h*78.233+f*37.719)*43758.5453;return d-Math.floor(d)};for(const l of this.R.ways)if(!(l.code<4||l.code>7||l.bridge||l.len<24||Math.hypot(l.pts[0]-t,l.pts[1]-e)>i+l.len))for(let h=0,f=Math.max(1,Math.round(l.len/35));h<f;h++){if(a(l.i,h,3)>.16*Math.min(1,l.len/35))continue;const d=a(l.i,h,5)<.5?-1:1,u=this.pose(l,Math.min(l.len-6,12+h*35),1,d*(l.width/2+2.1)),A=Math.hypot(u.x-t,u.z-e);A<i&&r.push([u.x,u.z,Math.atan2(u.dx,u.dz)-d*(1.2+a(l.i,h,9)),Math.floor(a(l.i,h,11)*o.length),A])}r.sort((l,h)=>l[4]-h[4]),this.cats=r.slice(0,14);const c=new Z;this.cats.forEach(([l,h,f,d],u)=>{this.q.setFromAxisAngle(new N(0,1,0),f),this.P.set(l,this.G.H(l,h)+.1,h),this.tmpM.compose(this.P,this.q,this.S),this.catMesh.setMatrixAt(u,this.tmpM),this.catMesh.setColorAt(u,c.set(o[d]))}),this.catMesh.count=this.cats.length,this.catMesh.instanceMatrix.needsUpdate=!0,this.catMesh.instanceColor&&(this.catMesh.instanceColor.needsUpdate=!0)}this.meowT-=1/60,this.meowT<0&&n<4&&this.cats.some(i=>Math.hypot(i[0]-t,i[1]-e)<9)&&(this.meowT=7+Math.random()*8,this.onMeow?.())}updateParked(t,e){if(this.parkMesh||(this.parkMesh=new ue(this.carMesh.geometry,this.carMesh.material,this.nPark),this.parkMesh.castShadow=!0,this.parkMesh.frustumCulled=!1,this.parkMesh.count=0,this.carMesh.parent.add(this.parkMesh)),Math.hypot(t-this.parkAt[0],e-this.parkAt[1])>50){this.parkAt=[t,e];const n=230,i=[],r=(d,u,A)=>{const g=Math.sin(d*12.9898+u*78.233+A*37.719)*43758.5453;return g-Math.floor(g)};for(const d of this.R.ways){const u=this.parkSides(d);if(!u)continue;const A=u===2;if(Math.hypot(d.pts[0]-t,d.pts[1]-e)>n+d.len)continue;const g=6.4,p=Math.floor((d.len-22)/g);for(let m=0;m<p;m++)for(const x of A?[-1,1]:[1]){if(r(d.i,m,x)>.42)continue;const M=11+(m+.5)*g,v=d.width/2,w=this.pose(d,M,1,x*(v-1.08));if(d.hw&&this.R.halfAt(d,Math.min(d.hw.length-2,Math.floor(M/5)))<v-.2)continue;const E=Math.hypot(w.x-t,w.z-e);E>n||i.push([w.x,w.z,Math.atan2(w.dx,w.dz)+(x<0&&!d.oneway?Math.PI:0),Math.floor(r(d.i,m,7)*Io.length),E])}}i.sort((d,u)=>d[4]-u[4]);const o=this.tmpM,a=this.q,c=this.P,l=this.S,h=new Z;let f=0;this.parked=[];for(const[d,u,A,g]of i.slice(0,this.nPark)){const p=this.G.H(d+Math.sin(A)*1.4,u+Math.cos(A)*1.4),m=this.G.H(d-Math.sin(A)*1.4,u-Math.cos(A)*1.4);this.e.set(-Math.atan2(p-m,2.8),A,0,"YXZ"),a.setFromEuler(this.e),c.set(d,(p+m)/2,u),o.compose(c,a,l),this.parkMesh.setMatrixAt(f,o),this.parkMesh.setColorAt(f++,h.set(Io[g]==="#f2c200"?"#8a8f96":Io[g]));for(const x of[-1.1,1.1])this.parked.push({x:d+Math.sin(A)*x,z:u+Math.cos(A)*x,r:-.25,vx:0,vz:0})}this.parkMesh.count=f,this.parkMesh.instanceMatrix.needsUpdate=!0,this.parkMesh.instanceColor&&(this.parkMesh.instanceColor.needsUpdate=!0)}for(const n of this.parked)Math.abs(n.x-t)<12&&Math.abs(n.z-e)<12&&this.obstacles.push(n)}dots(){return this.cars.filter(t=>t.alive).map(t=>[t.x,t.z])}}const In=4;class Qx{constructor(t,e,n){this.cv=t;const[i,r,o,a]=n.bounds;this.x0=i,this.z0=r;const c=Math.ceil((o-i)/In),l=Math.ceil((a-r)/In);this.bg=document.createElement("canvas"),this.bg.width=c,this.bg.height=l;const h=this.bg.getContext("2d"),f=h.createImageData(c,l);for(let d=0;d<l;d++)for(let u=0;u<c;u++){const A=n.kindAt(i+u*In,r+d*In),g=(d*c+u)*4,p=A===1?[38,70,92]:A===2?[70,92,58]:[58,60,64];f.data[g]=p[0],f.data[g+1]=p[1],f.data[g+2]=p[2],f.data[g+3]=255}h.putImageData(f,0,0),h.lineCap=h.lineJoin="round";for(const d of[0,1])for(const u of e.ways){if(u.code===8)continue;const A=u.code<=3;if(d===0&&!A)h.strokeStyle="#8b8d92",h.lineWidth=Math.max(1.2,u.width/In);else if(d===1&&A)h.strokeStyle="#d9d2bd",h.lineWidth=Math.max(2,u.width/In);else continue;h.beginPath();for(let g=0;g<u.pts.length;g+=2){const p=(u.pts[g]-i)/In,m=(u.pts[g+1]-r)/In;g?h.lineTo(p,m):h.moveTo(p,m)}h.stroke()}this.ctx=t.getContext("2d")}draw(t,e,n,i,r=[],o=[]){const a=this.cv,c=this.ctx,l=a.classList.contains("big"),h=l?600:300;a.width!==h&&(a.width=a.height=h);const f=l?.5:1.15;c.save(),c.fillStyle="#26292e",c.fillRect(0,0,h,h),c.translate(h/2,h/2),l||c.rotate(Math.PI+t.yaw),c.scale(f,f);const d=(t.x-this.x0)/In,u=(t.z-this.z0)/In;c.drawImage(this.bg,-d,-u);const A=(g,p)=>[(g-this.x0)/In-d,(p-this.z0)/In-u];if(n.length>=4){c.strokeStyle="#ffd84a",c.lineWidth=3.2/f*1.6,c.lineJoin=c.lineCap="round",c.beginPath();for(let g=0;g<n.length;g+=2){const[p,m]=A(n[g],n[g+1]);g?c.lineTo(p,m):c.moveTo(p,m)}c.stroke()}c.fillStyle="#e8e8e8";for(const[g,p]of i.dots()){const[m,x]=A(g,p);c.fillRect(m-1.2,x-1.2,2.4,2.4)}c.textAlign="center",c.textBaseline="middle";for(const g of r){const[p,m]=A(g.x,g.z);c.save(),c.translate(p,m),l||c.rotate(-(Math.PI+t.yaw)),c.scale(1/f,1/f),c.font=`bold ${l?20:15}px system-ui, sans-serif`,c.lineWidth=3,c.strokeStyle="#1b1e24",c.fillStyle=g.found?"#ffd84a":"#ffffff";const x=g.found?"★":"?";c.strokeText(x,0,0),c.fillText(x,0,0),l&&g.found&&(c.font="12px system-ui, sans-serif",c.strokeText(g.name,0,16),c.fillStyle="#fff",c.fillText(g.name,0,16)),c.restore()}for(const g of o){const[p,m]=A(g.x,g.z);c.save(),c.translate(p,m),l||c.rotate(-(Math.PI+t.yaw)),c.scale(1/f,1/f),c.fillStyle="#14324f",c.strokeStyle="#ffffff",c.lineWidth=2,c.beginPath(),c.arc(0,0,l?12:10,0,Math.PI*2),c.fill(),c.stroke(),c.font=`${l?15:13}px system-ui, sans-serif`,c.fillStyle="#fff",c.fillText(g.icon,0,1),l&&(c.font="12px system-ui, sans-serif",c.lineWidth=3,c.strokeStyle="#1b1e24",c.strokeText(g.name,0,22),c.fillText(g.name,0,22)),c.restore()}if(e){const[g,p]=A(e.x,e.z);c.fillStyle="#ffd84a",c.strokeStyle="#1b1e24",c.lineWidth=2/f,c.beginPath(),c.arc(g,p,7/f,0,Math.PI*2),c.fill(),c.stroke()}c.restore(),c.save(),c.translate(h/2,h/2),l&&c.rotate(-t.yaw+Math.PI),c.fillStyle="#f2c200",c.strokeStyle="#1b1e24",c.lineWidth=2,c.beginPath(),c.moveTo(0,-12),c.lineTo(8,9),c.lineTo(0,4),c.lineTo(-8,9),c.closePath(),c.fill(),c.stroke(),c.restore()}}const su=700;class kx{constructor(){this.group=new me,this.pos=new Float32Array(su*18),this.head=0,this.last=[null,null],this.NS=90,this.sp=new Float32Array(270),this.sc=new Float32Array(360),this.age=new Float32Array(90).fill(9),this.sh=0,this.emit=0,this.shade=new Float32Array(90).fill(.82);const t=new re;t.setAttribute("position",new se(this.pos,3)),this.mesh=new kt(t,new Ue({color:789517,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-10})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.group.add(this.mesh);const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(.5,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,64,64);const r=new re;r.setAttribute("position",new se(this.sp,3)),r.setAttribute("color",new se(this.sc,4)),this.smoke=new Jo(r,new Vs({map:new pn(e),size:2.4,sizeAttenuation:!0,transparent:!0,vertexColors:!0,depthWrite:!1})),this.smoke.frustumCulled=!1,this.smoke.renderOrder=6,this.group.add(this.smoke);for(let o=0;o<this.NS;o++)this.sp[o*3+1]=-999}puff(t,e,n,i=.82){const r=this.sh;this.sh=(this.sh+1)%this.NS,this.sp[r*3]=t,this.sp[r*3+1]=e,this.sp[r*3+2]=n,this.age[r]=0,this.shade[r]=i}update(t,e,n,i,r){if(e>.12){for(let o=0;o<2;o++){const a=n[o],c=this.last[o];if(c&&Math.hypot(a[0]-c[0],a[2]-c[2])<3&&Math.hypot(a[0]-c[0],a[2]-c[2])>.12){const l=this.head*18,h=.11,f=this.pos;this.head=(this.head+1)%su;const d=[c[0]-i*h,c[1]+.03,c[2]-r*h],u=[c[0]+i*h,c[1]+.03,c[2]+r*h],A=[a[0]-i*h,a[1]+.03,a[2]-r*h],g=[a[0]+i*h,a[1]+.03,a[2]+r*h];f.set([...d,...A,...u,...u,...A,...g],l),this.last[o]=a}else(!c||Math.hypot(a[0]-c[0],a[2]-c[2])>=3)&&(this.last[o]=a)}for(this.mesh.geometry.attributes.position.needsUpdate=!0,this.emit+=t*30*e;this.emit>1;){this.emit-=1;const o=n[Math.random()*2|0],a=this.sh;this.sh=(this.sh+1)%this.NS,this.sp[a*3]=o[0]+(Math.random()-.5)*.4,this.sp[a*3+1]=o[1]+.25,this.sp[a*3+2]=o[2]+(Math.random()-.5)*.4,this.age[a]=0,this.shade[a]=.82}}else this.last[0]=this.last[1]=null;for(let o=0;o<this.NS;o++){const a=this.age[o]+=t;if(a>1.6){this.sc[o*4+3]=0;continue}this.sp[o*3+1]+=t*.9;const c=1-a/1.6;this.sc[o*4]=this.sc[o*4+1]=this.sc[o*4+2]=this.shade[o],this.sc[o*4+3]=(this.shade[o]<.5?.5:.3)*c}this.smoke.geometry.attributes.position.needsUpdate=!0,this.smoke.geometry.attributes.color.needsUpdate=!0}}const zx={ayasofya:"537’de İmparator I. Justinianus döneminde tamamlandı.",sultanahmet:"1609–1617 arasında yapıldı; altı minarelidir. Mimarı Sedefkâr Mehmed Ağa.",yenicami:"Yapımına 1597’de başlandı, 1665’te tamamlandı.",galata:"1348’de Cenevizliler tarafından yapıldı.",rustempasa:"Mimar Sinan’ın eseri (1560’lar); İznik çinileriyle ünlüdür.",nusretiye:"II. Mahmud yaptırdı, 1826’da tamamlandı. Mimarı Krikor Balyan.",ayatriada:"Taksim’deki Rum Ortodoks kilisesi; 1880’de ibadete açıldı.",stantoine:"İstiklal Caddesi’ndeki Katolik kilisesi; 1912’de tamamlandı. Mimarı Giulio Mongeri.",topkapi:"Fatih Sultan Mehmed 1460’larda yaptırdı; yaklaşık 400 yıl Osmanlı sarayı oldu.",dikilitas:"MÖ 15. yüzyılda Mısır’da III. Thutmose için yapıldı; 390’da I. Theodosius buraya diktirdi.",ormedikilitas:"Yapım tarihi kesin bilinmiyor; 10. yüzyılda VII. Konstantinos onarttı.",yilanlisutun:"MÖ 479’daki Plataia zaferi anısına Delfi’de dikildi; 4. yüzyılda buraya getirildi.",almancesmesi:"Alman İmparatoru II. Wilhelm’in hediyesi; 1901’de açıldı."},Ox={topkapi:170,ayasofya:110,sultanahmet:110,yenicami:90,stantoine:70};class Gx{constructor(t,e,n){this.R=t,this.lms=e,this.ui=n,this.found=new Set,this.ways=new Set,this.km=0,this.total=0,this.done=0,this.saveT=0,this.cardT=0,this.lastX=NaN,this.lastZ=NaN,this.chipT=0,this.keys=[];for(const r of t.ways)r.code!==8&&(this.total+=r.len);const i=new Map;t.ways.forEach((r,o)=>{const a=r.len/2;let c=0;for(;c<r.cum.length-2&&r.cum[c+1]<a;)c++;const l=(a-r.cum[c])/(r.cum[c+1]-r.cum[c]||1),h=r.pts[2*c]+(r.pts[2*c+2]-r.pts[2*c])*l,f=r.pts[2*c+1]+(r.pts[2*c+3]-r.pts[2*c+1])*l,d=`${Math.round(h/2)},${Math.round(f/2)}`;this.keys.push(d),i.has(d)||i.set(d,o)});try{const r=JSON.parse(localStorage.getItem("drv2_explore")||"null");if(r){for(const a of r.lm||[])e.some(c=>c.id===a)&&this.found.add(a);const o=r.v===3?(r.wk||[]).map(a=>i.get(a)).filter(a=>a!==void 0):[];for(const a of o)t.ways[a]&&!this.ways.has(a)&&(this.ways.add(a),t.ways[a].code!==8&&(this.done+=t.ways[a].len));this.km=r.km||0,r.v!==3&&this.save()}}catch{}this.chip()}get markers(){return this.lms.map(t=>({x:t.x,z:t.z,found:this.found.has(t.id),name:t.name}))}get percent(){return this.total?this.done/this.total*100:0}chip(){this.ui.chip.textContent=`🧭 ${this.found.size}/${this.lms.length} · %${this.percent.toFixed(1).replace(".",",")} sokak · ${this.km.toFixed(1).replace(".",",")} km`}save(){try{localStorage.setItem("drv2_explore",JSON.stringify({v:3,lm:[...this.found],wk:[...this.ways].map(t=>this.keys[t]),km:Math.round(this.km*100)/100}))}catch{}}reset(){this.found.clear(),this.ways.clear(),this.km=0,this.done=0,this.save(),this.chip()}update(t,e){if(!Number.isNaN(this.lastX)){const i=Math.hypot(e.x-this.lastX,e.z-this.lastZ);i<20&&(this.km+=i/1e3)}this.lastX=e.x,this.lastZ=e.z;const n=this.R.nearest(e.x,e.z,7,i=>i.code!==8,e.y);n&&!this.ways.has(n.w.i)&&(this.ways.add(n.w.i),this.done+=n.w.len);for(const i of this.lms)this.found.has(i.id)||Math.hypot(i.x-e.x,i.z-e.z)<(Ox[i.id]??i.r??55)&&(this.found.add(i.id),this.save(),this.chip(),this.ui.cardTitle.textContent=`Keşfedildi: ${i.name}  (${this.found.size}/${this.lms.length})`,this.ui.cardText.textContent=i.fact||zx[i.id]||"",this.ui.card.classList.add("on"),this.cardT=9,this.ui.chime());this.cardT>0&&(this.cardT-=t,this.cardT<=0&&this.ui.card.classList.remove("on")),this.chipT+=t,this.chipT>1&&(this.chipT=0,this.chip()),this.saveT+=t,this.saveT>15&&(this.saveT=0,this.save())}}function vl(s){s.index&&(s=s.toNonIndexed());const t=Object.keys(s.attributes);for(const e of t){const n=s.attributes[e],i=n.itemSize,r=n.array;for(let o=0;o<n.count;o+=3)for(let a=0;a<i;a++){const c=r[(o+1)*i+a];r[(o+1)*i+a]=r[(o+2)*i+a],r[(o+2)*i+a]=c}}return s.computeVertexNormals(),s}function We(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new Z(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new se(i,3)),s.clearGroups(),s}function Hx(){const s=(n,i,r,o,a)=>{const c=new rs;return c.moveTo(-n,-i*.42),c.lineTo(-n,i*.2),c.quadraticCurveTo(-n,i*.42,0,i*.5),c.quadraticCurveTo(n,i*.42,n,i*.2),c.lineTo(n,-i*.42),c.quadraticCurveTo(n*.9,-i*.5,0,-i*.5),c.quadraticCurveTo(-n*.9,-i*.5,-n,-i*.42),We(vl(new js(c,{depth:o,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,r,0)),a)},t=(n,i,r,o,a,c)=>We(new jt(n,i,r).translate(0,o,a),c),e=[s(4.2,36,-.6,1,"#23262b"),s(4.3,36.4,.4,1.6,"#f3f1ea"),t(7.4,2.3,24,3.15,-1,"#f3f1ea"),t(7.5,.8,22,3.3,-1,"#1e2a36"),t(6.4,2.1,15,5.3,-2,"#f3f1ea"),t(6.5,.7,13.5,5.5,-2,"#1e2a36"),t(7.8,.14,25,4.34,-1,"#d9d5c8"),t(6.8,.14,16,6.4,-2,"#d9d5c8"),t(3.6,1.7,3.6,7.3,2.5,"#f3f1ea"),We(new Gt(.9,1.1,3.2,10).translate(0,8,-4),"#e0a020"),We(new Gt(.95,.95,.6,10).translate(0,9.5,-4),"#1b1b1d"),We(new Gt(.06,.06,4,5).translate(0,9.5,4),"#d9d5c8")];return Yt(e)}function ta(){const s=new ae({vertexColors:!0});return s.onBeforeCompile=t=>{t.uniforms.uNight=Lr,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (vColor.b > vColor.r * 2.0 && vColor.b < 0.08) totalEmissiveRadiance += vec3(1.0, 0.75, 0.42) * 1.1 * uNight;`)},s}function _f(){const s=document.createElement("canvas");s.width=32,s.height=128;const t=s.getContext("2d"),e=t.createLinearGradient(0,128,0,0);return e.addColorStop(0,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(10,128),t.lineTo(22,128),t.lineTo(32,0),t.lineTo(0,0),t.fill(),new Ue({map:new pn(s),transparent:!0,depthWrite:!1})}class Vx{constructor(t,e,n,i=[]){this.group=new me,this.boats=[],this.onHorn=null;const[r,o,a,c]=t.bounds,l=40,h=Math.floor((a-r)/l),f=Math.floor((c-o)/l),d=new Uint8Array(h*f);for(let E=0;E<f;E++)for(let C=0;C<h;C++){const S=r+(C+.5)*l,_=o+(E+.5)*l;let y=1;for(const[B,I]of[[0,0],[45,0],[-45,0],[0,45],[0,-45],[32,32],[-32,32],[32,-32],[-32,-32]])if(t.kindAt(S+B,_+I)!==Zi){y=0;break}d[E*h+C]=y}const u=(E,C)=>{const S=Math.floor((E-r)/l),_=Math.floor((C-o)/l);let y=-1,B=1e9;for(let I=Math.max(0,_-14);I<=Math.min(f-1,_+14);I++)for(let R=Math.max(0,S-14);R<=Math.min(h-1,S+14);R++)if(d[I*h+R]){const k=(R-S)**2+(I-_)**2;k<B&&(B=k,y=I*h+R)}return y},A=E=>{const C=new Int32Array(h*f).fill(-2);C[E]=-1;const S=[E];for(let _=0;_<S.length;_++){const y=S[_],B=y%h,I=y/h|0;for(const[R,k]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const Q=B+R,P=I+k;if(Q<0||P<0||Q>=h||P>=f)continue;const z=P*h+Q;!d[z]||C[z]!==-2||(C[z]=y,S.push(z))}}return{prev:C,reach:S}};for(const E of n)for(let C=0;C<E.length;C+=2){const S=Math.floor((E[C]-r)/l),_=Math.floor((E[C+1]-o)/l);for(let y=_-2;y<=_+2;y++)for(let B=S-2;B<=S+2;B++)B>=0&&y>=0&&B<h&&y<f&&(d[y*h+B]=0)}for(const[E,C,S]of i){const _=Math.floor((E-r)/l),y=Math.floor((C-o)/l),B=Math.ceil(S/l);for(let I=y-B;I<=y+B;I++)for(let R=_-B;R<=_+B;R++)R>=0&&I>=0&&R<h&&I<f&&Math.hypot(r+(R+.5)*l-E,o+(I+.5)*l-C)<S&&(d[I*h+R]=0)}this.route=(E,C,S,_)=>{const y=u(E,C),B=u(S,_);if(y<0||B<0)return null;const{prev:I}=A(y);if(I[B]===-2)return null;const R=[];for(let k=B;k>=0;k=I[k])R.push([r+(k%h+.5)*l,o+((k/h|0)+.5)*l]);return R.reverse()};const g=E=>e.find(C=>C.name===E),p=E=>[E.x+E.ox*51,E.z+E.oz*51],m=[],x=(E,C)=>{if(!E)return;const S=u(...p(E));if(S<0)return;if(C){const I=u(...p(C));I>=0&&m.push([S,I,p(E),p(C)]);return}const{reach:_}=A(S);let y=S,B=-1e9;for(const I of _){const R=I%h,k=I/h|0,Q=R+k*.5;Q>B&&(B=Q,y=I)}m.push([S,y,p(E),null])};g("KADIKÖY")&&g("ÜSKÜDAR")?(x(g("KARAKÖY"),g("KADIKÖY")),x(g("EMİNÖNÜ"),g("ÜSKÜDAR")),x(g("BEŞİKTAŞ"),g("ÜSKÜDAR")),x(g("KABATAŞ"),g("KADIKÖY")),x(g("KASIMPAŞA"),g("BALAT")||g("FENER"))):(x(g("KARAKÖY"),g("BEŞİKTAŞ")),x(g("EMİNÖNÜ")),x(g("KASIMPAŞA"),g("BALAT")||g("FENER")),x(g("SİRKECİ"),g("KABATAŞ"))),this.nav={ok:d,nx:h,nz:f,x0:r,z0:o,ST:l};const M=Hx(),v=ta(),w=_f();m.forEach(([E,C,S,_],y)=>{const{prev:B}=A(E);if(B[C]===-2)return;let I=[];for(let P=C;P>=0;P=B[P])I.push([r+(P%h+.5)*l,o+((P/h|0)+.5)*l]);I.reverse();for(let P=0;P<3;P++){const z=[I[0]];for(let T=0;T<I.length-1;T++){const q=I[T],j=I[T+1];z.push([q[0]*.75+j[0]*.25,q[1]*.75+j[1]*.25],[q[0]*.25+j[0]*.75,q[1]*.25+j[1]*.75])}z.push(I[I.length-1]),I=z}S&&I.unshift(S),_&&I.push(_);const R=[0];for(let P=1;P<I.length;P++)R.push(R[P-1]+Math.hypot(I[P][0]-I[P-1][0],I[P][1]-I[P-1][1]));if(R[R.length-1]<300)return;const k=R[R.length-1],Q=I.flat();for(let P=0;P<(k>2600?2:1);P++){const z=new me,T=new kt(M,v);T.castShadow=!0,z.add(T);const q=new kt(new Fe(14,60).rotateX(-Math.PI/2).translate(0,.08,-46),w);q.renderOrder=2,z.add(q),this.group.add(z),this.boats.push({path:Q,cum:R,len:k,s:(y*.37+P*.5)%1*k,dir:(y+P)%2?-1:1,wait:0,obj:z,ph:y*2.1+P*1.3})}})}update(t,e){for(const n of this.boats){n.wait>0?(n.wait-=t,n.wait<=0&&this.onHorn?.(n.obj.position.x,n.obj.position.z)):(n.s+=n.dir*6.5*t,n.s>=n.len?(n.s=n.len,n.dir=-1,n.wait=14):n.s<=0&&(n.s=0,n.dir=1,n.wait=14));let i=0,r=n.cum.length-1;for(;i<r;){const m=i+r+1>>1;n.cum[m]<=n.s?i=m:r=m-1}const o=Math.min(i,n.cum.length-2),a=(n.s-n.cum[o])/(n.cum[o+1]-n.cum[o]||1),c=n.path[2*o],l=n.path[2*o+1],h=n.path[2*o+2],f=n.path[2*o+3],d=Math.hypot(h-c,f-l)||1,u=Math.min(1,Math.max(0,(Math.min(n.s,n.len-n.s)-60)/220)),A=17*u*u*(3-2*u)*n.dir;n.obj.position.set(c+(h-c)*a-(f-l)/d*A,.15+Math.sin(e*.9+n.ph)*.12,l+(f-l)*a+(h-c)/d*A);let p=Math.atan2((h-c)*n.dir,(f-l)*n.dir)-n.obj.rotation.y;p=Math.atan2(Math.sin(p),Math.cos(p)),n.obj.rotation.y+=p*Math.min(1,t*.8),n.obj.rotation.z=Math.sin(e*.7+n.ph)*.012,n.obj.children[1].visible=n.wait<=0}}get count(){return this.boats.length}}const ru=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93","#8a8f96","#e07b39"],Ae=10.6,Ao=.7,po=.22,mo=-2.6;function Wx(s){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.fillStyle="#a39d92",n.fillRect(0,0,256,256);let i=7;const r=()=>(i=i*16807%2147483647,i/2147483647);for(let a=0;a<4;a++)for(let c=0;c<4;c++){const l=146+r()*13;n.fillStyle=`rgb(${l+3},${l+1},${l-5})`,n.fillRect(c*64+1,a*64+1,62,62)}for(let a=0;a<2600;a++){const c=r();n.fillStyle=c>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",n.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}n.strokeStyle="rgba(60,56,50,0.55)",n.lineWidth=1.5;for(let a=0;a<=4;a++)n.beginPath(),n.moveTo(a*64,0),n.lineTo(a*64,256),n.moveTo(0,a*64),n.lineTo(256,a*64),n.stroke();const o=new pn(e);return o.wrapS=o.wrapT=ks,o.colorSpace=we,o.anisotropy=s,o}function on(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new Z(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new se(i,3)),s.clearGroups(),s}function qx(){const s=(t,e,n,i,r)=>{const o=new rs;return o.moveTo(-t*.8,-e/2),o.lineTo(-t,e*.1),o.quadraticCurveTo(-t*.8,e*.4,0,e/2),o.quadraticCurveTo(t*.8,e*.4,t,e*.1),o.lineTo(t*.8,-e/2),o.closePath(),on(new js(o,{depth:i,bevelEnabled:!1,curveSegments:4}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,n,0),r)};return Yt([s(1.15,6.5,-.25,.75,"#ffffff"),s(1.2,6.6,.5,.14,"#5c4a3a"),on(new jt(1.5,1,1.7).translate(0,1.1,-1.4),"#e9e4d8"),on(new jt(1.7,.1,1.9).translate(0,1.65,-1.4),"#5c4a3a"),on(new Gt(.035,.035,2.2,4).translate(0,1.7,.6),"#5c4a3a")])}function Xx(s){const t=document.createElement("canvas");t.width=512,t.height=96;const e=t.getContext("2d");e.fillStyle="#14365c",e.fillRect(0,0,512,96),e.strokeStyle="#f2efe6",e.lineWidth=4,e.strokeRect(5,5,502,86),e.fillStyle="#f2efe6",e.font='bold 54px system-ui, "Segoe UI", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(s,256,51,470);const n=new pn(t);return n.colorSpace=we,n.anisotropy=4,n}class Yx{constructor(t,e,n=4,i=[]){this.G=e,this.group=new me,this.bollards=[],this.boats=[],this.benches=[],this.last=new pt(1e9,1e9),this.glow=[],this.lit=[],this.top=new Map;const r=(f,d,u)=>!i.some(A=>Math.hypot(A.x-f,A.z-d)<u);this.piers=t.piers;const o=new ae({map:Wx(n),vertexColors:!0,side:Ve}),a=(f,d)=>e.H(f,d);let c=11;const l=()=>(c=c*16807%2147483647,c/2147483647);for(const f of t.lines){const d=f.p.length/2,u=!!f.c,A=f.p,g=new Float32Array(d*2),p=new Float32Array(d);for(let I=0;I<d;I++){const R=u?(I-1+d)%d:Math.max(0,I-1),k=u?(I+1)%d:Math.min(d-1,I+1),Q=A[2*k]-A[2*R],P=A[2*k+1]-A[2*R+1],z=Math.hypot(Q,P)||1;g[2*I]=-P/z,g[2*I+1]=Q/z,p[I]=Math.max(1.25,a(A[2*I]-g[2*I]*1.5,A[2*I+1]-g[2*I+1]*1.5))+.06}{const I=p.slice(),R=k=>u?(k+d)%d:Math.max(0,Math.min(d-1,k));for(let k=0;k<d;k++){let Q=0;for(let P=-3;P<=3;P++)Q=Math.max(Q,I[R(k+P)]);p[k]=Q}for(let k=0;k<4;k++){const Q=p.slice();for(let P=0;P<d;P++)p[P]=Math.max(I[P],(Q[R(P-1)]+2*Q[P]+Q[R(P+1)])/4)}}const m=u?d:d-1;let x=[],M=[],v=[],w=0,E=0;const C=()=>{if(!x.length)return;const I=new re;I.setAttribute("position",new Wt(x,3)),I.setAttribute("uv",new Wt(M,2)),I.setAttribute("color",new Wt(v,3)),I.computeVertexNormals(),I.computeBoundingSphere();const R=new kt(I,o);R.receiveShadow=!0,R.matrixAutoUpdate=!1,this.group.add(R),x=[],M=[],v=[],w=0},S=(I,R,k,Q,P,z,T,q,j)=>{x.push(...I,...R,...k,...I,...k,...Q),M.push(...P,...z,...T,...P,...T,...q);for(let nt=0;nt<6;nt++)v.push(j,j,j*.985)},_=4.4,y=I=>{const R=A[2*I],k=A[2*I+1],Q=g[2*I],P=g[2*I+1],z=p[I];return{in:[R-Q*.3,z,k-P*.3],mid:[R+Q*(Ae-Ao),z,k+P*(Ae-Ao)],midT:[R+Q*(Ae-Ao),z+po,k+P*(Ae-Ao)],outT:[R+Q*Ae,z+po,k+P*Ae],outB:[R+Q*Ae,mo,k+P*Ae],inB:[R-Q*.3,mo,k-P*.3],y:z}},B=I=>S(I.in,I.outT,I.outB,I.inB,[0,0],[Ae/_,0],[Ae/_,.6],[0,.6],.62);for(let I=0;I<m;I++){const R=(I+1)%d,k=f.n[I]!=="1"&&f.n[R]!=="1",Q=Math.hypot(A[2*R]-A[2*I],A[2*R+1]-A[2*I+1]);if(!k){E+=Q;continue}const P=y(I),z=y(R),T=nt=>[nt[0]/_,nt[2]/_],q=I>0||u?f.n[(I-1+d)%d]!=="1":!1,j=R<d-1||u?f.n[(R+1)%d]!=="1":!1;q||B(P),j||B(z),S(P.in,z.in,z.mid,P.mid,T(P.in),T(z.in),T(z.mid),T(P.mid),.92),S(P.mid,z.mid,z.midT,P.midT,[E/_,0],[(E+Q)/_,0],[(E+Q)/_,.05],[E/_,.05],.8),S(P.midT,z.midT,z.outT,P.outT,T(P.midT),T(z.midT),T(z.outT),T(P.outT),1.08),S(P.outT,z.outT,z.outB,P.outB,[E/_,0],[(E+Q)/_,0],[(E+Q)/_,(z.y+po-mo)/_],[E/_,(P.y+po-mo)/_],.66),E+=Q;for(let nt=0;nt<=1.001;nt+=.34)for(let K=-.3;K<=Ae-.2;K+=1.7){const et=g[2*I]+(g[2*R]-g[2*I])*nt,W=g[2*I+1]+(g[2*R+1]-g[2*I+1])*nt,it=A[2*I]+(A[2*R]-A[2*I])*nt+et*K,at=A[2*I+1]+(A[2*R+1]-A[2*I+1])*nt+W*K,ht=P.y+(z.y-P.y)*nt;for(const[rt,vt]of[[0,0],[1.25,0],[0,1.25],[-1.25,0],[0,-1.25]]){const Et=Math.floor((it+rt)/2.5)*100003+Math.floor((at+vt)/2.5);K+1.3<Ae&&(this.top.get(Et)??-1e9)<ht&&this.top.set(Et,ht)}}I%9===5&&r(A[2*I],A[2*I+1],22)&&!t.piers.some(nt=>Math.hypot(nt.x-A[2*I],nt.z-A[2*I+1])<26)&&this.benches.push(A[2*I]+g[2*I]*(Ae-3.4),P.y,A[2*I+1]+g[2*I+1]*(Ae-3.4),Math.atan2(g[2*I],g[2*I+1])),I%3===0&&r(A[2*I],A[2*I+1],9)&&this.bollards.push(P.mid[0]-g[2*I]*.45,P.y,P.mid[2]-g[2*I+1]*.45,0),l()<.045&&r(A[2*I],A[2*I+1],80)&&!t.piers.some(nt=>Math.hypot(nt.x-A[2*I],nt.z-A[2*I+1])<70)&&e.kindAt(A[2*I]+g[2*I]*(Ae+14),A[2*I+1]+g[2*I+1]*(Ae+14))===1&&this.boats.push(A[2*I]+g[2*I]*(Ae+1.9),0,A[2*I+1]+g[2*I+1]*(Ae+1.9),Math.atan2(-g[2*I+1],g[2*I])+(l()<.5?Math.PI:0)+(l()-.5)*.2),++w>=60&&C()}C()}const h=new ae({color:"#2b2d31"});this.bollMesh=new ue(Yt([new Gt(.15,.2,.5,8).translate(0,.25,0),new Gt(.26,.2,.14,8).translate(0,.57,0)]),h,260),this.boatMesh=new ue(qx(),new ae({vertexColors:!0}),48);{const f="#8a5a33",d="#2b2d31",u=[on(new jt(1.7,.06,.46).translate(0,.46,0),f),on(new jt(1.7,.36,.05).rotateX(-.18).translate(0,.78,-.25),f)];for(const A of[-.72,.72])u.push(on(new jt(.06,.46,.4).translate(A,.23,0),d),on(new jt(.06,.5,.05).rotateX(-.18).translate(A,.72,-.24),d));this.benchMesh=new ue(Yt(u),new ae({vertexColors:!0}),40)}this.sitMesh=new ue(xl(),pl(new ae({vertexColors:!0})),40);for(const f of[this.bollMesh,this.boatMesh,this.benchMesh,this.sitMesh])f.count=0,f.frustumCulled=!1,f.castShadow=!0,this.group.add(f);for(const f of t.piers)this.buildPier(f)}topAt(t,e){return this.top.get(Math.floor(t/2.5)*100003+Math.floor(e/2.5))??-1/0}buildPier(t){const e=new me,n=Math.max(1.25,this.G.H(t.x-t.ox*1.5,t.z-t.oz*1.5));e.position.set(t.x+t.ox*Ae,0,t.z+t.oz*Ae),e.rotation.y=Math.atan2(t.ox,t.oz);const i=(M,v,w,E,C,S,_)=>on(new jt(M,v,w).translate(E,C,S),_),r=[],o=7,a=34,c=10,l=1.05;for(const M of[-9,9]){const v=new jt(2.6,.18,o+1.2);v.rotateX(Math.atan2(n+.2-l,o+1)),r.push(on(v.translate(M,(n+.2+l)/2,o/2-.2),"#8a8478"));for(const w of[-1.25,1.25]){const E=new jt(.06,.06,o+1.2);E.rotateX(Math.atan2(n+.2-l,o+1)),r.push(on(E.translate(M+w,(n+.2+l)/2+1,o/2-.2),"#d8d4c8"))}}r.push(i(a,1.5,c,0,l-.75,o+c/2,"#4b4f55"),i(a+.3,.12,c+.3,0,l+.02,o+c/2,"#9a958c"));for(let M=-3;M<=3;M++)r.push(on(new Ws(.45,.16,5,10).rotateY(0).translate(M*5,l-.55,o+c+.12),"#17181a"));const h=22,f=3.3,d=5.2,u=o+3.4;r.push(i(h,f,d,0,l+f/2,u,"#ece6d6"),i(h+1.6,.16,d+1.8,0,l+f+.08,u,"#d8d2c2"));{const M=new Gt(.01,1,1.5,4,1).rotateY(Math.PI/4);M.scale((h+1.2)/Math.SQRT2,1,(d+1.4)/Math.SQRT2),r.push(on(M.translate(0,l+f+.9,u),"#a9482f"))}for(const M of[-14.5,14.5])r.push(on(new Gt(.06,.08,5,5).translate(M,l+2.5,o+1.2),"#3b3d40"));for(let M=-3;M<=3;M++)for(const v of[o+.2,o+c-.2])r.push(on(new Gt(.04,.04,1,4).translate(M*5.5,l+.5,v),"#d8d4c8"));for(const M of[o+.2])for(const[v,w]of[[-16.5,-10.4],[-7.6,7.6],[10.4,16.5]])r.push(i(w-v,.05,.05,(v+w)/2,l+1,M,"#d8d4c8"));const A=new kt(Yt(r),new ae({vertexColors:!0}));A.castShadow=!0,A.receiveShadow=!0,e.add(A);const g=new ae({color:"#27323c",emissive:"#ffc070",emissiveIntensity:0});this.lit.push(g);const p=[];for(let M=-4;M<=4;M++)for(const v of[-1,1])p.push(new Fe(1.7,1.5).rotateY(v>0?0:Math.PI).translate(M*2.3,l+1.85,u+v*(d/2+.02)));e.add(new kt(Yt(p),g));const m=new ae({map:Xx(t.name),emissive:"#ffffff",emissiveMap:null,emissiveIntensity:0});m.emissiveMap=m.map,this.lit.push(m);for(const M of[-1,1]){const v=new kt(new Fe(9,1.7),m);v.position.set(0,l+f+2.6,u+M*.12),v.rotation.y=M>0?0:Math.PI,e.add(v)}e.add(new kt(new jt(9.3,1.9,.18).translate(0,l+f+2.6,u),new ae({color:"#0f2a48"})));for(const M of[-3.8,3.8])e.add(new kt(new jt(.14,1.3,.14).translate(M,l+f+1.2,u),new ae({color:"#0f2a48"})));const x=new Ue({color:"#ffd9a0",transparent:!0,opacity:0});this.glow.push(x);for(const M of[-14.5,14.5])e.add(new kt(new ye(.28,8,6).translate(M,l+5.1,o+1.2),x));this.group.add(e)}berth(t,e=30){return[t.x+t.ox*(Ae+e),t.z+t.oz*(Ae+e)]}night(t){for(const e of this.lit)e.emissiveIntensity=t*.9;for(const e of this.glow)e.opacity=.25+.75*t,e.color.set(t>.3?"#ffd9a0":"#d8d4c8")}update(t,e,n){if(this.boatMesh.position.y=Math.sin(n*1.1)*.05,this.last.distanceTo(new pt(t,e))<50)return;this.last.set(t,e);const i=new ee,r=new tn,o=new N(1,1,1),a=new N,c=new N(0,1,0),l=new Z;let h=0;const f=this.bollards,d=260*260;for(let m=0;m<f.length&&h<260;m+=4){const x=f[m]-t,M=f[m+2]-e;x*x+M*M>d||(a.set(f[m],f[m+1],f[m+2]),r.identity(),i.compose(a,r,o),this.bollMesh.setMatrixAt(h++,i))}this.bollMesh.count=h,this.bollMesh.instanceMatrix.needsUpdate=!0;{let m=0,x=0;const M=this.benches;for(let v=0;v<M.length&&m<40;v+=4){const w=M[v]-t,E=M[v+2]-e;if(w*w+E*E>d)continue;a.set(M[v],M[v+1],M[v+2]),r.setFromAxisAngle(c,M[v+3]),i.compose(a,r,o),this.benchMesh.setMatrixAt(m,i),m++;const C=Math.abs(Math.sin(M[v]*12.9898+M[v+2]*78.233)*43758.5453)%1;for(let S=0;S<2;S++)if(C<(S?.22:.5)&&x<40){const _=S?.42:-.38,y=Math.cos(M[v+3]),B=Math.sin(M[v+3]);a.set(M[v]+y*_,M[v+1],M[v+2]-B*_),i.compose(a,r,o),this.sitMesh.setMatrixAt(x,i),this.sitMesh.setColorAt(x++,l.set(ru[Math.floor(C*97+S*3)%ru.length]))}}this.benchMesh.count=m,this.benchMesh.instanceMatrix.needsUpdate=!0,this.sitMesh.count=x,this.sitMesh.instanceMatrix.needsUpdate=!0,this.sitMesh.instanceColor&&(this.sitMesh.instanceColor.needsUpdate=!0)}let u=0;const A=this.boats,g=700*700,p=["#ffffff","#3a6ea5","#c0392b","#2a9d8f","#f2e9d0","#1f3a5f"];for(let m=0;m<A.length&&u<48;m+=4){const x=A[m]-t,M=A[m+2]-e;x*x+M*M>g||(a.set(A[m],0,A[m+2]),r.setFromAxisAngle(c,A[m+3]),i.compose(a,r,o),this.boatMesh.setMatrixAt(u,i),this.boatMesh.setColorAt(u,l.set(p[m/4%p.length])),u++)}this.boatMesh.count=u,this.boatMesh.instanceMatrix.needsUpdate=!0,this.boatMesh.instanceColor&&(this.boatMesh.instanceColor.needsUpdate=!0)}}const yi=44,Mn=6.6,an=1.5,bs=4,hr=5.2,ja=.22,Jx=24,Za={sirkeci:"Sirkeci'ye",harem:"Harem'e"},ur=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),$a=s=>Math.atan2(Math.sin(s),Math.cos(s));function Kx(){const s=document.createElement("canvas");s.width=64,s.height=256;const t=s.getContext("2d"),e=t.createLinearGradient(0,256,0,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.06,"rgba(255,255,255,0.78)"),e.addColorStop(.4,"rgba(255,255,255,0.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(20,256),t.lineTo(44,256),t.lineTo(64,0),t.lineTo(0,0),t.fill(),t.globalCompositeOperation="destination-out";const n=t.createLinearGradient(0,256,0,0);n.addColorStop(0,"rgba(0,0,0,0.15)"),n.addColorStop(1,"rgba(0,0,0,0.75)"),t.fillStyle=n,t.beginPath(),t.moveTo(29,256),t.lineTo(35,256),t.lineTo(50,0),t.lineTo(14,0),t.fill();let i=5;const r=()=>(i=i*16807%2147483647,i/2147483647);for(let a=0;a<260;a++){t.fillStyle=`rgba(0,0,0,${.1+r()*.3})`;const c=r()*256;t.fillRect(r()*64,c,1+r()*3,2+r()*9)}const o=new pn(s);return o.colorSpace=we,new Ue({map:o,transparent:!0,depthWrite:!1})}function jx(){const s=(c,l,h,f,d,u,A)=>We(new jt(c,l,h).translate(f,d,u),A),t=(c,l,h,f)=>{const d=new rs,u=yi/2,A=1.5,g=5;return d.moveTo(-c,-u+g),d.lineTo(-c,u-g),d.lineTo(-c+A,u),d.lineTo(c-A,u),d.lineTo(c,u-g),d.lineTo(c,-u+g),d.lineTo(c-A,-u),d.lineTo(-c+A,-u),d.closePath(),We(vl(new js(d,{depth:h,bevelEnabled:!1}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,l,0)),f)},e="#f1efe8",n="#1e2a36",i="#565b60",r=an+4.3,o=[t(Mn-.1,-.9,1.25,"#23262b"),t(Mn,.35,an-.35,e),s(2*Mn-1.2,.06,yi-1.2,0,an+.02,0,i),s(2*Mn+.1,.22,yi-9,0,.75,0,"#1f5f8a")];for(const c of[-1,1]){o.push(s(1.7,4.3,20,c*(Mn-.95),an+2.15,0,e),s(1.76,.75,18.6,c*(Mn-.95),an+1.75,0,n),s(1.76,.6,18.6,c*(Mn-.95),an+3.35,0,n));for(const l of[-1,1])o.push(s(.22,1.05,9.2,c*(Mn-.14),an+.52,l*14.7,e),s(.14,.05,30,c*1.55,an+.06,0,"#d8c25a"));o.push(We(new Gt(.72,.85,2.7,10).translate(c*3.4,r+2.5+1.35,0),"#e0a020"),We(new Gt(.76,.76,.5,10).translate(c*3.4,r+2.5+2.9,0),"#1b1b1d"))}o.push(s(2*Mn+.3,.3,13,0,r+.15,0,e),s(2*Mn-1.4,2.2,10.4,0,r+1.4,0,e),s(2*Mn-1.34,.8,9.6,0,r+1.55,0,n),s(2*Mn-.7,.14,11.4,0,r+2.57,0,"#d9d5c8"),s(4.4,1.9,3.6,0,r+3.6,0,e),s(4.46,.75,3.66,0,r+3.85,0,n),s(4.9,.12,4.1,0,r+4.6,0,"#d9d5c8"),We(new Gt(.05,.05,3.2,5).translate(0,r+6.2,0),"#d9d5c8"));for(const c of[-1,1])o.push(s(2*Mn+.3,.9,.12,0,r+.75,c*6.45,e));const a=[[-3.15,-15.5,"#b23a2e"],[-3.15,-4.2,"#d9d9d6"],[-3.15,3.6,"#2f4e77"],[-3.15,15.2,"#e8e4da"],[3.15,-16,"#3c3f44"],[3.15,-9.3,"#e3b43a"],[3.15,2.4,"#7f8a8f"],[3.15,14.6,"#8a2f2a"]];for(const[c,l,h]of a)o.push(s(1.74,.6,4.1,c,an+.64,l,h),s(1.52,.5,2.1,c,an+1.18,l-.2,"#20262c"),s(1.78,.34,3.3,c,an+.2,l,"#17181a"));return Yt(o)}class ou{constructor(t,e,n){this.ferries=e,this.ground=n,this.group=new me,this.pins=[],this.prompt=null,this.phase="idle",this.cam={x:0,y:0,z:0,lx:0,ly:0,lz:0},this.label="",this.cruise=0,this.onHorn=null,this.onToast=null,this.terms=[],this.boats=[],this.path=[],this.cum=[],this.len=0,this.ride=0,this.dest=0,this.u=0,this.rideZ=0,this.cool=!1,this.anim=null,this.camA=.9,this.camD=34,this.camH=13,this.camYaw=0,this.tmp=[0,0];const i=240,r=x=>ur(x/.2)*ur((1-x)/.26);this.ease=new Float32Array(i+1);for(let x=1;x<=i;x++)this.ease[x]=this.ease[x-1]+r((x-.5)/i);for(let x=1;x<=i;x++)this.ease[x]/=this.ease[i];if(t.length<2)return;this.terms=t.slice(0,2).map((x,M)=>{const v=x.x+x.ox*Ae,w=x.z+x.oz*Ae;return{...x,i:M,ex:v,ez:w,cx:v+x.ox*(bs+yi/2),cz:w+x.oz*(bs+yi/2),qy:Math.max(1.3,n(v-x.ox*2.6,w-x.oz*2.6)),hint:!1}});const[o,a]=this.terms,c=e.route(o.cx+o.ox*120,o.cz+o.oz*120,a.cx+a.ox*120,a.cz+a.oz*120);if(!c)return;const l=e.nav,h=(x,M)=>{const v=Math.floor((x-l.x0)/l.ST),w=Math.floor((M-l.z0)/l.ST);return v>=0&&w>=0&&v<l.nx&&w<l.nz&&l.ok[w*l.nx+v]===1},f=(x,M)=>{const v=Math.hypot(M[0]-x[0],M[1]-x[1]),w=Math.ceil(v/14);for(let E=1;E<w;E++)if(!h(x[0]+(M[0]-x[0])*E/w,x[1]+(M[1]-x[1])*E/w))return!1;return!0},d=[c[0]];for(let x=0;x<c.length-1;){let M=c.length-1;for(;M>x+1&&!f(c[x],c[M]);)M--;d.push(c[M]),x=M}let u=[[o.cx,o.cz],[o.cx+o.ox*95,o.cz+o.oz*95],...d.filter(x=>Math.hypot(x[0]-o.cx,x[1]-o.cz)>190&&Math.hypot(x[0]-a.cx,x[1]-a.cz)>190),[a.cx+a.ox*95,a.cz+a.oz*95],[a.cx,a.cz]];{const x=[u[0]];for(let M=1;M<u.length;M++){const v=u[M-1],w=u[M],E=Math.hypot(w[0]-v[0],w[1]-v[1]),C=Math.max(1,Math.round(E/160));for(let S=1;S<=C;S++)x.push([v[0]+(w[0]-v[0])*S/C,v[1]+(w[1]-v[1])*S/C])}u=x}for(let x=0;x<4;x++){const M=[u[0]];for(let v=0;v<u.length-1;v++){const w=u[v],E=u[v+1];M.push([w[0]*.75+E[0]*.25,w[1]*.75+E[1]*.25],[w[0]*.25+E[0]*.75,w[1]*.25+E[1]*.75])}M.push(u[u.length-1]),u=M}this.path=u.flat(),this.cum=[0];for(let x=1;x<u.length;x++)this.cum.push(this.cum[x-1]+Math.hypot(u[x][0]-u[x-1][0],u[x][1]-u[x-1][1]));this.len=this.cum[this.cum.length-1];const A=jx(),g=ta(),p=Kx(),m=Yt([We(new jt(8.8,.16,hr).translate(0,-.02,hr/2),"#6b7076"),...[-1,1].map(x=>We(new jt(.16,.5,hr).translate(x*4.4,.25,hr/2),"#e0a020"))]);for(const x of this.terms){const M=new me,v=new kt(A,g);v.castShadow=!0,v.receiveShadow=!0,M.add(v);const w=[1,-1].map(S=>{const _=new me;_.position.set(0,an,S*yi/2),_.rotation.y=S>0?0:Math.PI;const y=new kt(m,g);return y.castShadow=!0,_.add(y),M.add(_),_}),E=new kt(new Fe(24,100).rotateX(-Math.PI/2).translate(0,.08,-50),p);E.renderOrder=2,E.visible=!1,M.add(E);const C={obj:M,ramps:w,wake:E,at:x.i,sgn:1,yaw:Math.atan2(x.ox,x.oz)};M.position.set(x.cx,.12,x.cz),M.rotation.y=C.yaw,this.boats.push(C),this.group.add(M),this.pins.push({x:x.ex,z:x.ez,icon:"⛴",name:`Arabalı vapur · ${x.name}`}),this.group.add(this.gantry(x,this.terms[1-x.i]))}this.setRamps(1)}static blocked(t){return t.map(e=>[e.x+e.ox*(Ae+bs+yi/2),e.z+e.oz*(Ae+bs+yi/2),62])}get ready(){return this.boats.length===2}get hulls(){return this.boats.map(t=>t.obj)}get active(){return this.phase!=="idle"}gantry(t,e){const n=new me,i=Math.max(1.2,this.ground(t.x-t.ox*2,t.z-t.oz*2));n.position.set(t.x-t.ox*1.5,i,t.z-t.oz*1.5),n.rotation.y=Math.atan2(t.ox,t.oz);const r=(f,d,u,A,g,p)=>We(new jt(f,d,u).translate(A,g,0),p),o=new kt(Yt([r(.34,6,.34,-5.6,3,"#3a4a5c"),r(.34,6,.34,5.6,3,"#3a4a5c"),r(11.6,.3,.3,0,6,"#3a4a5c"),r(10.9,1.7,.16,0,5,"#14324f")]),new ae({vertexColors:!0}));o.castShadow=!0,n.add(o);const a=document.createElement("canvas");a.width=1024,a.height=160;const c=a.getContext("2d");c.fillStyle="#14324f",c.fillRect(0,0,1024,160),c.strokeStyle="#ffffff",c.lineWidth=6,c.strokeRect(8,8,1008,144),c.fillStyle="#ffffff",c.textAlign="center",c.textBaseline="middle",c.font='bold 76px system-ui, "Segoe UI", Arial, sans-serif',c.fillText(`ARABALI VAPUR  ›  ${e.name.toLocaleUpperCase("tr")}`,512,84,960);const l=new pn(a);l.colorSpace=we,l.anisotropy=4;const h=new Ue({map:l});for(const f of[1,-1]){const d=new kt(new Fe(10.7,1.55),h);d.position.set(0,5,f*.09),d.rotation.y=f>0?0:Math.PI,n.add(d)}return n}at(t,e,n){t=Math.min(this.len,Math.max(0,t));let i=0,r=this.cum.length-1;for(;i<r;){const u=i+r+1>>1;this.cum[u]<=t?i=u:r=u-1}const o=Math.min(i,this.cum.length-2),a=(t-this.cum[o])/(this.cum[o+1]-this.cum[o]||1),c=this.path,l=c[2*o+2]-c[2*o],h=c[2*o+3]-c[2*o+1],f=Math.hypot(l,h)||1,d=30*ur((Math.min(t,this.len-t)-130)/330)*e;n[0]=c[2*o]+l*a-h/f*d,n[1]=c[2*o+1]+h*a+l/f*d}setRamps(t){for(const e of this.boats){const n=this.terms[e.at];e.ramps.forEach((i,r)=>{const o=r===0?1:-1,a=this.phase!=="sail"&&o===-e.sgn,c=(a?-Math.asin(Math.max(-.5,Math.min(.5,(n.qy+ja+.06-an-e.obj.position.y)/hr))):-.95)*o;i.rotation.x+=(c-i.rotation.x)*t})}}yAt(t,e,n,i,r,o){const a=(t-n.ex)*n.ox+(e-n.ez)*n.oz,c=i.obj.position.y+an+.05;return a<=-1?o.groundY(t,e,r):n.qy+ja*ur((a+1)/.8)+(c-n.qy-ja)*ur((a-.2)/(bs-.2))}slotWorld(t,e){e[0]=t.obj.position.x+Math.sin(t.yaw)*this.rideZ,e[1]=t.obj.position.z+Math.cos(t.yaw)*this.rideZ}polyline(t,e,n,i=0){const r=t.flat(),o=[0];for(let l=1;l<t.length;l++)o.push(o[l-1]+Math.hypot(t[l][0]-t[l-1][0],t[l][1]-t[l-1][1]));const a=o[o.length-1],c=Math.min(5.5,Math.max(2.6,a/e));this.anim={p:r,cum:o,dur:c,t:0,yaw:n,a:Math.min(1.6,Math.max(0,i*c/a))}}board(t){if(!this.ready||this.phase!=="idle")return!1;const e=this.terms.find(m=>Math.hypot(t.x-(m.ex-m.ox*4),t.z-(m.ez-m.oz*4))<20);if(!e)return!1;const n=this.boats.findIndex(m=>m.at===e.i);if(n<0)return!1;const i=this.boats[n];this.ride=n,this.dest=1-e.i,this.rideZ=-14.5*i.sgn,this.u=0;const r=(t.x-e.ex)*e.ox+(t.z-e.ez)*e.oz,o=Math.abs((t.x-e.ex)*-e.oz+(t.z-e.ez)*e.ox),a=r<-3.5?-.5:Math.min(bs+6,r+3+o*.7),c=[e.ex+e.ox*a,e.ez+e.oz*a],[l,h]=t.fwd,f=Math.hypot(c[0]-t.x,c[1]-t.z),d=Math.min(9,Math.max(1.5,f*.45)),u=[t.x,t.z],A=[t.x+l*d,t.z+h*d],g=[c[0]-e.ox*d,c[1]-e.oz*d],p=[];for(let m=0;m<=18;m++){const x=m/18,M=1-x;p.push([M*M*M*u[0]+3*M*M*x*A[0]+3*M*x*x*g[0]+x*x*x*c[0],M*M*M*u[1]+3*M*M*x*A[1]+3*M*x*x*g[1]+x*x*x*c[1]])}return this.slotWorld(i,this.tmp),p.push([this.tmp[0],this.tmp[1]]),this.polyline(p,9,t.yaw,Math.max(2.5,t.vLong)),this.phase="board",this.prompt=null,this.label=`Arabalı vapur · ${e.name} → ${this.terms[this.dest].name}`,this.camYaw=Math.atan2(e.ox,e.oz),this.camA=.95,this.camD=34,this.camH=13,this.onToast?.(`⛴ ${e.name} → ${this.terms[this.dest].name}
Vapura biniliyor`,2600),!0}update(t,e,n){if(!this.ready)return!1;const i=(o,a)=>.12+Math.sin(e*.8+a*2.3)*.07;if(this.phase==="idle"){this.boats.forEach((a,c)=>{a.obj.position.y=i(a,c),a.obj.rotation.z=Math.sin(e*.6+c)*.006}),this.setRamps(1-Math.exp(-t*2.5));let o=null;for(const a of this.terms){const c=Math.hypot(n.x-(a.ex-a.ox*4),n.z-(a.ez-a.oz*4));c<150&&!a.hint?(a.hint=!0,this.onToast?.(`⛴ Arabalı vapur iskelesi
${Za[this.terms[1-a.i].id]||this.terms[1-a.i].name} geçmek için rampaya yanaş`,3200)):c>320&&(a.hint=!1),c<15&&(o=a);const l=(n.x-a.ex)*a.ox+(n.z-a.ez)*a.oz,h=(n.x-a.ex)*-a.oz+(n.z-a.ez)*a.ox,[f,d]=n.fwd;if(l>-7&&l<-1.2&&Math.abs(h)<3.6&&f*a.ox+d*a.oz>.6&&n.vLong>1.2&&!n.inWater)return this.board(n),this.active}return this.cool&&this.terms.every(a=>Math.hypot(n.x-a.ex,n.z-a.ez)>34)&&(this.cool=!1),this.prompt=o&&!this.cool&&n.speed<8&&!n.inWater?{to:this.terms[1-o.i].name,label:`⛴ Vapura bin · ${Za[this.terms[1-o.i].id]||this.terms[1-o.i].name} geç`}:null,!1}const r=this.boats[this.ride];if(this.phase==="sail"){const o=this.u;this.u=Math.min(1,this.u+t/Jx);const a=l=>{const h=l*240,f=Math.min(239,Math.floor(h));return this.ease[f]+(this.ease[f+1]-this.ease[f])*(h-f)},c=a(this.u);if(this.cruise=Math.min(1,(c-a(o))/Math.max(1e-6,this.u-o)/1.3),this.boats.forEach((l,h)=>{const f=l.at===0?1:-1,d=f>0?c*this.len:(1-c)*this.len;this.at(d,f,this.tmp);const u=this.tmp[0],A=this.tmp[1];this.at(d+16*f,f,this.tmp);let g=this.tmp[0],p=this.tmp[1];this.at(d-16*f,f,this.tmp),g-=this.tmp[0],p-=this.tmp[1],l.obj.position.set(u,i(l,h)+this.cruise*.1,A),Math.hypot(g,p)>.5&&(l.yaw+=$a(Math.atan2(g*l.sgn,p*l.sgn)-l.yaw)*(1-Math.exp(-t*7))),l.obj.rotation.y=l.yaw,l.wake.visible=this.cruise>.03,l.wake.rotation.y=l.sgn>0?0:Math.PI,l.wake.position.z=-19*l.sgn,l.wake.scale.set(1,1,.3+this.cruise*1.3)}),this.setRamps(1-Math.exp(-t*2.2)),this.slotWorld(r,this.tmp),n.pose(this.tmp[0],r.obj.position.y+an+.05,this.tmp[1],r.yaw+(r.sgn>0?0:Math.PI)),this.u>=1){for(const h of this.boats){h.at=1-h.at;const f=this.terms[h.at];h.obj.position.x=f.cx,h.obj.position.z=f.cz,h.yaw=Math.atan2(-f.ox*h.sgn,-f.oz*h.sgn),h.obj.rotation.y=h.yaw,h.sgn=-h.sgn,h.wake.visible=!1}const l=this.terms[this.dest];this.slotWorld(r,this.tmp),this.cruise=0,this.polyline([[this.tmp[0],this.tmp[1]],[l.ex+l.ox*2,l.ez+l.oz*2],[l.ex-l.ox*(Ae+6),l.ez-l.oz*(Ae+6)]],7.5,Math.atan2(-l.ox,-l.oz)),this.phase="land",this.onHorn?.()}}else{const o=this.anim,a=this.terms[this.phase==="board"?r.at:this.dest];o.t=Math.min(o.dur,o.t+t);const c=o.cum[o.cum.length-1],l=o.t/o.dur,h=o.a,f=c*(h*l+(3-2*h)*l*l+(h-2)*l*l*l),d=c/o.dur*(h+2*(3-2*h)*l+3*(h-2)*l*l),u=(m,x)=>{m=Math.min(c,Math.max(0,m));let M=0;for(;M<o.cum.length-2&&o.cum[M+1]<m;)M++;const v=(m-o.cum[M])/(o.cum[M+1]-o.cum[M]||1);x[0]=o.p[2*M]+(o.p[2*M+2]-o.p[2*M])*v,x[1]=o.p[2*M+1]+(o.p[2*M+3]-o.p[2*M+1])*v},A=[0,0],g=[0,0],p=[0,0];if(u(f,A),u(f+1.3,g),u(f-1.3,p),Math.hypot(g[0]-p[0],g[1]-p[1])>.4&&(o.yaw+=$a(Math.atan2(g[0]-p[0],g[1]-p[1])-o.yaw)*(1-Math.exp(-t*9))),this.boats.forEach((m,x)=>{m.obj.position.y=i(m,x)}),this.setRamps(1-Math.exp(-t*2.5)),n.pose(A[0],this.yAt(A[0],A[1],a,r,n.y,n),A[1],o.yaw,d,t),o.t>=o.dur)if(this.phase==="board")this.phase="sail",this.u=0,this.onHorn?.(),this.onToast?.(`⛴ Vapur kalkıyor
${a.name} → ${this.terms[this.dest].name}`,2400);else return this.phase="idle",this.label="",this.cool=!0,this.anim=null,n.place(A[0],A[1],o.yaw),this.onToast?.(`${Za[a.id]||a.name} vardın`,2200),!1}{const o=this.phase==="sail",a=this.terms[this.phase==="land"?this.dest:r.at],c=o?r.yaw+(r.sgn>0?0:Math.PI):this.phase==="board"?Math.atan2(a.ox,a.oz):Math.atan2(-a.ox,-a.oz),l=1-Math.exp(-t*1.6);this.camYaw+=$a(c-this.camYaw)*(1-Math.exp(-t*3)),this.camA+=((this.phase==="board"?.95:.42)-this.camA)*l,this.camD+=((this.phase==="board"?34:48+46*this.cruise)-this.camD)*l,this.camH+=((this.phase==="board"?13:17+24*this.cruise)-this.camH)*l;const h=r.obj.position.x,f=r.obj.position.z,d=this.camYaw+Math.PI-this.camA,u=Math.sin(this.camYaw),A=Math.cos(this.camYaw),g=4+26*this.cruise;this.cam.x=h+Math.sin(d)*this.camD,this.cam.z=f+Math.cos(d)*this.camD,this.cam.y=this.camH,this.cam.lx=h+u*g,this.cam.ly=3.5,this.cam.lz=f+A*g}return!0}}function El(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new Z(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new se(i,3)),s.clearGroups(),s}const xe=(s,t,e,n,i,r,o)=>El(new jt(s,t,e).translate(n,i,r),o),tc=(s,t,e,n,i,r,o=8)=>El(new Gt(s,s,t,o).translate(e,n+t/2,i),r),au={M:{bg:"#c8201c",fg:"#ffffff",letter:"M",label:"Metro",frame:"#27445f"},R:{bg:"#0d8f94",fg:"#ffffff",letter:"M",label:"Marmaray",frame:"#1e5a5e"},T:{bg:"#6a2a22",fg:"#f3dfb0",letter:"T",label:"Tünel · 1875",frame:"#4a2a22"},F:{bg:"#e07b1a",fg:"#ffffff",letter:"F",label:"Füniküler",frame:"#27445f"}},yl=32,Vi=512,cn=64;function Zx(s){const t=document.createElement("canvas");t.width=Vi,t.height=yl*cn;const e=t.getContext("2d");e.textBaseline="middle",s.forEach((i,r)=>{const o=r*cn;e.fillStyle=i.board,e.fillRect(0,o,Vi,cn),e.fillStyle=i.bg,e.fillRect(0,o,cn,cn),e.fillStyle=i.fg,e.textAlign="center",e.font='900 46px system-ui, "Segoe UI", Arial, sans-serif',e.fillText(i.badge,cn/2,o+cn/2+3,cn-8),e.fillStyle=i.ink,e.textAlign="left",e.font='800 36px system-ui, "Segoe UI", Arial, sans-serif',e.fillText(i.text,cn+14,o+cn/2+2,Vi-cn-24)});const n=new pn(t);return n.colorSpace=we,n.anisotropy=4,n}function On(s,t,e,n,i,r,o=0,a=1,c=!1){const l=new Fe(s,t);c&&l.rotateY(Math.PI),l.translate(e,n,i);const h=l.attributes.uv;for(let f=0;f<h.count;f++)h.setX(f,o+h.getX(f)*(a-o)),h.setY(f,1-(r+1-h.getY(f))/yl);return l.toNonIndexed()}const go=(s,t,e,n,i)=>s.rotateY(i).translate(t,e,n);class $x{constructor(t,e){this.group=new me,this.pins=[],this.onToast=null,this.onRepair=null,this.solid=[],this.grid=new Map,this.fuel=[];const n=[],i=[],r=[],o=(f,d,u)=>{const A=this.solid.length;this.solid.push({x:f,z:d,r:u});const g=Math.floor(f/12)*100003+Math.floor(d/12);let p=this.grid.get(g);p||this.grid.set(g,p=[]),p.push(A)},a=(f,d,u,A,g)=>[f+A*Math.cos(u)+g*Math.sin(u),d-A*Math.sin(u)+g*Math.cos(u)];for(const f of t.stations){const d=au[f.t]||au.M,u=n.length;if(u>=yl-4)break;n.push({bg:d.bg,fg:d.fg,badge:d.letter,text:`${f.n} · ${d.label}`,board:"#f4f1e8",ink:"#1c232b"});const A=e(f.x,f.z)+.05,g=f.t==="T",p=d.frame,m=[xe(.22,1.05,5,-1.45,.52,-.2,g?"#b9ad96":"#c9ccd0"),xe(.22,1.05,5,1.45,.52,-.2,g?"#b9ad96":"#c9ccd0"),xe(3.1,1.05,.22,0,.52,-2.7,g?"#b9ad96":"#c9ccd0"),xe(2.7,.04,4.9,0,.03,-.2,"#17191d"),...[0,1,2,3].map(x=>xe(2.7,.16,.45,0,.05-x*.02,1.9-x*.5,x%2?"#3a3d42":"#55595f")),...[[-1.5,-2.7],[1.5,-2.7],[-1.5,2.3],[1.5,2.3]].map(([x,M])=>tc(.06,2.9,x,0,M,p,6)),g?xe(3.5,.2,5.6,0,3,-.2,"#6a2a22"):xe(3.5,.08,5.6,0,2.94,-.2,"#9fc4d0"),xe(3.5,.5,.1,0,2.62,2.55,"#f4f1e8"),xe(3.5,.5,.1,0,2.62,-2.95,"#f4f1e8"),tc(.07,4.6,2.5,0,2.2,p,6),xe(1.02,1.02,.12,2.5,4.2,2.2,d.bg)];i.push(go(Yt(m),f.x,A,f.z,f.yaw)),r.push(go(Yt([On(3.3,.41,0,2.62,2.61,u),On(3.3,.41,0,2.62,-3.01,u,0,1,!0),On(.9,.9,2.5,4.2,2.27,u,0,cn/Vi),On(.9,.9,2.5,4.2,2.13,u,0,cn/Vi,!0)]),f.x,A,f.z,f.yaw));for(const[x,M]of[[-1.45,-1.5],[-1.45,.8],[1.45,-1.5],[1.45,.8],[0,-2.7],[2.5,2.2]]){const[v,w]=a(f.x,f.z,f.yaw,x,M);o(v,w,x===2.5?.25:.75)}this.pins.push({x:f.x,z:f.z,icon:d.letter==="M"?"Ⓜ":d.letter,name:`${f.n} (${d.label})`})}const c=n.length;n.push({bg:"#c8201c",fg:"#ffffff",badge:"⛽",text:"BOĞAZ PETROL",board:"#ffffff",ink:"#c8201c"});const l=n.length;n.push({bg:"#f1c21b",fg:"#1c232b",badge:"🔧",text:"OTO TAMİR",board:"#f1c21b",ink:"#1c232b"});const h=n.length;n.push({bg:"#1d5fb4",fg:"#ffffff",badge:"☕",text:"MARKET · ÇAY",board:"#ffffff",ink:"#1d5fb4"});for(const f of t.fuel){let d=-1e9;for(const[p,m]of[[0,0],[-13,-7],[13,-7],[-13,6],[13,6]]){const[x,M]=a(f.x,f.z,f.yaw,p,m);d=Math.max(d,e(x,M))}d+=.06;const u="#f4f2ec",A="#c8201c",g=[xe(28.5,1.6,18.5,0,-.8,-1,"#3b3e44"),xe(16,.55,8.2,0,5.3,1,u),xe(16.1,.2,8.3,0,5.12,1,A),...[-6.6,6.6].map(p=>tc(.3,5.05,p,0,1,u,8)),xe(12.4,.18,1.25,0,.09,1,"#9a9da2"),...[-3.4,0,3.4].flatMap(p=>[xe(.55,1.55,.75,p,.95,1,u),xe(.57,.28,.77,p,1.86,1,A),xe(.3,.4,.79,p,1.3,1,"#1c2530")]),xe(9,3.4,5,-8.6,1.7,-5.6,u),xe(7.4,2.1,.08,-8.6,1.35,-3.08,"#22384c"),xe(9.2,.62,5.2,-8.6,3.72,-5.6,"#1d5fb4"),xe(8.2,4.3,5.6,7.6,2.15,-5.5,"#d2d5d8"),xe(4.4,3.3,.1,6.6,1.65,-2.68,"#15181c"),xe(8.4,.7,5.8,7.6,4.65,-5.5,"#f1c21b"),xe(1.75,.62,3.6,6.6,.72,-2.4,"#8a2f2a"),xe(1.5,.5,1.8,6.6,1.28,-2.6,"#20262c"),xe(1.8,.3,3,6.6,.26,-2.4,"#17181a"),...[0,1,2].map(p=>El(new Gt(.34,.34,.22,12).translate(10.9,.11+p*.22,-2.3),"#17181a")),xe(.45,6.4,.45,-13,3.2,6.4,u),xe(2,2.5,.3,-13,5.2,6.4,A)];i.push(go(Yt(g),f.x,d,f.z,f.yaw)),r.push(go(Yt([On(7.2,.5,0,5.3,5.13,c),On(7.2,.5,0,5.3,-3.13,c,0,1,!0),On(1.8,1.8,-13,5.2,6.56,c,0,cn/Vi),On(1.8,1.8,-13,5.2,6.24,c,0,cn/Vi,!0),On(5.6,.56,7.6,4.65,-2.58,l),On(4.6,.5,-8.6,3.72,-2.98,h)]),f.x,d,f.z,f.yaw));for(const[p,m,x]of[[-6.6,1,.4],[6.6,1,.4],...[-5.2,-3.9,-2.6,-1.3,0,1.3,2.6,3.9,5.2].map(M=>[M,1,.62]),[6.6,-1.6,1.1],[-11.2,-5.6,2.3],[-8.6,-5.6,2.3],[-6,-5.6,2.3],[5.2,-5.5,2.5],[7.6,-5.7,2.5],[10,-5.5,2.5],[-13,6.4,.4]]){const[M,v]=a(f.x,f.z,f.yaw,p,m);o(M,v,x)}this.fuel.push({x:f.x,z:f.z,c:Math.cos(f.yaw),s:Math.sin(f.yaw),t:0,hint:!1}),this.pins.push({x:f.x,z:f.z,icon:"⛽",name:"Benzinlik · tamirci"})}if(i.length){const f=new kt(Yt(i),new ae({vertexColors:!0}));f.castShadow=!0,f.receiveShadow=!0,this.group.add(f)}this.signMat=new ae({map:Zx(n),emissive:16777215,emissiveIntensity:0}),this.signMat.emissiveMap=this.signMat.map,r.length&&this.group.add(new kt(Yt(r),this.signMat))}night(t){this.signMat.emissiveIntensity=t*.7}query(t,e,n){const i=Math.floor(t/12),r=Math.floor(e/12);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=this.grid.get((i+o)*100003+r+a);if(c)for(const l of c){const h=this.solid[l];Math.abs(h.x-t)<9&&Math.abs(h.z-e)<9&&n.push({x:h.x,z:h.z,r:h.r,solid:!0,slow:0,dmg:0})}}}update(t,e){for(const n of this.fuel){const i=e.x-n.x,r=e.z-n.z;if(Math.abs(i)>40||Math.abs(r)>40){n.hint=!1,n.t=0;continue}const o=i*n.c-r*n.s,a=i*n.s+r*n.c,c=Math.abs(o)<7.8&&a>-3&&a<5;!n.hint&&Math.abs(o)<15&&a>-3&&a<9&&(n.hint=!0,e.damage>1&&this.onToast?.(`⛽ Benzinlik · tamirci
Pompanın yanında dur: araba onarılır`,2600)),c&&e.speed<2.5&&e.damage>.5?(n.t+=t,n.t>1.1&&(n.t=0,e.damage=0,this.onRepair?.(),this.onToast?.(`🔧 Araba onarıldı
İyi yolculuklar!`,2200))):n.t=0}}}function tM(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");for(const r of Object.keys(s.attributes))r!=="position"&&r!=="normal"&&r!=="color"&&s.deleteAttribute(r);const e=new Z(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new se(i,3)),s.clearGroups(),s}const Ze=(s,t,e,n,i,r,o)=>tM(new jt(s,t,e).translate(n,i,r),o),eM=["BALIK EKMEK","LOKANTA","MEYHANE","ÇAY · KAHVE","BALIKÇI","MEZE EVİ","NARGİLE","IZGARA"],ec=["#b3261e","#1d5fb4","#2f7d4a","#8a4a22","#0d6f74","#6a2a5a","#c47a12","#3a4a5c"],Pe=1,cu=9;function nM(s){const t=s.ways.filter(Q=>Q.bridge&&Q.ys&&(Q.name||"").includes("Galata Köprüsü"));if(t.length<1)return null;const e=Q=>{const P=Q.pts.length;return Q.pts[1]>Q.pts[P-1]?[Q.pts[0],Q.pts[1],Q.pts[P-2],Q.pts[P-1]]:[Q.pts[P-2],Q.pts[P-1],Q.pts[0],Q.pts[1]]};let n=0,i=0,r=0,o=0;for(const Q of t){const P=e(Q);n+=P[0],i+=P[1],r+=P[2],o+=P[3]}n/=t.length,i/=t.length,r/=t.length,o/=t.length;const a=Math.hypot(r-n,o-i),c=(r-n)/a,l=(o-i)/a,h=-l,f=c;let d=0;for(const Q of t)for(let P=0;P<Q.pts.length;P+=2)d=Math.max(d,Math.abs((Q.pts[P]-n)*h+(Q.pts[P+1]-i)*f)+Q.width/2);const u=t[0],A=[];for(let Q=0;Q<u.pts.length/2;Q++)u.ys[Q]>=Pe+3.3&&A.push((u.pts[2*Q]-n)*c+(u.pts[2*Q+1]-i)*l);if(A.length<10)return null;const g=Math.min(...A)+4,p=Math.max(...A)-4,m=a/2,x=38,M=[],v=[],w=(Q,P)=>[n+c*Q+h*P,i+l*Q+f*P],E=Q=>{let P=Ur(xl(),Q);P.index&&(P=P.toNonIndexed()),P.deleteAttribute("uv");for(const z of Object.keys(P.attributes))z!=="position"&&z!=="normal"&&z!=="color"&&P.deleteAttribute(z);return P.clearGroups(),P},C=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93"];let S=0;for(const[Q,P]of[[g,m-x],[m+x,p]]){if(P-Q<cu*2)continue;{const q=d+3.3,j=(Q+P)/2,[nt,K]=w(j,0),et=Ze(P-Q+1,.3,2*q,0,Pe-.15,0,"#8f8b82");et.rotateY(Math.atan2(c,l)-Math.PI/2).translate(nt,0,K),M.push(et);const W=Ze(P-Q+1.4,.5,.5,0,Pe-.4,0,"#6f6b63");for(const it of[-1,1]){const[at,ht]=w(j,it*q);M.push(W.clone().rotateY(Math.atan2(c,l)-Math.PI/2).translate(at,0,ht))}}const z=Math.floor((P-Q)/cu),T=(P-Q)/z;for(let q=0;q<z;q++)for(const j of[-1,1]){const nt=Q+T*(q+.5),[K,et]=w(nt,j*d),W=Math.atan2(h*j,f*j),it=(S++*5+(j>0?0:3))%8,at=T-.6,ht=it%2?"#f2efe6":ec[it],rt=[Ze(at,2.3,6,0,Pe+1.15,-3.5,"#e9e2d0"),Ze(at-.9,.5,.1,0,Pe+.25,-.46,"#d9d2bd"),Ze(at-.9,1.25,.06,0,Pe+1.12,-.47,"#1e2a36"),Ze(at,.4,.14,0,Pe+2,-.43,ec[it]),...[0,1,2,3,4,5].map(Mt=>Ze(at/6,.06,2.6,-at/2+(Mt+.5)*(at/6),Pe+1.8,.92,Mt%2?ht:"#f2efe6")),Ze(T,.07,.07,0,Pe+1,3.15,"#3a3f45"),Ze(T,.05,.05,0,Pe+.55,3.15,"#3a3f45"),...[-T/2,0].map(Mt=>Ze(.07,1,.07,Mt,Pe+.5,3.15,"#3a3f45")),Ze(.5,3.5,.5,-T/2,Pe+1.75,-.2,"#a9a59b")];{const Mt=Math.max(2,Math.round((at-.9)/1.4));for(let $=0;$<=Mt;$++)rt.push(Ze(.09,1.25,.1,-(at-.9)/2+$*(at-.9)/Mt,Pe+1.12,-.43,"#f2efe6"))}for(const Mt of[-at/4,at/4])rt.push(Ze(.85,.05,.85,Mt,Pe+.74,1.7,"#f2efe6"),Ze(.08,.72,.08,Mt,Pe+.37,1.7,"#4a4d52"),Ze(.4,.05,.4,Mt-.75,Pe+.45,1.7,"#8a5a33"),Ze(.4,.05,.4,Mt+.75,Pe+.45,1.7,"#8a5a33")),(S+(Mt>0?1:0))%3&&rt.push(E(C[(S+(Mt>0?2:0))%C.length]).rotateY(Mt>0?-Math.PI/2:Math.PI/2).translate(Mt+(Mt>0?.75:-.75),Pe-.05,1.7));M.push(Yt(rt).rotateY(W).translate(K,0,et));const vt=new Fe(Math.min(6,at-1.2),.34).translate(0,Pe+2,-.35),Et=vt.attributes.uv;for(let Mt=0;Mt<Et.count;Mt++)Et.setY(Mt,1-(it+1-Et.getY(Mt))/8);v.push(vt.toNonIndexed().rotateY(W).translate(K,0,et))}}if(!M.length)return null;const _=document.createElement("canvas");_.width=512,_.height=320;const y=_.getContext("2d");y.textAlign="center",y.textBaseline="middle",y.font='800 28px system-ui, "Segoe UI", Arial, sans-serif',eM.forEach((Q,P)=>{y.fillStyle=ec[P],y.fillRect(0,P*40,512,40),y.fillStyle="#fff6dc",y.fillText(Q,256,P*40+21,490)});const B=new pn(_);B.colorSpace=we,B.anisotropy=4;const I=new ae({map:B,emissive:16777215,emissiveIntensity:0});I.emissiveMap=B;const R=new me,k=new kt(Yt(M),ta());return k.castShadow=!0,k.receiveShadow=!0,R.add(k,new kt(Yt(v),I)),{group:R,night:Q=>{I.emissiveIntensity=Q*.8}}}const nc={A:["01110","10001","10001","11111","10001","10001","10001"],B:["11110","10001","10001","11110","10001","10001","11110"],C:["01110","10001","10000","10000","10000","10001","01110"],D:["11110","10001","10001","10001","10001","10001","11110"],E:["11111","10000","10000","11110","10000","10000","11111"],G:["01110","10001","10000","10111","10001","10001","01111"],H:["10001","10001","10001","11111","10001","10001","10001"],I:["01110","00100","00100","00100","00100","00100","01110"],K:["10001","10010","10100","11000","10100","10010","10001"],L:["10000","10000","10000","10000","10000","10000","11111"],M:["10001","11011","10101","10101","10001","10001","10001"],N:["10001","11001","10101","10101","10011","10001","10001"],O:["01110","10001","10001","10001","10001","10001","01110"],R:["11110","10001","10001","11110","10100","10010","10001"],S:["01111","10000","10000","01110","00001","00001","11110"],T:["11111","00100","00100","00100","00100","00100","00100"],U:["10001","10001","10001","10001","10001","10001","01110"],V:["10001","10001","10001","10001","10001","01010","00100"],Y:["10001","10001","01010","00100","00100","00100","00100"],Z:["11111","00001","00010","00100","01000","10000","11111"]," ":["00000","00000","00000","00000","00000","00000","00000"],"-":["00000","00000","00000","01110","00000","00000","00000"]},iM=s=>{const e={İ:["I","00100",""],Ş:["S","","00100"],Ç:["C","","00100"],Ğ:["G","01110",""],Ü:["U","01010",""],Ö:["O","01010",""],Â:["A","00100",""]}[s];return e?[nc[e[0]],e[1]||"00000",e[2]||"00000"]:[nc[s]||nc[" "],"00000","00000"]},sM=["ALLAH","MAŞALLAH","BİSMİLLAH","HOŞ GELDİN","YA MUHAMMED","SEVELİM SEVİLELİM","LÂ İLÂHE İLLALLAH","HOŞ GELDİN RAMAZAN","ON BİR AYIN SULTANI","HOŞ GELDİN YA ŞEHR-İ RAMAZAN"];function rM(s){const e=s.length*6-1,n=document.createElement("canvas");n.width=e*12,n.height=108;const i=n.getContext("2d"),r=(a,c)=>{const l=(a+.5)*12,h=(c+.5)*12,f=i.createRadialGradient(l,h,0,l,h,12*.62);f.addColorStop(0,"rgba(255,244,214,1)"),f.addColorStop(.35,"rgba(255,214,140,0.9)"),f.addColorStop(1,"rgba(255,170,70,0)"),i.fillStyle=f,i.fillRect(l-12*.62,h-12*.62,12*1.24,12*1.24)};[...s].forEach((a,c)=>{const[l,h,f]=iM(a);for(let d=0;d<5;d++){h[d]==="1"&&r(c*6+d,0),f[d]==="1"&&r(c*6+d,8);for(let u=0;u<7;u++)l[u][d]==="1"&&r(c*6+d,u+1)}});const o=new pn(n);return o.colorSpace=we,o.anisotropy=4,{tex:o,cols:e}}class oM{constructor(t){this.group=new me,this.mahyaMats=[],this.mahyas=[],this.group.visible=!1;const e=[],n=t.minarets;for(let o=0;o+3<n.length;o+=4)for(let a=0;a<10;a++){const c=a/10*Math.PI*2+o;e.push(n[o]+Math.cos(c)*(n[o+3]+.12),n[o+2]+.35,n[o+1]+Math.sin(c)*(n[o+3]+.12))}const i=(o,a)=>{const c=new re;c.setAttribute("position",new Wt(o,3));const l=new Jo(c,a);l.frustumCulled=!1,l.renderOrder=5,this.group.add(l)},r=(o,a,c)=>(o.onBeforeCompile=l=>{l.vertexShader=l.vertexShader.replace("#include <logdepthbuf_vertex>",`gl_PointSize = clamp(gl_PointSize, ${a.toFixed(1)}, ${c.toFixed(1)});
#include <logdepthbuf_vertex>`)},o.customProgramCacheKey=()=>`pts${a}-${c}`,o);this.ringMat=new Vs({map:qs(!1),size:1.5,sizeAttenuation:!0,transparent:!0,opacity:0,blending:si,depthWrite:!1,fog:!1}),i(e,r(this.ringMat,2.2,26)),this.bridgeMat=new Vs({map:qs(!1),size:5,sizeAttenuation:!0,transparent:!0,opacity:0,blending:si,depthWrite:!1,fog:!1}),t.bridge.length&&i(t.bridge,r(this.bridgeMat,4.5,34)),t.mahya.forEach(([o,a,c,l,h],f)=>{const d=Math.hypot(c-o,l-a)-5;if(d<14)return;const u=sM.filter(E=>(E.length*6-1)*.42<=d);if(!u.length)return;const A=u[u.length-1-f%Math.min(3,u.length)],{tex:g,cols:p}=rM(A),m=Math.min(.75,d/p),x=p*m,M=9*m,v=new Ue({map:g,transparent:!0,opacity:0,side:Ve,depthWrite:!1,blending:si,fog:!1});this.mahyaMats.push(v);const w=new kt(new Fe(x,M),v);w.position.set((o+c)/2,h-M/2-.4,(a+l)/2),w.rotation.y=Math.atan2(-(l-a),c-o),w.renderOrder=5,this.group.add(w),this.mahyas.push([w.position.x,w.position.z,A])})}night(t,e){if(this.group.visible=t>.05,!!this.group.visible){this.ringMat.opacity=t;for(const n of this.mahyaMats)n.opacity=t*.95;this.bridgeMat.opacity=t,this.bridgeMat.color.setHSL(e/48%1,.9,.62)}}}function aM(s){const t=document.createElement("canvas");t.width=t.height=s;const e=t.getContext("2d"),n=e.createImageData(s,s),i=new Float32Array(s*s);for(let o=0;o<4;o++){const a=4<<o,c=1/(o+1),l=[];for(let h=0;h<(a+1)*(a+1);h++)l.push(Math.random());for(let h=0;h<s;h++)for(let f=0;f<s;f++){const d=f/s*a,u=h/s*a,A=Math.floor(d),g=Math.floor(u),p=d-A,m=u-g,x=l[g*(a+1)+A],M=l[g*(a+1)+(A+1)%a],v=l[(g+1)%a*(a+1)+A],w=l[(g+1)%a*(a+1)+(A+1)%a],E=C=>C*C*(3-2*C);i[h*s+f]+=(x*(1-E(p))+M*E(p))*(1-E(m))*c+(v*(1-E(p))+w*E(p))*E(m)*c}}for(let o=0;o<s;o++)for(let a=0;a<s;a++){const c=i[o*s+(a+1)%s]-i[o*s+(a-1+s)%s],l=i[(o+1)%s*s+a]-i[(o-1+s)%s*s+a],h=(o*s+a)*4;n.data[h]=128+c*160,n.data[h+1]=128+l*160,n.data[h+2]=255,n.data[h+3]=255}e.putImageData(n,0,0);const r=new pn(t);return r.wrapS=r.wrapT=ks,r}class cM{constructor(t){this.tex=aM(t?128:256),this.tex.repeat.set(160,160),this.mat=new w1({color:"#3f8ba3",specular:"#cfd8dc",shininess:170,normalMap:this.tex,normalScale:new pt(.5,.5),transparent:!0,opacity:.94}),this.mesh=new kt(new Fe(16e3,16e3).rotateX(-Math.PI/2),this.mat),this.mesh.position.y=0,this.mesh.receiveShadow=!1,this.mesh.renderOrder=1,this.mesh.name="sea"}update(t,e,n){this.mesh.position.set(Math.round(n.x/100)*100,0,Math.round(n.z/100)*100),this.tex.offset.set(t*.004%1+this.mesh.position.x/100,t*.0025%1+this.mesh.position.z/100);const i=new Z("#3f8ba3"),r=new Z("#081320");this.mat.color.copy(i).lerp(r,e.night).lerp(new Z("#4d5d66"),Math.max(0,e.fogAmt*.5)),this.mat.specular.setScalar((.24*(1-e.night)+.22*e.night)*(1-e.rainAmt*.5)),this.mat.normalScale.setScalar(.5+e.rainAmt*.4)}}const ai="#0c1420";function Nn(s,t,e,n,i,r=.3){const o=new rs,a=t*(.5-r);return o.moveTo(-s,-t*.45),o.lineTo(-s,a),o.quadraticCurveTo(-s,t*.42,0,t*.5),o.quadraticCurveTo(s,t*.42,s,a),o.lineTo(s,-t*.45),o.quadraticCurveTo(s*.9,-t*.5,0,-t*.5),o.quadraticCurveTo(-s*.9,-t*.5,-s,-t*.45),We(vl(new js(o,{depth:n,bevelEnabled:!1,curveSegments:5}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,e,0)),i)}const Ce=(s,t,e,n,i,r,o=0)=>We(new jt(s,t,e).translate(o,n,i),r),Rr=(s,t,e,n,i,r=0)=>We(new Gt(s,s,t,6).translate(r,e,n),i);function lu(s,t){const e=new re,[n,i,r]=s;return e.setAttribute("position",new Wt([.02,n[0],n[1],.02,i[0],i[1],.02,r[0],r[1],-.02,n[0],n[1],-.02,r[0],r[1],-.02,i[0],i[1]],3)),e.computeVertexNormals(),We(e,t)}function lM(){return Yt([Nn(1.3,7.5,-.35,.75,"#f2efe6"),Nn(1.36,7.6,.4,.22,"#2b6ea8"),Ce(1.5,1.15,1.7,1.15,-1.4,"#f2efe6"),Ce(1.54,.4,1.3,1.35,-1.35,ai),Ce(1.7,.08,1.9,1.76,-1.4,"#d7d2c4"),Rr(.04,2.6,2,.9,"#6b5a48"),Ce(.9,.3,1.1,.75,1.6,"#c9772e")])}function hM(){return Yt([Nn(1.45,9,-.3,.8,"#f1c21b",.38),Nn(1.5,9.1,.5,.18,"#1b1b1d",.38),Ce(2.2,.9,3.6,1.1,-.8,"#f4f1e8"),Ce(2.24,.42,3.2,1.2,-.8,ai),Ce(2.3,.08,3.8,1.6,-.8,"#f1c21b"),Ce(1.9,.5,.08,1.1,1.05,ai)])}function uM(){const s=[Nn(2.9,22,-.5,1,"#1d2733"),Nn(3,22.2,.5,1,"#f4f1ea"),Nn(3.03,22.3,.95,.18,"#b3261e"),Ce(5.2,1.9,13,2.45,-1.5,"#f4f1ea"),Ce(5.26,.8,12,2.6,-1.5,ai),Ce(5.6,.12,14,3.46,-1.5,"#d9d5c8"),Ce(5.4,.1,11,5.4,-2,"#b3261e"),Ce(2.4,1.5,2.4,4.25,3.6,"#f4f1ea"),Ce(2.44,.6,2,4.4,3.7,ai)];for(const t of[-2.6,2.6])for(const e of[-7,-3.5,0,3])s.push(Rr(.05,1.9,4.45,e,"#d9d5c8",t));return Yt(s)}function fM(){return Yt([Nn(1.5,11,-.3,.9,"#f6f4ee",.4),Nn(1.54,11.1,.6,.12,"#1f3f66",.4),Ce(1.7,.5,3.4,.95,-.6,"#f6f4ee"),Ce(1.74,.2,2.8,1,-.6,ai),Rr(.07,13,7.1,.9,"#c8c8c4"),Ce(.08,.08,4.6,1.9,-1.4,"#c8c8c4"),lu([[2,.8],[13.3,.8],[2,-3.6]],"#f7f5ef"),lu([[1.4,1.1],[11.5,1],[1.2,5.2]],"#efeee6")])}function hu(s){const t=r=>{const o=Math.sin(r*91.7+s*13.3)*43758.5;return o-Math.floor(o)},e=[Nn(8,110,-1.2,2.2,"#7a1f1c",.16),Nn(8.1,110.4,1,3.6,s%2?"#1f2a38":"#22262b",.16),Ce(15.6,.3,96,4.75,-3,"#5d6166"),Ce(13,11,9,10.3,-44,"#f0eee8"),Ce(13.1,.8,8,13.6,-44,ai),Ce(13.1,.8,8,11.2,-44,ai),Ce(13.1,.8,8,8.8,-44,ai),Ce(17,.5,5,15.9,-43,"#f0eee8"),Rr(1.4,4.5,18,-47,s%2?"#c9772e":"#1d5fb4"),Rr(.12,9,9.4,46,"#d9d5c8")],n=["#b3402a","#2f6f9f","#3f8f5a","#d8a531","#8a8f96","#a34d7a","#d9d5c8"];let i=0;for(let r=-32;r<=38;r+=6.6)for(const o of[-5.4,-1.8,1.8,5.4]){const a=1+Math.floor(t(i++)*3.4);for(let c=0;c<a;c++)e.push(Ce(3.3,2.5,6.1,6.2+c*2.55,r,n[Math.floor(t(i++*3+c)*n.length)],o))}return Yt(e)}class AM{constructor(t,e,n,i){this.nav=e,this.group=new me,this.boats=[],this.near=new Uint8Array(0),this.edges=[],this.anch=[],this.M=new ee,this.q=new tn,this.e=new Ye,this.P=new N,this.S=new N(1,1,1);const{ok:r,nx:o,nz:a}=e,c=ta(),l=_f();let h=r;for(let I=0;I<2;I++){const R=new Uint8Array(o*a);for(let k=1;k<a-1;k++)for(let Q=1;Q<o-1;Q++){let P=h[k*o+Q];for(let z=-1;z<=1&&P;z++)for(let T=-1;T<=1;T++)if(!h[(k+z)*o+Q+T]){P=0;break}R[k*o+Q]=P}h=R}this.wide=h;const f=new Int32Array(o*a).fill(-1),d=[];for(let I=0;I<o*a;I++){if(!r[I]||f[I]>=0)continue;const R=d.length;let k=0;const Q=[I];f[I]=R;for(let P=0;P<Q.length;P++){const z=Q[P];k++;const T=z%o,q=z/o|0;for(const[j,nt]of[[1,0],[-1,0],[0,1],[0,-1]]){const K=T+j,et=q+nt;if(K<0||et<0||K>=o||et>=a)continue;const W=et*o+K;r[W]&&f[W]<0&&(f[W]=R,Q.push(W))}}d.push(k)}const u=d.indexOf(Math.max(...d,0)),A=[],g=[];for(let I=0;I<o*a;I++)r[I]&&(f[I]===u?A.push(I):d[f[I]]>60&&g.push(I));for(let I=0;I<o*a;I++){const R=I%o,k=I/o|0;h[I]&&f[I]===u&&(R<3||k<3||R>o-4||k>a-4)&&this.edges.push(I)}if(!A.length){this.anchored=new ue(new re,c,1),this.anchored.count=0;return}const p={fish:{geom:lM(),v:2.4,turn:.9,len:7.5,bob:.1,wake:[3,12,-9],wide:!1,heel:0},taxi:{geom:hM(),v:11,turn:1.3,len:9,bob:.12,wake:[5,30,-19],wide:!1,heel:0},tour:{geom:uM(),v:5,turn:.7,len:22,bob:.1,wake:[9,40,-30],wide:!1,heel:0},sail:{geom:fM(),v:3.2,turn:.6,len:11,bob:.1,wake:[3,14,-12],wide:!1,heel:.12},cargo0:{geom:hu(0),v:5.5,turn:.22,len:110,bob:.03,wake:[22,120,-112],wide:!0,heel:0},cargo1:{geom:hu(1),v:5,turn:.22,len:110,bob:.03,wake:[22,120,-112],wide:!0,heel:0}};{const I=new Int16Array(o*a).fill(-1),R=[];for(let Q=0;Q<o*a;Q++)r[Q]||(I[Q]=0,R.push(Q));for(let Q=0;Q<R.length;Q++){const P=R[Q],z=P%o,T=P/o|0;if(!(I[P]>=15))for(const[q,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const nt=z+q,K=T+j;if(nt<0||K<0||nt>=o||K>=a)continue;const et=K*o+nt;I[et]<0&&(I[et]=I[P]+1,R.push(et))}}const k=Q=>{const P=Q%o,z=Q/o|0;for(let T=0;T<8;T++){const q=e.x0+(P+.5)*e.ST+Math.cos(T*.785)*520,j=e.z0+(z+.5)*e.ST+Math.sin(T*.785)*520;if(t.kindAt(q,j)!==Zi&&q>t.bounds[0]+60&&q<t.bounds[2]-60&&j>t.bounds[1]+60&&j<t.bounds[3]-60)return!0}return!1};this.near=new Uint8Array(o*a);for(const Q of A)I[Q]>0&&I[Q]<=15&&k(Q)&&(this.near[Q]=1)}const m=A.filter(I=>this.near[I]),x=m.length>30?m:A,M=I=>I[Math.floor(Math.random()*I.length)],v=(I,R,k=!1)=>{const Q=new me,P=new kt(I.geom,c);if(P.castShadow=I.len>15,Q.add(P),I.wake){const T=new kt(new Fe(I.wake[0],I.wake[1]).rotateX(-Math.PI/2).translate(0,.08,I.wake[2]),l);T.renderOrder=2,Q.add(T)}const z={k:I,path:[],cum:[],len:0,s:0,v:I.v,obj:Q,ph:Math.random()*6,end:R,edge:k};if(this.route(z)){z.s=Math.random()*z.len*.8;{const T=this.at(z);Q.position.set(T[0],.1,T[1]),Q.rotation.y=T[2]}this.group.add(Q),this.boats.push(z)}},w=I=>Math.max(1,Math.round(I*i));for(let I=0;I<w(5);I++)v(p.fish,M(x));for(let I=0;I<w(4);I++)v(p.taxi,M(x));for(let I=0;I<w(3);I++)v(p.tour,M(x));for(let I=0;I<w(4);I++)v(p.sail,M(x));g.length&&(v(p.fish,M(g)),v(p.taxi,M(g)),v(p.fish,M(g))),this.edges.length>4&&(v(p.cargo0,M(this.edges),!0),v(p.cargo1,M(this.edges),!0));const[E,C,S,_]=t.bounds,y=(I,R)=>t.kindAt(I,R)===Zi;for(let I=0;I<6e3&&this.anch.length<Math.round(30*i);I++){const R=E+Math.random()*(S-E),k=C+Math.random()*(_-C);if(!y(R,k))continue;let Q=!0,P=!1;for(let z=0;z<8;z++){const T=Math.cos(z*.785),q=Math.sin(z*.785);if(!y(R+T*18,k+q*18)||!y(R+T*32,k+q*32)){Q=!1;break}y(R+T*85,k+q*85)||(P=!0)}!Q||!P||n.some(z=>Math.hypot(z.x-R,z.z-k)<150)||this.anch.some(z=>Math.hypot(z[0]-R,z[1]-k)<45)||this.anch.push([R,k,Math.random()*6.28,Math.random()*6])}this.anchored=new ue(p.fish.geom,c,Math.max(1,this.anch.length)),this.anchored.count=this.anch.length,this.anchored.frustumCulled=!1;const B=["#ffffff","#ffe9e2","#e6f1ff","#eaf7e6","#fff4d8"];this.anch.forEach((I,R)=>this.anchored.setColorAt(R,new Z(B[R%B.length]))),this.group.add(this.anchored)}route(t){const{nx:e,nz:n,x0:i,z0:r,ST:o}=this.nav,a=t.k.wide?this.wide:this.nav.ok;let c=t.end;if(t.edge&&t.len>0)for(let p=0;p<30;p++){const m=this.edges[Math.floor(Math.random()*this.edges.length)];if(Math.hypot(m%e-c%e,(m/e|0)-(c/e|0))>40){c=m;break}}if(!a[c])return!1;const l=new Int32Array(e*n).fill(-2),h=new Int32Array(e*n);l[c]=-1;const f=[c];for(let p=0;p<f.length;p++){const m=f[p],x=m%e,M=m/e|0;for(const[v,w]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const E=x+v,C=M+w;if(E<0||C<0||E>=e||C>=n)continue;const S=C*e+E;!a[S]||l[S]!==-2||(l[S]=m,h[S]=h[m]+1,f.push(S))}}let d=t.edge?this.edges.filter(p=>l[p]!==-2&&h[p]>40):f.filter(p=>h[p]>14&&this.near[p]);if(!d.length&&!t.edge&&(d=f.filter(p=>h[p]>14)),!d.length){if(f.length<8)return!1;d=f.slice(Math.floor(f.length*.7))}const u=d[Math.floor(Math.random()*d.length)];let A=[];for(let p=u;p>=0;p=l[p])A.push([i+(p%e+.5)*o,r+((p/e|0)+.5)*o]);if(A.reverse(),A.length<2)return!1;t.len>0&&!t.edge&&(A[0]=[t.obj.position.x,t.obj.position.z]);for(let p=0;p<3;p++){const m=[A[0]];for(let x=0;x<A.length-1;x++){const M=A[x],v=A[x+1];m.push([M[0]*.75+v[0]*.25,M[1]*.75+v[1]*.25],[M[0]*.25+v[0]*.75,M[1]*.25+v[1]*.75])}m.push(A[A.length-1]),A=m}const g=[0];for(let p=1;p<A.length;p++)g.push(g[p-1]+Math.hypot(A[p][0]-A[p-1][0],A[p][1]-A[p-1][1]));return t.path=A.flat(),t.cum=g,t.len=g[g.length-1],t.s=0,t.end=u,t.len>1}at(t){let e=0,n=t.cum.length-1;for(;e<n;){const h=e+n+1>>1;t.cum[h]<=t.s?e=h:n=h-1}const i=Math.min(e,t.cum.length-2),r=(t.s-t.cum[i])/(t.cum[i+1]-t.cum[i]||1),o=t.path[2*i],a=t.path[2*i+1],c=t.path[2*i+2],l=t.path[2*i+3];return[o+(c-o)*r,a+(l-a)*r,Math.atan2(c-o,l-a)]}update(t,e,n){for(const i of this.boats){const r=i.obj,o=i.k,a=Math.sin(r.rotation.y),c=Math.cos(r.rotation.y);let l=o.v;const h=(A,g,p)=>{const m=A-r.position.x,x=g-r.position.z,M=m*a+x*c;M>0&&M<o.len*1.2+p+30&&Math.abs(m*c-x*a)<p+8&&(l=Math.min(l,o.v*.15))};if(!o.wide){for(const A of this.boats)A!==i&&A.k.len>=o.len&&h(A.obj.position.x,A.obj.position.z,A.k.len*.5);for(const A of n)h(A.position.x,A.position.z,18)}if(i.v+=(l-i.v)*Math.min(1,t*.8),i.s+=i.v*t,i.s>=i.len){const A=i.edge;if(this.route(i)||(i.s=0),A){const g=this.at(i);r.position.set(g[0],.1,g[1]),r.rotation.y=g[2]}}const f=this.at(i);r.position.set(f[0],.1+Math.sin(e*1.1+i.ph)*o.bob,f[1]);let d=f[2]-r.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));const u=d*Math.min(1,t*o.turn);r.rotation.y+=u,r.rotation.z=Math.sin(e*.9+i.ph)*(o.len>50?.004:.03)+(o.turn>1?-u/Math.max(t,.001)*.25:0)+o.heel,r.rotation.x=Math.sin(e*1.3+i.ph*2)*(o.len>50?.002:.015)-(o.turn>1?.03*i.v/o.v:0),r.children[1]&&(r.children[1].visible=i.v>o.v*.3)}for(let i=0;i<this.anch.length;i++){const r=this.anch[i];this.e.set(Math.sin(e*1.2+r[3])*.03,r[2]+Math.sin(e*.13+r[3])*.25,Math.sin(e*.9+r[3]*2)*.05,"YXZ"),this.q.setFromEuler(this.e),this.P.set(r[0],.05+Math.sin(e*1.1+r[3])*.08,r[1]),this.M.compose(this.P,this.q,this.S),this.anchored.setMatrixAt(i,this.M)}this.anchored.instanceMatrix.needsUpdate=!0}get count(){return this.boats.length+this.anch.length}}function Te(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new Z(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new se(i,3)),s.clearGroups(),s}const Ot=(s,t,e,n,i,r,o)=>Te(new jt(s,t,e).translate(n,i,r),o),be=(s,t,e,n,i,r=0)=>Te(new Gt(s,s,t,6).translate(e,r+t/2,n),i),xo=(s,t,e,n,i,r=0)=>Te(new Gt(s,s,.03,t).rotateY(r).rotateX(Math.PI/2).translate(0,e,n),i),vn=s=>Yt(s),Wi=(s,t,e,n,i,r=1)=>Te(new qi(s,0).scale(1,r,1).translate(t,e,n),i),Ds=(s,t,e,n,i=0)=>{let r=Ur(Ml(t),s);r.index&&(r=r.toNonIndexed()),r.deleteAttribute("uv");for(const o of Object.keys(r.attributes))o!=="position"&&o!=="normal"&&o!=="color"&&r.deleteAttribute(o);return r.clearGroups(),r.rotateY(i).translate(e,0,n)},wf=(s,t,e,n,i,r=6)=>Array.from({length:r},(o,a)=>Ot(s/r,.05,t,-s/2+(a+.5)*(s/r),e,.1,a%2?n:i)),dM=[["#2f7d4a","#f2efe6"],["#2f6f9f","#f2efe6"],["#b3261e","#f2efe6"],["#d8a23a","#f2efe6"]];function pM(s){const[t,e]=dM[s],n=[Ot(2.3,.08,1,0,.86,0,"#8a5a33"),Ot(2.3,.5,.04,0,.58,.5,t),...[[-1.1,-.45],[1.1,-.45],[-1.1,.45],[1.1,.45]].map(([i,r])=>be(.035,.84,i,r,"#5a4632")),...[[-1.15,-.55],[1.15,-.55],[-1.15,.75],[1.15,.75]].map(([i,r])=>be(.03,2.3,i,r,"#4a4d52")),...wf(2.5,1.6,2.32,t,e),Ds(["#c0392b","#2e6f9e","#3d8b5f","#6a4c93"][s],"#30343c",.5,-.85)];if(s===0){const i=["#e8891c","#c8302a","#6aa53a","#f0c330"];for(let r=0;r<4;r++){const o=-.84+r*.56;n.push(Ot(.5,.16,.78,o,.98,0,"#b08a5a"));for(let a=0;a<6;a++)n.push(Wi(.1,o-.12+a%2*.24,1.1+(a>3?.1:0),-.24+a%3*.24,i[r]))}}else if(s===1){n.push(Ot(2.1,.1,.84,0,.95,0,"#dfeef5"));for(let i=0;i<9;i++)n.push(Ot(.36,.05,.1,-.8+i%5*.4,1.03,-.2+Math.floor(i/5)*.34,i%3?"#9aa7b0":"#d58b84"));n.push(Wi(.07,.9,1.06,.3,"#f0c330"),Wi(.07,-.95,1.06,.28,"#f0c330"))}else if(s===2){const i=["#c8302a","#e0a020","#8a4a22","#d0652a","#6a8a2a","#e8c9a0"];for(let r=0;r<6;r++)n.push(Te(new Ki(.16,.3,8).translate(-.9+r*.36,1.05,.18),i[r]),Ot(.3,.1,.3,-.9+r*.36,.95,-.25,r%2?"#e9a6b8":"#f3ead8"))}else{const i=["#c8302a","#2f6f9f","#e0a020","#3d8b5f","#6a4c93","#f2efe6"];for(let r=0;r<6;r++)n.push(Ot(.3,.62,.02,-.9+r*.36,1.95,.84,i[r]));for(let r=0;r<5;r++)n.push(Te(new Gt(.09,.09,.03,10).rotateX(Math.PI/2).translate(-.8+r*.4,1.02,.3),"#1d5fb4"),Wi(.1,-.8+r*.4,1,-.15,r%2?"#d8a23a":"#b3261e",.7))}return vn(n)}function mM(s){const t=[],e=(i,r)=>Te(new Gt(.26,.26,.06,12).rotateX(Math.PI/2).translate(i,.26,r),"#2a2c30"),n=i=>[be(.025,2.3,0,-.1,"#4a4d52"),Te(new Ki(1.05,.36,8).translate(0,2.42,-.1),i)];if(s===0){t.push(Ot(1.15,.5,.72,0,.78,0,"#a8281e"),Ot(1.2,.05,.78,0,1.05,0,"#3a3d42"),e(-.45,.4),e(.45,.4),e(-.45,-.4),e(.45,-.4),Te(new Gt(.2,.16,.22,8).translate(.32,1.18,0),"#2a2c30"),...n("#b3261e"));for(let i=0;i<9;i++)t.push(Wi(.05,-.38+i%3*.12,1.11+(i>5?.05:0),-.14+Math.floor(i/3)*.12,i%2?"#5a3a22":"#7a4a26"));t.push(Ds("#e9e4d2","#4a5568",0,-.8))}else if(s===1){t.push(Ot(1.2,.5,.74,0,.78,0,"#f1c21b"),Ot(1.25,.05,.8,0,1.05,0,"#f6f4ee"),Ot(.7,.4,.6,-.2,1.28,0,"#cfe3ea"),e(-.45,.4),e(.45,.4),e(-.45,-.4),e(.45,-.4),Te(new Gt(.17,.17,.26,10).translate(.38,1.2,0),"#9aa0a6"),...n("#f0c330"));for(let i=0;i<5;i++)t.push(Te(new Gt(.035,.03,.2,6).rotateZ(Math.PI/2).translate(-.2,1.14+i%2*.07,-.2+i*.1),"#f0c330"));t.push(Ds("#f1ede4","#30343c",0,-.8))}else if(s===2){t.push(be(.02,.95,-.3,-.25,"#4a4d52"),be(.02,.95,.3,-.25,"#4a4d52"),be(.02,.95,-.3,.25,"#4a4d52"),be(.02,.95,.3,.25,"#4a4d52"),Te(new Gt(.48,.48,.06,14).translate(0,.98,0),"#b8bcc0"));for(let i=0;i<14;i++){const r=i*.45,o=.12+i%3*.12;t.push(Wi(.05,Math.cos(r)*o,1.04,Math.sin(r)*o,"#1b1d22",.6))}for(let i=0;i<3;i++)t.push(Wi(.045,Math.cos(i*2.1)*.38,1.05,Math.sin(i*2.1)*.38,"#f0c330"));t.push(Ds("#2e6f9e","#30343c",0,-.62))}else{t.push(Ot(1.5,.95,.62,0,.48,0,"#8a5a33"),Ot(1.6,.05,.72,0,.98,0,"#5a4632"),Te(new Gt(.15,.17,.36,10).translate(-.4,1.18,0),"#c9a24a"),Te(new Gt(.08,.1,.16,8).translate(-.4,1.44,0),"#e8e2d2"),...wf(1.9,1.3,2.2,"#b3261e","#f2efe6",5),be(.03,2.2,-.9,-.5,"#4a4d52"),be(.03,2.2,.9,-.5,"#4a4d52"),be(.03,2.2,-.9,.7,"#4a4d52"),be(.03,2.2,.9,.7,"#4a4d52"));for(let i=0;i<5;i++)t.push(Te(new Gt(.028,.02,.08,6).translate(.05+i*.13,1.05,.12),"#9c2a1c"));for(const i of[-.6,.6])t.push(Te(new Gt(.17,.17,.42,8).translate(i,.21,1.05),"#6a4c2a"));t.push(Ds("#3d8b5f","#30343c",.3,-.75))}return vn(t)}const gM=[[["#c0392b","#30343c",-1.2,.15,.3]],[["#2e6f9e","#4a5568",.9,.2,-.2],["#e9e4d2","#30343c",1.5,.35,.4]],[["#3d8b5f","#30343c",-.3,.3,0],["#d8a23a","#4a5568",.5,.1,.5],["#6a4c93","#30343c",2.9,.4,-.6]]],Ni={bin:()=>vn([be(.035,1,0,0,"#3b3d40"),Ot(.36,.5,.28,0,.82,.12,"#4d6b58"),Ot(.38,.05,.3,0,1.09,.12,"#33473b"),Ot(.2,.06,.01,0,.98,.265,"#1d2a22")]),shelter:()=>vn([Ot(4.3,.1,1.7,0,2.55,0,"#3a3f45"),Ot(4.3,.22,.12,0,2.42,.8,"#c8302a"),Ot(4,1.75,.05,0,1.45,-.78,"#a9c7d2"),Ot(.05,1.75,1.3,-2,1.45,-.1,"#a9c7d2"),be(.05,2.5,-2.05,-.78,"#3a3f45"),be(.05,2.5,2.05,-.78,"#3a3f45"),be(.05,2.5,-2.05,.6,"#3a3f45"),be(.05,2.5,2.05,.6,"#3a3f45"),Ot(2.6,.07,.42,-.4,.5,-.5,"#8a5a33"),Ot(.06,.5,.36,-1.5,.25,-.5,"#3a3f45"),Ot(.06,.5,.36,.7,.25,-.5,"#3a3f45"),be(.04,2.9,2.6,.5,"#8d9399"),Ot(.5,.5,.05,2.6,2.65,.5,"#1d5fb4"),Ot(.24,.3,.06,2.6,2.65,.5,"#f3f1ea"),Ot(.5,.22,.05,2.6,2.24,.5,"#f3f1ea")]),bench:()=>vn([Ot(1.8,.07,.5,0,.46,0,"#8a5a33"),Ot(1.8,.42,.06,0,.78,-.24,"#8a5a33"),Ot(.07,.46,.5,-.8,.23,0,"#2f3134"),Ot(.07,.46,.5,.8,.23,0,"#2f3134"),Ot(.07,.5,.07,-.8,.72,-.24,"#2f3134"),Ot(.07,.5,.07,.8,.72,-.24,"#2f3134")]),planter:()=>vn([Ot(.9,.5,.9,0,.25,0,"#b8b2a6"),Ot(.96,.07,.96,0,.5,0,"#a39c8e"),Te(new qi(.46,1).scale(1,.75,1).translate(0,.82,0),"#4d7d3a"),...[[.2,1.1,.15,"#e2476b"],[-.22,1.05,-.1,"#f0c330"],[.05,1.14,-.25,"#f2f0ea"],[-.1,1.08,.28,"#e2476b"],[.3,.98,-.2,"#f0c330"],[-.3,.96,.18,"#f2f0ea"]].map(([s,t,e,n])=>Te(new qi(.09,0).translate(s,t,e),n))]),board:()=>vn([be(.05,.9,-.45,0,"#3a3f45"),be(.05,.9,.45,0,"#3a3f45"),Ot(1.36,1.96,.16,0,1.88,0,"#2f3134")]),kiosk:()=>vn([Ot(2.6,2.3,2,0,1.15,0,"#ffffff"),Ot(2.9,.14,2.5,0,2.38,.15,"#c8302a"),Ot(2,.9,.05,0,1.55,1,"#1c2530"),Ot(2.3,.08,.5,0,1.05,1.2,"#d9d5c8"),Ot(2.4,.38,.06,0,2.12,1.02,"#f1c21b"),Ot(.5,.9,.4,-1.75,.45,.7,"#c8302a"),Ot(.5,.5,.4,1.75,.25,.6,"#2f6f9f")]),sign0:()=>vn([be(.03,2.5,0,0,"#8d9399"),xo(.34,8,2.25,.03,"#c8201c",Math.PI/8),Ot(.4,.1,.02,0,2.25,.055,"#f6f4ee")]),sign1:()=>vn([be(.03,2.5,0,0,"#8d9399"),xo(.33,16,2.25,.03,"#c8201c"),xo(.25,16,2.25,.045,"#f6f4ee"),Ot(.09,.2,.02,-.08,2.25,.065,"#15171a"),Ot(.13,.2,.02,.07,2.25,.065,"#15171a"),Ot(.05,.1,.022,.07,2.25,.066,"#f6f4ee")]),sign2:()=>vn([be(.03,2.5,0,0,"#8d9399"),xo(.32,16,2.25,.03,"#1d5fb4"),Ot(.08,.3,.02,0,2.2,.055,"#f6f4ee"),Te(new Gt(.13,.13,.02,3).rotateX(Math.PI/2).rotateZ(Math.PI).translate(0,2.4,.055),"#f6f4ee")]),sign3:()=>vn([be(.03,2.5,0,0,"#8d9399"),Ot(.6,.6,.03,0,2.2,.03,"#1d5fb4"),Te(new Gt(.26,.26,.02,3).rotateX(Math.PI/2).translate(0,2.17,.05),"#f6f4ee"),Ot(.06,.2,.022,0,2.15,.062,"#15171a"),Te(new qi(.045,0).translate(0,2.3,.06),"#15171a")])};function xM(){const s=document.createElement("canvas");s.width=1024,s.height=384;const t=s.getContext("2d");[["#0e4c7a","#ffffff","BOĞAZ","TURU","her gün 10.00"],["#b3261e","#fff3d6","TAZE","ÇAY","demlikte"],["#f1c21b","#2a1b10","LOKUM","BAKLAVA","1890’dan beri"],["#1f6b4a","#f6f4ee","KONSER","CUMARTESİ","sahilde 21.00"]].forEach(([i,r,o,a,c],l)=>{const h=l*256;t.fillStyle=i,t.fillRect(h,0,256,384),t.fillStyle="rgba(255,255,255,0.10)",t.beginPath(),t.arc(h+200,70,120,0,7),t.fill(),t.beginPath(),t.arc(h+40,340,90,0,7),t.fill(),t.fillStyle=r,t.textAlign="center",t.font="800 54px system-ui, sans-serif",t.fillText(o,h+128,150,230),t.fillText(a,h+128,215,230),t.font="500 26px system-ui, sans-serif",t.fillText(c,h+128,280,230),t.fillRect(h+78,300,100,5)});const n=new pn(s);return n.colorSpace=we,n.anisotropy=4,n}function MM(s){const t=e=>{const n=new Fe(1.24,1.84);e&&n.rotateY(Math.PI),n.translate(0,1.88,e?-.085:.085);const i=n.attributes.uv;for(let r=0;r<i.count;r++)i.setX(r,(s+i.getX(r))/4);return n};return Yt([t(!1),t(!0)])}const vM=["#efe6d2","#d6e3ec"].map(s=>new Z(s)),EM={0:[.3,!1,.05,1.5,[0]],1:[.8,!0,0,0,[-1.5,0,1.5]],2:[.5,!1,.16,4,[-.5,.5]],3:[.55,!1,.22,5,[0]],4:[.3,!0,0,0,[-.45,.45]],5:[1.2,!0,0,0,[-.6,.6]],6:[.2,!1,.04,2,[0]],7:[.8,!1,.2,4,[-.6,.6]],8:[.6,!1,.14,3,[0]]};class yM{constructor(t,e,n){this.items=t,this.heightAt=e,this.radius=n,this.group=new me,this.down=new Map,this.anim=0,this.cgrid=new Map,this.qa=new tn,this.ax=new N,this.onKnock=null,this.cells=new Map,this.last=new pt(1e9,1e9),this.mesh={},this.m4=new ee,this.q=new tn,this.P=new N,this.S=new N(1,1,1),this.up=new N(0,1,0);for(let a=0;a<t.length;a+=5){const c=Math.floor(t[a+1]/2e3)*4096+Math.floor(t[a+2]/2e3);let l=this.cells.get(c);l||this.cells.set(c,l=[]),l.push(a)}for(let a=0;a<t.length;a+=5){const c=Math.floor(t[a+1]/100)*100003+Math.floor(t[a+2]/100);let l=this.cgrid.get(c);l||this.cgrid.set(c,l=[]),l.push(a)}const i=new ae({vertexColors:!0}),r=(a,c,l,h,f=i)=>{const d=new ue(c,f,l);d.count=0,d.frustumCulled=!1,d.castShadow=h,d.receiveShadow=!0,this.group.add(d),this.mesh[a]=d},o=n>240?1:.6;r("0",Ni.bin(),Math.round(520*o),!1),r("1",Ni.shelter(),Math.round(60*o),!0),r("2",Ni.bench(),Math.round(140*o),!1),r("3",Ni.planter(),Math.round(320*o),!1),r("4",Ni.board(),Math.round(48*o),!0),r("5",Ni.kiosk(),12,!0);for(let a=0;a<4;a++)r("6"+a,Ni["sign"+a](),Math.round(110*o),!1);this.adMat=new ae({map:xM(),emissive:16777215,emissiveIntensity:0}),this.adMat.emissiveMap=this.adMat.map;for(let a=0;a<4;a++)r("a"+a,MM(a),Math.round(16*o),!1,this.adMat);for(let a=0;a<4;a++)r("7"+a,pM(a),Math.round(70*o),!0),r("8"+a,mM(a),Math.round(40*o),!0);for(let a=0;a<3;a++)r("w"+a,vn(gM[a].map(([c,l,h,f,d])=>Ds(c,l,h,f,d))),Math.round(26*o),!1)}night(t){this.adMat.emissiveIntensity=t*.75}query(t,e,n){const i=Math.floor(t/10),r=Math.floor(e/10);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=this.cgrid.get((i+o)*100003+r+a);if(c)for(const l of c){if(this.down.has(l))continue;const h=this.items[l+1]/10,f=this.items[l+2]/10;if(Math.abs(h-t)>8||Math.abs(f-e)>8)continue;const d=this.items[l],u=EM[d];if(!u)continue;const A=this.items[l+3]/100,g=Math.cos(A),p=-Math.sin(A);for(const m of u[4])n.push({x:h+g*m,z:f+p*m,r:u[0],solid:u[1],slow:u[2],dmg:u[3],hit:u[1]?void 0:(x,M,v)=>{this.down.has(l)||(this.down.set(l,{dx:x,dz:M,t:0}),this.anim++,this.onKnock?.(d,v))}})}}}tick(t,e,n){if(!this.anim)return;let i=0;for(const r of this.down.values())r.t<1&&(r.t=Math.min(1,r.t+t*2.8),r.t<1&&i++);this.anim=i,this.update(e,n,!0)}update(t,e,n=!1){if(!n&&Math.hypot(this.last.x-t,this.last.y-e)<45)return;if(!n)this.last.set(t,e);else if(this.last.x>1e8)return;t=this.last.x,e=this.last.y;const i={};for(const d in this.mesh)i[d]=0;const r=this.radius,o=Math.floor((t-r)/200),a=Math.floor((t+r)/200),c=Math.floor((e-r)/200),l=Math.floor((e+r)/200);let h;const f=(d,u,A,g,p,m)=>{const x=this.mesh[d],M=i[d];if(!(M>=x.instanceMatrix.count)){if(this.q.setFromAxisAngle(this.up,p),h){const v=1-(1-h.t)*(1-h.t);this.qa.setFromAxisAngle(this.ax.set(h.dz,0,-h.dx),1.48*v),this.q.premultiply(this.qa),A+=.12*v}this.P.set(u,A,g),this.m4.compose(this.P,this.q,this.S),x.setMatrixAt(M,this.m4),m&&x.setColorAt(M,m),i[d]=M+1}};for(let d=o;d<=a;d++)for(let u=c;u<=l;u++){const A=this.cells.get(d*4096+u);if(A)for(const g of A){const p=this.items[g+1]/10,m=this.items[g+2]/10,x=Math.hypot(p-t,m-e);if(x>r)continue;const M=this.items[g],v=this.items[g+3]/100,w=this.items[g+4];if(x>r*.6&&(M===0||M===3||M===2))continue;const E=this.heightAt(p,m)+(M===6||M===4||M===0?.1:.12);h=this.down.get(g),M===6?f("6"+w,p,E,m,v):M===4?(f("4",p,E,m,v),f("a"+w,p,E,m,v)):M===5?f("5",p,E,m,v,vM[w%2]):M===7||M===8?f(String(M)+(w&3),p,E,m,v):M===1?(f("1",p,E,m,v),h||f("w"+w%3,p,E,m,v)):f(String(M),p,E,m,v)}}for(const d in this.mesh){const u=this.mesh[d];u.count=i[d],u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)}}}const _M=3,wM=9.75;class uu{constructor(t,e,n,i={}){this.group=new me,this.obstacles=[],this.carPos=[],this.lines=[],this.trams=[],this.onBell=null,this.blocked=null,this.light=null,this.A=new N,this.B=new N,this.M=new ee,this.q=new tn,this.e=new Ye,this.S=new N(1,1,1),this.nCars=i.cars??_M,this.vmax=i.speed??9.5;const r=[];for(const c of t){const l=[];for(let A=0;A+2<c.length;A+=2){const g=Math.hypot(c[A+2]-c[A],c[A+3]-c[A+1]),p=Math.max(1,Math.round(g/4));for(let m=A===0?0:1;m<=p;m++){const x=c[A]+(c[A+2]-c[A])*m/p,M=c[A+1]+(c[A+3]-c[A+1])*m/p,v=n.H(x,M),w=e.deckAt(x,M,v+6);l.push(x,(w!==null&&w>v+.8?w:Math.max(v,.4))+.05,M)}}const h=l.length/3;if(h<3)continue;for(let A=0;A<2;A++)for(let g=1;g<h-1;g++)l[3*g+1]=(l[3*g-2]+2*l[3*g+1]+l[3*g+4])/4;const f=new Float32Array(l),d=new Float32Array(h);for(let A=1;A<h;A++)d[A]=d[A-1]+Math.hypot(f[3*A]-f[3*A-3],f[3*A+2]-f[3*A-1]);const u={p:f,cum:d,len:d[h-1]};this.lines.push(u);for(let A=0;A<h-1;A++){const g=f[3*A],p=f[3*A+1],m=f[3*A+2],x=f[3*A+3],M=f[3*A+4],v=f[3*A+5];let w=-(v-m),E=x-g;const C=Math.hypot(w,E)||1;w/=C,E/=C;for(const S of[-.72,.72]){const _=[g+w*(S-.05),p,m+E*(S-.05)],y=[g+w*(S+.05),p,m+E*(S+.05)],B=[x+w*(S-.05),M,v+E*(S-.05)],I=[x+w*(S+.05),M,v+E*(S+.05)];r.push(..._,...B,...I,..._,...I,...y)}}if(u.len>=(i.minLen??600)&&!(i.firstOnly&&this.trams.length)){const A=i.firstOnly?1:Math.max(1,Math.round(u.len/1700));for(let g=0;g<A;g++)this.trams.push({line:u,s:30+(u.len-60)*(g+.37)/A,wait:0,next:0,v:0})}}for(const c of this.trams)c.next=c.s+200+Math.random()*250;for(const c of this.lines){const l=c.p.length/3,h=c.p[3*l-3],f=c.p[3*l-1];let d=90;for(const u of this.lines){if(u===c||u.len<300)continue;const A=Math.hypot(u.p[0]-h,u.p[2]-f);A<d&&(d=A,c.next=u)}}const o=new re;o.setAttribute("position",new Wt(r,3)),o.computeVertexNormals();const a=new kt(o,new ae({color:"#2c2e33",side:Ve,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-10}));a.frustumCulled=!1,a.renderOrder=3,this.group.add(a),this.mesh=new ue(i.geom??Rx(),yf(),Math.max(1,this.trams.length*this.nCars)),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.group.add(this.mesh)}setSignals(t,e){this.light=e;for(const n of this.lines){n.sig=[];const i=n.cum.length;for(const r of t){let o=-1,a=6;for(let u=0;u<i;u++){const A=n.p[3*u]-r.node.x;if(A>6||A<-6)continue;const g=Math.hypot(A,n.p[3*u+2]-r.node.z);g<a&&(a=g,o=u)}if(o<0)continue;const c=Math.max(0,o-2),l=Math.min(i-1,o+2);let h=n.p[3*l]-n.p[3*c],f=n.p[3*l+2]-n.p[3*c+2];const d=Math.hypot(h,f)||1;h/=d,f/=d,n.sig.push({s:n.cum[o],node:r.node.id,stop:r.stop,dx:h,dz:f})}n.sig.sort((r,o)=>r.s-o.s)}}at(t,e,n){e=Math.max(0,Math.min(t.len-.01,e));let i=0,r=t.cum.length-1;for(;i<r;){const c=i+r+1>>1;t.cum[c]<=e?i=c:r=c-1}const o=Math.min(i,t.cum.length-2),a=(e-t.cum[o])/(t.cum[o+1]-t.cum[o]||1);return n.set(t.p[3*o]+(t.p[3*o+3]-t.p[3*o])*a,t.p[3*o+1]+(t.p[3*o+4]-t.p[3*o+1])*a,t.p[3*o+2]+(t.p[3*o+5]-t.p[3*o+2])*a)}update(t,e,n){let i=0;this.obstacles.length=0,this.carPos.length=0;for(const r of this.trams){const o=this.at(r.line,r.s,this.A),a=Math.hypot(o.x-e,o.z-n);if(r.wait>0)r.wait-=t,r.v=0,r.wait<=0&&a<170&&this.onBell?.(a);else{if(r.v+=Math.sign(this.vmax-r.v)*Math.min(Math.abs(this.vmax-r.v),1.2*t),r.next-r.s<30&&(r.v=Math.min(r.v,Math.max(.6,Math.sqrt(2*Math.max(0,r.next-r.s))))),this.light&&r.line.sig)for(const c of r.line.sig){const l=c.s-c.stop-1-(r.s+4.7);if(l<-2)continue;if(l>45)break;const h=this.light(c.node,c.dx,c.dz);h!=="g"&&!(h==="y"&&l<r.v*1.2)&&(r.v=Math.min(r.v,Math.sqrt(2*1.3*Math.max(0,l))));break}if(r.stuck=r.v<.2?(r.stuck||0)+t:0,(r.stuck||0)>14&&(r.stuck=0),a<320&&this.blocked&&(r.stuck||0)<8){const c=this.at(r.line,r.s+4.7+5,this.B),l=this.blocked(c.x,c.z),h=this.at(r.line,r.s+4.7+11,this.B);l?r.v=Math.max(0,r.v-9*t):this.blocked(h.x,h.z)&&(r.v=Math.min(r.v,2.5))}r.s+=r.v*t,r.s>=r.line.len-2?(r.line.next&&(r.line=r.line.next),r.s=this.nCars>1?30:3.4,r.next=150+Math.random()*250,r.wait=9,r.v=0):r.s>=r.next&&(r.wait=7,r.next=r.s+380+Math.random()*220)}if(!(a>700))for(let c=0;c<this.nCars;c++){const l=r.s-c*wM;if(l<(this.nCars>1?5:3.3))continue;const h=this.at(r.line,l+3.2,this.A),f=this.at(r.line,l-3.2,this.B),d=h.x-f.x,u=h.y-f.y,A=h.z-f.z;if(this.e.set(-Math.atan2(u,Math.hypot(d,A)),Math.atan2(d,A),0,"YXZ"),this.q.setFromEuler(this.e),h.add(f).multiplyScalar(.5),this.M.compose(h,this.q,this.S),this.mesh.setMatrixAt(i++,this.M),this.carPos.push(h.x,h.z,d/6.4,A/6.4),a<70)for(const g of[-3,0,3])this.obstacles.push({x:h.x+d/6.4*g,z:h.z+A/6.4*g,r:1.55,vx:d/6.4*r.v,vz:A/6.4*r.v})}}this.mesh.count=i,this.mesh.instanceMatrix.needsUpdate=!0}dots(){const t=[];for(const e of this.trams){const n=this.at(e.line,e.s,this.A);t.push([n.x,n.z])}return t}}class CM{constructor(t,e){this.G=t,this.gulls=[],this.flocks=[],this.timer=0,this.uTime={value:0},this.nearest={d:1e9,sea:!1},this.follow=null,this.M=new ee,this.q=new tn,this.e=new Ye,this.P=new N,this.S=new N(1.5,1.5,1.5);const n=(c,l)=>{c=c.index?c.toNonIndexed():c,c.deleteAttribute("uv"),c.deleteAttribute("normal");const h=new Z(l),f=c.attributes.position.count,d=new Float32Array(f*3);for(let u=0;u<f;u++)d[3*u]=h.r,d[3*u+1]=h.g,d[3*u+2]=h.b;return c.setAttribute("color",new se(d,3)),c},i=c=>{const l=new re,h=.05*c,f=.36*c,d=.68*c;l.setAttribute("position",new Wt([h,0,.12,f,0,.1,f,0,-.1,h,0,.12,f,0,-.1,h,0,-.1,f,0,.1,d,0,-.02,f,0,-.1],3));const u=[.86,.88,.9],A=[.2,.21,.23];return l.setAttribute("color",new Wt([...u,...u,...u,...u,...u,...u,...u,...A,...u],3)),l},r=Yt([n(new ye(1,6,5).scale(.07,.065,.24),"#f4f4f0"),n(new Ki(.02,.07,4).rotateX(Math.PI/2).translate(0,0,.27),"#e0a020"),i(1),i(-1)]),o=new Ue({vertexColors:!0,side:Ve});o.onBeforeCompile=c=>{c.uniforms.uTime=this.uTime,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 float fl = sin(uTime * 6.5 + instanceMatrix[3][0] * 0.31 + instanceMatrix[3][2] * 0.17);
 transformed.y += abs(position.x) * (0.25 + fl * 0.55) - 0.1 * step(0.3, abs(position.x)) * (abs(position.x) - 0.3) * (1.0 + fl);
#endif`)},this.mesh=new ue(r,o,e),this.mesh.frustumCulled=!1,this.mesh.count=0;const a=Math.max(2,Math.round(e/6));for(let c=0;c<a;c++)this.flocks.push({x:1e9,z:0,tx:0,tz:0,sea:!1});for(let c=0;c<e;c++)this.gulls.push({f:c%a,r:7+Math.random()*24,h:9+Math.random()*20,a:Math.random()*6.28,w:(Math.random()<.5?-1:1)*(6+Math.random()*3)})}update(t,e,n,i,r){if(this.uTime.value=e,this.mesh.visible=r<.75,!this.mesh.visible){this.nearest.d=1e9;return}if(this.timer-=t,this.timer<=0&&(this.timer=5,this.flocks.forEach((o,a)=>{let c=null;for(let l=0;l<14;l++){const h=Math.random()*6.28,f=50+Math.random()*220,d=n+Math.cos(h)*f,u=i+Math.sin(h)*f;this.G.kindAt(d,u)===1&&(!c||f<c[2])&&(c=[d,u,f])}if(o.sea=!!c,!c){const l=a*2.4+e*.05;c=[n+Math.cos(l)*70,i+Math.sin(l)*70,0]}o.tx=c[0],o.tz=c[1],Math.hypot(o.x-n,o.z-i)>600&&(o.x=o.tx,o.z=o.tz)})),this.follow){const o=this.follow().filter(c=>Math.hypot(c.position.x-n,c.position.z-i)<520).sort((c,l)=>Math.hypot(c.position.x-n,c.position.z-i)-Math.hypot(l.position.x-n,l.position.z-i)),a=Math.ceil(this.flocks.length/2);this.flocks.forEach((c,l)=>{const h=l<a?o[l]:void 0;if(c.fol=!!h,h){c.tx=h.position.x,c.tz=h.position.z,c.sea=!0;const f=Math.min(1,t*1.6);Math.hypot(c.x-c.tx,c.z-c.tz)>400&&(c.x=c.tx,c.z=c.tz),c.x+=(c.tx-c.x)*f,c.z+=(c.tz-c.z)*f}})}this.nearest.d=1e9;for(const o of this.flocks){const a=Math.min(1,t*.25);o.x+=(o.tx-o.x)*a,o.z+=(o.tz-o.z)*a;const c=Math.hypot(o.x-n,o.z-i);c<this.nearest.d&&(this.nearest.d=c,this.nearest.sea=o.sea)}this.gulls.forEach((o,a)=>{const c=this.flocks[o.f];o.a+=o.w/o.r*t*(c.fol?1.6:1);const l=o.r*(1+.25*Math.sin(o.a*.37+a))*(c.fol?.55:1);this.P.set(c.x+Math.cos(o.a)*l,(c.fol?7+o.h*.4:o.h+(c.sea?0:14))+Math.sin(o.a*.6+a)*2.5,c.z+Math.sin(o.a)*l);const h=Math.sign(o.w);this.e.set(0,Math.atan2(-Math.sin(o.a)*h,Math.cos(o.a)*h),-.4*h,"YXZ"),this.q.setFromEuler(this.e),this.M.compose(this.P,this.q,this.S),this.mesh.setMatrixAt(a,this.M)}),this.mesh.count=this.gulls.length,this.mesh.instanceMatrix.needsUpdate=!0}}function IM(s){const t=c=>new Z(c),e=[],n=(c,l)=>{c=c.index?c.toNonIndexed():c,c.deleteAttribute("uv");const h=c.attributes.position.count,f=new Float32Array(h*3);for(let d=0;d<h;d++)f[3*d]=l.r,f[3*d+1]=l.g,f[3*d+2]=l.b;return c.setAttribute("color",new se(f,3)),c},i=(c,l,h,f,d,u,A)=>n(new jt(c,l,h).translate(f,d,u),t(A)),r=[];r.push(i(1.5,.55,.78,0,.82,0,"#b3261e"),i(1.56,.05,.84,0,1.11,0,"#e8e2d2"),i(1.5,.05,.78,0,1.65,0,"#b3261e"));for(const[c,l]of[[-.72,-.36],[.72,-.36],[-.72,.36],[.72,.36]])r.push(i(.04,1,.04,c,1.62,l,"#e8e2d2"));for(let c=0;c<6;c++)r.push(i(.3,.05,1.06,-.75+c*.3,2.14,0,c%2?"#f2efe6":"#c8281e"));for(const c of[-.5,.5])r.push(n(new Gt(.24,.24,.06,14).rotateX(Math.PI/2).translate(c,.24,.42),t("#2a2c30")),n(new Gt(.24,.24,.06,14).rotateX(Math.PI/2).translate(c,.24,-.42),t("#2a2c30")));for(let c=0;c<18;c++){const l=Math.floor(c/6),h=c%6;r.push(n(new Ws(.09,.034,5,10).rotateX(Math.PI/2-.25).translate(-.58+h*.232,1.19+l*.075,.18-l*.14),t(c%4?"#b5732a":"#9c5f1f")))}r.push(Ur(Ml(),"#f1ede4").translate(0,0,-.85));const o=Yt(r);for(const[c,l,h,f]of s)e.push(o.clone().rotateY(f).translate(c,l,h));const a=new kt(e.length?Yt(e):new re,new ae({vertexColors:!0}));return a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a}const Hn=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");const e=new Z(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[3*r]=e.r,i[3*r+1]=e.g,i[3*r+2]=e.b;return s.setAttribute("color",new se(i,3)),s},Go=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93","#8a8f96","#30343c","#e07b39"];function SM(s,t,e){const n=[];if(!e)return new me;let i=0;const r=(a,c)=>{const l=Math.sin(a*12.9898+c*78.233)*43758.5453;return l-Math.floor(l)};for(const a of s.ways){if(!a.bridge||!a.ys||a.code>3)continue;let c=!1;for(let l=0;l<a.pts.length;l+=2)if(Math.hypot(a.pts[l]-e.x,a.pts[l+1]-e.z)<230){c=!0;break}if(c)for(let l=1;l<a.pts.length/2-1&&i<40;l++){const h=a.pts[2*l],f=a.pts[2*l+1];if(t.kindAt(h,f)!==1||Math.hypot(h-e.x,f-e.z)>230)continue;let d=a.pts[2*l+2]-a.pts[2*l-2],u=a.pts[2*l+3]-a.pts[2*l-1];const A=Math.hypot(d,u)||1;d/=A,u/=A;for(const g of[-1,1]){if(r(h+g,f)>.42||i>=40)continue;const p=a.width/2+.45,m=h-u*g*p+d*(r(f,h)-.5)*3,x=f+d*g*p+u*(r(f,h)-.5)*3,M=Math.atan2(-u*g,d*g),v=a.ys[l]+.08,w=Yt([Ur(Ml(i%3?"#30343c":"#4a5568"),Go[i%Go.length]),Hn(new Gt(.012,.02,3.4,4).rotateX(.95).translate(.18,1.75,1.55),"#2a2a2a"),Hn(new jt(.28,.3,.2).translate(.45,.15,.1),i%2?"#2e6f9e":"#c9ccd0")]);n.push(w.rotateY(M).translate(m,v,x)),i++}}}const o=new kt(n.length?Yt(n):new re,new ae({vertexColors:!0}));return o.castShadow=!0,o}function bM(s){const t=[];let e=0;for(const[i,r,o,a]of s){const c=[];for(let l=0;l<4;l++){const h=l%2*2.6-1.3,f=Math.floor(l/2)*2.6;c.push(Hn(new Gt(.42,.42,.04,10).translate(h,.72,f),"#e8e2d2"),Hn(new Gt(.03,.03,.7,5).translate(h,.36,f),"#2b2d31"),Hn(new Gt(.035,.03,.09,6).translate(h+.12,.78,f+.05),"#b3261e"),Hn(new Gt(.035,.03,.09,6).translate(h-.14,.78,f-.08),"#b3261e"));for(let d=0;d<3;d++){const u=d*2.1+l,A=h+Math.cos(u)*.85,g=f+Math.sin(u)*.85;c.push(Hn(new Gt(.17,.15,.44,8).translate(A,.22,g),"#8a5a33")),(e+d+l)%4!==0&&c.push(Ur(xl(),Go[(e+d*2+l)%Go.length]).rotateY(Math.atan2(h-A,f-g)).translate(A,0,g))}}t.push(Yt(c).rotateY(a).translate(i,r,o)),e++}const n=new kt(t.length?Yt(t):new re,new ae({vertexColors:!0}));return n.castShadow=!0,n.receiveShadow=!0,n}class BM{constructor(t,e){this.G=t,this.R=e,this.uTime={value:0},this.N=16,this.fx=0,this.fz=0,this.state="none",this.t=0,this.cool=2,this.b=[],this.onFlush=null,this.M=new ee,this.q=new tn,this.e=new Ye,this.P=new N,this.S=new N;const n=o=>{const a=new re;return a.setAttribute("position",new Wt([.03*o,.02,.07,.3*o,.02,.02,.03*o,.02,-.08],3)),Hn(a,"#6f7782")},i=Yt([Hn(new ye(1,6,5).scale(.06,.065,.13).translate(0,.07,0),"#8a919c"),Hn(new ye(.04,5,4).translate(0,.14,.11),"#5d6b78"),n(1),n(-1)].map(o=>(o.deleteAttribute("normal"),o))),r=new Ue({vertexColors:!0,side:Ve});r.onBeforeCompile=o=>{o.uniforms.uTime=this.uTime,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += abs(position.x) * sin(uTime * 22.0 + instanceMatrix[3][0] * 3.1) * 0.9;
#endif`)},this.mesh=new ue(i,r,this.N),this.mesh.count=0,this.mesh.frustumCulled=!1;for(let o=0;o<this.N;o++)this.b.push({ox:0,oz:0,a:0,va:0,vx:0,vz:0})}update(t,e,n,i){if(this.uTime.value=e,this.t+=t,this.state==="none"||this.state==="ground"&&Math.hypot(this.fx-n.x,this.fz-n.z)>170){if(this.state="none",this.mesh.count=0,this.cool-=t,this.cool>0||i>.6)return;this.cool=2.5;for(let o=0;o<24;o++){const a=Math.random()*6.28,c=25+Math.random()*90,l=n.x+Math.cos(a)*c,h=n.z+Math.sin(a)*c;if(!(this.G.kindAt(l,h)!==3||this.R.nearest(l,h,5,f=>f.code<=6))){this.fx=l,this.fz=h,this.state="ground";for(const f of this.b){const d=Math.random()*6.28,u=Math.sqrt(Math.random())*4.5;f.ox=Math.cos(d)*u,f.oz=Math.sin(d)*u,f.a=Math.random()*6.28,f.va=0}break}}if(this.state==="none")return}if(this.state==="ground"&&n.speed>1.5&&Math.hypot(this.fx-n.x,this.fz-n.z)<11){this.state="fly",this.t=0,this.onFlush?.();const o=Math.atan2(this.fz-n.z,this.fx-n.x);for(const a of this.b){const c=o+(Math.random()-.5)*1.6,l=6+Math.random()*3;a.vx=Math.cos(c)*l,a.vz=Math.sin(c)*l}}if(this.state==="fly"&&this.t>7){this.state="none",this.cool=5,this.mesh.count=0;return}const r=this.G.H(this.fx,this.fz);this.b.forEach((o,a)=>{if(this.state==="ground"){Math.random()<t*.5&&(o.va=(Math.random()-.5)*3),o.a+=o.va*t,o.va*=.96;const c=Math.abs(o.va)>.3?0:.25;o.ox+=Math.sin(o.a)*c*t,o.oz+=Math.cos(o.a)*c*t;const l=this.fx+o.ox,h=this.fz+o.oz;this.P.set(l,this.G.H(l,h)+.03,h),this.e.set(.25+.25*Math.max(0,Math.sin(e*5+a*1.7)),o.a,0,"YXZ"),this.S.set(.3,1.3,1.3)}else{const c=this.t,l=this.fx+o.ox+o.vx*c,h=this.fz+o.oz+o.vz*c,f=r+.2+9*(1-Math.exp(-c*.7))+Math.sin(c*2+a)*.4;this.P.set(l,f,h),this.e.set(-.25,Math.atan2(o.vx,o.vz),0,"YXZ"),this.S.set(1.5,1.5,1.5)}this.q.setFromEuler(this.e),this.M.compose(this.P,this.q,this.S),this.mesh.setMatrixAt(a,this.M)}),this.mesh.count=this.N,this.mesh.instanceMatrix.needsUpdate=!0}}function ic(s){const t=new ae({vertexColors:!0,flatShading:!0,side:Ve});return t.onBeforeCompile=e=>{e.uniforms.uNight=Lr,e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float up = abs(dot(normal, viewMatrix[1].xyz)); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.68, 0.36) * (${s.toFixed(2)} * (1.0 - 0.6 * up)) * uNight; }`)},t.customProgramCacheKey=()=>"lmflood"+s.toFixed(2),t}function TM(){const s=new ae({vertexColors:!0,flatShading:!0,side:Ve});return s.onBeforeCompile=t=>{t.uniforms.uNight=Lr,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vMw;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMw = (modelMatrix * vec4(position, 1.0)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight; varying vec3 vMw;
float mh(vec2 p) { p = fract(p * vec2(0.1031, 0.1030)); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.x); }
float mn(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(mh(i), mh(i + vec2(1.0, 0.0)), f.x), mix(mh(i + vec2(0.0, 1.0)), mh(i + vec2(1.0, 1.0)), f.x), f.y); }`).replace("#include <color_fragment>",`#include <color_fragment>
{ vec3 wn = normalize(cross(dFdx(vMw), dFdy(vMw))); float px = max(length(fwidth(vMw)), 1e-4), nearK = 1.0 - smoothstep(0.10, 0.34, px), midK = 1.0 - smoothstep(0.35, 1.3, px);
  if (abs(wn.y) < 0.6) {
    vec2 t = normalize(vec2(-wn.z, wn.x)); if (abs(t.x) > abs(t.y) ? t.x < 0.0 : t.y < 0.0) t = -t; float s = dot(vMw.xz, t), y = vMw.y;
    float per = 2.7, band = fract(y / per) * per, isB = step(per - 0.62, band) * step(0.6, vColor.r); // tuğla kuşak (koyu işaretli duvarlarda yok: Topkapı)
    float rowH = isB > 0.5 ? 0.124 : 0.416, row = floor(y / rowH), w = isB > 0.5 ? 0.42 : 0.74, off = fract(row * 0.5) * w + mh(vec2(row, 3.0)) * 0.12; vec2 cell = vec2(floor((s + off) / w), row);
    float r = mh(cell); vec3 st = mix(vec3(0.80, 0.74, 0.62), vec3(0.62, 0.57, 0.49), r); if (r > 0.93 && vColor.r > 0.6) st = vec3(0.60, 0.40, 0.31); // yer yer tuğla yama
    vec3 br = mix(vec3(0.62, 0.36, 0.27), vec3(0.50, 0.29, 0.22), r);
    vec2 g = vec2(fract((s + off) / w) * w, fract(y / rowH) * rowH); float jw = isB > 0.5 ? 0.022 : 0.032, jt = max(step(g.x, jw), step(g.y, jw));
    vec3 far = mix(vec3(0.71, 0.655, 0.555), vec3(0.56, 0.35, 0.27), isB), c = mix(far, isB > 0.5 ? br : st, midK); c = mix(c, vec3(0.70, 0.65, 0.56), jt * 0.55 * nearK);
    c = mix(mix(vec3(0.68, 0.60, 0.50), c, 0.35), c, 1.0 - smoothstep(0.9, 2.6, px)); // uzakta kuşaklar titremesin
    float big = mn(vec2(s * 0.16, y * 0.22)), sm = mn(vec2(s * 0.9, y * 0.35)); c *= 0.80 + 0.30 * big + 0.10 * sm; c = mix(c, c * vec3(0.74, 0.80, 0.62), smoothstep(0.62, 0.9, big) * 0.55);
    diffuseColor.rgb = c * c * (0.55 + 0.45 * dot(diffuseColor.rgb, vec3(0.333)) / 0.42);
  } else { float n = mn(vMw.xz * 0.35); diffuseColor.rgb = mix(vec3(0.36, 0.32, 0.24), vec3(0.22, 0.25, 0.13), smoothstep(0.45, 0.8, n)); } }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
{ float up = abs(dot(normal, viewMatrix[1].xyz)); totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.68, 0.36) * (0.26 * (1.0 - 0.6 * up)) * uNight; }`)},s.customProgramCacheKey=()=>"lmmason1",s}class RM{constructor(t,e){this.base=t,this.far=e,this.group=new me,this.tiles=[],this.mat=ic(.2),this.matHist=ic(.46),this.matStone=TM(),this.matLit=ic(.82),this.wallKeys=new Set,this.wallData=new Map,this.CS=500,this.near=[],this.nearKey="",this.busy=0,this.ready=!1,this.onWalls=null,fetch(t+"index.json").then(n=>n.json()).then(n=>{this.tiles=n.tiles.map(i=>({i:i[0],j:i[1],x:i[2],z:i[3],mesh:null,state:0})),this.CS=n.wallChunk;for(const i of n.walls)this.wallKeys.add(i);this.ready=!0}).catch(n=>console.warn("lm index",n))}get segs(){return this.near}get loading(){return!this.ready||this.busy>0}async load(t){t.state=1,this.busy++;try{const e=await(await fetch(`${this.base}lm_${t.i}_${t.j}.bin`)).arrayBuffer(),n=new DataView(e),i=n.getUint32(0,!0),r=n.getUint32(4,!0),o=n.getFloat32(8,!0),a=n.getFloat32(12,!0);let c=16;const l=new Uint16Array(e,c,i*3);c+=i*6;const h=new Uint8Array(e,c,i*3);c+=i*3,c+=(4-c%4)%4;const f=new re;f.setAttribute("position",new se(l,3)),f.setAttribute("color",new se(h,3,!0)),f.setIndex(new se(i<65536?new Uint16Array(e,c,r):new Uint32Array(e,c,r),1));const d=new kt(f,t.i>=910?this.matStone:t.i>780&&t.i<820?this.matHist:t.i>=500&&t.i<=900?this.matLit:this.mat);d.scale.setScalar(.05),d.position.set(o,-60,a),d.matrixAutoUpdate=!1,d.updateMatrix(),d.updateMatrixWorld(),f.computeBoundingSphere(),d.castShadow=d.receiveShadow=!0,this.group.add(d),t.mesh=d,t.state=2}catch(e){console.warn("lm",t.i,t.j,e),t.state=0}this.busy--}update(t,e){if(!this.ready)return;let n=null,i=this.far;for(const h of this.tiles){const f=Math.hypot(h.x-t,h.z-e);h.state===0?f<i&&(i=f,n=h):h.state===2&&h.mesh&&(f>this.far+600?(this.group.remove(h.mesh),h.mesh.geometry.dispose(),h.mesh=null,h.state=0):h.mesh.visible=f<this.far+200)}n&&this.busy<3&&this.load(n);const r=Math.floor(t/this.CS),o=Math.floor(e/this.CS),a=[];for(let h=-1;h<=1;h++)for(let f=-1;f<=1;f++){const d=`${r+h}_${o+f}`;this.wallKeys.has(d)&&a.push(d)}for(const h of a)this.wallData.has(h)||(this.wallData.set(h,null),fetch(`${this.base}lmc_${h}.bin`).then(f=>f.arrayBuffer()).then(f=>{this.wallData.set(h,new Float32Array(f)),this.nearKey=""}).catch(()=>this.wallData.delete(h)));const c=a.filter(h=>this.wallData.get(h)),l=c.join(",");l!==this.nearKey&&(this.nearKey=l,this.near=c.map(h=>this.wallData.get(h)),this.onWalls?.())}}const Ln=new URLSearchParams(location.search),ie=s=>document.getElementById(s),So="./data/",DM=new URL("../istanbul3d/",location.href).href,Mo=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820||innerWidth<700,Cf={dusuk:{park:50,mask:512,detail:90,pr:1.25,shadows:!0,near:330,far:900,groundNear:500,fog:900,trees:600,lamps:120,cars:24,peds:45,lights:!1},orta:{park:90,mask:1024,detail:160,pr:1.5,shadows:!0,near:450,far:1300,groundNear:700,fog:1300,trees:1400,lamps:220,cars:42,peds:90,lights:!0},yuksek:{park:150,mask:1024,detail:280,pr:2,shadows:!0,near:650,far:1900,groundNear:950,fog:1900,trees:2600,lamps:360,cars:70,peds:150,lights:!0}},yr=(()=>{try{return localStorage.getItem("drv2_q")}catch{return null}})(),vo=!Ln.get("q")&&(!yr||yr==="oto");let Fs=Ln.get("q")||(yr&&yr!=="oto"?yr:"orta");Cf[Fs]||(Fs="orta");const he=Cf[Fs],If=ie("lbar"),Ho=ie("ltext");let fu=0;const LM=7,PM=s=>{fu++,If.style.width=`${fu/(LM+1)*100}%`,Ho.textContent=s};async function Qi(s,t,e){const n=await fetch(So+s);if(!n.ok)throw new Error(`${s}: ${n.status}`);const i=t==="json"?await n.json():await n.arrayBuffer();return PM(e),i}async function UM(){const[s,t,e,n,i,r,o,a,c]=await Promise.all([Qi("meta.json","json","Bilgiler"),Qi("ground.bin","bin","Zemin"),Qi("roads.json","json","Yollar"),Qi("buildings.bin","bin","Binalar"),Qi("trees.bin","bin","Ağaçlar"),Qi("shore.json","json","Kıyı"),Qi("furniture.json","json","Sokaklar").catch(()=>({items:[]})),fetch(So+"citylife.json").then(L=>L.ok?L.json():null).catch(()=>null).then(L=>L||{stations:[],fuel:[]}),fetch(So+"nightlights.json").then(L=>L.ok?L.json():null).catch(()=>null).then(L=>L||{minarets:[],mahya:[],bridge:[]})]);Ho.textContent="Şehir kuruluyor…",await new Promise(L=>setTimeout(L,30));const l=new kg({antialias:!0,powerPreference:"high-performance"});let h=Math.min(devicePixelRatio,he.pr);l.setPixelRatio(h);const f=Math.min(devicePixelRatio,1.1);l.setSize(innerWidth,innerHeight),l.shadowMap.enabled=he.shadows,l.shadowMap.type=du,l.outputColorSpace=we,l.toneMapping=pu,l.toneMappingExposure=1,ie("app").appendChild(l.domElement);const d=new Hu;{const L=new Pc(l);d.environment=L.fromScene(new U1,.04).texture,L.dispose()}const u=new dn(60,innerWidth/innerHeight,.3,6e3);addEventListener("resize",()=>{u.aspect=innerWidth/innerHeight,u.updateProjectionMatrix(),l.setSize(innerWidth,innerHeight)});const A=new N1(s.grid,t),g=new z1(A);d.add(g.group);const p=new G1(e,A);d.add(p.group),g.painter=O1(p,Math.min(8,l.capabilities.getMaxAnisotropy())),g.res=[he.mask,192];const m=new lx(n,s.chunks,s.look,s.chunk,{grid:s.grid,gh:t.slice(0,s.grid.nx*s.grid.nz*2)},s.zones);d.add(m.group);const x=[];for(const L of p.ways)if(!(!L.bridge||!L.ys||L.code>6))for(let H=3;H<L.pts.length/2-1;H+=7){const V=L.pts[2*H+2]-L.pts[2*H],At=L.pts[2*H+3]-L.pts[2*H+1],dt=Math.hypot(V,At)||1;for(const It of[-1,1])x.push(L.pts[2*H]-At/dt*(L.width/2+.6)*It,L.ys[H]+6.5,L.pts[2*H+1]+V/dt*(L.width/2+.6)*It)}const M=new ux(i,p.lamps,A,he.trees,he.lamps,x);d.add(M.group);const v=new cM(Mo);d.add(v.mesh);const w=s.carferry||[],E=new Yx(r,A,Math.min(8,l.capabilities.getMaxAnisotropy()),w.map(L=>({x:L.x,z:L.z})));d.add(E.group);const C=new Vx(A,r.piers,p.ways.filter(L=>L.bridge).map(L=>L.pts),ou.blocked(w));d.add(C.group);const S=new AM(A,C.nav,r.piers,he.cars>50?1.3:he.cars>30?1:.6);d.add(S.group);const _=new yM(o.items,(L,H)=>{const V=A.H(L,H);return V<4?Math.max(V,E.topAt(L,H)):V},he.cars>50?330:he.cars>30?260:190);d.add(_.group);const y=new $x(a,(L,H)=>{const V=A.H(L,H);return V<4?Math.max(V,E.topAt(L,H)):V});d.add(y.group);const B=nM(p);B&&d.add(B.group);const I=new oM(c);d.add(I.group);const R=new Ax(d,he.shadows,he.fog,Mo),k=new Ex;m.onCollidersChanged=()=>{Q=!0};let Q=!1;const P=new dx(ie("wheel"),ie("steerzone"),ie("gas"),ie("brake"),ie("hb"),ie("horn")),z=new xx,T=new wx(A,p,k,he.lights);d.add(T.obj,T.groundFx),T.extraGround=(L,H)=>E.topAt(L,H);const q=new Cx(p,A,d),j=new Nx(p,A,q,d,he.cars,he.peds,he.park),nt=new Qx(ie("minimap"),p,A),K=(L,H=1800)=>{const V=ie("toast");V.textContent=L,V.classList.add("on"),clearTimeout(K.h),K.h=window.setTimeout(()=>V.classList.remove("on"),H)},et=new ou(w,C,(L,H)=>Math.max(A.H(L,H),E.topAt(L,H)));d.add(et.group),et.onToast=K,et.onHorn=()=>z.ferryHorn(.9),y.onToast=K,y.onRepair=()=>z.chime(!0);const W=et.pins.concat(y.pins);ie("b-ferry").onclick=()=>{z.start(),et.board(T)};let it=0;T.onHit=L=>{z.bump(L),it=Math.min(1,it+.35+L*.8)};const at=new kx;d.add(at.group);const ht=new Gx(p,s.landmarks,{chip:ie("explore"),card:ie("card"),cardTitle:ie("card-title"),cardText:ie("card-text"),chime:()=>z.chime(!0)});T.onSplash=()=>{z.splash(),K(`Denize düştün!
Yola geri alınıyorsun`,1600)},j.onMeow=()=>z.meow(1);const rt=e.trams||[],vt=L=>[0,L.length-2].every(H=>L[H]>-470&&L[H]<530&&L[H+1]>-1510&&L[H+1]<-520),Et=rt.filter(vt),Mt=[];{const L=new Set;let H=Et.filter(At=>At.length>30).sort((At,dt)=>Math.hypot(At[0]-495,At[1]+1447)-Math.hypot(dt[0]-495,dt[1]+1447))[0];const V=[];for(;H;){L.add(H),V.push(...V.length?H.slice(2):H);const At=V[V.length-2],dt=V[V.length-1];H=Et.find(It=>!L.has(It)&&Math.hypot(It[0]-At,It[1]-dt)<8&&Math.hypot(It[It.length-2]-495,It[It.length-1]+1447)>Math.hypot(At-495,dt+1447)+5)}if(V.length>60){const At=[];for(let dt=V.length-2;dt>=0;dt-=2)At.push(V[dt],V[dt+1]);Mt.push(V,At,...Et.filter(dt=>!L.has(dt)))}}const $=new uu(Mt.length?rt.filter(L=>!vt(L)):rt,p,A);d.add($.group);const lt=new uu(Mt,p,A,{cars:1,speed:4.2,geom:Tx(),minLen:700,firstOnly:!0});d.add(lt.group);const F=new CM(A,he.cars>50?24:he.cars>30?18:10);d.add(F.mesh);{const L=[];for(const H of r.piers){const V=H.x+H.ox*(Ae-5)-H.oz*15,At=H.z+H.oz*(Ae-5)+H.ox*15;L.push([V,Math.max(A.H(V,At),E.topAt(V,At)),At,Math.atan2(-H.ox,-H.oz)])}for(const H of s.landmarks){const V=p.nearest(H.x,H.z,170,gt=>gt.code>=3&&gt.code<=7&&!gt.bridge);if(!V)continue;const At=(H.x-V.px)*-V.dz+(H.z-V.pz)*V.dx>0?1:-1,dt=p.halfAt(V.w,V.k,V.t)+1.9,It=V.px-V.dz*At*dt,Ut=V.pz+V.dx*At*dt;L.push([It,A.H(It,Ut)+.1,Ut,Math.atan2(V.dz*At,-V.dx*At)])}d.add(IM(L)),d.add(bM(r.piers.map(H=>{const V=H.x+H.ox*(Ae-6.5)+H.oz*19,At=H.z+H.oz*(Ae-6.5)-H.ox*19;return[V,Math.max(A.H(V,At),E.topAt(V,At)),At,Math.atan2(-H.oz,H.ox)]}))),d.add(SM(p,A,s.landmarks.find(H=>H.id==="galatakoprusu")))}const _t=new BM(A,p);d.add(_t.mesh),_t.onFlush=()=>z.flutter(1),$.blocked=(L,H)=>Math.hypot(T.x-L,T.z-H)<3.2||j.near(L,H,3),$.setSignals(q.list,(L,H,V)=>q.stateDir(L,H,V)),$.onBell=L=>z.tramBell(Math.max(.15,1-L/170)),lt.blocked=$.blocked,lt.onBell=$.onBell;{const L=[[3823,3649,240],[2215,-2190,175],[-700,760,300],[-800,1150,260],[-126,-1194,135],[3151,-299,155],[3990,-2660,100]],H=[[495,-1447],[-90,-1137],[-143,-1111],[-395,-550]],V=(At,dt)=>{let It=1e9;for(let Ut=0;Ut+1<H.length;Ut++){const[gt,Ft]=H[Ut],[$t,oe]=H[Ut+1],Se=($t-gt)**2+(oe-Ft)**2,Jt=Math.max(0,Math.min(1,((At-gt)*($t-gt)+(dt-Ft)*(oe-Ft))/Se));It=Math.min(It,Math.hypot(At-gt-($t-gt)*Jt,dt-Ft-(oe-Ft)*Jt))}return It};j.crowd={near:(At,dt)=>V(At,dt)<230||L.some(([It,Ut,gt])=>Math.hypot(At-It,dt-Ut)<gt+190),in:(At,dt)=>V(At,dt)<16||L.some(([It,Ut,gt])=>Math.hypot(At-It,dt-Ut)<gt)}}F.follow=()=>C.group.children.concat(et.hulls),C.onHorn=(L,H)=>{const V=Math.hypot(L-T.x,H-T.z);V<900&&z.ferryHorn(Math.max(.12,1-V/900))};let ut=4,bt=6,xt=15;const zt=s.spawns.find(L=>L.id===(Ln.get("spawn")||"eminonu"))||s.spawns[0];if(Ln.get("at")){const[L,H,V]=Ln.get("at").split(",").map(Number);zt.x=L,zt.z=H,zt.yaw=V||0}T.place(zt.x,zt.z,zt.yaw);const Dt=sx(DM,l,Mo),U=new RM(So+"lm/",he.far+500);d.add(U.group),U.onWalls=()=>{Q=!0},matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch"),addEventListener("pointerdown",L=>{L.pointerType==="touch"&&document.body.classList.add("touch"),z.start()},{capture:!0}),addEventListener("keydown",()=>z.start(),{capture:!0});let b=0;const X=["Takip","Uzak","Kaput"],st=["acik","bulutlu","yagmur","sis"],ft={acik:"🌤",bulutlu:"☁︎",yagmur:"🌧",sis:"🌫"},ot=()=>{const L=st[(st.indexOf(R.weather)+1)%st.length];R.setWeather(L),ie("b-weather").textContent=ft[L],K(`Hava: ${fx[L]}`)},Qt=[[8,"Sabah","🌅"],[14,"Öğle","☀️"],[18.3,"Gün batımı","🌇"],[22,"Gece","🌙"]],wt=()=>{const L=R.hour;ie("b-time").textContent=L>=19.2||L<6.5?"🌙":L>=17.5?"🌇":L<10?"🌅":"☀️"},Tt=()=>{const L=R.hour,H=Qt.find(([V])=>V>L+.4)||Qt[0];R.hour=H[0],wt(),K(`${H[1]} · ${R.hourText()}`,1100)},Zt=()=>{b=(b+1)%X.length,K(`Kamera: ${X[b]}`,900)};ie("b-weather").onclick=ot,ie("b-time").onclick=Tt,ie("b-cam").onclick=Zt,ie("b-reset").onclick=()=>{et.active||T.resetToRoad()};const mt=new gx(()=>{l.render(d,u);const L=l.domElement,H=Math.min(1,1280/L.width),V=document.createElement("canvas");return V.width=Math.round(L.width*H),V.height=Math.round(L.height*H),V.getContext("2d").drawImage(L,0,0,V.width,V.height),V.toDataURL("image/jpeg",.72)},()=>({x:T.x,z:T.z,yaw:T.yaw,hour:R.hour,hourText:R.hourText(),weather:R.weather,quality:vo?"oto":Fs,street:ie("street").textContent||"",speed:T.speed,spawn:Ln.get("spawn")||""}),K);ie("b-sound").onclick=()=>{z.start(),z.setMuted(!z.muted),ie("b-sound").textContent=z.muted?"🔇":"🔊"};const Pt={oto:"Oto",dusuk:"Düşük",orta:"Orta",yuksek:"Yüksek"};ie("b-q").textContent=vo?"Oto":Pt[Fs],ie("b-q").onclick=()=>{const L=["oto","dusuk","orta","yuksek"],H=vo?"oto":Fs,V=L[(L.indexOf(H)+1)%L.length];try{localStorage.setItem("drv2_q",V)}catch{}K(`Kalite: ${Pt[V]} — yeniden yükleniyor`,1200),setTimeout(()=>location.reload(),700)},ie("minimap").onclick=()=>ie("minimap").classList.toggle("big"),P.onKey=L=>{if(L==="n"&&!mt.open){mt.take();return}if(L==="e"||L==="enter"){et.board(T);return}if(et.active){L==="c"?Zt():L==="t"?Tt():L==="y"&&ot();return}L==="c"?Zt():L==="r"?T.resetToRoad():L==="t"?Tt():L==="y"?ot():L==="m"&&ie("minimap").classList.toggle("big")},Ln.get("hour")&&(R.hour=Number(Ln.get("hour"))),wt(),Ln.get("weather")&&st.includes(Ln.get("weather"))&&(R.setWeather(Ln.get("weather")),R.rainAmt=R.weather==="yagmur"?1:0,ie("b-weather").textContent=ft[R.weather]),await(async()=>{for(let L=0;L<60;L++){const H=g.update(T.x,T.z,he.groundNear,he.far+400,40);if(m.update(T.x,T.z,he.near,he.far,he.detail),U.update(T.x,T.z),!H&&!m.busy&&!U.loading&&L>3)break;Ho.textContent="Binalar kuruluyor…",If.style.width=`${(7+Math.min(1,L/20))/8*100}%`,await new Promise(V=>setTimeout(V,60))}k.rebuild([...m.colliders.values(),...U.segs]),Q=!1,T.place(zt.x,zt.z,zt.yaw)})(),await Promise.race([Dt,new Promise(L=>setTimeout(L,6e3))]),M.update(T.x,T.z,260,300),_.update(T.x,T.z),ie("loading").classList.add("done"),K(Mo||document.body.classList.contains("touch")?"Sağda gaz/fren, solda sürükle: direksiyon":"W A S D ile sür",3500);const Ht=new N,Lt=new N;let ne=!1,qt=0,pe=0,O=0,yt=1,tt=0,ct=0,Bt=0,Ct=0;const Xt=new N,_e=L=>{const[H,V]=T.rfwd,At=T.speed,dt=T.rx,It=T.ry,Ut=T.rz;let gt=7.6,Ft=2.7,$t=1.4;b===1&&(gt=14,Ft=5.5,$t=1.2);const oe=u.aspect<.8;if(oe&&(gt*=1.25,Ft*=1.25),tt+=(At-tt)*(1-Math.exp(-L*3)),b===2)Ht.set(dt+H*.3,It+1.45,Ut+V*.3),Lt.set(dt+H*20,It+1.2+Math.sin(T.rpitch)*20,Ut+V*20),ne=!1;else{const Rt=T.vLong>0?.3*ln.smoothstep(At,3,9):0,Le=Math.atan2(T.vx,T.vz),le=Math.atan2(H*(1-Rt)+Math.sin(Le)*Rt,V*(1-Rt)+Math.cos(Le)*Rt),fn=It+Ft+tt*.02;ne||(qt=le,pe=fn,O=It+$t,yt=1,ct=0,ne=!0);let Bn=le-qt;Bn=Math.atan2(Math.sin(Bn),Math.cos(Bn)),qt+=Bn*(1-Math.exp(-L*5.5));const Je=gt+Math.min(2.4,tt*.07),Ai=dt-Math.sin(qt)*Je,ge=Ut-Math.cos(qt)*Je;let An=1;for(let mn=1;mn<=8;mn++){const Zs=mn/8;if(k.push(dt+(Ai-dt)*Zs,Ut+(ge-Ut)*Zs,.6)){An=Math.max(.25,(mn-1)/8);break}}yt+=(An-yt)*(1-Math.exp(-L*(An<yt?14:2.5)));const di=dt+(Ai-dt)*yt,en=Ut+(ge-Ut)*yt;pe+=(Math.max(fn,A.H(di,en)+1.2)-pe)*(1-Math.exp(-L*7)),Ht.set(di,pe,en);const kn=ln.clamp(T.yawRate*2.2,-3,3)*Math.min(1,At/8);ct+=(kn-ct)*(1-Math.exp(-L*5)),O+=(It+$t-O)*(1-Math.exp(-L*10)),Lt.set(dt+H*4+V*ct,O,Ut+V*4-H*ct)}if(Ct=ln.clamp(Ct+(et.active?L/1.2:-L/1.4),0,1),Ct>0){const Rt=Ct*Ct*(3-2*Ct),Le=et.cam;Ht.lerp(Xt.set(Le.x,Le.y,Le.z),Rt),Lt.lerp(Xt.set(Le.lx,Le.ly,Le.lz),Rt)}u.position.copy(Ht),u.lookAt(Lt),it*=Math.exp(-L*5),Bt+=L;const Se=it*.22+T.offroad*Math.min(1,At/10)*.02;Se>.002&&(u.position.x+=Math.sin(Bt*53)*Se*.5,u.position.y+=Math.sin(Bt*41+1.3)*Se*.5,u.rotation.z+=Math.sin(Bt*37+.6)*Se*.03);const Jt=(b===2?70:58)+(oe?16:0)+Math.min(14,tt*.32);Math.abs(u.fov-Jt)>.05&&(u.fov+=(Jt-u.fov)*Math.min(1,L*3),u.updateProjectionMatrix())};let Ie=0,ce=0,ke=1/60;const un=1/120,li=[];let os=0,bn=0;const hi=ie("dmg");let ui=16,as=0,fi=0,cs=0,He=0,Bi=0,ls=9;const ea=ie("kmh"),na=ie("gear"),ia=ie("clock"),D=ie("street"),G=ie("b-ferry"),Y={throttle:0,brake:0,steer:0,handbrake:!1,horn:!1},J=L=>{const H=Math.min(.1,ce?Math.max(.001,(L-ce)/1e3):.016666666666666666);ce=L,Math.abs(H-ke)>ke*.6?ke=H:ke+=(H-ke)*.12;const V=ke;He+=V,P.update(V),Ie+=V;let At=0;const dt=$.obstacles.length||lt.obstacles.length?j.obstacles.concat($.obstacles,lt.obstacles):j.obstacles;li.length=0,_.query(T.x,T.z,li),M.query(T.x,T.z,li),y.query(T.x,T.z,li);const It=et.update(V,He,T),Ut=It?Y:P.c;if(It)Ie=0,et.phase==="sail"&&(R.hour=(R.hour+V*(14/60)/24)%24);else{for(;Ie>=un&&At<12;)T.step(un,P.c,dt,li),Ie-=un,At++;At===12&&(Ie=0),T.interp(Math.min(1,Ie/un))}T.wet=R.wet,Q&&(k.rebuild([...m.colliders.values(),...U.segs]),Q=!1),q.update(V,T),$.update(V,T.x,T.z),lt.update(V,T.x,T.z),y.update(V,T),j.blockers=lt.carPos.length?$.carPos.concat(lt.carPos):$.carPos,j.update(V,T,R.night),F.update(V,He,T.x,T.z,R.night),_t.update(V,He,T,R.night);{const gt=1-R.night;z.city(.35+.65*gt,He),ut-=V,ut<0&&(ut=5+Math.random()*9,F.nearest.d<260&&gt>.3&&z.gull(Math.max(.2,1-F.nearest.d/260)*(F.nearest.sea?1:.5))),bt-=V,bt<0&&(bt=3+Math.random()*7,gt>.5&&R.rainAmt<.2&&[0,25,-25].some(Ft=>A.kindAt(T.x+Ft,T.z+Ft)===2||A.kindAt(T.x-Ft,T.z+Ft)===2)&&z.chirp(T.speed<8?1:.5)),xt-=V,xt<0&&(xt=14+Math.random()*30,gt>.2&&z.farHorn(.5+Math.random()*.5))}R.update(V,u.position,T.obj.position.set(T.rx,T.ry,T.rz)),v.update(He,R,u.position),M.night(R.night),C.update(V,He),S.update(V,He,C.group.children),_.night(R.night),y.night(R.night),B?.night(R.night),I.night(R.night,He),E.update(T.x,T.z,He),E.night(R.night),T.sync(Ut,R.night,V),d.environmentIntensity=1-.8*R.night;{const[gt,Ft]=T.fwd,$t=-Ft,oe=gt,Se=T.airborne?0:ln.clamp((T.slip-3.2)/5,0,1)*Math.min(1,T.speed/5),Jt=[T.x-gt*1.36-$t*.8,0,T.z-Ft*1.36-oe*.8],Rt=[T.x-gt*1.36+$t*.8,0,T.z-Ft*1.36+oe*.8];Jt[1]=T.groundY(Jt[0],Jt[2],T.y),Rt[1]=T.groundY(Rt[0],Rt[2],T.y),at.update(V,Se*(1-T.offroad),[Jt,Rt],$t,oe)}_.tick(V,T.x,T.z);{const gt=T.damage;if(gt>55&&!T.inWater)for(bn+=V*(gt-45)*.35;bn>1;){bn-=1;const[Ft,$t]=T.rfwd;at.puff(T.rx+Ft*1.7+(Math.random()-.5)*.5,T.ry+.95,T.rz+$t*1.7+(Math.random()-.5)*.5,gt>80?.16:.4)}gt>=100&&!T.broken&&(T.broken=!0,os=3.2,K(`Araba hurdaya döndü!
Onarılıp yola konuyor…`,3e3)),T.broken&&(os-=V,os<=0&&(T.broken=!1,T.damage=0,T.resetToRoad(),K("Araba onarıldı",1400)))}if(ht.update(V,T),_e(V),fi+=V,fi>.15&&(fi=0,g.update(T.x,T.z,he.groundNear,he.far+400,3),m.update(T.x,T.z,he.near,he.far,he.detail),p.update(T.x,T.z,he.far),M.update(T.x,T.z,he.trees>1e3?380:260,he.lamps>200?320:230),_.update(T.x,T.z),U.update(T.x,T.z)),p.asphalt.color.setScalar(1-R.wet*.3),Qo.uWet.value=R.wet,Qo.uTime.value=He,z.update({rpm:T.rpm,throttle:Ut.throttle,speed:T.speed,slip:T.slip,horn:P.c.horn,rain:R.rainAmt,sea:A.kindAt(T.x+T.fwd[0]*30,T.z+T.fwd[1]*30)===1?1:0,t:He}),cs+=V,cs>.1){cs=0;{const Ft=Math.round(T.damage);Ft>0?(hi.hidden=!1,hi.textContent=`🔧 ${Ft}%`,hi.classList.toggle("bad",Ft>=70)):hi.hidden=!0}ea.textContent=String(Math.round(T.speed*3.6)),na.textContent=T.vLong<-.5?"G":String(T.gear),ia.textContent=R.hourText(),wt(),nt.draw(T,null,[],j,ht.markers,W);const gt=p.nearest(T.x,T.z,12,void 0,T.y);D.textContent=et.active?et.label:gt?.w.name||"";{const Ft=et.prompt;G.hidden!==!Ft&&(G.hidden=!Ft),Ft&&G.dataset.t!==Ft.label&&(G.dataset.t=Ft.label,G.firstChild.textContent=Ft.label)}}l.render(d,u),ui+=(H*1e3-ui)*.05,as+=H,Bi+=H,vo&&as>1.5&&(as=0,ui>22.5&&h>f?(Bi<6&&(ls=Math.max(f,h-.15)),h=Math.max(f,h-.15),l.setPixelRatio(h)):ui<18.2&&Bi>8&&h<Math.min(ls,devicePixelRatio,he.pr)&&(h=Math.min(ls,devicePixelRatio,he.pr,h+.15),l.setPixelRatio(h),Bi=0)),requestAnimationFrame(J)};window.__drv2={nightLights:I,carFerry:et,city:y,nostalgic:lt,seaTraffic:S,furniture:_,props:M,skid:at,trams:$,gulls:F,pigeons:_t,monuments:U,shore:E,groundView:g,explore:ht,ferries:C,car:T,env:R,roads:p,G:A,traffic:j,signals:q,blds:m,camera:u,renderer:l,scene:d,setCam:L=>b=L,get ft(){return ui},get pr(){return h}},requestAnimationFrame(J)}UM().catch(s=>{console.error(s),Ho.textContent=`Hata: ${s.message}`});
