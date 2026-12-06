(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const mc="170",ju=0,Xc=1,$u=2,Uh=1,Fh=2,Jn=3,Ei=0,We=1,Ze=2,gi=0,fs=1,xs=2,Yc=3,Jc=4,tA=5,Di=100,eA=101,nA=102,iA=103,sA=104,rA=200,oA=201,aA=202,cA=203,Ba=204,Ta=205,lA=206,hA=207,uA=208,AA=209,fA=210,dA=211,pA=212,gA=213,mA=214,Ra=0,Da=1,La=2,Es=3,Pa=4,Ua=5,Fa=6,Qa=7,Io=0,xA=1,EA=2,mi=0,vA=1,MA=2,_A=3,Qh=4,yA=5,CA=6,wA=7,Nh=300,Ui=301,vs=302,Na=303,ka=304,So=306,Ms=1e3,Fn=1001,Oa=1002,fn=1003,IA=1004,xr=1005,un=1006,Qo=1007,Qn=1008,Ne=1009,kh=1010,Oh=1011,er=1012,xc=1013,Fi=1014,je=1015,In=1016,Ec=1017,vc=1018,_s=1020,zh=35902,Gh=1021,Hh=1022,Oe=1023,Vh=1024,Wh=1025,ds=1026,ys=1027,di=1028,Mc=1029,Pi=1030,_c=1031,yc=1033,eo=33776,qs=33777,no=33778,Xs=33779,ao=35840,za=35841,co=35842,Ga=35843,lo=36196,ho=37492,uo=37496,nr=37808,Ha=37809,Va=37810,Wa=37811,ir=37812,qa=37813,Xa=37814,Ya=37815,Ja=37816,Ka=37817,Za=37818,ja=37819,$a=37820,tc=37821,Ys=36492,ec=36494,Ao=36495,qh=36283,nc=36284,ic=36285,sc=36286,SA=3200,bA=3201,bo=0,BA=1,Cn="",Pe="srgb",zi="srgb-linear",Bo="linear",ge="srgb",qi=7680,Kc=519,TA=512,RA=513,DA=514,Xh=515,LA=516,PA=517,UA=518,FA=519,Zc=35044,jc="300 es",jn=2e3,fo=2001;class Ss{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let $c=1234567;const Js=Math.PI/180,Cs=180/Math.PI;function Gi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[s&255]+He[s>>8&255]+He[s>>16&255]+He[s>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function ke(s,t,e){return Math.max(t,Math.min(e,s))}function Cc(s,t){return(s%t+t)%t}function QA(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function NA(s,t,e){return s!==t?(e-s)/(t-s):0}function Ks(s,t,e){return(1-e)*s+e*t}function kA(s,t,e,n){return Ks(s,t,1-Math.exp(-e*n))}function OA(s,t=1){return t-Math.abs(Cc(s,t*2)-t)}function zA(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function GA(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function HA(s,t){return s+Math.floor(Math.random()*(t-s+1))}function VA(s,t){return s+Math.random()*(t-s)}function WA(s){return s*(.5-Math.random())}function qA(s){s!==void 0&&($c=s);let t=$c+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function XA(s){return s*Js}function YA(s){return s*Cs}function JA(s){return(s&s-1)===0&&s!==0}function KA(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ZA(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function jA(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),l=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),A=o((n-t)/2);switch(i){case"XYX":s.set(a*l,c*d,c*f,a*h);break;case"YZY":s.set(c*f,a*l,c*d,a*h);break;case"ZXZ":s.set(c*d,c*f,a*l,a*h);break;case"XZX":s.set(a*l,c*A,c*u,a*h);break;case"YXY":s.set(c*u,a*l,c*A,a*h);break;case"ZYZ":s.set(c*A,c*u,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function hs(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Ye(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const sn={DEG2RAD:Js,RAD2DEG:Cs,generateUUID:Gi,clamp:ke,euclideanModulo:Cc,mapLinear:QA,inverseLerp:NA,lerp:Ks,damp:kA,pingpong:OA,smoothstep:zA,smootherstep:GA,randInt:HA,randFloat:VA,randFloatSpread:WA,seededRandom:qA,degToRad:XA,radToDeg:YA,isPowerOfTwo:JA,ceilPowerOfTwo:KA,floorPowerOfTwo:ZA,setQuaternionFromProperEuler:jA,normalize:Ye,denormalize:hs};class ht{constructor(t=0,e=0){ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,i,r,o,a,c,h){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,h)}set(t,e,n,i,r,o,a,c,h){const l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],d=n[7],f=n[2],u=n[5],A=n[8],m=i[0],p=i[3],g=i[6],v=i[1],E=i[4],x=i[7],I=i[2],_=i[5],C=i[8];return r[0]=o*m+a*v+c*I,r[3]=o*p+a*E+c*_,r[6]=o*g+a*x+c*C,r[1]=h*m+l*v+d*I,r[4]=h*p+l*E+d*_,r[7]=h*g+l*x+d*C,r[2]=f*m+u*v+A*I,r[5]=f*p+u*E+A*_,r[8]=f*g+u*x+A*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-n*r*l+n*a*c+i*r*h-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],d=l*o-a*h,f=a*c-l*r,u=h*r-o*c,A=e*d+n*f+i*u;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/A;return t[0]=d*m,t[1]=(i*h-l*n)*m,t[2]=(a*n-i*o)*m,t[3]=f*m,t[4]=(l*e-i*c)*m,t[5]=(i*r-a*e)*m,t[6]=u*m,t[7]=(n*c-h*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-i*h,i*c,-i*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(No.makeScale(t,e)),this}rotate(t){return this.premultiply(No.makeRotation(-t)),this}translate(t,e){return this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const No=new Jt;function Yh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function po(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $A(){const s=po("canvas");return s.style.display="block",s}const tl={};function Vs(s){s in tl||(tl[s]=!0,console.warn(s))}function tf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ef(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nf(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ae={enabled:!0,workingColorSpace:zi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(s.r=$n(s.r),s.g=$n(s.g),s.b=$n(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Cn?Bo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function $n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ps(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const el=[.64,.33,.3,.6,.15,.06],nl=[.2126,.7152,.0722],il=[.3127,.329],sl=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rl=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ae.define({[zi]:{primaries:el,whitePoint:il,transfer:Bo,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:nl,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:el,whitePoint:il,transfer:ge,toXYZ:sl,fromXYZ:rl,luminanceCoefficients:nl,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let Xi;class sf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Xi===void 0&&(Xi=po("canvas")),Xi.width=t.width,Xi.height=t.height;const n=Xi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Xi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=po("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor($n(e[n]/255)*255):e[n]=$n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rf=0;class Jh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ko(i[o].image)):r.push(ko(i[o]))}else r=ko(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ko(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let of=0;class ze extends Ss{constructor(t=ze.DEFAULT_IMAGE,e=ze.DEFAULT_MAPPING,n=Fn,i=Fn,r=un,o=Qn,a=Oe,c=Ne,h=ze.DEFAULT_ANISOTROPY,l=Cn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Gi(),this.name="",this.source=new Jh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ht(0,0),this.repeat=new ht(1,1),this.center=new ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ms:t.x=t.x-Math.floor(t.x);break;case Fn:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ms:t.y=t.y-Math.floor(t.y);break;case Fn:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Nh;ze.DEFAULT_ANISOTROPY=1;class me{constructor(t=0,e=0,n=0,i=1){me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,h=c[0],l=c[4],d=c[8],f=c[1],u=c[5],A=c[9],m=c[2],p=c[6],g=c[10];if(Math.abs(l-f)<.01&&Math.abs(d-m)<.01&&Math.abs(A-p)<.01){if(Math.abs(l+f)<.1&&Math.abs(d+m)<.1&&Math.abs(A+p)<.1&&Math.abs(h+u+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(h+1)/2,x=(u+1)/2,I=(g+1)/2,_=(l+f)/4,C=(d+m)/4,B=(A+p)/4;return E>x&&E>I?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=_/n,r=C/n):x>I?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=_/i,r=B/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=C/r,i=B/r),this.set(n,i,r,e),this}let v=Math.sqrt((p-A)*(p-A)+(d-m)*(d-m)+(f-l)*(f-l));return Math.abs(v)<.001&&(v=1),this.x=(p-A)/v,this.y=(d-m)/v,this.z=(f-l)/v,this.w=Math.acos((h+u+g-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class af extends Ss{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:un,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new ze(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Jh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qi extends af{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class wc extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kh extends ze{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=fn,this.minFilter=fn,this.wrapR=Fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $e{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],h=n[i+1],l=n[i+2],d=n[i+3];const f=r[o+0],u=r[o+1],A=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=A,t[e+3]=m;return}if(d!==m||c!==f||h!==u||l!==A){let p=1-a;const g=c*f+h*u+l*A+d*m,v=g>=0?1:-1,E=1-g*g;if(E>Number.EPSILON){const I=Math.sqrt(E),_=Math.atan2(I,g*v);p=Math.sin(p*_)/I,a=Math.sin(a*_)/I}const x=a*v;if(c=c*p+f*x,h=h*p+u*x,l=l*p+A*x,d=d*p+m*x,p===1-a){const I=1/Math.sqrt(c*c+h*h+l*l+d*d);c*=I,h*=I,l*=I,d*=I}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],h=n[i+2],l=n[i+3],d=r[o],f=r[o+1],u=r[o+2],A=r[o+3];return t[e]=a*A+l*d+c*u-h*f,t[e+1]=c*A+l*f+h*d-a*u,t[e+2]=h*A+l*u+a*f-c*d,t[e+3]=l*A-a*d-c*f-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(i/2),d=a(r/2),f=c(n/2),u=c(i/2),A=c(r/2);switch(o){case"XYZ":this._x=f*l*d+h*u*A,this._y=h*u*d-f*l*A,this._z=h*l*A+f*u*d,this._w=h*l*d-f*u*A;break;case"YXZ":this._x=f*l*d+h*u*A,this._y=h*u*d-f*l*A,this._z=h*l*A-f*u*d,this._w=h*l*d+f*u*A;break;case"ZXY":this._x=f*l*d-h*u*A,this._y=h*u*d+f*l*A,this._z=h*l*A+f*u*d,this._w=h*l*d-f*u*A;break;case"ZYX":this._x=f*l*d-h*u*A,this._y=h*u*d+f*l*A,this._z=h*l*A-f*u*d,this._w=h*l*d+f*u*A;break;case"YZX":this._x=f*l*d+h*u*A,this._y=h*u*d+f*l*A,this._z=h*l*A-f*u*d,this._w=h*l*d-f*u*A;break;case"XZY":this._x=f*l*d-h*u*A,this._y=h*u*d-f*l*A,this._z=h*l*A+f*u*d,this._w=h*l*d+f*u*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(l-c)*u,this._y=(r-h)*u,this._z=(o-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(l-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+h)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-h)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+l)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+h)/u,this._y=(c+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ke(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+o*a+i*h-r*c,this._y=i*l+o*c+r*a-n*h,this._z=r*l+o*h+n*c-i*a,this._w=o*l-n*a-i*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const h=Math.sqrt(c),l=Math.atan2(h,a),d=Math.sin((1-e)*l)/h,f=Math.sin(e*l)/h;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,n=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ol.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ol.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*i-a*n),l=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*h+o*d-a*l,this.y=n+c*l+a*h-r*d,this.z=i+c*d+r*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Oo.copy(this).projectOnVector(t),this.sub(Oo)}reflect(t){return this.sub(Oo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(ke(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Oo=new L,ol=new $e;class Hi{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ls),vr.subVectors(this.max,Ls),Yi.subVectors(t.a,Ls),Ji.subVectors(t.b,Ls),Ki.subVectors(t.c,Ls),oi.subVectors(Ji,Yi),ai.subVectors(Ki,Ji),Mi.subVectors(Yi,Ki);let e=[0,-oi.z,oi.y,0,-ai.z,ai.y,0,-Mi.z,Mi.y,oi.z,0,-oi.x,ai.z,0,-ai.x,Mi.z,0,-Mi.x,-oi.y,oi.x,0,-ai.y,ai.x,0,-Mi.y,Mi.x,0];return!zo(e,Yi,Ji,Ki,vr)||(e=[1,0,0,0,1,0,0,0,1],!zo(e,Yi,Ji,Ki,vr))?!1:(Mr.crossVectors(oi,ai),e=[Mr.x,Mr.y,Mr.z],zo(e,Yi,Ji,Ki,vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Hn=[new L,new L,new L,new L,new L,new L,new L,new L],vn=new L,Er=new Hi,Yi=new L,Ji=new L,Ki=new L,oi=new L,ai=new L,Mi=new L,Ls=new L,vr=new L,Mr=new L,_i=new L;function zo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){_i.fromArray(s,r);const a=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),c=t.dot(_i),h=e.dot(_i),l=n.dot(_i);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}const cf=new Hi,Ps=new L,Go=new L;class Vi{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ps.subVectors(t,this.center);const e=Ps.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Ps,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ps.copy(t.center).add(Go)),this.expandByPoint(Ps.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vn=new L,Ho=new L,_r=new L,ci=new L,Vo=new L,yr=new L,Wo=new L;class Ic{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Vn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Vn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Vn.copy(this.origin).addScaledVector(this.direction,e),Vn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ho.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),ci.copy(this.origin).sub(Ho);const r=t.distanceTo(e)*.5,o=-this.direction.dot(_r),a=ci.dot(this.direction),c=-ci.dot(_r),h=ci.lengthSq(),l=Math.abs(1-o*o);let d,f,u,A;if(l>0)if(d=o*c-a,f=o*a-c,A=r*l,d>=0)if(f>=-A)if(f<=A){const m=1/l;d*=m,f*=m,u=d*(d+o*f+2*a)+f*(o*d+f+2*c)+h}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+h;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+h;else f<=-A?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+h):f<=A?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+h):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+h);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ho).addScaledVector(_r,f),u}intersectSphere(t,e){Vn.subVectors(t.center,this.origin);const n=Vn.dot(this.direction),i=Vn.dot(Vn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const h=1/this.direction.x,l=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,i=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,i=(t.min.x-f.x)*h),l>=0?(r=(t.min.y-f.y)*l,o=(t.max.y-f.y)*l):(r=(t.max.y-f.y)*l,o=(t.min.y-f.y)*l),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Vn)!==null}intersectTriangle(t,e,n,i,r){Vo.subVectors(e,t),yr.subVectors(n,t),Wo.crossVectors(Vo,yr);let o=this.direction.dot(Wo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ci.subVectors(this.origin,t);const c=a*this.direction.dot(yr.crossVectors(ci,yr));if(c<0)return null;const h=a*this.direction.dot(Vo.cross(ci));if(h<0||c+h>o)return null;const l=-a*ci.dot(Wo);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,n,i,r,o,a,c,h,l,d,f,u,A,m,p){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,h,l,d,f,u,A,m,p)}set(t,e,n,i,r,o,a,c,h,l,d,f,u,A,m,p){const g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=i,g[1]=r,g[5]=o,g[9]=a,g[13]=c,g[2]=h,g[6]=l,g[10]=d,g[14]=f,g[3]=u,g[7]=A,g[11]=m,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),o=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),h=Math.sin(i),l=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*l,u=o*d,A=a*l,m=a*d;e[0]=c*l,e[4]=-c*d,e[8]=h,e[1]=u+A*h,e[5]=f-m*h,e[9]=-a*c,e[2]=m-f*h,e[6]=A+u*h,e[10]=o*c}else if(t.order==="YXZ"){const f=c*l,u=c*d,A=h*l,m=h*d;e[0]=f+m*a,e[4]=A*a-u,e[8]=o*h,e[1]=o*d,e[5]=o*l,e[9]=-a,e[2]=u*a-A,e[6]=m+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*l,u=c*d,A=h*l,m=h*d;e[0]=f-m*a,e[4]=-o*d,e[8]=A+u*a,e[1]=u+A*a,e[5]=o*l,e[9]=m-f*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*l,u=o*d,A=a*l,m=a*d;e[0]=c*l,e[4]=A*h-u,e[8]=f*h+m,e[1]=c*d,e[5]=m*h+f,e[9]=u*h-A,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,u=o*h,A=a*c,m=a*h;e[0]=c*l,e[4]=m-f*d,e[8]=A*d+u,e[1]=d,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=u*d+A,e[10]=f-m*d}else if(t.order==="XZY"){const f=o*c,u=o*h,A=a*c,m=a*h;e[0]=c*l,e[4]=-d,e[8]=h*l,e[1]=f*d+m,e[5]=o*l,e[9]=u*d-A,e[2]=A*d-u,e[6]=a*l,e[10]=m*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lf,t,hf)}lookAt(t,e,n){const i=this.elements;return cn.subVectors(t,e),cn.lengthSq()===0&&(cn.z=1),cn.normalize(),li.crossVectors(n,cn),li.lengthSq()===0&&(Math.abs(n.z)===1?cn.x+=1e-4:cn.z+=1e-4,cn.normalize(),li.crossVectors(n,cn)),li.normalize(),Cr.crossVectors(cn,li),i[0]=li.x,i[4]=Cr.x,i[8]=cn.x,i[1]=li.y,i[5]=Cr.y,i[9]=cn.y,i[2]=li.z,i[6]=Cr.z,i[10]=cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],d=n[5],f=n[9],u=n[13],A=n[2],m=n[6],p=n[10],g=n[14],v=n[3],E=n[7],x=n[11],I=n[15],_=i[0],C=i[4],B=i[8],y=i[12],M=i[1],S=i[5],w=i[9],D=i[13],P=i[2],Q=i[6],F=i[10],G=i[14],N=i[3],H=i[7],K=i[11],q=i[15];return r[0]=o*_+a*M+c*P+h*N,r[4]=o*C+a*S+c*Q+h*H,r[8]=o*B+a*w+c*F+h*K,r[12]=o*y+a*D+c*G+h*q,r[1]=l*_+d*M+f*P+u*N,r[5]=l*C+d*S+f*Q+u*H,r[9]=l*B+d*w+f*F+u*K,r[13]=l*y+d*D+f*G+u*q,r[2]=A*_+m*M+p*P+g*N,r[6]=A*C+m*S+p*Q+g*H,r[10]=A*B+m*w+p*F+g*K,r[14]=A*y+m*D+p*G+g*q,r[3]=v*_+E*M+x*P+I*N,r[7]=v*C+E*S+x*Q+I*H,r[11]=v*B+E*w+x*F+I*K,r[15]=v*y+E*D+x*G+I*q,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],d=t[6],f=t[10],u=t[14],A=t[3],m=t[7],p=t[11],g=t[15];return A*(+r*c*d-i*h*d-r*a*f+n*h*f+i*a*u-n*c*u)+m*(+e*c*u-e*h*f+r*o*f-i*o*u+i*h*l-r*c*l)+p*(+e*h*d-e*a*u-r*o*d+n*o*u+r*a*l-n*h*l)+g*(-i*a*l-e*c*d+e*a*f+i*o*d-n*o*f+n*c*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],d=t[9],f=t[10],u=t[11],A=t[12],m=t[13],p=t[14],g=t[15],v=d*p*h-m*f*h+m*c*u-a*p*u-d*c*g+a*f*g,E=A*f*h-l*p*h-A*c*u+o*p*u+l*c*g-o*f*g,x=l*m*h-A*d*h+A*a*u-o*m*u-l*a*g+o*d*g,I=A*d*c-l*m*c-A*a*f+o*m*f+l*a*p-o*d*p,_=e*v+n*E+i*x+r*I;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/_;return t[0]=v*C,t[1]=(m*f*r-d*p*r-m*i*u+n*p*u+d*i*g-n*f*g)*C,t[2]=(a*p*r-m*c*r+m*i*h-n*p*h-a*i*g+n*c*g)*C,t[3]=(d*c*r-a*f*r-d*i*h+n*f*h+a*i*u-n*c*u)*C,t[4]=E*C,t[5]=(l*p*r-A*f*r+A*i*u-e*p*u-l*i*g+e*f*g)*C,t[6]=(A*c*r-o*p*r-A*i*h+e*p*h+o*i*g-e*c*g)*C,t[7]=(o*f*r-l*c*r+l*i*h-e*f*h-o*i*u+e*c*u)*C,t[8]=x*C,t[9]=(A*d*r-l*m*r-A*n*u+e*m*u+l*n*g-e*d*g)*C,t[10]=(o*m*r-A*a*r+A*n*h-e*m*h-o*n*g+e*a*g)*C,t[11]=(l*a*r-o*d*r-l*n*h+e*d*h+o*n*u-e*a*u)*C,t[12]=I*C,t[13]=(l*m*i-A*d*i+A*n*f-e*m*f-l*n*p+e*d*p)*C,t[14]=(A*a*i-o*m*i-A*n*c+e*m*c+o*n*p-e*a*p)*C,t[15]=(o*d*i-l*a*i+l*n*c-e*d*c-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,l=r*a;return this.set(h*o+n,h*a-i*c,h*c+i*a,0,h*a+i*c,l*a+n,l*c-i*o,0,h*c-i*a,l*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,l=o+o,d=a+a,f=r*h,u=r*l,A=r*d,m=o*l,p=o*d,g=a*d,v=c*h,E=c*l,x=c*d,I=n.x,_=n.y,C=n.z;return i[0]=(1-(m+g))*I,i[1]=(u+x)*I,i[2]=(A-E)*I,i[3]=0,i[4]=(u-x)*_,i[5]=(1-(f+g))*_,i[6]=(p+v)*_,i[7]=0,i[8]=(A+E)*C,i[9]=(p-v)*C,i[10]=(1-(f+m))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=Zi.set(i[0],i[1],i[2]).length();const o=Zi.set(i[4],i[5],i[6]).length(),a=Zi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Mn.copy(this);const h=1/r,l=1/o,d=1/a;return Mn.elements[0]*=h,Mn.elements[1]*=h,Mn.elements[2]*=h,Mn.elements[4]*=l,Mn.elements[5]*=l,Mn.elements[6]*=l,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=jn){const c=this.elements,h=2*r/(e-t),l=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let u,A;if(a===jn)u=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===fo)u=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=l,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=jn){const c=this.elements,h=1/(e-t),l=1/(n-i),d=1/(o-r),f=(e+t)*h,u=(n+i)*l;let A,m;if(a===jn)A=(o+r)*d,m=-2*d;else if(a===fo)A=r*d,m=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=m,c[14]=-A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Zi=new L,Mn=new jt,lf=new L(0,0,0),hf=new L(1,1,1),li=new L,Cr=new L,cn=new L,al=new jt,cl=new $e;class Ge{constructor(t=0,e=0,n=0,i=Ge.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],h=i[5],l=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ke(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ke(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ke(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(al,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cl.setFromEuler(this),this.setFromQuaternion(cl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ge.DEFAULT_ORDER="XYZ";class Zh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let uf=0;const ll=new L,ji=new $e,Wn=new jt,wr=new L,Us=new L,Af=new L,ff=new $e,hl=new L(1,0,0),ul=new L(0,1,0),Al=new L(0,0,1),fl={type:"added"},df={type:"removed"},$i={type:"childadded",child:null},qo={type:"childremoved",child:null};class Te extends Ss{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new L,e=new Ge,n=new $e,i=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new jt},normalMatrix:{value:new Jt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.multiply(ji),this}rotateOnWorldAxis(t,e){return ji.setFromAxisAngle(t,e),this.quaternion.premultiply(ji),this}rotateX(t){return this.rotateOnAxis(hl,t)}rotateY(t){return this.rotateOnAxis(ul,t)}rotateZ(t){return this.rotateOnAxis(Al,t)}translateOnAxis(t,e){return ll.copy(t).applyQuaternion(this.quaternion),this.position.add(ll.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hl,t)}translateY(t){return this.translateOnAxis(ul,t)}translateZ(t){return this.translateOnAxis(Al,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Us,wr,this.up):Wn.lookAt(wr,Us,this.up),this.quaternion.setFromRotationMatrix(Wn),i&&(Wn.extractRotation(i.matrixWorld),ji.setFromRotationMatrix(Wn),this.quaternion.premultiply(ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fl),$i.child=t,this.dispatchEvent($i),$i.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(df),qo.child=t,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fl),$i.child=t,this.dispatchEvent($i),$i.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,t,Af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Us,ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){const d=c[h];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),A=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),A.length>0&&(n.nodes=A)}return n.object=i,n;function o(a){const c=[];for(const h in a){const l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Te.DEFAULT_UP=new L(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const _n=new L,qn=new L,Xo=new L,Xn=new L,ts=new L,es=new L,dl=new L,Yo=new L,Jo=new L,Ko=new L,Zo=new me,jo=new me,$o=new me;class wn{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),_n.subVectors(t,e),i.cross(_n);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){_n.subVectors(i,e),qn.subVectors(n,e),Xo.subVectors(t,e);const o=_n.dot(_n),a=_n.dot(qn),c=_n.dot(Xo),h=qn.dot(qn),l=qn.dot(Xo),d=o*h-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(h*c-a*l)*f,A=(o*l-a*c)*f;return r.set(1-u-A,A,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Xn)===null?!1:Xn.x>=0&&Xn.y>=0&&Xn.x+Xn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Xn.x),c.addScaledVector(o,Xn.y),c.addScaledVector(a,Xn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return Zo.setScalar(0),jo.setScalar(0),$o.setScalar(0),Zo.fromBufferAttribute(t,e),jo.fromBufferAttribute(t,n),$o.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(Zo,r.x),o.addScaledVector(jo,r.y),o.addScaledVector($o,r.z),o}static isFrontFacing(t,e,n,i){return _n.subVectors(n,e),qn.subVectors(t,e),_n.cross(qn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _n.subVectors(this.c,this.b),qn.subVectors(this.a,this.b),_n.cross(qn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return wn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return wn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return wn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return wn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return wn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ts.subVectors(i,n),es.subVectors(r,n),Yo.subVectors(t,n);const c=ts.dot(Yo),h=es.dot(Yo);if(c<=0&&h<=0)return e.copy(n);Jo.subVectors(t,i);const l=ts.dot(Jo),d=es.dot(Jo);if(l>=0&&d<=l)return e.copy(i);const f=c*d-l*h;if(f<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(n).addScaledVector(ts,o);Ko.subVectors(t,r);const u=ts.dot(Ko),A=es.dot(Ko);if(A>=0&&u<=A)return e.copy(r);const m=u*h-c*A;if(m<=0&&h>=0&&A<=0)return a=h/(h-A),e.copy(n).addScaledVector(es,a);const p=l*A-u*d;if(p<=0&&d-l>=0&&u-A>=0)return dl.subVectors(r,i),a=(d-l)/(d-l+(u-A)),e.copy(i).addScaledVector(dl,a);const g=1/(p+m+f);return o=m*g,a=f*g,e.copy(n).addScaledVector(ts,o).addScaledVector(es,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},hi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function ta(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class J{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ae.workingColorSpace){if(t=Cc(t,1),e=ke(e,0,1),n=ke(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ta(o,r,t+1/3),this.g=ta(o,r,t),this.b=ta(o,r,t-1/3)}return ae.toWorkingColorSpace(this,i),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=ps(t.r),this.g=ps(t.g),this.b=ps(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ae.fromWorkingColorSpace(Ve.copy(this),t),Math.round(ke(Ve.r*255,0,255))*65536+Math.round(ke(Ve.g*255,0,255))*256+Math.round(ke(Ve.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.fromWorkingColorSpace(Ve.copy(this),e);const n=Ve.r,i=Ve.g,r=Ve.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,h;const l=(a+o)/2;if(a===o)c=0,h=0;else{const d=o-a;switch(h=l<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=ae.workingColorSpace){return ae.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Pe){ae.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,n=Ve.g,i=Ve.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(hi),this.setHSL(hi.h+t,hi.s+e,hi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(hi),t.getHSL(Ir);const n=Ks(hi.h,Ir.h,e),i=Ks(hi.s,Ir.s,e),r=Ks(hi.l,Ir.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new J;J.NAMES=jh;let pf=0;class ni extends Ss{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Gi(),this.name="",this.blending=fs,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ba,this.blendDst=Ta,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qi,this.stencilZFail=qi,this.stencilZPass=qi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ba&&(n.blendSrc=this.blendSrc),this.blendDst!==Ta&&(n.blendDst=this.blendDst),this.blendEquation!==Di&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Es&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==qi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==qi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==qi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qe extends ni{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new J(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new L,Sr=new ht;class se{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zc,this.updateRanges=[],this.gpuType=je,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=hs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),i=Ye(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=Ye(e,this.array),n=Ye(n,this.array),i=Ye(i,this.array),r=Ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}}class $h extends se{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class tu extends se{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ht extends se{constructor(t,e,n){super(new Float32Array(t),e,n)}}let gf=0;const pn=new jt,ea=new Te,ns=new L,ln=new Hi,Fs=new Hi,Qe=new L;class ee extends Ss{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?tu:$h)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pn.makeRotationFromQuaternion(t),this.applyMatrix4(pn),this}rotateX(t){return pn.makeRotationX(t),this.applyMatrix4(pn),this}rotateY(t){return pn.makeRotationY(t),this.applyMatrix4(pn),this}rotateZ(t){return pn.makeRotationZ(t),this.applyMatrix4(pn),this}translate(t,e,n){return pn.makeTranslation(t,e,n),this.applyMatrix4(pn),this}scale(t,e,n){return pn.makeScale(t,e,n),this.applyMatrix4(pn),this}lookAt(t){return ea.lookAt(t),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ns).negate(),this.translate(ns.x,ns.y,ns.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Fs.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(ln.min,Fs.min),ln.expandByPoint(Qe),Qe.addVectors(ln.max,Fs.max),ln.expandByPoint(Qe)):(ln.expandByPoint(Fs.min),ln.expandByPoint(Fs.max))}ln.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)Qe.fromBufferAttribute(a,h),c&&(ns.fromBufferAttribute(t,h),Qe.add(ns)),i=Math.max(i,n.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new se(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new L,c[B]=new L;const h=new L,l=new L,d=new L,f=new ht,u=new ht,A=new ht,m=new L,p=new L;function g(B,y,M){h.fromBufferAttribute(n,B),l.fromBufferAttribute(n,y),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,B),u.fromBufferAttribute(r,y),A.fromBufferAttribute(r,M),l.sub(h),d.sub(h),u.sub(f),A.sub(f);const S=1/(u.x*A.y-A.x*u.y);isFinite(S)&&(m.copy(l).multiplyScalar(A.y).addScaledVector(d,-u.y).multiplyScalar(S),p.copy(d).multiplyScalar(u.x).addScaledVector(l,-A.x).multiplyScalar(S),a[B].add(m),a[y].add(m),a[M].add(m),c[B].add(p),c[y].add(p),c[M].add(p))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let B=0,y=v.length;B<y;++B){const M=v[B],S=M.start,w=M.count;for(let D=S,P=S+w;D<P;D+=3)g(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const E=new L,x=new L,I=new L,_=new L;function C(B){I.fromBufferAttribute(i,B),_.copy(I);const y=a[B];E.copy(y),E.sub(I.multiplyScalar(I.dot(y))).normalize(),x.crossVectors(_,y);const S=x.dot(c[B])<0?-1:1;o.setXYZW(B,E.x,E.y,E.z,S)}for(let B=0,y=v.length;B<y;++B){const M=v[B],S=M.start,w=M.count;for(let D=S,P=S+w;D<P;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new L,r=new L,o=new L,a=new L,c=new L,h=new L,l=new L,d=new L;if(t)for(let f=0,u=t.count;f<u;f+=3){const A=t.getX(f+0),m=t.getX(f+1),p=t.getX(f+2);i.fromBufferAttribute(e,A),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,p),l.subVectors(o,r),d.subVectors(i,r),l.cross(d),a.fromBufferAttribute(n,A),c.fromBufferAttribute(n,m),h.fromBufferAttribute(n,p),a.add(l),c.add(l),h.add(l),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),l.subVectors(o,r),d.subVectors(i,r),l.cross(d),n.setXYZ(f+0,l.x,l.y,l.z),n.setXYZ(f+1,l.x,l.y,l.z),n.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,c){const h=a.array,l=a.itemSize,d=a.normalized,f=new h.constructor(c.length*l);let u=0,A=0;for(let m=0,p=c.length;m<p;m++){a.isInterleavedBufferAttribute?u=c[m]*a.data.stride+a.offset:u=c[m]*l;for(let g=0;g<l;g++)f[A++]=h[u++]}return new se(f,l,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ee,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],h=t(c,n);e.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const c=[],h=r[a];for(let l=0,d=h.length;l<d;l++){const f=h[l],u=t(f,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const h=n[c];t.data.attributes[c]=h.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],l=[];for(let d=0,f=h.length;d<f;d++){const u=h[d];l.push(u.toJSON(t.data))}l.length>0&&(i[c]=l,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const l=i[h];this.setAttribute(h,l.clone(e))}const r=t.morphAttributes;for(const h in r){const l=[],d=r[h];for(let f=0,u=d.length;f<u;f++)l.push(d[f].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let h=0,l=o.length;h<l;h++){const d=o[h];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pl=new jt,yi=new Ic,br=new Vi,gl=new L,Br=new L,Tr=new L,Rr=new L,na=new L,Dr=new L,ml=new L,Lr=new L;class Ot extends Te{constructor(t=new ee,e=new qe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const l=a[c],d=r[c];l!==0&&(na.fromBufferAttribute(d,t),o?Dr.addScaledVector(na,l):Dr.addScaledVector(na.sub(e),l))}e.add(Dr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),yi.copy(t.ray).recast(t.near),!(br.containsPoint(yi.origin)===!1&&(yi.intersectSphere(br,gl)===null||yi.origin.distanceToSquared(gl)>(t.far-t.near)**2))&&(pl.copy(r).invert(),yi.copy(t.ray).applyMatrix4(pl),!(n.boundingBox!==null&&yi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,m=f.length;A<m;A++){const p=f[A],g=o[p.materialIndex],v=Math.max(p.start,u.start),E=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let x=v,I=E;x<I;x+=3){const _=a.getX(x),C=a.getX(x+1),B=a.getX(x+2);i=Pr(this,g,t,n,h,l,d,_,C,B),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const A=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let p=A,g=m;p<g;p+=3){const v=a.getX(p),E=a.getX(p+1),x=a.getX(p+2);i=Pr(this,o,t,n,h,l,d,v,E,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let A=0,m=f.length;A<m;A++){const p=f[A],g=o[p.materialIndex],v=Math.max(p.start,u.start),E=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let x=v,I=E;x<I;x+=3){const _=x,C=x+1,B=x+2;i=Pr(this,g,t,n,h,l,d,_,C,B),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const A=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let p=A,g=m;p<g;p+=3){const v=p,E=p+1,x=p+2;i=Pr(this,o,t,n,h,l,d,v,E,x),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function mf(s,t,e,n,i,r,o,a){let c;if(t.side===We?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===Ei,a),c===null)return null;Lr.copy(a),Lr.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(Lr);return h<e.near||h>e.far?null:{distance:h,point:Lr.clone(),object:s}}function Pr(s,t,e,n,i,r,o,a,c,h){s.getVertexPosition(a,Br),s.getVertexPosition(c,Tr),s.getVertexPosition(h,Rr);const l=mf(s,t,e,n,Br,Tr,Rr,ml);if(l){const d=new L;wn.getBarycoord(ml,Br,Tr,Rr,d),i&&(l.uv=wn.getInterpolatedAttribute(i,a,c,h,d,new ht)),r&&(l.uv1=wn.getInterpolatedAttribute(r,a,c,h,d,new ht)),o&&(l.normal=wn.getInterpolatedAttribute(o,a,c,h,d,new L),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const f={a,b:c,c:h,normal:new L,materialIndex:0};wn.getNormal(Br,Tr,Rr,f.normal),l.face=f,l.barycoord=d}return l}class ie extends ee{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],h=[],l=[],d=[];let f=0,u=0;A("z","y","x",-1,-1,n,e,t,o,r,0),A("z","y","x",1,-1,n,e,-t,o,r,1),A("x","z","y",1,1,t,n,e,i,o,2),A("x","z","y",1,-1,t,n,-e,i,o,3),A("x","y","z",1,-1,t,e,n,i,r,4),A("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(d,2));function A(m,p,g,v,E,x,I,_,C,B,y){const M=x/C,S=I/B,w=x/2,D=I/2,P=_/2,Q=C+1,F=B+1;let G=0,N=0;const H=new L;for(let K=0;K<F;K++){const q=K*S-D;for(let rt=0;rt<Q;rt++){const at=rt*M-w;H[m]=at*v,H[p]=q*E,H[g]=P,h.push(H.x,H.y,H.z),H[m]=0,H[p]=0,H[g]=_>0?1:-1,l.push(H.x,H.y,H.z),d.push(rt/C),d.push(1-K/B),G+=1}}for(let K=0;K<B;K++)for(let q=0;q<C;q++){const rt=f+q+Q*K,at=f+q+Q*(K+1),V=f+(q+1)+Q*(K+1),$=f+(q+1)+Q*K;c.push(rt,at,$),c.push(at,V,$),N+=6}a.addGroup(u,N,y),u+=N,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ie(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ws(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Je(s){const t={};for(let e=0;e<s.length;e++){const n=ws(s[e]);for(const i in n)t[i]=n[i]}return t}function xf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function eu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}const Ef={clone:ws,merge:Je};var vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends ni{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ws(t.uniforms),this.uniformsGroups=xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nu extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=jn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ui=new L,xl=new ht,El=new ht;class rn extends nu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Cs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Cs*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ui.x,ui.y).multiplyScalar(-t/ui.z),ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ui.x,ui.y).multiplyScalar(-t/ui.z)}getViewSize(t,e){return this.getViewBounds(t,xl,El),e.subVectors(El,xl)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Js*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/h,i*=o.width/c,n*=o.height/h}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const is=-90,ss=1;class _f extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rn(is,ss,t,e);i.layers=this.layers,this.add(i);const r=new rn(is,ss,t,e);r.layers=this.layers,this.add(r);const o=new rn(is,ss,t,e);o.layers=this.layers,this.add(o);const a=new rn(is,ss,t,e);a.layers=this.layers,this.add(a);const c=new rn(is,ss,t,e);c.layers=this.layers,this.add(c);const h=new rn(is,ss,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const h of e)this.remove(h);if(t===jn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,h,l]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,l),t.setRenderTarget(d,f,u),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}}class iu extends ze{constructor(t,e,n,i,r,o,a,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:Ui,super(t,e,n,i,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yf extends Qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new iu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:un}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ie(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:We,blending:gi});r.uniforms.tEquirect.value=e;const o=new Ot(i,r),a=e.minFilter;return e.minFilter===Qn&&(e.minFilter=un),new _f(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const ia=new L,Cf=new L,wf=new Jt;class Ti{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ia.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ia),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||wf.getNormalMatrix(t),i=this.coplanarPoint(ia).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ci=new Vi,Ur=new L;class Sc{constructor(t=new Ti,e=new Ti,n=new Ti,i=new Ti,r=new Ti,o=new Ti){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=jn){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],h=i[4],l=i[5],d=i[6],f=i[7],u=i[8],A=i[9],m=i[10],p=i[11],g=i[12],v=i[13],E=i[14],x=i[15];if(n[0].setComponents(c-r,f-h,p-u,x-g).normalize(),n[1].setComponents(c+r,f+h,p+u,x+g).normalize(),n[2].setComponents(c+o,f+l,p+A,x+v).normalize(),n[3].setComponents(c-o,f-l,p-A,x-v).normalize(),n[4].setComponents(c-a,f-d,p-m,x-E).normalize(),e===jn)n[5].setComponents(c+a,f+d,p+m,x+E).normalize();else if(e===fo)n[5].setComponents(a,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ci.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ci.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ci)}intersectsSprite(t){return Ci.center.set(0,0,0),Ci.radius=.7071067811865476,Ci.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ci)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ur.x=i.normal.x>0?t.max.x:t.min.x,Ur.y=i.normal.y>0?t.max.y:t.min.y,Ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function su(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function If(s){const t=new WeakMap;function e(a,c){const h=a.array,l=a.usage,d=h.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,h,l),a.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,h){const l=c.array,d=c.updateRanges;if(s.bindBuffer(h,a),d.length===0)s.bufferSubData(h,0,l);else{d.sort((u,A)=>u.start-A.start);let f=0;for(let u=1;u<d.length;u++){const A=d[f],m=d[u];m.start<=A.start+A.count+1?A.count=Math.max(A.count,m.start+m.count-A.start):(++f,d[f]=m)}d.length=f+1;for(let u=0,A=d.length;u<A;u++){const m=d[u];s.bufferSubData(h,m.start*l.BYTES_PER_ELEMENT,l,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:i,remove:r,update:o}}class on extends ee{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),h=a+1,l=c+1,d=t/a,f=e/c,u=[],A=[],m=[],p=[];for(let g=0;g<l;g++){const v=g*f-o;for(let E=0;E<h;E++){const x=E*d-r;A.push(x,-v,0),m.push(0,0,1),p.push(E/a),p.push(1-g/c)}}for(let g=0;g<c;g++)for(let v=0;v<a;v++){const E=v+h*g,x=v+h*(g+1),I=v+1+h*(g+1),_=v+1+h*g;u.push(E,x,_),u.push(x,I,_)}this.setIndex(u),this.setAttribute("position",new Ht(A,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.widthSegments,t.heightSegments)}}var Sf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bf=`#ifdef USE_ALPHAHASH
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
#endif`,Bf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Rf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lf=`#ifdef USE_AOMAP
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
#endif`,Pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Uf=`#ifdef USE_BATCHING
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
#endif`,Ff=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Of=`#ifdef USE_IRIDESCENCE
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
#endif`,zf=`#ifdef USE_BUMPMAP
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
#endif`,Gf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Hf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Vf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,qf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Jf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Kf=`#define PI 3.141592653589793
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
} // validated`,Zf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jf=`vec3 transformedNormal = objectNormal;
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
#endif`,$f=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,td=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ed=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,id="gl_FragColor = linearToOutputTexel( gl_FragColor );",sd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,rd=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,cd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ld=`#ifdef USE_ENVMAP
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
#endif`,hd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ud=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ad=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,dd=`#ifdef USE_GRADIENTMAP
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
}`,pd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,xd=`uniform bool receiveShadow;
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
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,vd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Cd=`PhysicalMaterial material;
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
#endif`,wd=`struct PhysicalMaterial {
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
}`,Id=`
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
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
#endif`,bd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Bd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Td=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Rd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ld=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ud=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Fd=`#if defined( USE_POINTS_UV )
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
#endif`,Qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Nd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Od=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`#ifdef USE_MORPHTARGETS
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
#endif`,Hd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Vd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jd=`#ifdef USE_NORMALMAP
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
#endif`,Kd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$d=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ep=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,np=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ip=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,rp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,op=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ap=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,up=`float getShadowMask() {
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
}`,Ap=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fp=`#ifdef USE_SKINNING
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
#endif`,dp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pp=`#ifdef USE_SKINNING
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
#endif`,gp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ep=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,vp=`#ifdef USE_TRANSMISSION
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
#endif`,Mp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Ip=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sp=`uniform sampler2D t2D;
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dp=`#include <common>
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
}`,Lp=`#if DEPTH_PACKING == 3200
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
}`,Pp=`#define DISTANCE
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
}`,Up=`#define DISTANCE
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
}`,Fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Np=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,Op=`#include <common>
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
}`,zp=`uniform vec3 diffuse;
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
}`,Gp=`#define LAMBERT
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
}`,Hp=`#define LAMBERT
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
}`,Vp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,qp=`#define NORMAL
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
}`,Xp=`#define NORMAL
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
}`,Yp=`#define PHONG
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
}`,Jp=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,Zp=`#define STANDARD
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
}`,jp=`#define TOON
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
}`,$p=`#define TOON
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
}`,t0=`uniform float size;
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
}`,e0=`uniform vec3 diffuse;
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
}`,n0=`#include <common>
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
}`,i0=`uniform vec3 color;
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
}`,s0=`uniform float rotation;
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
}`,r0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Sf,alphahash_pars_fragment:bf,alphamap_fragment:Bf,alphamap_pars_fragment:Tf,alphatest_fragment:Rf,alphatest_pars_fragment:Df,aomap_fragment:Lf,aomap_pars_fragment:Pf,batching_pars_vertex:Uf,batching_vertex:Ff,begin_vertex:Qf,beginnormal_vertex:Nf,bsdfs:kf,iridescence_fragment:Of,bumpmap_pars_fragment:zf,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Hf,clipping_planes_pars_vertex:Vf,clipping_planes_vertex:Wf,color_fragment:qf,color_pars_fragment:Xf,color_pars_vertex:Yf,color_vertex:Jf,common:Kf,cube_uv_reflection_fragment:Zf,defaultnormal_vertex:jf,displacementmap_pars_vertex:$f,displacementmap_vertex:td,emissivemap_fragment:ed,emissivemap_pars_fragment:nd,colorspace_fragment:id,colorspace_pars_fragment:sd,envmap_fragment:rd,envmap_common_pars_fragment:od,envmap_pars_fragment:ad,envmap_pars_vertex:cd,envmap_physical_pars_fragment:Ed,envmap_vertex:ld,fog_vertex:hd,fog_pars_vertex:ud,fog_fragment:Ad,fog_pars_fragment:fd,gradientmap_pars_fragment:dd,lightmap_pars_fragment:pd,lights_lambert_fragment:gd,lights_lambert_pars_fragment:md,lights_pars_begin:xd,lights_toon_fragment:vd,lights_toon_pars_fragment:Md,lights_phong_fragment:_d,lights_phong_pars_fragment:yd,lights_physical_fragment:Cd,lights_physical_pars_fragment:wd,lights_fragment_begin:Id,lights_fragment_maps:Sd,lights_fragment_end:bd,logdepthbuf_fragment:Bd,logdepthbuf_pars_fragment:Td,logdepthbuf_pars_vertex:Rd,logdepthbuf_vertex:Dd,map_fragment:Ld,map_pars_fragment:Pd,map_particle_fragment:Ud,map_particle_pars_fragment:Fd,metalnessmap_fragment:Qd,metalnessmap_pars_fragment:Nd,morphinstance_vertex:kd,morphcolor_vertex:Od,morphnormal_vertex:zd,morphtarget_pars_vertex:Gd,morphtarget_vertex:Hd,normal_fragment_begin:Vd,normal_fragment_maps:Wd,normal_pars_fragment:qd,normal_pars_vertex:Xd,normal_vertex:Yd,normalmap_pars_fragment:Jd,clearcoat_normal_fragment_begin:Kd,clearcoat_normal_fragment_maps:Zd,clearcoat_pars_fragment:jd,iridescence_pars_fragment:$d,opaque_fragment:tp,packing:ep,premultiplied_alpha_fragment:np,project_vertex:ip,dithering_fragment:sp,dithering_pars_fragment:rp,roughnessmap_fragment:op,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:lp,shadowmap_vertex:hp,shadowmask_pars_fragment:up,skinbase_vertex:Ap,skinning_pars_vertex:fp,skinning_vertex:dp,skinnormal_vertex:pp,specularmap_fragment:gp,specularmap_pars_fragment:mp,tonemapping_fragment:xp,tonemapping_pars_fragment:Ep,transmission_fragment:vp,transmission_pars_fragment:Mp,uv_pars_fragment:_p,uv_pars_vertex:yp,uv_vertex:Cp,worldpos_vertex:wp,background_vert:Ip,background_frag:Sp,backgroundCube_vert:bp,backgroundCube_frag:Bp,cube_vert:Tp,cube_frag:Rp,depth_vert:Dp,depth_frag:Lp,distanceRGBA_vert:Pp,distanceRGBA_frag:Up,equirect_vert:Fp,equirect_frag:Qp,linedashed_vert:Np,linedashed_frag:kp,meshbasic_vert:Op,meshbasic_frag:zp,meshlambert_vert:Gp,meshlambert_frag:Hp,meshmatcap_vert:Vp,meshmatcap_frag:Wp,meshnormal_vert:qp,meshnormal_frag:Xp,meshphong_vert:Yp,meshphong_frag:Jp,meshphysical_vert:Kp,meshphysical_frag:Zp,meshtoon_vert:jp,meshtoon_frag:$p,points_vert:t0,points_frag:e0,shadow_vert:n0,shadow_frag:i0,sprite_vert:s0,sprite_frag:r0},vt={common:{diffuse:{value:new J(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new J(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new J(16777215)},opacity:{value:1},center:{value:new ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Pn={basic:{uniforms:Je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:Je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new J(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:Je([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:Je([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:Je([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new J(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:Je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:Je([vt.points,vt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:Je([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:Je([vt.common,vt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:Je([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:Je([vt.sprite,vt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:Je([vt.common,vt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:Je([vt.lights,vt.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Pn.physical={uniforms:Je([Pn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Fr={r:0,b:0,g:0},wi=new Ge,o0=new jt;function a0(s,t,e,n,i,r,o){const a=new J(0);let c=r===!0?0:1,h,l,d=null,f=0,u=null;function A(v){let E=v.isScene===!0?v.background:null;return E&&E.isTexture&&(E=(v.backgroundBlurriness>0?e:t).get(E)),E}function m(v){let E=!1;const x=A(v);x===null?g(a,c):x&&x.isColor&&(g(x,1),E=!0);const I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(v,E){const x=A(E);x&&(x.isCubeTexture||x.mapping===So)?(l===void 0&&(l=new Ot(new ie(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:ws(Pn.backgroundCube.uniforms),vertexShader:Pn.backgroundCube.vertexShader,fragmentShader:Pn.backgroundCube.fragmentShader,side:We,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(I,_,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),wi.copy(E.backgroundRotation),wi.x*=-1,wi.y*=-1,wi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(wi.y*=-1,wi.z*=-1),l.material.uniforms.envMap.value=x,l.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(o0.makeRotationFromEuler(wi)),l.material.toneMapped=ae.getTransfer(x.colorSpace)!==ge,(d!==x||f!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=x,f=x.version,u=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(h===void 0&&(h=new Ot(new on(2,2),new kn({name:"BackgroundMaterial",uniforms:ws(Pn.background.uniforms),vertexShader:Pn.background.vertexShader,fragmentShader:Pn.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=x,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=ae.getTransfer(x.colorSpace)!==ge,x.matrixAutoUpdate===!0&&x.updateMatrix(),h.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,u=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null))}function g(v,E){v.getRGB(Fr,eu(s)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),c=E,g(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,g(a,c)},render:m,addToRenderList:p}}function c0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(M,S,w,D,P){let Q=!1;const F=d(D,w,S);r!==F&&(r=F,h(r.object)),Q=u(M,D,w,P),Q&&A(M,D,w,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,x(M,S,w,D),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return s.createVertexArray()}function h(M){return s.bindVertexArray(M)}function l(M){return s.deleteVertexArray(M)}function d(M,S,w){const D=w.wireframe===!0;let P=n[M.id];P===void 0&&(P={},n[M.id]=P);let Q=P[S.id];Q===void 0&&(Q={},P[S.id]=Q);let F=Q[D];return F===void 0&&(F=f(c()),Q[D]=F),F}function f(M){const S=[],w=[],D=[];for(let P=0;P<e;P++)S[P]=0,w[P]=0,D[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:w,attributeDivisors:D,object:M,attributes:{},index:null}}function u(M,S,w,D){const P=r.attributes,Q=S.attributes;let F=0;const G=w.getAttributes();for(const N in G)if(G[N].location>=0){const K=P[N];let q=Q[N];if(q===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(q=M.instanceColor)),K===void 0||K.attribute!==q||q&&K.data!==q.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function A(M,S,w,D){const P={},Q=S.attributes;let F=0;const G=w.getAttributes();for(const N in G)if(G[N].location>=0){let K=Q[N];K===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(K=M.instanceColor));const q={};q.attribute=K,K&&K.data&&(q.data=K.data),P[N]=q,F++}r.attributes=P,r.attributesNum=F,r.index=D}function m(){const M=r.newAttributes;for(let S=0,w=M.length;S<w;S++)M[S]=0}function p(M){g(M,0)}function g(M,S){const w=r.newAttributes,D=r.enabledAttributes,P=r.attributeDivisors;w[M]=1,D[M]===0&&(s.enableVertexAttribArray(M),D[M]=1),P[M]!==S&&(s.vertexAttribDivisor(M,S),P[M]=S)}function v(){const M=r.newAttributes,S=r.enabledAttributes;for(let w=0,D=S.length;w<D;w++)S[w]!==M[w]&&(s.disableVertexAttribArray(w),S[w]=0)}function E(M,S,w,D,P,Q,F){F===!0?s.vertexAttribIPointer(M,S,w,P,Q):s.vertexAttribPointer(M,S,w,D,P,Q)}function x(M,S,w,D){m();const P=D.attributes,Q=w.getAttributes(),F=S.defaultAttributeValues;for(const G in Q){const N=Q[G];if(N.location>=0){let H=P[G];if(H===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),H!==void 0){const K=H.normalized,q=H.itemSize,rt=t.get(H);if(rt===void 0)continue;const at=rt.buffer,V=rt.type,$=rt.bytesPerElement,ot=V===s.INT||V===s.UNSIGNED_INT||H.gpuType===xc;if(H.isInterleavedBufferAttribute){const ct=H.data,xt=ct.stride,Dt=H.offset;if(ct.isInstancedInterleavedBuffer){for(let Tt=0;Tt<N.locationSize;Tt++)g(N.location+Tt,ct.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Tt=0;Tt<N.locationSize;Tt++)p(N.location+Tt);s.bindBuffer(s.ARRAY_BUFFER,at);for(let Tt=0;Tt<N.locationSize;Tt++)E(N.location+Tt,q/N.locationSize,V,K,xt*$,(Dt+q/N.locationSize*Tt)*$,ot)}else{if(H.isInstancedBufferAttribute){for(let ct=0;ct<N.locationSize;ct++)g(N.location+ct,H.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ct=0;ct<N.locationSize;ct++)p(N.location+ct);s.bindBuffer(s.ARRAY_BUFFER,at);for(let ct=0;ct<N.locationSize;ct++)E(N.location+ct,q/N.locationSize,V,K,q*$,q/N.locationSize*ct*$,ot)}}else if(F!==void 0){const K=F[G];if(K!==void 0)switch(K.length){case 2:s.vertexAttrib2fv(N.location,K);break;case 3:s.vertexAttrib3fv(N.location,K);break;case 4:s.vertexAttrib4fv(N.location,K);break;default:s.vertexAttrib1fv(N.location,K)}}}}v()}function I(){B();for(const M in n){const S=n[M];for(const w in S){const D=S[w];for(const P in D)l(D[P].object),delete D[P];delete S[w]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;const S=n[M.id];for(const w in S){const D=S[w];for(const P in D)l(D[P].object),delete D[P];delete S[w]}delete n[M.id]}function C(M){for(const S in n){const w=n[S];if(w[M.id]===void 0)continue;const D=w[M.id];for(const P in D)l(D[P].object),delete D[P];delete w[M.id]}}function B(){y(),o=!0,r!==i&&(r=i,h(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:B,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:_,releaseStatesOfProgram:C,initAttributes:m,enableAttribute:p,disableUnusedAttributes:v}}function l0(s,t,e){let n;function i(h){n=h}function r(h,l){s.drawArrays(n,h,l),e.update(l,n,1)}function o(h,l,d){d!==0&&(s.drawArraysInstanced(n,h,l,d),e.update(l,n,d))}function a(h,l,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,d);let u=0;for(let A=0;A<d;A++)u+=l[A];e.update(u,n,1)}function c(h,l,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let A=0;A<h.length;A++)o(h[A],l[A],f[A]);else{u.multiDrawArraysInstancedWEBGL(n,h,0,l,0,f,0,d);let A=0;for(let m=0;m<d;m++)A+=l[m]*f[m];e.update(A,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function h0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Oe&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const B=C===In&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==Ne&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==je&&!B)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),g=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=A>0,_=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:A,maxTextureSize:m,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:I,maxSamples:_}}function u0(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Ti,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=l(d,f,0)},this.setState=function(d,f,u){const A=d.clippingPlanes,m=d.clipIntersection,p=d.clipShadows,g=s.get(d);if(!i||A===null||A.length===0||r&&!p)r?l(null):h();else{const v=r?0:n,E=v*4;let x=g.clippingState||null;c.value=x,x=l(A,f,E,u);for(let I=0;I!==E;++I)x[I]=e[I];g.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(d,f,u,A){const m=d!==null?d.length:0;let p=null;if(m!==0){if(p=c.value,A!==!0||p===null){const g=u+m*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(p===null||p.length<g)&&(p=new Float32Array(g));for(let E=0,x=u;E!==m;++E,x+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(p,x),p[x+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,p}}function A0(s){let t=new WeakMap;function e(o,a){return a===Na?o.mapping=Ui:a===ka&&(o.mapping=vs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Na||a===ka)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const h=new yf(c.height);return h.fromEquirectangularTexture(s,o),t.set(o,h),o.addEventListener("dispose",i),e(h.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ru extends nu{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const us=4,vl=[.125,.215,.35,.446,.526,.582],Li=20,sa=new ru,Ml=new J;let ra=null,oa=0,aa=0,ca=!1;const Ri=(1+Math.sqrt(5))/2,rs=1/Ri,_l=[new L(-Ri,rs,0),new L(Ri,rs,0),new L(-rs,0,Ri),new L(rs,0,Ri),new L(0,Ri,-rs),new L(0,Ri,rs),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class rc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ra=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=wl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ra,oa,aa),this._renderer.xr.enabled=ca,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ui||t.mapping===vs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ra=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:un,minFilter:un,generateMipmaps:!1,type:In,format:Oe,colorSpace:zi,depthBuffer:!1},i=yl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=yl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f0(r)),this._blurMaterial=d0(r,t,e)}return i}_compileMaterial(t){const e=new Ot(this._lodPlanes[0],t);this._renderer.compile(e,sa)}_sceneToCubeUV(t,e,n,i){const a=new rn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,f=l.toneMapping;l.getClearColor(Ml),l.toneMapping=mi,l.autoClear=!1;const u=new qe({name:"PMREM.Background",side:We,depthWrite:!1,depthTest:!1}),A=new Ot(new ie,u);let m=!1;const p=t.background;p?p.isColor&&(u.color.copy(p),t.background=null,m=!0):(u.color.copy(Ml),m=!0);for(let g=0;g<6;g++){const v=g%3;v===0?(a.up.set(0,c[g],0),a.lookAt(h[g],0,0)):v===1?(a.up.set(0,0,c[g]),a.lookAt(0,h[g],0)):(a.up.set(0,c[g],0),a.lookAt(0,0,h[g]));const E=this._cubeSize;Qr(i,v*E,g>2?E:0,E,E),l.setRenderTarget(i),m&&l.render(A,a),l.render(t,a)}A.geometry.dispose(),A.material.dispose(),l.toneMapping=f,l.autoClear=d,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ui||t.mapping===vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=wl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ot(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,sa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=_l[(i-r-1)%_l.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,d=new Ot(this._lodPlanes[i],h),f=h.uniforms,u=this._sizeLods[n]-1,A=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Li-1),m=r/A,p=isFinite(r)?1+Math.floor(l*m):Li;p>Li&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Li}`);const g=[];let v=0;for(let C=0;C<Li;++C){const B=C/m,y=Math.exp(-B*B/2);g.push(y),C===0?v+=y:C<p&&(v+=2*y)}for(let C=0;C<g.length;C++)g[C]=g[C]/v;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=g,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=A,f.mipInt.value=E-n;const x=this._sizeLods[i],I=3*x*(i>E-us?i-E+us:0),_=4*(this._cubeSize-x);Qr(e,I,_,3*x,2*x),c.setRenderTarget(e),c.render(d,sa)}}function f0(s){const t=[],e=[],n=[];let i=s;const r=s-us+1+vl.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-us?c=vl[o-s+us-1]:o===0&&(c=0),n.push(c);const h=1/(a-2),l=-h,d=1+h,f=[l,l,d,l,d,d,l,l,d,d,l,d],u=6,A=6,m=3,p=2,g=1,v=new Float32Array(m*A*u),E=new Float32Array(p*A*u),x=new Float32Array(g*A*u);for(let _=0;_<u;_++){const C=_%3*2/3-1,B=_>2?0:-1,y=[C,B,0,C+2/3,B,0,C+2/3,B+1,0,C,B,0,C+2/3,B+1,0,C,B+1,0];v.set(y,m*A*_),E.set(f,p*A*_);const M=[_,_,_,_,_,_];x.set(M,g*A*_)}const I=new ee;I.setAttribute("position",new se(v,m)),I.setAttribute("uv",new se(E,p)),I.setAttribute("faceIndex",new se(x,g)),t.push(I),i>us&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function yl(s,t,e){const n=new Qi(s,t,e);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function d0(s,t,e){const n=new Float32Array(Li),i=new L(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:Li,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:bc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function Cl(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bc(),fragmentShader:`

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
		`,blending:gi,depthTest:!1,depthWrite:!1})}function wl(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gi,depthTest:!1,depthWrite:!1})}function bc(){return`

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
	`}function p0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,h=c===Na||c===ka,l=c===Ui||c===vs;if(h||l){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new rc(s)),d=h?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return h&&u&&u.height>0||l&&u&&i(u)?(e===null&&(e=new rc(s)),d=h?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){const c=a.target;c.removeEventListener("dispose",r);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function g0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function m0(s,t,e,n){const i={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const A in f.attributes)t.remove(f.attributes[A]);for(const A in f.morphAttributes){const m=f.morphAttributes[A];for(let p=0,g=m.length;p<g;p++)t.remove(m[p])}f.removeEventListener("dispose",o),delete i[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const A in f)t.update(f[A],s.ARRAY_BUFFER);const u=d.morphAttributes;for(const A in u){const m=u[A];for(let p=0,g=m.length;p<g;p++)t.update(m[p],s.ARRAY_BUFFER)}}function h(d){const f=[],u=d.index,A=d.attributes.position;let m=0;if(u!==null){const v=u.array;m=u.version;for(let E=0,x=v.length;E<x;E+=3){const I=v[E+0],_=v[E+1],C=v[E+2];f.push(I,_,_,C,C,I)}}else if(A!==void 0){const v=A.array;m=A.version;for(let E=0,x=v.length/3-1;E<x;E+=3){const I=E+0,_=E+1,C=E+2;f.push(I,_,_,C,C,I)}}else return;const p=new(Yh(f)?tu:$h)(f,1);p.version=m;const g=r.get(d);g&&t.remove(g),r.set(d,p)}function l(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&h(d)}else h(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:l}}function x0(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){s.drawElements(n,u,r,f*o),e.update(u,n,1)}function h(f,u,A){A!==0&&(s.drawElementsInstanced(n,u,r,f*o,A),e.update(u,n,A))}function l(f,u,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,A);let p=0;for(let g=0;g<A;g++)p+=u[g];e.update(p,n,1)}function d(f,u,A,m){if(A===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<f.length;g++)h(f[g]/o,u[g],m[g]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,m,0,A);let g=0;for(let v=0;v<A;v++)g+=u[v]*m[v];e.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=d}function E0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function v0(s,t,e){const n=new WeakMap,i=new me;function r(o,a,c){const h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=l!==void 0?l.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const u=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let E=0;u===!0&&(E=1),A===!0&&(E=2),m===!0&&(E=3);let x=a.attributes.position.count*E,I=1;x>t.maxTextureSize&&(I=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const _=new Float32Array(x*I*4*d),C=new wc(_,x,I,d);C.type=je,C.needsUpdate=!0;const B=E*4;for(let M=0;M<d;M++){const S=p[M],w=g[M],D=v[M],P=x*I*4*M;for(let Q=0;Q<S.count;Q++){const F=Q*B;u===!0&&(i.fromBufferAttribute(S,Q),_[P+F+0]=i.x,_[P+F+1]=i.y,_[P+F+2]=i.z,_[P+F+3]=0),A===!0&&(i.fromBufferAttribute(w,Q),_[P+F+4]=i.x,_[P+F+5]=i.y,_[P+F+6]=i.z,_[P+F+7]=0),m===!0&&(i.fromBufferAttribute(D,Q),_[P+F+8]=i.x,_[P+F+9]=i.y,_[P+F+10]=i.z,_[P+F+11]=D.itemSize===4?i.w:1)}}f={count:d,texture:C,size:new ht(x,I)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let m=0;m<h.length;m++)u+=h[m];const A=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",A),c.getUniforms().setValue(s,"morphTargetInfluences",h)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function M0(s,t,e,n){let i=new WeakMap;function r(c){const h=n.render.frame,l=c.geometry,d=t.get(c,l);if(i.get(d)!==h&&(t.update(d),i.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==h&&(f.update(),i.set(f,h))}return d}function o(){i=new WeakMap}function a(c){const h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}class ou extends ze{constructor(t,e,n,i,r,o,a,c,h,l=ds){if(l!==ds&&l!==ys)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===ds&&(n=Fi),n===void 0&&l===ys&&(n=_s),super(null,i,r,o,a,c,l,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:fn,this.minFilter=c!==void 0?c:fn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const au=new ze,Il=new ou(1,1),cu=new wc,lu=new Kh,hu=new iu,Sl=[],bl=[],Bl=new Float32Array(16),Tl=new Float32Array(9),Rl=new Float32Array(4);function bs(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=Sl[i];if(r===void 0&&(r=new Float32Array(i),Sl[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function To(s,t){let e=bl[t];e===void 0&&(e=new Int32Array(t),bl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function _0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function w0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function I0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Rl.set(n),s.uniformMatrix2fv(this.addr,!1,Rl),Fe(e,n)}}function S0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Tl.set(n),s.uniformMatrix3fv(this.addr,!1,Tl),Fe(e,n)}}function b0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Bl.set(n),s.uniformMatrix4fv(this.addr,!1,Bl),Fe(e,n)}}function B0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function T0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function L0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function P0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function U0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function Q0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Il.compareFunction=Xh,r=Il):r=au,e.setTexture2D(t||r,i)}function N0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||lu,i)}function k0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||hu,i)}function O0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||cu,i)}function z0(s){switch(s){case 5126:return _0;case 35664:return y0;case 35665:return C0;case 35666:return w0;case 35674:return I0;case 35675:return S0;case 35676:return b0;case 5124:case 35670:return B0;case 35667:case 35671:return T0;case 35668:case 35672:return R0;case 35669:case 35673:return D0;case 5125:return L0;case 36294:return P0;case 36295:return U0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return O0}}function G0(s,t){s.uniform1fv(this.addr,t)}function H0(s,t){const e=bs(t,this.size,2);s.uniform2fv(this.addr,e)}function V0(s,t){const e=bs(t,this.size,3);s.uniform3fv(this.addr,e)}function W0(s,t){const e=bs(t,this.size,4);s.uniform4fv(this.addr,e)}function q0(s,t){const e=bs(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function X0(s,t){const e=bs(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Y0(s,t){const e=bs(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function J0(s,t){s.uniform1iv(this.addr,t)}function K0(s,t){s.uniform2iv(this.addr,t)}function Z0(s,t){s.uniform3iv(this.addr,t)}function j0(s,t){s.uniform4iv(this.addr,t)}function $0(s,t){s.uniform1uiv(this.addr,t)}function tg(s,t){s.uniform2uiv(this.addr,t)}function eg(s,t){s.uniform3uiv(this.addr,t)}function ng(s,t){s.uniform4uiv(this.addr,t)}function ig(s,t,e){const n=this.cache,i=t.length,r=To(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||au,r[o])}function sg(s,t,e){const n=this.cache,i=t.length,r=To(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||lu,r[o])}function rg(s,t,e){const n=this.cache,i=t.length,r=To(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||hu,r[o])}function og(s,t,e){const n=this.cache,i=t.length,r=To(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||cu,r[o])}function ag(s){switch(s){case 5126:return G0;case 35664:return H0;case 35665:return V0;case 35666:return W0;case 35674:return q0;case 35675:return X0;case 35676:return Y0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return Z0;case 35669:case 35673:return j0;case 5125:return $0;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}class cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=z0(e.type)}}class lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ag(e.type)}}class hg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const la=/(\w+)(\])?(\[|\.)?/g;function Dl(s,t){s.seq.push(t),s.map[t.id]=t}function ug(s,t,e){const n=s.name,i=n.length;for(la.lastIndex=0;;){const r=la.exec(n),o=la.lastIndex;let a=r[1];const c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===i){Dl(e,h===void 0?new cg(a,s,t):new lg(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new hg(a),Dl(e,d)),e=d}}}class io{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);ug(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Ll(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Ag=37297;let fg=0;function dg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Pl=new Jt;function pg(s){ae._getMatrix(Pl,ae.workingColorSpace,s);const t=`mat3( ${Pl.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(s)){case Bo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Ul(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+dg(s.getShaderSource(t),o)}else return i}function gg(s,t){const e=pg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mg(s,t){let e;switch(t){case vA:e="Linear";break;case MA:e="Reinhard";break;case _A:e="Cineon";break;case Qh:e="ACESFilmic";break;case CA:e="AgX";break;case wA:e="Neutral";break;case yA:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nr=new L;function xg(){ae.getLuminanceCoefficients(Nr);const s=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function vg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Ws(s){return s!==""}function Fl(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ql(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function oc(s){return s.replace(_g,Cg)}const yg=new Map;function Cg(s,t){let e=Zt[t];if(e===void 0){const n=yg.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return oc(e)}const wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nl(s){return s.replace(wg,Ig)}function Ig(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function kl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Sg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Jn&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ui:case vs:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===vs&&(t="ENVMAP_MODE_REFRACTION"),t}function Tg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Io:t="ENVMAP_BLENDING_MULTIPLY";break;case xA:t="ENVMAP_BLENDING_MIX";break;case EA:t="ENVMAP_BLENDING_ADD";break}return t}function Rg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Dg(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Sg(e),h=bg(e),l=Bg(e),d=Tg(e),f=Rg(e),u=Eg(e),A=vg(r),m=i.createProgram();let p,g,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Ws).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Ws).join(`
`),g.length>0&&(g+=`
`)):(p=[kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),g=[kl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==mi?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,gg("linearToOutputTexel",e.outputColorSpace),xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),o=oc(o),o=Fl(o,e),o=Ql(o,e),a=oc(a),a=Fl(a,e),a=Ql(a,e),o=Nl(o),a=Nl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",e.glslVersion===jc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===jc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const E=v+p+o,x=v+g+a,I=Ll(i,i.VERTEX_SHADER,E),_=Ll(i,i.FRAGMENT_SHADER,x);i.attachShader(m,I),i.attachShader(m,_),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function C(S){if(s.debug.checkShaderErrors){const w=i.getProgramInfoLog(m).trim(),D=i.getShaderInfoLog(I).trim(),P=i.getShaderInfoLog(_).trim();let Q=!0,F=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,I,_);else{const G=Ul(i,I,"vertex"),N=Ul(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+w+`
`+G+`
`+N)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(D===""||P==="")&&(F=!1);F&&(S.diagnostics={runnable:Q,programLog:w,vertexShader:{log:D,prefix:p},fragmentShader:{log:P,prefix:g}})}i.deleteShader(I),i.deleteShader(_),B=new io(i,m),y=Mg(i,m)}let B;this.getUniforms=function(){return B===void 0&&C(this),B};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(m,Ag)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=I,this.fragmentShader=_,this}let Lg=0;class Pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ug(t),e.set(t,n)),n}}class Ug{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}}function Fg(s,t,e,n,i,r,o){const a=new Zh,c=new Pg,h=new Set,l=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let u=i.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return h.add(y),y===0?"uv":`uv${y}`}function p(y,M,S,w,D){const P=w.fog,Q=D.geometry,F=y.isMeshStandardMaterial?w.environment:null,G=(y.isMeshStandardMaterial?e:t).get(y.envMap||F),N=G&&G.mapping===So?G.image.height:null,H=A[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const K=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,q=K!==void 0?K.length:0;let rt=0;Q.morphAttributes.position!==void 0&&(rt=1),Q.morphAttributes.normal!==void 0&&(rt=2),Q.morphAttributes.color!==void 0&&(rt=3);let at,V,$,ot;if(H){const j=Pn[H];at=j.vertexShader,V=j.fragmentShader}else at=y.vertexShader,V=y.fragmentShader,c.update(y),$=c.getVertexShaderID(y),ot=c.getFragmentShaderID(y);const ct=s.getRenderTarget(),xt=s.state.buffers.depth.getReversed(),Dt=D.isInstancedMesh===!0,Tt=D.isBatchedMesh===!0,zt=!!y.map,nt=!!y.matcap,ut=!!G,U=!!y.aoMap,Rt=!!y.lightMap,lt=!!y.bumpMap,It=!!y.normalMap,mt=!!y.displacementMap,Gt=!!y.emissiveMap,bt=!!y.metalnessMap,R=!!y.roughnessMap,b=y.anisotropy>0,W=y.clearcoat>0,tt=y.dispersion>0,st=y.iridescence>0,et=y.sheen>0,Bt=y.transmission>0,Et=b&&!!y.anisotropyMap,_t=W&&!!y.clearcoatMap,Xt=W&&!!y.clearcoatNormalMap,At=W&&!!y.clearcoatRoughnessMap,wt=st&&!!y.iridescenceMap,Nt=st&&!!y.iridescenceThicknessMap,kt=et&&!!y.sheenColorMap,St=et&&!!y.sheenRoughnessMap,Kt=!!y.specularMap,Wt=!!y.specularColorMap,Ae=!!y.specularIntensityMap,k=Bt&&!!y.transmissionMap,gt=Bt&&!!y.thicknessMap,Z=!!y.gradientMap,it=!!y.alphaMap,Ct=y.alphaTest>0,yt=!!y.alphaHash,qt=!!y.extensions;let we=mi;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(we=s.toneMapping);const De={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:at,fragmentShader:V,defines:y.defines,customVertexShaderID:$,customFragmentShaderID:ot,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:Tt,batchingColor:Tt&&D._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&D.instanceColor!==null,instancingMorph:Dt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?s.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:zi,alphaToCoverage:!!y.alphaToCoverage,map:zt,matcap:nt,envMap:ut,envMapMode:ut&&G.mapping,envMapCubeUVHeight:N,aoMap:U,lightMap:Rt,bumpMap:lt,normalMap:It,displacementMap:f&&mt,emissiveMap:Gt,normalMapObjectSpace:It&&y.normalMapType===BA,normalMapTangentSpace:It&&y.normalMapType===bo,metalnessMap:bt,roughnessMap:R,anisotropy:b,anisotropyMap:Et,clearcoat:W,clearcoatMap:_t,clearcoatNormalMap:Xt,clearcoatRoughnessMap:At,dispersion:tt,iridescence:st,iridescenceMap:wt,iridescenceThicknessMap:Nt,sheen:et,sheenColorMap:kt,sheenRoughnessMap:St,specularMap:Kt,specularColorMap:Wt,specularIntensityMap:Ae,transmission:Bt,transmissionMap:k,thicknessMap:gt,gradientMap:Z,opaque:y.transparent===!1&&y.blending===fs&&y.alphaToCoverage===!1,alphaMap:it,alphaTest:Ct,alphaHash:yt,combine:y.combine,mapUv:zt&&m(y.map.channel),aoMapUv:U&&m(y.aoMap.channel),lightMapUv:Rt&&m(y.lightMap.channel),bumpMapUv:lt&&m(y.bumpMap.channel),normalMapUv:It&&m(y.normalMap.channel),displacementMapUv:mt&&m(y.displacementMap.channel),emissiveMapUv:Gt&&m(y.emissiveMap.channel),metalnessMapUv:bt&&m(y.metalnessMap.channel),roughnessMapUv:R&&m(y.roughnessMap.channel),anisotropyMapUv:Et&&m(y.anisotropyMap.channel),clearcoatMapUv:_t&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:Xt&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:At&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:wt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:Nt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:St&&m(y.sheenRoughnessMap.channel),specularMapUv:Kt&&m(y.specularMap.channel),specularColorMapUv:Wt&&m(y.specularColorMap.channel),specularIntensityMapUv:Ae&&m(y.specularIntensityMap.channel),transmissionMapUv:k&&m(y.transmissionMap.channel),thicknessMapUv:gt&&m(y.thicknessMap.channel),alphaMapUv:it&&m(y.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(It||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Q.attributes.uv&&(zt||it),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:xt,skinning:D.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:rt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:we,decodeVideoTexture:zt&&y.map.isVideoTexture===!0&&ae.getTransfer(y.map.colorSpace)===ge,decodeVideoTextureEmissive:Gt&&y.emissiveMap.isVideoTexture===!0&&ae.getTransfer(y.emissiveMap.colorSpace)===ge,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Ze,flipSided:y.side===We,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:qt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&y.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return De.vertexUv1s=h.has(1),De.vertexUv2s=h.has(2),De.vertexUv3s=h.has(3),h.clear(),De}function g(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const S in y.defines)M.push(S),M.push(y.defines[S]);return y.isRawShaderMaterial===!1&&(v(M,y),E(M,y),M.push(s.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function E(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const M=A[y.type];let S;if(M){const w=Pn[M];S=Ef.clone(w.uniforms)}else S=y.uniforms;return S}function I(y,M){let S;for(let w=0,D=l.length;w<D;w++){const P=l[w];if(P.cacheKey===M){S=P,++S.usedTimes;break}}return S===void 0&&(S=new Dg(s,M,y,r),l.push(S)),S}function _(y){if(--y.usedTimes===0){const M=l.indexOf(y);l[M]=l[l.length-1],l.pop(),y.destroy()}}function C(y){c.remove(y)}function B(){c.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:x,acquireProgram:I,releaseProgram:_,releaseShaderCache:C,programs:l,dispose:B}}function Qg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ng(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ol(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function zl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,f,u,A,m,p){let g=s[t];return g===void 0?(g={id:d.id,object:d,geometry:f,material:u,groupOrder:A,renderOrder:d.renderOrder,z:m,group:p},s[t]=g):(g.id=d.id,g.object=d,g.geometry=f,g.material=u,g.groupOrder=A,g.renderOrder=d.renderOrder,g.z=m,g.group=p),t++,g}function a(d,f,u,A,m,p){const g=o(d,f,u,A,m,p);u.transmission>0?n.push(g):u.transparent===!0?i.push(g):e.push(g)}function c(d,f,u,A,m,p){const g=o(d,f,u,A,m,p);u.transmission>0?n.unshift(g):u.transparent===!0?i.unshift(g):e.unshift(g)}function h(d,f){e.length>1&&e.sort(d||Ng),n.length>1&&n.sort(f||Ol),i.length>1&&i.sort(f||Ol)}function l(){for(let d=t,f=s.length;d<f;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:l,sort:h}}function kg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new zl,s.set(n,[o])):i>=r.length?(o=new zl,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Og(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new J};break;case"SpotLight":e={position:new L,direction:new L,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new J,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new J,groundColor:new J};break;case"RectAreaLight":e={color:new J,position:new L,halfWidth:new L,halfHeight:new L};break}return s[t.id]=e,e}}}function zg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Gg=0;function Hg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vg(s){const t=new Og,e=zg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);const i=new L,r=new jt,o=new jt;function a(h){let l=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,A=0,m=0,p=0,g=0,v=0,E=0,x=0,I=0,_=0,C=0;h.sort(Hg);for(let y=0,M=h.length;y<M;y++){const S=h[y],w=S.color,D=S.intensity,P=S.distance,Q=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)l+=w.r*D,d+=w.g*D,f+=w.b*D;else if(S.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(S.sh.coefficients[F],D);C++}else if(S.isDirectionalLight){const F=t.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const G=S.shadow,N=e.get(S);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.directionalShadow[u]=N,n.directionalShadowMap[u]=Q,n.directionalShadowMatrix[u]=S.shadow.matrix,v++}n.directional[u]=F,u++}else if(S.isSpotLight){const F=t.get(S);F.position.setFromMatrixPosition(S.matrixWorld),F.color.copy(w).multiplyScalar(D),F.distance=P,F.coneCos=Math.cos(S.angle),F.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),F.decay=S.decay,n.spot[m]=F;const G=S.shadow;if(S.map&&(n.spotLightMap[I]=S.map,I++,G.updateMatrices(S),S.castShadow&&_++),n.spotLightMatrix[m]=G.matrix,S.castShadow){const N=e.get(S);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.spotShadow[m]=N,n.spotShadowMap[m]=Q,x++}m++}else if(S.isRectAreaLight){const F=t.get(S);F.color.copy(w).multiplyScalar(D),F.halfWidth.set(S.width*.5,0,0),F.halfHeight.set(0,S.height*.5,0),n.rectArea[p]=F,p++}else if(S.isPointLight){const F=t.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),F.distance=S.distance,F.decay=S.decay,S.castShadow){const G=S.shadow,N=e.get(S);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,N.shadowCameraNear=G.camera.near,N.shadowCameraFar=G.camera.far,n.pointShadow[A]=N,n.pointShadowMap[A]=Q,n.pointShadowMatrix[A]=S.shadow.matrix,E++}n.point[A]=F,A++}else if(S.isHemisphereLight){const F=t.get(S);F.skyColor.copy(S.color).multiplyScalar(D),F.groundColor.copy(S.groundColor).multiplyScalar(D),n.hemi[g]=F,g++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=d,n.ambient[2]=f;const B=n.hash;(B.directionalLength!==u||B.pointLength!==A||B.spotLength!==m||B.rectAreaLength!==p||B.hemiLength!==g||B.numDirectionalShadows!==v||B.numPointShadows!==E||B.numSpotShadows!==x||B.numSpotMaps!==I||B.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=m,n.rectArea.length=p,n.point.length=A,n.hemi.length=g,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+I-_,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=C,B.directionalLength=u,B.pointLength=A,B.spotLength=m,B.rectAreaLength=p,B.hemiLength=g,B.numDirectionalShadows=v,B.numPointShadows=E,B.numSpotShadows=x,B.numSpotMaps=I,B.numLightProbes=C,n.version=Gg++)}function c(h,l){let d=0,f=0,u=0,A=0,m=0;const p=l.matrixWorldInverse;for(let g=0,v=h.length;g<v;g++){const E=h[g];if(E.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),d++}else if(E.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(p),u++}else if(E.isRectAreaLight){const x=n.rectArea[A];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),A++}else if(E.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){const x=n.hemi[m];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(p),m++}}}return{setup:a,setupView:c,state:n}}function Gl(s){const t=new Vg(s),e=[],n=[];function i(l){h.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Wg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Gl(s),t.set(i,[a])):r>=o.length?(a=new Gl(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class qg extends ni{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=SA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xg extends ni{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Yg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jg=`uniform sampler2D shadow_pass;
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
}`;function Kg(s,t,e){let n=new Sc;const i=new ht,r=new ht,o=new me,a=new qg({depthPacking:bA}),c=new Xg,h={},l=e.maxTextureSize,d={[Ei]:We,[We]:Ei,[Ze]:Ze},f=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ht},radius:{value:4}},vertexShader:Yg,fragmentShader:Jg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const A=new ee;A.setAttribute("position",new se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Ot(A,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let g=this.type;this.render=function(_,C,B){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;const y=s.getRenderTarget(),M=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),w=s.state;w.setBlending(gi),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const D=g!==Jn&&this.type===Jn,P=g===Jn&&this.type!==Jn;for(let Q=0,F=_.length;Q<F;Q++){const G=_[Q],N=G.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);const H=N.getFrameExtents();if(i.multiply(H),r.copy(N.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(r.x=Math.floor(l/H.x),i.x=r.x*H.x,N.mapSize.x=r.x),i.y>l&&(r.y=Math.floor(l/H.y),i.y=r.y*H.y,N.mapSize.y=r.y)),N.map===null||D===!0||P===!0){const q=this.type!==Jn?{minFilter:fn,magFilter:fn}:{};N.map!==null&&N.map.dispose(),N.map=new Qi(i.x,i.y,q),N.map.texture.name=G.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();const K=N.getViewportCount();for(let q=0;q<K;q++){const rt=N.getViewport(q);o.set(r.x*rt.x,r.y*rt.y,r.x*rt.z,r.y*rt.w),w.viewport(o),N.updateMatrices(G,q),n=N.getFrustum(),x(C,B,N.camera,G,this.type)}N.isPointLightShadow!==!0&&this.type===Jn&&v(N,B),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,s.setRenderTarget(y,M,S)};function v(_,C){const B=t.update(m);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Qi(i.x,i.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(C,null,B,f,m,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(C,null,B,u,m,null)}function E(_,C,B,y){let M=null;const S=B.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(S!==void 0)M=S;else if(M=B.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const w=M.uuid,D=C.uuid;let P=h[w];P===void 0&&(P={},h[w]=P);let Q=P[D];Q===void 0&&(Q=M.clone(),P[D]=Q,C.addEventListener("dispose",I)),M=Q}if(M.visible=C.visible,M.wireframe=C.wireframe,y===Jn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,B.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const w=s.properties.get(M);w.light=B}return M}function x(_,C,B,y,M){if(_.visible===!1)return;if(_.layers.test(C.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===Jn)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,_.matrixWorld);const D=t.update(_),P=_.material;if(Array.isArray(P)){const Q=D.groups;for(let F=0,G=Q.length;F<G;F++){const N=Q[F],H=P[N.materialIndex];if(H&&H.visible){const K=E(_,H,y,M);_.onBeforeShadow(s,_,C,B,D,K,N),s.renderBufferDirect(B,null,D,K,_,N),_.onAfterShadow(s,_,C,B,D,K,N)}}}else if(P.visible){const Q=E(_,P,y,M);_.onBeforeShadow(s,_,C,B,D,Q,null),s.renderBufferDirect(B,null,D,Q,_,null),_.onAfterShadow(s,_,C,B,D,Q,null)}}const w=_.children;for(let D=0,P=w.length;D<P;D++)x(w[D],C,B,y,M)}function I(_){_.target.removeEventListener("dispose",I);for(const B in h){const y=h[B],M=_.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const Zg={[Ra]:Da,[La]:Fa,[Pa]:Qa,[Es]:Ua,[Da]:Ra,[Fa]:La,[Qa]:Pa,[Ua]:Es};function jg(s,t){function e(){let k=!1;const gt=new me;let Z=null;const it=new me(0,0,0,0);return{setMask:function(Ct){Z!==Ct&&!k&&(s.colorMask(Ct,Ct,Ct,Ct),Z=Ct)},setLocked:function(Ct){k=Ct},setClear:function(Ct,yt,qt,we,De){De===!0&&(Ct*=we,yt*=we,qt*=we),gt.set(Ct,yt,qt,we),it.equals(gt)===!1&&(s.clearColor(Ct,yt,qt,we),it.copy(gt))},reset:function(){k=!1,Z=null,it.set(-1,0,0,0)}}}function n(){let k=!1,gt=!1,Z=null,it=null,Ct=null;return{setReversed:function(yt){if(gt!==yt){const qt=t.get("EXT_clip_control");gt?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const we=Ct;Ct=null,this.setClear(we)}gt=yt},getReversed:function(){return gt},setTest:function(yt){yt?ct(s.DEPTH_TEST):xt(s.DEPTH_TEST)},setMask:function(yt){Z!==yt&&!k&&(s.depthMask(yt),Z=yt)},setFunc:function(yt){if(gt&&(yt=Zg[yt]),it!==yt){switch(yt){case Ra:s.depthFunc(s.NEVER);break;case Da:s.depthFunc(s.ALWAYS);break;case La:s.depthFunc(s.LESS);break;case Es:s.depthFunc(s.LEQUAL);break;case Pa:s.depthFunc(s.EQUAL);break;case Ua:s.depthFunc(s.GEQUAL);break;case Fa:s.depthFunc(s.GREATER);break;case Qa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=yt}},setLocked:function(yt){k=yt},setClear:function(yt){Ct!==yt&&(gt&&(yt=1-yt),s.clearDepth(yt),Ct=yt)},reset:function(){k=!1,Z=null,it=null,Ct=null,gt=!1}}}function i(){let k=!1,gt=null,Z=null,it=null,Ct=null,yt=null,qt=null,we=null,De=null;return{setTest:function(j){k||(j?ct(s.STENCIL_TEST):xt(s.STENCIL_TEST))},setMask:function(j){gt!==j&&!k&&(s.stencilMask(j),gt=j)},setFunc:function(j,pt,ft){(Z!==j||it!==pt||Ct!==ft)&&(s.stencilFunc(j,pt,ft),Z=j,it=pt,Ct=ft)},setOp:function(j,pt,ft){(yt!==j||qt!==pt||we!==ft)&&(s.stencilOp(j,pt,ft),yt=j,qt=pt,we=ft)},setLocked:function(j){k=j},setClear:function(j){De!==j&&(s.clearStencil(j),De=j)},reset:function(){k=!1,gt=null,Z=null,it=null,Ct=null,yt=null,qt=null,we=null,De=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,h=new WeakMap;let l={},d={},f=new WeakMap,u=[],A=null,m=!1,p=null,g=null,v=null,E=null,x=null,I=null,_=null,C=new J(0,0,0),B=0,y=!1,M=null,S=null,w=null,D=null,P=null;const Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,G=0;const N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=G>=2);let H=null,K={};const q=s.getParameter(s.SCISSOR_BOX),rt=s.getParameter(s.VIEWPORT),at=new me().fromArray(q),V=new me().fromArray(rt);function $(k,gt,Z,it){const Ct=new Uint8Array(4),yt=s.createTexture();s.bindTexture(k,yt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<Z;qt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(gt,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,Ct):s.texImage2D(gt+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ct);return yt}const ot={};ot[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),ot[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ot[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ct(s.DEPTH_TEST),o.setFunc(Es),lt(!1),It(Xc),ct(s.CULL_FACE),U(gi);function ct(k){l[k]!==!0&&(s.enable(k),l[k]=!0)}function xt(k){l[k]!==!1&&(s.disable(k),l[k]=!1)}function Dt(k,gt){return d[k]!==gt?(s.bindFramebuffer(k,gt),d[k]=gt,k===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=gt),k===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=gt),!0):!1}function Tt(k,gt){let Z=u,it=!1;if(k){Z=f.get(gt),Z===void 0&&(Z=[],f.set(gt,Z));const Ct=k.textures;if(Z.length!==Ct.length||Z[0]!==s.COLOR_ATTACHMENT0){for(let yt=0,qt=Ct.length;yt<qt;yt++)Z[yt]=s.COLOR_ATTACHMENT0+yt;Z.length=Ct.length,it=!0}}else Z[0]!==s.BACK&&(Z[0]=s.BACK,it=!0);it&&s.drawBuffers(Z)}function zt(k){return A!==k?(s.useProgram(k),A=k,!0):!1}const nt={[Di]:s.FUNC_ADD,[eA]:s.FUNC_SUBTRACT,[nA]:s.FUNC_REVERSE_SUBTRACT};nt[iA]=s.MIN,nt[sA]=s.MAX;const ut={[rA]:s.ZERO,[oA]:s.ONE,[aA]:s.SRC_COLOR,[Ba]:s.SRC_ALPHA,[fA]:s.SRC_ALPHA_SATURATE,[uA]:s.DST_COLOR,[lA]:s.DST_ALPHA,[cA]:s.ONE_MINUS_SRC_COLOR,[Ta]:s.ONE_MINUS_SRC_ALPHA,[AA]:s.ONE_MINUS_DST_COLOR,[hA]:s.ONE_MINUS_DST_ALPHA,[dA]:s.CONSTANT_COLOR,[pA]:s.ONE_MINUS_CONSTANT_COLOR,[gA]:s.CONSTANT_ALPHA,[mA]:s.ONE_MINUS_CONSTANT_ALPHA};function U(k,gt,Z,it,Ct,yt,qt,we,De,j){if(k===gi){m===!0&&(xt(s.BLEND),m=!1);return}if(m===!1&&(ct(s.BLEND),m=!0),k!==tA){if(k!==p||j!==y){if((g!==Di||x!==Di)&&(s.blendEquation(s.FUNC_ADD),g=Di,x=Di),j)switch(k){case fs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xs:s.blendFunc(s.ONE,s.ONE);break;case Yc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case fs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case xs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Yc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Jc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,E=null,I=null,_=null,C.set(0,0,0),B=0,p=k,y=j}return}Ct=Ct||gt,yt=yt||Z,qt=qt||it,(gt!==g||Ct!==x)&&(s.blendEquationSeparate(nt[gt],nt[Ct]),g=gt,x=Ct),(Z!==v||it!==E||yt!==I||qt!==_)&&(s.blendFuncSeparate(ut[Z],ut[it],ut[yt],ut[qt]),v=Z,E=it,I=yt,_=qt),(we.equals(C)===!1||De!==B)&&(s.blendColor(we.r,we.g,we.b,De),C.copy(we),B=De),p=k,y=!1}function Rt(k,gt){k.side===Ze?xt(s.CULL_FACE):ct(s.CULL_FACE);let Z=k.side===We;gt&&(Z=!Z),lt(Z),k.blending===fs&&k.transparent===!1?U(gi):U(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const it=k.stencilWrite;a.setTest(it),it&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Gt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ct(s.SAMPLE_ALPHA_TO_COVERAGE):xt(s.SAMPLE_ALPHA_TO_COVERAGE)}function lt(k){M!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),M=k)}function It(k){k!==ju?(ct(s.CULL_FACE),k!==S&&(k===Xc?s.cullFace(s.BACK):k===$u?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):xt(s.CULL_FACE),S=k}function mt(k){k!==w&&(F&&s.lineWidth(k),w=k)}function Gt(k,gt,Z){k?(ct(s.POLYGON_OFFSET_FILL),(D!==gt||P!==Z)&&(s.polygonOffset(gt,Z),D=gt,P=Z)):xt(s.POLYGON_OFFSET_FILL)}function bt(k){k?ct(s.SCISSOR_TEST):xt(s.SCISSOR_TEST)}function R(k){k===void 0&&(k=s.TEXTURE0+Q-1),H!==k&&(s.activeTexture(k),H=k)}function b(k,gt,Z){Z===void 0&&(H===null?Z=s.TEXTURE0+Q-1:Z=H);let it=K[Z];it===void 0&&(it={type:void 0,texture:void 0},K[Z]=it),(it.type!==k||it.texture!==gt)&&(H!==Z&&(s.activeTexture(Z),H=Z),s.bindTexture(k,gt||ot[k]),it.type=k,it.texture=gt)}function W(){const k=K[H];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function tt(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function st(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Et(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function _t(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Xt(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function At(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function wt(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Nt(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function kt(k){at.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),at.copy(k))}function St(k){V.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),V.copy(k))}function Kt(k,gt){let Z=h.get(gt);Z===void 0&&(Z=new WeakMap,h.set(gt,Z));let it=Z.get(k);it===void 0&&(it=s.getUniformBlockIndex(gt,k.name),Z.set(k,it))}function Wt(k,gt){const it=h.get(gt).get(k);c.get(gt)!==it&&(s.uniformBlockBinding(gt,it,k.__bindingPointIndex),c.set(gt,it))}function Ae(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},H=null,K={},d={},f=new WeakMap,u=[],A=null,m=!1,p=null,g=null,v=null,E=null,x=null,I=null,_=null,C=new J(0,0,0),B=0,y=!1,M=null,S=null,w=null,D=null,P=null,at.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ct,disable:xt,bindFramebuffer:Dt,drawBuffers:Tt,useProgram:zt,setBlending:U,setMaterial:Rt,setFlipSided:lt,setCullFace:It,setLineWidth:mt,setPolygonOffset:Gt,setScissorTest:bt,activeTexture:R,bindTexture:b,unbindTexture:W,compressedTexImage2D:tt,compressedTexImage3D:st,texImage2D:wt,texImage3D:Nt,updateUBOMapping:Kt,uniformBlockBinding:Wt,texStorage2D:Xt,texStorage3D:At,texSubImage2D:et,texSubImage3D:Bt,compressedTexSubImage2D:Et,compressedTexSubImage3D:_t,scissor:kt,viewport:St,reset:Ae}}function Hl(s,t,e,n){const i=$g(n);switch(e){case Gh:return s*t;case Vh:return s*t;case Wh:return s*t*2;case di:return s*t/i.components*i.byteLength;case Mc:return s*t/i.components*i.byteLength;case Pi:return s*t*2/i.components*i.byteLength;case _c:return s*t*2/i.components*i.byteLength;case Hh:return s*t*3/i.components*i.byteLength;case Oe:return s*t*4/i.components*i.byteLength;case yc:return s*t*4/i.components*i.byteLength;case eo:case qs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case no:case Xs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case za:case Ga:return Math.max(s,16)*Math.max(t,8)/4;case ao:case co:return Math.max(s,8)*Math.max(t,8)/2;case lo:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case nr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Va:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ir:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case qa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case $a:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case tc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ys:case ec:case Ao:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qh:case nc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case ic:case sc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $g(s){switch(s){case Ne:case kh:return{byteLength:1,components:1};case er:case Oh:case In:return{byteLength:2,components:1};case Ec:case vc:return{byteLength:2,components:4};case Fi:case xc:case je:return{byteLength:4,components:1};case zh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function tm(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ht,l=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(R,b){return u?new OffscreenCanvas(R,b):po("canvas")}function m(R,b,W){let tt=1;const st=bt(R);if((st.width>W||st.height>W)&&(tt=W/Math.max(st.width,st.height)),tt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const et=Math.floor(tt*st.width),Bt=Math.floor(tt*st.height);d===void 0&&(d=A(et,Bt));const Et=b?A(et,Bt):d;return Et.width=et,Et.height=Bt,Et.getContext("2d").drawImage(R,0,0,et,Bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+et+"x"+Bt+")."),Et}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),R;return R}function p(R){return R.generateMipmaps}function g(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,b,W,tt,st=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let et=b;if(b===s.RED&&(W===s.FLOAT&&(et=s.R32F),W===s.HALF_FLOAT&&(et=s.R16F),W===s.UNSIGNED_BYTE&&(et=s.R8)),b===s.RED_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.R8UI),W===s.UNSIGNED_SHORT&&(et=s.R16UI),W===s.UNSIGNED_INT&&(et=s.R32UI),W===s.BYTE&&(et=s.R8I),W===s.SHORT&&(et=s.R16I),W===s.INT&&(et=s.R32I)),b===s.RG&&(W===s.FLOAT&&(et=s.RG32F),W===s.HALF_FLOAT&&(et=s.RG16F),W===s.UNSIGNED_BYTE&&(et=s.RG8)),b===s.RG_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.RG8UI),W===s.UNSIGNED_SHORT&&(et=s.RG16UI),W===s.UNSIGNED_INT&&(et=s.RG32UI),W===s.BYTE&&(et=s.RG8I),W===s.SHORT&&(et=s.RG16I),W===s.INT&&(et=s.RG32I)),b===s.RGB_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.RGB8UI),W===s.UNSIGNED_SHORT&&(et=s.RGB16UI),W===s.UNSIGNED_INT&&(et=s.RGB32UI),W===s.BYTE&&(et=s.RGB8I),W===s.SHORT&&(et=s.RGB16I),W===s.INT&&(et=s.RGB32I)),b===s.RGBA_INTEGER&&(W===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),W===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),W===s.UNSIGNED_INT&&(et=s.RGBA32UI),W===s.BYTE&&(et=s.RGBA8I),W===s.SHORT&&(et=s.RGBA16I),W===s.INT&&(et=s.RGBA32I)),b===s.RGB&&W===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),b===s.RGBA){const Bt=st?Bo:ae.getTransfer(tt);W===s.FLOAT&&(et=s.RGBA32F),W===s.HALF_FLOAT&&(et=s.RGBA16F),W===s.UNSIGNED_BYTE&&(et=Bt===ge?s.SRGB8_ALPHA8:s.RGBA8),W===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),W===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(R,b){let W;return R?b===null||b===Fi||b===_s?W=s.DEPTH24_STENCIL8:b===je?W=s.DEPTH32F_STENCIL8:b===er&&(W=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Fi||b===_s?W=s.DEPTH_COMPONENT24:b===je?W=s.DEPTH_COMPONENT32F:b===er&&(W=s.DEPTH_COMPONENT16),W}function I(R,b){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==fn&&R.minFilter!==un?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function _(R){const b=R.target;b.removeEventListener("dispose",_),B(b),b.isVideoTexture&&l.delete(b)}function C(R){const b=R.target;b.removeEventListener("dispose",C),M(b)}function B(R){const b=n.get(R);if(b.__webglInit===void 0)return;const W=R.source,tt=f.get(W);if(tt){const st=tt[b.__cacheKey];st.usedTimes--,st.usedTimes===0&&y(R),Object.keys(tt).length===0&&f.delete(W)}n.remove(R)}function y(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const W=R.source,tt=f.get(W);delete tt[b.__cacheKey],o.memory.textures--}function M(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(b.__webglFramebuffer[tt]))for(let st=0;st<b.__webglFramebuffer[tt].length;st++)s.deleteFramebuffer(b.__webglFramebuffer[tt][st]);else s.deleteFramebuffer(b.__webglFramebuffer[tt]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[tt])}else{if(Array.isArray(b.__webglFramebuffer))for(let tt=0;tt<b.__webglFramebuffer.length;tt++)s.deleteFramebuffer(b.__webglFramebuffer[tt]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let tt=0;tt<b.__webglColorRenderbuffer.length;tt++)b.__webglColorRenderbuffer[tt]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[tt]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const W=R.textures;for(let tt=0,st=W.length;tt<st;tt++){const et=n.get(W[tt]);et.__webglTexture&&(s.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(W[tt])}n.remove(R)}let S=0;function w(){S=0}function D(){const R=S;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),S+=1,R}function P(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Q(R,b){const W=n.get(R);if(R.isVideoTexture&&mt(R),R.isRenderTargetTexture===!1&&R.version>0&&W.__version!==R.version){const tt=R.image;if(tt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(W,R,b);return}}e.bindTexture(s.TEXTURE_2D,W.__webglTexture,s.TEXTURE0+b)}function F(R,b){const W=n.get(R);if(R.version>0&&W.__version!==R.version){V(W,R,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,W.__webglTexture,s.TEXTURE0+b)}function G(R,b){const W=n.get(R);if(R.version>0&&W.__version!==R.version){V(W,R,b);return}e.bindTexture(s.TEXTURE_3D,W.__webglTexture,s.TEXTURE0+b)}function N(R,b){const W=n.get(R);if(R.version>0&&W.__version!==R.version){$(W,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,W.__webglTexture,s.TEXTURE0+b)}const H={[Ms]:s.REPEAT,[Fn]:s.CLAMP_TO_EDGE,[Oa]:s.MIRRORED_REPEAT},K={[fn]:s.NEAREST,[IA]:s.NEAREST_MIPMAP_NEAREST,[xr]:s.NEAREST_MIPMAP_LINEAR,[un]:s.LINEAR,[Qo]:s.LINEAR_MIPMAP_NEAREST,[Qn]:s.LINEAR_MIPMAP_LINEAR},q={[TA]:s.NEVER,[FA]:s.ALWAYS,[RA]:s.LESS,[Xh]:s.LEQUAL,[DA]:s.EQUAL,[UA]:s.GEQUAL,[LA]:s.GREATER,[PA]:s.NOTEQUAL};function rt(R,b){if(b.type===je&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===un||b.magFilter===Qo||b.magFilter===xr||b.magFilter===Qn||b.minFilter===un||b.minFilter===Qo||b.minFilter===xr||b.minFilter===Qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,H[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,H[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,H[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,K[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,K[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,q[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===fn||b.minFilter!==xr&&b.minFilter!==Qn||b.type===je&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const W=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,W.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function at(R,b){let W=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",_));const tt=b.source;let st=f.get(tt);st===void 0&&(st={},f.set(tt,st));const et=P(b);if(et!==R.__cacheKey){st[et]===void 0&&(st[et]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,W=!0),st[et].usedTimes++;const Bt=st[R.__cacheKey];Bt!==void 0&&(st[R.__cacheKey].usedTimes--,Bt.usedTimes===0&&y(b)),R.__cacheKey=et,R.__webglTexture=st[et].texture}return W}function V(R,b,W){let tt=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(tt=s.TEXTURE_3D);const st=at(R,b),et=b.source;e.bindTexture(tt,R.__webglTexture,s.TEXTURE0+W);const Bt=n.get(et);if(et.version!==Bt.__version||st===!0){e.activeTexture(s.TEXTURE0+W);const Et=ae.getPrimaries(ae.workingColorSpace),_t=b.colorSpace===Cn?null:ae.getPrimaries(b.colorSpace),Xt=b.colorSpace===Cn||Et===_t?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);let At=m(b.image,!1,i.maxTextureSize);At=Gt(b,At);const wt=r.convert(b.format,b.colorSpace),Nt=r.convert(b.type);let kt=E(b.internalFormat,wt,Nt,b.colorSpace,b.isVideoTexture);rt(tt,b);let St;const Kt=b.mipmaps,Wt=b.isVideoTexture!==!0,Ae=Bt.__version===void 0||st===!0,k=et.dataReady,gt=I(b,At);if(b.isDepthTexture)kt=x(b.format===ys,b.type),Ae&&(Wt?e.texStorage2D(s.TEXTURE_2D,1,kt,At.width,At.height):e.texImage2D(s.TEXTURE_2D,0,kt,At.width,At.height,0,wt,Nt,null));else if(b.isDataTexture)if(Kt.length>0){Wt&&Ae&&e.texStorage2D(s.TEXTURE_2D,gt,kt,Kt[0].width,Kt[0].height);for(let Z=0,it=Kt.length;Z<it;Z++)St=Kt[Z],Wt?k&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,St.width,St.height,wt,Nt,St.data):e.texImage2D(s.TEXTURE_2D,Z,kt,St.width,St.height,0,wt,Nt,St.data);b.generateMipmaps=!1}else Wt?(Ae&&e.texStorage2D(s.TEXTURE_2D,gt,kt,At.width,At.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,At.width,At.height,wt,Nt,At.data)):e.texImage2D(s.TEXTURE_2D,0,kt,At.width,At.height,0,wt,Nt,At.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Wt&&Ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,kt,Kt[0].width,Kt[0].height,At.depth);for(let Z=0,it=Kt.length;Z<it;Z++)if(St=Kt[Z],b.format!==Oe)if(wt!==null)if(Wt){if(k)if(b.layerUpdates.size>0){const Ct=Hl(St.width,St.height,b.format,b.type);for(const yt of b.layerUpdates){const qt=St.data.subarray(yt*Ct/St.data.BYTES_PER_ELEMENT,(yt+1)*Ct/St.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,yt,St.width,St.height,1,wt,qt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,St.width,St.height,At.depth,wt,St.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,Z,kt,St.width,St.height,At.depth,0,St.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Wt?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,Z,0,0,0,St.width,St.height,At.depth,wt,Nt,St.data):e.texImage3D(s.TEXTURE_2D_ARRAY,Z,kt,St.width,St.height,At.depth,0,wt,Nt,St.data)}else{Wt&&Ae&&e.texStorage2D(s.TEXTURE_2D,gt,kt,Kt[0].width,Kt[0].height);for(let Z=0,it=Kt.length;Z<it;Z++)St=Kt[Z],b.format!==Oe?wt!==null?Wt?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,Z,0,0,St.width,St.height,wt,St.data):e.compressedTexImage2D(s.TEXTURE_2D,Z,kt,St.width,St.height,0,St.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Wt?k&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,St.width,St.height,wt,Nt,St.data):e.texImage2D(s.TEXTURE_2D,Z,kt,St.width,St.height,0,wt,Nt,St.data)}else if(b.isDataArrayTexture)if(Wt){if(Ae&&e.texStorage3D(s.TEXTURE_2D_ARRAY,gt,kt,At.width,At.height,At.depth),k)if(b.layerUpdates.size>0){const Z=Hl(At.width,At.height,b.format,b.type);for(const it of b.layerUpdates){const Ct=At.data.subarray(it*Z/At.data.BYTES_PER_ELEMENT,(it+1)*Z/At.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,At.width,At.height,1,wt,Nt,Ct)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,At.width,At.height,At.depth,wt,Nt,At.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,kt,At.width,At.height,At.depth,0,wt,Nt,At.data);else if(b.isData3DTexture)Wt?(Ae&&e.texStorage3D(s.TEXTURE_3D,gt,kt,At.width,At.height,At.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,At.width,At.height,At.depth,wt,Nt,At.data)):e.texImage3D(s.TEXTURE_3D,0,kt,At.width,At.height,At.depth,0,wt,Nt,At.data);else if(b.isFramebufferTexture){if(Ae)if(Wt)e.texStorage2D(s.TEXTURE_2D,gt,kt,At.width,At.height);else{let Z=At.width,it=At.height;for(let Ct=0;Ct<gt;Ct++)e.texImage2D(s.TEXTURE_2D,Ct,kt,Z,it,0,wt,Nt,null),Z>>=1,it>>=1}}else if(Kt.length>0){if(Wt&&Ae){const Z=bt(Kt[0]);e.texStorage2D(s.TEXTURE_2D,gt,kt,Z.width,Z.height)}for(let Z=0,it=Kt.length;Z<it;Z++)St=Kt[Z],Wt?k&&e.texSubImage2D(s.TEXTURE_2D,Z,0,0,wt,Nt,St):e.texImage2D(s.TEXTURE_2D,Z,kt,wt,Nt,St);b.generateMipmaps=!1}else if(Wt){if(Ae){const Z=bt(At);e.texStorage2D(s.TEXTURE_2D,gt,kt,Z.width,Z.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,wt,Nt,At)}else e.texImage2D(s.TEXTURE_2D,0,kt,wt,Nt,At);p(b)&&g(tt),Bt.__version=et.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function $(R,b,W){if(b.image.length!==6)return;const tt=at(R,b),st=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+W);const et=n.get(st);if(st.version!==et.__version||tt===!0){e.activeTexture(s.TEXTURE0+W);const Bt=ae.getPrimaries(ae.workingColorSpace),Et=b.colorSpace===Cn?null:ae.getPrimaries(b.colorSpace),_t=b.colorSpace===Cn||Bt===Et?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Xt=b.isCompressedTexture||b.image[0].isCompressedTexture,At=b.image[0]&&b.image[0].isDataTexture,wt=[];for(let it=0;it<6;it++)!Xt&&!At?wt[it]=m(b.image[it],!0,i.maxCubemapSize):wt[it]=At?b.image[it].image:b.image[it],wt[it]=Gt(b,wt[it]);const Nt=wt[0],kt=r.convert(b.format,b.colorSpace),St=r.convert(b.type),Kt=E(b.internalFormat,kt,St,b.colorSpace),Wt=b.isVideoTexture!==!0,Ae=et.__version===void 0||tt===!0,k=st.dataReady;let gt=I(b,Nt);rt(s.TEXTURE_CUBE_MAP,b);let Z;if(Xt){Wt&&Ae&&e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Kt,Nt.width,Nt.height);for(let it=0;it<6;it++){Z=wt[it].mipmaps;for(let Ct=0;Ct<Z.length;Ct++){const yt=Z[Ct];b.format!==Oe?kt!==null?Wt?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,yt.width,yt.height,kt,yt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Kt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,0,0,yt.width,yt.height,kt,St,yt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct,Kt,yt.width,yt.height,0,kt,St,yt.data)}}}else{if(Z=b.mipmaps,Wt&&Ae){Z.length>0&&gt++;const it=bt(wt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,gt,Kt,it.width,it.height)}for(let it=0;it<6;it++)if(At){Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,wt[it].width,wt[it].height,kt,St,wt[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,wt[it].width,wt[it].height,0,kt,St,wt[it].data);for(let Ct=0;Ct<Z.length;Ct++){const qt=Z[Ct].image[it].image;Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,qt.width,qt.height,kt,St,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Kt,qt.width,qt.height,0,kt,St,qt.data)}}else{Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,kt,St,wt[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Kt,kt,St,wt[it]);for(let Ct=0;Ct<Z.length;Ct++){const yt=Z[Ct];Wt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,0,0,kt,St,yt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,Ct+1,Kt,kt,St,yt.image[it])}}}p(b)&&g(s.TEXTURE_CUBE_MAP),et.__version=st.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ot(R,b,W,tt,st,et){const Bt=r.convert(W.format,W.colorSpace),Et=r.convert(W.type),_t=E(W.internalFormat,Bt,Et,W.colorSpace),Xt=n.get(b),At=n.get(W);if(At.__renderTarget=b,!Xt.__hasExternalTextures){const wt=Math.max(1,b.width>>et),Nt=Math.max(1,b.height>>et);st===s.TEXTURE_3D||st===s.TEXTURE_2D_ARRAY?e.texImage3D(st,et,_t,wt,Nt,b.depth,0,Bt,Et,null):e.texImage2D(st,et,_t,wt,Nt,0,Bt,Et,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),It(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,st,At.__webglTexture,0,lt(b)):(st===s.TEXTURE_2D||st>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&st<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,st,At.__webglTexture,et),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ct(R,b,W){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const tt=b.depthTexture,st=tt&&tt.isDepthTexture?tt.type:null,et=x(b.stencilBuffer,st),Bt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Et=lt(b);It(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Et,et,b.width,b.height):W?s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,et,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,et,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Bt,s.RENDERBUFFER,R)}else{const tt=b.textures;for(let st=0;st<tt.length;st++){const et=tt[st],Bt=r.convert(et.format,et.colorSpace),Et=r.convert(et.type),_t=E(et.internalFormat,Bt,Et,et.colorSpace),Xt=lt(b);W&&It(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Xt,_t,b.width,b.height):It(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Xt,_t,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,_t,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function xt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const tt=n.get(b.depthTexture);tt.__renderTarget=b,(!tt.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Q(b.depthTexture,0);const st=tt.__webglTexture,et=lt(b);if(b.depthTexture.format===ds)It(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,st,0);else if(b.depthTexture.format===ys)It(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,st,0);else throw new Error("Unknown depthTexture format")}function Dt(R){const b=n.get(R),W=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const tt=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),tt){const st=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,tt.removeEventListener("dispose",st)};tt.addEventListener("dispose",st),b.__depthDisposeCallback=st}b.__boundDepthTexture=tt}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(W)throw new Error("target.depthTexture not supported in Cube render targets");xt(b.__webglFramebuffer,R)}else if(W){b.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[tt]),b.__webglDepthbuffer[tt]===void 0)b.__webglDepthbuffer[tt]=s.createRenderbuffer(),ct(b.__webglDepthbuffer[tt],R,!1);else{const st=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,st,s.RENDERBUFFER,et)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ct(b.__webglDepthbuffer,R,!1);else{const tt=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,st=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,st),s.framebufferRenderbuffer(s.FRAMEBUFFER,tt,s.RENDERBUFFER,st)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Tt(R,b,W){const tt=n.get(R);b!==void 0&&ot(tt.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),W!==void 0&&Dt(R)}function zt(R){const b=R.texture,W=n.get(R),tt=n.get(b);R.addEventListener("dispose",C);const st=R.textures,et=R.isWebGLCubeRenderTarget===!0,Bt=st.length>1;if(Bt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=b.version,o.memory.textures++),et){W.__webglFramebuffer=[];for(let Et=0;Et<6;Et++)if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer[Et]=[];for(let _t=0;_t<b.mipmaps.length;_t++)W.__webglFramebuffer[Et][_t]=s.createFramebuffer()}else W.__webglFramebuffer[Et]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){W.__webglFramebuffer=[];for(let Et=0;Et<b.mipmaps.length;Et++)W.__webglFramebuffer[Et]=s.createFramebuffer()}else W.__webglFramebuffer=s.createFramebuffer();if(Bt)for(let Et=0,_t=st.length;Et<_t;Et++){const Xt=n.get(st[Et]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&It(R)===!1){W.__webglMultisampledFramebuffer=s.createFramebuffer(),W.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,W.__webglMultisampledFramebuffer);for(let Et=0;Et<st.length;Et++){const _t=st[Et];W.__webglColorRenderbuffer[Et]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,W.__webglColorRenderbuffer[Et]);const Xt=r.convert(_t.format,_t.colorSpace),At=r.convert(_t.type),wt=E(_t.internalFormat,Xt,At,_t.colorSpace,R.isXRRenderTarget===!0),Nt=lt(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,Nt,wt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Et,s.RENDERBUFFER,W.__webglColorRenderbuffer[Et])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(W.__webglDepthRenderbuffer=s.createRenderbuffer(),ct(W.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),rt(s.TEXTURE_CUBE_MAP,b);for(let Et=0;Et<6;Et++)if(b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)ot(W.__webglFramebuffer[Et][_t],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,_t);else ot(W.__webglFramebuffer[Et],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Et,0);p(b)&&g(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Bt){for(let Et=0,_t=st.length;Et<_t;Et++){const Xt=st[Et],At=n.get(Xt);e.bindTexture(s.TEXTURE_2D,At.__webglTexture),rt(s.TEXTURE_2D,Xt),ot(W.__webglFramebuffer,R,Xt,s.COLOR_ATTACHMENT0+Et,s.TEXTURE_2D,0),p(Xt)&&g(s.TEXTURE_2D)}e.unbindTexture()}else{let Et=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Et=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(Et,tt.__webglTexture),rt(Et,b),b.mipmaps&&b.mipmaps.length>0)for(let _t=0;_t<b.mipmaps.length;_t++)ot(W.__webglFramebuffer[_t],R,b,s.COLOR_ATTACHMENT0,Et,_t);else ot(W.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,Et,0);p(b)&&g(Et),e.unbindTexture()}R.depthBuffer&&Dt(R)}function nt(R){const b=R.textures;for(let W=0,tt=b.length;W<tt;W++){const st=b[W];if(p(st)){const et=v(R),Bt=n.get(st).__webglTexture;e.bindTexture(et,Bt),g(et),e.unbindTexture()}}}const ut=[],U=[];function Rt(R){if(R.samples>0){if(It(R)===!1){const b=R.textures,W=R.width,tt=R.height;let st=s.COLOR_BUFFER_BIT;const et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Bt=n.get(R),Et=b.length>1;if(Et)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(st|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(st|=s.STENCIL_BUFFER_BIT)),Et){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Bt.__webglColorRenderbuffer[_t]);const Xt=n.get(b[_t]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Xt,0)}s.blitFramebuffer(0,0,W,tt,0,0,W,tt,st,s.NEAREST),c===!0&&(ut.length=0,U.length=0,ut.push(s.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ut.push(et),U.push(et),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ut))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Et)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.RENDERBUFFER,Bt.__webglColorRenderbuffer[_t]);const Xt=n.get(b[_t]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+_t,s.TEXTURE_2D,Xt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function lt(R){return Math.min(i.maxSamples,R.samples)}function It(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function mt(R){const b=o.render.frame;l.get(R)!==b&&(l.set(R,b),R.update())}function Gt(R,b){const W=R.colorSpace,tt=R.format,st=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||W!==zi&&W!==Cn&&(ae.getTransfer(W)===ge?(tt!==Oe||st!==Ne)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",W)),b}function bt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=D,this.resetTextureUnits=w,this.setTexture2D=Q,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=N,this.rebindTextures=Tt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=nt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=It}function em(s,t){function e(n,i=Cn){let r;const o=ae.getTransfer(i);if(n===Ne)return s.UNSIGNED_BYTE;if(n===Ec)return s.UNSIGNED_SHORT_4_4_4_4;if(n===vc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===zh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return s.BYTE;if(n===Oh)return s.SHORT;if(n===er)return s.UNSIGNED_SHORT;if(n===xc)return s.INT;if(n===Fi)return s.UNSIGNED_INT;if(n===je)return s.FLOAT;if(n===In)return s.HALF_FLOAT;if(n===Gh)return s.ALPHA;if(n===Hh)return s.RGB;if(n===Oe)return s.RGBA;if(n===Vh)return s.LUMINANCE;if(n===Wh)return s.LUMINANCE_ALPHA;if(n===ds)return s.DEPTH_COMPONENT;if(n===ys)return s.DEPTH_STENCIL;if(n===di)return s.RED;if(n===Mc)return s.RED_INTEGER;if(n===Pi)return s.RG;if(n===_c)return s.RG_INTEGER;if(n===yc)return s.RGBA_INTEGER;if(n===eo||n===qs||n===no||n===Xs)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===za||n===co||n===Ga)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===za)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===ho)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uo)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===nr||n===Ha||n===Va||n===Wa||n===ir||n===qa||n===Xa||n===Ya||n===Ja||n===Ka||n===Za||n===ja||n===$a||n===tc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===nr)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ha)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Va)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Wa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ir)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===qa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ya)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ja)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ka)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ja)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$a)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===tc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ys||n===ec||n===Ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ys)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ec)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===nc||n===ic||n===sc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ys)return r.COMPRESSED_RED_RGTC1_EXT;if(n===nc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===sc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_s?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class nm extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Be extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const im={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(const m of t.hand.values()){const p=e.getJointPose(m,n),g=this._getHandJoint(h,m);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const l=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=l.position.distanceTo(d.position),u=.02,A=.005;h.inputState.pinching&&f>u+A?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=u-A&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(im)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const sm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,rm=`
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

}`;class om{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new ze,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new kn({vertexShader:sm,fragmentShader:rm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ot(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class am extends Ss{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,d=null,f=null,u=null,A=null;const m=new om,p=e.getContextAttributes();let g=null,v=null;const E=[],x=[],I=new ht;let _=null;const C=new rn;C.viewport=new me;const B=new rn;B.viewport=new me;const y=[C,B],M=new nm;let S=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=E[V];return $===void 0&&($=new ha,E[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=E[V];return $===void 0&&($=new ha,E[V]=$),$.getGripSpace()},this.getHand=function(V){let $=E[V];return $===void 0&&($=new ha,E[V]=$),$.getHandSpace()};function D(V){const $=x.indexOf(V.inputSource);if($===-1)return;const ot=E[$];ot!==void 0&&(ot.update(V.inputSource,V.frame,h||o),ot.dispatchEvent({type:V.type,data:V.inputSource}))}function P(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",Q);for(let V=0;V<E.length;V++){const $=x[V];$!==null&&(x[V]=null,E[V].disconnect($))}S=null,w=null,m.reset(),t.setRenderTarget(g),u=null,f=null,d=null,i=null,v=null,at.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return A},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(g=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",P),i.addEventListener("inputsourceschange",Q),p.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(I),i.renderState.layers===void 0){const $={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,$),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Qi(u.framebufferWidth,u.framebufferHeight,{format:Oe,type:Ne,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let $=null,ot=null,ct=null;p.depth&&(ct=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,$=p.stencil?ys:ds,ot=p.stencil?_s:Fi);const xt={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(xt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new Qi(f.textureWidth,f.textureHeight,{format:Oe,type:Ne,depthTexture:new ou(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await i.requestReferenceSpace(a),at.setContext(i),at.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(V){for(let $=0;$<V.removed.length;$++){const ot=V.removed[$],ct=x.indexOf(ot);ct>=0&&(x[ct]=null,E[ct].disconnect(ot))}for(let $=0;$<V.added.length;$++){const ot=V.added[$];let ct=x.indexOf(ot);if(ct===-1){for(let Dt=0;Dt<E.length;Dt++)if(Dt>=x.length){x.push(ot),ct=Dt;break}else if(x[Dt]===null){x[Dt]=ot,ct=Dt;break}if(ct===-1)break}const xt=E[ct];xt&&xt.connect(ot)}}const F=new L,G=new L;function N(V,$,ot){F.setFromMatrixPosition($.matrixWorld),G.setFromMatrixPosition(ot.matrixWorld);const ct=F.distanceTo(G),xt=$.projectionMatrix.elements,Dt=ot.projectionMatrix.elements,Tt=xt[14]/(xt[10]-1),zt=xt[14]/(xt[10]+1),nt=(xt[9]+1)/xt[5],ut=(xt[9]-1)/xt[5],U=(xt[8]-1)/xt[0],Rt=(Dt[8]+1)/Dt[0],lt=Tt*U,It=Tt*Rt,mt=ct/(-U+Rt),Gt=mt*-U;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(Gt),V.translateZ(mt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),xt[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const bt=Tt+mt,R=zt+mt,b=lt-Gt,W=It+(ct-Gt),tt=nt*zt/R*bt,st=ut*zt/R*bt;V.projectionMatrix.makePerspective(b,W,tt,st,bt,R),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function H(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let $=V.near,ot=V.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ot=m.depthFar)),M.near=B.near=C.near=$,M.far=B.far=C.far=ot,(S!==M.near||w!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,w=M.far),C.layers.mask=V.layers.mask|2,B.layers.mask=V.layers.mask|4,M.layers.mask=C.layers.mask|B.layers.mask;const ct=V.parent,xt=M.cameras;H(M,ct);for(let Dt=0;Dt<xt.length;Dt++)H(xt[Dt],ct);xt.length===2?N(M,C,B):M.projectionMatrix.copy(C.projectionMatrix),K(V,M,ct)};function K(V,$,ot){ot===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(ot.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Cs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(M)};let q=null;function rt(V,$){if(l=$.getViewerPose(h||o),A=$,l!==null){const ot=l.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let ct=!1;ot.length!==M.cameras.length&&(M.cameras.length=0,ct=!0);for(let Dt=0;Dt<ot.length;Dt++){const Tt=ot[Dt];let zt=null;if(u!==null)zt=u.getViewport(Tt);else{const ut=d.getViewSubImage(f,Tt);zt=ut.viewport,Dt===0&&(t.setRenderTargetTextures(v,ut.colorTexture,f.ignoreDepthValues?void 0:ut.depthStencilTexture),t.setRenderTarget(v))}let nt=y[Dt];nt===void 0&&(nt=new rn,nt.layers.enable(Dt),nt.viewport=new me,y[Dt]=nt),nt.matrix.fromArray(Tt.transform.matrix),nt.matrix.decompose(nt.position,nt.quaternion,nt.scale),nt.projectionMatrix.fromArray(Tt.projectionMatrix),nt.projectionMatrixInverse.copy(nt.projectionMatrix).invert(),nt.viewport.set(zt.x,zt.y,zt.width,zt.height),Dt===0&&(M.matrix.copy(nt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ct===!0&&M.cameras.push(nt)}const xt=i.enabledFeatures;if(xt&&xt.includes("depth-sensing")){const Dt=d.getDepthInformation(ot[0]);Dt&&Dt.isValid&&Dt.texture&&m.init(t,Dt,i.renderState)}}for(let ot=0;ot<E.length;ot++){const ct=x[ot],xt=E[ot];ct!==null&&xt!==void 0&&xt.update(ct,$,h||o)}q&&q(V,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),A=null}const at=new su;at.setAnimationLoop(rt),this.setAnimationLoop=function(V){q=V},this.dispose=function(){}}}const Ii=new Ge,cm=new jt;function lm(s,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,eu(s)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,v,E,x){g.isMeshBasicMaterial||g.isMeshLambertMaterial?r(p,g):g.isMeshToonMaterial?(r(p,g),d(p,g)):g.isMeshPhongMaterial?(r(p,g),l(p,g)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&u(p,g,x)):g.isMeshMatcapMaterial?(r(p,g),A(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),m(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?c(p,g,v,E):g.isSpriteMaterial?h(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===We&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===We&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const v=t.get(g),E=v.envMap,x=v.envMapRotation;E&&(p.envMap.value=E,Ii.copy(x),Ii.x*=-1,Ii.y*=-1,Ii.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Ii.y*=-1,Ii.z*=-1),p.envMapRotation.value.setFromMatrix4(cm.makeRotationFromEuler(Ii)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function c(p,g,v,E){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*v,p.scale.value=E*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function l(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function d(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function u(p,g,v){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===We&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=v.texture,p.transmissionSamplerSize.value.set(v.width,v.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,g){g.matcap&&(p.matcap.value=g.matcap)}function m(p,g){const v=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(v.matrixWorld),p.nearDistance.value=v.shadow.camera.near,p.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hm(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,E){const x=E.program;n.uniformBlockBinding(v,x)}function h(v,E){let x=i[v.id];x===void 0&&(A(v),x=l(v),i[v.id]=x,v.addEventListener("dispose",p));const I=E.program;n.updateUBOMapping(v,I);const _=t.render.frame;r[v.id]!==_&&(f(v),r[v.id]=_)}function l(v){const E=d();v.__bindingPointIndex=E;const x=s.createBuffer(),I=v.__size,_=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,I,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,x),x}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const E=i[v.id],x=v.uniforms,I=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let _=0,C=x.length;_<C;_++){const B=Array.isArray(x[_])?x[_]:[x[_]];for(let y=0,M=B.length;y<M;y++){const S=B[y];if(u(S,_,y,I)===!0){const w=S.__offset,D=Array.isArray(S.value)?S.value:[S.value];let P=0;for(let Q=0;Q<D.length;Q++){const F=D[Q],G=m(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,w+P,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,P),P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,w,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,E,x,I){const _=v.value,C=E+"_"+x;if(I[C]===void 0)return typeof _=="number"||typeof _=="boolean"?I[C]=_:I[C]=_.clone(),!0;{const B=I[C];if(typeof _=="number"||typeof _=="boolean"){if(B!==_)return I[C]=_,!0}else if(B.equals(_)===!1)return B.copy(_),!0}return!1}function A(v){const E=v.uniforms;let x=0;const I=16;for(let C=0,B=E.length;C<B;C++){const y=Array.isArray(E[C])?E[C]:[E[C]];for(let M=0,S=y.length;M<S;M++){const w=y[M],D=Array.isArray(w.value)?w.value:[w.value];for(let P=0,Q=D.length;P<Q;P++){const F=D[P],G=m(F),N=x%I,H=N%G.boundary,K=N+H;x+=H,K!==0&&I-K<G.storage&&(x+=I-K),w.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=x,x+=G.storage}}}const _=x%I;return _>0&&(x+=I-_),v.__size=x,v.__cache={},this}function m(v){const E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=48,E.storage=48):v.isMatrix4?(E.boundary=64,E.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),E}function p(v){const E=v.target;E.removeEventListener("dispose",p);const x=o.indexOf(E.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function g(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:h,dispose:g}}class um{constructor(t={}){const{canvas:e=$A(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const A=new Uint32Array(4),m=new Int32Array(4);let p=null,g=null;const v=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=mi,this.toneMappingExposure=1;const x=this;let I=!1,_=0,C=0,B=null,y=-1,M=null;const S=new me,w=new me;let D=null;const P=new J(0);let Q=0,F=e.width,G=e.height,N=1,H=null,K=null;const q=new me(0,0,F,G),rt=new me(0,0,F,G);let at=!1;const V=new Sc;let $=!1,ot=!1;const ct=new jt,xt=new jt,Dt=new L,Tt=new me,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let nt=!1;function ut(){return B===null?N:1}let U=n;function Rt(T,O){return e.getContext(T,O)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${mc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",yt,!1),U===null){const O="webgl2";if(U=Rt(O,T),U===null)throw Rt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let lt,It,mt,Gt,bt,R,b,W,tt,st,et,Bt,Et,_t,Xt,At,wt,Nt,kt,St,Kt,Wt,Ae,k;function gt(){lt=new g0(U),lt.init(),Wt=new em(U,lt),It=new h0(U,lt,t,Wt),mt=new jg(U,lt),It.reverseDepthBuffer&&f&&mt.buffers.depth.setReversed(!0),Gt=new E0(U),bt=new Qg,R=new tm(U,lt,mt,bt,It,Wt,Gt),b=new A0(x),W=new p0(x),tt=new If(U),Ae=new c0(U,tt),st=new m0(U,tt,Gt,Ae),et=new M0(U,st,tt,Gt),kt=new v0(U,It,R),At=new u0(bt),Bt=new Fg(x,b,W,lt,It,Ae,At),Et=new lm(x,bt),_t=new kg,Xt=new Wg(lt),Nt=new a0(x,b,W,mt,et,u,c),wt=new Kg(x,et,It),k=new hm(U,Gt,It,mt),St=new l0(U,lt,Gt),Kt=new x0(U,lt,Gt),Gt.programs=Bt.programs,x.capabilities=It,x.extensions=lt,x.properties=bt,x.renderLists=_t,x.shadowMap=wt,x.state=mt,x.info=Gt}gt();const Z=new am(x,U);this.xr=Z,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){const T=lt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=lt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(T){T!==void 0&&(N=T,this.setSize(F,G,!1))},this.getSize=function(T){return T.set(F,G)},this.setSize=function(T,O,X=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,G=O,e.width=Math.floor(T*N),e.height=Math.floor(O*N),X===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(F*N,G*N).floor()},this.setDrawingBufferSize=function(T,O,X){F=T,G=O,N=X,e.width=Math.floor(T*X),e.height=Math.floor(O*X),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(S)},this.getViewport=function(T){return T.copy(q)},this.setViewport=function(T,O,X,Y){T.isVector4?q.set(T.x,T.y,T.z,T.w):q.set(T,O,X,Y),mt.viewport(S.copy(q).multiplyScalar(N).round())},this.getScissor=function(T){return T.copy(rt)},this.setScissor=function(T,O,X,Y){T.isVector4?rt.set(T.x,T.y,T.z,T.w):rt.set(T,O,X,Y),mt.scissor(w.copy(rt).multiplyScalar(N).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(T){mt.setScissorTest(at=T)},this.setOpaqueSort=function(T){H=T},this.setTransparentSort=function(T){K=T},this.getClearColor=function(T){return T.copy(Nt.getClearColor())},this.setClearColor=function(){Nt.setClearColor.apply(Nt,arguments)},this.getClearAlpha=function(){return Nt.getClearAlpha()},this.setClearAlpha=function(){Nt.setClearAlpha.apply(Nt,arguments)},this.clear=function(T=!0,O=!0,X=!0){let Y=0;if(T){let z=!1;if(B!==null){const dt=B.texture.format;z=dt===yc||dt===_c||dt===Mc}if(z){const dt=B.texture.type,Mt=dt===Ne||dt===Fi||dt===er||dt===_s||dt===Ec||dt===vc,Pt=Nt.getClearColor(),Lt=Nt.getClearAlpha(),Vt=Pt.r,Yt=Pt.g,Ut=Pt.b;Mt?(A[0]=Vt,A[1]=Yt,A[2]=Ut,A[3]=Lt,U.clearBufferuiv(U.COLOR,0,A)):(m[0]=Vt,m[1]=Yt,m[2]=Ut,m[3]=Lt,U.clearBufferiv(U.COLOR,0,m))}else Y|=U.COLOR_BUFFER_BIT}O&&(Y|=U.DEPTH_BUFFER_BIT),X&&(Y|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),_t.dispose(),Xt.dispose(),bt.dispose(),b.dispose(),W.dispose(),et.dispose(),Ae.dispose(),k.dispose(),Bt.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",xe),Z.removeEventListener("sessionend",Le),fe.stop()};function it(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function Ct(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const T=Gt.autoReset,O=wt.enabled,X=wt.autoUpdate,Y=wt.needsUpdate,z=wt.type;gt(),Gt.autoReset=T,wt.enabled=O,wt.autoUpdate=X,wt.needsUpdate=Y,wt.type=z}function yt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function qt(T){const O=T.target;O.removeEventListener("dispose",qt),we(O)}function we(T){De(T),bt.remove(T)}function De(T){const O=bt.get(T).programs;O!==void 0&&(O.forEach(function(X){Bt.releaseProgram(X)}),T.isShaderMaterial&&Bt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,X,Y,z,dt){O===null&&(O=zt);const Mt=z.isMesh&&z.matrixWorld.determinant()<0,Pt=pr(T,O,X,Y,z);mt.setMaterial(Y,Mt);let Lt=X.index,Vt=1;if(Y.wireframe===!0){if(Lt=st.getWireframeAttribute(X),Lt===void 0)return;Vt=2}const Yt=X.drawRange,Ut=X.attributes.position;let ce=Yt.start*Vt,ve=(Yt.start+Yt.count)*Vt;dt!==null&&(ce=Math.max(ce,dt.start*Vt),ve=Math.min(ve,(dt.start+dt.count)*Vt)),Lt!==null?(ce=Math.max(ce,0),ve=Math.min(ve,Lt.count)):Ut!=null&&(ce=Math.max(ce,0),ve=Math.min(ve,Ut.count));const ye=ve-ce;if(ye<0||ye===1/0)return;Ae.setup(z,Y,Pt,X,Lt);let nn,de=St;if(Lt!==null&&(nn=tt.get(Lt),de=Kt,de.setIndex(nn)),z.isMesh)Y.wireframe===!0?(mt.setLineWidth(Y.wireframeLinewidth*ut()),de.setMode(U.LINES)):de.setMode(U.TRIANGLES);else if(z.isLine){let Ft=Y.linewidth;Ft===void 0&&(Ft=1),mt.setLineWidth(Ft*ut()),z.isLineSegments?de.setMode(U.LINES):z.isLineLoop?de.setMode(U.LINE_LOOP):de.setMode(U.LINE_STRIP)}else z.isPoints?de.setMode(U.POINTS):z.isSprite&&de.setMode(U.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)de.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))de.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Ft=z._multiDrawStarts,Gn=z._multiDrawCounts,pe=z._multiDrawCount,En=Lt?tt.get(Lt).bytesPerElement:1,Wi=bt.get(Y).currentProgram.getUniforms();for(let an=0;an<pe;an++)Wi.setValue(U,"_gl_DrawID",an),de.render(Ft[an]/En,Gn[an])}else if(z.isInstancedMesh)de.renderInstances(ce,ye,z.count);else if(X.isInstancedBufferGeometry){const Ft=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Gn=Math.min(X.instanceCount,Ft);de.renderInstances(ce,ye,Gn)}else de.render(ce,ye)};function j(T,O,X){T.transparent===!0&&T.side===Ze&&T.forceSinglePass===!1?(T.side=We,T.needsUpdate=!0,en(T,O,X),T.side=Ei,T.needsUpdate=!0,en(T,O,X),T.side=Ze):en(T,O,X)}this.compile=function(T,O,X=null){X===null&&(X=T),g=Xt.get(X),g.init(O),E.push(g),X.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),T!==X&&T.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(g.pushLight(z),z.castShadow&&g.pushShadow(z))}),g.setupLights();const Y=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const dt=z.material;if(dt)if(Array.isArray(dt))for(let Mt=0;Mt<dt.length;Mt++){const Pt=dt[Mt];j(Pt,X,z),Y.add(Pt)}else j(dt,X,z),Y.add(dt)}),E.pop(),g=null,Y},this.compileAsync=function(T,O,X=null){const Y=this.compile(T,O,X);return new Promise(z=>{function dt(){if(Y.forEach(function(Mt){bt.get(Mt).currentProgram.isReady()&&Y.delete(Mt)}),Y.size===0){z(T);return}setTimeout(dt,10)}lt.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let pt=null;function ft(T){pt&&pt(T)}function xe(){fe.stop()}function Le(){fe.start()}const fe=new su;fe.setAnimationLoop(ft),typeof self<"u"&&fe.setContext(self),this.setAnimationLoop=function(T){pt=T,Z.setAnimationLoop(T),T===null?fe.stop():fe.start()},Z.addEventListener("sessionstart",xe),Z.addEventListener("sessionend",Le),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(O),O=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,O,B),g=Xt.get(T,E.length),g.init(O),E.push(g),xt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),V.setFromProjectionMatrix(xt),ot=this.localClippingEnabled,$=At.init(this.clippingPlanes,ot),p=_t.get(T,v.length),p.init(),v.push(p),Z.enabled===!0&&Z.isPresenting===!0){const dt=x.xr.getDepthSensingMesh();dt!==null&&Ie(dt,O,-1/0,x.sortObjects)}Ie(T,O,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(H,K),nt=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,nt&&Nt.addToRenderList(p,T),this.info.render.frame++,$===!0&&At.beginShadows();const X=g.state.shadowsArray;wt.render(X,T,O),$===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const Y=p.opaque,z=p.transmissive;if(g.setupLights(),O.isArrayCamera){const dt=O.cameras;if(z.length>0)for(let Mt=0,Pt=dt.length;Mt<Pt;Mt++){const Lt=dt[Mt];bn(Y,z,T,Lt)}nt&&Nt.render(T);for(let Mt=0,Pt=dt.length;Mt<Pt;Mt++){const Lt=dt[Mt];tn(p,T,Lt,Lt.viewport)}}else z.length>0&&bn(Y,z,T,O),nt&&Nt.render(T),tn(p,T,O);B!==null&&(R.updateMultisampleRenderTarget(B),R.updateRenderTargetMipmap(B)),T.isScene===!0&&T.onAfterRender(x,T,O),Ae.resetDefaultState(),y=-1,M=null,E.pop(),E.length>0?(g=E[E.length-1],$===!0&&At.setGlobalState(x.clippingPlanes,g.state.camera)):g=null,v.pop(),v.length>0?p=v[v.length-1]:p=null};function Ie(T,O,X,Y){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)X=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||V.intersectsSprite(T)){Y&&Tt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(xt);const Mt=et.update(T),Pt=T.material;Pt.visible&&p.push(T,Mt,Pt,X,Tt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||V.intersectsObject(T))){const Mt=et.update(T),Pt=T.material;if(Y&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Tt.copy(T.boundingSphere.center)):(Mt.boundingSphere===null&&Mt.computeBoundingSphere(),Tt.copy(Mt.boundingSphere.center)),Tt.applyMatrix4(T.matrixWorld).applyMatrix4(xt)),Array.isArray(Pt)){const Lt=Mt.groups;for(let Vt=0,Yt=Lt.length;Vt<Yt;Vt++){const Ut=Lt[Vt],ce=Pt[Ut.materialIndex];ce&&ce.visible&&p.push(T,Mt,ce,X,Tt.z,Ut)}}else Pt.visible&&p.push(T,Mt,Pt,X,Tt.z,null)}}const dt=T.children;for(let Mt=0,Pt=dt.length;Mt<Pt;Mt++)Ie(dt[Mt],O,X,Y)}function tn(T,O,X,Y){const z=T.opaque,dt=T.transmissive,Mt=T.transparent;g.setupLightsView(X),$===!0&&At.setGlobalState(x.clippingPlanes,X),Y&&mt.viewport(S.copy(Y)),z.length>0&&Bn(z,O,X),dt.length>0&&Bn(dt,O,X),Mt.length>0&&Bn(Mt,O,X),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function bn(T,O,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[Y.id]===void 0&&(g.state.transmissionRenderTarget[Y.id]=new Qi(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?In:Ne,minFilter:Qn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ae.workingColorSpace}));const dt=g.state.transmissionRenderTarget[Y.id],Mt=Y.viewport||S;dt.setSize(Mt.z,Mt.w);const Pt=x.getRenderTarget();x.setRenderTarget(dt),x.getClearColor(P),Q=x.getClearAlpha(),Q<1&&x.setClearColor(16777215,.5),x.clear(),nt&&Nt.render(X);const Lt=x.toneMapping;x.toneMapping=mi;const Vt=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),g.setupLightsView(Y),$===!0&&At.setGlobalState(x.clippingPlanes,Y),Bn(T,X,Y),R.updateMultisampleRenderTarget(dt),R.updateRenderTargetMipmap(dt),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Yt=!1;for(let Ut=0,ce=O.length;Ut<ce;Ut++){const ve=O[Ut],ye=ve.object,nn=ve.geometry,de=ve.material,Ft=ve.group;if(de.side===Ze&&ye.layers.test(Y.layers)){const Gn=de.side;de.side=We,de.needsUpdate=!0,Tn(ye,X,Y,nn,de,Ft),de.side=Gn,de.needsUpdate=!0,Yt=!0}}Yt===!0&&(R.updateMultisampleRenderTarget(dt),R.updateRenderTargetMipmap(dt))}x.setRenderTarget(Pt),x.setClearColor(P,Q),Vt!==void 0&&(Y.viewport=Vt),x.toneMapping=Lt}function Bn(T,O,X){const Y=O.isScene===!0?O.overrideMaterial:null;for(let z=0,dt=T.length;z<dt;z++){const Mt=T[z],Pt=Mt.object,Lt=Mt.geometry,Vt=Y===null?Mt.material:Y,Yt=Mt.group;Pt.layers.test(X.layers)&&Tn(Pt,O,X,Lt,Vt,Yt)}}function Tn(T,O,X,Y,z,dt){T.onBeforeRender(x,O,X,Y,z,dt),T.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(x,O,X,Y,T,dt),z.transparent===!0&&z.side===Ze&&z.forceSinglePass===!1?(z.side=We,z.needsUpdate=!0,x.renderBufferDirect(X,O,Y,z,T,dt),z.side=Ei,z.needsUpdate=!0,x.renderBufferDirect(X,O,Y,z,T,dt),z.side=Ze):x.renderBufferDirect(X,O,Y,z,T,dt),T.onAfterRender(x,O,X,Y,z,dt)}function en(T,O,X){O.isScene!==!0&&(O=zt);const Y=bt.get(T),z=g.state.lights,dt=g.state.shadowsArray,Mt=z.state.version,Pt=Bt.getParameters(T,z.state,dt,O,X),Lt=Bt.getProgramCacheKey(Pt);let Vt=Y.programs;Y.environment=T.isMeshStandardMaterial?O.environment:null,Y.fog=O.fog,Y.envMap=(T.isMeshStandardMaterial?W:b).get(T.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",qt),Vt=new Map,Y.programs=Vt);let Yt=Vt.get(Lt);if(Yt!==void 0){if(Y.currentProgram===Yt&&Y.lightsStateVersion===Mt)return vi(T,Pt),Yt}else Pt.uniforms=Bt.getUniforms(T),T.onBeforeCompile(Pt,x),Yt=Bt.acquireProgram(Pt,Lt),Vt.set(Lt,Yt),Y.uniforms=Pt.uniforms;const Ut=Y.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ut.clippingPlanes=At.uniform),vi(T,Pt),Y.needsLights=mr(T),Y.lightsStateVersion=Mt,Y.needsLights&&(Ut.ambientLightColor.value=z.state.ambient,Ut.lightProbe.value=z.state.probe,Ut.directionalLights.value=z.state.directional,Ut.directionalLightShadows.value=z.state.directionalShadow,Ut.spotLights.value=z.state.spot,Ut.spotLightShadows.value=z.state.spotShadow,Ut.rectAreaLights.value=z.state.rectArea,Ut.ltc_1.value=z.state.rectAreaLTC1,Ut.ltc_2.value=z.state.rectAreaLTC2,Ut.pointLights.value=z.state.point,Ut.pointLightShadows.value=z.state.pointShadow,Ut.hemisphereLights.value=z.state.hemi,Ut.directionalShadowMap.value=z.state.directionalShadowMap,Ut.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ut.spotShadowMap.value=z.state.spotShadowMap,Ut.spotLightMatrix.value=z.state.spotLightMatrix,Ut.spotLightMap.value=z.state.spotLightMap,Ut.pointShadowMap.value=z.state.pointShadowMap,Ut.pointShadowMatrix.value=z.state.pointShadowMatrix),Y.currentProgram=Yt,Y.uniformsList=null,Yt}function Ts(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=io.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function vi(T,O){const X=bt.get(T);X.outputColorSpace=O.outputColorSpace,X.batching=O.batching,X.batchingColor=O.batchingColor,X.instancing=O.instancing,X.instancingColor=O.instancingColor,X.instancingMorph=O.instancingMorph,X.skinning=O.skinning,X.morphTargets=O.morphTargets,X.morphNormals=O.morphNormals,X.morphColors=O.morphColors,X.morphTargetsCount=O.morphTargetsCount,X.numClippingPlanes=O.numClippingPlanes,X.numIntersection=O.numClipIntersection,X.vertexAlphas=O.vertexAlphas,X.vertexTangents=O.vertexTangents,X.toneMapping=O.toneMapping}function pr(T,O,X,Y,z){O.isScene!==!0&&(O=zt),R.resetTextureUnits();const dt=O.fog,Mt=Y.isMeshStandardMaterial?O.environment:null,Pt=B===null?x.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:zi,Lt=(Y.isMeshStandardMaterial?W:b).get(Y.envMap||Mt),Vt=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Yt=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Ut=!!X.morphAttributes.position,ce=!!X.morphAttributes.normal,ve=!!X.morphAttributes.color;let ye=mi;Y.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ye=x.toneMapping);const nn=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,de=nn!==void 0?nn.length:0,Ft=bt.get(Y),Gn=g.state.lights;if($===!0&&(ot===!0||T!==M)){const dn=T===M&&Y.id===y;At.setState(Y,T,dn)}let pe=!1;Y.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Gn.state.version||Ft.outputColorSpace!==Pt||z.isBatchedMesh&&Ft.batching===!1||!z.isBatchedMesh&&Ft.batching===!0||z.isBatchedMesh&&Ft.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Ft.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Ft.instancing===!1||!z.isInstancedMesh&&Ft.instancing===!0||z.isSkinnedMesh&&Ft.skinning===!1||!z.isSkinnedMesh&&Ft.skinning===!0||z.isInstancedMesh&&Ft.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ft.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ft.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ft.instancingMorph===!1&&z.morphTexture!==null||Ft.envMap!==Lt||Y.fog===!0&&Ft.fog!==dt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==At.numPlanes||Ft.numIntersection!==At.numIntersection)||Ft.vertexAlphas!==Vt||Ft.vertexTangents!==Yt||Ft.morphTargets!==Ut||Ft.morphNormals!==ce||Ft.morphColors!==ve||Ft.toneMapping!==ye||Ft.morphTargetsCount!==de)&&(pe=!0):(pe=!0,Ft.__version=Y.version);let En=Ft.currentProgram;pe===!0&&(En=en(Y,O,z));let Wi=!1,an=!1,Rs=!1;const Ce=En.getUniforms(),Rn=Ft.uniforms;if(mt.useProgram(En.program)&&(Wi=!0,an=!0,Rs=!0),Y.id!==y&&(y=Y.id,an=!0),Wi||M!==T){mt.buffers.depth.getReversed()?(ct.copy(T.projectionMatrix),ef(ct),nf(ct),Ce.setValue(U,"projectionMatrix",ct)):Ce.setValue(U,"projectionMatrix",T.projectionMatrix),Ce.setValue(U,"viewMatrix",T.matrixWorldInverse);const si=Ce.map.cameraPosition;si!==void 0&&si.setValue(U,Dt.setFromMatrixPosition(T.matrixWorld)),It.logarithmicDepthBuffer&&Ce.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&Ce.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,an=!0,Rs=!0)}if(z.isSkinnedMesh){Ce.setOptional(U,z,"bindMatrix"),Ce.setOptional(U,z,"bindMatrixInverse");const dn=z.skeleton;dn&&(dn.boneTexture===null&&dn.computeBoneTexture(),Ce.setValue(U,"boneTexture",dn.boneTexture,R))}z.isBatchedMesh&&(Ce.setOptional(U,z,"batchingTexture"),Ce.setValue(U,"batchingTexture",z._matricesTexture,R),Ce.setOptional(U,z,"batchingIdTexture"),Ce.setValue(U,"batchingIdTexture",z._indirectTexture,R),Ce.setOptional(U,z,"batchingColorTexture"),z._colorsTexture!==null&&Ce.setValue(U,"batchingColorTexture",z._colorsTexture,R));const Ds=X.morphAttributes;if((Ds.position!==void 0||Ds.normal!==void 0||Ds.color!==void 0)&&kt.update(z,X,En),(an||Ft.receiveShadow!==z.receiveShadow)&&(Ft.receiveShadow=z.receiveShadow,Ce.setValue(U,"receiveShadow",z.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Rn.envMap.value=Lt,Rn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&O.environment!==null&&(Rn.envMapIntensity.value=O.environmentIntensity),an&&(Ce.setValue(U,"toneMappingExposure",x.toneMappingExposure),Ft.needsLights&&gr(Rn,Rs),dt&&Y.fog===!0&&Et.refreshFogUniforms(Rn,dt),Et.refreshMaterialUniforms(Rn,Y,N,G,g.state.transmissionRenderTarget[T.id]),io.upload(U,Ts(Ft),Rn,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(io.upload(U,Ts(Ft),Rn,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&Ce.setValue(U,"center",z.center),Ce.setValue(U,"modelViewMatrix",z.modelViewMatrix),Ce.setValue(U,"normalMatrix",z.normalMatrix),Ce.setValue(U,"modelMatrix",z.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){const dn=Y.uniformsGroups;for(let si=0,ri=dn.length;si<ri;si++){const qc=dn[si];k.update(qc,En),k.bind(qc,En)}}return En}function gr(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function mr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,O,X){bt.get(T.texture).__webglTexture=O,bt.get(T.depthTexture).__webglTexture=X;const Y=bt.get(T);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){const X=bt.get(T);X.__webglFramebuffer=O,X.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,X=0){B=T,_=O,C=X;let Y=!0,z=null,dt=!1,Mt=!1;if(T){const Lt=bt.get(T);if(Lt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(U.FRAMEBUFFER,null),Y=!1;else if(Lt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Lt.__hasExternalTextures)R.rebindTextures(T,bt.get(T.texture).__webglTexture,bt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ut=T.depthTexture;if(Lt.__boundDepthTexture!==Ut){if(Ut!==null&&bt.has(Ut)&&(T.width!==Ut.image.width||T.height!==Ut.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Vt=T.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Mt=!0);const Yt=bt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Yt[O])?z=Yt[O][X]:z=Yt[O],dt=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?z=bt.get(T).__webglMultisampledFramebuffer:Array.isArray(Yt)?z=Yt[X]:z=Yt,S.copy(T.viewport),w.copy(T.scissor),D=T.scissorTest}else S.copy(q).multiplyScalar(N).floor(),w.copy(rt).multiplyScalar(N).floor(),D=at;if(mt.bindFramebuffer(U.FRAMEBUFFER,z)&&Y&&mt.drawBuffers(T,z),mt.viewport(S),mt.scissor(w),mt.setScissorTest(D),dt){const Lt=bt.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+O,Lt.__webglTexture,X)}else if(Mt){const Lt=bt.get(T.texture),Vt=O||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,Lt.__webglTexture,X||0,Vt)}y=-1},this.readRenderTargetPixels=function(T,O,X,Y,z,dt,Mt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Pt=Pt[Mt]),Pt){mt.bindFramebuffer(U.FRAMEBUFFER,Pt);try{const Lt=T.texture,Vt=Lt.format,Yt=Lt.type;if(!It.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Yt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-Y&&X>=0&&X<=T.height-z&&U.readPixels(O,X,Y,z,Wt.convert(Vt),Wt.convert(Yt),dt)}finally{const Lt=B!==null?bt.get(B).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,O,X,Y,z,dt,Mt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=bt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Mt!==void 0&&(Pt=Pt[Mt]),Pt){const Lt=T.texture,Vt=Lt.format,Yt=Lt.type;if(!It.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Yt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-Y&&X>=0&&X<=T.height-z){mt.bindFramebuffer(U.FRAMEBUFFER,Pt);const Ut=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,Ut),U.bufferData(U.PIXEL_PACK_BUFFER,dt.byteLength,U.STREAM_READ),U.readPixels(O,X,Y,z,Wt.convert(Vt),Wt.convert(Yt),0);const ce=B!==null?bt.get(B).__webglFramebuffer:null;mt.bindFramebuffer(U.FRAMEBUFFER,ce);const ve=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await tf(U,ve,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,Ut),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,dt),U.deleteBuffer(Ut),U.deleteSync(ve),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,X=0){T.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);const Y=Math.pow(2,-X),z=Math.floor(T.image.width*Y),dt=Math.floor(T.image.height*Y),Mt=O!==null?O.x:0,Pt=O!==null?O.y:0;R.setTexture2D(T,0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Mt,Pt,z,dt),mt.unbindTexture()},this.copyTextureToTexture=function(T,O,X=null,Y=null,z=0){T.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,T=arguments[1],O=arguments[2],z=arguments[3]||0,X=null);let dt,Mt,Pt,Lt,Vt,Yt,Ut,ce,ve;const ye=T.isCompressedTexture?T.mipmaps[z]:T.image;X!==null?(dt=X.max.x-X.min.x,Mt=X.max.y-X.min.y,Pt=X.isBox3?X.max.z-X.min.z:1,Lt=X.min.x,Vt=X.min.y,Yt=X.isBox3?X.min.z:0):(dt=ye.width,Mt=ye.height,Pt=ye.depth||1,Lt=0,Vt=0,Yt=0),Y!==null?(Ut=Y.x,ce=Y.y,ve=Y.z):(Ut=0,ce=0,ve=0);const nn=Wt.convert(O.format),de=Wt.convert(O.type);let Ft;O.isData3DTexture?(R.setTexture3D(O,0),Ft=U.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Ft=U.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Ft=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,O.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,O.unpackAlignment);const Gn=U.getParameter(U.UNPACK_ROW_LENGTH),pe=U.getParameter(U.UNPACK_IMAGE_HEIGHT),En=U.getParameter(U.UNPACK_SKIP_PIXELS),Wi=U.getParameter(U.UNPACK_SKIP_ROWS),an=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,ye.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,ye.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Lt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Vt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Yt);const Rs=T.isDataArrayTexture||T.isData3DTexture,Ce=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Rn=bt.get(T),Ds=bt.get(O),dn=bt.get(Rn.__renderTarget),si=bt.get(Ds.__renderTarget);mt.bindFramebuffer(U.READ_FRAMEBUFFER,dn.__webglFramebuffer),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,si.__webglFramebuffer);for(let ri=0;ri<Pt;ri++)Rs&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.get(T).__webglTexture,z,Yt+ri),T.isDepthTexture?(Ce&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bt.get(O).__webglTexture,z,ve+ri),U.blitFramebuffer(Lt,Vt,dt,Mt,Ut,ce,dt,Mt,U.DEPTH_BUFFER_BIT,U.NEAREST)):Ce?U.copyTexSubImage3D(Ft,z,Ut,ce,ve+ri,Lt,Vt,dt,Mt):U.copyTexSubImage2D(Ft,z,Ut,ce,ve+ri,Lt,Vt,dt,Mt);mt.bindFramebuffer(U.READ_FRAMEBUFFER,null),mt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ce?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(Ft,z,Ut,ce,ve,dt,Mt,Pt,nn,de,ye.data):O.isCompressedArrayTexture?U.compressedTexSubImage3D(Ft,z,Ut,ce,ve,dt,Mt,Pt,nn,ye.data):U.texSubImage3D(Ft,z,Ut,ce,ve,dt,Mt,Pt,nn,de,ye):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,z,Ut,ce,dt,Mt,nn,de,ye.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,z,Ut,ce,ye.width,ye.height,nn,ye.data):U.texSubImage2D(U.TEXTURE_2D,z,Ut,ce,dt,Mt,nn,de,ye);U.pixelStorei(U.UNPACK_ROW_LENGTH,Gn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,pe),U.pixelStorei(U.UNPACK_SKIP_PIXELS,En),U.pixelStorei(U.UNPACK_SKIP_ROWS,Wi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,an),z===0&&O.generateMipmaps&&U.generateMipmap(Ft),mt.unbindTexture()},this.copyTextureToTexture3D=function(T,O,X=null,Y=null,z=0){return T.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,T=arguments[2],O=arguments[3],z=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,X,Y,z)},this.initRenderTarget=function(T){bt.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),mt.unbindTexture()},this.resetState=function(){_=0,C=0,B=null,mt.reset(),Ae.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return jn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}}class Bc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new J(t),this.near=e,this.far=n}clone(){return new Bc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class uu extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ge,this.environmentIntensity=1,this.environmentRotation=new Ge,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Tc extends ze{constructor(t=null,e=1,n=1,i,r,o,a,c,h=fn,l=fn,d,f){super(null,o,a,c,h,l,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Vl extends se{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const os=new jt,Wl=new jt,kr=[],ql=new Hi,Am=new jt,Qs=new Ot,Ns=new Vi;class oe extends Ot{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Am)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Hi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),ql.copy(t.boundingBox).applyMatrix4(os),this.boundingBox.union(ql)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,os),Ns.copy(t.boundingSphere).applyMatrix4(os),this.boundingSphere.union(Ns)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Qs.geometry=this.geometry,Qs.material=this.material,Qs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ns.copy(this.boundingSphere),Ns.applyMatrix4(n),t.ray.intersectsSphere(Ns)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,os),Wl.multiplyMatrices(n,os),Qs.matrixWorld=Wl,Qs.raycast(t,kr);for(let o=0,a=kr.length;o<a;o++){const c=kr[o];c.instanceId=r,c.object=this,e.push(c)}kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Vl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Tc(new Float32Array(i*this.count),i,this.count,di,je));const r=this.morphTexture.source.data.data;let o=0;for(let h=0;h<n.length;h++)o+=n[h];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Au extends ni{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new J(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const go=new L,mo=new L,Xl=new jt,ks=new Ic,Or=new Vi,ua=new L,Yl=new L;class fm extends Te{constructor(t=new ee,e=new Au){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)go.fromBufferAttribute(e,i-1),mo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=go.distanceTo(mo);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Or.copy(n.boundingSphere),Or.applyMatrix4(i),Or.radius+=r,t.ray.intersectsSphere(Or)===!1)return;Xl.copy(i).invert(),ks.copy(t.ray).applyMatrix4(Xl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,l=n.index,f=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),A=Math.min(l.count,o.start+o.count);for(let m=u,p=A-1;m<p;m+=h){const g=l.getX(m),v=l.getX(m+1),E=zr(this,t,ks,c,g,v);E&&e.push(E)}if(this.isLineLoop){const m=l.getX(A-1),p=l.getX(u),g=zr(this,t,ks,c,m,p);g&&e.push(g)}}else{const u=Math.max(0,o.start),A=Math.min(f.count,o.start+o.count);for(let m=u,p=A-1;m<p;m+=h){const g=zr(this,t,ks,c,m,m+1);g&&e.push(g)}if(this.isLineLoop){const m=zr(this,t,ks,c,A-1,u);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function zr(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(go.fromBufferAttribute(o,i),mo.fromBufferAttribute(o,r),e.distanceSqToSegment(go,mo,ua,Yl)>n)return;ua.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ua);if(!(c<t.near||c>t.far))return{distance:c,point:Yl.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Jl=new L,Kl=new L;class dm extends fm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Jl.fromBufferAttribute(e,i),Kl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Jl.distanceTo(Kl);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ro extends ni{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new J(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zl=new jt,ac=new Ic,Gr=new Vi,Hr=new L;class Rc extends Te{constructor(t=new ee,e=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;Zl.copy(i).invert(),ac.copy(t.ray).applyMatrix4(Zl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=n.index,d=n.attributes.position;if(h!==null){const f=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let A=f,m=u;A<m;A++){const p=h.getX(A);Hr.fromBufferAttribute(d,p),jl(Hr,p,c,i,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let A=f,m=u;A<m;A++)Hr.fromBufferAttribute(d,A),jl(Hr,A,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function jl(s,t,e,n,i,r,o){const a=ac.distanceSqToPoint(s);if(a<e){const c=new L;ac.closestPointToPoint(s,c),c.applyMatrix4(n);const h=i.ray.origin.distanceTo(c);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Do extends ze{constructor(t,e,n,i,r,o,a,c,h,l,d,f){super(null,o,a,c,h,l,i,r,d,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class pm extends Do{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Fn,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gm extends Do{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ui),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class ii extends ze{constructor(t,e,n,i,r,o,a,c,h){super(t,e,n,i,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),h=n[i]-o,h<0)a=i+1;else if(h>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const l=n[i],f=n[i+1]-l,u=(o-l)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new ht:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new L,i=[],r=[],o=[],a=new L,c=new jt;for(let u=0;u<=t;u++){const A=u/t;i[u]=this.getTangentAt(A,new L)}r[0]=new L,o[0]=new L;let h=Number.MAX_VALUE;const l=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);l<=h&&(h=l,n.set(1,0,0)),d<=h&&(h=d,n.set(0,1,0)),f<=h&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const A=Math.acos(ke(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,A))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(ke(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let A=1;A<=t;A++)r[A].applyMatrix4(c.makeRotationAxis(i[A],u*A)),o[A].crossVectors(i[A],r[A])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dc extends On{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ht){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=h-this.aY;c=f*l-u*d+this.aX,h=f*d+u*l+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class mm extends Dc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Lc(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){i(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,d){let f=(o-r)/h-(a-r)/(h+l)+(a-o)/l,u=(a-o)/l-(c-o)/(l+d)+(c-a)/d;f*=l,u*=l,i(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Vr=new L,Aa=new Lc,fa=new Lc,da=new Lc;class xm extends On{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new L){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=i[(a-1)%r]:(Vr.subVectors(i[0],i[1]).add(i[0]),h=Vr);const d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?l=i[(a+2)%r]:(Vr.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Vr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let A=Math.pow(h.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(f),u),p=Math.pow(f.distanceToSquared(l),u);m<1e-4&&(m=1),A<1e-4&&(A=m),p<1e-4&&(p=m),Aa.initNonuniformCatmullRom(h.x,d.x,f.x,l.x,A,m,p),fa.initNonuniformCatmullRom(h.y,d.y,f.y,l.y,A,m,p),da.initNonuniformCatmullRom(h.z,d.z,f.z,l.z,A,m,p)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(h.x,d.x,f.x,l.x,this.tension),fa.initCatmullRom(h.y,d.y,f.y,l.y,this.tension),da.initCatmullRom(h.z,d.z,f.z,l.z,this.tension));return n.set(Aa.calc(c),fa.calc(c),da.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new L().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function $l(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Em(s,t){const e=1-s;return e*e*t}function vm(s,t){return 2*(1-s)*s*t}function Mm(s,t){return s*s*t}function Zs(s,t,e,n){return Em(s,t)+vm(s,e)+Mm(s,n)}function _m(s,t){const e=1-s;return e*e*e*t}function ym(s,t){const e=1-s;return 3*e*e*s*t}function Cm(s,t){return 3*(1-s)*s*s*t}function wm(s,t){return s*s*s*t}function js(s,t,e,n,i){return _m(s,t)+ym(s,e)+Cm(s,n)+wm(s,i)}class fu extends On{constructor(t=new ht,e=new ht,n=new ht,i=new ht){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,i.x,r.x,o.x,a.x),js(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Im extends On{constructor(t=new L,e=new L,n=new L,i=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(js(t,i.x,r.x,o.x,a.x),js(t,i.y,r.y,o.y,a.y),js(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class du extends On{constructor(t=new ht,e=new ht){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ht){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ht){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sm extends On{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends On{constructor(t=new ht,e=new ht,n=new ht){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ht){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Zs(t,i.x,r.x,o.x),Zs(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bm extends On{constructor(t=new L,e=new L,n=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new L){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(Zs(t,i.x,r.x,o.x),Zs(t,i.y,r.y,o.y),Zs(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ht){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],h=i[o],l=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set($l(a,c.x,h.x,l.x,d.x),$l(a,c.y,h.y,l.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new ht().fromArray(i))}return this}}var cc=Object.freeze({__proto__:null,ArcCurve:mm,CatmullRomCurve3:xm,CubicBezierCurve:fu,CubicBezierCurve3:Im,EllipseCurve:Dc,LineCurve:du,LineCurve3:Sm,QuadraticBezierCurve:pu,QuadraticBezierCurve3:bm,SplineCurve:gu});class Bm extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){const l=c[h];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new cc[i.type]().fromJSON(i))}return this}}class lc extends Bm{constructor(t){super(),this.type="Path",this.currentPoint=new ht,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new du(this.currentPoint.clone(),new ht(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new pu(this.currentPoint.clone(),new ht(t,e),new ht(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new fu(this.currentPoint.clone(),new ht(t,e),new ht(n,i),new ht(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+h,e+l,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const h=new Dc(t,e,n,i,r,o,a,c);if(this.curves.length>0){const d=h.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(h);const l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Ar extends ee{constructor(t=[new ht(0,-.5),new ht(.5,0),new ht(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=ke(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],h=[],l=1/e,d=new L,f=new ht,u=new L,A=new L,m=new L;let p=0,g=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,u.x=g*1,u.y=-p,u.z=g*0,m.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:p=t[v+1].x-t[v].x,g=t[v+1].y-t[v].y,u.x=g*1,u.y=-p,u.z=g*0,A.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),c.push(u.x,u.y,u.z),m.copy(A)}for(let v=0;v<=e;v++){const E=n+v*l*i,x=Math.sin(E),I=Math.cos(E);for(let _=0;_<=t.length-1;_++){d.x=t[_].x*x,d.y=t[_].y,d.z=t[_].x*I,o.push(d.x,d.y,d.z),f.x=v/e,f.y=_/(t.length-1),a.push(f.x,f.y);const C=c[3*_+0]*x,B=c[3*_+1],y=c[3*_+0]*I;h.push(C,B,y)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){const x=E+v*t.length,I=x,_=x+t.length,C=x+t.length+1,B=x+1;r.push(I,_,B),r.push(C,B,_)}this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ar(t.points,t.segments,t.phiStart,t.phiLength)}}class Pc extends Ar{constructor(t=1,e=1,n=4,i=8){const r=new lc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Pc(t.radius,t.length,t.capSegments,t.radialSegments)}}class te extends ee{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const h=this;i=Math.floor(i),r=Math.floor(r);const l=[],d=[],f=[],u=[];let A=0;const m=[],p=n/2;let g=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(u,2));function v(){const x=new L,I=new L;let _=0;const C=(e-t)/n;for(let B=0;B<=r;B++){const y=[],M=B/r,S=M*(e-t)+t;for(let w=0;w<=i;w++){const D=w/i,P=D*c+a,Q=Math.sin(P),F=Math.cos(P);I.x=S*Q,I.y=-M*n+p,I.z=S*F,d.push(I.x,I.y,I.z),x.set(Q,C,F).normalize(),f.push(x.x,x.y,x.z),u.push(D,1-M),y.push(A++)}m.push(y)}for(let B=0;B<i;B++)for(let y=0;y<r;y++){const M=m[y][B],S=m[y+1][B],w=m[y+1][B+1],D=m[y][B+1];(t>0||y!==0)&&(l.push(M,S,D),_+=3),(e>0||y!==r-1)&&(l.push(S,w,D),_+=3)}h.addGroup(g,_,0),g+=_}function E(x){const I=A,_=new ht,C=new L;let B=0;const y=x===!0?t:e,M=x===!0?1:-1;for(let w=1;w<=i;w++)d.push(0,p*M,0),f.push(0,M,0),u.push(.5,.5),A++;const S=A;for(let w=0;w<=i;w++){const P=w/i*c+a,Q=Math.cos(P),F=Math.sin(P);C.x=y*F,C.y=p*M,C.z=y*Q,d.push(C.x,C.y,C.z),f.push(0,M,0),_.x=Q*.5+.5,_.y=F*.5*M+.5,u.push(_.x,_.y),A++}for(let w=0;w<i;w++){const D=I+w,P=S+w;x===!0?l.push(P,P+1,D):l.push(P+1,P,D),B+=3}h.addGroup(g,B,x===!0?1:2),g+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class sr extends te{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new sr(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Uc extends ee{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),h(n),l(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const E=new L,x=new L,I=new L;for(let _=0;_<e.length;_+=3)u(e[_+0],E),u(e[_+1],x),u(e[_+2],I),c(E,x,I,v)}function c(v,E,x,I){const _=I+1,C=[];for(let B=0;B<=_;B++){C[B]=[];const y=v.clone().lerp(x,B/_),M=E.clone().lerp(x,B/_),S=_-B;for(let w=0;w<=S;w++)w===0&&B===_?C[B][w]=y:C[B][w]=y.clone().lerp(M,w/S)}for(let B=0;B<_;B++)for(let y=0;y<2*(_-B)-1;y++){const M=Math.floor(y/2);y%2===0?(f(C[B][M+1]),f(C[B+1][M]),f(C[B][M])):(f(C[B][M+1]),f(C[B+1][M+1]),f(C[B+1][M]))}}function h(v){const E=new L;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(v),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function l(){const v=new L;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];const x=p(v)/2/Math.PI+.5,I=g(v)/Math.PI+.5;o.push(x,1-I)}A(),d()}function d(){for(let v=0;v<o.length;v+=6){const E=o[v+0],x=o[v+2],I=o[v+4],_=Math.max(E,x,I),C=Math.min(E,x,I);_>.9&&C<.1&&(E<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),I<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,E){const x=v*3;E.x=t[x+0],E.y=t[x+1],E.z=t[x+2]}function A(){const v=new L,E=new L,x=new L,I=new L,_=new ht,C=new ht,B=new ht;for(let y=0,M=0;y<r.length;y+=9,M+=6){v.set(r[y+0],r[y+1],r[y+2]),E.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),_.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),B.set(o[M+4],o[M+5]),I.copy(v).add(E).add(x).divideScalar(3);const S=p(I);m(_,M+0,v,S),m(C,M+2,E,S),m(B,M+4,x,S)}}function m(v,E,x,I){I<0&&v.x===1&&(o[E]=v.x-1),x.x===0&&x.z===0&&(o[E]=I/2/Math.PI+.5)}function p(v){return Math.atan2(v.z,-v.x)}function g(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Uc(t.vertices,t.indices,t.radius,t.details)}}class Bs extends lc{constructor(t){super(t),this.uuid=Gi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new lc().fromJSON(i))}return this}}const Tm={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=mu(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,h,l,d,f,u;if(n&&(r=Um(s,t,r,e)),s.length>80*e){a=h=s[0],c=l=s[1];for(let A=e;A<i;A+=e)d=s[A],f=s[A+1],d<a&&(a=d),f<c&&(c=f),d>h&&(h=d),f>l&&(l=f);u=Math.max(h-a,l-c),u=u!==0?32767/u:0}return rr(r,o,e,a,c,u,0),o}};function mu(s,t,e,n,i){let r,o;if(i===qm(s,t,e,n)>0)for(r=t;r<e;r+=n)o=th(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=th(r,s[r],s[r+1],o);return o&&Lo(o,o.next)&&(ar(o),o=o.next),o}function Ni(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Lo(e,e.next)||be(e.prev,e,e.next)===0)){if(ar(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function rr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Om(s,n,i,r);let a=s,c,h;for(;s.prev!==s.next;){if(c=s.prev,h=s.next,r?Dm(s,n,i,r):Rm(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(h.i/e|0),ar(s),s=h.next,a=h.next;continue}if(s=h,s===a){o?o===1?(s=Lm(Ni(s),t,e),rr(s,t,e,n,i,r,2)):o===2&&Pm(s,t,e,n,i,r):rr(Ni(s),t,e,n,i,r,1);break}}}function Rm(s){const t=s.prev,e=s,n=s.next;if(be(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,l=i<r?i<o?i:o:r<o?r:o,d=a<c?a<h?a:h:c<h?c:h,f=i>r?i>o?i:o:r>o?r:o,u=a>c?a>h?a:h:c>h?c:h;let A=n.next;for(;A!==t;){if(A.x>=l&&A.x<=f&&A.y>=d&&A.y<=u&&As(i,a,r,c,o,h,A.x,A.y)&&be(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function Dm(s,t,e,n){const i=s.prev,r=s,o=s.next;if(be(i,r,o)>=0)return!1;const a=i.x,c=r.x,h=o.x,l=i.y,d=r.y,f=o.y,u=a<c?a<h?a:h:c<h?c:h,A=l<d?l<f?l:f:d<f?d:f,m=a>c?a>h?a:h:c>h?c:h,p=l>d?l>f?l:f:d>f?d:f,g=hc(u,A,t,e,n),v=hc(m,p,t,e,n);let E=s.prevZ,x=s.nextZ;for(;E&&E.z>=g&&x&&x.z<=v;){if(E.x>=u&&E.x<=m&&E.y>=A&&E.y<=p&&E!==i&&E!==o&&As(a,l,c,d,h,f,E.x,E.y)&&be(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=u&&x.x<=m&&x.y>=A&&x.y<=p&&x!==i&&x!==o&&As(a,l,c,d,h,f,x.x,x.y)&&be(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=g;){if(E.x>=u&&E.x<=m&&E.y>=A&&E.y<=p&&E!==i&&E!==o&&As(a,l,c,d,h,f,E.x,E.y)&&be(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=v;){if(x.x>=u&&x.x<=m&&x.y>=A&&x.y<=p&&x!==i&&x!==o&&As(a,l,c,d,h,f,x.x,x.y)&&be(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Lm(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Lo(i,r)&&xu(i,n,n.next,r)&&or(i,r)&&or(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),ar(n),ar(n.next),n=s=r),n=n.next}while(n!==s);return Ni(n)}function Pm(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hm(o,a)){let c=Eu(o,a);o=Ni(o,o.next),c=Ni(c,c.next),rr(o,t,e,n,i,r,0),rr(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Um(s,t,e,n){const i=[];let r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,h=mu(s,a,c,n,!1),h===h.next&&(h.steiner=!0),i.push(Gm(h));for(i.sort(Fm),r=0;r<i.length;r++)e=Qm(i[r],e);return e}function Fm(s,t){return s.x-t.x}function Qm(s,t){const e=Nm(s,t);if(!e)return t;const n=Eu(e,s);return Ni(n,n.next),Ni(e,e.next)}function Nm(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,h=i.y;let l=1/0,d;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&As(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),or(e,s)&&(d<l||d===l&&(e.x>i.x||e.x===i.x&&km(i,e)))&&(i=e,l=d)),e=e.next;while(e!==a);return i}function km(s,t){return be(s.prev,s,t.prev)<0&&be(t.next,s,s.next)<0}function Om(s,t,e,n){let i=s;do i.z===0&&(i.z=hc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,zm(i)}function zm(s){let t,e,n,i,r,o,a,c,h=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,h*=2}while(o>1);return s}function hc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Gm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function As(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Hm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Vm(s,t)&&(or(s,t)&&or(t,s)&&Wm(s,t)&&(be(s.prev,s,t.prev)||be(s,t.prev,t))||Lo(s,t)&&be(s.prev,s,s.next)>0&&be(t.prev,t,t.next)>0)}function be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Lo(s,t){return s.x===t.x&&s.y===t.y}function xu(s,t,e,n){const i=qr(be(s,t,e)),r=qr(be(s,t,n)),o=qr(be(e,n,s)),a=qr(be(e,n,t));return!!(i!==r&&o!==a||i===0&&Wr(s,e,t)||r===0&&Wr(s,n,t)||o===0&&Wr(e,s,n)||a===0&&Wr(e,t,n))}function Wr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function qr(s){return s>0?1:s<0?-1:0}function Vm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&xu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function or(s,t){return be(s.prev,s,s.next)<0?be(s,t,s.next)>=0&&be(s,s.prev,t)>=0:be(s,t,s.prev)<0||be(s,s.next,t)<0}function Wm(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Eu(s,t){const e=new uc(s.i,s.x,s.y),n=new uc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function th(s,t,e,n){const i=new uc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ar(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function uc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class xi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return xi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];eh(t),nh(n,t);let o=t.length;e.forEach(eh);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,nh(n,e[c]);const a=Tm.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function eh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function nh(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class fr extends ee{constructor(t=new Bs([new ht(.5,.5),new ht(-.5,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const h=t[a];o(h)}this.setAttribute("position",new Ht(i,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function o(a){const c=[],h=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:u-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const g=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Xm;let E,x=!1,I,_,C,B;g&&(E=g.getSpacedPoints(l),x=!0,f=!1,I=g.computeFrenetFrames(l,!1),_=new L,C=new L,B=new L),f||(p=0,u=0,A=0,m=0);const y=a.extractPoints(h);let M=y.shape;const S=y.holes;if(!xi.isClockWise(M)){M=M.reverse();for(let nt=0,ut=S.length;nt<ut;nt++){const U=S[nt];xi.isClockWise(U)&&(S[nt]=U.reverse())}}const D=xi.triangulateShape(M,S),P=M;for(let nt=0,ut=S.length;nt<ut;nt++){const U=S[nt];M=M.concat(U)}function Q(nt,ut,U){return ut||console.error("THREE.ExtrudeGeometry: vec does not exist"),nt.clone().addScaledVector(ut,U)}const F=M.length,G=D.length;function N(nt,ut,U){let Rt,lt,It;const mt=nt.x-ut.x,Gt=nt.y-ut.y,bt=U.x-nt.x,R=U.y-nt.y,b=mt*mt+Gt*Gt,W=mt*R-Gt*bt;if(Math.abs(W)>Number.EPSILON){const tt=Math.sqrt(b),st=Math.sqrt(bt*bt+R*R),et=ut.x-Gt/tt,Bt=ut.y+mt/tt,Et=U.x-R/st,_t=U.y+bt/st,Xt=((Et-et)*R-(_t-Bt)*bt)/(mt*R-Gt*bt);Rt=et+mt*Xt-nt.x,lt=Bt+Gt*Xt-nt.y;const At=Rt*Rt+lt*lt;if(At<=2)return new ht(Rt,lt);It=Math.sqrt(At/2)}else{let tt=!1;mt>Number.EPSILON?bt>Number.EPSILON&&(tt=!0):mt<-Number.EPSILON?bt<-Number.EPSILON&&(tt=!0):Math.sign(Gt)===Math.sign(R)&&(tt=!0),tt?(Rt=-Gt,lt=mt,It=Math.sqrt(b)):(Rt=mt,lt=Gt,It=Math.sqrt(b/2))}return new ht(Rt/It,lt/It)}const H=[];for(let nt=0,ut=P.length,U=ut-1,Rt=nt+1;nt<ut;nt++,U++,Rt++)U===ut&&(U=0),Rt===ut&&(Rt=0),H[nt]=N(P[nt],P[U],P[Rt]);const K=[];let q,rt=H.concat();for(let nt=0,ut=S.length;nt<ut;nt++){const U=S[nt];q=[];for(let Rt=0,lt=U.length,It=lt-1,mt=Rt+1;Rt<lt;Rt++,It++,mt++)It===lt&&(It=0),mt===lt&&(mt=0),q[Rt]=N(U[Rt],U[It],U[mt]);K.push(q),rt=rt.concat(q)}for(let nt=0;nt<p;nt++){const ut=nt/p,U=u*Math.cos(ut*Math.PI/2),Rt=A*Math.sin(ut*Math.PI/2)+m;for(let lt=0,It=P.length;lt<It;lt++){const mt=Q(P[lt],H[lt],Rt);ct(mt.x,mt.y,-U)}for(let lt=0,It=S.length;lt<It;lt++){const mt=S[lt];q=K[lt];for(let Gt=0,bt=mt.length;Gt<bt;Gt++){const R=Q(mt[Gt],q[Gt],Rt);ct(R.x,R.y,-U)}}}const at=A+m;for(let nt=0;nt<F;nt++){const ut=f?Q(M[nt],rt[nt],at):M[nt];x?(C.copy(I.normals[0]).multiplyScalar(ut.x),_.copy(I.binormals[0]).multiplyScalar(ut.y),B.copy(E[0]).add(C).add(_),ct(B.x,B.y,B.z)):ct(ut.x,ut.y,0)}for(let nt=1;nt<=l;nt++)for(let ut=0;ut<F;ut++){const U=f?Q(M[ut],rt[ut],at):M[ut];x?(C.copy(I.normals[nt]).multiplyScalar(U.x),_.copy(I.binormals[nt]).multiplyScalar(U.y),B.copy(E[nt]).add(C).add(_),ct(B.x,B.y,B.z)):ct(U.x,U.y,d/l*nt)}for(let nt=p-1;nt>=0;nt--){const ut=nt/p,U=u*Math.cos(ut*Math.PI/2),Rt=A*Math.sin(ut*Math.PI/2)+m;for(let lt=0,It=P.length;lt<It;lt++){const mt=Q(P[lt],H[lt],Rt);ct(mt.x,mt.y,d+U)}for(let lt=0,It=S.length;lt<It;lt++){const mt=S[lt];q=K[lt];for(let Gt=0,bt=mt.length;Gt<bt;Gt++){const R=Q(mt[Gt],q[Gt],Rt);x?ct(R.x,R.y+E[l-1].y,E[l-1].x+U):ct(R.x,R.y,d+U)}}}V(),$();function V(){const nt=i.length/3;if(f){let ut=0,U=F*ut;for(let Rt=0;Rt<G;Rt++){const lt=D[Rt];xt(lt[2]+U,lt[1]+U,lt[0]+U)}ut=l+p*2,U=F*ut;for(let Rt=0;Rt<G;Rt++){const lt=D[Rt];xt(lt[0]+U,lt[1]+U,lt[2]+U)}}else{for(let ut=0;ut<G;ut++){const U=D[ut];xt(U[2],U[1],U[0])}for(let ut=0;ut<G;ut++){const U=D[ut];xt(U[0]+F*l,U[1]+F*l,U[2]+F*l)}}n.addGroup(nt,i.length/3-nt,0)}function $(){const nt=i.length/3;let ut=0;ot(P,ut),ut+=P.length;for(let U=0,Rt=S.length;U<Rt;U++){const lt=S[U];ot(lt,ut),ut+=lt.length}n.addGroup(nt,i.length/3-nt,1)}function ot(nt,ut){let U=nt.length;for(;--U>=0;){const Rt=U;let lt=U-1;lt<0&&(lt=nt.length-1);for(let It=0,mt=l+p*2;It<mt;It++){const Gt=F*It,bt=F*(It+1),R=ut+Rt+Gt,b=ut+lt+Gt,W=ut+lt+bt,tt=ut+Rt+bt;Dt(R,b,W,tt)}}}function ct(nt,ut,U){c.push(nt),c.push(ut),c.push(U)}function xt(nt,ut,U){Tt(nt),Tt(ut),Tt(U);const Rt=i.length/3,lt=v.generateTopUV(n,i,Rt-3,Rt-2,Rt-1);zt(lt[0]),zt(lt[1]),zt(lt[2])}function Dt(nt,ut,U,Rt){Tt(nt),Tt(ut),Tt(Rt),Tt(ut),Tt(U),Tt(Rt);const lt=i.length/3,It=v.generateSideWallUV(n,i,lt-6,lt-3,lt-2,lt-1);zt(It[0]),zt(It[1]),zt(It[3]),zt(It[1]),zt(It[2]),zt(It[3])}function Tt(nt){i.push(c[nt*3+0]),i.push(c[nt*3+1]),i.push(c[nt*3+2])}function zt(nt){r.push(nt.x),r.push(nt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ym(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new cc[i.type]().fromJSON(i)),new fr(n,t.options)}}const Xm={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[i*3],l=t[i*3+1];return[new ht(r,o),new ht(a,c),new ht(h,l)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],l=t[n*3+1],d=t[n*3+2],f=t[i*3],u=t[i*3+1],A=t[i*3+2],m=t[r*3],p=t[r*3+1],g=t[r*3+2];return Math.abs(a-l)<Math.abs(o-h)?[new ht(o,1-c),new ht(h,1-d),new ht(f,1-A),new ht(m,1-g)]:[new ht(a,1-c),new ht(l,1-d),new ht(u,1-A),new ht(p,1-g)]}};function Ym(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class gs extends Uc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new gs(t.radius,t.detail)}}class Fc extends ee{constructor(t=new Bs([new ht(0,.5),new ht(-.5,-.5),new ht(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let l=0;l<t.length;l++)h(t[l]),this.addGroup(a,c,l),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ht(i,3)),this.setAttribute("normal",new Ht(r,3)),this.setAttribute("uv",new Ht(o,2));function h(l){const d=i.length/3,f=l.extractPoints(e);let u=f.shape;const A=f.holes;xi.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,g=A.length;p<g;p++){const v=A[p];xi.isClockWise(v)===!0&&(A[p]=v.reverse())}const m=xi.triangulateShape(u,A);for(let p=0,g=A.length;p<g;p++){const v=A[p];u=u.concat(v)}for(let p=0,g=u.length;p<g;p++){const v=u[p];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let p=0,g=m.length;p<g;p++){const v=m[p],E=v[0]+d,x=v[1]+d,I=v[2]+d;n.push(E,x,I),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Jm(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Fc(n,t.curveSegments)}}function Jm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class _e extends ee{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let h=0;const l=[],d=new L,f=new L,u=[],A=[],m=[],p=[];for(let g=0;g<=n;g++){const v=[],E=g/n;let x=0;g===0&&o===0?x=.5/e:g===n&&c===Math.PI&&(x=-.5/e);for(let I=0;I<=e;I++){const _=I/e;d.x=-t*Math.cos(i+_*r)*Math.sin(o+E*a),d.y=t*Math.cos(o+E*a),d.z=t*Math.sin(i+_*r)*Math.sin(o+E*a),A.push(d.x,d.y,d.z),f.copy(d).normalize(),m.push(f.x,f.y,f.z),p.push(_+x,1-E),v.push(h++)}l.push(v)}for(let g=0;g<n;g++)for(let v=0;v<e;v++){const E=l[g][v+1],x=l[g][v],I=l[g+1][v],_=l[g+1][v+1];(g!==0||o>0)&&u.push(E,x,_),(g!==n-1||c<Math.PI)&&u.push(x,I,_)}this.setIndex(u),this.setAttribute("position",new Ht(A,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Is extends ee{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],h=[],l=new L,d=new L,f=new L;for(let u=0;u<=n;u++)for(let A=0;A<=i;A++){const m=A/i*r,p=u/n*Math.PI*2;d.x=(t+e*Math.cos(p))*Math.cos(m),d.y=(t+e*Math.cos(p))*Math.sin(m),d.z=e*Math.sin(p),a.push(d.x,d.y,d.z),l.x=t*Math.cos(m),l.y=t*Math.sin(m),f.subVectors(d,l).normalize(),c.push(f.x,f.y,f.z),h.push(A/i),h.push(u/n)}for(let u=1;u<=n;u++)for(let A=1;A<=i;A++){const m=(i+1)*u+A-1,p=(i+1)*(u-1)+A-1,g=(i+1)*(u-1)+A,v=(i+1)*u+A;o.push(m,p,v),o.push(p,g,v)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class cr extends ni{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new J(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Km extends ni{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new J(16777215),this.specular=new J(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class he extends ni{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new J(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new ht(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ge,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const ih={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Zm{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,r===!1&&i.onStart!==void 0&&i.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,d){return h.push(l,d),this},this.removeHandler=function(l){const d=h.indexOf(l);return d!==-1&&h.splice(d,2),this},this.getHandler=function(l){for(let d=0,f=h.length;d<f;d+=2){const u=h[d],A=h[d+1];if(u.global&&(u.lastIndex=0),u.test(l))return A}return null}}}const jm=new Zm;class Qc{constructor(t){this.manager=t!==void 0?t:jm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Qc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Yn={};class $m extends Error{constructor(t,e){super(t),this.response=e}}class pa extends Qc{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=ih.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Yn[t]!==void 0){Yn[t].push({onLoad:e,onProgress:n,onError:i});return}Yn[t]=[],Yn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const l=Yn[t],d=h.body.getReader(),f=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),u=f?parseInt(f):0,A=u!==0;let m=0;const p=new ReadableStream({start(g){v();function v(){d.read().then(({done:E,value:x})=>{if(E)g.close();else{m+=x.byteLength;const I=new ProgressEvent("progress",{lengthComputable:A,loaded:m,total:u});for(let _=0,C=l.length;_<C;_++){const B=l[_];B.onProgress&&B.onProgress(I)}g.enqueue(x),v()}},E=>{g.error(E)})}}});return new Response(p)}else throw new $m(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(l=>new DOMParser().parseFromString(l,a));case"json":return h.json();default:if(a===void 0)return h.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return h.arrayBuffer().then(A=>u.decode(A))}}}).then(h=>{ih.add(t,h);const l=Yn[t];delete Yn[t];for(let d=0,f=l.length;d<f;d++){const u=l[d];u.onLoad&&u.onLoad(h)}}).catch(h=>{const l=Yn[t];if(l===void 0)throw this.manager.itemError(t),h;delete Yn[t];for(let d=0,f=l.length;d<f;d++){const u=l[d];u.onError&&u.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Po extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new J(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class tx extends Po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new jt,sh=new L,rh=new L;class Nc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ht(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Sc,this._frameExtents=new ht(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;sh.setFromMatrixPosition(t.matrixWorld),e.position.copy(sh),rh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rh),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ex extends Nc{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Cs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class nx extends Po{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ex}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const oh=new jt,Os=new L,ma=new L;class ix extends Nc{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ht(4,2),this._viewportCount=6,this._viewports=[new me(2,1,1,1),new me(0,1,1,1),new me(3,1,1,1),new me(1,1,1,1),new me(3,0,1,1),new me(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Os.setFromMatrixPosition(t.matrixWorld),n.position.copy(Os),ma.copy(n.position),ma.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ma),n.updateMatrixWorld(),i.makeTranslation(-Os.x,-Os.y,-Os.z),oh.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(oh)}}class sx extends Po{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ix}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class rx extends Nc{constructor(){super(new ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ox extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new rx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:mc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=mc);class ax extends uu{constructor(){super();const t=new ie;t.deleteAttribute("uv");const e=new cr({side:We}),n=new cr,i=new sx(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Ot(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Ot(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Ot(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Ot(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const h=new Ot(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);const l=new Ot(t,n);l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),this.add(l);const d=new Ot(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const f=new Ot(t,as(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const u=new Ot(t,as(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const A=new Ot(t,as(17));A.position.set(14.904,12.198,-1.832),A.scale.set(.15,4.265,6.331),this.add(A);const m=new Ot(t,as(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);const p=new Ot(t,as(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const g=new Ot(t,as(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function as(s){const t=new qe;return t.color.setScalar(s),t}const cx=0,ki=1,vu=2,Mu=3,Dn=320;class lx{constructor(t,e){this.g=t;const n=t.nx*t.nz,i=new Int16Array(e,0,n);this.h=new Float32Array(n);for(let r=0;r<n;r++)this.h[r]=i[r]/100;this.kind=new Uint8Array(e,n*2,n)}H(t,e){const n=this.g;let i=(t-n.x0)/n.step,r=(e-n.z0)/n.step;i=i<0?0:i>n.nx-1.001?n.nx-1.001:i,r=r<0?0:r>n.nz-1.001?n.nz-1.001:r;const o=i|0,a=r|0,c=i-o,h=r-a,l=n.nx,d=this.h,f=a*l+o;return c+h<=1?d[f]+(d[f+1]-d[f])*c+(d[f+l]-d[f])*h:d[f+l+1]+(d[f+l]-d[f+l+1])*(1-c)+(d[f+1]-d[f+l+1])*(1-h)}kindAt(t,e){const n=this.g,i=Math.round((t-n.x0)/n.step),r=Math.round((e-n.z0)/n.step);return i<0||r<0||i>=n.nx||r>=n.nz?ki:this.kind[r*n.nx+i]}get bounds(){const t=this.g;return[t.x0,t.z0,t.x0+(t.nx-1)*t.step,t.z0+(t.nz-1)*t.step]}}const ah={[cx]:new J("#978b80"),[ki]:new J("#5e7476"),[vu]:new J("#86a63a"),[Mu]:new J("#a89c8c")},xo={uWet:{value:0},uTime:{value:0}},_u=new Tc(new Uint8Array([0,0,0,255]),1,1);_u.needsUpdate=!0;function hx(s){s.uniforms.uWet=xo.uWet,s.uniforms.uTime=xo.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
  diffuseColor.rgb = gc;`)}function ux(s){const t=new he({vertexColors:!0,map:s||_u});return t.onBeforeCompile=hx,t.customProgramCacheKey=()=>"ground-v3",t}class Ax{constructor(t){this.G=t,this.group=new Be,this.tiles=new Map,this.painter=null,this.res=[1024,192],this.maskNear=230,this.group.name="ground"}build(t,e,n,i){const r=this.G,o=r.g,a=n===0?o.step:o.step*4,c=Math.round(Dn/a)+1,h=o.x0+t*Dn,l=o.z0+e*Dn,d=[],f=[],u=[],A=[],m=[],p=new J;for(let _=0;_<c;_++)for(let C=0;C<c;C++){const B=h+C*a,y=l+_*a,M=r.H(B,y);d.push(B,M,y),u.push(C/(c-1),_/(c-1));const S=r.kindAt(B,y);p.copy(ah[S]??ah[0]),S===ki&&p.multiplyScalar(.8),f.push(p.r,p.g,p.b),A.push(S===vu?1:0,S===Mu?1:0,S===ki?1:0)}for(let _=0;_<c-1;_++)for(let C=0;C<c-1;C++){const B=_*c+C;m.push(B,B+c,B+1,B+1,B+c,B+c+1)}const g=[];for(let _=0;_<c;_++)g.push(_);for(let _=1;_<c;_++)g.push(_*c+c-1);for(let _=c-2;_>=0;_--)g.push((c-1)*c+_);for(let _=c-2;_>=0;_--)g.push(_*c);const v=d.length/3;for(const _ of g)d.push(d[_*3],d[_*3+1]-8,d[_*3+2]),f.push(f[_*3],f[_*3+1],f[_*3+2]),u.push(u[_*2],u[_*2+1]),A.push(A[_*3],A[_*3+1],A[_*3+2]);for(let _=0;_<g.length-1;_++){const C=g[_],B=g[_+1],y=v+_,M=v+_+1;m.push(C,B,y,B,M,y,C,y,B,B,y,M)}const E=new ee;E.setAttribute("position",new Ht(d,3)),E.setAttribute("color",new Ht(f,3)),E.setAttribute("uv",new Ht(u,2)),E.setAttribute("kw",new Ht(A,3)),E.setIndex(m),E.computeVertexNormals(),E.computeBoundingSphere();const x=this.painter?this.painter(h,l,Dn,i):null,I=new Ot(E,ux(x));return I.receiveShadow=!0,I.matrixAutoUpdate=!1,I.name=`ground_${t}_${e}_${n}`,{mesh:I,lod:n,mask:x,res:i,x0:h,z0:l}}freeMask(t){if(t.mask){const e=t.mask.image;t.mask.dispose(),e&&"width"in e&&(e.width=e.height=0),t.mask=null}}drop(t){this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),this.freeMask(t)}update(t,e,n,i,r=4){const o=this.G.g,a=Math.ceil((o.nx-1)*o.step/Dn),c=Math.ceil((o.nz-1)*o.step/Dn),h=new Map;for(let f=0;f<c;f++)for(let u=0;u<a;u++){const A=o.x0+(u+.5)*Dn,m=o.z0+(f+.5)*Dn,p=Math.max(0,Math.hypot(A-t,m-e)-Dn*.71);p<i&&h.set(`${u},${f}`,[p<n?0:1,p])}for(const[f,u]of this.tiles)h.has(f)||(this.drop(u),this.tiles.delete(f));const l=[...h].filter(([f,u])=>this.tiles.get(f)?.lod!==u[0]).sort((f,u)=>f[1][1]-u[1][1]);for(const[f,[u,A]]of l.slice(0,r)){const[m,p]=f.split(",").map(Number),g=this.tiles.get(f);g&&this.drop(g);const v=this.build(m,p,u,A<this.maskNear?this.res[0]:this.res[1]);this.group.add(v.mesh),this.tiles.set(f,v)}let d=0;if(this.painter)for(const[f,[,u]]of[...h].sort((A,m)=>A[1][1]-m[1][1])){const A=this.tiles.get(f);if(!A)continue;const m=u<this.maskNear?this.res[0]:u>this.maskNear+120?this.res[1]:A.res;if(m===A.res)continue;this.freeMask(A),A.mask=this.painter(A.x0,A.z0,Dn,m),A.res=m;const p=A.mesh.material;if(p.map=A.mask,p.needsUpdate=!1,++d>=Math.max(1,r>>1))break}return l.length+d}}const ch=2.3;function fx(s,t){const n=new Map,i=(o,a)=>o*100003+a;for(const o of s.ways){if(o.bridge)continue;let a=1e9,c=-1e9,h=1e9,l=-1e9;const d=o.pts;for(let u=0;u<d.length;u+=2)a=Math.min(a,d[u]),c=Math.max(c,d[u]),h=Math.min(h,d[u+1]),l=Math.max(l,d[u+1]);const f=o.width/2+ch+2;for(let u=Math.floor((a-f)/160);u<=Math.floor((c+f)/160);u++)for(let A=Math.floor((h-f)/160);A<=Math.floor((l+f)/160);A++){const m=i(u,A);let p=n.get(m);p||n.set(m,p=[]),p.push(o.i)}}const r=(o,a,c,h,l,d,f)=>{const u=a.pts,A=u.length/2;if(!a.hw){o.lineWidth=(a.width+2*c)*h,o.beginPath();for(let E=0;E<A;E++){const x=(u[2*E]-l)*h,I=(u[2*E+1]-d)*h;E?o.lineTo(x,I):o.moveTo(x,I)}o.stroke();return}const m=a.width/2,p=[],g=[],v=()=>{if(p.length>=4){o.beginPath(),o.moveTo(p[0],p[1]);for(let E=2;E<p.length;E+=2)o.lineTo(p[E],p[E+1]);for(let E=g.length-2;E>=0;E-=2)o.lineTo(g[E],g[E+1]);o.closePath(),o.fill()}p.length=0,g.length=0};for(let E=0;E<A;E++){const x=Math.max(0,E-1),I=Math.min(A-1,E+1);let _=u[2*I]-u[2*x],C=u[2*I+1]-u[2*x+1];const B=Math.hypot(_,C)||1;_/=B,C/=B;const y=a.hw[E]<m-.3;if(f&&y){v();continue}const M=(a.hw[E]+c)*h,S=(u[2*E]-l)*h,w=(u[2*E+1]-d)*h;p.push(S-C*M,w+_*M),g.push(S+C*M,w-_*M),(E===0||E===A-1)&&(o.beginPath(),o.arc(S,w,M,0,Math.PI*2),o.fill())}v()};return(o,a,c,h)=>{const l=document.createElement("canvas");l.width=l.height=h;const d=l.getContext("2d"),f=h/c;d.fillStyle="#000",d.fillRect(0,0,h,h),d.lineCap=d.lineJoin="round",d.globalCompositeOperation="lighter";const u=new Set,A=[];for(let p=Math.floor(o/160);p<=Math.floor((o+c)/160);p++)for(let g=Math.floor(a/160);g<=Math.floor((a+c)/160);g++)for(const v of n.get(i(p,g))||[])u.has(v)||(u.add(v),A.push(s.ways[v]));d.strokeStyle=d.fillStyle="#00ff00";for(const p of A)p.code>=2&&p.code<=6&&r(d,p,ch,f,o,a,!0);d.strokeStyle=d.fillStyle="#0000ff";for(const p of A)p.code===7&&r(d,p,0,f,o,a,!1);d.strokeStyle=d.fillStyle="#ff0000";for(const p of A)p.code!==7&&r(d,p,0,f,o,a,!1);const m=new ii(l);return m.flipY=!1,m.colorSpace=Cn,m.wrapS=m.wrapT=Fn,m.generateMipmaps=!0,m.minFilter=Qn,m.magFilter=un,m.anisotropy=h>=512?t:2,m}}const yu=new Set([1,2,3,4,5,6,7,9]);class dx{constructor(t,e){this.G=e,this.ways=[],this.nodes=[],this.grid=new Map,this.CELL=40,this.group=new Be,this.chunks=[],this.names=t.names,this.lamps=t.lamps;const n=new Map,i=(r,o)=>{const a=`${Math.round(r*2)},${Math.round(o*2)}`;let c=n.get(a);return c===void 0&&(c=this.nodes.length,n.set(a,c),this.nodes.push({id:c,x:r,z:o,ways:[]})),c};t.ways.forEach((r,o)=>{const a=r[5];let c=a;if(r[4]!==1&&!r[7]){c=[];for(let u=0;u+2<a.length;u+=2){const A=Math.hypot(a[u+2]-a[u],a[u+3]-a[u+1]),m=Math.max(1,Math.ceil(A/5));for(let p=0;p<m;p++)c.push(a[u]+(a[u+2]-a[u])*p/m,a[u+1]+(a[u+3]-a[u+1])*p/m)}c.push(a[a.length-2],a[a.length-1])}const h=new Float32Array(c),l=h.length/2,d=new Float32Array(l);for(let u=1;u<l;u++)d[u]=d[u-1]+Math.hypot(h[2*u]-h[2*u-2],h[2*u+1]-h[2*u-1]);const f={i:o,code:r[0],width:r[1],lanes:r[2],oneway:r[3]===1,bridge:r[4]===1,pts:h,ys:r[6]?new Float32Array(r[6]):null,hw:r[7]?new Float32Array(r[7]):null,len:d[l-1],cum:d,name:t.names[o],a:0,b:0};f.a=i(h[0],h[1]),f.b=i(h[2*l-2],h[2*l-1]),this.nodes[f.a].ways.push({w:o,end:0}),this.nodes[f.b].ways.push({w:o,end:1}),this.ways.push(f);for(let u=0;u<l-1;u++){const A=(h[2*u]+h[2*u+2])/2,m=(h[2*u+1]+h[2*u+3])/2,p=this.cellKey(A,m);let g=this.grid.get(p);g||this.grid.set(p,g=[]),g.push(o,u)}}),this.asphalt=new he({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),this.buildMeshes()}cellKey(t,e){return Math.floor(t/this.CELL)*100003+Math.floor(e/this.CELL)}halfAt(t,e,n=0){return t.hw?t.hw[e]+(t.hw[Math.min(e+1,t.hw.length-1)]-t.hw[e])*n:t.width/2}yAt(t,e){return t.ys?t.ys[e]:this.G.H(t.pts[2*e],t.pts[2*e+1])}nearest(t,e,n=20,i,r){let o=null;const a=Math.ceil(n/this.CELL),c=Math.floor(t/this.CELL),h=Math.floor(e/this.CELL);for(let l=-a;l<=a;l++)for(let d=-a;d<=a;d++){const f=this.grid.get((c+l)*100003+(h+d));if(f)for(let u=0;u<f.length;u+=2){const A=this.ways[f[u]],m=f[u+1];if(i&&!i(A))continue;const p=A.pts[2*m],g=A.pts[2*m+1],v=A.pts[2*m+2]-p,E=A.pts[2*m+3]-g,x=v*v+E*E||1e-6,I=Math.max(0,Math.min(1,((t-p)*v+(e-g)*E)/x)),_=p+v*I,C=g+E*I;let B=Math.hypot(t-_,e-C);const y=this.yAt(A,m)*(1-I)+this.yAt(A,m+1)*I;if(!(r!==void 0&&Math.abs(y-r)>4)&&(r!==void 0&&(B+=Math.abs(y-r)*.5),B<n&&(!o||B<o.d))){const M=Math.sqrt(x);o={w:A,k:m,t:I,d:B,px:_,pz:C,y,dx:v/M,dz:E/M}}}}return o}deckAt(t,e,n){const i=this.nearest(t,e,14,r=>r.bridge,n);return!i||i.d>i.w.width/2+1.2?null:i.y}buildMeshes(){const e=new Map,n=(m,p)=>{const g=`${Math.floor(m/500)},${Math.floor(p/500)}`;let v=e.get(g);return v||e.set(g,v={road:[[],[]],walk:[[],[]],mark:[[],[]],deck:[[],[]]}),v};new J,new J("#b7aa9c");const i=new J("#f2ead8");new J("#f2ead8");const r=new J("#8f877b"),o=new J("#6f6a64"),a=(m,p,g,v,E,x)=>{m[0].push(...p,...g,...v,...g,...E,...v);for(let I=0;I<6;I++)m[1].push(x.r,x.g,x.b)},c=(m,p,g,v,E,x,I=0,_=1/0,C=0,B=0)=>{const y=m.width/2,M=m.pts.length/2,S=m.pts,w=D=>{const P=Math.max(0,D-1),Q=Math.min(M-1,D+1),F=S[2*Q]-S[2*P],G=S[2*Q+1]-S[2*P+1],N=Math.hypot(F,G)||1;return[-G/N,F/N]};for(let D=0;D<M-1;D++){const P=m.cum[D],Q=m.cum[D+1];if(Q<I||P>_||C>0&&Math.floor((P+Q)/2/C)%2===1)continue;const F=Math.max(0,(I-P)/(Q-P||1)),G=Math.min(1,(_-P)/(Q-P||1)),N=[S[2*D]+(S[2*D+2]-S[2*D])*F,S[2*D+1]+(S[2*D+3]-S[2*D+1])*F],H=[S[2*D]+(S[2*D+2]-S[2*D])*G,S[2*D+1]+(S[2*D+3]-S[2*D+1])*G],K=w(D),q=w(D+1),rt=m.ys?this.yAt(m,D)*(1-F)+this.yAt(m,D+1)*F:null,at=m.ys?this.yAt(m,D)*(1-G)+this.yAt(m,D+1)*G:null,V=(Tt,zt,nt,ut)=>{const U=Tt[0]+zt[0]*nt,Rt=Tt[1]+zt[1]*nt;return[U,(ut??this.G.H(U,Rt))+v,Rt]},$=n(N[0],N[1]);let ot=p,ct=p,xt=g,Dt=g;if(m.hw&&B){const Tt=m.hw[D]+(m.hw[D+1]-m.hw[D])*F,zt=m.hw[D]+(m.hw[D+1]-m.hw[D])*G;if(B===1)ot*=Tt/y,ct*=zt/y,xt*=Tt/y,Dt*=zt/y;else if(Math.min(Tt,zt)<y-.3)continue}a($[x],V(N,K,ot-xt/2,rt),V(N,K,ot+xt/2,rt),V(H,q,ct-Dt/2,at),V(H,q,ct+Dt/2,at),E)}},h=m=>{const p=this.nodes[m].ways.filter(g=>this.ways[g.w].code!==8);return p.length<3?0:Math.max(...p.map(g=>this.ways[g.w].width/2))+3.5},l=new J("#56575c");for(const m of this.ways){const p=m.width/2;if(m.bridge&&(c(m,0,m.width+1.6,.02,r,"deck"),this.bridgeSides(m,n,o),c(m,0,m.width,.06,l,"road")),m.code>6&&m.code!==9)continue;const g=h(m.a),v=m.len-h(m.b);if(v-g<6)continue;const E=m.bridge?.09:.06;if(!m.oneway&&m.lanes>=2&&m.width>=5.5&&c(m,0,.16,E,i,"mark",g,v,m.code<=3?0:4,1),m.code<=3&&(c(m,-(p-.3),.14,E,i,"mark",g,v,0,2),c(m,p-.3,.14,E,i,"mark",g,v,0,2)),m.lanes>=3||m.oneway&&m.lanes>=2){const x=m.width/m.lanes;for(let I=1;I<m.lanes;I++){const _=-p+I*x;Math.abs(_)<.3&&!m.oneway||c(m,_,.13,E,i,"mark",g,v,4,1)}}}const d=(m,p,g,v=!1)=>{if(!m[0].length)return null;const E=new ee;E.setAttribute("position",new Ht(m[0],3)),E.setAttribute("color",new Ht(m[1],3)),E.computeVertexNormals(),E.computeBoundingSphere();const x=new Ot(E,p);return x.renderOrder=g,x.receiveShadow=!0,x.castShadow=v,x.matrixAutoUpdate=!1,x},f=new he({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),u=new he({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),A=new he({vertexColors:!0,side:Ze});this.roadMat=this.asphalt,this.markMat=u,this.walkMat=f;for(const[m,p]of e){const[g,v]=m.split(",").map(Number),E=new Be;E.name=`roads_${m}`;for(const x of[d(p.road,this.asphalt,2),d(p.mark,u,3),d(p.deck,A,0,!0)])x&&E.add(x);this.group.add(E),this.chunks.push({mesh:E,cx:(g+.5)*500,cz:(v+.5)*500})}}bridgeSides(t,e,n){const i=t.pts.length/2,r=t.pts,o=t.width/2+.8;for(let a=0;a<i-1;a++){const c=r[2*a+2]-r[2*a],h=r[2*a+3]-r[2*a+1],l=Math.hypot(c,h)||1,d=-h/l,f=c/l,u=this.yAt(t,a),A=this.yAt(t,a+1),m=e(r[2*a],r[2*a+1]).deck;for(const p of[-1,1]){const g=r[2*a]+d*o*p,v=r[2*a+1]+f*o*p,E=r[2*a+2]+d*o*p,x=r[2*a+3]+f*o*p,I=[[g,u-1,v],[E,A-1,x],[g,u+1,v],[E,A+1,x]];m[0].push(...I[0],...I[1],...I[2],...I[1],...I[3],...I[2]);for(let _=0;_<6;_++)m[1].push(n.r,n.g,n.b)}if(Math.floor(t.cum[a]/45)!==Math.floor(t.cum[a+1]/45)){const p=this.G.H(r[2*a],r[2*a+1]),g=u-1,v=Math.min(p,0)-3;if(g-v<2.5)continue;const E=1.4,x=r[2*a],I=r[2*a+1],_=[[-E,-E],[E,-E],[E,E],[-E,E]].map(([C,B])=>[x+d*C*(t.width/4)+c/l*B,I+f*C*(t.width/4)+h/l*B]);for(let C=0;C<4;C++){const B=_[C],y=_[(C+1)%4];m[0].push(B[0],v,B[1],y[0],v,y[1],B[0],g,B[1],y[0],v,y[1],y[0],g,y[1],B[0],g,B[1]);for(let M=0;M<6;M++)m[1].push(n.r*.9,n.g*.9,n.b*.9)}}}}update(t,e,n){for(const i of this.chunks)i.mesh.visible=Math.hypot(i.cx-t,i.cz-e)<n+360}isJunction(t){return t.ways.filter(e=>yu.has(this.ways[e.w].code)).length>=3}}class px{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(t){if(!this.workers[t]){const e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){const n=this.workersResolve[t];if(n&&n(e),this.queue.length){const{resolve:i,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=i,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{const i=this._getIdleWorker();i!==-1?(this._initWorker(i),this.workerStatus|=1<<i,this.workersResolve[i]=n,this.workers[i].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const gx=0,lh=2,mx=1,hh=2,xx=0,Ex=1,vx=10,Mx=0,Cu=9,wu=15,Iu=16,Su=22,bu=37,Bu=43,Tu=76,Ru=83,Du=97,Lu=100,Pu=103,Uu=109,Fu=165,Qu=166,kc=1000066e3;class _x{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}}class zs{constructor(t,e,n,i){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=i,this._offset=0}_nextUint8(){const t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){const t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){const t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){const t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){const t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){const e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e){e===void 0&&(e=0);const n=this._offset;let i=0;for(;this._dataView.getUint8(this._offset)!==e&&i<t;)i++,this._offset++;return i<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,i)}}const Xe=[171,75,84,88,32,50,48,187,13,10,26,10];function uh(s){return new TextDecoder().decode(s)}function yx(s){const t=new Uint8Array(s.buffer,s.byteOffset,Xe.length);if(t[0]!==Xe[0]||t[1]!==Xe[1]||t[2]!==Xe[2]||t[3]!==Xe[3]||t[4]!==Xe[4]||t[5]!==Xe[5]||t[6]!==Xe[6]||t[7]!==Xe[7]||t[8]!==Xe[8]||t[9]!==Xe[9]||t[10]!==Xe[10]||t[11]!==Xe[11])throw new Error("Missing KTX 2.0 identifier.");const e=new _x,n=17*Uint32Array.BYTES_PER_ELEMENT,i=new zs(s,Xe.length,n,!0);e.vkFormat=i._nextUint32(),e.typeSize=i._nextUint32(),e.pixelWidth=i._nextUint32(),e.pixelHeight=i._nextUint32(),e.pixelDepth=i._nextUint32(),e.layerCount=i._nextUint32(),e.faceCount=i._nextUint32();const r=i._nextUint32();e.supercompressionScheme=i._nextUint32();const o=i._nextUint32(),a=i._nextUint32(),c=i._nextUint32(),h=i._nextUint32(),l=i._nextUint64(),d=i._nextUint64(),f=new zs(s,Xe.length+n,3*r*8,!0);for(let G=0;G<r;G++)e.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});const u=new zs(s,o,a,!0),A={vendorId:u._skip(4)._nextUint16(),descriptorType:u._nextUint16(),versionNumber:u._nextUint16(),descriptorBlockSize:u._nextUint16(),colorModel:u._nextUint8(),colorPrimaries:u._nextUint8(),transferFunction:u._nextUint8(),flags:u._nextUint8(),texelBlockDimension:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],bytesPlane:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],samples:[]},m=(A.descriptorBlockSize/4-6)/4;for(let G=0;G<m;G++){const N={bitOffset:u._nextUint16(),bitLength:u._nextUint8(),channelType:u._nextUint8(),samplePosition:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&N.channelType?(N.sampleLower=u._nextInt32(),N.sampleUpper=u._nextInt32()):(N.sampleLower=u._nextUint32(),N.sampleUpper=u._nextUint32()),A.samples[G]=N}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(A);const p=new zs(s,c,h,!0);for(;p._offset<h;){const G=p._nextUint32(),N=p._scan(G),H=uh(N);if(e.keyValue[H]=p._nextUint8Array(G-N.byteLength-1),H.match(/^ktx/i)){const K=uh(e.keyValue[H]);e.keyValue[H]=K.substring(0,K.lastIndexOf("\0"))}p._skip(G%4?4-G%4:0)}if(d<=0)return e;const g=new zs(s,l,d,!0),v=g._nextUint16(),E=g._nextUint16(),x=g._nextUint32(),I=g._nextUint32(),_=g._nextUint32(),C=g._nextUint32(),B=[];for(let G=0;G<r;G++)B.push({imageFlags:g._nextUint32(),rgbSliceByteOffset:g._nextUint32(),rgbSliceByteLength:g._nextUint32(),alphaSliceByteOffset:g._nextUint32(),alphaSliceByteLength:g._nextUint32()});const y=l+g._offset,M=y+x,S=M+I,w=S+_,D=new Uint8Array(s.buffer,s.byteOffset+y,x),P=new Uint8Array(s.buffer,s.byteOffset+M,I),Q=new Uint8Array(s.buffer,s.byteOffset+S,_),F=new Uint8Array(s.buffer,s.byteOffset+w,C);return e.globalData={endpointCount:v,selectorCount:E,imageDescs:B,endpointsData:D,selectorsData:P,tablesData:Q,extendedData:F},e}let xa,Kn,Ac;const Ea={env:{emscripten_notify_memory_growth:function(s){Ac=new Uint8Array(Kn.exports.memory.buffer)}}};let Cx=class{init(){return xa||(xa=typeof fetch<"u"?fetch("data:application/wasm;base64,"+Ah).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,Ea)).then(this._init):WebAssembly.instantiate(Buffer.from(Ah,"base64"),Ea).then(this._init),xa)}_init(t){Kn=t.instance,Ea.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!Kn)throw new Error("ZSTDDecoder: Await .init() before decoding.");const n=t.byteLength,i=Kn.exports.malloc(n);Ac.set(t,i),e=e||Number(Kn.exports.ZSTD_findDecompressedSize(i,n));const r=Kn.exports.malloc(e),o=Kn.exports.ZSTD_decompress(r,e,i,n),a=Ac.slice(r,r+o);return Kn.exports.free(i),Kn.exports.free(r),a}};const Ah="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdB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IAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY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wOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",wx="display-p3",Ix="display-p3-linear",va=new WeakMap;let Ma=0,_a;class xn extends Qc{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new px,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){const t=new pa(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);const e=t.loadAsync("basis_transcoder.js"),n=new pa(this.manager);n.setPath(this.transcoderPath),n.setResponseType("arraybuffer"),n.setWithCredentials(this.withCredentials);const i=n.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([e,i]).then(([r,o])=>{const a=xn.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(xn.EngineFormat),"let _EngineType = "+JSON.stringify(xn.EngineType),"let _TranscoderFormat = "+JSON.stringify(xn.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(xn.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{const h=new Worker(this.workerSourceURL),l=this.transcoderBinary.slice(0);return h.postMessage({type:"init",config:this.workerConfig,transcoderBinary:l},[l]),h})}),Ma>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Ma++}return this.transcoderPending}load(t,e,n,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const r=new pa(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(t,o=>{this.parse(o,e,i)},n,i)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(va.has(t))return va.get(t).promise.then(e).catch(n);this._createTexture(t).then(i=>e?e(i):null).catch(n)}_createTextureFrom(t,e){const{type:n,error:i,data:{faces:r,width:o,height:a,format:c,type:h,dfdFlags:l}}=t;if(n==="error")return Promise.reject(i);let d;if(e.faceCount===6)d=new gm(r,c,h);else{const f=r[0].mipmaps;d=e.layerCount>1?new pm(f,o,a,e.layerCount,c,h):new Do(f,o,a,c,h)}return d.minFilter=r[0].mipmaps.length===1?un:Qn,d.magFilter=un,d.generateMipmaps=!1,d.needsUpdate=!0,d.colorSpace=Nu(e),d.premultiplyAlpha=!!(l&mx),d}async _createTexture(t,e={}){const n=yx(new Uint8Array(t)),i=n.vkFormat===kc&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===Mx||i&&!this.workerConfig.astcHDRSupported))return bx(n);const o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,n));return va.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Ma--,this}}xn.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};xn.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};xn.EngineFormat={RGBAFormat:Oe,RGBA_ASTC_4x4_Format:nr,RGB_BPTC_UNSIGNED_Format:Ao,RGBA_BPTC_Format:Ys,RGBA_ETC2_EAC_Format:uo,RGBA_PVRTC_4BPPV1_Format:co,RGBA_S3TC_DXT5_Format:Xs,RGB_ETC1_Format:lo,RGB_ETC2_Format:ho,RGB_PVRTC_4BPPV1_Format:ao,RGBA_S3TC_DXT1_Format:qs};xn.EngineType={UnsignedByteType:Ne,HalfFloatType:In,FloatType:je};xn.BasisWorker=function(){let s,t,e;const n=_EngineFormat,i=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(A){const m=A.data;switch(m.type){case"init":s=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{const{faces:p,buffers:g,width:v,height:E,hasAlpha:x,format:I,type:_,dfdFlags:C}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:p,width:v,height:E,hasAlpha:x,format:I,type:_,dfdFlags:C}},g)}catch(p){console.error(p),self.postMessage({type:"error",id:m.id,error:p.message})}});break}});function a(A){t=new Promise(m=>{e={wasmBinary:A,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(A){const m=new e.KTX2File(new Uint8Array(A));function p(){m.close(),m.delete()}if(!m.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let g;if(m.isUASTC())g=o.UASTC;else if(m.isETC1S())g=o.ETC1S;else if(m.isHDR())g=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const v=m.getWidth(),E=m.getHeight(),x=m.getLayers()||1,I=m.getLevels(),_=m.getFaces(),C=m.getHasAlpha(),B=m.getDFDFlags(),{transcoderFormat:y,engineFormat:M,engineType:S}=d(g,v,E,C);if(!v||!E||!I)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");const w=[],D=[];for(let P=0;P<_;P++){const Q=[];for(let F=0;F<I;F++){const G=[];let N,H;for(let q=0;q<x;q++){const rt=m.getImageLevelInfo(F,q,P);P===0&&F===0&&q===0&&(rt.origWidth%4!==0||rt.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),I>1?(N=rt.origWidth,H=rt.origHeight):(N=rt.width,H=rt.height);let at=new Uint8Array(m.getImageTranscodedSizeInBytes(F,q,0,y));const V=m.transcodeImage(at,F,q,P,y,0,-1,-1);if(S===i.HalfFloatType&&(at=new Uint16Array(at.buffer,at.byteOffset,at.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!V)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");G.push(at)}const K=u(G);Q.push({data:K,width:N,height:H}),D.push(K.buffer)}w.push({mipmaps:Q,width:v,height:E,format:M,type:S})}return p(),{faces:w,buffers:D,width:v,height:E,hasAlpha:C,dfdFlags:B,format:M,type:S}}const h=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],l={[o.ETC1S]:h.filter(A=>A.basisFormat.includes(o.ETC1S)).sort((A,m)=>A.priorityUASTC-m.priorityUASTC),[o.UASTC]:h.filter(A=>A.basisFormat.includes(o.UASTC)).sort((A,m)=>A.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:h.filter(A=>A.basisFormat.includes(o.UASTC_HDR)).sort((A,m)=>A.priorityHDR-m.priorityHDR)};function d(A,m,p,g){const v=l[A];for(let E=0;E<v.length;E++){const x=v[E];if(x.if&&!s[x.if]||!x.basisFormat.includes(A)||g&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(f(m)&&f(p)))continue;const I=x.transcoderFormat[g?1:0],_=x.engineFormat[g?1:0],C=x.engineType[0];return{transcoderFormat:I,engineFormat:_,engineType:C}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(A){return A<=2?!0:(A&A-1)===0&&A!==0}function u(A){if(A.length===1)return A[0];let m=0;for(let v=0;v<A.length;v++){const E=A[v];m+=E.byteLength}const p=new Uint8Array(m);let g=0;for(let v=0;v<A.length;v++){const E=A[v];p.set(E,g),g+=E.byteLength}return p}};const Sx=new Set([Oe,Pi,di]),ya={[Uu]:Oe,[Du]:Oe,[bu]:Oe,[Bu]:Oe,[Pu]:Pi,[Ru]:Pi,[Iu]:Pi,[Su]:Pi,[Lu]:di,[Tu]:di,[wu]:di,[Cu]:di,[kc]:nr,[Qu]:ir,[Fu]:ir},Ca={[Uu]:je,[Du]:In,[bu]:Ne,[Bu]:Ne,[Pu]:je,[Ru]:In,[Iu]:Ne,[Su]:Ne,[Lu]:je,[Tu]:In,[wu]:Ne,[Cu]:Ne,[kc]:In,[Qu]:Ne,[Fu]:Ne};async function bx(s){const{vkFormat:t}=s;if(ya[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let e;s.supercompressionScheme===lh&&(_a||(_a=new Promise(async r=>{const o=new Cx;await o.init(),r(o)})),e=await _a);const n=[];for(let r=0;r<s.levels.length;r++){const o=Math.max(1,s.pixelWidth>>r),a=Math.max(1,s.pixelHeight>>r),c=s.pixelDepth?Math.max(1,s.pixelDepth>>r):0,h=s.levels[r];let l;if(s.supercompressionScheme===gx)l=h.levelData;else if(s.supercompressionScheme===lh)l=e.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;Ca[t]===je?d=new Float32Array(l.buffer,l.byteOffset,l.byteLength/Float32Array.BYTES_PER_ELEMENT):Ca[t]===In?d=new Uint16Array(l.buffer,l.byteOffset,l.byteLength/Uint16Array.BYTES_PER_ELEMENT):d=l,n.push({data:d,width:o,height:a,depth:c})}let i;if(Sx.has(ya[t]))i=s.pixelDepth===0?new Tc(n[0].data,s.pixelWidth,s.pixelHeight):new Kh(n[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");i=new Do(n,s.pixelWidth,s.pixelHeight)}return i.mipmaps=n,i.type=Ca[t],i.format=ya[t],i.colorSpace=Nu(s),i.needsUpdate=!0,Promise.resolve(i)}function Nu(s){const t=s.dataFormatDescriptor[0];return t.colorPrimaries===Ex?t.transferFunction===hh?Pe:zi:t.colorPrimaries===vx?t.transferFunction===hh?wx:Ix:(t.colorPrimaries===xx||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Cn)}function Bx(s){return new Worker(""+new URL("buildings.worker-kZxW6ium.js",import.meta.url).href,{type:"module",name:s?.name})}const ku=new wc(new Uint8Array([128,128,128,255]),1,1,1);ku.needsUpdate=!0;const fh=[0,.55,0,.45,.4,.55,.3,.15,.35,.1,.45],ti={uNight:{value:0},uWet:{value:0},uTex:{value:0},uSignDir:{value:1},tSign:{value:null},tArr:{value:ku},uMean:{value:fh.map(()=>new L(.5,.5,.5))},uHue:{value:fh}};async function Tx(s,t,e){try{const n=await(await fetch(`${s}tex/tex.json`)).json(),i=new xn().setTranscoderPath(`${s}basis/`).detectSupport(t),r=await i.loadAsync(`${s}tex/walls_${e?512:1024}.ktx2`);return r.wrapS=r.wrapT=Ms,r.anisotropy=e?2:4,r.colorSpace=Pe,r.needsUpdate=!0,i.dispose(),ti.uMean.value=n.means.map(o=>new L(o[0],o[1],o[2])),ti.tArr.value=r,ti.uTex.value=1,!0}catch(n){return console.warn("cephe dokuları yüklenemedi, düz renk kullanılıyor",n),!1}}const Rx=`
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
}`,Dx=["BAKKAL","ECZANE","KAFE","LOKANTA","BERBER","FIRIN","MARKET","KUAFÖR","ÇAY EVİ","KİTABEVİ","TERZİ","MANAV","KASAP","BÜFE","HALI KİLİM","ANTİKA","DÖNERCİ","TATLICI","ÇİÇEKÇİ","KIRTASİYE","NALBUR","KUYUMCU","BÖREKÇİ","PASTANE","TUHAFİYE","ÇANTACI","AYAKKABI","OPTİK","EMLAK","KEBAP","BALIKÇI","SAATÇİ"];function Lx(s){const t=s?256:512,e=s?32:64,n=document.createElement("canvas");n.width=t,n.height=e*32;const i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,n.width,n.height),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",Dx.forEach((o,a)=>{i.font=`bold ${e*(a%3===0?.66:.6)}px ${a%4===1?'Georgia, "Times New Roman", serif':'system-ui, "Segoe UI", Arial, sans-serif'}`,i.fillText(o,t/2,a*e+e*.54,t*.6)});const r=new ii(n);return r.wrapS=r.wrapT=Fn,r.anisotropy=4,r.generateMipmaps=!0,r.minFilter=Qn,r}function Px(){const s=new he({vertexColors:!0});return ti.tSign.value||(ti.tSign.value=Lx(matchMedia("(pointer: coarse)").matches)),s.onBeforeCompile=t=>{Object.assign(t.uniforms,ti),t.vertexShader=`attribute vec4 wa;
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
`+Rx+`
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = facade(diffuseColor.rgb) * (1.0 - uWet * 0.2);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += gEmis;`)},s}class Ux{constructor(t,e,n,i,r,o){this.CH=i,this.group=new Be,this.mat=Px(),this.slots=new Map,this.reqId=0,this.inflight=0,this.colliders=new Map,this.onCollidersChanged=null,this.chunks=e.map((a,c)=>({ci:c,cx:(a[0]+.5)*i,cz:(a[1]+.5)*i})),this.w=new Bx,this.w.postMessage({type:"init",buf:t,index:e,look:n,grid:r?.grid,gh:r?.gh,zones:o}),this.w.onmessage=a=>this.done(a.data),this.group.name="buildings"}done(t){this.inflight--;const e=this.slots.get(t.chunk);if(!e||e.pending!==t.id)return;e.pending=void 0,e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose());const n=new ee;n.setAttribute("position",new se(t.pos,3)),n.setAttribute("normal",new se(t.nor,3)),n.setAttribute("color",new se(t.col,3)),n.setAttribute("wa",new se(t.wa,4)),n.setAttribute("wb",new se(t.wb,4)),n.computeBoundingSphere();const i=new Ot(n,this.mat);i.matrixAutoUpdate=!1,i.castShadow=t.lod<2,i.receiveShadow=!0,this.group.add(i),e.mesh=i,e.lod=t.lod,t.lod<2&&(this.colliders.set(t.chunk,t.seg),this.onCollidersChanged?.())}update(t,e,n,i,r=0){const o=[];for(const c of this.chunks){const h=Math.max(0,Math.hypot(c.cx-t,c.cz-e)-this.CH*.71);h<i&&o.push([c.ci,h<r?0:h<n?1:2,h])}const a=new Set(o.map(c=>c[0]));for(const[c,h]of this.slots)a.has(c)||(h.mesh&&(this.group.remove(h.mesh),h.mesh.geometry.dispose()),this.slots.delete(c),this.colliders.delete(c)&&this.onCollidersChanged?.());o.sort((c,h)=>c[2]-h[2]);for(const[c,h]of o){if(this.inflight>=3)break;let l=this.slots.get(c);l&&(l.pending!==void 0?l.lod===h:l.lod===h&&l.mesh)||(l||(l={lod:h},this.slots.set(c,l)),l.lod=h,l.pending=++this.reqId,this.inflight++,h===2&&this.colliders.delete(c)&&this.onCollidersChanged?.(),this.w.postMessage({type:"build",id:l.pending,chunk:c,lod:h}))}}get busy(){return this.inflight>0}}function ue(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ee;let h=0;for(let l=0;l<s.length;++l){const d=s[l];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,u,l),h+=u}}if(e){let l=0;const d=[];for(let f=0;f<s.length;++f){const u=s[f].index;for(let A=0;A<u.count;++A)d.push(u.getX(A)+l);l+=s[f].attributes.position.count}c.setIndex(d)}for(const l in r){const d=dh(r[l]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,d)}for(const l in o){const d=o[l][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let f=0;f<d;++f){const u=[];for(let m=0;m<o[l].length;++m)u.push(o[l][m][f]);const A=dh(u);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(A)}}return c}function dh(s){let t,e,n,i=-1,r=0;for(let h=0;h<s.length;++h){const l=s[h];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}const o=new t(r),a=new se(o,e,n);let c=0;for(let h=0;h<s.length;++h){const l=s[h];if(l.isInterleavedBufferAttribute){const d=c/e;for(let f=0,u=l.count;f<u;f++)for(let A=0;A<e;A++){const m=l.getComponent(f,A);a.setComponent(f+d,A,m)}}else o.set(l.array,c);c+=l.count*e}return i!==void 0&&(a.gpuType=i),a}function Eo(s,t){s=s.toNonIndexed();const e=new J(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new se(i,3)),s}const ph=["#7d9a3c","#6c8c36","#8aa53e","#5d8733","#9aa33e","#b9a23a","#c98e30","#b5672c","#86a046","#6f9440","#a8b04a","#c7742b"].map(s=>new J(s)),Ou={uNight:{value:0}};function vo(s=!0){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32),i=s?"255,190,110":"255,245,220";n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},0.45)`),n.addColorStop(1,`rgba(${i},0)`),e.fillStyle=n,e.fillRect(0,0,64,64);const r=new ii(t);return r.colorSpace=Pe,r}function gh(s){const t=[],e=(r,o,a)=>{const c=Math.sin(r*12.9898+o*78.233+a*37.719)*43758.5453;return c-Math.floor(c)},n=s?[[0,5.3,0,2.5],[1.5,4.7,.6,1.8],[-1.3,4.9,-.7,1.9],[.2,6.6,-.4,1.9],[-.4,4.6,1.5,1.6]]:[[0,5.2,0,2.8],[.9,6.3,.3,1.9]];for(const[r,o,a,c]of n){const h=new gs(c,s?1:0).toNonIndexed();h.deleteAttribute("uv");const l=h.attributes.position,d=h.attributes.normal,f=new Float32Array(l.count*3);for(let u=0;u<l.count;u++){let A=l.getX(u),m=l.getY(u)*.9,p=l.getZ(u);const g=1+(e(Math.round(A*20),Math.round(m*20),Math.round(p*20))-.5)*(s?.3:.16);A*=g,m*=g,p*=g,l.setXYZ(u,A+r,m+o,p+a);const v=Math.hypot(A,m,p)||1,E=A+r,x=m+o-5.2,I=p+a,_=Math.hypot(E,x,I)||1,C=A/v*.55+E/_*.45,B=m/v*.55+x/_*.45,y=p/v*.55+I/_*.45,M=Math.hypot(C,B,y)||1;d.setXYZ(u,C/M,B/M,y/M);const S=.55+.45*Math.min(1,Math.max(0,(m+o-3.2)/4.2))+(e(u,r,c)-.5)*.1;f[u*3]=f[u*3+1]=f[u*3+2]=S}h.setAttribute("color",new se(f,3)),t.push(h)}const i=r=>{const o=Eo(r,"#3a2d25");return o.deleteAttribute("uv"),o};return t.push(i(new te(.16,.3,3.6,s?7:5).translate(0,1.8,0))),s&&(t.push(i(new te(.07,.13,2.2,5).translate(0,1.1,0).rotateZ(-.7).translate(.1,2.9,0))),t.push(i(new te(.07,.12,2,5).translate(0,1,0).rotateZ(.75).rotateY(1.9).translate(-.1,3.1,0)))),ue(t)}function Fx(){const s=[[.02,1],[.6,1.7],[.85,3.6],[.74,6.2],[.42,8.4],[.02,9.8]].map(([o,a])=>new ht(o,a)),t=new Ar(s,8).toNonIndexed();t.deleteAttribute("uv");const e=t.attributes.position,n=new Float32Array(e.count*3),i=new J("#33502f");for(let o=0;o<e.count;o++){const a=.7+.45*(e.getY(o)/9.8);n[o*3]=i.r*a,n[o*3+1]=i.g*a,n[o*3+2]=i.b*a}t.setAttribute("color",new se(n,3));const r=Eo(new te(.12,.18,1.3,5).translate(0,.65,0),"#4a3a2e");return r.deleteAttribute("uv"),ue([t,r])}class Qx{constructor(t,e,n,i,r,o=[]){this.lamps=e,this.G=n,this.maxTrees=i,this.maxLamps=r,this.group=new Be,this.nearCap=260,this.last=new ht(1e9,1e9);const a=new DataView(t);this.nTrees=t.byteLength/10,this.trees=new Float32Array(this.nTrees*4);for(let f=0;f<this.nTrees;f++)this.trees[f*4]=a.getFloat32(f*10,!0),this.trees[f*4+1]=a.getFloat32(f*10+4,!0),this.trees[f*4+2]=a.getUint8(f*10+8)/100,this.trees[f*4+3]=a.getUint8(f*10+9);const c=new he({vertexColors:!0});this.treeMesh=new oe(gh(0),c,i),this.treeNear=new oe(gh(1),c,this.nearCap),this.pineMesh=new oe(Fx(),c,Math.ceil(i/3));const h=Eo(new te(.07,.1,7,5).translate(0,3.5,0),"#3b3d40"),l=Eo(new ie(1.4,.08,.08).translate(.7,7,0),"#3b3d40");this.lampMesh=new oe(ue([h,l]),c,r);const d=new he({color:"#d8d4c8",emissive:"#ffcf86",emissiveIntensity:0});d.onBeforeCompile=f=>{f.uniforms.uNight=Ou.uNight,f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance = vec3(1.0, 0.82, 0.55) * uNight * 2.2;`)},this.bulbMesh=new oe(new ie(.5,.15,.3).translate(1.3,6.9,0),d,r),this.poolMat=new qe({map:vo(),transparent:!0,blending:xs,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12,fog:!0}),this.poolMesh=new oe(new on(16,16).rotateX(-Math.PI/2),this.poolMat,r),this.poolMesh.renderOrder=4,this.group.add(this.poolMesh),this.poolMesh.count=0,this.poolMesh.frustumCulled=!1;{const f=[];for(const m of e){const p=m[2]??0;f.push(m[0]+Math.cos(p)*1.3,n.H(m[0],m[1])+6.85,m[1]-Math.sin(p)*1.3)}f.push(...o);const u=new ee;u.setAttribute("position",new Ht(f,3)),this.cityMat=new Ro({map:vo(),size:4.2,sizeAttenuation:!0,transparent:!0,opacity:0,blending:xs,depthWrite:!1,fog:!1});const A=new Rc(u,this.cityMat);A.frustumCulled=!1,A.renderOrder=5,A.visible=!1,this.group.add(A),this.cityPts=A}for(const f of[this.treeMesh,this.treeNear,this.pineMesh,this.lampMesh,this.bulbMesh])f.count=0,f.castShadow=f!==this.bulbMesh,f.frustumCulled=!1,this.group.add(f)}night(t){this.poolMat.opacity=t*.6,this.poolMesh.visible=t>.05,this.cityMat.opacity=t,this.cityPts.visible=t>.05}update(t,e,n,i){if(this.last.distanceTo(new ht(t,e))<60)return;this.last.set(t,e);const r=new jt,o=new $e,a=new L,c=new L,h=new L(0,1,0);let l=0,d=0,f=0;const u=this.trees,A=22500,m=n*n,p=[];for(let x=0;x<this.nTrees;x++){if(u[x*4+3]%3===2)continue;const I=u[x*4]-t,_=u[x*4+1]-e,C=I*I+_*_;C<A&&p.push(C)}p.sort((x,I)=>x-I);const g=p.length>this.nearCap?p[this.nearCap-1]:A;for(let x=0;x<this.nTrees;x++){const I=u[x*4],_=u[x*4+1],C=I-t,B=_-e;if(C*C+B*B>m)continue;const y=Math.max(.6,Math.min(1.6,u[x*4+2]||1)),M=u[x*4+3]%3===2;o.setFromAxisAngle(h,x*2.399%6.283),a.setScalar(y),c.set(I,this.G.H(I,_)-.2,_),r.compose(c,o,a);const S=ph[(x*7+(x>>3))%ph.length];M?d<this.pineMesh.instanceMatrix.count&&this.pineMesh.setMatrixAt(d++,r):C*C+B*B<=g&&f<this.nearCap?(this.treeNear.setColorAt(f,S),this.treeNear.setMatrixAt(f++,r)):l<this.treeMesh.instanceMatrix.count&&(this.treeMesh.setColorAt(l,S),this.treeMesh.setMatrixAt(l++,r))}this.treeMesh.count=l,this.pineMesh.count=d,this.treeNear.count=f,this.treeNear.instanceMatrix.needsUpdate=!0,this.treeNear.instanceColor&&(this.treeNear.instanceColor.needsUpdate=!0);let v=0;const E=i*i;for(const x of this.lamps){const I=x[0]-t,_=x[1]-e;if(I*I+_*_>E||v>=this.maxLamps)continue;o.setFromAxisAngle(h,x[2]??0),a.setScalar(1),c.set(x[0],this.G.H(x[0],x[1])-.1,x[1]),r.compose(c,o,a),this.lampMesh.setMatrixAt(v,r),this.bulbMesh.setMatrixAt(v,r);const C=x[0]+Math.cos(x[2]??0)*1.6,B=x[1]-Math.sin(x[2]??0)*1.6;c.set(C,this.G.H(C,B)+.25,B),r.compose(c,o,a),this.poolMesh.setMatrixAt(v,r),v++}this.lampMesh.count=this.bulbMesh.count=this.poolMesh.count=v,this.poolMesh.instanceMatrix.needsUpdate=!0;for(const x of[this.treeMesh,this.pineMesh,this.lampMesh,this.bulbMesh])x.instanceMatrix.needsUpdate=!0;this.treeMesh.instanceColor&&(this.treeMesh.instanceColor.needsUpdate=!0)}}const Oc={value:0},Nx={acik:"Açık",bulutlu:"Bulutlu",yagmur:"Yağmur",sis:"Sis"},cs=s=>new J(s),ls={day:{top:cs("#b9b6d6"),hor:cs("#efc2a8")},set:{top:cs("#a99cc4"),hor:cs("#f0946a")},night:{top:cs("#060a1c"),hor:cs("#1b2346")}};class kx{constructor(t,e,n,i){if(this.scene=t,this.shadows=e,this.farFog=n,this.hour=14,this.timeScale=1/300,this.weather="acik",this.night=0,this.wet=0,this.rainAmt=0,this.fogAmt=0,this.sunDir=new L,this.snapV=new L,this.snapR=new L,this.snapU=new L,this.fog=new Bc(14082794,200,n),t.fog=this.fog,this.hemi=new tx(14674160,9076070,1.2),t.add(this.hemi),this.sun=new ox(16773596,2.4),e){this.sun.castShadow=!0;const h=this.sun.shadow;h.mapSize.set(i?1024:2048,i?1024:2048);const l=h.camera;l.left=-90,l.right=90,l.top=90,l.bottom=-90,l.near=1,l.far=600,h.bias=-.0015,h.normalBias=.9}t.add(this.sun,this.sun.target),this.skyMat=new kn({side:We,depthWrite:!1,fog:!1,uniforms:{top:{value:new J},hor:{value:new J},sunDir:{value:new L},moonDir:{value:new L(.42,.6,.68).normalize()},night:{value:0},cloud:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 moonDir; uniform float night; uniform float cloud; varying vec3 vD;
        void main(){ float h = clamp(vD.y, -0.1, 1.0); vec3 c = mix(hor, top, smoothstep(0.0, 0.6, h));
          float s = max(dot(normalize(vD), sunDir), 0.0); c += vec3(1.0, 0.85, 0.6) * (pow(s, 600.0) * 3.0 + pow(s, 12.0) * 0.25) * (1.0 - night) * (1.0 - cloud * 0.85);
          c = mix(c, vec3(dot(c, vec3(0.33))) * 0.95, cloud * 0.55);
          float mo = max(dot(normalize(vD), moonDir), 0.0); // ay: parlak teker + hale
          c += vec3(0.86, 0.9, 1.0) * (smoothstep(0.99955, 0.9997, mo) * 1.6 + pow(mo, 500.0) * 0.35 + pow(mo, 30.0) * 0.06) * night * (1.0 - cloud * 0.8);
          c += vec3(0.5, 0.3, 0.14) * night * 0.5 * exp(-max(vD.y, 0.0) * 8.0); // ufukta şehir ışığı
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}),this.sky=new Ot(new _e(5e3,24,12),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky);const r=[];for(let h=0;h<900;h++){const l=Math.random()*2-1,d=Math.random()*Math.PI*2,f=Math.sqrt(1-l*l);l<.05||r.push(f*Math.cos(d)*4500,Math.abs(l)*4500,f*Math.sin(d)*4500)}const o=new ee;o.setAttribute("position",new Ht(r,3)),this.stars=new Rc(o,new Ro({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),this.stars.frustumCulled=!1,t.add(this.stars);const a=new kn({transparent:!0,depthWrite:!1,fog:!1,uniforms:{t:{value:0},amt:{value:.25},col:{value:new J(1,1,1)}},vertexShader:"varying vec2 vU; varying float vF; void main(){ vU = position.xz; vec4 w = modelMatrix * vec4(position,1.0); vF = 1.0 - smoothstep(1500.0, 4000.0, length(position.xz)); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float t; uniform float amt; uniform vec3 col; varying vec2 vU; varying float vF;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        void main(){ vec2 p = vU * 0.0012 + vec2(t * 0.004, t * 0.002); float v = n(p)*0.5 + n(p*2.1)*0.3 + n(p*4.3)*0.2; float a = smoothstep(1.0 - amt, 1.0 - amt + 0.25, v) * vF; gl_FragColor = vec4(col, a * 0.9);
          #include <colorspace_fragment>
        }`});this.clouds=new Ot(new on(9e3,9e3).rotateX(-Math.PI/2),a),this.clouds.position.y=600,this.clouds.frustumCulled=!1,this.clouds.renderOrder=-5,t.add(this.clouds),this.rainN=i?700:1800,this.rainPos=new Float32Array(this.rainN*6);for(let h=0;h<this.rainN;h++)this.respawnDrop(h,new L,!0);const c=new ee;c.setAttribute("position",new se(this.rainPos,3)),this.rain=new dm(c,new Au({color:11187392,transparent:!0,opacity:.45,fog:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,t.add(this.rain)}respawnDrop(t,e,n){const i=e.x+(Math.random()-.5)*70,r=e.z+(Math.random()-.5)*70,o=e.y+(n?Math.random()*40-10:30),a=this.rainPos;a[t*6]=i,a[t*6+1]=o,a[t*6+2]=r,a[t*6+3]=i+.08,a[t*6+4]=o-.9,a[t*6+5]=r+.05}setWeather(t){this.weather=t}update(t,e,n){this.hour=(this.hour+t*this.timeScale)%24;const i=this.hour,r=sn.clamp((i-7.2)/11.6,0,1),o=sn.degToRad(Math.max(2,50*Math.sin(Math.PI*r))),a=sn.degToRad(105+150*r);this.sunDir.set(Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)).normalize();const c=1-Math.min(1,Math.sin(o)/.5);this.night=Math.max(sn.smoothstep(i,18.2,19.6),1-sn.smoothstep(i,5.8,7.2));const h=c*(1-this.night),l={acik:[0,0,.18],bulutlu:[0,.15,.7],yagmur:[1,.25,.9],sis:[0,1,.5]}[this.weather],d=Math.min(1,t*.4);this.rainAmt+=(l[0]-this.rainAmt)*d,this.fogAmt+=(l[1]-this.fogAmt)*d;const f=this.weather==="acik"?.18:this.weather==="sis"?.5:this.weather==="bulutlu"?.7:.9,u=this.clouds.material;u.uniforms.amt.value+=(f-u.uniforms.amt.value)*d,u.uniforms.t.value+=t;const A=u.uniforms.amt.value;this.wet+=((this.weather==="yagmur"?1:0)-this.wet)*Math.min(1,t*(this.weather==="yagmur"?.15:.03));const m=ls.day.top.clone().lerp(ls.set.top,h*.7).lerp(ls.night.top,this.night),p=ls.day.hor.clone().lerp(ls.set.hor,h*.8).lerp(ls.night.hor,this.night),g=new J(10134443).multiplyScalar(1-this.night*.85);m.lerp(g,Math.max(0,A-.2)*.7),p.lerp(g.clone().multiplyScalar(1.1),Math.max(0,A-.2)*.6),this.fogAmt>.01&&(p.lerp(new J(12896459).multiplyScalar(1-this.night*.8),this.fogAmt*.8),m.lerp(p,this.fogAmt*.6)),this.skyMat.uniforms.top.value.copy(m),this.skyMat.uniforms.hor.value.copy(p),this.skyMat.uniforms.sunDir.value.copy(this.sunDir),this.skyMat.uniforms.night.value=this.night,this.skyMat.uniforms.cloud.value=Math.max(0,A-.2),u.uniforms.col.value.copy(p).lerp(new J(1,1,1),.5*(1-this.night)).multiplyScalar(1-A*.25),this.fog.color.set("#a49ca2").lerp(new J("#e0a07f"),c*.6*(1-this.night)).lerp(new J("#252c48"),this.night).lerp(p,Math.max(this.fogAmt,Math.max(0,A-.4))),this.fog.near=sn.lerp(60,15,this.fogAmt)*(1-this.rainAmt*.4),this.fog.far=sn.lerp(this.farFog,260,this.fogAmt)*(1-this.rainAmt*.35),this.stars.material.opacity=this.night*(1-A);const v=1-Math.max(0,A-.3)*.75,E=this.night;this.sun.color.set("#ffcf90").lerp(new J("#ff9a50"),c*.55),this.sun.intensity=(5.5-c*1.6)*(1-.8*E)*v,this.hemi.color.set("#b0a8b8").lerp(new J("#d0a585"),c*.6).lerp(new J("#5565a0"),E),this.hemi.groundColor.set("#7a6a5c").lerp(new J("#9a7458"),c*.6).lerp(new J("#2c3454"),E),this.hemi.intensity=(1.12+c*.15)*(1-.15*E)*(1+(1-v)*.5),E>.5&&this.sun.color.lerp(new J("#8fa6d8"),(E-.5)*2);const x=this.sunDir.clone().lerp(this.skyMat.uniforms.moonDir.value,sn.smoothstep(E,.35,.9)).normalize(),I=this.snapV.copy(n);if(this.shadows){const _=180/this.sun.shadow.mapSize.x,C=this.snapR.set(x.z,0,-x.x).normalize(),B=this.snapU.crossVectors(x,C).normalize(),y=I.dot(C),M=I.dot(B),S=I.dot(x);I.set(0,0,0).addScaledVector(C,Math.round(y/_)*_).addScaledVector(B,Math.round(M/_)*_).addScaledVector(x,S)}if(this.sun.position.copy(I).addScaledVector(x,300),this.sun.target.position.copy(I),this.sky.position.copy(e),this.stars.position.copy(e),this.clouds.position.set(e.x,600,e.z),ti.uNight.value=sn.smoothstep(this.night+(this.weather==="yagmur"||this.weather==="sis"?.15:0),.25,.8),ti.uWet.value=this.wet,Ou.uNight.value=Oc.value=ti.uNight.value,this.rain.visible=this.rainAmt>.05,this.rain.visible){const _=this.rainPos,C=t*26,B=Math.floor(this.rainN*this.rainAmt);for(let y=0;y<this.rainN;y++){if(y>=B){_[y*6+1]=_[y*6+4]=-999;continue}_[y*6+1]-=C,_[y*6+4]-=C,_[y*6]+=t*1.5,_[y*6+3]+=t*1.5,(_[y*6+1]<e.y-15||Math.abs(_[y*6]-e.x)>40||Math.abs(_[y*6+2]-e.z)>40)&&this.respawnDrop(y,e,_[y*6+1]<-900)}this.rain.geometry.attributes.position.needsUpdate=!0}}hourText(){const t=Math.floor(this.hour),e=Math.floor((this.hour-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}}class Ox{constructor(t,e,n,i,r,o){this.wheelEl=t,this.c={throttle:0,brake:0,steer:0,handbrake:!1,horn:!1},this.keys=new Set,this.touchSteer=0,this.steerId=null,this.steerX0=0,this.gas=!1,this.brk=!1,this.hb=!1,this.hornT=!1,this.touch=!1,this.kSteer=0,this.tSm=0,this.onKey=null,addEventListener("keydown",l=>{if(["INPUT","TEXTAREA"].includes(l.target?.tagName))return;const d=l.key.toLowerCase();this.keys.has(d)||this.onKey?.(d),this.keys.add(d),["arrowup","arrowdown","arrowleft","arrowright"," "].includes(d)&&l.preventDefault()}),addEventListener("keyup",l=>this.keys.delete(l.key.toLowerCase())),addEventListener("blur",()=>this.keys.clear());const a=()=>Math.min(innerWidth*.22,130);e.addEventListener("pointerdown",l=>{this.touch=!0,this.steerId=l.pointerId,this.steerX0=l.clientX,e.setPointerCapture(l.pointerId),this.touchSteer=0,l.preventDefault()}),e.addEventListener("pointermove",l=>{l.pointerId===this.steerId&&(this.touchSteer=Math.max(-1,Math.min(1,(l.clientX-this.steerX0)/a())))});const c=l=>{l.pointerId===this.steerId&&(this.steerId=null,this.touchSteer=0)};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c);const h=(l,d)=>{l.addEventListener("pointerdown",u=>{this.touch=!0,d(!0),l.classList.add("on"),l.setPointerCapture(u.pointerId),u.preventDefault()});const f=()=>{d(!1),l.classList.remove("on")};l.addEventListener("pointerup",f),l.addEventListener("pointercancel",f),l.addEventListener("lostpointercapture",f)};h(n,l=>this.gas=l),h(i,l=>this.brk=l),h(r,l=>this.hb=l),h(o,l=>this.hornT=l)}has(...t){return t.some(e=>this.keys.has(e))}update(t){const e=this.c,n=(this.has("d","arrowright")?1:0)-(this.has("a","arrowleft")?1:0);n!==0?this.kSteer+=(n-this.kSteer)*Math.min(1,t*5):this.kSteer+=(0-this.kSteer)*Math.min(1,t*9);const i=Math.sign(this.touchSteer)*Math.pow(Math.abs(this.touchSteer),1.35);this.tSm+=(i-this.tSm)*Math.min(1,t*16);let r=this.steerId!==null?this.tSm:this.kSteer;this.steerId===null&&(this.tSm=0);let o=this.has("w","arrowup")||this.gas?1:0,a=this.has("s","arrowdown")||this.brk?1:0,c=this.has(" ")||this.hb;const h=navigator.getGamepads?[...navigator.getGamepads()].find(l=>l):null;if(h){const l=h.axes[0]??0;Math.abs(l)>.12&&(r=l),o=Math.max(o,h.buttons[7]?.value??0),a=Math.max(a,h.buttons[6]?.value??0),c=c||!!h.buttons[0]?.pressed}e.steer=r,e.throttle=o,e.brake=a,e.handbrake=c,e.horn=this.has("h")||this.hornT,this.wheelEl.style.transform=`rotate(${r*120}deg)`}}const zx="drv2_notes",fc="notes";function Gx(){return new Promise((s,t)=>{const e=indexedDB.open(zx,1);e.onupgradeneeded=()=>e.result.createObjectStore(fc,{keyPath:"id"}),e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error)})}async function so(s,t){const e=await Gx();return new Promise((n,i)=>{const r=e.transaction(fc,s),o=t(r.objectStore(fc));o.onsuccess=()=>n(o.result),o.onerror=()=>i(o.error)})}const mh=()=>so("readonly",s=>s.getAll()).catch(()=>[]),Ai=s=>s.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),pi=s=>String(s).padStart(2,"0"),wa=(s=new Date)=>`${s.getFullYear()}-${pi(s.getMonth()+1)}-${pi(s.getDate())} ${pi(s.getHours())}:${pi(s.getMinutes())}`;class Hx{constructor(t,e,n){this.grab=t,this.info=e,this.toast=n,this.count=0,this.pending=null,this.open=!1;const i=document.getElementById("top");this.btn=document.createElement("button"),this.btn.id="b-note",this.btn.type="button",this.btn.title="Not al: o anın ekran görüntüsü + konum (N). Basılı tut: notlar",this.btn.innerHTML='📝<span id="note-n"></span>',i.insertBefore(this.btn,i.firstChild.nextSibling);let r=0;this.btn.addEventListener("pointerdown",()=>{r=window.setTimeout(()=>{r=-1,this.showList()},550)}),this.btn.addEventListener("pointerup",()=>{r>0&&(clearTimeout(r),this.take()),r=0}),this.btn.addEventListener("pointerleave",()=>{r>0&&clearTimeout(r),r=0}),this.btn.addEventListener("contextmenu",o=>{o.preventDefault()}),this.el=document.createElement("div"),this.el.id="notes",this.el.hidden=!0,document.body.appendChild(this.el);for(const o of["keydown","keyup","pointerdown","touchstart"])this.el.addEventListener(o,a=>a.stopPropagation());this.refresh()}async refresh(){this.count=(await mh()).length;const t=document.getElementById("note-n");t.textContent=this.count?String(this.count):""}take(){if(this.open)return;let t="";try{t=this.grab()}catch{}this.pending={img:t,info:this.info(),screen:`${innerWidth}×${innerHeight}`};const e=this.pending.info;this.open=!0,this.el.hidden=!1,this.el.innerHTML=`<div class="nbox"><div class="nhead">Not <small>${Ai(e.street||"")} · ${e.hourText}</small></div>
      ${t?`<img class="nshot" src="${t}" alt="">`:'<div class="nshot none">Ekran görüntüsü alınamadı</div>'}
      <textarea id="ntext" rows="3" placeholder="Ne yanlış? (örn. bina yolun ortasında, tabela ters, araba takıldı)"></textarea>
      <div class="nrow"><button id="nsave" class="pri">Kaydet</button><button id="ncancel">Vazgeç</button><button id="nlist">Notlar (${this.count})</button></div></div>`;const n=this.el.querySelector("#ntext");setTimeout(()=>n.focus(),50),this.el.querySelector("#nsave").onclick=()=>{this.save(n.value)},this.el.querySelector("#ncancel").onclick=()=>this.close(),this.el.querySelector("#nlist").onclick=()=>{this.showList()},n.onkeydown=i=>{i.key==="Enter"&&!i.shiftKey&&(i.preventDefault(),this.save(n.value)),i.key==="Escape"&&this.close()}}async save(t){if(!this.pending)return;const e=this.pending,n={id:Date.now(),text:t.trim()||"(yazı yok)",when:wa(),img:e.img,screen:e.screen,device:navigator.userAgent.replace(/\s*\(.*?\)\s*/g," ").slice(0,80),...e.info};try{await so("readwrite",i=>i.put(n))}catch{this.toast("Not kaydedilemedi");return}this.close(),await this.refresh(),this.toast(`Not kaydedildi (${this.count})`,1100)}close(){this.open=!1,this.el.hidden=!0,this.el.innerHTML="",this.pending=null}async showList(){const t=(await mh()).sort((e,n)=>e.id-n.id);this.open=!0,this.el.hidden=!1,this.el.innerHTML=`<div class="nbox wide"><div class="nhead">Notlar <small>${t.length} not · bu cihazda saklı</small></div>
      <div class="nlist">${t.length?t.map((e,n)=>`<div class="nitem"><b>${n+1}</b>${e.img?`<img src="${e.img}" alt="">`:""}<div><div>${Ai(e.text)}</div><small>${Ai(e.street||"—")} · saat ${e.hourText} · ${e.when}</small></div><button data-del="${e.id}" title="Sil">✕</button></div>`).join(""):'<p class="nempty">Henüz not yok. Oynarken 📝 düğmesine bas.</p>'}</div>
      <div class="nrow"><button id="nshare" class="pri" ${t.length?"":"disabled"}>Paylaş / indir</button><button id="nclear" ${t.length?"":"disabled"}>Hepsini sil</button><button id="nclose">Kapat</button></div>
      <p class="nhint">“Paylaş / indir” bütün notları resimleriyle tek bir dosyada toplar. O dosyayı sohbete ekle.</p></div>`,this.el.querySelectorAll("[data-del]").forEach(e=>e.onclick=async()=>{await so("readwrite",n=>n.delete(Number(e.dataset.del))),await this.refresh(),this.showList()}),this.el.querySelector("#nclose").onclick=()=>this.close(),this.el.querySelector("#nshare").onclick=()=>{this.share(t)},this.el.querySelector("#nclear").onclick=async()=>{const e=this.el.querySelector("#nclear");if(e.dataset.sure!=="1"){e.dataset.sure="1",e.textContent="Emin misin? Tekrar bas";return}await so("readwrite",n=>n.clear()),await this.refresh(),this.showList()}}async share(t){const e=location.origin+location.pathname,n=new Date,i=`surus-notlari-${n.getFullYear()}${pi(n.getMonth()+1)}${pi(n.getDate())}-${pi(n.getHours())}${pi(n.getMinutes())}.html`,r=t.map((l,d)=>{const f=`${e}?at=${l.x.toFixed(1)},${l.z.toFixed(1)},${l.yaw.toFixed(2)}&hour=${l.hour.toFixed(1)}&weather=${l.weather}`;return`<section><h2>${d+1}. ${Ai(l.text)}</h2>${l.img?`<img src="${l.img}" alt="">`:""}<p>${Ai(l.street||"—")} · oyun saati ${l.hourText} · hava ${Ai(l.weather)} · kalite ${Ai(l.quality)} · ${Math.round(l.speed*3.6)} km/sa<br>konum x ${l.x.toFixed(1)}, z ${l.z.toFixed(1)}, yön ${l.yaw.toFixed(2)} · ${l.when} · ekran ${l.screen}<br><a href="${Ai(f)}">Bu noktaya git</a></p></section>`}).join(`
`),o=JSON.stringify(t.map(({img:l,...d})=>({...d,hasImg:!!l}))),a=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sürüş notları · ${wa(n)}</title>
<style>body{font:15px/1.45 system-ui,sans-serif;margin:0 auto;max-width:900px;padding:16px;background:#f4f2ee;color:#1d1d1f}section{background:#fff;border-radius:10px;padding:12px;margin:0 0 14px;box-shadow:0 1px 3px #0002}h2{font-size:17px;margin:0 0 8px}img{width:100%;border-radius:6px;display:block}p{margin:8px 0 0;color:#555;font-size:13px}</style></head>
<body><h1>İstanbul 3D Sürüş v2 · ${t.length} not · ${wa(n)}</h1>
${r}
<script type="application/json" id="notes-data">${o.replace(/</g,"\\u003c")}<\/script></body></html>`,c=new File([a],i,{type:"text/html"});try{if(navigator.canShare?.({files:[c]})){await navigator.share({files:[c],title:"Sürüş notları"}),this.afterShare();return}}catch(l){if(l.name==="AbortError")return}const h=document.createElement("a");h.href=URL.createObjectURL(c),h.download=i,document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>URL.revokeObjectURL(h.href),4e3),this.afterShare()}afterShare(){const t=this.el.querySelector(".nhint");t&&(t.textContent="Dosya hazır. Sohbete ekledikten sonra notları “Hepsini sil” ile temizleyebilirsin.")}}class Vx{constructor(){this.ctx=null,this.muted=!1}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.7,this.master.connect(e.destination);const n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);const i=this.noise.getChannelData(0);for(let A=0;A<n;A++)i[A]=Math.random()*2-1;const r=()=>{const A=e.createBufferSource();return A.buffer=this.noise,A.loop=!0,A.start(),A};this.eng1=e.createOscillator(),this.eng1.type="sawtooth",this.eng2=e.createOscillator(),this.eng2.type="square";const o=e.createWaveShaper(),a=new Float32Array(256);for(let A=0;A<256;A++){const m=A/128-1;a[A]=Math.tanh(m*2.2)}o.curve=a,this.engF=e.createBiquadFilter(),this.engF.type="lowpass",this.engF.Q.value=2,this.engG=e.createGain(),this.engG.gain.value=0;const c=e.createGain();c.gain.value=.5,this.eng1.connect(o),this.eng2.connect(c).connect(o),o.connect(this.engF).connect(this.engG).connect(this.master),this.eng1.start(),this.eng2.start();const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=1100,h.Q.value=6,this.tireG=e.createGain(),this.tireG.gain.value=0,r().connect(h).connect(this.tireG).connect(this.master),this.windF=e.createBiquadFilter(),this.windF.type="lowpass",this.windF.frequency.value=400,this.windG=e.createGain(),this.windG.gain.value=0,r().connect(this.windF).connect(this.windG).connect(this.master);const l=e.createBiquadFilter();l.type="highpass",l.frequency.value=2500,this.rainG=e.createGain(),this.rainG.gain.value=0,r().connect(l).connect(this.rainG).connect(this.master);const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=500,this.seaG=e.createGain(),this.seaG.gain.value=0,r().connect(d).connect(this.seaG).connect(this.master);const f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=170,this.cityG=e.createGain(),this.cityG.gain.value=0,r().connect(f).connect(this.cityG).connect(this.master),this.hornG=e.createGain(),this.hornG.gain.value=0;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=2200;for(const A of[415,494]){const m=e.createOscillator();m.type="square",m.frequency.value=A,m.connect(u),m.start()}u.connect(this.hornG).connect(this.master)}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.7)}update(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=.05,i=t.rpm/60*2;this.eng1.frequency.setTargetAtTime(i,e,n),this.eng2.frequency.setTargetAtTime(i*.5,e,n),this.engF.frequency.setTargetAtTime(300+t.throttle*1400+t.rpm*.25,e,n),this.engG.gain.setTargetAtTime(.07+t.throttle*.1,e,n),this.tireG.gain.setTargetAtTime(Math.min(.35,Math.max(0,t.slip-2.5)*.06),e,.04),this.windF.frequency.setTargetAtTime(300+t.speed*18,e,.1),this.windG.gain.setTargetAtTime(Math.min(.25,t.speed*t.speed*18e-5),e,.1),this.rainG.gain.setTargetAtTime(t.rain*.12,e,.3),this.seaG.gain.setTargetAtTime(t.sea*(.05+.04*Math.sin(t.t*.7)),e,.3),this.hornG.gain.setTargetAtTime(t.horn?.12:0,e,.01)}city(t,e){this.ctx&&this.cityG.gain.setTargetAtTime(t*(.1+.03*Math.sin(e*.31)),this.ctx.currentTime,.5)}tone(t,e,n,i,r=0,o=0){const a=this.ctx,c=a.currentTime+r,h=a.createOscillator(),l=a.createGain();h.type=t,e.forEach(([f,u],A)=>A?h.frequency.linearRampToValueAtTime(u,c+f*n):h.frequency.setValueAtTime(u,c)),l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(i,c+Math.min(.04,n*.2)),l.gain.exponentialRampToValueAtTime(8e-4,c+n);let d=h;if(o){const f=a.createBiquadFilter();f.type="bandpass",f.frequency.value=o,f.Q.value=2.5,h.connect(f),d=f}d.connect(l).connect(this.master),h.start(c),h.stop(c+n+.05)}gull(t){if(!this.ctx)return;const e=2+Math.floor(Math.random()*4),n=1500+Math.random()*500;this.tone("sawtooth",[[0,n*.8],[.25,n*1.25],[1,n*.9]],.55,t*.09,0,2200);for(let i=0;i<e;i++)this.tone("sawtooth",[[0,n],[.3,n*1.2],[1,n*.75]],.17,t*.08,.62+i*.21,2400)}ferryHorn(t){if(this.ctx)for(const e of[147,185])this.tone("sawtooth",[[0,e],[1,e*.995]],2.2,t*.11,0,420)}tramBell(t){if(this.ctx)for(const e of[0,.32])this.tone("sine",[[0,2090],[1,2085]],.5,t*.1,e),this.tone("sine",[[0,3140],[1,3130]],.3,t*.05,e)}meow(t){if(!this.ctx)return;const e=620+Math.random()*160;this.tone("sawtooth",[[0,e],[.3,e*1.45],[1,e*.85]],.55,t*.09,0,1500)}chirp(t){if(!this.ctx)return;const e=3200+Math.random()*1500;for(let n=0;n<3+Math.floor(Math.random()*3);n++)this.tone("sine",[[0,e],[.5,e*1.3],[1,e*.9]],.07,t*.05,n*.11+Math.random()*.03)}flutter(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.8;const o=e.createGain();o.gain.setValueAtTime(1e-4,n);for(let a=0;a<14;a++)o.gain.linearRampToValueAtTime(t*.16*(1-a/14),n+a*.07+.02),o.gain.linearRampToValueAtTime(t*.02,n+a*.07+.06);o.gain.linearRampToValueAtTime(1e-4,n+1.1),i.connect(r).connect(o).connect(this.master),i.start(n),i.stop(n+1.2)}farHorn(t){if(!this.ctx)return;const e=380+Math.random()*120;this.tone("square",[[0,e],[1,e]],.25+Math.random()*.3,t*.035,0,700)}bump(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=600+t*900;const o=e.createGain();o.gain.setValueAtTime(Math.min(.8,.15+t*.7),n),o.gain.exponentialRampToValueAtTime(.001,n+.35),i.connect(r).connect(o).connect(this.master),i.start(n,Math.random()),i.stop(n+.4);const a=e.createOscillator();a.frequency.setValueAtTime(90,n),a.frequency.exponentialRampToValueAtTime(40,n+.25);const c=e.createGain();c.gain.setValueAtTime(.5*t,n),c.gain.exponentialRampToValueAtTime(.001,n+.3),a.connect(c).connect(this.master),a.start(n),a.stop(n+.3)}chime(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime;(t?[660,880,1320]:[440,330]).forEach((i,r)=>{const o=e.createOscillator();o.type="triangle",o.frequency.value=i;const a=e.createGain();a.gain.setValueAtTime(0,n+r*.11),a.gain.linearRampToValueAtTime(.18,n+r*.11+.02),a.gain.exponentialRampToValueAtTime(.001,n+r*.11+.3),o.connect(a).connect(this.master),o.start(n+r*.11),o.stop(n+r*.11+.35)})}splash(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(3e3,e),i.frequency.exponentialRampToValueAtTime(200,e+1.2);const r=t.createGain();r.gain.setValueAtTime(.6,e),r.gain.exponentialRampToValueAtTime(.001,e+1.4),n.connect(i).connect(r).connect(this.master),n.start(e),n.stop(e+1.5)}}const dc=(s,t,e)=>s+(t-s)*e,Mo=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)};function ro(s,t){if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<=s[e][0]){const n=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return dc(s[e-1][1],s[e][1],n*n*(3-2*n))}return s[s.length-1][1]}function pc(s,t,e,n=!0){const i=s.map(v=>{const E=[];for(let x=0;x<t;x++){const I=x/t*Math.PI*2-Math.PI/2,_=Math.cos(I),C=Math.sin(I),B=2/v.n,y=(v.y0+v.y1)/2,M=(v.y1-v.y0)/2,S=y+M*Math.sign(C)*Math.pow(Math.abs(C),B),w=1-v.taper*Mo(v.y0,v.y1,S);E.push([v.w*w*Math.sign(_)*Math.pow(Math.abs(_),B),S,v.z])}return E}),r=i.map((v,E)=>v.map((x,I)=>{const _=i[Math.min(i.length-1,E+1)][I],C=i[Math.max(0,E-1)][I],B=v[(I+1)%t],y=v[(I+t-1)%t],M=new L(_[0]-C[0],_[1]-C[1],_[2]-C[2]),S=new L(B[0]-y[0],B[1]-y[1],B[2]-y[2]),w=new L().crossVectors(M,S).normalize(),D=(s[E].y0+s[E].y1)/2;return w.lengthSq()<.5&&w.set(x[0],x[1]-D,0).normalize(),w.x*x[0]+w.y*(x[1]-D)<0&&w.negate(),w})),o=[],a=[],c=[],h=(v,E,x)=>{const I=i[v][E%t],_=r[v][E%t];o.push(I[0],I[1],I[2]),a.push(_.x,_.y,_.z),c.push(x.r,x.g,x.b)};for(let v=0;v<s.length-1;v++)for(let E=0;E<t;E++){const x=(s[v].z+s[v+1].z)/2,I=(i[v][E][1]+i[v][(E+1)%t][1]+i[v+1][E][1]+i[v+1][(E+1)%t][1])/4,_=e(x,(E+.5)/t,I);h(v,E,_),h(v,E+1,_),h(v+1,E+1,_),h(v,E,_),h(v+1,E+1,_),h(v+1,E,_)}if(n)for(const[v,E]of[[0,!1],[s.length-1,!0]]){const x=i[v],I=0,_=(s[v].y0+s[v].y1)/2,C=E?1:-1,B=e(s[v].z,.25,_);for(let y=0;y<t;y++){const M=x[y],S=x[(y+1)%t],w=E?[[I,_,s[v].z],M,S]:[[I,_,s[v].z],S,M];for(const D of w)o.push(D[0],D[1],D[2]),a.push(0,0,C),c.push(B.r,B.g,B.b)}}const l=new ee;l.setAttribute("position",new Ht(o,3)),l.setAttribute("normal",new Ht(a,3)),l.setAttribute("color",new Ht(c,3));const d=l.attributes.position,f=l.attributes.normal,u=new L,A=new L,m=new L,p=new L,g=new L;for(let v=0;v<d.count;v+=3)if(u.fromBufferAttribute(d,v),A.fromBufferAttribute(d,v+1),m.fromBufferAttribute(d,v+2),p.crossVectors(A.clone().sub(u),m.clone().sub(u)),g.fromBufferAttribute(f,v),p.dot(g)<0)for(const E of[d,f,l.attributes.color]){const x=E.getX(v+1),I=E.getY(v+1),_=E.getZ(v+1);E.setXYZ(v+1,E.getX(v+2),E.getY(v+2),E.getZ(v+2)),E.setXYZ(v+2,x,I,_)}return l}function le(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=s.attributes.position.count,n=new Float32Array(e*3);for(let i=0;i<e;i++)n[i*3]=t.r,n[i*3+1]=t.g,n[i*3+2]=t.b;return s.setAttribute("color",new se(n,3)),s.clearGroups(),s}const Qt=(s,t,e,n,i,r,o)=>le(new ie(s,t,e).translate(n,i,r),o),Ee={length:4.5,halfW:.9,wheelR:.33,wheelZ:1.36,wheelX:.8},Ia=new J("#0d1218"),Si=new J("#0c0d0f"),Sa=new J("#c8ccd2"),Wx=new J("#0b0b0c"),Gs=new J("#b9bdc4");function gc(s,t,e=!1){const n=new J(s),i=[],r=t?34:14,o=t?28:14,a=Ee.length/2,c=[[-2.25,.9],[-2.16,.98],[-1.5,1.01],[-1.3,1],[1,.98],[1.6,.93],[2.1,.86],[2.25,.76]],h=[[-2.25,.38],[-2.1,.29],[2.05,.27],[2.25,.36]],l=[];for(let A=0;A<r;A++){const m=A/(r-1),p=-a+m*2*a,g=Math.abs(p)/a,v=Ee.halfW*(1-.07*Math.pow(g,3))*(1-.13*Mo(.93,1,g));l.push({z:p,w:v,y0:ro(h,p),y1:ro(c,p),n:dc(4.6,2.8,Mo(.8,1,g)),taper:.04})}i.push(pc(l,o,(A,m,p)=>p<.4||Math.abs(A)>a-.16&&p<.56?Si:n));const d=[[-1.5,.96],[-.95,1.43],[-.3,1.48],[.25,1.46],[1.12,.95]],f=[],u=t?22:9;for(let A=0;A<u;A++){const m=dc(-1.5,1.12,A/(u-1));f.push({z:m,w:.86*(1-.05*Math.pow(Math.abs(m+.17)/1.3,3)),y0:.9,y1:Math.max(.93,ro(d,m)),n:4.2,taper:.17})}if(i.push(pc(f,o,(A,m,p)=>{const g=m>.4&&m<.6;return A>-.95&&A<.27?g||p>1.37||p<1.01||Math.abs(A+.32)<.07?n:Ia:Math.abs(m-.5)>.17&&Math.abs(m-.5)<.22||p<1?n:Ia})),t){for(const A of[-1,1])for(const m of[Ee.wheelZ,-1.36]){const p=new Bs,g=Ee.wheelR+.1,v=Math.asin((.3-Ee.wheelR)/g);p.absarc(0,0,g,v,Math.PI-v,!1),p.closePath(),i.push(le(new Fc(p,14).rotateY(A*Math.PI/2).translate(A*(Ee.halfW-.012),Ee.wheelR,m),Si)),i.push(Qt(.012,.6,.014,A*(Ee.halfW-.004),.68,.28,Si),Qt(.012,.56,.014,A*(Ee.halfW-.004),.7,-.74,Si)),i.push(Qt(.02,.03,.16,A*(Ee.halfW+.002),.84,-.05,Sa),Qt(.02,.03,.16,A*(Ee.halfW+.002),.84,-1,Sa)),i.push(Qt(.15,.09,.08,A*(Ee.halfW+.02),1.04,.86,n),Qt(.13,.075,.012,A*(Ee.halfW+.02),1.04,.815,Ia))}i.push(Qt(.9,.14,.04,0,.52,2.24,Si)),i.push(Qt(.5,.03,.04,0,.72,2.235,Sa)),i.push(Qt(.5,.11,.02,0,.42,2.235,new J("#e9e9e4")).translate(0,0,.03),Qt(.5,.11,.02,0,.62,-2.275,new J("#e9e9e4"))),i.push(Qt(.9,.04,.06,0,.34,-2.2,Si)),e&&i.push(Qt(.6,.16,.24,0,1.52,-.3,new J("#f7f3e8")))}return ue(i)}function zc(s){const t=Ee.wheelR,e=.215,n=[],i=[[t*.58,-e/2],[t*.93,-e/2],[t,-e/2+.035],[t,e/2-.035],[t*.93,e/2],[t*.58,e/2]].map(([r,o])=>new ht(r,o));if(n.push(le(new Ar(i,s?22:12).rotateZ(Math.PI/2),Wx)),n.push(le(new te(t*.6,t*.6,e*.9,s?18:10,1,!1).rotateZ(Math.PI/2),s?new J("#2a2c30"):Gs)),s){for(let r=0;r<5;r++){const o=r/5*Math.PI*2;n.push(le(new ie(e+.012,t*.52,.055).translate(0,t*.3,0).rotateX(o),Gs))}n.push(le(new te(.06,.06,e+.02,10).rotateZ(Math.PI/2),Gs)),n.push(le(new Is(t*.6,.014,6,20).rotateY(Math.PI/2).translate(e/2,0,0),Gs),le(new Is(t*.6,.014,6,20).rotateY(Math.PI/2).translate(-e/2,0,0),Gs))}return ue(n)}function zu(){return new cr({vertexColors:!0,metalness:.45,roughness:.3,envMapIntensity:.9})}function qx(){return new cr({vertexColors:!0,metalness:.5,roughness:.5,envMapIntensity:.7})}function _o(s){const t=s?2.2:-2.21,e=s?.74:.84,n=[];for(const i of[-1,1]){const r=new _e(1,10,8).scale(.2,s?.075:.07,.06).rotateY(i*(s?-.3:.3)).translate(i*.56,e,t);r.deleteAttribute("uv"),n.push(r.index?r.toNonIndexed():r)}return ue(n)}class Xx{constructor(){this.grid=new Map,this.segs=[],this.C=16}rebuild(t){this.grid.clear(),this.segs=[...t],this.segs.forEach((e,n)=>{for(let i=0;i<e.length;i+=4){const r=Math.min(e[i],e[i+2]),o=Math.max(e[i],e[i+2]),a=Math.min(e[i+1],e[i+3]),c=Math.max(e[i+1],e[i+3]);for(let h=Math.floor(r/this.C);h<=Math.floor(o/this.C);h++)for(let l=Math.floor(a/this.C);l<=Math.floor(c/this.C);l++){const d=h*100003+l;let f=this.grid.get(d);f||this.grid.set(d,f=[]),f.push(n,i)}}})}push(t,e,n){let i=0,r=0,o=0;const a=new Set;for(let c=Math.floor((t-n)/this.C);c<=Math.floor((t+n)/this.C);c++)for(let h=Math.floor((e-n)/this.C);h<=Math.floor((e+n)/this.C);h++){const l=this.grid.get(c*100003+h);if(l)for(let d=0;d<l.length;d+=2){const f=l[d]*1e7+l[d+1];if(a.has(f))continue;a.add(f);const u=this.segs[l[d]],A=l[d+1],m=u[A],p=u[A+1],g=u[A+2]-m,v=u[A+3]-p,E=g*g+v*v||1e-6,x=Math.max(0,Math.min(1,((t-m)*g+(e-p)*v)/E)),I=t-(m+g*x),_=e-(p+v*x),C=Math.hypot(I,_);if(C<n&&C>1e-4){const B=n-C;i+=I/C*B,r+=_/C*B,o=Math.max(o,B)}}}return o>0?[i,r,o]:null}}const Hs=[0,11,19,27,35,44];class Yx{constructor(t,e,n,i){this.G=t,this.R=e,this.walls=n,this.x=0,this.z=0,this.y=0,this.vy=0,this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.rpm=900,this.gear=1,this.slip=0,this.pitch=0,this.roll=0,this.airborne=!1,this.vmax=39,this.damage=0,this.lastHit=0,this.inWater=0,this.wet=0,this.rx=0,this.rz=0,this.ry=0,this.ryaw=0,this.rpitch=0,this.rroll=0,this.pv={x:0,z:0,y:0,yaw:0,pitch:0,roll:0},this.thr=0,this.brk=0,this.gripK=7.5,this.stopT=0,this.brakedIn=!1,this.slide=0,this.aLong=0,this.offroad=0,this.offT=0,this.bodyP=0,this.bodyR=0,this.bodyPv=0,this.bodyRv=0,this.rumble=0,this.shell=new Be,this.safe={x:0,z:0,yaw:0},this.safeT=0,this.obj=new Be,this.wheels=[],this.spin=0,this.onHit=null,this.onSplash=null,this.extraGround=null,this.body=new Ot(gc("#1b4f8f",1),zu()),this.body.castShadow=!0,this.obj.add(this.shell),this.shell.add(this.body);const r=zc(1),o=qx();for(const[a,c]of[[-.8,Ee.wheelZ],[Ee.wheelX,Ee.wheelZ],[-.8,-1.36],[Ee.wheelX,-1.36]]){const h=new Ot(r,o);h.position.set(a,Ee.wheelR,c),h.castShadow=!0,this.obj.add(h),this.wheels.push(h)}if(this.headMat=new qe({color:"#fff6dc"}),this.brakeMat=new qe({color:"#5a0d0d"}),this.shell.add(new Ot(_o(!0),this.headMat),new Ot(_o(!1),this.brakeMat)),i){const a=new nx(16773328,0,70,.55,.5,1.2);a.position.set(0,.9,2),a.target.position.set(0,0,20),this.obj.add(a,a.target),this.headlight=a}else this.headlight=null;this.poolMat=new qe({map:vo(!1),transparent:!0,blending:xs,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12}),this.pool=new Ot(new on(9,20).rotateX(-Math.PI/2).translate(0,0,13),this.poolMat),this.pool.renderOrder=4,this.pool.frustumCulled=!1}get groundFx(){return this.pool}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return[Math.sin(this.yaw),Math.cos(this.yaw)]}get vLong(){const[t,e]=this.fwd;return this.vx*t+this.vz*e}place(t,e,n){this.x=t,this.z=e,this.yaw=n,this.vx=this.vz=this.vy=0,this.yawRate=0,this.y=this.groundY(t,e,this.G.H(t,e)+2),this.inWater=0,this.safe={x:t,z:e,yaw:n},this.pv={x:t,z:e,y:this.y,yaw:n,pitch:this.pitch,roll:this.roll},this.interp(1)}interp(t){const e=this.pv;this.rx=e.x+(this.x-e.x)*t,this.rz=e.z+(this.z-e.z)*t,this.ry=e.y+(this.y-e.y)*t;let n=this.yaw-e.yaw;n=Math.atan2(Math.sin(n),Math.cos(n)),this.ryaw=e.yaw+n*t,this.rpitch=e.pitch+(this.pitch-e.pitch)*t,this.rroll=e.roll+(this.roll-e.roll)*t}get rfwd(){return[Math.sin(this.ryaw),Math.cos(this.ryaw)]}resetToRoad(){const t=this.R.nearest(this.safe.x,this.safe.z,80,e=>e.code<=7);if(t){const e=Math.atan2(t.dx,t.dz);this.place(t.px,t.pz,this.vLong<0?e+Math.PI:e)}else this.place(this.safe.x,this.safe.z,this.safe.yaw)}groundY(t,e,n){let i=this.G.H(t,e);this.extraGround&&i<4&&(i=Math.max(i,this.extraGround(t,e)));const r=this.R.deckAt(t,e,n);return r!==null&&r>i-.5?r+.05:i}step(t,e,n){{const at=this.pv;at.x=this.x,at.z=this.z,at.y=this.y,at.yaw=this.yaw,at.pitch=this.pitch,at.roll=this.roll}const[i,r]=this.fwd,o=-r,a=i;let c=this.vx*i+this.vz*r,h=this.vx*o+this.vz*a;const l=Math.abs(c),d=(1-.22*this.wet)*(1-.35*this.offroad),f=.6/(1+l/13);this.steer+=(e.steer*f-this.steer)*Math.min(1,t*(10-Math.min(4.5,l/8))),this.thr+=(e.throttle-this.thr)*Math.min(1,t*(e.throttle>this.thr?7:14)),this.brk+=(e.brake-this.brk)*Math.min(1,t*(e.brake>this.brk?12:16));const u=!this.airborne;let A=0;if(u){const at=this.thr,V=this.brk;e.brake>0&&c>1.5?this.brakedIn=!0:e.brake===0&&(this.brakedIn=!1,this.stopT=0),at>.02&&(c<-.5?A+=14*at:A+=(8.2*Math.pow(Math.max(0,1-c/this.vmax),.75)+(c<6?2.2*(1-c/6):0))*at*(.8+.2*d)),V>.02&&(c>.5?A-=12.5*V*(.72+.28*d):e.throttle===0&&(this.brakedIn?(this.stopT+=t,c*=Math.max(0,1-t*10),this.stopT>.4&&(this.brakedIn=!1)):A-=6*V*(c>-10?1:0))),e.handbrake&&Math.abs(c)>.2&&(A-=Math.sign(c)*4.5),A-=Math.sign(c)*(.25+.0012*c*c+(at<.05?.75+.02*l:0))*(Math.abs(c)>.05?1:0),e.throttle===0&&e.brake===0&&Math.abs(c)<.5&&(c*=Math.max(0,1-t*4)),A-=9.81*Math.sin(this.pitch)*.9,A-=Math.sign(c)*this.offroad*(1+.02*c*c)*(Math.abs(c)>.3?1:0),A-=Math.sign(c)*this.slide*2.2}if(c+=A*t,this.aLong+=(A-this.aLong)*Math.min(1,t*6),this.offT-=t,this.offT<=0){this.offT=.05;const at=this.R.nearest(this.x,this.z,16,void 0,this.y),V=!!at&&at.d<this.R.halfAt(at.w,at.k,at.t)+2.6;this.offroad+=((V?0:1)-this.offroad)*.25}const m=(u?e.handbrake?1.3:7.5-Math.min(3,l/12):.2)*(.6+.4*d);this.gripK+=(m-this.gripK)*Math.min(1,t*(m<this.gripK?20:3.2));const p=h;h*=Math.exp(-this.gripK*t);let v=c*Math.tan(this.steer)/2.6;e.handbrake&&(v*=1.45);const E=16*d*(e.handbrake?1.9:1)/Math.max(3,l),x=Math.abs(v)/E;let I=0;x>1&&u&&(I=Math.min(1,(x-1)*1.2),v=Math.sign(v)*E*(1+.12*Math.min(1,x-1)),h-=Math.sign(v)*I*c*.5*t),this.slide+=(I-this.slide)*Math.min(1,t*8),this.slip=Math.abs(p)+this.slide*Math.min(5,l*.3)+(this.brk>.5&&l>8&&c>0?l*.15:0)+(e.handbrake&&l>4?4:0),u||(v=this.yawRate),this.yawRate+=(v-this.yawRate)*Math.min(1,t*(e.handbrake?4:9)),this.yaw-=this.yawRate*t;const[_,C]=this.fwd,B=-C,y=_;this.vx=_*c+B*h,this.vz=C*c+y*h,this.x+=this.vx*t,this.z+=this.vz*t;let M=0;for(const at of[1.35,0,-1.35]){const V=this.x+_*at,$=this.z+C*at,ot=this.walls.push(V,$,1);if(ot){this.x+=ot[0],this.z+=ot[1];const ct=Math.hypot(ot[0],ot[1])||1,xt=ot[0]/ct,Dt=ot[1]/ct,Tt=this.vx*xt+this.vz*Dt;Tt<0&&(this.vx-=Tt*xt*1.25,this.vz-=Tt*Dt*1.25,M=Math.max(M,-Tt)),this.vx*=.985,this.vz*=.985,at!==0&&(this.yaw-=Math.sign(at)*(ot[0]*B+ot[1]*y)*.3)}}for(const at of n){const V=this.x-at.x,$=this.z-at.z,ot=Math.hypot(V,$),ct=2+at.r;if(ot<ct&&ot>.001){const xt=V/ot,Dt=$/ot,Tt=ct-ot;this.x+=xt*Tt*.7,this.z+=Dt*Tt*.7;const zt=(this.vx-at.vx)*xt+(this.vz-at.vz)*Dt;zt<0&&(this.vx-=zt*xt*.9,this.vz-=zt*Dt*.9,M=Math.max(M,-zt),at.hit?.(-zt))}}M>2.5&&performance.now()-this.lastHit>250&&(this.lastHit=performance.now(),this.damage=Math.min(100,this.damage+M*.8),this.onHit?.(Math.min(1,M/15)));const S=this.groundY(this.x,this.z,this.y);this.vy-=9.81*t,this.y+=this.vy*t,this.y<=S?(this.airborne&&this.vy<-6&&this.onHit?.(Math.min(1,-this.vy/20)),this.y=S,this.vy=0,this.airborne=!1):this.y>S+.35&&(this.airborne=!0);const w=this.groundY(this.x+_*1.35,this.z+C*1.35,this.y),D=this.groundY(this.x-_*1.35,this.z-C*1.35,this.y),P=this.groundY(this.x+B*.85,this.z+y*.85,this.y),Q=this.groundY(this.x-B*.85,this.z-y*.85,this.y),F=Math.atan2(w-D,2.7),G=Math.atan2(P-Q,1.7);this.airborne||(this.pitch+=(F-this.pitch)*Math.min(1,t*12),this.roll+=(G-this.roll)*Math.min(1,t*12)),this.G.kindAt(this.x,this.z)===1&&this.y<.6?(this.inWater+=t,this.vx*=1-t*3,this.vz*=1-t*3,this.inWater>0&&this.inWater-t<=0&&this.onSplash?.(),this.inWater>1.6&&this.resetToRoad()):(this.inWater=0,this.safeT+=t,this.safeT>1&&!this.airborne&&(this.safeT=0,this.R.nearest(this.x,this.z,6,void 0,this.y)&&(this.safe={x:this.x,z:this.z,yaw:this.yaw})));const H=Math.abs(c);for(;this.gear<Hs.length-1&&H>Hs[this.gear]*.93;)this.gear++;for(;this.gear>1&&H<Hs[this.gear-1]*.62;)this.gear--;const K=Hs[this.gear-1]*.5,q=Hs[this.gear],rt=c<-.3?900+H*260:850+Math.max(0,(H-K)/(q-K))*5200+e.throttle*(this.gear===1&&H<3?1800:300);this.rpm+=(Math.min(6800,rt)-this.rpm)*Math.min(1,t*8),this.spin+=c*t/Ee.wheelR}sync(t,e,n=1/60){this.obj.position.set(this.rx,this.ry,this.rz),this.obj.rotation.set(0,0,0),this.obj.rotateY(this.ryaw),this.obj.rotateX(-this.rpitch),this.obj.rotateZ(-this.rroll);const i=sn.clamp(-this.aLong*.0045,-.05,.06),r=sn.clamp(-this.yawRate*this.vLong*.011,-.075,.075),o=90,a=11,c=Math.min(n,1/30);this.bodyPv+=((i-this.bodyP)*o-this.bodyPv*a)*c,this.bodyP+=this.bodyPv*c,this.bodyRv+=((r-this.bodyR)*o-this.bodyRv*a)*c,this.bodyR+=this.bodyRv*c,this.rumble+=n*(8+this.speed*2.2);const h=this.offroad*Math.min(1,this.speed/8)*(this.airborne?0:1);this.shell.rotation.set(this.bodyP+Math.sin(this.rumble*1.7)*.008*h,0,this.bodyR+Math.sin(this.rumble*2.3)*.012*h),this.shell.position.y=Math.abs(Math.sin(this.rumble))*.035*h-Math.abs(this.bodyP)*.25,this.wheels.forEach((f,u)=>{f.rotation.set(this.spin,u<2?-this.steer:0,0,"YXZ")}),this.brakeMat.color.set(t.brake>0&&this.vLong>.3?"#ff2a1a":e>.3?"#b3160f":"#7a1210"),this.headMat.color.set(e>.3?"#ffffff":"#dfe3e6"),this.headlight&&(this.headlight.intensity=e*60),this.poolMat.opacity=e*(this.headlight?.25:.55),this.pool.visible=e>.05;const[l,d]=this.rfwd;this.pool.position.set(this.rx,this.G.H(this.rx+l*12,this.rz+d*12)+.3,this.rz),this.pool.rotation.set(0,this.ryaw,0)}}const xh=13,Eh=11,ba=3,vh=1.5;class Jx{constructor(t,e,n){this.R=t,this.G=e,this.list=[],this.byNode=new Map,this.t=0,this.shown=[],this.last=new ht(1e9,1e9),this.redState=new Map,this.onRedRun=null;for(const r of t.nodes){const o=r.ways.filter(f=>yu.has(t.ways[f.w].code)&&t.ways[f.w].code!==7);if(o.length<3||!o.some(f=>t.ways[f.w].code<=4))continue;const a=o.map(f=>{const u=t.ways[f.w],A=u.pts.length/2;let m=f.end===0?0:A-1;const p=f.end===0?1:-1;let g=0,v=0;for(let x=0;x<3&&m+p>=0&&m+p<A;x++,m+=p)g=u.pts[2*(m+p)]-r.x,v=u.pts[2*(m+p)+1]-r.z;const E=Math.hypot(g,v)||1;return{w:f.w,end:f.end,dx:g/E,dz:v/E,hw:u.width/2,phase:0}}),c=Math.atan2(a[0].dz,a[0].dx);let h=0;for(const f of a){let u=Math.abs(((Math.atan2(f.dz,f.dx)-c)%Math.PI+Math.PI)%Math.PI);u=Math.min(u,Math.PI-u),f.phase=u<.7?0:1,h+=f.phase}if(h===0||h===a.length)continue;const l=Math.max(...a.map(f=>f.hw))+4,d={node:r,ap:a,stop:l,off:r.id*7.31%30,cycle:xh+Eh+2*(ba+vh)};this.list.push(d),this.byNode.set(r.id,d)}const i=new he({color:"#30343a"});this.poles=new oe(new te(.08,.1,3.4,6).translate(0,1.7,0),i,600),this.heads=new oe(new ie(.34,1,.26).translate(0,3.6,0),i,600),this.lamps=new oe(new _e(.11,8,6),new qe({color:16777215}),1800),this.stripes=new oe(new ie(1,.03,1),new he({color:"#ecebe4",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),4e3);for(const r of[this.poles,this.heads,this.lamps,this.stripes])r.count=0,r.frustumCulled=!1,n.add(r);this.poles.castShadow=this.heads.castShadow=!0,this.stripes.receiveShadow=!0}state(t,e){const n=this.byNode.get(t);if(!n)return"g";const i=n.ap.find(r=>r.w===e);return i?this.phaseLight(n,i.phase):"g"}stateDir(t,e,n){const i=this.byNode.get(t);if(!i)return"g";let r=i.ap[0],o=1e9;for(const a of i.ap){const c=a.dx*e+a.dz*n;c<o&&(o=c,r=a)}return this.phaseLight(i,r.phase)}stopDist(t){return this.byNode.get(t)?.stop??0}phaseLight(t,e){const n=(this.t+t.off)%t.cycle,i=xh,r=i+ba,o=r+vh,a=o+Eh,c=a+ba;return e===0?n<i?"g":n<r?"y":"r":n>=o&&n<a?"g":n>=a&&n<c?"y":"r"}rebuild(t,e){this.shown=[];let n=0,i=0;const r=new jt,o=new $e,a=new L(1,1,1),c=new L,h=new L(0,1,0);for(const l of this.list)if(!(Math.hypot(l.node.x-t,l.node.z-e)>420))for(const d of l.ap){if(n>=600)break;const f=this.R.ways[d.w];if(f.oneway&&d.end===0)continue;const u=d.dz,A=-d.dx,m=l.node.x+d.dx*(l.stop-1)+u*(d.hw+1.1),p=l.node.z+d.dz*(l.stop-1)+A*(d.hw+1.1),g=this.G.H(m,p),v=Math.atan2(d.dx,d.dz);o.setFromAxisAngle(h,v),c.set(m,g,p),r.compose(c,o,a),this.poles.setMatrixAt(n,r),this.heads.setMatrixAt(n,r),this.shown.push({s:l,a:d,i:n}),n++;const E=l.node.x+d.dx*l.stop,x=l.node.z+d.dz*l.stop;f.oneway&&d.hw;const I=f.oneway?f.width:d.hw,_=f.oneway?0:d.hw/2,C=E+u*_,B=x+A*_;o.setFromAxisAngle(h,v),c.set(C,this.G.H(C,B)+.08,B),a.set(I-.3,1,.4),r.compose(c,o,a),i<4e3&&this.stripes.setMatrixAt(i++,r);for(let y=-d.hw+.5;y<d.hw-.3&&i<4e3;y+=1){const M=l.node.x+d.dx*(l.stop-2.2)+u*y,S=l.node.z+d.dz*(l.stop-2.2)+A*y;c.set(M,this.G.H(M,S)+.08,S),a.set(.5,1,2.6),r.compose(c,o,a),this.stripes.setMatrixAt(i++,r)}a.set(1,1,1)}this.poles.count=this.heads.count=n,this.lamps.count=n*3,this.stripes.count=i,this.poles.instanceMatrix.needsUpdate=this.heads.instanceMatrix.needsUpdate=this.stripes.instanceMatrix.needsUpdate=!0}update(t,e){this.t+=t,this.last.distanceTo(new ht(e.x,e.z))>80&&(this.last.set(e.x,e.z),this.rebuild(e.x,e.z));const n=new jt,i=new $e,r=new L(1,1,1),o=new L,a=new L(0,1,0),c=new J,h=new J("#2a2a2a"),l={r:new J("#ff3020"),y:new J("#ffb000"),g:new J("#30e070")};for(const{s:f,a:u,i:A}of this.shown){const m=this.phaseLight(f,u.phase),p=u.dz,g=-u.dx,v=f.node.x+u.dx*(f.stop-1)+p*(u.hw+1.1),E=f.node.z+u.dz*(f.stop-1)+g*(u.hw+1.1),x=this.G.H(v,E);i.setFromAxisAngle(a,Math.atan2(u.dx,u.dz)),["r","y","g"].forEach((I,_)=>{o.set(v+u.dx*.14,x+3.95-_*.33,E+u.dz*.14),n.compose(o,i,r),this.lamps.setMatrixAt(A*3+_,n),this.lamps.setColorAt(A*3+_,m===I?c.copy(l[I]).multiplyScalar(2.2):h)})}this.lamps.instanceMatrix.needsUpdate=!0,this.lamps.instanceColor&&(this.lamps.instanceColor.needsUpdate=!0);const d=this.R.nearest(e.x,e.z,10,void 0,e.y);for(const f of this.list){const u=Math.hypot(f.node.x-e.x,f.node.z-e.z);if(u>40){this.redState.delete(f.node.id);continue}const A=this.redState.get(f.node.id)||{inside:!1,light:"g"},m=u<f.stop-1.5;if(!m&&d&&(d.w.a===f.node.id||d.w.b===f.node.id)&&(A.light=this.state(f.node.id,d.w.i)),m&&!A.inside&&A.light==="r"&&e.vLong>3){const p=[(f.node.x-e.x)/(u||1),(f.node.z-e.z)/(u||1)];p[0]*e.fwd[0]+p[1]*e.fwd[1]>.3&&this.onRedRun?.()}A.inside=m,this.redState.set(f.node.id,A)}}}const hn=new J(1,1,1),dr=new J("#0d1218"),An=new J("#131416"),lr=new J("#fff1c8"),hr=new J("#c8160c"),Gu=new J("#ffa726"),Mh=new J("#dfdfda"),yo=new J("#ebe9e2"),Xr=(s,t,e,n)=>Math.abs(s-n.r)<.004&&Math.abs(t-n.g)<.004&&Math.abs(e-n.b)<.004;function zn(s){const t=ue(s.map(r=>{const o=r.index?r.toNonIndexed():r;return o.deleteAttribute("uv"),o})),e=t.attributes.color,n=e.count,i=new Float32Array(n*2);for(let r=0;r<n;r++){const o=e.getX(r),a=e.getY(r),c=e.getZ(r);i[2*r]=Xr(o,a,c,hn)?1:0,i[2*r+1]=Xr(o,a,c,lr)||Xr(o,a,c,hr)||Xr(o,a,c,Gu)?1:0}return t.setAttribute("aFx",new se(i,2)),t}function Gc(s){return s.onBeforeCompile=t=>{t.uniforms.uNight=Oc,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aFx; varying float vGlow;`).replace("#include <color_vertex>",`vColor = color;
#ifdef USE_INSTANCING_COLOR
 vColor *= mix(vec3(1.0), instanceColor.xyz, aFx.x);
#endif
 vGlow = aFx.y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow; uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * (0.5 + 1.8 * uNight);`)},s}const Hu=()=>Gc(new cr({vertexColors:!0,metalness:.3,roughness:.42,envMapIntensity:.8})),Uo=(s,t,e)=>s.flatMap(n=>(t?[-t,t]:[0]).map(i=>{const r=e/Ee.wheelR;return zc(0).scale(t?r:r*.6,r,r).translate(i,e,n)})),Hc=(s,t,e,n,i)=>[-1,1].flatMap(r=>[Qt(.3,.13,.05,r*s,t,n,lr),Qt(.13,.26,.05,r*(s+.08),e,i,hr)]);function Fo(s,t,e,n,i,r,o,a,c=.08,h=-s,l=s){const d=[];for(let p=0;p<i;p++){const g=h+(l-h)*p/(i-1),v=Math.abs(g-(h+l)/2)/((l-h)/2);d.push({z:g,w:t*(1-c*Mo(.86,1,v)),y0:e,y1:ro(n,g),n:r,taper:.04})}const f=(l-h)/(i-1),u=a.glassFrom??h+f,A=a.glassTo??l-f,m=a.every??3;return pc(d,16,(p,g,v)=>v<e+.16?An:a.roof&&v>o[1]+.3?a.roof:v>o[0]&&v<o[1]&&p>u&&p<A?Math.floor((p-h)/f+.01)%m===0?a.low??hn:dr:a.stripe&&v>a.stripe[0]&&v<a.stripe[1]?a.stripe[2]:a.low??hn,!1)}function Kx(){const s=[Fo(2.6,.95,.36,[[-2.6,1.98],[-2.45,2.1],[1.2,2.1],[1.8,1.72],[2.25,1.14],[2.6,.98]],16,6,[1.24,1.8],{glassFrom:-2.2,glassTo:2,every:4})];return s.push(Qt(1.72,1.5,.04,0,1.25,-2.58,hn),Qt(1.5,.5,.04,0,1.55,-2.6,dr),Qt(1.6,.5,.04,0,.66,2.585,hn),Qt(1.7,.16,.1,0,.44,2.6,An),Qt(1.7,.16,.1,0,.44,-2.6,An)),s.push(...Hc(.62,.84,1,2.61,-2.61),...Uo([1.62,-1.62],.84,.36)),zn(s)}function Zx(){const t=[Fo(5.75,1.26,.42,[[-5.75,3.05],[5.75,3.05]],24,10,[1.45,2.5],{roof:Mh,every:3},.02)];for(const e of[-1,1])t.push(Qt(2.44,1.05,.05,0,.98,e*5.75,hn),Qt(2.36,1.1,.05,0,2.05,e*(5.75+.005),dr),Qt(2.44,.42,.05,0,2.82,e*5.75,Mh));t.push(Qt(1.5,.26,.04,0,2.8,5.75+.04,Gu),Qt(2.5,.2,.12,0,.5,5.75,An),Qt(2.5,.2,.12,0,.5,-5.75,An));for(const e of[3.3,-.4])t.push(Qt(.03,1.9,1.2,1.262,1.42,e,An));return t.push(...Hc(.9,.82,1.05,5.75+.04,-5.75-.04),...Uo([3.7,-3.3],1.06,.5)),zn(t)}function jx(){const s=new J("#4f6f86"),t=[Fo(0,.95,.4,[[.75,1.98],[.9,2.08],[1.75,2.08],[2.2,1.55],[2.55,1.2],[2.75,1.02]],9,6,[1.3,1.82],{glassFrom:.9,glassTo:2.3,every:9},.06,.75,2.75)];t.push(Qt(1.78,1.5,.04,0,1.3,.76,hn),Qt(1.6,.46,.04,0,.66,2.74,hn),Qt(1.7,.16,.1,0,.44,2.75,An)),t.push(Qt(1.5,.22,3.6,0,.6,-1,An),Qt(1.92,.08,3.5,0,.78,-1,An));for(const e of[-1,1])t.push(Qt(.06,.42,3.5,e*.95,1.03,-1,hn));return t.push(Qt(1.92,.42,.06,0,1.03,-2.74,hn),Qt(1.92,.6,.06,0,1.12,.72,hn)),t.push(Qt(1.74,.62,2.9,0,1.22,-1.15,s),Qt(1.5,.2,2.7,0,1.62,-1.15,s)),t.push(...Hc(.62,.84,.92,2.76,-2.78),...Uo([1.8,-1.75],.84,.38)),zn(t)}function $x(){const s=new J("#2d3036"),t=new J("#2b3550"),e=new J("#d8a784"),n=(r,o,a,c,h)=>le(new _e(r,8,6).translate(o,a,c),h),i=[...Uo([.62,-.62],0,.24)];i.push(Qt(.26,.2,1,0,.42,-.02,An),Qt(.34,.5,.07,0,.66,.46,yo),Qt(.3,.3,.6,0,.5,-.4,yo),Qt(.3,.07,.62,0,.7,-.28,An)),i.push(Qt(.6,.035,.035,0,1,.44,An),Qt(.05,.36,.05,0,.84,.46,An),Qt(.14,.1,.05,0,.9,.52,lr),Qt(.12,.06,.04,0,.62,-.72,hr)),i.push(Qt(.46,.42,.42,0,.98,-.66,hn)),i.push(Qt(.34,.16,.46,0,.8,-.02,t),Qt(.12,.4,.14,-.17,.56,.16,t),Qt(.12,.4,.14,.17,.56,.16,t)),i.push(le(new ie(.38,.54,.22).rotateX(.22).translate(0,1.13,-.08),s));for(const r of[-1,1])i.push(le(new ie(.1,.1,.5).rotateX(.35).translate(r*.24,1.15,.2),s),n(.05,r*.27,1.03,.43,e));return i.push(n(.135,0,1.56,.02,hn),Qt(.2,.07,.03,0,1.56,.14,dr)),zn(i)}function tE(){const t=new J("#c23a2c"),e=new J("#8f959c"),n=[Fo(4.7,1.22,.32,[[-4.7,3.1],[-4.7+.5,3.3],[4.7-.5,3.3],[4.7,3.1]],20,9,[1.4,2.6],{low:yo,roof:e,stripe:[1.02,1.4,t],every:4},.16)];for(const i of[-1,1])n.push(Qt(2,2.7,.05,0,1.7,i*(4.7-.01),dr),Qt(2.05,.5,.06,0,.6,i*4.7,yo),Qt(.3,.12,.05,-.7,.86,i*(4.7+.03),i>0?lr:hr),Qt(.3,.12,.05,.7,.86,i*(4.7+.03),i>0?lr:hr));return n.push(Qt(1.6,.25,2.2,0,3.4,0,e)),zn(n)}const Nn=new J(1,1,1),Oi=new J("#d6a583"),Vc=new J("#1c1c1e"),$s=(s,t,e,n,i,r,o=0)=>le(new Pc(s,t,2,8).scale(e,1,n).translate(0,i,o),r),Yr={hip:.86,shoulder:1.4,shoulderX:.225,hipX:.085};function eE(s){const t=[];return s===0?t.push($s(.15,.34,1.22,.78,1.17,Nn)):s===1?t.push($s(.15,.44,1.12,.8,1.1,Nn)):t.push(le(new te(.17,.25,1.1,10).scale(1,1,.8).translate(0,.9,0),Nn),$s(.15,.1,1.15,.8,1.38,Nn)),t.push(le(new te(.05,.055,.1,6).translate(0,1.51,0),Oi),le(new _e(.112,10,8).scale(.95,1.08,1).translate(0,1.64,.005),Oi)),s===0?t.push(le(new _e(.12,10,6,0,Math.PI*2,0,Math.PI*.52).translate(0,1.655,-.018),new J("#2a1e16"))):s===1?t.push(le(new _e(.125,10,6,0,Math.PI*2,0,Math.PI*.55).translate(0,1.655,-.02),new J("#4a2f1c")),le(new _e(.11,8,6).scale(1,1.5,.6).translate(0,1.52,-.08),new J("#4a2f1c"))):t.push(le(new _e(.128,10,8,0,Math.PI*2,0,Math.PI*.62).translate(0,1.65,-.02),new J("#c9c2b4")),le(new _e(.12,8,6).scale(1.05,1.2,.8).translate(0,1.5,-.04),new J("#c9c2b4"))),zn(t)}function _h(){return zn([$s(.048,.42,1,1,-.26,Nn),le(new _e(.05,6,5).translate(0,-.56,0),Oi)])}function yh(){return zn([$s(.07,.6,1,1,-.4,Nn),le(new ie(.11,.08,.25).translate(0,-.82,.045),Vc)])}function Vu(){const s=new J("#30343c"),t=new J("#2a1e16"),e=(i,r,o,a,c,h,l)=>le(new ie(i,r,o).translate(a,c,h),l),n=[e(.36,.5,.2,0,.78,-.02,Nn),le(new _e(.11,8,6).translate(0,1.17,0),Oi),le(new _e(.118,8,5,0,Math.PI*2,0,Math.PI*.52).translate(0,1.185,-.015),t)];for(const i of[-1,1])n.push(e(.14,.13,.44,i*.1,.53,.2,s),e(.12,.46,.12,i*.1,.24,.4,s),e(.11,.07,.24,i*.1,.035,.45,Vc),le(new ie(.09,.36,.1).rotateX(-.7).translate(i*.22,.78,.1),Nn),le(new _e(.045,6,5).translate(i*.2,.62,.24),Oi));return zn(n)}function Wc(s,t){const e=new J(t),n=s.attributes.color,i=s.attributes.aFx;for(let r=0;r<n.count;r++)i.getX(r)>.5&&n.setXYZ(r,e.r,e.g,e.b);return s.deleteAttribute("aFx"),s}function Wu(s="#30343c"){const t=new J(s),e=new J("#2a1e16"),n=(r,o,a,c,h,l,d)=>le(new ie(r,o,a).translate(c,h,l),d),i=[n(.38,.56,.21,0,1.17,0,Nn),le(new _e(.11,8,6).translate(0,1.62,0),Oi),le(new _e(.118,8,5,0,Math.PI*2,0,Math.PI*.52).translate(0,1.635,-.015),e)];for(const r of[-1,1])i.push(n(.15,.86,.16,r*.095,.47,0,t),n(.12,.07,.25,r*.095,.035,.05,Vc),le(new ie(.1,.5,.11).rotateX(-.9).translate(r*.24,1.22,.2),Nn),le(new _e(.048,6,5).translate(r*.24,1.07,.4),Oi));return zn(i)}const Ch={1:16,2:13.5,3:11.5,4:10,5:10,6:8,7:5,9:9.5},oo=["#f4f4f2","#f4f4f2","#d0d2d4","#2a2c30","#1f3b70","#8a1c1c","#7d8a93","#4a5a3a","#c9b48a","#9a9ea3"],nE=[{len:4.4,r:1.3,sf:1,colors:oo},{len:11.5,r:2.6,sf:.85,colors:["#d8322a","#2f6db3","#e2b021","#2f9e97","#7a4fa3"]},{len:4.4,r:1.3,sf:1.05,colors:["#f2c200"]},{len:5.2,r:1.5,sf:.95,colors:["#f4f4f2","#e9e4d2","#2f6db3","#f4f4f2","#9aa0a6","#e2b021"]},{len:5.6,r:1.5,sf:.9,colors:["#f4f4f2","#f4f4f2","#2f5d9a","#b3261e","#d0d2d4"]},{len:1.9,r:.6,sf:1.15,colors:["#d8322a","#f2c200","#2f9e60","#f47b20","#f4f4f2"]}],wh=["#2b3550","#30343c","#1e1e1e","#5a5146","#6b6f78","#3d4a5c","#7a6a55","#22303f"],Ih=["#2d4a7a","#7a2d2d","#3d3d3d","#d9d2c3","#5b7a3a","#a86b2d","#6b4a8a","#c94f3d","#1e1e1e","#8fa8c8","#e6e1d6"],Sh=new jt().makeScale(0,0,0),iE=new J(1.6,.12,.06),sE=new J(.5,.03,.02),bh=s=>s.code>=2&&s.code<=7&&!s.bridge&&s.len>20;class rE{constructor(t,e,n,i,r,o,a=90){this.R=t,this.G=e,this.sig=n,this.nCar=r,this.nPed=o,this.nPark=a,this.cars=[],this.peds=[],this.kindMesh=[],this.pedBodies=[],this.pedLimbs=[],this.obstacles=[],this.hold=new Map,this.blockers=[],this.tmpM=new jt,this.q=new $e,this.e=new Ge,this.P=new L,this.S=new L(1,1,1),this.onPedHit=null,this.pedD=new Map,this.catMesh=null,this.cats=[],this.catAt=[1e9,1e9],this.meowT=6,this.onMeow=null,this.parkMesh=null,this.parked=[],this.parkAt=[1e9,1e9],this.driveWays=t.ways.filter(u=>u.code!==8&&u.code!==7&&u.len>25),this.walkWays=t.ways.filter(u=>u.code>=2&&u.code<=7&&!u.bridge&&u.len>20),new he({vertexColors:!0});const c=(u,A,m,p=1)=>u.flatMap(g=>[-A,A].map(v=>zc(0).scale(p,p,p).translate(v,m,g)));this.carMesh=new oe(ue([gc("#ffffff",0),...c([Ee.wheelZ,-1.36],Ee.wheelX,Ee.wheelR)]),zu(),r);const h=Hu(),l=u=>Math.max(3,Math.ceil(r*u)+2),d=new oe(ue([gc("#ffffff",0),Qt(.56,.15,.22,0,1.55,-.3,new J("#fff6c8")),...c([Ee.wheelZ,-1.36],Ee.wheelX,Ee.wheelR)]),this.carMesh.material,l(.3));this.kindMesh=[this.carMesh,new oe(Zx(),h,l(.14)),d,new oe(Kx(),h,l(.22)),new oe(jx(),h,l(.18)),new oe($x(),h,l(.22))],this.headMesh=new oe(_o(!0),new qe({color:"#fff4d6"}),r+4),this.tailMesh=new oe(_o(!1),new qe({color:"#ffffff"}),r+4),this.beamMat=new qe({map:vo(!1),transparent:!0,opacity:0,blending:xs,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12}),this.beamMesh=new oe(new on(5,11).rotateX(-Math.PI/2).translate(0,.14,7),this.beamMat,r+4),this.beamMesh.count=0,this.beamMesh.frustumCulled=!1,this.beamMesh.renderOrder=4,this.beamMesh.visible=!1,i.add(this.beamMesh);const f=Gc(new he({vertexColors:!0}));this.pedBodies=[0,1,2].map(u=>new oe(eE(u),f,o)),this.pedLimbs=[_h(),_h(),yh(),yh()].map(u=>new oe(u,f,o));for(const u of[...this.kindMesh,this.headMesh,this.tailMesh,...this.pedBodies,...this.pedLimbs])u.count=0,u.frustumCulled=!1,u.castShadow=u!==this.headMesh&&u!==this.tailMesh,i.add(u)}rnd(t){return t[Math.floor(Math.random()*t.length)]}pose(t,e,n,i){const r=n===1?e:t.len-e,o=t.cum;let a=0,c=0,h=o.length-1;for(;c<h;){const C=c+h+1>>1;o[C]<=r?c=C:h=C-1}a=Math.min(c,o.length-2);const l=Math.max(0,Math.min(1,(r-o[a])/(o[a+1]-o[a]||1))),d=t.pts[2*a],f=t.pts[2*a+1],u=t.pts[2*a+2],A=t.pts[2*a+3];let m=(u-d)*n,p=(A-f)*n;const g=Math.hypot(m,p)||1;m/=g,p/=g;const v=-p,E=m;if(t.hw){const C=this.R.halfAt(t,a,l),B=t.width/2;i=Math.abs(i)<=B?i*(C/B):Math.sign(i)*Math.max(.3,C-.5)}const x=d+(u-d)*l+v*i,I=f+(A-f)*l+E*i,_=t.ys?this.R.yAt(t,a)*(1-l)+this.R.yAt(t,a+1)*l:this.G.H(x,I);return{x,y:_,z:I,dx:m,dz:p}}parkSides(t){return t.bridge||t.code<4||t.code>6||t.len<40?0:(t.oneway?t.width>=8:t.width>=10)?2:t.oneway&&t.width>=6?1:0}laneOff(t){const e=this.parkSides(t),n=t.width/2;if(e&&t.oneway)return e===2?0:-Math.max(0,Math.min(.6,n-2.4));const i=t.oneway?t.lanes>=2?(Math.random()<.5?-1:1)*t.width/4:0:Math.min(t.width/4,2.2)*(t.lanes>=4?1.4:1);return e?Math.min(i,n-3.2):i}spawnCar(t,e,n,i,r,o){for(let a=0;a<30;a++){const c=Math.random()*Math.PI*2,h=(o?30:120)+Math.pow(Math.random(),1.4)*(o?330:260),l=Math.random()<.65,d=this.R.nearest(e+Math.cos(c)*h,n+Math.sin(c)*h,70,I=>I.code!==8&&I.code!==7&&I.len>25&&(!l||I.code<=4));if(!d)continue;const f=Math.hypot(d.px-e,d.pz-n);if(f<(o?25:110)||f>420||!o&&((d.px-e)*i+(d.pz-n)*r)/f>.5&&f<250)continue;const u=d.w,A=u.oneway||Math.random()<.5?1:-1,m=u.cum[d.k]+(u.cum[d.k+1]-u.cum[d.k])*d.t,p=A===1?m:u.len-m;if(this.cars.some(I=>I.alive&&I.way===u&&I.dir===A&&Math.abs(I.s-p)<12))continue;const g=Math.random();let v=g<.17?2:g<.27?3:g<.34?4:g<.45?5:g<.52?1:0;v===1&&u.code>3&&(v=0),v===4&&u.code>5&&(v=3);const E=nE[v],x=t||{};Object.assign(x,{way:u,dir:A,s:p,v:Ch[u.code]*.7,lane:this.laneOff(u)+(v===5?.5:0),kind:v,col:new J(this.rnd(E.colors)),stun:0,honk:0,len:E.len,alive:!0,x:0,y:0,z:0,yaw:0,pitch:0,ox:0,oz:0,brk:0,pedWait:0,sf:(.85+Math.random()*.3)*E.sf,nx:null,left:!1,yieldT:0,stuckT:0,roll:0,ghostT:0,atRed:!1});{const I=this.pose(u,p,A,x.lane);x.x=I.x,x.z=I.z,x.yaw=Math.atan2(I.dx,I.dz)}return x.ob={x:x.x,z:x.z,r:E.r,vx:0,vz:0,hit:()=>{x.stun=2.5,x.v=0}},x}return null}pickNext(t){const e=t.way,n=t.dir===1?e.b:e.a,r=this.R.nodes[n].ways.filter(d=>d.w!==e.i&&this.R.ways[d.w].code!==8&&this.R.ways[d.w].code!==7&&!(this.R.ways[d.w].oneway&&d.end===1));if(t.nx=null,t.left=!1,!r.length)return;const[o,a]=(()=>{const d=this.pose(e,Math.max(0,e.len-3),t.dir,0);return[d.dx,d.dz]})();let c=r[0],h=-1e9,l=0;for(const d of r){const f=this.R.ways[d.w],u=d.end===0?1:-1,A=this.pose(f,3,u,0),m=(A.dx*o+A.dz*a)*.6+(5-Math.min(5,f.code))*.15+Math.random()*1.1;m>h&&(h=m,c=d,l=A.dx*-a+A.dz*o)}t.nx={w:c.w,end:c.end},t.left=l<-.45}nextWay(t){const e=t.way;t.nx||this.pickNext(t);const n=t.nx;return t.nx=null,t.left=!1,t.yieldT=0,n?(t.way=this.R.ways[n.w],t.dir=n.end===0?1:-1,t.s=0,t.lane=this.laneOff(t.way),!0):e.oneway?!1:(t.dir=t.dir===1?-1:1,t.s=0,!0)}update(t,e,n){const i=e.x,r=e.z,[o,a]=e.fwd;for(;this.cars.length<this.nCar;){const A=this.spawnCar(null,i,r,o,a,!0);if(!A)break;this.cars.push(A)}for(const A of this.cars)if(!A.alive||Math.hypot(A.x-i,A.z-r)>520){const m=this.spawnCar(A,i,r,o,a,!1);A.alive=!!m}for(const[A,m]of this.hold)m.t-=t,(m.t<=0||!m.a.alive)&&this.hold.delete(A);for(const A of this.cars){if(!A.alive)continue;const m=A.way;let p=(Ch[m.code]??9)*A.sf;A.stun>0&&(A.stun-=t,p=0);const g=m.len-A.s,v=A.dir===1?m.b:m.a,E=this.sig.stopDist(v);if(A.atRed=!1,E>0){const q=this.sig.state(v,m.i),rt=g-E;if(A.atRed=q!=="g"&&rt>-1&&rt<60,q!=="g"&&rt>-1&&!(q==="y"&&rt<A.v*.9))p=Math.min(p,Math.max(0,Math.sqrt(Math.max(0,2*3.5*(rt-1)))));else if(q==="g"&&rt>-1&&rt<16&&(!A.nx&&!A.left&&this.pickNext(A),A.left&&A.yieldT<7)){const at=this.pose(m,A.s,A.dir,0);let V=!1;for(const $ of this.cars){if($===A||!$.alive||$.way===m||($.dir===1?$.way.b:$.way.a)!==v)continue;const ot=$.way.len-$.s;if(!(ot>E+24||$.v<1.2&&ot>E-1)&&Math.sin($.yaw)*at.dx+Math.cos($.yaw)*at.dz<-.6){V=!0;break}}if(!V&&e.speed>3){const $=this.R.nodes[v],ot=$.x-i,ct=$.z-r,xt=Math.hypot(ot,ct);xt<E+30&&xt>2&&(e.vx*ot+e.vz*ct)/(xt*e.speed)>.8&&(e.vx*at.dx+e.vz*at.dz)/e.speed<-.6&&(V=!0)}V&&(p=Math.min(p,Math.max(0,Math.sqrt(Math.max(0,2*3.5*(rt-1))))),A.v<.5&&(A.yieldT+=t))}}else if(g<18&&this.R.nodes[v].ways.length>=3){p=Math.min(p,6.5);const q=this.hold.get(v);q&&q.a!==A?p=Math.min(p,Math.max(0,Math.sqrt(Math.max(0,2*3.5*(g-7))))):g<11&&this.hold.set(v,{a:A,t:5})}const x=this.pose(m,A.s,A.dir,A.lane);let I=1e9;const _=(q,rt,at)=>{const V=q-x.x,$=rt-x.z,ot=V*x.dx+$*x.dz;ot<=0||ot>30||Math.abs(-V*x.dz+$*x.dx)>2.2||(I=Math.min(I,ot-at/2-A.len/2))};A.ghostT>0?A.ghostT-=t:A.stuckT>30&&!A.atRed&&(A.ghostT=5,A.stuckT=0);const C=A.ghostT>0;if(!C)for(const q of this.cars)q!==A&&q.alive&&Math.abs(q.x-x.x)<32&&Math.abs(q.z-x.z)<32&&_(q.x,q.z,q.len);if(_(i,r,4.4),!C){for(let q=0;q<this.blockers.length;q+=4)if(Math.abs(this.blockers[q]-x.x)<34&&Math.abs(this.blockers[q+1]-x.z)<34){if(this.blockers[q+2]*x.dx+this.blockers[q+3]*x.dz<-.3)continue;_(this.blockers[q],this.blockers[q+1],9.6)}}if(A.pedWait<6){let q=!1;for(const rt of this.peds){if(!rt.alive||Math.abs(rt.x-x.x)>16||Math.abs(rt.z-x.z)>16)continue;const at=rt.x-x.x,V=rt.z-x.z,$=at*x.dx+V*x.dz;$<=A.len/2||$>14+A.len/2||Math.abs(-at*x.dz+V*x.dx)>1.35||(I=Math.min(I,$-A.len/2-.4),q=!0)}q&&A.v<.5?A.pedWait+=t:q||(A.pedWait=0)}else A.pedWait+=t,A.pedWait>9&&(A.pedWait=0);I<1e8&&(p=Math.min(p,Math.max(0,(I-3)*.9)),I<6&&Math.hypot(i-x.x,r-x.z)<9&&e.speed<1&&(A.honk+=t)),A.brk=p<A.v-.3||A.v<.3&&p<.3?1:Math.max(0,A.brk-t*4);const B=p>A.v?2.6:6;if(A.v+=Math.sign(p-A.v)*Math.min(Math.abs(p-A.v),B*t),A.s+=A.v*t,A.stuckT=A.v<.3&&!A.atRed?A.stuckT+t:A.v<.3?A.stuckT:0,A.stuckT>45&&Math.hypot(A.x-i,A.z-r)>90){A.alive=!1;continue}let y=!1;if(A.s>=m.len){const q=this.hold.get(v);q&&q.a===A&&(q.t=Math.min(q.t,1.6));const rt=A.s-m.len;if(!this.nextWay(A)){A.alive=!1;continue}A.s=rt,y=!0}const M=this.pose(A.way,A.s,A.dir,A.lane);y&&A.x!==0&&(A.ox=A.x+Math.sin(A.yaw)*A.v*t-M.x,A.oz=A.z+Math.cos(A.yaw)*A.v*t-M.z,Math.hypot(A.ox,A.oz)>9&&(A.ox=A.oz=0));const S=Math.exp(-t*Math.max(.8,A.v*.28));A.ox*=S,A.oz*=S;const w=M.x+A.ox,D=M.z+A.oz,P=w-A.x,Q=D-A.z,F=Math.hypot(P,Q);let N=(F>.02&&A.x!==0&&F<3?Math.atan2(P,Q):Math.atan2(M.dx,M.dz))-A.yaw;N=Math.atan2(Math.sin(N),Math.cos(N)),A.yaw+=N*Math.min(1,t*7),A.ob.vx=P/Math.max(t,.001),A.ob.vz=Q/Math.max(t,.001),A.x=w,A.z=D;const H=A.way.ys?M.y:this.G.H(M.x+M.dx*1.5,M.z+M.dz*1.5),K=A.way.ys?M.y:this.G.H(M.x-M.dx*1.5,M.z-M.dz*1.5);if(A.y=A.way.ys?M.y+.05:(H+K)/2,A.pitch=Math.atan2(H-K,3),A.way.ys)A.roll=0;else{const q=this.G.H(M.x-M.dz*.8,M.z+M.dx*.8),rt=this.G.H(M.x+M.dz*.8,M.z-M.dx*.8);A.roll+=(Math.atan2(q-rt,1.6)-A.roll)*Math.min(1,t*8),A.y=Math.max(A.y,(q+rt)/2-.05)}A.ob.x=A.x,A.ob.z=A.z}this.obstacles=this.cars.filter(A=>A.alive&&Math.hypot(A.x-i,A.z-r)<30).map(A=>A.ob),this.updateParked(i,r);let c=0;const h=[0,0,0,0,0,0],l=this.tmpM,d=this.q,f=this.P,u=this.S;for(const A of this.cars){if(!A.alive)continue;this.e.set(-A.pitch,A.yaw,-A.roll,"YXZ"),d.setFromEuler(this.e),f.set(A.x,A.y,A.z),l.compose(f,d,u);const m=this.kindMesh[A.kind];h[A.kind]>=m.instanceMatrix.count||(m.setMatrixAt(h[A.kind],l),m.setColorAt(h[A.kind]++,A.col),c<this.beamMesh.instanceMatrix.count&&(this.beamMesh.setMatrixAt(c,l),A.kind===0||A.kind===2?(this.headMesh.setMatrixAt(c,l),this.tailMesh.setMatrixAt(c,l),this.tailMesh.setColorAt(c,A.brk>.3?iE:sE)):(this.headMesh.setMatrixAt(c,Sh),this.tailMesh.setMatrixAt(c,Sh)),c++))}this.kindMesh.forEach((A,m)=>{A.count=h[m],A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0)}),this.headMesh.count=this.tailMesh.count=this.beamMesh.count=c,this.beamMat.opacity=n*.3,this.beamMesh.visible=n>.05;for(const A of[this.headMesh,this.tailMesh,this.beamMesh])A.instanceMatrix.needsUpdate=!0;this.tailMesh.instanceColor&&(this.tailMesh.instanceColor.needsUpdate=!0),this.updatePeds(t,e)}near(t,e,n){for(const i of this.cars)if(i.alive&&Math.abs(i.x-t)<n&&Math.abs(i.z-e)<n)return!0;return!1}pedSide(t,e=1){if(t.code===7)return(Math.random()-.5)*t.width*.8;const n=t.width/2+.7+Math.random()*1.3;return t.oneway&&t.code<=5?n*e:n*(Math.random()<.5?-1:1)}spawnPed(t,e,n,i){for(let r=0;r<20;r++){const o=this.R.nearest(e+(Math.random()-.5)*360,n+(Math.random()-.5)*360,50,bh);if(!o)continue;const a=Math.hypot(o.px-e,o.pz-n);if(a<(i?12:80)||a>180)continue;const c=o.w,h=Math.random()<.5?1:-1,l=c.cum[o.k]+(c.cum[o.k+1]-c.cum[o.k])*o.t,d=t||{},f=Math.random()<.07;Object.assign(d,{way:c,dir:h,s:h===1?l:c.len-l,side:this.pedSide(c,h),v:1.05+Math.random()*.6,ex:0,ez:0,tx:0,tz:0,hold:0,ox:0,oz:0,nw:-1,ne:0,ns:0,cu:1,cx0:0,cz0:0,cd:1,chk:Math.random(),x:0,y:0,z:0,yaw:0,ph:Math.random()*6,col:new J(this.rnd(Ih)),col2:new J(this.rnd(wh)),variant:Math.random()<.45?0:Math.random()<.7?1:2,alive:!0,wait:0,sc:f?.6+Math.random()*.12:.9+Math.random()*.18,run:0});{const u=this.pose(d.way,d.s,d.dir,d.side);d.x=u.x,d.z=u.z,d.yaw=Math.atan2(u.dx,u.dz)}return d}return null}pedDist(t){const e=this.sig.stopDist(t);if(e>0)return e-2.2;let n=this.pedD.get(t);if(n===void 0){n=0;for(const i of this.R.nodes[t].ways){const r=this.R.ways[i.w];r.code!==7&&r.code!==8&&(n=Math.max(n,r.width/2))}n=Math.max(2,n+1.2),this.pedD.set(t,n)}return n}pedTurn(t){const e=t.way,n=t.dir===1?e.b:e.a,i=this.R.nodes[n],r=this.sig.stopDist(n),o=this.pedDist(n),a=t.x-t.ex,c=t.z-t.ez;if(t.nw<0){const A=i.ways.filter(x=>x.w!==e.i&&bh(this.R.ways[x.w]));if(!A.length||Math.random()<.15){t.dir=t.dir===1?-1:1,t.s=Math.min(Math.max(.5,e.len-3),o),t.side=-t.side;return}const m=this.rnd(A),p=this.R.ways[m.w],g=m.end===0?1:-1,v=Math.max(.5,Math.min(p.len-3,o));let E=this.pedSide(p,g);if(p.code!==7&&!(p.oneway&&p.code<=5)){const x=this.pose(p,v,g,E),I=this.pose(p,v,g,-E);Math.hypot(I.x-a,I.z-c)<Math.hypot(x.x-a,x.z-c)&&(E=-E)}t.nw=m.w,t.ne=m.end,t.ns=E}const h=this.R.ways[t.nw],l=t.ne===0?1:-1,d=Math.max(.5,Math.min(h.len-3,o)),f=this.pose(h,d,l,t.ns),u=Math.hypot(f.x-a,f.z-c);if(r>0&&u>5){const A=this.pose(e,t.s,t.dir,0),m=(f.x-A.x)*-A.dz+(f.z-A.z)*A.dx,p=e.code!==7&&Math.abs(m)>1.5&&m*t.side<0,g=this.sig.state(n,e.i);if(p?g!=="r":g!=="g"){t.wait=.4;return}}t.way=h,t.dir=l,t.s=d,t.side=t.ns,t.nw=-1,t.ox=t.oz=0,u>.3&&u<45&&(t.cx0=a,t.cz0=c,t.cd=u,t.cu=0)}updatePeds(t,e){const n=e.x,i=e.z,r=e.speed;for(;this.peds.length<this.nPed;){const u=this.spawnPed(null,n,i,!0);if(!u)break;this.peds.push(u),Math.random()<.3&&this.peds.length<this.nPed&&this.peds.push({...u,side:u.side+(u.side<0?-.62:.62),ph:u.ph+1.7,col:new J(this.rnd(Ih)),col2:new J(this.rnd(wh)),variant:Math.floor(Math.random()*3),sc:.9+Math.random()*.18})}for(const u of this.peds)if(!u.alive||Math.hypot(u.x-n,u.z-i)>215){const A=this.spawnPed(u,n,i,!1);u.alive=!!A}let o=0;const a=[0,0,0],c=this.tmpM,h=this.q,l=this.P,d=new L,f=this.e;for(const u of this.peds){if(!u.alive)continue;d.setScalar(u.sc);const A=u.x-n,m=u.z-i,p=Math.hypot(A,m);if(u.run=Math.max(0,u.run-t*1.5),p<16&&r>1.5){const H=e.vx/r,K=e.vz/r,q=A*H+m*K,rt=-A*K+m*H;if(q>-1.5&&q<3+r*1.25&&Math.abs(rt)<2.4){const at=rt>=0?1:-1,V=3.1-Math.abs(rt);u.tx=u.ex-K*at*V,u.tz=u.ez+H*at*V;const $=Math.hypot(u.tx,u.tz);$>5&&(u.tx*=5/$,u.tz*=5/$),u.hold=1.6,u.run=1}}if(u.hold>0)u.hold-=t;else{const H=Math.exp(-t*.9);u.tx*=H,u.tz*=H}const g=Math.min(1,t*6);u.ex+=(u.tx-u.ex)*g,u.ez+=(u.tz-u.ez)*g;const v=u.wait<=0;if(v?u.cu<1?u.cu=Math.min(1,u.cu+u.v*t/u.cd):u.s+=u.v*t:u.wait-=t,u.cu>=1&&v){const H=this.pedDist(u.dir===1?u.way.b:u.way.a);u.s>u.way.len-H&&(u.s=Math.max(0,u.way.len-H),this.pedTurn(u))}if(u.chk-=t,u.chk<=0&&u.cu>=1&&u.way.code!==7){u.chk=.8+Math.random()*.4;const H=this.pose(u.way,u.s,u.dir,u.side),K=this.R.nearest(H.x,H.z,12,q=>q!==u.way&&q.code!==7&&q.code!==8&&!q.bridge);K&&K.d<this.R.halfAt(K.w,K.k,K.t)+.4&&Math.abs(u.side)<u.way.width/2+9&&(u.side+=Math.sign(u.side||1)*1.2)}const E=this.pose(u.way,u.s,u.dir,u.side);let x=E.x+u.ex,I=E.z+u.ez;u.cu<1&&(x=u.cx0+(E.x-u.cx0)*u.cu+u.ex,I=u.cz0+(E.z-u.cz0)*u.cu+u.ez);{const H=x-n,K=I-i,q=Math.hypot(H,K);if(q<1.5&&q>.01){const rt=(1.5-q)/q;u.ex+=H*rt,u.ez+=K*rt,u.tx=u.ex,u.tz=u.ez,u.hold=1,x+=H*rt,I+=K*rt}}const _=x-u.x,C=I-u.z,B=Math.hypot(_,C),y=B/Math.max(t,.001);let S=(B>.004&&B<2?Math.atan2(_,C):Math.atan2(E.dx,E.dz))-u.yaw;S=Math.atan2(Math.sin(S),Math.cos(S)),u.yaw+=S*Math.min(1,t*9);const w=y>.25&&B<2;if(w&&(u.ph+=Math.min(y,5)*t*3.6),u.x=x,u.z=I,u.y=this.G.H(x,I)+(u.way.code!==7&&u.cu>=1?.12:.03),o>=this.nPed)continue;const D=w?Math.sin(u.ph)*(.5+.35*u.run):0,P=w?Math.abs(Math.cos(u.ph))*.035*u.sc:0,Q=Math.sin(u.yaw),F=Math.cos(u.yaw),G=u.y+P;f.set(w?.05+.12*u.run:0,u.yaw,0,"YXZ"),h.setFromEuler(f),l.set(u.x,G,u.z),c.compose(l,h,d);const N=this.pedBodies[u.variant];N.setMatrixAt(a[u.variant],c),N.setColorAt(a[u.variant]++,u.col);for(let H=0;H<4;H++){const K=H<2,q=(H%2?1:-1)*(K?Yr.shoulderX:Yr.hipX)*u.sc,rt=(K?Yr.shoulder:Yr.hip)*u.sc,at=(H%2?1:-1)*(K?-D*.8:D);!K&&u.variant===2?f.set(at*.35,u.yaw,0,"YXZ"):f.set(at,u.yaw,0,"YXZ"),h.setFromEuler(f),l.set(u.x+F*q,G+rt,u.z-Q*q),c.compose(l,h,d);const V=this.pedLimbs[H];V.setMatrixAt(o,c),V.setColorAt(o,K?u.col:u.col2)}o++}this.pedBodies.forEach((u,A)=>{u.count=a[A],u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)});for(const u of this.pedLimbs)u.count=o,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0);this.updateCats(n,i,r)}updateCats(t,e,n){if(!this.catMesh){const i=o=>(o=o.index?o.toNonIndexed():o,o.deleteAttribute("uv"),o),r=ue([i(new _e(1,8,6).scale(.1,.15,.13).translate(0,.15,0)),i(new _e(1,8,6).scale(.085,.1,.09).translate(0,.2,.05)),i(new _e(.075,8,6).translate(0,.35,.07)),i(new sr(.03,.06,4).translate(-.045,.43,.06)),i(new sr(.03,.06,4).translate(.045,.43,.06)),i(new te(.018,.022,.3,5).rotateZ(Math.PI/2).rotateY(.5).translate(.1,.03,-.12))]);this.catMesh=new oe(r,new he,14),this.catMesh.count=0,this.catMesh.frustumCulled=!1,this.catMesh.castShadow=!0,this.carMesh.parent.add(this.catMesh)}if(Math.hypot(t-this.catAt[0],e-this.catAt[1])>40){this.catAt=[t,e];const i=150,r=[],o=["#d98a3d","#2a2a2a","#f1ede4","#8a8a86","#c9a26b","#5b4a3a","#e6c9a0"],a=(h,l,d)=>{const f=Math.sin(h*12.9898+l*78.233+d*37.719)*43758.5453;return f-Math.floor(f)};for(const h of this.R.ways)if(!(h.code<4||h.code>7||h.bridge||h.len<30||Math.hypot(h.pts[0]-t,h.pts[1]-e)>i+h.len))for(let l=0,d=Math.floor(h.len/35);l<d;l++){if(a(h.i,l,3)>.16)continue;const f=a(h.i,l,5)<.5?-1:1,u=this.pose(h,12+l*35,1,f*(h.width/2+2.1)),A=Math.hypot(u.x-t,u.z-e);A<i&&r.push([u.x,u.z,Math.atan2(u.dx,u.dz)-f*(1.2+a(h.i,l,9)),Math.floor(a(h.i,l,11)*o.length),A])}r.sort((h,l)=>h[4]-l[4]),this.cats=r.slice(0,14);const c=new J;this.cats.forEach(([h,l,d,f],u)=>{this.q.setFromAxisAngle(new L(0,1,0),d),this.P.set(h,this.G.H(h,l)+.1,l),this.tmpM.compose(this.P,this.q,this.S),this.catMesh.setMatrixAt(u,this.tmpM),this.catMesh.setColorAt(u,c.set(o[f]))}),this.catMesh.count=this.cats.length,this.catMesh.instanceMatrix.needsUpdate=!0,this.catMesh.instanceColor&&(this.catMesh.instanceColor.needsUpdate=!0)}this.meowT-=1/60,this.meowT<0&&n<4&&this.cats.some(i=>Math.hypot(i[0]-t,i[1]-e)<9)&&(this.meowT=7+Math.random()*8,this.onMeow?.())}updateParked(t,e){if(this.parkMesh||(this.parkMesh=new oe(this.carMesh.geometry,this.carMesh.material,this.nPark),this.parkMesh.castShadow=!0,this.parkMesh.frustumCulled=!1,this.parkMesh.count=0,this.carMesh.parent.add(this.parkMesh)),Math.hypot(t-this.parkAt[0],e-this.parkAt[1])>50){this.parkAt=[t,e];const n=230,i=[],r=(f,u,A)=>{const m=Math.sin(f*12.9898+u*78.233+A*37.719)*43758.5453;return m-Math.floor(m)};for(const f of this.R.ways){const u=this.parkSides(f);if(!u)continue;const A=u===2;if(Math.hypot(f.pts[0]-t,f.pts[1]-e)>n+f.len)continue;const m=6.4,p=Math.floor((f.len-28)/m);for(let g=0;g<p;g++)for(const v of A?[-1,1]:[1]){if(r(f.i,g,v)>.42)continue;const E=14+(g+.5)*m,x=f.width/2,I=this.pose(f,E,1,v*(x-1.08));if(f.hw&&this.R.halfAt(f,Math.min(f.hw.length-2,Math.floor(E/5)))<x-.2)continue;const _=Math.hypot(I.x-t,I.z-e);_>n||i.push([I.x,I.z,Math.atan2(I.dx,I.dz)+(v<0&&!f.oneway?Math.PI:0),Math.floor(r(f.i,g,7)*oo.length),_])}}i.sort((f,u)=>f[4]-u[4]);const o=this.tmpM,a=this.q,c=this.P,h=this.S,l=new J;let d=0;this.parked=[];for(const[f,u,A,m]of i.slice(0,this.nPark)){const p=this.G.H(f+Math.sin(A)*1.4,u+Math.cos(A)*1.4),g=this.G.H(f-Math.sin(A)*1.4,u-Math.cos(A)*1.4);this.e.set(-Math.atan2(p-g,2.8),A,0,"YXZ"),a.setFromEuler(this.e),c.set(f,(p+g)/2,u),o.compose(c,a,h),this.parkMesh.setMatrixAt(d,o),this.parkMesh.setColorAt(d++,l.set(oo[m]==="#f2c200"?"#8a8f96":oo[m]));for(const v of[-1.1,1.1])this.parked.push({x:f+Math.sin(A)*v,z:u+Math.cos(A)*v,r:-.25,vx:0,vz:0})}this.parkMesh.count=d,this.parkMesh.instanceMatrix.needsUpdate=!0,this.parkMesh.instanceColor&&(this.parkMesh.instanceColor.needsUpdate=!0)}for(const n of this.parked)Math.abs(n.x-t)<12&&Math.abs(n.z-e)<12&&this.obstacles.push(n)}dots(){return this.cars.filter(t=>t.alive).map(t=>[t.x,t.z])}}const gn=4;class oE{constructor(t,e,n){this.cv=t;const[i,r,o,a]=n.bounds;this.x0=i,this.z0=r;const c=Math.ceil((o-i)/gn),h=Math.ceil((a-r)/gn);this.bg=document.createElement("canvas"),this.bg.width=c,this.bg.height=h;const l=this.bg.getContext("2d"),d=l.createImageData(c,h);for(let f=0;f<h;f++)for(let u=0;u<c;u++){const A=n.kindAt(i+u*gn,r+f*gn),m=(f*c+u)*4,p=A===1?[38,70,92]:A===2?[70,92,58]:[58,60,64];d.data[m]=p[0],d.data[m+1]=p[1],d.data[m+2]=p[2],d.data[m+3]=255}l.putImageData(d,0,0),l.lineCap=l.lineJoin="round";for(const f of[0,1])for(const u of e.ways){if(u.code===8)continue;const A=u.code<=3;if(f===0&&!A)l.strokeStyle="#8b8d92",l.lineWidth=Math.max(1.2,u.width/gn);else if(f===1&&A)l.strokeStyle="#d9d2bd",l.lineWidth=Math.max(2,u.width/gn);else continue;l.beginPath();for(let m=0;m<u.pts.length;m+=2){const p=(u.pts[m]-i)/gn,g=(u.pts[m+1]-r)/gn;m?l.lineTo(p,g):l.moveTo(p,g)}l.stroke()}this.ctx=t.getContext("2d")}draw(t,e,n,i,r=[]){const o=this.cv,a=this.ctx,c=o.classList.contains("big"),h=c?600:300;o.width!==h&&(o.width=o.height=h);const l=c?.5:1.15;a.save(),a.fillStyle="#26292e",a.fillRect(0,0,h,h),a.translate(h/2,h/2),c||a.rotate(Math.PI+t.yaw),a.scale(l,l);const d=(t.x-this.x0)/gn,f=(t.z-this.z0)/gn;a.drawImage(this.bg,-d,-f);const u=(A,m)=>[(A-this.x0)/gn-d,(m-this.z0)/gn-f];if(n.length>=4){a.strokeStyle="#ffd84a",a.lineWidth=3.2/l*1.6,a.lineJoin=a.lineCap="round",a.beginPath();for(let A=0;A<n.length;A+=2){const[m,p]=u(n[A],n[A+1]);A?a.lineTo(m,p):a.moveTo(m,p)}a.stroke()}a.fillStyle="#e8e8e8";for(const[A,m]of i.dots()){const[p,g]=u(A,m);a.fillRect(p-1.2,g-1.2,2.4,2.4)}a.textAlign="center",a.textBaseline="middle";for(const A of r){const[m,p]=u(A.x,A.z);a.save(),a.translate(m,p),c||a.rotate(-(Math.PI+t.yaw)),a.scale(1/l,1/l),a.font=`bold ${c?20:15}px system-ui, sans-serif`,a.lineWidth=3,a.strokeStyle="#1b1e24",a.fillStyle=A.found?"#ffd84a":"#ffffff";const g=A.found?"★":"?";a.strokeText(g,0,0),a.fillText(g,0,0),c&&A.found&&(a.font="12px system-ui, sans-serif",a.strokeText(A.name,0,16),a.fillStyle="#fff",a.fillText(A.name,0,16)),a.restore()}if(e){const[A,m]=u(e.x,e.z);a.fillStyle="#ffd84a",a.strokeStyle="#1b1e24",a.lineWidth=2/l,a.beginPath(),a.arc(A,m,7/l,0,Math.PI*2),a.fill(),a.stroke()}a.restore(),a.save(),a.translate(h/2,h/2),c&&a.rotate(-t.yaw+Math.PI),a.fillStyle="#f2c200",a.strokeStyle="#1b1e24",a.lineWidth=2,a.beginPath(),a.moveTo(0,-12),a.lineTo(8,9),a.lineTo(0,4),a.lineTo(-8,9),a.closePath(),a.fill(),a.stroke(),a.restore()}}const Bh=700;class aE{constructor(){this.group=new Be,this.pos=new Float32Array(Bh*18),this.head=0,this.last=[null,null],this.NS=90,this.sp=new Float32Array(270),this.sc=new Float32Array(360),this.age=new Float32Array(90).fill(9),this.sh=0,this.emit=0;const t=new ee;t.setAttribute("position",new se(this.pos,3)),this.mesh=new Ot(t,new qe({color:789517,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-10})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.group.add(this.mesh);const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(.5,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,64,64);const r=new ee;r.setAttribute("position",new se(this.sp,3)),r.setAttribute("color",new se(this.sc,4)),this.smoke=new Rc(r,new Ro({map:new ii(e),size:2.4,sizeAttenuation:!0,transparent:!0,vertexColors:!0,depthWrite:!1})),this.smoke.frustumCulled=!1,this.smoke.renderOrder=6,this.group.add(this.smoke);for(let o=0;o<this.NS;o++)this.sp[o*3+1]=-999}update(t,e,n,i,r){if(e>.12){for(let o=0;o<2;o++){const a=n[o],c=this.last[o];if(c&&Math.hypot(a[0]-c[0],a[2]-c[2])<3&&Math.hypot(a[0]-c[0],a[2]-c[2])>.12){const h=this.head*18,l=.11,d=this.pos;this.head=(this.head+1)%Bh;const f=[c[0]-i*l,c[1]+.03,c[2]-r*l],u=[c[0]+i*l,c[1]+.03,c[2]+r*l],A=[a[0]-i*l,a[1]+.03,a[2]-r*l],m=[a[0]+i*l,a[1]+.03,a[2]+r*l];d.set([...f,...A,...u,...u,...A,...m],h),this.last[o]=a}else(!c||Math.hypot(a[0]-c[0],a[2]-c[2])>=3)&&(this.last[o]=a)}for(this.mesh.geometry.attributes.position.needsUpdate=!0,this.emit+=t*30*e;this.emit>1;){this.emit-=1;const o=n[Math.random()*2|0],a=this.sh;this.sh=(this.sh+1)%this.NS,this.sp[a*3]=o[0]+(Math.random()-.5)*.4,this.sp[a*3+1]=o[1]+.25,this.sp[a*3+2]=o[2]+(Math.random()-.5)*.4,this.age[a]=0}}else this.last[0]=this.last[1]=null;for(let o=0;o<this.NS;o++){const a=this.age[o]+=t;if(a>1.6){this.sc[o*4+3]=0;continue}this.sp[o*3+1]+=t*.9;const c=1-a/1.6;this.sc[o*4]=this.sc[o*4+1]=this.sc[o*4+2]=.82,this.sc[o*4+3]=.3*c}this.smoke.geometry.attributes.position.needsUpdate=!0,this.smoke.geometry.attributes.color.needsUpdate=!0}}const cE={ayasofya:"537’de İmparator I. Justinianus döneminde tamamlandı.",sultanahmet:"1609–1617 arasında yapıldı; altı minarelidir. Mimarı Sedefkâr Mehmed Ağa.",yenicami:"Yapımına 1597’de başlandı, 1665’te tamamlandı.",galata:"1348’de Cenevizliler tarafından yapıldı.",rustempasa:"Mimar Sinan’ın eseri (1560’lar); İznik çinileriyle ünlüdür.",nusretiye:"II. Mahmud yaptırdı, 1826’da tamamlandı. Mimarı Krikor Balyan.",ayatriada:"Taksim’deki Rum Ortodoks kilisesi; 1880’de ibadete açıldı.",stantoine:"İstiklal Caddesi’ndeki Katolik kilisesi; 1912’de tamamlandı. Mimarı Giulio Mongeri.",topkapi:"Fatih Sultan Mehmed 1460’larda yaptırdı; yaklaşık 400 yıl Osmanlı sarayı oldu.",dikilitas:"MÖ 15. yüzyılda Mısır’da III. Thutmose için yapıldı; 390’da I. Theodosius buraya diktirdi.",ormedikilitas:"Yapım tarihi kesin bilinmiyor; 10. yüzyılda VII. Konstantinos onarttı.",yilanlisutun:"MÖ 479’daki Plataia zaferi anısına Delfi’de dikildi; 4. yüzyılda buraya getirildi.",almancesmesi:"Alman İmparatoru II. Wilhelm’in hediyesi; 1901’de açıldı."},lE={topkapi:170,ayasofya:110,sultanahmet:110,yenicami:90,stantoine:70};class hE{constructor(t,e,n){this.R=t,this.lms=e,this.ui=n,this.found=new Set,this.ways=new Set,this.km=0,this.total=0,this.done=0,this.saveT=0,this.cardT=0,this.lastX=NaN,this.lastZ=NaN,this.chipT=0;for(const i of t.ways)i.code!==8&&(this.total+=i.len);try{const i=JSON.parse(localStorage.getItem("drv2_explore")||"null");if(i){for(const r of i.lm||[])e.some(o=>o.id===r)&&this.found.add(r);for(const r of i.ways||[])t.ways[r]&&(this.ways.add(r),this.done+=t.ways[r].len);this.km=i.km||0}}catch{}this.chip()}get markers(){return this.lms.map(t=>({x:t.x,z:t.z,found:this.found.has(t.id),name:t.name}))}get percent(){return this.total?this.done/this.total*100:0}chip(){this.ui.chip.textContent=`🧭 ${this.found.size}/${this.lms.length} · %${this.percent.toFixed(1).replace(".",",")} sokak · ${this.km.toFixed(1).replace(".",",")} km`}save(){try{localStorage.setItem("drv2_explore",JSON.stringify({lm:[...this.found],ways:[...this.ways],km:Math.round(this.km*100)/100}))}catch{}}reset(){this.found.clear(),this.ways.clear(),this.km=0,this.done=0,this.save(),this.chip()}update(t,e){if(!Number.isNaN(this.lastX)){const i=Math.hypot(e.x-this.lastX,e.z-this.lastZ);i<20&&(this.km+=i/1e3)}this.lastX=e.x,this.lastZ=e.z;const n=this.R.nearest(e.x,e.z,7,i=>i.code!==8,e.y);n&&!this.ways.has(n.w.i)&&(this.ways.add(n.w.i),this.done+=n.w.len);for(const i of this.lms)this.found.has(i.id)||Math.hypot(i.x-e.x,i.z-e.z)<(lE[i.id]??i.r??55)&&(this.found.add(i.id),this.save(),this.chip(),this.ui.cardTitle.textContent=`Keşfedildi: ${i.name}  (${this.found.size}/${this.lms.length})`,this.ui.cardText.textContent=i.fact||cE[i.id]||"",this.ui.card.classList.add("on"),this.cardT=9,this.ui.chime());this.cardT>0&&(this.cardT-=t,this.cardT<=0&&this.ui.card.classList.remove("on")),this.chipT+=t,this.chipT>1&&(this.chipT=0,this.chip()),this.saveT+=t,this.saveT>15&&(this.saveT=0,this.save())}}function uE(s){const t=document.createElement("canvas");t.width=t.height=s;const e=t.getContext("2d"),n=e.createImageData(s,s),i=new Float32Array(s*s);for(let o=0;o<4;o++){const a=4<<o,c=1/(o+1),h=[];for(let l=0;l<(a+1)*(a+1);l++)h.push(Math.random());for(let l=0;l<s;l++)for(let d=0;d<s;d++){const f=d/s*a,u=l/s*a,A=Math.floor(f),m=Math.floor(u),p=f-A,g=u-m,v=h[m*(a+1)+A],E=h[m*(a+1)+(A+1)%a],x=h[(m+1)%a*(a+1)+A],I=h[(m+1)%a*(a+1)+(A+1)%a],_=C=>C*C*(3-2*C);i[l*s+d]+=(v*(1-_(p))+E*_(p))*(1-_(g))*c+(x*(1-_(p))+I*_(p))*_(g)*c}}for(let o=0;o<s;o++)for(let a=0;a<s;a++){const c=i[o*s+(a+1)%s]-i[o*s+(a-1+s)%s],h=i[(o+1)%s*s+a]-i[(o-1+s)%s*s+a],l=(o*s+a)*4;n.data[l]=128+c*160,n.data[l+1]=128+h*160,n.data[l+2]=255,n.data[l+3]=255}e.putImageData(n,0,0);const r=new ii(t);return r.wrapS=r.wrapT=Ms,r}class AE{constructor(t){this.tex=uE(t?128:256),this.tex.repeat.set(160,160),this.mat=new Km({color:"#3f8ba3",specular:"#cfd8dc",shininess:170,normalMap:this.tex,normalScale:new ht(.5,.5),transparent:!0,opacity:.94}),this.mesh=new Ot(new on(16e3,16e3).rotateX(-Math.PI/2),this.mat),this.mesh.position.y=0,this.mesh.receiveShadow=!1,this.mesh.renderOrder=1,this.mesh.name="sea"}update(t,e,n){this.mesh.position.set(Math.round(n.x/100)*100,0,Math.round(n.z/100)*100),this.tex.offset.set(t*.004%1+this.mesh.position.x/100,t*.0025%1+this.mesh.position.z/100);const i=new J("#3f8ba3"),r=new J("#081320");this.mat.color.copy(i).lerp(r,e.night).lerp(new J("#4d5d66"),Math.max(0,e.fogAmt*.5)),this.mat.specular.setScalar((.24*(1-e.night)+.22*e.night)*(1-e.rainAmt*.5)),this.mat.normalScale.setScalar(.5+e.rainAmt*.4)}}function qu(s){s.index&&(s=s.toNonIndexed());const t=Object.keys(s.attributes);for(const e of t){const n=s.attributes[e],i=n.itemSize,r=n.array;for(let o=0;o<n.count;o+=3)for(let a=0;a<i;a++){const c=r[(o+1)*i+a];r[(o+1)*i+a]=r[(o+2)*i+a],r[(o+2)*i+a]=c}}return s.computeVertexNormals(),s}function Zn(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new J(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new se(i,3)),s.clearGroups(),s}function fE(){const s=(n,i,r,o,a)=>{const c=new Bs;return c.moveTo(-n,-i*.42),c.lineTo(-n,i*.2),c.quadraticCurveTo(-n,i*.42,0,i*.5),c.quadraticCurveTo(n,i*.42,n,i*.2),c.lineTo(n,-i*.42),c.quadraticCurveTo(n*.9,-i*.5,0,-i*.5),c.quadraticCurveTo(-n*.9,-i*.5,-n,-i*.42),Zn(qu(new fr(c,{depth:o,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,r,0)),a)},t=(n,i,r,o,a,c)=>Zn(new ie(n,i,r).translate(0,o,a),c),e=[s(4.2,36,-.6,1,"#23262b"),s(4.3,36.4,.4,1.6,"#f3f1ea"),t(7.4,2.3,24,3.15,-1,"#f3f1ea"),t(7.5,.8,22,3.3,-1,"#1e2a36"),t(6.4,2.1,15,5.3,-2,"#f3f1ea"),t(6.5,.7,13.5,5.5,-2,"#1e2a36"),t(7.8,.14,25,4.34,-1,"#d9d5c8"),t(6.8,.14,16,6.4,-2,"#d9d5c8"),t(3.6,1.7,3.6,7.3,2.5,"#f3f1ea"),Zn(new te(.9,1.1,3.2,10).translate(0,8,-4),"#e0a020"),Zn(new te(.95,.95,.6,10).translate(0,9.5,-4),"#1b1b1d"),Zn(new te(.06,.06,4,5).translate(0,9.5,4),"#d9d5c8")];return ue(e)}function Xu(){const s=new he({vertexColors:!0});return s.onBeforeCompile=t=>{t.uniforms.uNight=Oc,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (vColor.b > vColor.r * 2.0 && vColor.b < 0.08) totalEmissiveRadiance += vec3(1.0, 0.75, 0.42) * 1.1 * uNight;`)},s}function Yu(){const s=document.createElement("canvas");s.width=32,s.height=128;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,128);return e.addColorStop(0,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(10,0),t.lineTo(22,0),t.lineTo(32,128),t.lineTo(0,128),t.fill(),new qe({map:new ii(s),transparent:!0,depthWrite:!1})}class dE{constructor(t,e,n){this.group=new Be,this.boats=[],this.onHorn=null;const[i,r,o,a]=t.bounds,c=40,h=Math.floor((o-i)/c),l=Math.floor((a-r)/c),d=new Uint8Array(h*l);for(let I=0;I<l;I++)for(let _=0;_<h;_++){const C=i+(_+.5)*c,B=r+(I+.5)*c;let y=1;for(const[M,S]of[[0,0],[45,0],[-45,0],[0,45],[0,-45],[32,32],[-32,32],[32,-32],[-32,-32]])if(t.kindAt(C+M,B+S)!==ki){y=0;break}d[I*h+_]=y}const f=(I,_)=>{const C=Math.floor((I-i)/c),B=Math.floor((_-r)/c);let y=-1,M=1e9;for(let S=Math.max(0,B-14);S<=Math.min(l-1,B+14);S++)for(let w=Math.max(0,C-14);w<=Math.min(h-1,C+14);w++)if(d[S*h+w]){const D=(w-C)**2+(S-B)**2;D<M&&(M=D,y=S*h+w)}return y},u=I=>{const _=new Int32Array(h*l).fill(-2);_[I]=-1;const C=[I];for(let B=0;B<C.length;B++){const y=C[B],M=y%h,S=y/h|0;for(const[w,D]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const P=M+w,Q=S+D;if(P<0||Q<0||P>=h||Q>=l)continue;const F=Q*h+P;!d[F]||_[F]!==-2||(_[F]=y,C.push(F))}}return{prev:_,reach:C}};for(const I of n)for(let _=0;_<I.length;_+=2){const C=Math.floor((I[_]-i)/c),B=Math.floor((I[_+1]-r)/c);for(let y=B-2;y<=B+2;y++)for(let M=C-2;M<=C+2;M++)M>=0&&y>=0&&M<h&&y<l&&(d[y*h+M]=0)}const A=I=>e.find(_=>_.name===I),m=I=>[I.x+I.ox*51,I.z+I.oz*51],p=[],g=(I,_)=>{if(!I)return;const C=f(...m(I));if(C<0)return;if(_){const S=f(...m(_));S>=0&&p.push([C,S,m(I),m(_)]);return}const{reach:B}=u(C);let y=C,M=-1e9;for(const S of B){const w=S%h,D=S/h|0,P=w+D*.5;P>M&&(M=P,y=S)}p.push([C,y,m(I),null])};g(A("KARAKÖY"),A("BEŞİKTAŞ")),g(A("EMİNÖNÜ")),g(A("KASIMPAŞA"),A("BALAT")||A("FENER")),g(A("SİRKECİ"),A("KABATAŞ")),this.nav={ok:d,nx:h,nz:l,x0:i,z0:r,ST:c};const v=fE(),E=Xu(),x=Yu();p.forEach(([I,_,C,B],y)=>{const{prev:M}=u(I);if(M[_]===-2)return;let S=[];for(let F=_;F>=0;F=M[F])S.push([i+(F%h+.5)*c,r+((F/h|0)+.5)*c]);S.reverse();for(let F=0;F<3;F++){const G=[S[0]];for(let N=0;N<S.length-1;N++){const H=S[N],K=S[N+1];G.push([H[0]*.75+K[0]*.25,H[1]*.75+K[1]*.25],[H[0]*.25+K[0]*.75,H[1]*.25+K[1]*.75])}G.push(S[S.length-1]),S=G}C&&S.unshift(C),B&&S.push(B);const w=[0];for(let F=1;F<S.length;F++)w.push(w[F-1]+Math.hypot(S[F][0]-S[F-1][0],S[F][1]-S[F-1][1]));if(w[w.length-1]<300)return;const D=new Be,P=new Ot(v,E);P.castShadow=!0,D.add(P);const Q=new Ot(new on(14,60).rotateX(-Math.PI/2).translate(0,.08,-46),x);Q.renderOrder=2,D.add(Q),this.group.add(D),this.boats.push({path:S.flat(),cum:w,len:w[w.length-1],s:y*.37%1*w[w.length-1],dir:y%2?-1:1,wait:0,obj:D,ph:y*2.1})})}update(t,e){for(const n of this.boats){n.wait>0?(n.wait-=t,n.wait<=0&&this.onHorn?.(n.obj.position.x,n.obj.position.z)):(n.s+=n.dir*6.5*t,n.s>=n.len?(n.s=n.len,n.dir=-1,n.wait=14):n.s<=0&&(n.s=0,n.dir=1,n.wait=14));let i=0,r=n.cum.length-1;for(;i<r;){const A=i+r+1>>1;n.cum[A]<=n.s?i=A:r=A-1}const o=Math.min(i,n.cum.length-2),a=(n.s-n.cum[o])/(n.cum[o+1]-n.cum[o]||1),c=n.path[2*o],h=n.path[2*o+1],l=n.path[2*o+2],d=n.path[2*o+3];n.obj.position.set(c+(l-c)*a,.15+Math.sin(e*.9+n.ph)*.12,h+(d-h)*a);let u=Math.atan2((l-c)*n.dir,(d-h)*n.dir)-n.obj.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),n.obj.rotation.y+=u*Math.min(1,t*.8),n.obj.rotation.z=Math.sin(e*.7+n.ph)*.012,n.obj.children[1].visible=n.wait<=0}}get count(){return this.boats.length}}const ei="#0c1420";function Sn(s,t,e,n,i,r=.3){const o=new Bs,a=t*(.5-r);return o.moveTo(-s,-t*.45),o.lineTo(-s,a),o.quadraticCurveTo(-s,t*.42,0,t*.5),o.quadraticCurveTo(s,t*.42,s,a),o.lineTo(s,-t*.45),o.quadraticCurveTo(s*.9,-t*.5,0,-t*.5),o.quadraticCurveTo(-s*.9,-t*.5,-s,-t*.45),Zn(qu(new fr(o,{depth:n,bevelEnabled:!1,curveSegments:5}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,e,0)),i)}const Se=(s,t,e,n,i,r,o=0)=>Zn(new ie(s,t,e).translate(o,n,i),r),ur=(s,t,e,n,i,r=0)=>Zn(new te(s,s,t,6).translate(r,e,n),i);function Th(s,t){const e=new ee,[n,i,r]=s;return e.setAttribute("position",new Ht([.02,n[0],n[1],.02,i[0],i[1],.02,r[0],r[1],-.02,n[0],n[1],-.02,r[0],r[1],-.02,i[0],i[1]],3)),e.computeVertexNormals(),Zn(e,t)}function pE(){return ue([Sn(1.3,7.5,-.35,.75,"#f2efe6"),Sn(1.36,7.6,.4,.22,"#2b6ea8"),Se(1.5,1.15,1.7,1.15,-1.4,"#f2efe6"),Se(1.54,.4,1.3,1.35,-1.35,ei),Se(1.7,.08,1.9,1.76,-1.4,"#d7d2c4"),ur(.04,2.6,2,.9,"#6b5a48"),Se(.9,.3,1.1,.75,1.6,"#c9772e")])}function gE(){return ue([Sn(1.45,9,-.3,.8,"#f1c21b",.38),Sn(1.5,9.1,.5,.18,"#1b1b1d",.38),Se(2.2,.9,3.6,1.1,-.8,"#f4f1e8"),Se(2.24,.42,3.2,1.2,-.8,ei),Se(2.3,.08,3.8,1.6,-.8,"#f1c21b"),Se(1.9,.5,.08,1.1,1.05,ei)])}function mE(){const s=[Sn(2.9,22,-.5,1,"#1d2733"),Sn(3,22.2,.5,1,"#f4f1ea"),Sn(3.03,22.3,.95,.18,"#b3261e"),Se(5.2,1.9,13,2.45,-1.5,"#f4f1ea"),Se(5.26,.8,12,2.6,-1.5,ei),Se(5.6,.12,14,3.46,-1.5,"#d9d5c8"),Se(5.4,.1,11,5.4,-2,"#b3261e"),Se(2.4,1.5,2.4,4.25,3.6,"#f4f1ea"),Se(2.44,.6,2,4.4,3.7,ei)];for(const t of[-2.6,2.6])for(const e of[-7,-3.5,0,3])s.push(ur(.05,1.9,4.45,e,"#d9d5c8",t));return ue(s)}function xE(){return ue([Sn(1.5,11,-.3,.9,"#f6f4ee",.4),Sn(1.54,11.1,.6,.12,"#1f3f66",.4),Se(1.7,.5,3.4,.95,-.6,"#f6f4ee"),Se(1.74,.2,2.8,1,-.6,ei),ur(.07,13,7.1,.9,"#c8c8c4"),Se(.08,.08,4.6,1.9,-1.4,"#c8c8c4"),Th([[2,.8],[13.3,.8],[2,-3.6]],"#f7f5ef"),Th([[1.4,1.1],[11.5,1],[1.2,5.2]],"#efeee6")])}function Rh(s){const t=r=>{const o=Math.sin(r*91.7+s*13.3)*43758.5;return o-Math.floor(o)},e=[Sn(8,110,-1.2,2.2,"#7a1f1c",.16),Sn(8.1,110.4,1,3.6,s%2?"#1f2a38":"#22262b",.16),Se(15.6,.3,96,4.75,-3,"#5d6166"),Se(13,11,9,10.3,-44,"#f0eee8"),Se(13.1,.8,8,13.6,-44,ei),Se(13.1,.8,8,11.2,-44,ei),Se(13.1,.8,8,8.8,-44,ei),Se(17,.5,5,15.9,-43,"#f0eee8"),ur(1.4,4.5,18,-47,s%2?"#c9772e":"#1d5fb4"),ur(.12,9,9.4,46,"#d9d5c8")],n=["#b3402a","#2f6f9f","#3f8f5a","#d8a531","#8a8f96","#a34d7a","#d9d5c8"];let i=0;for(let r=-32;r<=38;r+=6.6)for(const o of[-5.4,-1.8,1.8,5.4]){const a=1+Math.floor(t(i++)*3.4);for(let c=0;c<a;c++)e.push(Se(3.3,2.5,6.1,6.2+c*2.55,r,n[Math.floor(t(i++*3+c)*n.length)],o))}return ue(e)}class EE{constructor(t,e,n,i){this.nav=e,this.group=new Be,this.boats=[],this.near=new Uint8Array(0),this.edges=[],this.anch=[],this.M=new jt,this.q=new $e,this.e=new Ge,this.P=new L,this.S=new L(1,1,1);const{ok:r,nx:o,nz:a}=e,c=Xu(),h=Yu();let l=r;for(let w=0;w<2;w++){const D=new Uint8Array(o*a);for(let P=1;P<a-1;P++)for(let Q=1;Q<o-1;Q++){let F=l[P*o+Q];for(let G=-1;G<=1&&F;G++)for(let N=-1;N<=1;N++)if(!l[(P+G)*o+Q+N]){F=0;break}D[P*o+Q]=F}l=D}this.wide=l;const d=new Int32Array(o*a).fill(-1),f=[];for(let w=0;w<o*a;w++){if(!r[w]||d[w]>=0)continue;const D=f.length;let P=0;const Q=[w];d[w]=D;for(let F=0;F<Q.length;F++){const G=Q[F];P++;const N=G%o,H=G/o|0;for(const[K,q]of[[1,0],[-1,0],[0,1],[0,-1]]){const rt=N+K,at=H+q;if(rt<0||at<0||rt>=o||at>=a)continue;const V=at*o+rt;r[V]&&d[V]<0&&(d[V]=D,Q.push(V))}}f.push(P)}const u=f.indexOf(Math.max(...f,0)),A=[],m=[];for(let w=0;w<o*a;w++)r[w]&&(d[w]===u?A.push(w):f[d[w]]>60&&m.push(w));for(let w=0;w<o*a;w++){const D=w%o,P=w/o|0;l[w]&&d[w]===u&&(D<3||P<3||D>o-4||P>a-4)&&this.edges.push(w)}if(!A.length){this.anchored=new oe(new ee,c,1),this.anchored.count=0;return}const p={fish:{geom:pE(),v:2.4,turn:.9,len:7.5,bob:.1,wake:[3,12,-9],wide:!1,heel:0},taxi:{geom:gE(),v:11,turn:1.3,len:9,bob:.12,wake:[5,30,-19],wide:!1,heel:0},tour:{geom:mE(),v:5,turn:.7,len:22,bob:.1,wake:[9,40,-30],wide:!1,heel:0},sail:{geom:xE(),v:3.2,turn:.6,len:11,bob:.1,wake:[3,14,-12],wide:!1,heel:.12},cargo0:{geom:Rh(0),v:5.5,turn:.22,len:110,bob:.03,wake:[22,120,-112],wide:!0,heel:0},cargo1:{geom:Rh(1),v:5,turn:.22,len:110,bob:.03,wake:[22,120,-112],wide:!0,heel:0}};{const w=new Int16Array(o*a).fill(-1),D=[];for(let Q=0;Q<o*a;Q++)r[Q]||(w[Q]=0,D.push(Q));for(let Q=0;Q<D.length;Q++){const F=D[Q],G=F%o,N=F/o|0;if(!(w[F]>=15))for(const[H,K]of[[1,0],[-1,0],[0,1],[0,-1]]){const q=G+H,rt=N+K;if(q<0||rt<0||q>=o||rt>=a)continue;const at=rt*o+q;w[at]<0&&(w[at]=w[F]+1,D.push(at))}}const P=Q=>{const F=Q%o,G=Q/o|0;for(let N=0;N<8;N++){const H=e.x0+(F+.5)*e.ST+Math.cos(N*.785)*520,K=e.z0+(G+.5)*e.ST+Math.sin(N*.785)*520;if(t.kindAt(H,K)!==ki&&H>t.bounds[0]+60&&H<t.bounds[2]-60&&K>t.bounds[1]+60&&K<t.bounds[3]-60)return!0}return!1};this.near=new Uint8Array(o*a);for(const Q of A)w[Q]>0&&w[Q]<=15&&P(Q)&&(this.near[Q]=1)}const g=A.filter(w=>this.near[w]),v=g.length>30?g:A,E=w=>w[Math.floor(Math.random()*w.length)],x=(w,D,P=!1)=>{const Q=new Be,F=new Ot(w.geom,c);if(F.castShadow=w.len>15,Q.add(F),w.wake){const N=new Ot(new on(w.wake[0],w.wake[1]).rotateX(-Math.PI/2).translate(0,.08,w.wake[2]),h);N.renderOrder=2,Q.add(N)}const G={k:w,path:[],cum:[],len:0,s:0,v:w.v,obj:Q,ph:Math.random()*6,end:D,edge:P};if(this.route(G)){G.s=Math.random()*G.len*.8;{const N=this.at(G);Q.position.set(N[0],.1,N[1]),Q.rotation.y=N[2]}this.group.add(Q),this.boats.push(G)}},I=w=>Math.max(1,Math.round(w*i));for(let w=0;w<I(5);w++)x(p.fish,E(v));for(let w=0;w<I(4);w++)x(p.taxi,E(v));for(let w=0;w<I(3);w++)x(p.tour,E(v));for(let w=0;w<I(4);w++)x(p.sail,E(v));m.length&&(x(p.fish,E(m)),x(p.taxi,E(m)),x(p.fish,E(m))),this.edges.length>4&&(x(p.cargo0,E(this.edges),!0),x(p.cargo1,E(this.edges),!0));const[_,C,B,y]=t.bounds,M=(w,D)=>t.kindAt(w,D)===ki;for(let w=0;w<6e3&&this.anch.length<Math.round(30*i);w++){const D=_+Math.random()*(B-_),P=C+Math.random()*(y-C);if(!M(D,P))continue;let Q=!0,F=!1;for(let G=0;G<8;G++){const N=Math.cos(G*.785),H=Math.sin(G*.785);if(!M(D+N*18,P+H*18)||!M(D+N*32,P+H*32)){Q=!1;break}M(D+N*85,P+H*85)||(F=!0)}!Q||!F||n.some(G=>Math.hypot(G.x-D,G.z-P)<150)||this.anch.some(G=>Math.hypot(G[0]-D,G[1]-P)<45)||this.anch.push([D,P,Math.random()*6.28,Math.random()*6])}this.anchored=new oe(p.fish.geom,c,Math.max(1,this.anch.length)),this.anchored.count=this.anch.length,this.anchored.frustumCulled=!1;const S=["#ffffff","#ffe9e2","#e6f1ff","#eaf7e6","#fff4d8"];this.anch.forEach((w,D)=>this.anchored.setColorAt(D,new J(S[D%S.length]))),this.group.add(this.anchored)}route(t){const{nx:e,nz:n,x0:i,z0:r,ST:o}=this.nav,a=t.k.wide?this.wide:this.nav.ok;let c=t.end;if(t.edge&&t.len>0)for(let p=0;p<30;p++){const g=this.edges[Math.floor(Math.random()*this.edges.length)];if(Math.hypot(g%e-c%e,(g/e|0)-(c/e|0))>40){c=g;break}}if(!a[c])return!1;const h=new Int32Array(e*n).fill(-2),l=new Int32Array(e*n);h[c]=-1;const d=[c];for(let p=0;p<d.length;p++){const g=d[p],v=g%e,E=g/e|0;for(const[x,I]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const _=v+x,C=E+I;if(_<0||C<0||_>=e||C>=n)continue;const B=C*e+_;!a[B]||h[B]!==-2||(h[B]=g,l[B]=l[g]+1,d.push(B))}}let f=t.edge?this.edges.filter(p=>h[p]!==-2&&l[p]>40):d.filter(p=>l[p]>14&&this.near[p]);if(!f.length&&!t.edge&&(f=d.filter(p=>l[p]>14)),!f.length){if(d.length<8)return!1;f=d.slice(Math.floor(d.length*.7))}const u=f[Math.floor(Math.random()*f.length)];let A=[];for(let p=u;p>=0;p=h[p])A.push([i+(p%e+.5)*o,r+((p/e|0)+.5)*o]);if(A.reverse(),A.length<2)return!1;t.len>0&&!t.edge&&(A[0]=[t.obj.position.x,t.obj.position.z]);for(let p=0;p<3;p++){const g=[A[0]];for(let v=0;v<A.length-1;v++){const E=A[v],x=A[v+1];g.push([E[0]*.75+x[0]*.25,E[1]*.75+x[1]*.25],[E[0]*.25+x[0]*.75,E[1]*.25+x[1]*.75])}g.push(A[A.length-1]),A=g}const m=[0];for(let p=1;p<A.length;p++)m.push(m[p-1]+Math.hypot(A[p][0]-A[p-1][0],A[p][1]-A[p-1][1]));return t.path=A.flat(),t.cum=m,t.len=m[m.length-1],t.s=0,t.end=u,t.len>1}at(t){let e=0,n=t.cum.length-1;for(;e<n;){const l=e+n+1>>1;t.cum[l]<=t.s?e=l:n=l-1}const i=Math.min(e,t.cum.length-2),r=(t.s-t.cum[i])/(t.cum[i+1]-t.cum[i]||1),o=t.path[2*i],a=t.path[2*i+1],c=t.path[2*i+2],h=t.path[2*i+3];return[o+(c-o)*r,a+(h-a)*r,Math.atan2(c-o,h-a)]}update(t,e,n){for(const i of this.boats){const r=i.obj,o=i.k,a=Math.sin(r.rotation.y),c=Math.cos(r.rotation.y);let h=o.v;const l=(A,m,p)=>{const g=A-r.position.x,v=m-r.position.z,E=g*a+v*c;E>0&&E<o.len*1.2+p+30&&Math.abs(g*c-v*a)<p+8&&(h=Math.min(h,o.v*.15))};if(!o.wide){for(const A of this.boats)A!==i&&A.k.len>=o.len&&l(A.obj.position.x,A.obj.position.z,A.k.len*.5);for(const A of n)l(A.position.x,A.position.z,18)}if(i.v+=(h-i.v)*Math.min(1,t*.8),i.s+=i.v*t,i.s>=i.len){const A=i.edge;if(this.route(i)||(i.s=0),A){const m=this.at(i);r.position.set(m[0],.1,m[1]),r.rotation.y=m[2]}}const d=this.at(i);r.position.set(d[0],.1+Math.sin(e*1.1+i.ph)*o.bob,d[1]);let f=d[2]-r.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f));const u=f*Math.min(1,t*o.turn);r.rotation.y+=u,r.rotation.z=Math.sin(e*.9+i.ph)*(o.len>50?.004:.03)+(o.turn>1?-u/Math.max(t,.001)*.25:0)+o.heel,r.rotation.x=Math.sin(e*1.3+i.ph*2)*(o.len>50?.002:.015)-(o.turn>1?.03*i.v/o.v:0),r.children[1]&&(r.children[1].visible=i.v>o.v*.3)}for(let i=0;i<this.anch.length;i++){const r=this.anch[i];this.e.set(Math.sin(e*1.2+r[3])*.03,r[2]+Math.sin(e*.13+r[3])*.25,Math.sin(e*.9+r[3]*2)*.05,"YXZ"),this.q.setFromEuler(this.e),this.P.set(r[0],.05+Math.sin(e*1.1+r[3])*.08,r[1]),this.M.compose(this.P,this.q,this.S),this.anchored.setMatrixAt(i,this.M)}this.anchored.instanceMatrix.needsUpdate=!0}get count(){return this.boats.length+this.anch.length}}function fi(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new J(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new se(i,3)),s.clearGroups(),s}const $t=(s,t,e,n,i,r,o)=>fi(new ie(s,t,e).translate(n,i,r),o),mn=(s,t,e,n,i,r=0)=>fi(new te(s,s,t,6).translate(e,r+t/2,n),i),Jr=(s,t,e,n,i,r=0)=>fi(new te(s,s,.03,t).rotateY(r).rotateX(Math.PI/2).translate(0,e,n),i),Ln=s=>ue(s),bi={bin:()=>Ln([mn(.035,1,0,0,"#3b3d40"),$t(.36,.5,.28,0,.82,.12,"#4d6b58"),$t(.38,.05,.3,0,1.09,.12,"#33473b"),$t(.2,.06,.01,0,.98,.265,"#1d2a22")]),shelter:()=>Ln([$t(4.3,.1,1.7,0,2.55,0,"#3a3f45"),$t(4.3,.22,.12,0,2.42,.8,"#c8302a"),$t(4,1.75,.05,0,1.45,-.78,"#a9c7d2"),$t(.05,1.75,1.3,-2,1.45,-.1,"#a9c7d2"),mn(.05,2.5,-2.05,-.78,"#3a3f45"),mn(.05,2.5,2.05,-.78,"#3a3f45"),mn(.05,2.5,-2.05,.6,"#3a3f45"),mn(.05,2.5,2.05,.6,"#3a3f45"),$t(2.6,.07,.42,-.4,.5,-.5,"#8a5a33"),$t(.06,.5,.36,-1.5,.25,-.5,"#3a3f45"),$t(.06,.5,.36,.7,.25,-.5,"#3a3f45"),mn(.04,2.9,2.6,.5,"#8d9399"),$t(.5,.5,.05,2.6,2.65,.5,"#1d5fb4"),$t(.24,.3,.06,2.6,2.65,.5,"#f3f1ea"),$t(.5,.22,.05,2.6,2.24,.5,"#f3f1ea")]),bench:()=>Ln([$t(1.8,.07,.5,0,.46,0,"#8a5a33"),$t(1.8,.42,.06,0,.78,-.24,"#8a5a33"),$t(.07,.46,.5,-.8,.23,0,"#2f3134"),$t(.07,.46,.5,.8,.23,0,"#2f3134"),$t(.07,.5,.07,-.8,.72,-.24,"#2f3134"),$t(.07,.5,.07,.8,.72,-.24,"#2f3134")]),planter:()=>Ln([$t(.9,.5,.9,0,.25,0,"#b8b2a6"),$t(.96,.07,.96,0,.5,0,"#a39c8e"),fi(new gs(.46,1).scale(1,.75,1).translate(0,.82,0),"#4d7d3a"),...[[.2,1.1,.15,"#e2476b"],[-.22,1.05,-.1,"#f0c330"],[.05,1.14,-.25,"#f2f0ea"],[-.1,1.08,.28,"#e2476b"],[.3,.98,-.2,"#f0c330"],[-.3,.96,.18,"#f2f0ea"]].map(([s,t,e,n])=>fi(new gs(.09,0).translate(s,t,e),n))]),board:()=>Ln([mn(.05,.9,-.45,0,"#3a3f45"),mn(.05,.9,.45,0,"#3a3f45"),$t(1.36,1.96,.16,0,1.88,0,"#2f3134")]),kiosk:()=>Ln([$t(2.6,2.3,2,0,1.15,0,"#ffffff"),$t(2.9,.14,2.5,0,2.38,.15,"#c8302a"),$t(2,.9,.05,0,1.55,1,"#1c2530"),$t(2.3,.08,.5,0,1.05,1.2,"#d9d5c8"),$t(2.4,.38,.06,0,2.12,1.02,"#f1c21b"),$t(.5,.9,.4,-1.75,.45,.7,"#c8302a"),$t(.5,.5,.4,1.75,.25,.6,"#2f6f9f")]),sign0:()=>Ln([mn(.03,2.5,0,0,"#8d9399"),Jr(.34,8,2.25,.03,"#c8201c",Math.PI/8),$t(.4,.1,.02,0,2.25,.055,"#f6f4ee")]),sign1:()=>Ln([mn(.03,2.5,0,0,"#8d9399"),Jr(.33,16,2.25,.03,"#c8201c"),Jr(.25,16,2.25,.045,"#f6f4ee"),$t(.09,.2,.02,-.08,2.25,.065,"#15171a"),$t(.13,.2,.02,.07,2.25,.065,"#15171a"),$t(.05,.1,.022,.07,2.25,.066,"#f6f4ee")]),sign2:()=>Ln([mn(.03,2.5,0,0,"#8d9399"),Jr(.32,16,2.25,.03,"#1d5fb4"),$t(.08,.3,.02,0,2.2,.055,"#f6f4ee"),fi(new te(.13,.13,.02,3).rotateX(Math.PI/2).rotateZ(Math.PI).translate(0,2.4,.055),"#f6f4ee")]),sign3:()=>Ln([mn(.03,2.5,0,0,"#8d9399"),$t(.6,.6,.03,0,2.2,.03,"#1d5fb4"),fi(new te(.26,.26,.02,3).rotateX(Math.PI/2).translate(0,2.17,.05),"#f6f4ee"),$t(.06,.2,.022,0,2.15,.062,"#15171a"),fi(new gs(.045,0).translate(0,2.3,.06),"#15171a")])};function vE(){const s=document.createElement("canvas");s.width=1024,s.height=384;const t=s.getContext("2d");[["#0e4c7a","#ffffff","BOĞAZ","TURU","her gün 10.00"],["#b3261e","#fff3d6","TAZE","ÇAY","demlikte"],["#f1c21b","#2a1b10","LOKUM","BAKLAVA","1890’dan beri"],["#1f6b4a","#f6f4ee","KONSER","CUMARTESİ","sahilde 21.00"]].forEach(([i,r,o,a,c],h)=>{const l=h*256;t.fillStyle=i,t.fillRect(l,0,256,384),t.fillStyle="rgba(255,255,255,0.10)",t.beginPath(),t.arc(l+200,70,120,0,7),t.fill(),t.beginPath(),t.arc(l+40,340,90,0,7),t.fill(),t.fillStyle=r,t.textAlign="center",t.font="800 54px system-ui, sans-serif",t.fillText(o,l+128,150,230),t.fillText(a,l+128,215,230),t.font="500 26px system-ui, sans-serif",t.fillText(c,l+128,280,230),t.fillRect(l+78,300,100,5)});const n=new ii(s);return n.colorSpace=Pe,n.anisotropy=4,n}function ME(s){const t=e=>{const n=new on(1.24,1.84);e&&n.rotateY(Math.PI),n.translate(0,1.88,e?-.085:.085);const i=n.attributes.uv;for(let r=0;r<i.count;r++)i.setX(r,(s+i.getX(r))/4);return n};return ue([t(!1),t(!0)])}const _E=["#efe6d2","#d6e3ec"].map(s=>new J(s));class yE{constructor(t,e,n){this.items=t,this.heightAt=e,this.radius=n,this.group=new Be,this.cells=new Map,this.last=new ht(1e9,1e9),this.mesh={},this.m4=new jt,this.q=new $e,this.P=new L,this.S=new L(1,1,1),this.up=new L(0,1,0);for(let a=0;a<t.length;a+=5){const c=Math.floor(t[a+1]/2e3)*4096+Math.floor(t[a+2]/2e3);let h=this.cells.get(c);h||this.cells.set(c,h=[]),h.push(a)}const i=new he({vertexColors:!0}),r=(a,c,h,l,d=i)=>{const f=new oe(c,d,h);f.count=0,f.frustumCulled=!1,f.castShadow=l,f.receiveShadow=!0,this.group.add(f),this.mesh[a]=f},o=n>240?1:.6;r("0",bi.bin(),Math.round(520*o),!1),r("1",bi.shelter(),Math.round(60*o),!0),r("2",bi.bench(),Math.round(140*o),!1),r("3",bi.planter(),Math.round(320*o),!1),r("4",bi.board(),Math.round(48*o),!0),r("5",bi.kiosk(),12,!0);for(let a=0;a<4;a++)r("6"+a,bi["sign"+a](),Math.round(110*o),!1);this.adMat=new he({map:vE(),emissive:16777215,emissiveIntensity:0}),this.adMat.emissiveMap=this.adMat.map;for(let a=0;a<4;a++)r("a"+a,ME(a),Math.round(16*o),!1,this.adMat)}night(t){this.adMat.emissiveIntensity=t*.75}update(t,e){if(Math.hypot(this.last.x-t,this.last.y-e)<45)return;this.last.set(t,e);const n={};for(const l in this.mesh)n[l]=0;const i=this.radius,r=Math.floor((t-i)/200),o=Math.floor((t+i)/200),a=Math.floor((e-i)/200),c=Math.floor((e+i)/200),h=(l,d,f,u,A,m)=>{const p=this.mesh[l],g=n[l];g>=p.instanceMatrix.count||(this.q.setFromAxisAngle(this.up,A),this.P.set(d,f,u),this.m4.compose(this.P,this.q,this.S),p.setMatrixAt(g,this.m4),m&&p.setColorAt(g,m),n[l]=g+1)};for(let l=r;l<=o;l++)for(let d=a;d<=c;d++){const f=this.cells.get(l*4096+d);if(f)for(const u of f){const A=this.items[u+1]/10,m=this.items[u+2]/10,p=Math.hypot(A-t,m-e);if(p>i)continue;const g=this.items[u],v=this.items[u+3]/100,E=this.items[u+4];if(p>i*.6&&(g===0||g===3||g===2))continue;const x=this.heightAt(A,m)+(g===6||g===4||g===0?.1:.12);g===6?h("6"+E,A,x,m,v):g===4?(h("4",A,x,m,v),h("a"+E,A,x,m,v)):g===5?h("5",A,x,m,v,_E[E%2]):h(String(g),A,x,m,v)}}for(const l in this.mesh){const d=this.mesh[l];d.count=n[l],d.instanceMatrix.needsUpdate=!0,d.instanceColor&&(d.instanceColor.needsUpdate=!0)}}}const Dh=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93","#8a8f96","#e07b39"],Me=10.6,Kr=.7,Zr=.22,jr=-2.6;function CE(s){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.fillStyle="#a39d92",n.fillRect(0,0,256,256);let i=7;const r=()=>(i=i*16807%2147483647,i/2147483647);for(let a=0;a<4;a++)for(let c=0;c<4;c++){const h=146+r()*13;n.fillStyle=`rgb(${h+3},${h+1},${h-5})`,n.fillRect(c*64+1,a*64+1,62,62)}for(let a=0;a<2600;a++){const c=r();n.fillStyle=c>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",n.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}n.strokeStyle="rgba(60,56,50,0.55)",n.lineWidth=1.5;for(let a=0;a<=4;a++)n.beginPath(),n.moveTo(a*64,0),n.lineTo(a*64,256),n.moveTo(0,a*64),n.lineTo(256,a*64),n.stroke();const o=new ii(e);return o.wrapS=o.wrapT=Ms,o.colorSpace=Pe,o.anisotropy=s,o}function Ke(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new J(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new se(i,3)),s.clearGroups(),s}function wE(){const s=(t,e,n,i,r)=>{const o=new Bs;return o.moveTo(-t*.8,-e/2),o.lineTo(-t,e*.1),o.quadraticCurveTo(-t*.8,e*.4,0,e/2),o.quadraticCurveTo(t*.8,e*.4,t,e*.1),o.lineTo(t*.8,-e/2),o.closePath(),Ke(new fr(o,{depth:i,bevelEnabled:!1,curveSegments:4}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,n,0),r)};return ue([s(1.15,6.5,-.25,.75,"#ffffff"),s(1.2,6.6,.5,.14,"#5c4a3a"),Ke(new ie(1.5,1,1.7).translate(0,1.1,-1.4),"#e9e4d8"),Ke(new ie(1.7,.1,1.9).translate(0,1.65,-1.4),"#5c4a3a"),Ke(new te(.035,.035,2.2,4).translate(0,1.7,.6),"#5c4a3a")])}function IE(s){const t=document.createElement("canvas");t.width=512,t.height=96;const e=t.getContext("2d");e.fillStyle="#14365c",e.fillRect(0,0,512,96),e.strokeStyle="#f2efe6",e.lineWidth=4,e.strokeRect(5,5,502,86),e.fillStyle="#f2efe6",e.font='bold 54px system-ui, "Segoe UI", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(s,256,51,470);const n=new ii(t);return n.colorSpace=Pe,n.anisotropy=4,n}class SE{constructor(t,e,n=4){this.G=e,this.group=new Be,this.bollards=[],this.boats=[],this.benches=[],this.last=new ht(1e9,1e9),this.glow=[],this.lit=[],this.top=new Map,this.piers=t.piers;const i=new he({map:CE(n),vertexColors:!0,side:Ze}),r=(h,l)=>e.H(h,l);let o=11;const a=()=>(o=o*16807%2147483647,o/2147483647);for(const h of t.lines){const l=h.p.length/2,d=!!h.c,f=h.p,u=new Float32Array(l*2),A=new Float32Array(l);for(let M=0;M<l;M++){const S=d?(M-1+l)%l:Math.max(0,M-1),w=d?(M+1)%l:Math.min(l-1,M+1),D=f[2*w]-f[2*S],P=f[2*w+1]-f[2*S+1],Q=Math.hypot(D,P)||1;u[2*M]=-P/Q,u[2*M+1]=D/Q,A[M]=Math.max(1.25,r(f[2*M]-u[2*M]*1.5,f[2*M+1]-u[2*M+1]*1.5))+.06}{const M=A.slice(),S=w=>d?(w+l)%l:Math.max(0,Math.min(l-1,w));for(let w=0;w<l;w++){let D=0;for(let P=-3;P<=3;P++)D=Math.max(D,M[S(w+P)]);A[w]=D}for(let w=0;w<4;w++){const D=A.slice();for(let P=0;P<l;P++)A[P]=Math.max(M[P],(D[S(P-1)]+2*D[P]+D[S(P+1)])/4)}}const m=d?l:l-1;let p=[],g=[],v=[],E=0,x=0;const I=()=>{if(!p.length)return;const M=new ee;M.setAttribute("position",new Ht(p,3)),M.setAttribute("uv",new Ht(g,2)),M.setAttribute("color",new Ht(v,3)),M.computeVertexNormals(),M.computeBoundingSphere();const S=new Ot(M,i);S.receiveShadow=!0,S.matrixAutoUpdate=!1,this.group.add(S),p=[],g=[],v=[],E=0},_=(M,S,w,D,P,Q,F,G,N)=>{p.push(...M,...S,...w,...M,...w,...D),g.push(...P,...Q,...F,...P,...F,...G);for(let H=0;H<6;H++)v.push(N,N,N*.985)},C=4.4,B=M=>{const S=f[2*M],w=f[2*M+1],D=u[2*M],P=u[2*M+1],Q=A[M];return{in:[S-D*.3,Q,w-P*.3],mid:[S+D*(Me-Kr),Q,w+P*(Me-Kr)],midT:[S+D*(Me-Kr),Q+Zr,w+P*(Me-Kr)],outT:[S+D*Me,Q+Zr,w+P*Me],outB:[S+D*Me,jr,w+P*Me],inB:[S-D*.3,jr,w-P*.3],y:Q}},y=M=>_(M.in,M.outT,M.outB,M.inB,[0,0],[Me/C,0],[Me/C,.6],[0,.6],.62);for(let M=0;M<m;M++){const S=(M+1)%l,w=h.n[M]!=="1"&&h.n[S]!=="1",D=Math.hypot(f[2*S]-f[2*M],f[2*S+1]-f[2*M+1]);if(!w){x+=D;continue}const P=B(M),Q=B(S),F=H=>[H[0]/C,H[2]/C],G=M>0||d?h.n[(M-1+l)%l]!=="1":!1,N=S<l-1||d?h.n[(S+1)%l]!=="1":!1;G||y(P),N||y(Q),_(P.in,Q.in,Q.mid,P.mid,F(P.in),F(Q.in),F(Q.mid),F(P.mid),.92),_(P.mid,Q.mid,Q.midT,P.midT,[x/C,0],[(x+D)/C,0],[(x+D)/C,.05],[x/C,.05],.8),_(P.midT,Q.midT,Q.outT,P.outT,F(P.midT),F(Q.midT),F(Q.outT),F(P.outT),1.08),_(P.outT,Q.outT,Q.outB,P.outB,[x/C,0],[(x+D)/C,0],[(x+D)/C,(Q.y+Zr-jr)/C],[x/C,(P.y+Zr-jr)/C],.66),x+=D;for(let H=0;H<=1.001;H+=.34)for(let K=-.3;K<=Me-.2;K+=1.7){const q=u[2*M]+(u[2*S]-u[2*M])*H,rt=u[2*M+1]+(u[2*S+1]-u[2*M+1])*H,at=f[2*M]+(f[2*S]-f[2*M])*H+q*K,V=f[2*M+1]+(f[2*S+1]-f[2*M+1])*H+rt*K,$=P.y+(Q.y-P.y)*H;for(const[ot,ct]of[[0,0],[1.25,0],[0,1.25],[-1.25,0],[0,-1.25]]){const xt=Math.floor((at+ot)/2.5)*100003+Math.floor((V+ct)/2.5);K+1.3<Me&&(this.top.get(xt)??-1e9)<$&&this.top.set(xt,$)}}M%9===5&&!t.piers.some(H=>Math.hypot(H.x-f[2*M],H.z-f[2*M+1])<26)&&this.benches.push(f[2*M]+u[2*M]*(Me-3.4),P.y,f[2*M+1]+u[2*M+1]*(Me-3.4),Math.atan2(u[2*M],u[2*M+1])),M%3===0&&this.bollards.push(P.mid[0]-u[2*M]*.45,P.y,P.mid[2]-u[2*M+1]*.45,0),a()<.045&&!t.piers.some(H=>Math.hypot(H.x-f[2*M],H.z-f[2*M+1])<70)&&e.kindAt(f[2*M]+u[2*M]*(Me+14),f[2*M+1]+u[2*M+1]*(Me+14))===1&&this.boats.push(f[2*M]+u[2*M]*(Me+1.9),0,f[2*M+1]+u[2*M+1]*(Me+1.9),Math.atan2(-u[2*M+1],u[2*M])+(a()<.5?Math.PI:0)+(a()-.5)*.2),++E>=60&&I()}I()}const c=new he({color:"#2b2d31"});this.bollMesh=new oe(ue([new te(.15,.2,.5,8).translate(0,.25,0),new te(.26,.2,.14,8).translate(0,.57,0)]),c,260),this.boatMesh=new oe(wE(),new he({vertexColors:!0}),48);{const h="#8a5a33",l="#2b2d31",d=[Ke(new ie(1.7,.06,.46).translate(0,.46,0),h),Ke(new ie(1.7,.36,.05).rotateX(-.18).translate(0,.78,-.25),h)];for(const f of[-.72,.72])d.push(Ke(new ie(.06,.46,.4).translate(f,.23,0),l),Ke(new ie(.06,.5,.05).rotateX(-.18).translate(f,.72,-.24),l));this.benchMesh=new oe(ue(d),new he({vertexColors:!0}),40)}this.sitMesh=new oe(Vu(),Gc(new he({vertexColors:!0})),40);for(const h of[this.bollMesh,this.boatMesh,this.benchMesh,this.sitMesh])h.count=0,h.frustumCulled=!1,h.castShadow=!0,this.group.add(h);for(const h of t.piers)this.buildPier(h)}topAt(t,e){return this.top.get(Math.floor(t/2.5)*100003+Math.floor(e/2.5))??-1/0}buildPier(t){const e=new Be,n=Math.max(1.25,this.G.H(t.x-t.ox*1.5,t.z-t.oz*1.5));e.position.set(t.x+t.ox*Me,0,t.z+t.oz*Me),e.rotation.y=Math.atan2(t.ox,t.oz);const i=(E,x,I,_,C,B,y)=>Ke(new ie(E,x,I).translate(_,C,B),y),r=[],o=7,a=34,c=10,h=1.05;for(const E of[-9,9]){const x=new ie(2.6,.18,o+1.2);x.rotateX(Math.atan2(n+.2-h,o+1)),r.push(Ke(x.translate(E,(n+.2+h)/2,o/2-.2),"#8a8478"));for(const I of[-1.25,1.25]){const _=new ie(.06,.06,o+1.2);_.rotateX(Math.atan2(n+.2-h,o+1)),r.push(Ke(_.translate(E+I,(n+.2+h)/2+1,o/2-.2),"#d8d4c8"))}}r.push(i(a,1.5,c,0,h-.75,o+c/2,"#4b4f55"),i(a+.3,.12,c+.3,0,h+.02,o+c/2,"#9a958c"));for(let E=-3;E<=3;E++)r.push(Ke(new Is(.45,.16,5,10).rotateY(0).translate(E*5,h-.55,o+c+.12),"#17181a"));const l=22,d=3.3,f=5.2,u=o+3.4;r.push(i(l,d,f,0,h+d/2,u,"#ece6d6"),i(l+1.6,.16,f+1.8,0,h+d+.08,u,"#d8d2c2"));{const E=new te(.01,1,1.5,4,1).rotateY(Math.PI/4);E.scale((l+1.2)/Math.SQRT2,1,(f+1.4)/Math.SQRT2),r.push(Ke(E.translate(0,h+d+.9,u),"#a9482f"))}for(const E of[-14.5,14.5])r.push(Ke(new te(.06,.08,5,5).translate(E,h+2.5,o+1.2),"#3b3d40"));for(let E=-3;E<=3;E++)for(const x of[o+.2,o+c-.2])r.push(Ke(new te(.04,.04,1,4).translate(E*5.5,h+.5,x),"#d8d4c8"));for(const E of[o+.2])for(const[x,I]of[[-16.5,-10.4],[-7.6,7.6],[10.4,16.5]])r.push(i(I-x,.05,.05,(x+I)/2,h+1,E,"#d8d4c8"));const A=new Ot(ue(r),new he({vertexColors:!0}));A.castShadow=!0,A.receiveShadow=!0,e.add(A);const m=new he({color:"#27323c",emissive:"#ffc070",emissiveIntensity:0});this.lit.push(m);const p=[];for(let E=-4;E<=4;E++)for(const x of[-1,1])p.push(new on(1.7,1.5).rotateY(x>0?0:Math.PI).translate(E*2.3,h+1.85,u+x*(f/2+.02)));e.add(new Ot(ue(p),m));const g=new he({map:IE(t.name),emissive:"#ffffff",emissiveMap:null,emissiveIntensity:0});g.emissiveMap=g.map,this.lit.push(g);for(const E of[-1,1]){const x=new Ot(new on(9,1.7),g);x.position.set(0,h+d+2.6,u+E*.12),x.rotation.y=E>0?0:Math.PI,e.add(x)}e.add(new Ot(new ie(9.3,1.9,.18).translate(0,h+d+2.6,u),new he({color:"#0f2a48"})));for(const E of[-3.8,3.8])e.add(new Ot(new ie(.14,1.3,.14).translate(E,h+d+1.2,u),new he({color:"#0f2a48"})));const v=new qe({color:"#ffd9a0",transparent:!0,opacity:0});this.glow.push(v);for(const E of[-14.5,14.5])e.add(new Ot(new _e(.28,8,6).translate(E,h+5.1,o+1.2),v));this.group.add(e)}berth(t,e=30){return[t.x+t.ox*(Me+e),t.z+t.oz*(Me+e)]}night(t){for(const e of this.lit)e.emissiveIntensity=t*.9;for(const e of this.glow)e.opacity=.25+.75*t,e.color.set(t>.3?"#ffd9a0":"#d8d4c8")}update(t,e,n){if(this.boatMesh.position.y=Math.sin(n*1.1)*.05,this.last.distanceTo(new ht(t,e))<50)return;this.last.set(t,e);const i=new jt,r=new $e,o=new L(1,1,1),a=new L,c=new L(0,1,0),h=new J;let l=0;const d=this.bollards,f=260*260;for(let g=0;g<d.length&&l<260;g+=4){const v=d[g]-t,E=d[g+2]-e;v*v+E*E>f||(a.set(d[g],d[g+1],d[g+2]),r.identity(),i.compose(a,r,o),this.bollMesh.setMatrixAt(l++,i))}this.bollMesh.count=l,this.bollMesh.instanceMatrix.needsUpdate=!0;{let g=0,v=0;const E=this.benches;for(let x=0;x<E.length&&g<40;x+=4){const I=E[x]-t,_=E[x+2]-e;if(I*I+_*_>f)continue;a.set(E[x],E[x+1],E[x+2]),r.setFromAxisAngle(c,E[x+3]),i.compose(a,r,o),this.benchMesh.setMatrixAt(g,i),g++;const C=Math.abs(Math.sin(E[x]*12.9898+E[x+2]*78.233)*43758.5453)%1;for(let B=0;B<2;B++)if(C<(B?.22:.5)&&v<40){const y=B?.42:-.38,M=Math.cos(E[x+3]),S=Math.sin(E[x+3]);a.set(E[x]+M*y,E[x+1],E[x+2]-S*y),i.compose(a,r,o),this.sitMesh.setMatrixAt(v,i),this.sitMesh.setColorAt(v++,h.set(Dh[Math.floor(C*97+B*3)%Dh.length]))}}this.benchMesh.count=g,this.benchMesh.instanceMatrix.needsUpdate=!0,this.sitMesh.count=v,this.sitMesh.instanceMatrix.needsUpdate=!0,this.sitMesh.instanceColor&&(this.sitMesh.instanceColor.needsUpdate=!0)}let u=0;const A=this.boats,m=700*700,p=["#ffffff","#3a6ea5","#c0392b","#2a9d8f","#f2e9d0","#1f3a5f"];for(let g=0;g<A.length&&u<48;g+=4){const v=A[g]-t,E=A[g+2]-e;v*v+E*E>m||(a.set(A[g],0,A[g+2]),r.setFromAxisAngle(c,A[g+3]),i.compose(a,r,o),this.boatMesh.setMatrixAt(u,i),this.boatMesh.setColorAt(u,h.set(p[g/4%p.length])),u++)}this.boatMesh.count=u,this.boatMesh.instanceMatrix.needsUpdate=!0,this.boatMesh.instanceColor&&(this.boatMesh.instanceColor.needsUpdate=!0)}}const Lh=3,bE=9.75;class BE{constructor(t,e,n){this.group=new Be,this.obstacles=[],this.carPos=[],this.lines=[],this.trams=[],this.onBell=null,this.blocked=null,this.light=null,this.A=new L,this.B=new L,this.M=new jt,this.q=new $e,this.e=new Ge,this.S=new L(1,1,1);const i=[];for(const a of t){const c=[];for(let u=0;u+2<a.length;u+=2){const A=Math.hypot(a[u+2]-a[u],a[u+3]-a[u+1]),m=Math.max(1,Math.round(A/4));for(let p=u===0?0:1;p<=m;p++){const g=a[u]+(a[u+2]-a[u])*p/m,v=a[u+1]+(a[u+3]-a[u+1])*p/m,E=n.H(g,v),x=e.deckAt(g,v,E+6);c.push(g,(x!==null&&x>E+.8?x:Math.max(E,.4))+.05,v)}}const h=c.length/3;if(h<3)continue;for(let u=0;u<2;u++)for(let A=1;A<h-1;A++)c[3*A+1]=(c[3*A-2]+2*c[3*A+1]+c[3*A+4])/4;const l=new Float32Array(c),d=new Float32Array(h);for(let u=1;u<h;u++)d[u]=d[u-1]+Math.hypot(l[3*u]-l[3*u-3],l[3*u+2]-l[3*u-1]);const f={p:l,cum:d,len:d[h-1]};this.lines.push(f);for(let u=0;u<h-1;u++){const A=l[3*u],m=l[3*u+1],p=l[3*u+2],g=l[3*u+3],v=l[3*u+4],E=l[3*u+5];let x=-(E-p),I=g-A;const _=Math.hypot(x,I)||1;x/=_,I/=_;for(const C of[-.72,.72]){const B=[A+x*(C-.05),m,p+I*(C-.05)],y=[A+x*(C+.05),m,p+I*(C+.05)],M=[g+x*(C-.05),v,E+I*(C-.05)],S=[g+x*(C+.05),v,E+I*(C+.05)];i.push(...B,...M,...S,...B,...S,...y)}}if(f.len>=600){const u=Math.max(1,Math.round(f.len/1700));for(let A=0;A<u;A++)this.trams.push({line:f,s:30+(f.len-60)*(A+.37)/u,wait:0,next:0,v:0})}}for(const a of this.trams)a.next=a.s+200+Math.random()*250;for(const a of this.lines){const c=a.p.length/3,h=a.p[3*c-3],l=a.p[3*c-1];let d=90;for(const f of this.lines){if(f===a||f.len<300)continue;const u=Math.hypot(f.p[0]-h,f.p[2]-l);u<d&&(d=u,a.next=f)}}const r=new ee;r.setAttribute("position",new Ht(i,3)),r.computeVertexNormals();const o=new Ot(r,new he({color:"#2c2e33",side:Ze,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-10}));o.frustumCulled=!1,o.renderOrder=3,this.group.add(o),this.mesh=new oe(tE(),Hu(),Math.max(1,this.trams.length*Lh)),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.group.add(this.mesh)}setSignals(t,e){this.light=e;for(const n of this.lines){n.sig=[];const i=n.cum.length;for(const r of t){let o=-1,a=6;for(let u=0;u<i;u++){const A=n.p[3*u]-r.node.x;if(A>6||A<-6)continue;const m=Math.hypot(A,n.p[3*u+2]-r.node.z);m<a&&(a=m,o=u)}if(o<0)continue;const c=Math.max(0,o-2),h=Math.min(i-1,o+2);let l=n.p[3*h]-n.p[3*c],d=n.p[3*h+2]-n.p[3*c+2];const f=Math.hypot(l,d)||1;l/=f,d/=f,n.sig.push({s:n.cum[o],node:r.node.id,stop:r.stop,dx:l,dz:d})}n.sig.sort((r,o)=>r.s-o.s)}}at(t,e,n){e=Math.max(0,Math.min(t.len-.01,e));let i=0,r=t.cum.length-1;for(;i<r;){const c=i+r+1>>1;t.cum[c]<=e?i=c:r=c-1}const o=Math.min(i,t.cum.length-2),a=(e-t.cum[o])/(t.cum[o+1]-t.cum[o]||1);return n.set(t.p[3*o]+(t.p[3*o+3]-t.p[3*o])*a,t.p[3*o+1]+(t.p[3*o+4]-t.p[3*o+1])*a,t.p[3*o+2]+(t.p[3*o+5]-t.p[3*o+2])*a)}update(t,e,n){let i=0;this.obstacles.length=0,this.carPos.length=0;for(const r of this.trams){const o=this.at(r.line,r.s,this.A),a=Math.hypot(o.x-e,o.z-n);if(r.wait>0)r.wait-=t,r.v=0,r.wait<=0&&a<170&&this.onBell?.(a);else{if(r.v+=Math.sign(9.5-r.v)*Math.min(Math.abs(9.5-r.v),1.2*t),r.next-r.s<30&&(r.v=Math.min(r.v,Math.max(.6,Math.sqrt(2*Math.max(0,r.next-r.s))))),this.light&&r.line.sig)for(const c of r.line.sig){const h=c.s-c.stop-1-(r.s+4.7);if(h<-2)continue;if(h>45)break;const l=this.light(c.node,c.dx,c.dz);l!=="g"&&!(l==="y"&&h<r.v*1.2)&&(r.v=Math.min(r.v,Math.sqrt(2*1.3*Math.max(0,h))));break}if(r.stuck=r.v<.2?(r.stuck||0)+t:0,(r.stuck||0)>14&&(r.stuck=0),a<320&&this.blocked&&(r.stuck||0)<8){const c=this.at(r.line,r.s+4.7+5,this.B),h=this.blocked(c.x,c.z),l=this.at(r.line,r.s+4.7+11,this.B);h?r.v=Math.max(0,r.v-9*t):this.blocked(l.x,l.z)&&(r.v=Math.min(r.v,2.5))}r.s+=r.v*t,r.s>=r.line.len-2?(r.line.next&&(r.line=r.line.next),r.s=30,r.next=150+Math.random()*250,r.wait=9,r.v=0):r.s>=r.next&&(r.wait=7,r.next=r.s+380+Math.random()*220)}if(!(a>700))for(let c=0;c<Lh;c++){const h=r.s-c*bE;if(h<5)continue;const l=this.at(r.line,h+3.2,this.A),d=this.at(r.line,h-3.2,this.B),f=l.x-d.x,u=l.y-d.y,A=l.z-d.z;if(this.e.set(-Math.atan2(u,Math.hypot(f,A)),Math.atan2(f,A),0,"YXZ"),this.q.setFromEuler(this.e),l.add(d).multiplyScalar(.5),this.M.compose(l,this.q,this.S),this.mesh.setMatrixAt(i++,this.M),this.carPos.push(l.x,l.z,f/6.4,A/6.4),a<70)for(const m of[-3,0,3])this.obstacles.push({x:l.x+f/6.4*m,z:l.z+A/6.4*m,r:1.55,vx:f/6.4*r.v,vz:A/6.4*r.v})}}this.mesh.count=i,this.mesh.instanceMatrix.needsUpdate=!0}dots(){const t=[];for(const e of this.trams){const n=this.at(e.line,e.s,this.A);t.push([n.x,n.z])}return t}}class TE{constructor(t,e){this.G=t,this.gulls=[],this.flocks=[],this.timer=0,this.uTime={value:0},this.nearest={d:1e9,sea:!1},this.M=new jt,this.q=new $e,this.e=new Ge,this.P=new L,this.S=new L(1.5,1.5,1.5);const n=(c,h)=>{c=c.index?c.toNonIndexed():c,c.deleteAttribute("uv"),c.deleteAttribute("normal");const l=new J(h),d=c.attributes.position.count,f=new Float32Array(d*3);for(let u=0;u<d;u++)f[3*u]=l.r,f[3*u+1]=l.g,f[3*u+2]=l.b;return c.setAttribute("color",new se(f,3)),c},i=c=>{const h=new ee,l=.05*c,d=.36*c,f=.68*c;h.setAttribute("position",new Ht([l,0,.12,d,0,.1,d,0,-.1,l,0,.12,d,0,-.1,l,0,-.1,d,0,.1,f,0,-.02,d,0,-.1],3));const u=[.86,.88,.9],A=[.2,.21,.23];return h.setAttribute("color",new Ht([...u,...u,...u,...u,...u,...u,...u,...A,...u],3)),h},r=ue([n(new _e(1,6,5).scale(.07,.065,.24),"#f4f4f0"),n(new sr(.02,.07,4).rotateX(Math.PI/2).translate(0,0,.27),"#e0a020"),i(1),i(-1)]),o=new qe({vertexColors:!0,side:Ze});o.onBeforeCompile=c=>{c.uniforms.uTime=this.uTime,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 float fl = sin(uTime * 6.5 + instanceMatrix[3][0] * 0.31 + instanceMatrix[3][2] * 0.17);
 transformed.y += abs(position.x) * (0.25 + fl * 0.55) - 0.1 * step(0.3, abs(position.x)) * (abs(position.x) - 0.3) * (1.0 + fl);
#endif`)},this.mesh=new oe(r,o,e),this.mesh.frustumCulled=!1,this.mesh.count=0;const a=Math.max(2,Math.round(e/6));for(let c=0;c<a;c++)this.flocks.push({x:1e9,z:0,tx:0,tz:0,sea:!1});for(let c=0;c<e;c++)this.gulls.push({f:c%a,r:7+Math.random()*24,h:9+Math.random()*20,a:Math.random()*6.28,w:(Math.random()<.5?-1:1)*(6+Math.random()*3)})}update(t,e,n,i,r){if(this.uTime.value=e,this.mesh.visible=r<.75,!this.mesh.visible){this.nearest.d=1e9;return}this.timer-=t,this.timer<=0&&(this.timer=5,this.flocks.forEach((o,a)=>{let c=null;for(let h=0;h<14;h++){const l=Math.random()*6.28,d=50+Math.random()*220,f=n+Math.cos(l)*d,u=i+Math.sin(l)*d;this.G.kindAt(f,u)===1&&(!c||d<c[2])&&(c=[f,u,d])}if(o.sea=!!c,!c){const h=a*2.4+e*.05;c=[n+Math.cos(h)*70,i+Math.sin(h)*70,0]}o.tx=c[0],o.tz=c[1],Math.hypot(o.x-n,o.z-i)>600&&(o.x=o.tx,o.z=o.tz)})),this.nearest.d=1e9;for(const o of this.flocks){const a=Math.min(1,t*.25);o.x+=(o.tx-o.x)*a,o.z+=(o.tz-o.z)*a;const c=Math.hypot(o.x-n,o.z-i);c<this.nearest.d&&(this.nearest.d=c,this.nearest.sea=o.sea)}this.gulls.forEach((o,a)=>{const c=this.flocks[o.f];o.a+=o.w/o.r*t;const h=o.r*(1+.25*Math.sin(o.a*.37+a));this.P.set(c.x+Math.cos(o.a)*h,o.h+(c.sea?0:14)+Math.sin(o.a*.6+a)*2.5,c.z+Math.sin(o.a)*h);const l=Math.sign(o.w);this.e.set(0,Math.atan2(-Math.sin(o.a)*l,Math.cos(o.a)*l),-.4*l,"YXZ"),this.q.setFromEuler(this.e),this.M.compose(this.P,this.q,this.S),this.mesh.setMatrixAt(a,this.M)}),this.mesh.count=this.gulls.length,this.mesh.instanceMatrix.needsUpdate=!0}}function RE(s){const t=c=>new J(c),e=[],n=(c,h)=>{c=c.index?c.toNonIndexed():c,c.deleteAttribute("uv");const l=c.attributes.position.count,d=new Float32Array(l*3);for(let f=0;f<l;f++)d[3*f]=h.r,d[3*f+1]=h.g,d[3*f+2]=h.b;return c.setAttribute("color",new se(d,3)),c},i=(c,h,l,d,f,u,A)=>n(new ie(c,h,l).translate(d,f,u),t(A)),r=[];r.push(i(1.5,.55,.78,0,.82,0,"#b3261e"),i(1.56,.05,.84,0,1.11,0,"#e8e2d2"),i(1.5,.05,.78,0,1.65,0,"#b3261e"));for(const[c,h]of[[-.72,-.36],[.72,-.36],[-.72,.36],[.72,.36]])r.push(i(.04,1,.04,c,1.62,h,"#e8e2d2"));for(let c=0;c<6;c++)r.push(i(.3,.05,1.06,-.75+c*.3,2.14,0,c%2?"#f2efe6":"#c8281e"));for(const c of[-.5,.5])r.push(n(new te(.24,.24,.06,14).rotateX(Math.PI/2).translate(c,.24,.42),t("#2a2c30")),n(new te(.24,.24,.06,14).rotateX(Math.PI/2).translate(c,.24,-.42),t("#2a2c30")));for(let c=0;c<18;c++){const h=Math.floor(c/6),l=c%6;r.push(n(new Is(.09,.034,5,10).rotateX(Math.PI/2-.25).translate(-.58+l*.232,1.19+h*.075,.18-h*.14),t(c%4?"#b5732a":"#9c5f1f")))}r.push(Wc(Wu(),"#f1ede4").translate(0,0,-.85));const o=ue(r);for(const[c,h,l,d]of s)e.push(o.clone().rotateY(d).translate(c,h,l));const a=new Ot(e.length?ue(e):new ee,new he({vertexColors:!0}));return a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a}const Un=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");const e=new J(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[3*r]=e.r,i[3*r+1]=e.g,i[3*r+2]=e.b;return s.setAttribute("color",new se(i,3)),s},Co=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93","#8a8f96","#30343c","#e07b39"];function DE(s,t,e){const n=[];if(!e)return new Be;let i=0;const r=(a,c)=>{const h=Math.sin(a*12.9898+c*78.233)*43758.5453;return h-Math.floor(h)};for(const a of s.ways){if(!a.bridge||!a.ys||a.code>3)continue;let c=!1;for(let h=0;h<a.pts.length;h+=2)if(Math.hypot(a.pts[h]-e.x,a.pts[h+1]-e.z)<230){c=!0;break}if(c)for(let h=1;h<a.pts.length/2-1&&i<40;h++){const l=a.pts[2*h],d=a.pts[2*h+1];if(t.kindAt(l,d)!==1||Math.hypot(l-e.x,d-e.z)>230)continue;let f=a.pts[2*h+2]-a.pts[2*h-2],u=a.pts[2*h+3]-a.pts[2*h-1];const A=Math.hypot(f,u)||1;f/=A,u/=A;for(const m of[-1,1]){if(r(l+m,d)>.42||i>=40)continue;const p=a.width/2+.45,g=l-u*m*p+f*(r(d,l)-.5)*3,v=d+f*m*p+u*(r(d,l)-.5)*3,E=Math.atan2(-u*m,f*m),x=a.ys[h]+.08,I=ue([Wc(Wu(i%3?"#30343c":"#4a5568"),Co[i%Co.length]),Un(new te(.012,.02,3.4,4).rotateX(.95).translate(.18,1.75,1.55),"#2a2a2a"),Un(new ie(.28,.3,.2).translate(.45,.15,.1),i%2?"#2e6f9e":"#c9ccd0")]);n.push(I.rotateY(E).translate(g,x,v)),i++}}}const o=new Ot(n.length?ue(n):new ee,new he({vertexColors:!0}));return o.castShadow=!0,o}function LE(s){const t=[];let e=0;for(const[i,r,o,a]of s){const c=[];for(let h=0;h<4;h++){const l=h%2*2.6-1.3,d=Math.floor(h/2)*2.6;c.push(Un(new te(.42,.42,.04,10).translate(l,.72,d),"#e8e2d2"),Un(new te(.03,.03,.7,5).translate(l,.36,d),"#2b2d31"),Un(new te(.035,.03,.09,6).translate(l+.12,.78,d+.05),"#b3261e"),Un(new te(.035,.03,.09,6).translate(l-.14,.78,d-.08),"#b3261e"));for(let f=0;f<3;f++){const u=f*2.1+h,A=l+Math.cos(u)*.85,m=d+Math.sin(u)*.85;c.push(Un(new te(.17,.15,.44,8).translate(A,.22,m),"#8a5a33")),(e+f+h)%4!==0&&c.push(Wc(Vu(),Co[(e+f*2+h)%Co.length]).rotateY(Math.atan2(l-A,d-m)).translate(A,0,m))}}t.push(ue(c).rotateY(a).translate(i,r,o)),e++}const n=new Ot(t.length?ue(t):new ee,new he({vertexColors:!0}));return n.castShadow=!0,n.receiveShadow=!0,n}class PE{constructor(t,e){this.G=t,this.R=e,this.uTime={value:0},this.N=16,this.fx=0,this.fz=0,this.state="none",this.t=0,this.cool=2,this.b=[],this.onFlush=null,this.M=new jt,this.q=new $e,this.e=new Ge,this.P=new L,this.S=new L;const n=o=>{const a=new ee;return a.setAttribute("position",new Ht([.03*o,.02,.07,.3*o,.02,.02,.03*o,.02,-.08],3)),Un(a,"#6f7782")},i=ue([Un(new _e(1,6,5).scale(.06,.065,.13).translate(0,.07,0),"#8a919c"),Un(new _e(.04,5,4).translate(0,.14,.11),"#5d6b78"),n(1),n(-1)].map(o=>(o.deleteAttribute("normal"),o))),r=new qe({vertexColors:!0,side:Ze});r.onBeforeCompile=o=>{o.uniforms.uTime=this.uTime,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += abs(position.x) * sin(uTime * 22.0 + instanceMatrix[3][0] * 3.1) * 0.9;
#endif`)},this.mesh=new oe(i,r,this.N),this.mesh.count=0,this.mesh.frustumCulled=!1;for(let o=0;o<this.N;o++)this.b.push({ox:0,oz:0,a:0,va:0,vx:0,vz:0})}update(t,e,n,i){if(this.uTime.value=e,this.t+=t,this.state==="none"||this.state==="ground"&&Math.hypot(this.fx-n.x,this.fz-n.z)>170){if(this.state="none",this.mesh.count=0,this.cool-=t,this.cool>0||i>.6)return;this.cool=2.5;for(let o=0;o<24;o++){const a=Math.random()*6.28,c=25+Math.random()*90,h=n.x+Math.cos(a)*c,l=n.z+Math.sin(a)*c;if(!(this.G.kindAt(h,l)!==3||this.R.nearest(h,l,5,d=>d.code<=6))){this.fx=h,this.fz=l,this.state="ground";for(const d of this.b){const f=Math.random()*6.28,u=Math.sqrt(Math.random())*4.5;d.ox=Math.cos(f)*u,d.oz=Math.sin(f)*u,d.a=Math.random()*6.28,d.va=0}break}}if(this.state==="none")return}if(this.state==="ground"&&n.speed>1.5&&Math.hypot(this.fx-n.x,this.fz-n.z)<11){this.state="fly",this.t=0,this.onFlush?.();const o=Math.atan2(this.fz-n.z,this.fx-n.x);for(const a of this.b){const c=o+(Math.random()-.5)*1.6,h=6+Math.random()*3;a.vx=Math.cos(c)*h,a.vz=Math.sin(c)*h}}if(this.state==="fly"&&this.t>7){this.state="none",this.cool=5,this.mesh.count=0;return}const r=this.G.H(this.fx,this.fz);this.b.forEach((o,a)=>{if(this.state==="ground"){Math.random()<t*.5&&(o.va=(Math.random()-.5)*3),o.a+=o.va*t,o.va*=.96;const c=Math.abs(o.va)>.3?0:.25;o.ox+=Math.sin(o.a)*c*t,o.oz+=Math.cos(o.a)*c*t;const h=this.fx+o.ox,l=this.fz+o.oz;this.P.set(h,this.G.H(h,l)+.03,l),this.e.set(.25+.25*Math.max(0,Math.sin(e*5+a*1.7)),o.a,0,"YXZ"),this.S.set(.3,1.3,1.3)}else{const c=this.t,h=this.fx+o.ox+o.vx*c,l=this.fz+o.oz+o.vz*c,d=r+.2+9*(1-Math.exp(-c*.7))+Math.sin(c*2+a)*.4;this.P.set(h,d,l),this.e.set(-.25,Math.atan2(o.vx,o.vz),0,"YXZ"),this.S.set(1.5,1.5,1.5)}this.q.setFromEuler(this.e),this.M.compose(this.P,this.q,this.S),this.mesh.setMatrixAt(a,this.M)}),this.mesh.count=this.N,this.mesh.instanceMatrix.needsUpdate=!0}}class UE{constructor(t,e){this.base=t,this.far=e,this.group=new Be,this.tiles=[],this.mat=new he({vertexColors:!0,flatShading:!0,side:Ze}),this.wallKeys=new Set,this.wallData=new Map,this.CS=500,this.near=[],this.nearKey="",this.busy=0,this.ready=!1,this.onWalls=null,fetch(t+"index.json").then(n=>n.json()).then(n=>{this.tiles=n.tiles.map(i=>({i:i[0],j:i[1],x:i[2],z:i[3],mesh:null,state:0})),this.CS=n.wallChunk;for(const i of n.walls)this.wallKeys.add(i);this.ready=!0}).catch(n=>console.warn("lm index",n))}get segs(){return this.near}get loading(){return!this.ready||this.busy>0}async load(t){t.state=1,this.busy++;try{const e=await(await fetch(`${this.base}lm_${t.i}_${t.j}.bin`)).arrayBuffer(),n=new DataView(e),i=n.getUint32(0,!0),r=n.getUint32(4,!0),o=n.getFloat32(8,!0),a=n.getFloat32(12,!0);let c=16;const h=new Uint16Array(e,c,i*3);c+=i*6;const l=new Uint8Array(e,c,i*3);c+=i*3,c+=(4-c%4)%4;const d=new ee;d.setAttribute("position",new se(h,3)),d.setAttribute("color",new se(l,3,!0)),d.setIndex(new se(i<65536?new Uint16Array(e,c,r):new Uint32Array(e,c,r),1));const f=new Ot(d,this.mat);f.scale.setScalar(.05),f.position.set(o,-60,a),f.matrixAutoUpdate=!1,f.updateMatrix(),f.updateMatrixWorld(),d.computeBoundingSphere(),f.castShadow=f.receiveShadow=!0,this.group.add(f),t.mesh=f,t.state=2}catch(e){console.warn("lm",t.i,t.j,e),t.state=0}this.busy--}update(t,e){if(!this.ready)return;for(const c of this.tiles){const h=Math.hypot(c.x-t,c.z-e);c.state===0&&h<this.far&&this.busy<2?this.load(c):c.state===2&&c.mesh&&(h>this.far+600?(this.group.remove(c.mesh),c.mesh.geometry.dispose(),c.mesh=null,c.state=0):c.mesh.visible=h<this.far+200)}const n=Math.floor(t/this.CS),i=Math.floor(e/this.CS),r=[];for(let c=-1;c<=1;c++)for(let h=-1;h<=1;h++){const l=`${n+c}_${i+h}`;this.wallKeys.has(l)&&r.push(l)}for(const c of r)this.wallData.has(c)||(this.wallData.set(c,null),fetch(`${this.base}lmc_${c}.bin`).then(h=>h.arrayBuffer()).then(h=>{this.wallData.set(c,new Float32Array(h)),this.nearKey=""}).catch(()=>this.wallData.delete(c)));const o=r.filter(c=>this.wallData.get(c)),a=o.join(",");a!==this.nearKey&&(this.nearKey=a,this.near=o.map(c=>this.wallData.get(c)),this.onWalls?.())}}const yn=new URLSearchParams(location.search),ne=s=>document.getElementById(s),Ju="./data/",FE=new URL("../istanbul3d/",location.href).href,$r=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820||innerWidth<700,Ku={dusuk:{park:50,mask:512,detail:90,pr:1.25,shadows:!0,near:330,far:900,groundNear:500,fog:900,trees:600,lamps:120,cars:24,peds:45,lights:!1},orta:{park:90,mask:1024,detail:160,pr:1.5,shadows:!0,near:450,far:1300,groundNear:700,fog:1300,trees:1400,lamps:220,cars:42,peds:90,lights:!0},yuksek:{park:150,mask:1024,detail:280,pr:2,shadows:!0,near:650,far:1900,groundNear:950,fog:1900,trees:2600,lamps:360,cars:70,peds:150,lights:!0}},tr=(()=>{try{return localStorage.getItem("drv2_q")}catch{return null}})(),to=!yn.get("q")&&(!tr||tr==="oto");let ms=yn.get("q")||(tr&&tr!=="oto"?tr:"orta");Ku[ms]||(ms="orta");const re=Ku[ms],Zu=ne("lbar"),wo=ne("ltext");let Ph=0;const QE=7,NE=s=>{Ph++,Zu.style.width=`${Ph/(QE+1)*100}%`,wo.textContent=s};async function Bi(s,t,e){const n=await fetch(Ju+s);if(!n.ok)throw new Error(`${s}: ${n.status}`);const i=t==="json"?await n.json():await n.arrayBuffer();return NE(e),i}async function kE(){const[s,t,e,n,i,r,o]=await Promise.all([Bi("meta.json","json","Bilgiler"),Bi("ground.bin","bin","Zemin"),Bi("roads.json","json","Yollar"),Bi("buildings.bin","bin","Binalar"),Bi("trees.bin","bin","Ağaçlar"),Bi("shore.json","json","Kıyı"),Bi("furniture.json","json","Sokaklar").catch(()=>({items:[]}))]);wo.textContent="Şehir kuruluyor…",await new Promise(j=>setTimeout(j,30));const a=new um({antialias:!0,powerPreference:"high-performance"});let c=Math.min(devicePixelRatio,re.pr);a.setPixelRatio(c);const h=Math.min(devicePixelRatio,1.1);a.setSize(innerWidth,innerHeight),a.shadowMap.enabled=re.shadows,a.shadowMap.type=Fh,a.outputColorSpace=Pe,a.toneMapping=Qh,a.toneMappingExposure=1,ne("app").appendChild(a.domElement);const l=new uu;{const j=new rc(a);l.environment=j.fromScene(new ax,.04).texture,j.dispose()}const d=new rn(60,innerWidth/innerHeight,.3,6e3);addEventListener("resize",()=>{d.aspect=innerWidth/innerHeight,d.updateProjectionMatrix(),a.setSize(innerWidth,innerHeight)});const f=new lx(s.grid,t),u=new Ax(f);l.add(u.group);const A=new dx(e,f);l.add(A.group),u.painter=fx(A,Math.min(8,a.capabilities.getMaxAnisotropy())),u.res=[re.mask,192];const m=new Ux(n,s.chunks,s.look,s.chunk,{grid:s.grid,gh:t.slice(0,s.grid.nx*s.grid.nz*2)},s.zones);l.add(m.group);const p=[];for(const j of A.ways)if(!(!j.bridge||!j.ys||j.code>6))for(let pt=3;pt<j.pts.length/2-1;pt+=7){const ft=j.pts[2*pt+2]-j.pts[2*pt],xe=j.pts[2*pt+3]-j.pts[2*pt+1],Le=Math.hypot(ft,xe)||1;for(const fe of[-1,1])p.push(j.pts[2*pt]-xe/Le*(j.width/2+.6)*fe,j.ys[pt]+6.5,j.pts[2*pt+1]+ft/Le*(j.width/2+.6)*fe)}const g=new Qx(i,A.lamps,f,re.trees,re.lamps,p);l.add(g.group);const v=new AE($r);l.add(v.mesh);const E=new SE(r,f,Math.min(8,a.capabilities.getMaxAnisotropy()));l.add(E.group);const x=new dE(f,r.piers,A.ways.filter(j=>j.bridge).map(j=>j.pts));l.add(x.group);const I=new EE(f,x.nav,r.piers,re.cars>50?1.3:re.cars>30?1:.6);l.add(I.group);const _=new yE(o.items,(j,pt)=>{const ft=f.H(j,pt);return ft<4?Math.max(ft,E.topAt(j,pt)):ft},re.cars>50?330:re.cars>30?260:190);l.add(_.group);const C=new kx(l,re.shadows,re.fog,$r),B=new Xx;m.onCollidersChanged=()=>{y=!0};let y=!1;const M=new Ox(ne("wheel"),ne("steerzone"),ne("gas"),ne("brake"),ne("hb"),ne("horn")),S=new Vx,w=new Yx(f,A,B,re.lights);l.add(w.obj,w.groundFx),w.extraGround=(j,pt)=>E.topAt(j,pt);const D=new Jx(A,f,l),P=new rE(A,f,D,l,re.cars,re.peds,re.park),Q=new oE(ne("minimap"),A,f),F=(j,pt=1800)=>{const ft=ne("toast");ft.textContent=j,ft.classList.add("on"),clearTimeout(F.h),F.h=window.setTimeout(()=>ft.classList.remove("on"),pt)};let G=0;w.onHit=j=>{S.bump(j),G=Math.min(1,G+.35+j*.8)};const N=new aE;l.add(N.group);const H=new hE(A,s.landmarks,{chip:ne("explore"),card:ne("card"),cardTitle:ne("card-title"),cardText:ne("card-text"),chime:()=>S.chime(!0)});w.onSplash=()=>{S.splash(),F(`Denize düştün!
Yola geri alınıyorsun`,1600)},P.onMeow=()=>S.meow(1);const K=new BE(e.trams||[],A,f);l.add(K.group);const q=new TE(f,re.cars>50?24:re.cars>30?18:10);l.add(q.mesh);{const j=[];for(const pt of r.piers){const ft=pt.x+pt.ox*(Me-5)-pt.oz*15,xe=pt.z+pt.oz*(Me-5)+pt.ox*15;j.push([ft,Math.max(f.H(ft,xe),E.topAt(ft,xe)),xe,Math.atan2(-pt.ox,-pt.oz)])}for(const pt of s.landmarks){const ft=A.nearest(pt.x,pt.z,170,tn=>tn.code>=3&&tn.code<=7&&!tn.bridge);if(!ft)continue;const xe=(pt.x-ft.px)*-ft.dz+(pt.z-ft.pz)*ft.dx>0?1:-1,Le=A.halfAt(ft.w,ft.k,ft.t)+1.9,fe=ft.px-ft.dz*xe*Le,Ie=ft.pz+ft.dx*xe*Le;j.push([fe,f.H(fe,Ie)+.1,Ie,Math.atan2(ft.dz*xe,-ft.dx*xe)])}l.add(RE(j)),l.add(LE(r.piers.map(pt=>{const ft=pt.x+pt.ox*(Me-6.5)+pt.oz*19,xe=pt.z+pt.oz*(Me-6.5)-pt.ox*19;return[ft,Math.max(f.H(ft,xe),E.topAt(ft,xe)),xe,Math.atan2(-pt.oz,pt.ox)]}))),l.add(DE(A,f,s.landmarks.find(pt=>pt.id==="galatakoprusu")))}const rt=new PE(f,A);l.add(rt.mesh),rt.onFlush=()=>S.flutter(1),K.blocked=(j,pt)=>Math.hypot(w.x-j,w.z-pt)<3.2||P.near(j,pt,3),K.setSignals(D.list,(j,pt,ft)=>D.stateDir(j,pt,ft)),K.onBell=j=>S.tramBell(Math.max(.15,1-j/170)),x.onHorn=(j,pt)=>{const ft=Math.hypot(j-w.x,pt-w.z);ft<900&&S.ferryHorn(Math.max(.12,1-ft/900))};let at=4,V=6,$=15;const ot=s.spawns.find(j=>j.id===(yn.get("spawn")||"eminonu"))||s.spawns[0];if(yn.get("at")){const[j,pt,ft]=yn.get("at").split(",").map(Number);ot.x=j,ot.z=pt,ot.yaw=ft||0}w.place(ot.x,ot.z,ot.yaw);const ct=Tx(FE,a,$r),xt=new UE(Ju+"lm/",re.far+500);l.add(xt.group),xt.onWalls=()=>{y=!0},matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch"),addEventListener("pointerdown",j=>{j.pointerType==="touch"&&document.body.classList.add("touch"),S.start()},{capture:!0}),addEventListener("keydown",()=>S.start(),{capture:!0});let Dt=0;const Tt=["Takip","Uzak","Kaput"],zt=["acik","bulutlu","yagmur","sis"],nt={acik:"🌤",bulutlu:"☁︎",yagmur:"🌧",sis:"🌫"},ut=()=>{const j=zt[(zt.indexOf(C.weather)+1)%zt.length];C.setWeather(j),ne("b-weather").textContent=nt[j],F(`Hava: ${Nx[j]}`)},U=[[8,"Sabah","🌅"],[14,"Öğle","☀️"],[18.3,"Gün batımı","🌇"],[22,"Gece","🌙"]],Rt=()=>{const j=C.hour;ne("b-time").textContent=j>=19.2||j<6.5?"🌙":j>=17.5?"🌇":j<10?"🌅":"☀️"},lt=()=>{const j=C.hour,pt=U.find(([ft])=>ft>j+.4)||U[0];C.hour=pt[0],Rt(),F(`${pt[1]} · ${C.hourText()}`,1100)},It=()=>{Dt=(Dt+1)%Tt.length,F(`Kamera: ${Tt[Dt]}`,900)};ne("b-weather").onclick=ut,ne("b-time").onclick=lt,ne("b-cam").onclick=It,ne("b-reset").onclick=()=>w.resetToRoad();const mt=new Hx(()=>{a.render(l,d);const j=a.domElement,pt=Math.min(1,1280/j.width),ft=document.createElement("canvas");return ft.width=Math.round(j.width*pt),ft.height=Math.round(j.height*pt),ft.getContext("2d").drawImage(j,0,0,ft.width,ft.height),ft.toDataURL("image/jpeg",.72)},()=>({x:w.x,z:w.z,yaw:w.yaw,hour:C.hour,hourText:C.hourText(),weather:C.weather,quality:to?"oto":ms,street:ne("street").textContent||"",speed:w.speed,spawn:yn.get("spawn")||""}),F);ne("b-sound").onclick=()=>{S.start(),S.setMuted(!S.muted),ne("b-sound").textContent=S.muted?"🔇":"🔊"};const Gt={oto:"Oto",dusuk:"Düşük",orta:"Orta",yuksek:"Yüksek"};ne("b-q").textContent=to?"Oto":Gt[ms],ne("b-q").onclick=()=>{const j=["oto","dusuk","orta","yuksek"],pt=to?"oto":ms,ft=j[(j.indexOf(pt)+1)%j.length];try{localStorage.setItem("drv2_q",ft)}catch{}F(`Kalite: ${Gt[ft]} — yeniden yükleniyor`,1200),setTimeout(()=>location.reload(),700)},ne("minimap").onclick=()=>ne("minimap").classList.toggle("big"),M.onKey=j=>{if(j==="n"&&!mt.open){mt.take();return}j==="c"?It():j==="r"?w.resetToRoad():j==="t"?lt():j==="y"?ut():j==="m"&&ne("minimap").classList.toggle("big")},yn.get("hour")&&(C.hour=Number(yn.get("hour"))),Rt(),yn.get("weather")&&zt.includes(yn.get("weather"))&&(C.setWeather(yn.get("weather")),C.rainAmt=C.weather==="yagmur"?1:0,ne("b-weather").textContent=nt[C.weather]),await(async()=>{for(let j=0;j<60;j++){const pt=u.update(w.x,w.z,re.groundNear,re.far+400,40);if(m.update(w.x,w.z,re.near,re.far,re.detail),xt.update(w.x,w.z),!pt&&!m.busy&&!xt.loading&&j>3)break;wo.textContent="Binalar kuruluyor…",Zu.style.width=`${(7+Math.min(1,j/20))/8*100}%`,await new Promise(ft=>setTimeout(ft,60))}B.rebuild([...m.colliders.values(),...xt.segs]),y=!1,w.place(ot.x,ot.z,ot.yaw)})(),await Promise.race([ct,new Promise(j=>setTimeout(j,6e3))]),g.update(w.x,w.z,260,300),_.update(w.x,w.z),ne("loading").classList.add("done"),F($r||document.body.classList.contains("touch")?"Sağda gaz/fren, solda sürükle: direksiyon":"W A S D ile sür",3500);const R=new L,b=new L;let W=!1,tt=0,st=0,et=0,Bt=1,Et=0,_t=0,Xt=0;const At=j=>{const[pt,ft]=w.rfwd,xe=w.speed,Le=w.rx,fe=w.ry,Ie=w.rz;let tn=7.6,bn=2.7,Bn=1.4;Dt===1&&(tn=14,bn=5.5,Bn=1.2);const Tn=d.aspect<.8;if(Tn&&(tn*=1.25,bn*=1.25),Et+=(xe-Et)*(1-Math.exp(-j*3)),Dt===2)R.set(Le+pt*.3,fe+1.45,Ie+ft*.3),b.set(Le+pt*20,fe+1.2+Math.sin(w.rpitch)*20,Ie+ft*20),W=!1;else{const vi=w.vLong>0?.3*sn.smoothstep(xe,3,9):0,pr=Math.atan2(w.vx,w.vz),gr=Math.atan2(pt*(1-vi)+Math.sin(pr)*vi,ft*(1-vi)+Math.cos(pr)*vi),mr=fe+bn+Et*.02;W||(tt=gr,st=mr,et=fe+Bn,Bt=1,_t=0,W=!0);let T=gr-tt;T=Math.atan2(Math.sin(T),Math.cos(T)),tt+=T*(1-Math.exp(-j*5.5));const O=tn+Math.min(2.4,Et*.07),X=Le-Math.sin(tt)*O,Y=Ie-Math.cos(tt)*O;let z=1;for(let Lt=1;Lt<=8;Lt++){const Vt=Lt/8;if(B.push(Le+(X-Le)*Vt,Ie+(Y-Ie)*Vt,.6)){z=Math.max(.25,(Lt-1)/8);break}}Bt+=(z-Bt)*(1-Math.exp(-j*(z<Bt?14:2.5)));const dt=Le+(X-Le)*Bt,Mt=Ie+(Y-Ie)*Bt;st+=(Math.max(mr,f.H(dt,Mt)+1.2)-st)*(1-Math.exp(-j*7)),R.set(dt,st,Mt);const Pt=sn.clamp(w.yawRate*2.2,-3,3)*Math.min(1,xe/8);_t+=(Pt-_t)*(1-Math.exp(-j*5)),et+=(fe+Bn-et)*(1-Math.exp(-j*10)),b.set(Le+pt*4+ft*_t,et,Ie+ft*4-pt*_t)}d.position.copy(R),d.lookAt(b),G*=Math.exp(-j*5),Xt+=j;const en=G*.22+w.offroad*Math.min(1,xe/10)*.02;en>.002&&(d.position.x+=Math.sin(Xt*53)*en*.5,d.position.y+=Math.sin(Xt*41+1.3)*en*.5,d.rotation.z+=Math.sin(Xt*37+.6)*en*.03);const Ts=(Dt===2?70:58)+(Tn?16:0)+Math.min(14,Et*.32);Math.abs(d.fov-Ts)>.05&&(d.fov+=(Ts-d.fov)*Math.min(1,j*3),d.updateProjectionMatrix())};let wt=0,Nt=0,kt=1/60;const St=1/120;let Kt=16,Wt=0,Ae=0,k=0,gt=0,Z=0,it=9;const Ct=ne("kmh"),yt=ne("gear"),qt=ne("clock"),we=ne("street"),De=j=>{const pt=Math.min(.1,Nt?Math.max(.001,(j-Nt)/1e3):.016666666666666666);Nt=j,Math.abs(pt-kt)>kt*.6?kt=pt:kt+=(pt-kt)*.12;const ft=kt;gt+=ft,M.update(ft),wt+=ft;let xe=0;const Le=K.obstacles.length?P.obstacles.concat(K.obstacles):P.obstacles;for(;wt>=St&&xe<12;)w.step(St,M.c,Le),wt-=St,xe++;xe===12&&(wt=0),w.wet=C.wet,w.interp(Math.min(1,wt/St)),y&&(B.rebuild([...m.colliders.values(),...xt.segs]),y=!1),D.update(ft,w),K.update(ft,w.x,w.z),P.blockers=K.carPos,P.update(ft,w,C.night),q.update(ft,gt,w.x,w.z,C.night),rt.update(ft,gt,w,C.night);{const fe=1-C.night;S.city(.35+.65*fe,gt),at-=ft,at<0&&(at=5+Math.random()*9,q.nearest.d<260&&fe>.3&&S.gull(Math.max(.2,1-q.nearest.d/260)*(q.nearest.sea?1:.5))),V-=ft,V<0&&(V=3+Math.random()*7,fe>.5&&C.rainAmt<.2&&[0,25,-25].some(Ie=>f.kindAt(w.x+Ie,w.z+Ie)===2||f.kindAt(w.x-Ie,w.z+Ie)===2)&&S.chirp(w.speed<8?1:.5)),$-=ft,$<0&&($=14+Math.random()*30,fe>.2&&S.farHorn(.5+Math.random()*.5))}C.update(ft,d.position,w.obj.position.set(w.rx,w.ry,w.rz)),v.update(gt,C,d.position),g.night(C.night),x.update(ft,gt),I.update(ft,gt,x.group.children),_.night(C.night),E.update(w.x,w.z,gt),E.night(C.night),w.sync(M.c,C.night,ft),l.environmentIntensity=1-.8*C.night;{const[fe,Ie]=w.fwd,tn=-Ie,bn=fe,Bn=w.airborne?0:sn.clamp((w.slip-3.2)/5,0,1)*Math.min(1,w.speed/5),Tn=[w.x-fe*1.36-tn*.8,0,w.z-Ie*1.36-bn*.8],en=[w.x-fe*1.36+tn*.8,0,w.z-Ie*1.36+bn*.8];Tn[1]=w.groundY(Tn[0],Tn[2],w.y),en[1]=w.groundY(en[0],en[2],w.y),N.update(ft,Bn*(1-w.offroad),[Tn,en],tn,bn)}if(H.update(ft,w),At(ft),Ae+=ft,Ae>.15&&(Ae=0,u.update(w.x,w.z,re.groundNear,re.far+400,3),m.update(w.x,w.z,re.near,re.far,re.detail),A.update(w.x,w.z,re.far),g.update(w.x,w.z,re.trees>1e3?380:260,re.lamps>200?320:230),_.update(w.x,w.z),xt.update(w.x,w.z)),A.asphalt.color.setScalar(1-C.wet*.3),xo.uWet.value=C.wet,xo.uTime.value=gt,S.update({rpm:w.rpm,throttle:M.c.throttle,speed:w.speed,slip:w.slip,horn:M.c.horn,rain:C.rainAmt,sea:f.kindAt(w.x+w.fwd[0]*30,w.z+w.fwd[1]*30)===1?1:0,t:gt}),k+=ft,k>.1){k=0,Ct.textContent=String(Math.round(w.speed*3.6)),yt.textContent=w.vLong<-.5?"G":String(w.gear),qt.textContent=C.hourText(),Rt(),Q.draw(w,null,[],P,H.markers);const fe=A.nearest(w.x,w.z,12,void 0,w.y);we.textContent=fe?.w.name||""}a.render(l,d),Kt+=(pt*1e3-Kt)*.05,Wt+=pt,Z+=pt,to&&Wt>1.5&&(Wt=0,Kt>22.5&&c>h?(Z<6&&(it=Math.max(h,c-.15)),c=Math.max(h,c-.15),a.setPixelRatio(c)):Kt<18.2&&Z>8&&c<Math.min(it,devicePixelRatio,re.pr)&&(c=Math.min(it,devicePixelRatio,re.pr,c+.15),a.setPixelRatio(c),Z=0)),requestAnimationFrame(De)};window.__drv2={seaTraffic:I,furniture:_,trams:K,gulls:q,pigeons:rt,monuments:xt,shore:E,groundView:u,explore:H,ferries:x,car:w,env:C,roads:A,G:f,traffic:P,signals:D,blds:m,camera:d,renderer:a,scene:l,setCam:j=>Dt=j,get ft(){return Kt},get pr(){return c}},requestAnimationFrame(De)}kE().catch(s=>{console.error(s),wo.textContent=`Hata: ${s.message}`});
