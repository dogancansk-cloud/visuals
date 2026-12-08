(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const xc="170",Zu=0,Yc=1,$u=2,Uh=1,Fh=2,jn=3,_i=0,Xe=1,tn=2,Ei=0,ps=1,vs=2,Jc=3,Kc=4,tA=5,Pi=100,eA=101,nA=102,iA=103,sA=104,rA=200,oA=201,aA=202,cA=203,Ta=204,Ra=205,lA=206,hA=207,uA=208,AA=209,fA=210,dA=211,pA=212,gA=213,mA=214,Da=0,La=1,Pa=2,Ms=3,Ua=4,Fa=5,Qa=6,Na=7,Io=0,xA=1,EA=2,vi=0,vA=1,MA=2,_A=3,Qh=4,yA=5,CA=6,wA=7,Nh=300,Qi=301,_s=302,ka=303,za=304,So=306,ys=1e3,Qn=1001,Oa=1002,dn=1003,IA=1004,xr=1005,An=1006,Qo=1007,Nn=1008,ze=1009,kh=1010,zh=1011,ir=1012,Ec=1013,Ni=1014,en=1015,Bn=1016,vc=1017,Mc=1018,Cs=1020,Oh=35902,Gh=1021,Hh=1022,Ge=1023,Vh=1024,Wh=1025,gs=1026,ws=1027,mi=1028,_c=1029,Fi=1030,yc=1031,Cc=1033,eo=33776,Ys=33777,no=33778,Js=33779,ao=35840,Ga=35841,co=35842,Ha=35843,lo=36196,ho=37492,uo=37496,sr=37808,Va=37809,Wa=37810,qa=37811,rr=37812,Xa=37813,Ya=37814,Ja=37815,Ka=37816,ja=37817,Za=37818,$a=37819,tc=37820,ec=37821,Ks=36492,nc=36494,Ao=36495,qh=36283,ic=36284,sc=36285,rc=36286,SA=3200,bA=3201,bo=0,BA=1,Sn="",Pe="srgb",Hi="srgb-linear",Bo="linear",Ee="srgb",Yi=7680,jc=519,TA=512,RA=513,DA=514,Xh=515,LA=516,PA=517,UA=518,FA=519,Zc=35044,$c="300 es",ti=2e3,fo=2001;class Bs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let tl=1234567;const js=Math.PI/180,Is=180/Math.PI;function Vi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[s&255]+We[s>>8&255]+We[s>>16&255]+We[s>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function Oe(s,t,e){return Math.max(t,Math.min(e,s))}function wc(s,t){return(s%t+t)%t}function QA(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function NA(s,t,e){return s!==t?(e-s)/(t-s):0}function Zs(s,t,e){return(1-e)*s+e*t}function kA(s,t,e,n){return Zs(s,t,1-Math.exp(-e*n))}function zA(s,t=1){return t-Math.abs(wc(s,t*2)-t)}function OA(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function GA(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function HA(s,t){return s+Math.floor(Math.random()*(t-s+1))}function VA(s,t){return s+Math.random()*(t-s)}function WA(s){return s*(.5-Math.random())}function qA(s){s!==void 0&&(tl=s);let t=tl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function XA(s){return s*js}function YA(s){return s*Is}function JA(s){return(s&s-1)===0&&s!==0}function KA(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function jA(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function ZA(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+n)/2),h=o((t+n)/2),d=r((t-n)/2),f=o((t-n)/2),u=r((n-t)/2),A=o((n-t)/2);switch(i){case"XYX":s.set(a*h,c*d,c*f,a*l);break;case"YZY":s.set(c*f,a*h,c*d,a*l);break;case"ZXZ":s.set(c*d,c*f,a*h,a*l);break;case"XZX":s.set(a*h,c*A,c*u,a*l);break;case"YXY":s.set(c*u,a*h,c*A,a*l);break;case"ZYZ":s.set(c*A,c*u,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function As(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function je(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const sn={DEG2RAD:js,RAD2DEG:Is,generateUUID:Vi,clamp:Oe,euclideanModulo:wc,mapLinear:QA,inverseLerp:NA,lerp:Zs,damp:kA,pingpong:zA,smoothstep:OA,smootherstep:GA,randInt:HA,randFloat:VA,randFloatSpread:WA,seededRandom:qA,degToRad:XA,radToDeg:YA,isPowerOfTwo:JA,ceilPowerOfTwo:KA,floorPowerOfTwo:jA,setQuaternionFromProperEuler:ZA,normalize:je,denormalize:As};class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Jt{constructor(t,e,n,i,r,o,a,c,l){Jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l)}set(t,e,n,i,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=i,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],u=n[5],A=n[8],m=i[0],g=i[3],p=i[6],v=i[1],E=i[4],x=i[7],I=i[2],_=i[5],C=i[8];return r[0]=o*m+a*v+c*I,r[3]=o*g+a*E+c*_,r[6]=o*p+a*x+c*C,r[1]=l*m+h*v+d*I,r[4]=l*g+h*E+d*_,r[7]=l*p+h*x+d*C,r[2]=f*m+u*v+A*I,r[5]=f*g+u*E+A*_,r[8]=f*p+u*x+A*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+i*r*l-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,u=l*r-o*c,A=e*d+n*f+i*u;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const m=1/A;return t[0]=d*m,t[1]=(i*l-h*n)*m,t[2]=(a*n-i*o)*m,t[3]=f*m,t[4]=(h*e-i*c)*m,t[5]=(i*r-a*e)*m,t[6]=u*m,t[7]=(n*c-l*e)*m,t[8]=(o*e-n*r)*m,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-i*l,i*c,-i*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(No.makeScale(t,e)),this}rotate(t){return this.premultiply(No.makeRotation(-t)),this}translate(t,e){return this.premultiply(No.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const No=new Jt;function Yh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function po(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function $A(){const s=po("canvas");return s.style.display="block",s}const el={};function qs(s){s in el||(el[s]=!0,console.warn(s))}function tf(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ef(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function nf(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ce={enabled:!0,workingColorSpace:Hi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(s.r=ms(s.r),s.g=ms(s.g),s.b=ms(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Sn?Bo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const nl=[.64,.33,.3,.6,.15,.06],il=[.2126,.7152,.0722],sl=[.3127,.329],rl=new Jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ol=new Jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ce.define({[Hi]:{primaries:nl,whitePoint:sl,transfer:Bo,toXYZ:rl,fromXYZ:ol,luminanceCoefficients:il,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:nl,whitePoint:sl,transfer:Ee,toXYZ:rl,fromXYZ:ol,luminanceCoefficients:il,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});let Ji;class sf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ji===void 0&&(Ji=po("canvas")),Ji.width=t.width,Ji.height=t.height;const n=Ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=po("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let rf=0;class Jh{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(ko(i[o].image)):r.push(ko(i[o]))}else r=ko(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function ko(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let of=0;class He extends Bs{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=Qn,i=Qn,r=An,o=Nn,a=Ge,c=ze,l=He.DEFAULT_ANISOTROPY,h=Sn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=Vi(),this.name="",this.source=new Jh(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ys:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case Oa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ys:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case Oa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Nh;He.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,i=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],u=c[5],A=c[9],m=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-m)<.01&&Math.abs(A-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+m)<.1&&Math.abs(A+g)<.1&&Math.abs(l+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(l+1)/2,x=(u+1)/2,I=(p+1)/2,_=(h+f)/4,C=(d+m)/4,B=(A+g)/4;return E>x&&E>I?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=_/n,r=C/n):x>I?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=_/i,r=B/i):I<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(I),n=C/r,i=B/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-A)*(g-A)+(d-m)*(d-m)+(f-h)*(f-h));return Math.abs(v)<.001&&(v=1),this.x=(g-A)/v,this.y=(d-m)/v,this.z=(f-h)/v,this.w=Math.acos((l+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class af extends Bs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:An,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new He(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Jh(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends af{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Ic extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Kh extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=dn,this.minFilter=dn,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Je{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],l=n[i+1],h=n[i+2],d=n[i+3];const f=r[o+0],u=r[o+1],A=r[o+2],m=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=u,t[e+2]=A,t[e+3]=m;return}if(d!==m||c!==f||l!==u||h!==A){let g=1-a;const p=c*f+l*u+h*A+d*m,v=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){const I=Math.sqrt(E),_=Math.atan2(I,p*v);g=Math.sin(g*_)/I,a=Math.sin(a*_)/I}const x=a*v;if(c=c*g+f*x,l=l*g+u*x,h=h*g+A*x,d=d*g+m*x,g===1-a){const I=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=I,l*=I,h*=I,d*=I}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],l=n[i+2],h=n[i+3],d=r[o],f=r[o+1],u=r[o+2],A=r[o+3];return t[e]=a*A+h*d+c*u-l*f,t[e+1]=c*A+h*f+l*d-a*u,t[e+2]=l*A+h*u+a*f-c*d,t[e+3]=h*A-a*d-c*f-l*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(i/2),d=a(r/2),f=c(n/2),u=c(i/2),A=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*u*A,this._y=l*u*d-f*h*A,this._z=l*h*A+f*u*d,this._w=l*h*d-f*u*A;break;case"YXZ":this._x=f*h*d+l*u*A,this._y=l*u*d-f*h*A,this._z=l*h*A-f*u*d,this._w=l*h*d+f*u*A;break;case"ZXY":this._x=f*h*d-l*u*A,this._y=l*u*d+f*h*A,this._z=l*h*A+f*u*d,this._w=l*h*d-f*u*A;break;case"ZYX":this._x=f*h*d-l*u*A,this._y=l*u*d+f*h*A,this._z=l*h*A-f*u*d,this._w=l*h*d+f*u*A;break;case"YZX":this._x=f*h*d+l*u*A,this._y=l*u*d+f*h*A,this._z=l*h*A-f*u*d,this._w=l*h*d-f*u*A;break;case"XZY":this._x=f*h*d-l*u*A,this._y=l*u*d-f*h*A,this._z=l*h*A+f*u*d,this._w=l*h*d+f*u*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){const u=.5/Math.sqrt(f+1);this._w=.25/u,this._x=(h-c)*u,this._y=(r-l)*u,this._z=(o-i)*u}else if(n>a&&n>d){const u=2*Math.sqrt(1+n-a-d);this._w=(h-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+l)/u}else if(a>d){const u=2*Math.sqrt(1+a-n-d);this._w=(r-l)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+h)/u}else{const u=2*Math.sqrt(1+d-n-a);this._w=(o-i)/u,this._x=(r+l)/u,this._y=(c+h)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+i*l-r*c,this._y=i*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-i*a,this._w=o*h-n*a-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=i*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class U{constructor(t=0,e=0,n=0){U.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(al.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(al.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*i-a*n),h=2*(a*e-r*i),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=i+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return zo.copy(this).projectOnVector(t),this.sub(zo)}reflect(t){return this.sub(zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const zo=new U,al=new Je;class Wi{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,yn):yn.fromBufferAttribute(r,o),yn.applyMatrix4(t.matrixWorld),this.expandByPoint(yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Er.copy(n.boundingBox)),Er.applyMatrix4(t.matrixWorld),this.union(Er)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,yn),yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),vr.subVectors(this.max,Us),Ki.subVectors(t.a,Us),ji.subVectors(t.b,Us),Zi.subVectors(t.c,Us),li.subVectors(ji,Ki),hi.subVectors(Zi,ji),yi.subVectors(Ki,Zi);let e=[0,-li.z,li.y,0,-hi.z,hi.y,0,-yi.z,yi.y,li.z,0,-li.x,hi.z,0,-hi.x,yi.z,0,-yi.x,-li.y,li.x,0,-hi.y,hi.x,0,-yi.y,yi.x,0];return!Oo(e,Ki,ji,Zi,vr)||(e=[1,0,0,0,1,0,0,0,1],!Oo(e,Ki,ji,Zi,vr))?!1:(Mr.crossVectors(li,hi),e=[Mr.x,Mr.y,Mr.z],Oo(e,Ki,ji,Zi,vr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wn=[new U,new U,new U,new U,new U,new U,new U,new U],yn=new U,Er=new Wi,Ki=new U,ji=new U,Zi=new U,li=new U,hi=new U,yi=new U,Us=new U,vr=new U,Mr=new U,Ci=new U;function Oo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ci.fromArray(s,r);const a=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),c=t.dot(Ci),l=e.dot(Ci),h=n.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const cf=new Wi,Fs=new U,Go=new U;class qi{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):cf.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);const e=Fs.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Fs,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Go.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Go)),this.expandByPoint(Fs.copy(t.center).sub(Go))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const qn=new U,Ho=new U,_r=new U,ui=new U,Vo=new U,yr=new U,Wo=new U;class Sc{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,qn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=qn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(qn.copy(this.origin).addScaledVector(this.direction,e),qn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Ho.copy(t).add(e).multiplyScalar(.5),_r.copy(e).sub(t).normalize(),ui.copy(this.origin).sub(Ho);const r=t.distanceTo(e)*.5,o=-this.direction.dot(_r),a=ui.dot(this.direction),c=-ui.dot(_r),l=ui.lengthSq(),h=Math.abs(1-o*o);let d,f,u,A;if(h>0)if(d=o*c-a,f=o*a-c,A=r*h,d>=0)if(f>=-A)if(f<=A){const m=1/h;d*=m,f*=m,u=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;else f<=-A?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l):f<=A?(d=0,f=Math.min(Math.max(-r,-c),r),u=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),u=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),u=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(Ho).addScaledVector(_r,f),u}intersectSphere(t,e){qn.subVectors(t.center,this.origin);const n=qn.dot(this.direction),i=qn.dot(qn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,i=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,i=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,qn)!==null}intersectTriangle(t,e,n,i,r){Vo.subVectors(e,t),yr.subVectors(n,t),Wo.crossVectors(Vo,yr);let o=this.direction.dot(Wo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;ui.subVectors(this.origin,t);const c=a*this.direction.dot(yr.crossVectors(ui,yr));if(c<0)return null;const l=a*this.direction.dot(Vo.cross(ui));if(l<0||c+l>o)return null;const h=-a*ui.dot(Wo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jt{constructor(t,e,n,i,r,o,a,c,l,h,d,f,u,A,m,g){jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,l,h,d,f,u,A,m,g)}set(t,e,n,i,r,o,a,c,l,h,d,f,u,A,m,g){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=f,p[3]=u,p[7]=A,p[11]=m,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jt().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/$i.setFromMatrixColumn(t,0).length(),r=1/$i.setFromMatrixColumn(t,1).length(),o=1/$i.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const f=o*h,u=o*d,A=a*h,m=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=u+A*l,e[5]=f-m*l,e[9]=-a*c,e[2]=m-f*l,e[6]=A+u*l,e[10]=o*c}else if(t.order==="YXZ"){const f=c*h,u=c*d,A=l*h,m=l*d;e[0]=f+m*a,e[4]=A*a-u,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=u*a-A,e[6]=m+f*a,e[10]=o*c}else if(t.order==="ZXY"){const f=c*h,u=c*d,A=l*h,m=l*d;e[0]=f-m*a,e[4]=-o*d,e[8]=A+u*a,e[1]=u+A*a,e[5]=o*h,e[9]=m-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const f=o*h,u=o*d,A=a*h,m=a*d;e[0]=c*h,e[4]=A*l-u,e[8]=f*l+m,e[1]=c*d,e[5]=m*l+f,e[9]=u*l-A,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const f=o*c,u=o*l,A=a*c,m=a*l;e[0]=c*h,e[4]=m-f*d,e[8]=A*d+u,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=u*d+A,e[10]=f-m*d}else if(t.order==="XZY"){const f=o*c,u=o*l,A=a*c,m=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+m,e[5]=o*h,e[9]=u*d-A,e[2]=A*d-u,e[6]=a*h,e[10]=m*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lf,t,hf)}lookAt(t,e,n){const i=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),Ai.crossVectors(n,ln),Ai.lengthSq()===0&&(Math.abs(n.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),Ai.crossVectors(n,ln)),Ai.normalize(),Cr.crossVectors(ln,Ai),i[0]=Ai.x,i[4]=Cr.x,i[8]=ln.x,i[1]=Ai.y,i[5]=Cr.y,i[9]=ln.y,i[2]=Ai.z,i[6]=Cr.z,i[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],u=n[13],A=n[2],m=n[6],g=n[10],p=n[14],v=n[3],E=n[7],x=n[11],I=n[15],_=i[0],C=i[4],B=i[8],y=i[12],M=i[1],S=i[5],w=i[9],D=i[13],P=i[2],Q=i[6],F=i[10],G=i[14],N=i[3],H=i[7],J=i[11],st=i[15];return r[0]=o*_+a*M+c*P+l*N,r[4]=o*C+a*S+c*Q+l*H,r[8]=o*B+a*w+c*F+l*J,r[12]=o*y+a*D+c*G+l*st,r[1]=h*_+d*M+f*P+u*N,r[5]=h*C+d*S+f*Q+u*H,r[9]=h*B+d*w+f*F+u*J,r[13]=h*y+d*D+f*G+u*st,r[2]=A*_+m*M+g*P+p*N,r[6]=A*C+m*S+g*Q+p*H,r[10]=A*B+m*w+g*F+p*J,r[14]=A*y+m*D+g*G+p*st,r[3]=v*_+E*M+x*P+I*N,r[7]=v*C+E*S+x*Q+I*H,r[11]=v*B+E*w+x*F+I*J,r[15]=v*y+E*D+x*G+I*st,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],u=t[14],A=t[3],m=t[7],g=t[11],p=t[15];return A*(+r*c*d-i*l*d-r*a*f+n*l*f+i*a*u-n*c*u)+m*(+e*c*u-e*l*f+r*o*f-i*o*u+i*l*h-r*c*h)+g*(+e*l*d-e*a*u-r*o*d+n*o*u+r*a*h-n*l*h)+p*(-i*a*h-e*c*d+e*a*f+i*o*d-n*o*f+n*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],u=t[11],A=t[12],m=t[13],g=t[14],p=t[15],v=d*g*l-m*f*l+m*c*u-a*g*u-d*c*p+a*f*p,E=A*f*l-h*g*l-A*c*u+o*g*u+h*c*p-o*f*p,x=h*m*l-A*d*l+A*a*u-o*m*u-h*a*p+o*d*p,I=A*d*c-h*m*c-A*a*f+o*m*f+h*a*g-o*d*g,_=e*v+n*E+i*x+r*I;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/_;return t[0]=v*C,t[1]=(m*f*r-d*g*r-m*i*u+n*g*u+d*i*p-n*f*p)*C,t[2]=(a*g*r-m*c*r+m*i*l-n*g*l-a*i*p+n*c*p)*C,t[3]=(d*c*r-a*f*r-d*i*l+n*f*l+a*i*u-n*c*u)*C,t[4]=E*C,t[5]=(h*g*r-A*f*r+A*i*u-e*g*u-h*i*p+e*f*p)*C,t[6]=(A*c*r-o*g*r-A*i*l+e*g*l+o*i*p-e*c*p)*C,t[7]=(o*f*r-h*c*r+h*i*l-e*f*l-o*i*u+e*c*u)*C,t[8]=x*C,t[9]=(A*d*r-h*m*r-A*n*u+e*m*u+h*n*p-e*d*p)*C,t[10]=(o*m*r-A*a*r+A*n*l-e*m*l-o*n*p+e*a*p)*C,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*u-e*a*u)*C,t[12]=I*C,t[13]=(h*m*i-A*d*i+A*n*f-e*m*f-h*n*g+e*d*g)*C,t[14]=(A*a*i-o*m*i-A*n*c+e*m*c+o*n*g-e*a*g)*C,t[15]=(o*d*i-h*a*i+h*n*c-e*d*c-o*n*f+e*a*f)*C,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-i*c,l*c+i*a,0,l*a+i*c,h*a+n,h*c-i*o,0,l*c-i*a,h*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,u=r*h,A=r*d,m=o*h,g=o*d,p=a*d,v=c*l,E=c*h,x=c*d,I=n.x,_=n.y,C=n.z;return i[0]=(1-(m+p))*I,i[1]=(u+x)*I,i[2]=(A-E)*I,i[3]=0,i[4]=(u-x)*_,i[5]=(1-(f+p))*_,i[6]=(g+v)*_,i[7]=0,i[8]=(A+E)*C,i[9]=(g-v)*C,i[10]=(1-(f+m))*C,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=$i.set(i[0],i[1],i[2]).length();const o=$i.set(i[4],i[5],i[6]).length(),a=$i.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Cn.copy(this);const l=1/r,h=1/o,d=1/a;return Cn.elements[0]*=l,Cn.elements[1]*=l,Cn.elements[2]*=l,Cn.elements[4]*=h,Cn.elements[5]*=h,Cn.elements[6]*=h,Cn.elements[8]*=d,Cn.elements[9]*=d,Cn.elements[10]*=d,e.setFromRotationMatrix(Cn),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ti){const c=this.elements,l=2*r/(e-t),h=2*r/(n-i),d=(e+t)/(e-t),f=(n+i)/(n-i);let u,A;if(a===ti)u=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===fo)u=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ti){const c=this.elements,l=1/(e-t),h=1/(n-i),d=1/(o-r),f=(e+t)*l,u=(n+i)*h;let A,m;if(a===ti)A=(o+r)*d,m=-2*d;else if(a===fo)A=r*d,m=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=m,c[14]=-A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const $i=new U,Cn=new jt,lf=new U(0,0,0),hf=new U(1,1,1),Ai=new U,Cr=new U,ln=new U,cl=new jt,ll=new Je;class Ve{constructor(t=0,e=0,n=0,i=Ve.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],l=i[5],h=i[9],d=i[2],f=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return cl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(cl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ll.setFromEuler(this),this.setFromQuaternion(ll,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ve.DEFAULT_ORDER="XYZ";class jh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let uf=0;const hl=new U,ts=new Je,Xn=new jt,wr=new U,Qs=new U,Af=new U,ff=new Je,ul=new U(1,0,0),Al=new U(0,1,0),fl=new U(0,0,1),dl={type:"added"},df={type:"removed"},es={type:"childadded",child:null},qo={type:"childremoved",child:null};class Re extends Bs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Re.DEFAULT_UP.clone();const t=new U,e=new Ve,n=new Je,i=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new jt},normalMatrix:{value:new Jt}}),this.matrix=new jt,this.matrixWorld=new jt,this.matrixAutoUpdate=Re.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new jh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.multiply(ts),this}rotateOnWorldAxis(t,e){return ts.setFromAxisAngle(t,e),this.quaternion.premultiply(ts),this}rotateX(t){return this.rotateOnAxis(ul,t)}rotateY(t){return this.rotateOnAxis(Al,t)}rotateZ(t){return this.rotateOnAxis(fl,t)}translateOnAxis(t,e){return hl.copy(t).applyQuaternion(this.quaternion),this.position.add(hl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ul,t)}translateY(t){return this.translateOnAxis(Al,t)}translateZ(t){return this.translateOnAxis(fl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Xn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?wr.copy(t):wr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xn.lookAt(Qs,wr,this.up):Xn.lookAt(wr,Qs,this.up),this.quaternion.setFromRotationMatrix(Xn),i&&(Xn.extractRotation(i.matrixWorld),ts.setFromRotationMatrix(Xn),this.quaternion.premultiply(ts.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(dl),es.child=t,this.dispatchEvent(es),es.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(df),qo.child=t,this.dispatchEvent(qo),qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Xn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Xn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Xn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(dl),es.child=t,this.dispatchEvent(es),es.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,Af),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),u=o(t.animations),A=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),u.length>0&&(n.animations=u),A.length>0&&(n.nodes=A)}return n.object=i,n;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Re.DEFAULT_UP=new U(0,1,0);Re.DEFAULT_MATRIX_AUTO_UPDATE=!0;Re.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wn=new U,Yn=new U,Xo=new U,Jn=new U,ns=new U,is=new U,pl=new U,Yo=new U,Jo=new U,Ko=new U,jo=new ve,Zo=new ve,$o=new ve;class bn{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),wn.subVectors(t,e),i.cross(wn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){wn.subVectors(i,e),Yn.subVectors(n,e),Xo.subVectors(t,e);const o=wn.dot(wn),a=wn.dot(Yn),c=wn.dot(Xo),l=Yn.dot(Yn),h=Yn.dot(Xo),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const f=1/d,u=(l*c-a*h)*f,A=(o*h-a*c)*f;return r.set(1-u-A,A,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Jn)===null?!1:Jn.x>=0&&Jn.y>=0&&Jn.x+Jn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Jn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Jn.x),c.addScaledVector(o,Jn.y),c.addScaledVector(a,Jn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return jo.setScalar(0),Zo.setScalar(0),$o.setScalar(0),jo.fromBufferAttribute(t,e),Zo.fromBufferAttribute(t,n),$o.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(jo,r.x),o.addScaledVector(Zo,r.y),o.addScaledVector($o,r.z),o}static isFrontFacing(t,e,n,i){return wn.subVectors(n,e),Yn.subVectors(t,e),wn.cross(Yn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),Yn.subVectors(this.a,this.b),wn.cross(Yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return bn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return bn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return bn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return bn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return bn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ns.subVectors(i,n),is.subVectors(r,n),Yo.subVectors(t,n);const c=ns.dot(Yo),l=is.dot(Yo);if(c<=0&&l<=0)return e.copy(n);Jo.subVectors(t,i);const h=ns.dot(Jo),d=is.dot(Jo);if(h>=0&&d<=h)return e.copy(i);const f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(ns,o);Ko.subVectors(t,r);const u=ns.dot(Ko),A=is.dot(Ko);if(A>=0&&u<=A)return e.copy(r);const m=u*l-c*A;if(m<=0&&l>=0&&A<=0)return a=l/(l-A),e.copy(n).addScaledVector(is,a);const g=h*A-u*d;if(g<=0&&d-h>=0&&u-A>=0)return pl.subVectors(r,i),a=(d-h)/(d-h+(u-A)),e.copy(i).addScaledVector(pl,a);const p=1/(g+m+f);return o=m*p,a=f*p,e.copy(n).addScaledVector(ns,o).addScaledVector(is,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function ta(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Y{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=ce.workingColorSpace){if(t=wc(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=ta(o,r,t+1/3),this.g=ta(o,r,t),this.b=ta(o,r,t-1/3)}return ce.toWorkingColorSpace(this,i),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){const n=Zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=ms(t.r),this.g=ms(t.g),this.b=ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return ce.fromWorkingColorSpace(qe.copy(this),t),Math.round(Oe(qe.r*255,0,255))*65536+Math.round(Oe(qe.g*255,0,255))*256+Math.round(Oe(qe.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.fromWorkingColorSpace(qe.copy(this),e);const n=qe.r,i=qe.g,r=qe.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=Pe){ce.fromWorkingColorSpace(qe.copy(this),t);const e=qe.r,n=qe.g,i=qe.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Ir);const n=Zs(fi.h,Ir.h,e),i=Zs(fi.s,Ir.s,e),r=Zs(fi.l,Ir.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qe=new Y;Y.NAMES=Zh;let pf=0;class si extends Bs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pf++}),this.uuid=Vi(),this.name="",this.blending=ps,this.side=_i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ta,this.blendDst=Ra,this.blendEquation=Pi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=Ms,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ps&&(n.blending=this.blending),this.side!==_i&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ta&&(n.blendSrc=this.blendSrc),this.blendDst!==Ra&&(n.blendDst=this.blendDst),this.blendEquation!==Pi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Ms&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ye extends si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Y(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new U,Sr=new At;class re{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Zc,this.updateRanges=[],this.gpuType=en,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=As(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=As(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=As(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=As(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=As(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),i=je(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),i=je(i,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Zc&&(t.usage=this.usage),t}}class $h extends re{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class tu extends re{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ht extends re{constructor(t,e,n){super(new Float32Array(t),e,n)}}let gf=0;const gn=new jt,ea=new Re,ss=new U,hn=new Wi,Ns=new Wi,ke=new U;class ie extends Bs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yh(t)?tu:$h)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new Jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return gn.makeRotationFromQuaternion(t),this.applyMatrix4(gn),this}rotateX(t){return gn.makeRotationX(t),this.applyMatrix4(gn),this}rotateY(t){return gn.makeRotationY(t),this.applyMatrix4(gn),this}rotateZ(t){return gn.makeRotationZ(t),this.applyMatrix4(gn),this}translate(t,e,n){return gn.makeTranslation(t,e,n),this.applyMatrix4(gn),this}scale(t,e,n){return gn.makeScale(t,e,n),this.applyMatrix4(gn),this}lookAt(t){return ea.lookAt(t),ea.updateMatrix(),this.applyMatrix4(ea.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ss).negate(),this.translate(ss.x,ss.y,ss.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){const n=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Ns.setFromBufferAttribute(a),this.morphTargetsRelative?(ke.addVectors(hn.min,Ns.min),hn.expandByPoint(ke),ke.addVectors(hn.max,Ns.max),hn.expandByPoint(ke)):(hn.expandByPoint(Ns.min),hn.expandByPoint(Ns.max))}hn.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)ke.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(ke));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)ke.fromBufferAttribute(a,l),c&&(ss.fromBufferAttribute(t,l),ke.add(ss)),i=Math.max(i,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new re(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let B=0;B<n.count;B++)a[B]=new U,c[B]=new U;const l=new U,h=new U,d=new U,f=new At,u=new At,A=new At,m=new U,g=new U;function p(B,y,M){l.fromBufferAttribute(n,B),h.fromBufferAttribute(n,y),d.fromBufferAttribute(n,M),f.fromBufferAttribute(r,B),u.fromBufferAttribute(r,y),A.fromBufferAttribute(r,M),h.sub(l),d.sub(l),u.sub(f),A.sub(f);const S=1/(u.x*A.y-A.x*u.y);isFinite(S)&&(m.copy(h).multiplyScalar(A.y).addScaledVector(d,-u.y).multiplyScalar(S),g.copy(d).multiplyScalar(u.x).addScaledVector(h,-A.x).multiplyScalar(S),a[B].add(m),a[y].add(m),a[M].add(m),c[B].add(g),c[y].add(g),c[M].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let B=0,y=v.length;B<y;++B){const M=v[B],S=M.start,w=M.count;for(let D=S,P=S+w;D<P;D+=3)p(t.getX(D+0),t.getX(D+1),t.getX(D+2))}const E=new U,x=new U,I=new U,_=new U;function C(B){I.fromBufferAttribute(i,B),_.copy(I);const y=a[B];E.copy(y),E.sub(I.multiplyScalar(I.dot(y))).normalize(),x.crossVectors(_,y);const S=x.dot(c[B])<0?-1:1;o.setXYZW(B,E.x,E.y,E.z,S)}for(let B=0,y=v.length;B<y;++B){const M=v[B],S=M.start,w=M.count;for(let D=S,P=S+w;D<P;D+=3)C(t.getX(D+0)),C(t.getX(D+1)),C(t.getX(D+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new re(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,u=n.count;f<u;f++)n.setXYZ(f,0,0,0);const i=new U,r=new U,o=new U,a=new U,c=new U,l=new U,h=new U,d=new U;if(t)for(let f=0,u=t.count;f<u;f+=3){const A=t.getX(f+0),m=t.getX(f+1),g=t.getX(f+2);i.fromBufferAttribute(e,A),r.fromBufferAttribute(e,m),o.fromBufferAttribute(e,g),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),a.fromBufferAttribute(n,A),c.fromBufferAttribute(n,m),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,u=e.count;f<u;f+=3)i.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(i,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h);let u=0,A=0;for(let m=0,g=c.length;m<g;m++){a.isInterleavedBufferAttribute?u=c[m]*a.data.stride+a.offset:u=c[m]*h;for(let p=0;p<h;p++)f[A++]=l[u++]}return new re(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ie,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],l=t(c,n);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const f=l[h],u=t(f,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const l=n[c];t.data.attributes[c]=l.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){const u=l[d];h.push(u.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const l in i){const h=i[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let f=0,u=d.length;f<u;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gl=new jt,wi=new Sc,br=new qi,ml=new U,Br=new U,Tr=new U,Rr=new U,na=new U,Dr=new U,xl=new U,Lr=new U;class Gt extends Re{constructor(t=new ie,e=new Ye){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Dr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(na.fromBufferAttribute(d,t),o?Dr.addScaledVector(na,h):Dr.addScaledVector(na.sub(e),h))}e.add(Dr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),br.copy(n.boundingSphere),br.applyMatrix4(r),wi.copy(t.ray).recast(t.near),!(br.containsPoint(wi.origin)===!1&&(wi.intersectSphere(br,ml)===null||wi.origin.distanceToSquared(ml)>(t.far-t.near)**2))&&(gl.copy(r).invert(),wi.copy(t.ray).applyMatrix4(gl),!(n.boundingBox!==null&&wi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,wi)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,m=f.length;A<m;A++){const g=f[A],p=o[g.materialIndex],v=Math.max(g.start,u.start),E=Math.min(a.count,Math.min(g.start+g.count,u.start+u.count));for(let x=v,I=E;x<I;x+=3){const _=a.getX(x),C=a.getX(x+1),B=a.getX(x+2);i=Pr(this,p,t,n,l,h,d,_,C,B),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const A=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let g=A,p=m;g<p;g+=3){const v=a.getX(g),E=a.getX(g+1),x=a.getX(g+2);i=Pr(this,o,t,n,l,h,d,v,E,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let A=0,m=f.length;A<m;A++){const g=f[A],p=o[g.materialIndex],v=Math.max(g.start,u.start),E=Math.min(c.count,Math.min(g.start+g.count,u.start+u.count));for(let x=v,I=E;x<I;x+=3){const _=x,C=x+1,B=x+2;i=Pr(this,p,t,n,l,h,d,_,C,B),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{const A=Math.max(0,u.start),m=Math.min(c.count,u.start+u.count);for(let g=A,p=m;g<p;g+=3){const v=g,E=g+1,x=g+2;i=Pr(this,o,t,n,l,h,d,v,E,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}}function mf(s,t,e,n,i,r,o,a){let c;if(t.side===Xe?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===_i,a),c===null)return null;Lr.copy(a),Lr.applyMatrix4(s.matrixWorld);const l=e.ray.origin.distanceTo(Lr);return l<e.near||l>e.far?null:{distance:l,point:Lr.clone(),object:s}}function Pr(s,t,e,n,i,r,o,a,c,l){s.getVertexPosition(a,Br),s.getVertexPosition(c,Tr),s.getVertexPosition(l,Rr);const h=mf(s,t,e,n,Br,Tr,Rr,xl);if(h){const d=new U;bn.getBarycoord(xl,Br,Tr,Rr,d),i&&(h.uv=bn.getInterpolatedAttribute(i,a,c,l,d,new At)),r&&(h.uv1=bn.getInterpolatedAttribute(r,a,c,l,d,new At)),o&&(h.normal=bn.getInterpolatedAttribute(o,a,c,l,d,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));const f={a,b:c,c:l,normal:new U,materialIndex:0};bn.getNormal(Br,Tr,Rr,f.normal),h.face=f,h.barycoord=d}return h}class se extends ie{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let f=0,u=0;A("z","y","x",-1,-1,n,e,t,o,r,0),A("z","y","x",1,-1,n,e,-t,o,r,1),A("x","z","y",1,1,t,n,e,i,o,2),A("x","z","y",1,-1,t,n,-e,i,o,3),A("x","y","z",1,-1,t,e,n,i,r,4),A("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(d,2));function A(m,g,p,v,E,x,I,_,C,B,y){const M=x/C,S=I/B,w=x/2,D=I/2,P=_/2,Q=C+1,F=B+1;let G=0,N=0;const H=new U;for(let J=0;J<F;J++){const st=J*S-D;for(let j=0;j<Q;j++){const rt=j*M-w;H[m]=rt*v,H[g]=st*E,H[p]=P,l.push(H.x,H.y,H.z),H[m]=0,H[g]=0,H[p]=_>0?1:-1,h.push(H.x,H.y,H.z),d.push(j/C),d.push(1-J/B),G+=1}}for(let J=0;J<B;J++)for(let st=0;st<C;st++){const j=f+st+Q*J,rt=f+st+Q*(J+1),W=f+(st+1)+Q*(J+1),nt=f+(st+1)+Q*J;c.push(j,rt,nt),c.push(rt,W,nt),N+=6}a.addGroup(u,N,y),u+=N,f+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new se(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ss(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Ze(s){const t={};for(let e=0;e<s.length;e++){const n=Ss(s[e]);for(const i in n)t[i]=n[i]}return t}function xf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function eu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}const Ef={clone:Ss,merge:Ze};var vf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zn extends si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ss(t.uniforms),this.uniformsGroups=xf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class nu extends Re{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jt,this.projectionMatrix=new jt,this.projectionMatrixInverse=new jt,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const di=new U,El=new At,vl=new At;class rn extends nu{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Is*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(js*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Is*2*Math.atan(Math.tan(js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(di.x,di.y).multiplyScalar(-t/di.z),di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(di.x,di.y).multiplyScalar(-t/di.z)}getViewSize(t,e){return this.getViewBounds(t,El,vl),e.subVectors(vl,El)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(js*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/l,i*=o.width/c,n*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const rs=-90,os=1;class _f extends Re{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new rn(rs,os,t,e);i.layers=this.layers,this.add(i);const r=new rn(rs,os,t,e);r.layers=this.layers,this.add(r);const o=new rn(rs,os,t,e);o.layers=this.layers,this.add(o);const a=new rn(rs,os,t,e);a.layers=this.layers,this.add(a);const c=new rn(rs,os,t,e);c.layers=this.layers,this.add(c);const l=new rn(rs,os,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=m,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(d,f,u),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}}class iu extends He{constructor(t,e,n,i,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Qi,super(t,e,n,i,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class yf extends ki{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new iu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:An}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new se(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:Ei});r.uniforms.tEquirect.value=e;const o=new Gt(i,r),a=e.minFilter;return e.minFilter===Nn&&(e.minFilter=An),new _f(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const ia=new U,Cf=new U,wf=new Jt;class Di{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ia.subVectors(n,e).cross(Cf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ia),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||wf.getNormalMatrix(t),i=this.coplanarPoint(ia).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new qi,Ur=new U;class bc{constructor(t=new Di,e=new Di,n=new Di,i=new Di,r=new Di,o=new Di){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],l=i[4],h=i[5],d=i[6],f=i[7],u=i[8],A=i[9],m=i[10],g=i[11],p=i[12],v=i[13],E=i[14],x=i[15];if(n[0].setComponents(c-r,f-l,g-u,x-p).normalize(),n[1].setComponents(c+r,f+l,g+u,x+p).normalize(),n[2].setComponents(c+o,f+h,g+A,x+v).normalize(),n[3].setComponents(c-o,f-h,g-A,x-v).normalize(),n[4].setComponents(c-a,f-d,g-m,x-E).normalize(),e===ti)n[5].setComponents(c+a,f+d,g+m,x+E).normalize();else if(e===fo)n[5].setComponents(a,d,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Ur.x=i.normal.x>0?t.max.x:t.min.x,Ur.y=i.normal.y>0?t.max.y:t.min.y,Ur.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Ur)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function su(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function If(s){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,f=s.createBuffer();s.bindBuffer(c,f),s.bufferData(c,l,h),a.onUploadCallback();let u;if(l instanceof Float32Array)u=s.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)u=s.SHORT;else if(l instanceof Uint32Array)u=s.UNSIGNED_INT;else if(l instanceof Int32Array)u=s.INT;else if(l instanceof Int8Array)u=s.BYTE;else if(l instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:u,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){const h=c.array,d=c.updateRanges;if(s.bindBuffer(l,a),d.length===0)s.bufferSubData(l,0,h);else{d.sort((u,A)=>u.start-A.start);let f=0;for(let u=1;u<d.length;u++){const A=d[f],m=d[u];m.start<=A.start+A.count+1?A.count=Math.max(A.count,m.start+m.count-A.start):(++f,d[f]=m)}d.length=f+1;for(let u=0,A=d.length;u<A;u++){const m=d[u];s.bufferSubData(l,m.start*h.BYTES_PER_ELEMENT,h,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:i,remove:r,update:o}}class on extends ie{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),l=a+1,h=c+1,d=t/a,f=e/c,u=[],A=[],m=[],g=[];for(let p=0;p<h;p++){const v=p*f-o;for(let E=0;E<l;E++){const x=E*d-r;A.push(x,-v,0),m.push(0,0,1),g.push(E/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<a;v++){const E=v+l*p,x=v+l*(p+1),I=v+1+l*(p+1),_=v+1+l*p;u.push(E,x,_),u.push(x,I,_)}this.setIndex(u),this.setAttribute("position",new Ht(A,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new on(t.width,t.height,t.widthSegments,t.heightSegments)}}var Sf=`#ifdef USE_ALPHAHASH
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
} // validated`,zf=`#ifdef USE_IRIDESCENCE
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
#endif`,Of=`#ifdef USE_BUMPMAP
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
} // validated`,jf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zf=`vec3 transformedNormal = objectNormal;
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
#endif`,zd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Od=`#ifdef USE_MORPHNORMALS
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
#endif`,jd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zd=`#ifdef USE_CLEARCOATMAP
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
}`,zp=`#include <common>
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
}`,Op=`uniform vec3 diffuse;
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
}`,jp=`#define STANDARD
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
}`,Zp=`#define TOON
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
}`,Kt={alphahash_fragment:Sf,alphahash_pars_fragment:bf,alphamap_fragment:Bf,alphamap_pars_fragment:Tf,alphatest_fragment:Rf,alphatest_pars_fragment:Df,aomap_fragment:Lf,aomap_pars_fragment:Pf,batching_pars_vertex:Uf,batching_vertex:Ff,begin_vertex:Qf,beginnormal_vertex:Nf,bsdfs:kf,iridescence_fragment:zf,bumpmap_pars_fragment:Of,clipping_planes_fragment:Gf,clipping_planes_pars_fragment:Hf,clipping_planes_pars_vertex:Vf,clipping_planes_vertex:Wf,color_fragment:qf,color_pars_fragment:Xf,color_pars_vertex:Yf,color_vertex:Jf,common:Kf,cube_uv_reflection_fragment:jf,defaultnormal_vertex:Zf,displacementmap_pars_vertex:$f,displacementmap_vertex:td,emissivemap_fragment:ed,emissivemap_pars_fragment:nd,colorspace_fragment:id,colorspace_pars_fragment:sd,envmap_fragment:rd,envmap_common_pars_fragment:od,envmap_pars_fragment:ad,envmap_pars_vertex:cd,envmap_physical_pars_fragment:Ed,envmap_vertex:ld,fog_vertex:hd,fog_pars_vertex:ud,fog_fragment:Ad,fog_pars_fragment:fd,gradientmap_pars_fragment:dd,lightmap_pars_fragment:pd,lights_lambert_fragment:gd,lights_lambert_pars_fragment:md,lights_pars_begin:xd,lights_toon_fragment:vd,lights_toon_pars_fragment:Md,lights_phong_fragment:_d,lights_phong_pars_fragment:yd,lights_physical_fragment:Cd,lights_physical_pars_fragment:wd,lights_fragment_begin:Id,lights_fragment_maps:Sd,lights_fragment_end:bd,logdepthbuf_fragment:Bd,logdepthbuf_pars_fragment:Td,logdepthbuf_pars_vertex:Rd,logdepthbuf_vertex:Dd,map_fragment:Ld,map_pars_fragment:Pd,map_particle_fragment:Ud,map_particle_pars_fragment:Fd,metalnessmap_fragment:Qd,metalnessmap_pars_fragment:Nd,morphinstance_vertex:kd,morphcolor_vertex:zd,morphnormal_vertex:Od,morphtarget_pars_vertex:Gd,morphtarget_vertex:Hd,normal_fragment_begin:Vd,normal_fragment_maps:Wd,normal_pars_fragment:qd,normal_pars_vertex:Xd,normal_vertex:Yd,normalmap_pars_fragment:Jd,clearcoat_normal_fragment_begin:Kd,clearcoat_normal_fragment_maps:jd,clearcoat_pars_fragment:Zd,iridescence_pars_fragment:$d,opaque_fragment:tp,packing:ep,premultiplied_alpha_fragment:np,project_vertex:ip,dithering_fragment:sp,dithering_pars_fragment:rp,roughnessmap_fragment:op,roughnessmap_pars_fragment:ap,shadowmap_pars_fragment:cp,shadowmap_pars_vertex:lp,shadowmap_vertex:hp,shadowmask_pars_fragment:up,skinbase_vertex:Ap,skinning_pars_vertex:fp,skinning_vertex:dp,skinnormal_vertex:pp,specularmap_fragment:gp,specularmap_pars_fragment:mp,tonemapping_fragment:xp,tonemapping_pars_fragment:Ep,transmission_fragment:vp,transmission_pars_fragment:Mp,uv_pars_fragment:_p,uv_pars_vertex:yp,uv_vertex:Cp,worldpos_vertex:wp,background_vert:Ip,background_frag:Sp,backgroundCube_vert:bp,backgroundCube_frag:Bp,cube_vert:Tp,cube_frag:Rp,depth_vert:Dp,depth_frag:Lp,distanceRGBA_vert:Pp,distanceRGBA_frag:Up,equirect_vert:Fp,equirect_frag:Qp,linedashed_vert:Np,linedashed_frag:kp,meshbasic_vert:zp,meshbasic_frag:Op,meshlambert_vert:Gp,meshlambert_frag:Hp,meshmatcap_vert:Vp,meshmatcap_frag:Wp,meshnormal_vert:qp,meshnormal_frag:Xp,meshphong_vert:Yp,meshphong_frag:Jp,meshphysical_vert:Kp,meshphysical_frag:jp,meshtoon_vert:Zp,meshtoon_frag:$p,points_vert:t0,points_frag:e0,shadow_vert:n0,shadow_frag:i0,sprite_vert:s0,sprite_frag:r0},yt={common:{diffuse:{value:new Y(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Jt}},envmap:{envMap:{value:null},envMapRotation:{value:new Jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Jt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Y(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0},uvTransform:{value:new Jt}},sprite:{diffuse:{value:new Y(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Jt},alphaMap:{value:null},alphaMapTransform:{value:new Jt},alphaTest:{value:0}}},Un={basic:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:Kt.meshbasic_vert,fragmentShader:Kt.meshbasic_frag},lambert:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Y(0)}}]),vertexShader:Kt.meshlambert_vert,fragmentShader:Kt.meshlambert_frag},phong:{uniforms:Ze([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30}}]),vertexShader:Kt.meshphong_vert,fragmentShader:Kt.meshphong_frag},standard:{uniforms:Ze([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag},toon:{uniforms:Ze([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Y(0)}}]),vertexShader:Kt.meshtoon_vert,fragmentShader:Kt.meshtoon_frag},matcap:{uniforms:Ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:Kt.meshmatcap_vert,fragmentShader:Kt.meshmatcap_frag},points:{uniforms:Ze([yt.points,yt.fog]),vertexShader:Kt.points_vert,fragmentShader:Kt.points_frag},dashed:{uniforms:Ze([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Kt.linedashed_vert,fragmentShader:Kt.linedashed_frag},depth:{uniforms:Ze([yt.common,yt.displacementmap]),vertexShader:Kt.depth_vert,fragmentShader:Kt.depth_frag},normal:{uniforms:Ze([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:Kt.meshnormal_vert,fragmentShader:Kt.meshnormal_frag},sprite:{uniforms:Ze([yt.sprite,yt.fog]),vertexShader:Kt.sprite_vert,fragmentShader:Kt.sprite_frag},background:{uniforms:{uvTransform:{value:new Jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Kt.background_vert,fragmentShader:Kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Jt}},vertexShader:Kt.backgroundCube_vert,fragmentShader:Kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Kt.cube_vert,fragmentShader:Kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Kt.equirect_vert,fragmentShader:Kt.equirect_frag},distanceRGBA:{uniforms:Ze([yt.common,yt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Kt.distanceRGBA_vert,fragmentShader:Kt.distanceRGBA_frag},shadow:{uniforms:Ze([yt.lights,yt.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Kt.shadow_vert,fragmentShader:Kt.shadow_frag}};Un.physical={uniforms:Ze([Un.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Jt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Jt},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Jt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Jt},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Jt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Jt}}]),vertexShader:Kt.meshphysical_vert,fragmentShader:Kt.meshphysical_frag};const Fr={r:0,b:0,g:0},Si=new Ve,o0=new jt;function a0(s,t,e,n,i,r,o){const a=new Y(0);let c=r===!0?0:1,l,h,d=null,f=0,u=null;function A(v){let E=v.isScene===!0?v.background:null;return E&&E.isTexture&&(E=(v.backgroundBlurriness>0?e:t).get(E)),E}function m(v){let E=!1;const x=A(v);x===null?p(a,c):x&&x.isColor&&(p(x,1),E=!0);const I=s.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,E){const x=A(E);x&&(x.isCubeTexture||x.mapping===So)?(h===void 0&&(h=new Gt(new se(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Ss(Un.backgroundCube.uniforms),vertexShader:Un.backgroundCube.vertexShader,fragmentShader:Un.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(I,_,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Si.copy(E.backgroundRotation),Si.x*=-1,Si.y*=-1,Si.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(o0.makeRotationFromEuler(Si)),h.material.toneMapped=ce.getTransfer(x.colorSpace)!==Ee,(d!==x||f!==x.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,d=x,f=x.version,u=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Gt(new on(2,2),new zn({name:"BackgroundMaterial",uniforms:Ss(Un.background.uniforms),vertexShader:Un.background.vertexShader,fragmentShader:Un.background.fragmentShader,side:_i,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.toneMapped=ce.getTransfer(x.colorSpace)!==Ee,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||f!==x.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,d=x,f=x.version,u=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function p(v,E){v.getRGB(Fr,eu(s)),n.buffers.color.setClear(Fr.r,Fr.g,Fr.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(v,E=1){a.set(v),c=E,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:m,addToRenderList:g}}function c0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=f(null);let r=i,o=!1;function a(M,S,w,D,P){let Q=!1;const F=d(D,w,S);r!==F&&(r=F,l(r.object)),Q=u(M,D,w,P),Q&&A(M,D,w,P),P!==null&&t.update(P,s.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,x(M,S,w,D),P!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(P).buffer))}function c(){return s.createVertexArray()}function l(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function d(M,S,w){const D=w.wireframe===!0;let P=n[M.id];P===void 0&&(P={},n[M.id]=P);let Q=P[S.id];Q===void 0&&(Q={},P[S.id]=Q);let F=Q[D];return F===void 0&&(F=f(c()),Q[D]=F),F}function f(M){const S=[],w=[],D=[];for(let P=0;P<e;P++)S[P]=0,w[P]=0,D[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:w,attributeDivisors:D,object:M,attributes:{},index:null}}function u(M,S,w,D){const P=r.attributes,Q=S.attributes;let F=0;const G=w.getAttributes();for(const N in G)if(G[N].location>=0){const J=P[N];let st=Q[N];if(st===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(st=M.instanceColor)),J===void 0||J.attribute!==st||st&&J.data!==st.data)return!0;F++}return r.attributesNum!==F||r.index!==D}function A(M,S,w,D){const P={},Q=S.attributes;let F=0;const G=w.getAttributes();for(const N in G)if(G[N].location>=0){let J=Q[N];J===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(J=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(J=M.instanceColor));const st={};st.attribute=J,J&&J.data&&(st.data=J.data),P[N]=st,F++}r.attributes=P,r.attributesNum=F,r.index=D}function m(){const M=r.newAttributes;for(let S=0,w=M.length;S<w;S++)M[S]=0}function g(M){p(M,0)}function p(M,S){const w=r.newAttributes,D=r.enabledAttributes,P=r.attributeDivisors;w[M]=1,D[M]===0&&(s.enableVertexAttribArray(M),D[M]=1),P[M]!==S&&(s.vertexAttribDivisor(M,S),P[M]=S)}function v(){const M=r.newAttributes,S=r.enabledAttributes;for(let w=0,D=S.length;w<D;w++)S[w]!==M[w]&&(s.disableVertexAttribArray(w),S[w]=0)}function E(M,S,w,D,P,Q,F){F===!0?s.vertexAttribIPointer(M,S,w,P,Q):s.vertexAttribPointer(M,S,w,D,P,Q)}function x(M,S,w,D){m();const P=D.attributes,Q=w.getAttributes(),F=S.defaultAttributeValues;for(const G in Q){const N=Q[G];if(N.location>=0){let H=P[G];if(H===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(H=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(H=M.instanceColor)),H!==void 0){const J=H.normalized,st=H.itemSize,j=t.get(H);if(j===void 0)continue;const rt=j.buffer,W=j.type,nt=j.bytesPerElement,ct=W===s.INT||W===s.UNSIGNED_INT||H.gpuType===Ec;if(H.isInterleavedBufferAttribute){const ut=H.data,tt=ut.stride,mt=H.offset;if(ut.isInstancedInterleavedBuffer){for(let bt=0;bt<N.locationSize;bt++)p(N.location+bt,ut.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let bt=0;bt<N.locationSize;bt++)g(N.location+bt);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let bt=0;bt<N.locationSize;bt++)E(N.location+bt,st/N.locationSize,W,J,tt*nt,(mt+st/N.locationSize*bt)*nt,ct)}else{if(H.isInstancedBufferAttribute){for(let ut=0;ut<N.locationSize;ut++)p(N.location+ut,H.meshPerAttribute);M.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let ut=0;ut<N.locationSize;ut++)g(N.location+ut);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let ut=0;ut<N.locationSize;ut++)E(N.location+ut,st/N.locationSize,W,J,st*nt,st/N.locationSize*ut*nt,ct)}}else if(F!==void 0){const J=F[G];if(J!==void 0)switch(J.length){case 2:s.vertexAttrib2fv(N.location,J);break;case 3:s.vertexAttrib3fv(N.location,J);break;case 4:s.vertexAttrib4fv(N.location,J);break;default:s.vertexAttrib1fv(N.location,J)}}}}v()}function I(){B();for(const M in n){const S=n[M];for(const w in S){const D=S[w];for(const P in D)h(D[P].object),delete D[P];delete S[w]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;const S=n[M.id];for(const w in S){const D=S[w];for(const P in D)h(D[P].object),delete D[P];delete S[w]}delete n[M.id]}function C(M){for(const S in n){const w=n[S];if(w[M.id]===void 0)continue;const D=w[M.id];for(const P in D)h(D[P].object),delete D[P];delete w[M.id]}}function B(){y(),o=!0,r!==i&&(r=i,l(r.object))}function y(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:B,resetDefaultState:y,dispose:I,releaseStatesOfGeometry:_,releaseStatesOfProgram:C,initAttributes:m,enableAttribute:g,disableUnusedAttributes:v}}function l0(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(s.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let u=0;for(let A=0;A<d;A++)u+=h[A];e.update(u,n,1)}function c(l,h,d,f){if(d===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let A=0;A<l.length;A++)o(l[A],h[A],f[A]);else{u.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,d);let A=0;for(let m=0;m<d;m++)A+=h[m]*f[m];e.update(A,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function h0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(C){return!(C!==Ge&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const B=C===Bn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==ze&&n.convert(C)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==en&&!B)}function c(C){if(C==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),I=A>0,_=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:f,maxTextures:u,maxVertexTextures:A,maxTextureSize:m,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:v,maxVaryings:E,maxFragmentUniforms:x,vertexTextures:I,maxSamples:_}}function u0(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Di,a=new Jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){const u=d.length!==0||f||n!==0||i;return i=f,n=d.length,u},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,u){const A=d.clippingPlanes,m=d.clipIntersection,g=d.clipShadows,p=s.get(d);if(!i||A===null||A.length===0||r&&!g)r?h(null):l();else{const v=r?0:n,E=v*4;let x=p.clippingState||null;c.value=x,x=h(A,f,E,u);for(let I=0;I!==E;++I)x[I]=e[I];p.clippingState=x,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,u,A){const m=d!==null?d.length:0;let g=null;if(m!==0){if(g=c.value,A!==!0||g===null){const p=u+m*4,v=f.matrixWorldInverse;a.getNormalMatrix(v),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,x=u;E!==m;++E,x+=4)o.copy(d[E]).applyMatrix4(v,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=m,t.numIntersection=0,g}}function A0(s){let t=new WeakMap;function e(o,a){return a===ka?o.mapping=Qi:a===za&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ka||a===za)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new yf(c.height);return l.fromEquirectangularTexture(s,o),t.set(o,l),o.addEventListener("dispose",i),e(l.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class ru extends nu{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const fs=4,Ml=[.125,.215,.35,.446,.526,.582],Ui=20,sa=new ru,_l=new Y;let ra=null,oa=0,aa=0,ca=!1;const Li=(1+Math.sqrt(5))/2,as=1/Li,yl=[new U(-Li,as,0),new U(Li,as,0),new U(-as,0,Li),new U(as,0,Li),new U(0,Li,-as),new U(0,Li,as),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)];class oc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ra=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ra,oa,aa),this._renderer.xr.enabled=ca,t.scissorTest=!1,Qr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Qi||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ra=this._renderer.getRenderTarget(),oa=this._renderer.getActiveCubeFace(),aa=this._renderer.getActiveMipmapLevel(),ca=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:An,minFilter:An,generateMipmaps:!1,type:Bn,format:Ge,colorSpace:Hi,depthBuffer:!1},i=Cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=f0(r)),this._blurMaterial=d0(r,t,e)}return i}_compileMaterial(t){const e=new Gt(this._lodPlanes[0],t);this._renderer.compile(e,sa)}_sceneToCubeUV(t,e,n,i){const a=new rn(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(_l),h.toneMapping=vi,h.autoClear=!1;const u=new Ye({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),A=new Gt(new se,u);let m=!1;const g=t.background;g?g.isColor&&(u.color.copy(g),t.background=null,m=!0):(u.color.copy(_l),m=!0);for(let p=0;p<6;p++){const v=p%3;v===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):v===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const E=this._cubeSize;Qr(i,v*E,p>2?E:0,E,E),h.setRenderTarget(i),m&&h.render(A,a),h.render(t,a)}A.geometry.dispose(),A.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Qi||t.mapping===_s;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wl());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Gt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Qr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,sa)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=yl[(i-r-1)%yl.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new Gt(this._lodPlanes[i],l),f=l.uniforms,u=this._sizeLods[n]-1,A=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Ui-1),m=r/A,g=isFinite(r)?1+Math.floor(h*m):Ui;g>Ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ui}`);const p=[];let v=0;for(let C=0;C<Ui;++C){const B=C/m,y=Math.exp(-B*B/2);p.push(y),C===0?v+=y:C<g&&(v+=2*y)}for(let C=0;C<p.length;C++)p[C]=p[C]/v;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:E}=this;f.dTheta.value=A,f.mipInt.value=E-n;const x=this._sizeLods[i],I=3*x*(i>E-fs?i-E+fs:0),_=4*(this._cubeSize-x);Qr(e,I,_,3*x,2*x),c.setRenderTarget(e),c.render(d,sa)}}function f0(s){const t=[],e=[],n=[];let i=s;const r=s-fs+1+Ml.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-fs?c=Ml[o-s+fs-1]:o===0&&(c=0),n.push(c);const l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],u=6,A=6,m=3,g=2,p=1,v=new Float32Array(m*A*u),E=new Float32Array(g*A*u),x=new Float32Array(p*A*u);for(let _=0;_<u;_++){const C=_%3*2/3-1,B=_>2?0:-1,y=[C,B,0,C+2/3,B,0,C+2/3,B+1,0,C,B,0,C+2/3,B+1,0,C,B+1,0];v.set(y,m*A*_),E.set(f,g*A*_);const M=[_,_,_,_,_,_];x.set(M,p*A*_)}const I=new ie;I.setAttribute("position",new re(v,m)),I.setAttribute("uv",new re(E,g)),I.setAttribute("faceIndex",new re(x,p)),t.push(I),i>fs&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cl(s,t,e){const n=new ki(s,t,e);return n.texture.mapping=So,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function d0(s,t,e){const n=new Float32Array(Ui),i=new U(0,1,0);return new zn({name:"SphericalGaussianBlur",defines:{n:Ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function wl(){return new zn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Il(){return new zn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Bc(){return`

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
	`}function p0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,l=c===ka||c===za,h=c===Qi||c===_s;if(l||h){let d=t.get(a);const f=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return e===null&&(e=new oc(s)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const u=a.image;return l&&u&&u.height>0||h&&u&&i(u)?(e===null&&(e=new oc(s)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function i(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function g0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&qs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function m0(s,t,e,n){const i={},r=new WeakMap;function o(d){const f=d.target;f.index!==null&&t.remove(f.index);for(const A in f.attributes)t.remove(f.attributes[A]);for(const A in f.morphAttributes){const m=f.morphAttributes[A];for(let g=0,p=m.length;g<p;g++)t.remove(m[g])}f.removeEventListener("dispose",o),delete i[f.id];const u=r.get(f);u&&(t.remove(u),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,e.memory.geometries++),f}function c(d){const f=d.attributes;for(const A in f)t.update(f[A],s.ARRAY_BUFFER);const u=d.morphAttributes;for(const A in u){const m=u[A];for(let g=0,p=m.length;g<p;g++)t.update(m[g],s.ARRAY_BUFFER)}}function l(d){const f=[],u=d.index,A=d.attributes.position;let m=0;if(u!==null){const v=u.array;m=u.version;for(let E=0,x=v.length;E<x;E+=3){const I=v[E+0],_=v[E+1],C=v[E+2];f.push(I,_,_,C,C,I)}}else if(A!==void 0){const v=A.array;m=A.version;for(let E=0,x=v.length/3-1;E<x;E+=3){const I=E+0,_=E+1,C=E+2;f.push(I,_,_,C,C,I)}}else return;const g=new(Yh(f)?tu:$h)(f,1);g.version=m;const p=r.get(d);p&&t.remove(p),r.set(d,g)}function h(d){const f=r.get(d);if(f){const u=d.index;u!==null&&f.version<u.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function x0(s,t,e){let n;function i(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,u){s.drawElements(n,u,r,f*o),e.update(u,n,1)}function l(f,u,A){A!==0&&(s.drawElementsInstanced(n,u,r,f*o,A),e.update(u,n,A))}function h(f,u,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,A);let g=0;for(let p=0;p<A;p++)g+=u[p];e.update(g,n,1)}function d(f,u,A,m){if(A===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,u[p],m[p]);else{g.multiDrawElementsInstancedWEBGL(n,u,0,r,f,0,m,0,A);let p=0;for(let v=0;v<A;v++)p+=u[v]*m[v];e.update(p,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function E0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function v0(s,t,e){const n=new WeakMap,i=new ve;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let f=n.get(a);if(f===void 0||f.count!==d){let y=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();const u=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],v=a.morphAttributes.color||[];let E=0;u===!0&&(E=1),A===!0&&(E=2),m===!0&&(E=3);let x=a.attributes.position.count*E,I=1;x>t.maxTextureSize&&(I=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);const _=new Float32Array(x*I*4*d),C=new Ic(_,x,I,d);C.type=en,C.needsUpdate=!0;const B=E*4;for(let M=0;M<d;M++){const S=g[M],w=p[M],D=v[M],P=x*I*4*M;for(let Q=0;Q<S.count;Q++){const F=Q*B;u===!0&&(i.fromBufferAttribute(S,Q),_[P+F+0]=i.x,_[P+F+1]=i.y,_[P+F+2]=i.z,_[P+F+3]=0),A===!0&&(i.fromBufferAttribute(w,Q),_[P+F+4]=i.x,_[P+F+5]=i.y,_[P+F+6]=i.z,_[P+F+7]=0),m===!0&&(i.fromBufferAttribute(D,Q),_[P+F+8]=i.x,_[P+F+9]=i.y,_[P+F+10]=i.z,_[P+F+11]=D.itemSize===4?i.w:1)}}f={count:d,texture:C,size:new At(x,I)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let m=0;m<l.length;m++)u+=l[m];const A=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",A),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function M0(s,t,e,n){let i=new WeakMap;function r(c){const l=n.render.frame,h=c.geometry,d=t.get(c,h);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){const f=c.skeleton;i.get(f)!==l&&(f.update(),i.set(f,l))}return d}function o(){i=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class ou extends He{constructor(t,e,n,i,r,o,a,c,l,h=gs){if(h!==gs&&h!==ws)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===gs&&(n=Ni),n===void 0&&h===ws&&(n=Cs),super(null,i,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:dn,this.minFilter=c!==void 0?c:dn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const au=new He,Sl=new ou(1,1),cu=new Ic,lu=new Kh,hu=new iu,bl=[],Bl=[],Tl=new Float32Array(16),Rl=new Float32Array(9),Dl=new Float32Array(4);function Ts(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=bl[i];if(r===void 0&&(r=new Float32Array(i),bl[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Ue(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Fe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function To(s,t){let e=Bl[t];e===void 0&&(e=new Int32Array(t),Bl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function _0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function y0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2fv(this.addr,t),Fe(e,t)}}function C0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;s.uniform3fv(this.addr,t),Fe(e,t)}}function w0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4fv(this.addr,t),Fe(e,t)}}function I0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Dl.set(n),s.uniformMatrix2fv(this.addr,!1,Dl),Fe(e,n)}}function S0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Rl.set(n),s.uniformMatrix3fv(this.addr,!1,Rl),Fe(e,n)}}function b0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ue(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Fe(e,t)}else{if(Ue(e,n))return;Tl.set(n),s.uniformMatrix4fv(this.addr,!1,Tl),Fe(e,n)}}function B0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function T0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2iv(this.addr,t),Fe(e,t)}}function R0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3iv(this.addr,t),Fe(e,t)}}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4iv(this.addr,t),Fe(e,t)}}function L0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function P0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;s.uniform2uiv(this.addr,t),Fe(e,t)}}function U0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;s.uniform3uiv(this.addr,t),Fe(e,t)}}function F0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;s.uniform4uiv(this.addr,t),Fe(e,t)}}function Q0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Sl.compareFunction=Xh,r=Sl):r=au,e.setTexture2D(t||r,i)}function N0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||lu,i)}function k0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||hu,i)}function z0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||cu,i)}function O0(s){switch(s){case 5126:return _0;case 35664:return y0;case 35665:return C0;case 35666:return w0;case 35674:return I0;case 35675:return S0;case 35676:return b0;case 5124:case 35670:return B0;case 35667:case 35671:return T0;case 35668:case 35672:return R0;case 35669:case 35673:return D0;case 5125:return L0;case 36294:return P0;case 36295:return U0;case 36296:return F0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return N0;case 35680:case 36300:case 36308:case 36293:return k0;case 36289:case 36303:case 36311:case 36292:return z0}}function G0(s,t){s.uniform1fv(this.addr,t)}function H0(s,t){const e=Ts(t,this.size,2);s.uniform2fv(this.addr,e)}function V0(s,t){const e=Ts(t,this.size,3);s.uniform3fv(this.addr,e)}function W0(s,t){const e=Ts(t,this.size,4);s.uniform4fv(this.addr,e)}function q0(s,t){const e=Ts(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function X0(s,t){const e=Ts(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Y0(s,t){const e=Ts(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function J0(s,t){s.uniform1iv(this.addr,t)}function K0(s,t){s.uniform2iv(this.addr,t)}function j0(s,t){s.uniform3iv(this.addr,t)}function Z0(s,t){s.uniform4iv(this.addr,t)}function $0(s,t){s.uniform1uiv(this.addr,t)}function tg(s,t){s.uniform2uiv(this.addr,t)}function eg(s,t){s.uniform3uiv(this.addr,t)}function ng(s,t){s.uniform4uiv(this.addr,t)}function ig(s,t,e){const n=this.cache,i=t.length,r=To(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||au,r[o])}function sg(s,t,e){const n=this.cache,i=t.length,r=To(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||lu,r[o])}function rg(s,t,e){const n=this.cache,i=t.length,r=To(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||hu,r[o])}function og(s,t,e){const n=this.cache,i=t.length,r=To(e,i);Ue(n,r)||(s.uniform1iv(this.addr,r),Fe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||cu,r[o])}function ag(s){switch(s){case 5126:return G0;case 35664:return H0;case 35665:return V0;case 35666:return W0;case 35674:return q0;case 35675:return X0;case 35676:return Y0;case 5124:case 35670:return J0;case 35667:case 35671:return K0;case 35668:case 35672:return j0;case 35669:case 35673:return Z0;case 5125:return $0;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return og}}class cg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=O0(e.type)}}class lg{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ag(e.type)}}class hg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const la=/(\w+)(\])?(\[|\.)?/g;function Ll(s,t){s.seq.push(t),s.map[t.id]=t}function ug(s,t,e){const n=s.name,i=n.length;for(la.lastIndex=0;;){const r=la.exec(n),o=la.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===i){Ll(e,l===void 0?new cg(a,s,t):new lg(a,s,t));break}else{let d=e.map[a];d===void 0&&(d=new hg(a),Ll(e,d)),e=d}}}class io{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);ug(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Pl(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const Ag=37297;let fg=0;function dg(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const Ul=new Jt;function pg(s){ce._getMatrix(Ul,ce.workingColorSpace,s);const t=`mat3( ${Ul.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(s)){case Bo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Fl(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+dg(s.getShaderSource(t),o)}else return i}function gg(s,t){const e=pg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function mg(s,t){let e;switch(t){case vA:e="Linear";break;case MA:e="Reinhard";break;case _A:e="Cineon";break;case Qh:e="ACESFilmic";break;case CA:e="AgX";break;case wA:e="Neutral";break;case yA:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Nr=new U;function xg(){ce.getLuminanceCoefficients(Nr);const s=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Eg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xs).join(`
`)}function vg(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Mg(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Xs(s){return s!==""}function Ql(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Nl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const _g=/^[ \t]*#include +<([\w\d./]+)>/gm;function ac(s){return s.replace(_g,Cg)}const yg=new Map;function Cg(s,t){let e=Kt[t];if(e===void 0){const n=yg.get(t);if(n!==void 0)e=Kt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return ac(e)}const wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kl(s){return s.replace(wg,Ig)}function Ig(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function zl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Sg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Uh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===jn&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Qi:case _s:t="ENVMAP_TYPE_CUBE";break;case So:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Bg(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function Tg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Io:t="ENVMAP_BLENDING_MULTIPLY";break;case xA:t="ENVMAP_BLENDING_MIX";break;case EA:t="ENVMAP_BLENDING_ADD";break}return t}function Rg(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Dg(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Sg(e),l=bg(e),h=Bg(e),d=Tg(e),f=Rg(e),u=Eg(e),A=vg(r),m=i.createProgram();let g,p,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Xs).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Xs).join(`
`),p.length>0&&(p+=`
`)):(g=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xs).join(`
`),p=[zl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==vi?"#define TONE_MAPPING":"",e.toneMapping!==vi?Kt.tonemapping_pars_fragment:"",e.toneMapping!==vi?mg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Kt.colorspace_pars_fragment,gg("linearToOutputTexel",e.outputColorSpace),xg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xs).join(`
`)),o=ac(o),o=Ql(o,e),o=Nl(o,e),a=ac(a),a=Ql(a,e),a=Nl(a,e),o=kl(o),a=kl(a),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===$c?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$c?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const E=v+g+o,x=v+p+a,I=Pl(i,i.VERTEX_SHADER,E),_=Pl(i,i.FRAGMENT_SHADER,x);i.attachShader(m,I),i.attachShader(m,_),e.index0AttributeName!==void 0?i.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function C(S){if(s.debug.checkShaderErrors){const w=i.getProgramInfoLog(m).trim(),D=i.getShaderInfoLog(I).trim(),P=i.getShaderInfoLog(_).trim();let Q=!0,F=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(Q=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,I,_);else{const G=Fl(i,I,"vertex"),N=Fl(i,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+w+`
`+G+`
`+N)}else w!==""?console.warn("THREE.WebGLProgram: Program Info Log:",w):(D===""||P==="")&&(F=!1);F&&(S.diagnostics={runnable:Q,programLog:w,vertexShader:{log:D,prefix:g},fragmentShader:{log:P,prefix:p}})}i.deleteShader(I),i.deleteShader(_),B=new io(i,m),y=Mg(i,m)}let B;this.getUniforms=function(){return B===void 0&&C(this),B};let y;this.getAttributes=function(){return y===void 0&&C(this),y};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(m,Ag)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fg++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=I,this.fragmentShader=_,this}let Lg=0;class Pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Ug(t),e.set(t,n)),n}}class Ug{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}}function Fg(s,t,e,n,i,r,o){const a=new jh,c=new Pg,l=new Set,h=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures;let u=i.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,M,S,w,D){const P=w.fog,Q=D.geometry,F=y.isMeshStandardMaterial?w.environment:null,G=(y.isMeshStandardMaterial?e:t).get(y.envMap||F),N=G&&G.mapping===So?G.image.height:null,H=A[y.type];y.precision!==null&&(u=i.getMaxPrecision(y.precision),u!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",u,"instead."));const J=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,st=J!==void 0?J.length:0;let j=0;Q.morphAttributes.position!==void 0&&(j=1),Q.morphAttributes.normal!==void 0&&(j=2),Q.morphAttributes.color!==void 0&&(j=3);let rt,W,nt,ct;if(H){const ue=Un[H];rt=ue.vertexShader,W=ue.fragmentShader}else rt=y.vertexShader,W=y.fragmentShader,c.update(y),nt=c.getVertexShaderID(y),ct=c.getFragmentShaderID(y);const ut=s.getRenderTarget(),tt=s.state.buffers.depth.getReversed(),mt=D.isInstancedMesh===!0,bt=D.isBatchedMesh===!0,Lt=!!y.map,Z=!!y.matcap,ht=!!G,L=!!y.aoMap,_t=!!y.lightMap,ot=!!y.bumpMap,Ct=!!y.normalMap,gt=!!y.displacementMap,kt=!!y.emissiveMap,Rt=!!y.metalnessMap,R=!!y.roughnessMap,b=y.anisotropy>0,V=y.clearcoat>0,$=y.dispersion>0,at=y.iridescence>0,et=y.sheen>0,Dt=y.transmission>0,vt=b&&!!y.anisotropyMap,St=V&&!!y.clearcoatMap,Yt=V&&!!y.clearcoatNormalMap,ft=V&&!!y.clearcoatRoughnessMap,Bt=at&&!!y.iridescenceMap,zt=at&&!!y.iridescenceThicknessMap,Ot=et&&!!y.sheenColorMap,Tt=et&&!!y.sheenRoughnessMap,Zt=!!y.specularMap,qt=!!y.specularColorMap,de=!!y.specularIntensityMap,k=Dt&&!!y.transmissionMap,Mt=Dt&&!!y.thicknessMap,K=!!y.gradientMap,it=!!y.alphaMap,wt=y.alphaTest>0,xt=!!y.alphaHash,Wt=!!y.extensions;let ye=vi;y.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(ye=s.toneMapping);const Qe={shaderID:H,shaderType:y.type,shaderName:y.name,vertexShader:rt,fragmentShader:W,defines:y.defines,customVertexShaderID:nt,customFragmentShaderID:ct,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:u,batching:bt,batchingColor:bt&&D._colorsTexture!==null,instancing:mt,instancingColor:mt&&D.instanceColor!==null,instancingMorph:mt&&D.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Hi,alphaToCoverage:!!y.alphaToCoverage,map:Lt,matcap:Z,envMap:ht,envMapMode:ht&&G.mapping,envMapCubeUVHeight:N,aoMap:L,lightMap:_t,bumpMap:ot,normalMap:Ct,displacementMap:f&&gt,emissiveMap:kt,normalMapObjectSpace:Ct&&y.normalMapType===BA,normalMapTangentSpace:Ct&&y.normalMapType===bo,metalnessMap:Rt,roughnessMap:R,anisotropy:b,anisotropyMap:vt,clearcoat:V,clearcoatMap:St,clearcoatNormalMap:Yt,clearcoatRoughnessMap:ft,dispersion:$,iridescence:at,iridescenceMap:Bt,iridescenceThicknessMap:zt,sheen:et,sheenColorMap:Ot,sheenRoughnessMap:Tt,specularMap:Zt,specularColorMap:qt,specularIntensityMap:de,transmission:Dt,transmissionMap:k,thicknessMap:Mt,gradientMap:K,opaque:y.transparent===!1&&y.blending===ps&&y.alphaToCoverage===!1,alphaMap:it,alphaTest:wt,alphaHash:xt,combine:y.combine,mapUv:Lt&&m(y.map.channel),aoMapUv:L&&m(y.aoMap.channel),lightMapUv:_t&&m(y.lightMap.channel),bumpMapUv:ot&&m(y.bumpMap.channel),normalMapUv:Ct&&m(y.normalMap.channel),displacementMapUv:gt&&m(y.displacementMap.channel),emissiveMapUv:kt&&m(y.emissiveMap.channel),metalnessMapUv:Rt&&m(y.metalnessMap.channel),roughnessMapUv:R&&m(y.roughnessMap.channel),anisotropyMapUv:vt&&m(y.anisotropyMap.channel),clearcoatMapUv:St&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Bt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ot&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&m(y.sheenRoughnessMap.channel),specularMapUv:Zt&&m(y.specularMap.channel),specularColorMapUv:qt&&m(y.specularColorMap.channel),specularIntensityMapUv:de&&m(y.specularIntensityMap.channel),transmissionMapUv:k&&m(y.transmissionMap.channel),thicknessMapUv:Mt&&m(y.thicknessMap.channel),alphaMapUv:it&&m(y.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Ct||b),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!Q.attributes.uv&&(Lt||it),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:tt,skinning:D.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:j,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:s.shadowMap.enabled&&S.length>0,shadowMapType:s.shadowMap.type,toneMapping:ye,decodeVideoTexture:Lt&&y.map.isVideoTexture===!0&&ce.getTransfer(y.map.colorSpace)===Ee,decodeVideoTextureEmissive:kt&&y.emissiveMap.isVideoTexture===!0&&ce.getTransfer(y.emissiveMap.colorSpace)===Ee,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===tn,flipSided:y.side===Xe,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Wt&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&y.extensions.multiDraw===!0||bt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Qe.vertexUv1s=l.has(1),Qe.vertexUv2s=l.has(2),Qe.vertexUv3s=l.has(3),l.clear(),Qe}function p(y){const M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(const S in y.defines)M.push(S),M.push(y.defines[S]);return y.isRawShaderMaterial===!1&&(v(M,y),E(M,y),M.push(s.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function v(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function E(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){const M=A[y.type];let S;if(M){const w=Un[M];S=Ef.clone(w.uniforms)}else S=y.uniforms;return S}function I(y,M){let S;for(let w=0,D=h.length;w<D;w++){const P=h[w];if(P.cacheKey===M){S=P,++S.usedTimes;break}}return S===void 0&&(S=new Dg(s,M,y,r),h.push(S)),S}function _(y){if(--y.usedTimes===0){const M=h.indexOf(y);h[M]=h[h.length-1],h.pop(),y.destroy()}}function C(y){c.remove(y)}function B(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:I,releaseProgram:_,releaseShaderCache:C,programs:h,dispose:B}}function Qg(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ng(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Ol(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Gl(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(d,f,u,A,m,g){let p=s[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:u,groupOrder:A,renderOrder:d.renderOrder,z:m,group:g},s[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=u,p.groupOrder=A,p.renderOrder=d.renderOrder,p.z=m,p.group=g),t++,p}function a(d,f,u,A,m,g){const p=o(d,f,u,A,m,g);u.transmission>0?n.push(p):u.transparent===!0?i.push(p):e.push(p)}function c(d,f,u,A,m,g){const p=o(d,f,u,A,m,g);u.transmission>0?n.unshift(p):u.transparent===!0?i.unshift(p):e.unshift(p)}function l(d,f){e.length>1&&e.sort(d||Ng),n.length>1&&n.sort(f||Ol),i.length>1&&i.sort(f||Ol)}function h(){for(let d=t,f=s.length;d<f;d++){const u=s[d];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:h,sort:l}}function kg(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new Gl,s.set(n,[o])):i>=r.length?(o=new Gl,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function zg(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Y};break;case"SpotLight":e={position:new U,direction:new U,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Y,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Y,groundColor:new Y};break;case"RectAreaLight":e={color:new Y,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function Og(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Gg=0;function Hg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Vg(s){const t=new zg,e=Og(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);const i=new U,r=new jt,o=new jt;function a(l){let h=0,d=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let u=0,A=0,m=0,g=0,p=0,v=0,E=0,x=0,I=0,_=0,C=0;l.sort(Hg);for(let y=0,M=l.length;y<M;y++){const S=l[y],w=S.color,D=S.intensity,P=S.distance,Q=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)h+=w.r*D,d+=w.g*D,f+=w.b*D;else if(S.isLightProbe){for(let F=0;F<9;F++)n.probe[F].addScaledVector(S.sh.coefficients[F],D);C++}else if(S.isDirectionalLight){const F=t.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const G=S.shadow,N=e.get(S);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.directionalShadow[u]=N,n.directionalShadowMap[u]=Q,n.directionalShadowMatrix[u]=S.shadow.matrix,v++}n.directional[u]=F,u++}else if(S.isSpotLight){const F=t.get(S);F.position.setFromMatrixPosition(S.matrixWorld),F.color.copy(w).multiplyScalar(D),F.distance=P,F.coneCos=Math.cos(S.angle),F.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),F.decay=S.decay,n.spot[m]=F;const G=S.shadow;if(S.map&&(n.spotLightMap[I]=S.map,I++,G.updateMatrices(S),S.castShadow&&_++),n.spotLightMatrix[m]=G.matrix,S.castShadow){const N=e.get(S);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.spotShadow[m]=N,n.spotShadowMap[m]=Q,x++}m++}else if(S.isRectAreaLight){const F=t.get(S);F.color.copy(w).multiplyScalar(D),F.halfWidth.set(S.width*.5,0,0),F.halfHeight.set(0,S.height*.5,0),n.rectArea[g]=F,g++}else if(S.isPointLight){const F=t.get(S);if(F.color.copy(S.color).multiplyScalar(S.intensity),F.distance=S.distance,F.decay=S.decay,S.castShadow){const G=S.shadow,N=e.get(S);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,N.shadowCameraNear=G.camera.near,N.shadowCameraFar=G.camera.far,n.pointShadow[A]=N,n.pointShadowMap[A]=Q,n.pointShadowMatrix[A]=S.shadow.matrix,E++}n.point[A]=F,A++}else if(S.isHemisphereLight){const F=t.get(S);F.skyColor.copy(S.color).multiplyScalar(D),F.groundColor.copy(S.groundColor).multiplyScalar(D),n.hemi[p]=F,p++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=yt.LTC_FLOAT_1,n.rectAreaLTC2=yt.LTC_FLOAT_2):(n.rectAreaLTC1=yt.LTC_HALF_1,n.rectAreaLTC2=yt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=f;const B=n.hash;(B.directionalLength!==u||B.pointLength!==A||B.spotLength!==m||B.rectAreaLength!==g||B.hemiLength!==p||B.numDirectionalShadows!==v||B.numPointShadows!==E||B.numSpotShadows!==x||B.numSpotMaps!==I||B.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=m,n.rectArea.length=g,n.point.length=A,n.hemi.length=p,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=x+I-_,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=C,B.directionalLength=u,B.pointLength=A,B.spotLength=m,B.rectAreaLength=g,B.hemiLength=p,B.numDirectionalShadows=v,B.numPointShadows=E,B.numSpotShadows=x,B.numSpotMaps=I,B.numLightProbes=C,n.version=Gg++)}function c(l,h){let d=0,f=0,u=0,A=0,m=0;const g=h.matrixWorldInverse;for(let p=0,v=l.length;p<v;p++){const E=l[p];if(E.isDirectionalLight){const x=n.directional[d];x.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(E.isSpotLight){const x=n.spot[u];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(E.isRectAreaLight){const x=n.rectArea[A];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),o.identity(),r.copy(E.matrixWorld),r.premultiply(g),o.extractRotation(r),x.halfWidth.set(E.width*.5,0,0),x.halfHeight.set(0,E.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),A++}else if(E.isPointLight){const x=n.point[f];x.position.setFromMatrixPosition(E.matrixWorld),x.position.applyMatrix4(g),f++}else if(E.isHemisphereLight){const x=n.hemi[m];x.direction.setFromMatrixPosition(E.matrixWorld),x.direction.transformDirection(g),m++}}}return{setup:a,setupView:c,state:n}}function Hl(s){const t=new Vg(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Wg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new Hl(s),t.set(i,[a])):r>=o.length?(a=new Hl(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class qg extends si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=SA,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Xg extends si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const Yg=`void main() {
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
}`;function Kg(s,t,e){let n=new bc;const i=new At,r=new At,o=new ve,a=new qg({depthPacking:bA}),c=new Xg,l={},h=e.maxTextureSize,d={[_i]:Xe,[Xe]:_i,[tn]:tn},f=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:Yg,fragmentShader:Jg}),u=f.clone();u.defines.HORIZONTAL_PASS=1;const A=new ie;A.setAttribute("position",new re(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const m=new Gt(A,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uh;let p=this.type;this.render=function(_,C,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;const y=s.getRenderTarget(),M=s.getActiveCubeFace(),S=s.getActiveMipmapLevel(),w=s.state;w.setBlending(Ei),w.buffers.color.setClear(1,1,1,1),w.buffers.depth.setTest(!0),w.setScissorTest(!1);const D=p!==jn&&this.type===jn,P=p===jn&&this.type!==jn;for(let Q=0,F=_.length;Q<F;Q++){const G=_[Q],N=G.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);const H=N.getFrameExtents();if(i.multiply(H),r.copy(N.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/H.x),i.x=r.x*H.x,N.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/H.y),i.y=r.y*H.y,N.mapSize.y=r.y)),N.map===null||D===!0||P===!0){const st=this.type!==jn?{minFilter:dn,magFilter:dn}:{};N.map!==null&&N.map.dispose(),N.map=new ki(i.x,i.y,st),N.map.texture.name=G.name+".shadowMap",N.camera.updateProjectionMatrix()}s.setRenderTarget(N.map),s.clear();const J=N.getViewportCount();for(let st=0;st<J;st++){const j=N.getViewport(st);o.set(r.x*j.x,r.y*j.y,r.x*j.z,r.y*j.w),w.viewport(o),N.updateMatrices(G,st),n=N.getFrustum(),x(C,B,N.camera,G,this.type)}N.isPointLightShadow!==!0&&this.type===jn&&v(N,B),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,s.setRenderTarget(y,M,S)};function v(_,C){const B=t.update(m);f.defines.VSM_SAMPLES!==_.blurSamples&&(f.defines.VSM_SAMPLES=_.blurSamples,u.defines.VSM_SAMPLES=_.blurSamples,f.needsUpdate=!0,u.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new ki(i.x,i.y)),f.uniforms.shadow_pass.value=_.map.texture,f.uniforms.resolution.value=_.mapSize,f.uniforms.radius.value=_.radius,s.setRenderTarget(_.mapPass),s.clear(),s.renderBufferDirect(C,null,B,f,m,null),u.uniforms.shadow_pass.value=_.mapPass.texture,u.uniforms.resolution.value=_.mapSize,u.uniforms.radius.value=_.radius,s.setRenderTarget(_.map),s.clear(),s.renderBufferDirect(C,null,B,u,m,null)}function E(_,C,B,y){let M=null;const S=B.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(S!==void 0)M=S;else if(M=B.isPointLight===!0?c:a,s.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const w=M.uuid,D=C.uuid;let P=l[w];P===void 0&&(P={},l[w]=P);let Q=P[D];Q===void 0&&(Q=M.clone(),P[D]=Q,C.addEventListener("dispose",I)),M=Q}if(M.visible=C.visible,M.wireframe=C.wireframe,y===jn?M.side=C.shadowSide!==null?C.shadowSide:C.side:M.side=C.shadowSide!==null?C.shadowSide:d[C.side],M.alphaMap=C.alphaMap,M.alphaTest=C.alphaTest,M.map=C.map,M.clipShadows=C.clipShadows,M.clippingPlanes=C.clippingPlanes,M.clipIntersection=C.clipIntersection,M.displacementMap=C.displacementMap,M.displacementScale=C.displacementScale,M.displacementBias=C.displacementBias,M.wireframeLinewidth=C.wireframeLinewidth,M.linewidth=C.linewidth,B.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const w=s.properties.get(M);w.light=B}return M}function x(_,C,B,y,M){if(_.visible===!1)return;if(_.layers.test(C.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===jn)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,_.matrixWorld);const D=t.update(_),P=_.material;if(Array.isArray(P)){const Q=D.groups;for(let F=0,G=Q.length;F<G;F++){const N=Q[F],H=P[N.materialIndex];if(H&&H.visible){const J=E(_,H,y,M);_.onBeforeShadow(s,_,C,B,D,J,N),s.renderBufferDirect(B,null,D,J,_,N),_.onAfterShadow(s,_,C,B,D,J,N)}}}else if(P.visible){const Q=E(_,P,y,M);_.onBeforeShadow(s,_,C,B,D,Q,null),s.renderBufferDirect(B,null,D,Q,_,null),_.onAfterShadow(s,_,C,B,D,Q,null)}}const w=_.children;for(let D=0,P=w.length;D<P;D++)x(w[D],C,B,y,M)}function I(_){_.target.removeEventListener("dispose",I);for(const B in l){const y=l[B],M=_.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}const jg={[Da]:La,[Pa]:Qa,[Ua]:Na,[Ms]:Fa,[La]:Da,[Qa]:Pa,[Na]:Ua,[Fa]:Ms};function Zg(s,t){function e(){let k=!1;const Mt=new ve;let K=null;const it=new ve(0,0,0,0);return{setMask:function(wt){K!==wt&&!k&&(s.colorMask(wt,wt,wt,wt),K=wt)},setLocked:function(wt){k=wt},setClear:function(wt,xt,Wt,ye,Qe){Qe===!0&&(wt*=ye,xt*=ye,Wt*=ye),Mt.set(wt,xt,Wt,ye),it.equals(Mt)===!1&&(s.clearColor(wt,xt,Wt,ye),it.copy(Mt))},reset:function(){k=!1,K=null,it.set(-1,0,0,0)}}}function n(){let k=!1,Mt=!1,K=null,it=null,wt=null;return{setReversed:function(xt){if(Mt!==xt){const Wt=t.get("EXT_clip_control");Mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);const ye=wt;wt=null,this.setClear(ye)}Mt=xt},getReversed:function(){return Mt},setTest:function(xt){xt?ut(s.DEPTH_TEST):tt(s.DEPTH_TEST)},setMask:function(xt){K!==xt&&!k&&(s.depthMask(xt),K=xt)},setFunc:function(xt){if(Mt&&(xt=jg[xt]),it!==xt){switch(xt){case Da:s.depthFunc(s.NEVER);break;case La:s.depthFunc(s.ALWAYS);break;case Pa:s.depthFunc(s.LESS);break;case Ms:s.depthFunc(s.LEQUAL);break;case Ua:s.depthFunc(s.EQUAL);break;case Fa:s.depthFunc(s.GEQUAL);break;case Qa:s.depthFunc(s.GREATER);break;case Na:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}it=xt}},setLocked:function(xt){k=xt},setClear:function(xt){wt!==xt&&(Mt&&(xt=1-xt),s.clearDepth(xt),wt=xt)},reset:function(){k=!1,K=null,it=null,wt=null,Mt=!1}}}function i(){let k=!1,Mt=null,K=null,it=null,wt=null,xt=null,Wt=null,ye=null,Qe=null;return{setTest:function(ue){k||(ue?ut(s.STENCIL_TEST):tt(s.STENCIL_TEST))},setMask:function(ue){Mt!==ue&&!k&&(s.stencilMask(ue),Mt=ue)},setFunc:function(ue,an,vn){(K!==ue||it!==an||wt!==vn)&&(s.stencilFunc(ue,an,vn),K=ue,it=an,wt=vn)},setOp:function(ue,an,vn){(xt!==ue||Wt!==an||ye!==vn)&&(s.stencilOp(ue,an,vn),xt=ue,Wt=an,ye=vn)},setLocked:function(ue){k=ue},setClear:function(ue){Qe!==ue&&(s.clearStencil(ue),Qe=ue)},reset:function(){k=!1,Mt=null,K=null,it=null,wt=null,xt=null,Wt=null,ye=null,Qe=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,l=new WeakMap;let h={},d={},f=new WeakMap,u=[],A=null,m=!1,g=null,p=null,v=null,E=null,x=null,I=null,_=null,C=new Y(0,0,0),B=0,y=!1,M=null,S=null,w=null,D=null,P=null;const Q=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let F=!1,G=0;const N=s.getParameter(s.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),F=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),F=G>=2);let H=null,J={};const st=s.getParameter(s.SCISSOR_BOX),j=s.getParameter(s.VIEWPORT),rt=new ve().fromArray(st),W=new ve().fromArray(j);function nt(k,Mt,K,it){const wt=new Uint8Array(4),xt=s.createTexture();s.bindTexture(k,xt),s.texParameteri(k,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(k,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Wt=0;Wt<K;Wt++)k===s.TEXTURE_3D||k===s.TEXTURE_2D_ARRAY?s.texImage3D(Mt,0,s.RGBA,1,1,it,0,s.RGBA,s.UNSIGNED_BYTE,wt):s.texImage2D(Mt+Wt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,wt);return xt}const ct={};ct[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),ct[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ct[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ut(s.DEPTH_TEST),o.setFunc(Ms),ot(!1),Ct(Yc),ut(s.CULL_FACE),L(Ei);function ut(k){h[k]!==!0&&(s.enable(k),h[k]=!0)}function tt(k){h[k]!==!1&&(s.disable(k),h[k]=!1)}function mt(k,Mt){return d[k]!==Mt?(s.bindFramebuffer(k,Mt),d[k]=Mt,k===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=Mt),k===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=Mt),!0):!1}function bt(k,Mt){let K=u,it=!1;if(k){K=f.get(Mt),K===void 0&&(K=[],f.set(Mt,K));const wt=k.textures;if(K.length!==wt.length||K[0]!==s.COLOR_ATTACHMENT0){for(let xt=0,Wt=wt.length;xt<Wt;xt++)K[xt]=s.COLOR_ATTACHMENT0+xt;K.length=wt.length,it=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,it=!0);it&&s.drawBuffers(K)}function Lt(k){return A!==k?(s.useProgram(k),A=k,!0):!1}const Z={[Pi]:s.FUNC_ADD,[eA]:s.FUNC_SUBTRACT,[nA]:s.FUNC_REVERSE_SUBTRACT};Z[iA]=s.MIN,Z[sA]=s.MAX;const ht={[rA]:s.ZERO,[oA]:s.ONE,[aA]:s.SRC_COLOR,[Ta]:s.SRC_ALPHA,[fA]:s.SRC_ALPHA_SATURATE,[uA]:s.DST_COLOR,[lA]:s.DST_ALPHA,[cA]:s.ONE_MINUS_SRC_COLOR,[Ra]:s.ONE_MINUS_SRC_ALPHA,[AA]:s.ONE_MINUS_DST_COLOR,[hA]:s.ONE_MINUS_DST_ALPHA,[dA]:s.CONSTANT_COLOR,[pA]:s.ONE_MINUS_CONSTANT_COLOR,[gA]:s.CONSTANT_ALPHA,[mA]:s.ONE_MINUS_CONSTANT_ALPHA};function L(k,Mt,K,it,wt,xt,Wt,ye,Qe,ue){if(k===Ei){m===!0&&(tt(s.BLEND),m=!1);return}if(m===!1&&(ut(s.BLEND),m=!0),k!==tA){if(k!==g||ue!==y){if((p!==Pi||x!==Pi)&&(s.blendEquation(s.FUNC_ADD),p=Pi,x=Pi),ue)switch(k){case ps:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vs:s.blendFunc(s.ONE,s.ONE);break;case Jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ps:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Jc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Kc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}v=null,E=null,I=null,_=null,C.set(0,0,0),B=0,g=k,y=ue}return}wt=wt||Mt,xt=xt||K,Wt=Wt||it,(Mt!==p||wt!==x)&&(s.blendEquationSeparate(Z[Mt],Z[wt]),p=Mt,x=wt),(K!==v||it!==E||xt!==I||Wt!==_)&&(s.blendFuncSeparate(ht[K],ht[it],ht[xt],ht[Wt]),v=K,E=it,I=xt,_=Wt),(ye.equals(C)===!1||Qe!==B)&&(s.blendColor(ye.r,ye.g,ye.b,Qe),C.copy(ye),B=Qe),g=k,y=!1}function _t(k,Mt){k.side===tn?tt(s.CULL_FACE):ut(s.CULL_FACE);let K=k.side===Xe;Mt&&(K=!K),ot(K),k.blending===ps&&k.transparent===!1?L(Ei):L(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),r.setMask(k.colorWrite);const it=k.stencilWrite;a.setTest(it),it&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),kt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?ut(s.SAMPLE_ALPHA_TO_COVERAGE):tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function ot(k){M!==k&&(k?s.frontFace(s.CW):s.frontFace(s.CCW),M=k)}function Ct(k){k!==Zu?(ut(s.CULL_FACE),k!==S&&(k===Yc?s.cullFace(s.BACK):k===$u?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):tt(s.CULL_FACE),S=k}function gt(k){k!==w&&(F&&s.lineWidth(k),w=k)}function kt(k,Mt,K){k?(ut(s.POLYGON_OFFSET_FILL),(D!==Mt||P!==K)&&(s.polygonOffset(Mt,K),D=Mt,P=K)):tt(s.POLYGON_OFFSET_FILL)}function Rt(k){k?ut(s.SCISSOR_TEST):tt(s.SCISSOR_TEST)}function R(k){k===void 0&&(k=s.TEXTURE0+Q-1),H!==k&&(s.activeTexture(k),H=k)}function b(k,Mt,K){K===void 0&&(H===null?K=s.TEXTURE0+Q-1:K=H);let it=J[K];it===void 0&&(it={type:void 0,texture:void 0},J[K]=it),(it.type!==k||it.texture!==Mt)&&(H!==K&&(s.activeTexture(K),H=K),s.bindTexture(k,Mt||ct[k]),it.type=k,it.texture=Mt)}function V(){const k=J[H];k!==void 0&&k.type!==void 0&&(s.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function $(){try{s.compressedTexImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function at(){try{s.compressedTexImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function et(){try{s.texSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Dt(){try{s.texSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function vt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function St(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Yt(){try{s.texStorage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ft(){try{s.texStorage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Bt(){try{s.texImage2D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function zt(){try{s.texImage3D.apply(s,arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Ot(k){rt.equals(k)===!1&&(s.scissor(k.x,k.y,k.z,k.w),rt.copy(k))}function Tt(k){W.equals(k)===!1&&(s.viewport(k.x,k.y,k.z,k.w),W.copy(k))}function Zt(k,Mt){let K=l.get(Mt);K===void 0&&(K=new WeakMap,l.set(Mt,K));let it=K.get(k);it===void 0&&(it=s.getUniformBlockIndex(Mt,k.name),K.set(k,it))}function qt(k,Mt){const it=l.get(Mt).get(k);c.get(Mt)!==it&&(s.uniformBlockBinding(Mt,it,k.__bindingPointIndex),c.set(Mt,it))}function de(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},H=null,J={},d={},f=new WeakMap,u=[],A=null,m=!1,g=null,p=null,v=null,E=null,x=null,I=null,_=null,C=new Y(0,0,0),B=0,y=!1,M=null,S=null,w=null,D=null,P=null,rt.set(0,0,s.canvas.width,s.canvas.height),W.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ut,disable:tt,bindFramebuffer:mt,drawBuffers:bt,useProgram:Lt,setBlending:L,setMaterial:_t,setFlipSided:ot,setCullFace:Ct,setLineWidth:gt,setPolygonOffset:kt,setScissorTest:Rt,activeTexture:R,bindTexture:b,unbindTexture:V,compressedTexImage2D:$,compressedTexImage3D:at,texImage2D:Bt,texImage3D:zt,updateUBOMapping:Zt,uniformBlockBinding:qt,texStorage2D:Yt,texStorage3D:ft,texSubImage2D:et,texSubImage3D:Dt,compressedTexSubImage2D:vt,compressedTexSubImage3D:St,scissor:Ot,viewport:Tt,reset:de}}function Vl(s,t,e,n){const i=$g(n);switch(e){case Gh:return s*t;case Vh:return s*t;case Wh:return s*t*2;case mi:return s*t/i.components*i.byteLength;case _c:return s*t/i.components*i.byteLength;case Fi:return s*t*2/i.components*i.byteLength;case yc:return s*t*2/i.components*i.byteLength;case Hh:return s*t*3/i.components*i.byteLength;case Ge:return s*t*4/i.components*i.byteLength;case Cc:return s*t*4/i.components*i.byteLength;case eo:case Ys:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case no:case Js:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ga:case Ha:return Math.max(s,16)*Math.max(t,8)/4;case ao:case co:return Math.max(s,8)*Math.max(t,8)/2;case lo:case ho:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case sr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Wa:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case rr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ja:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Za:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case $a:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case tc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case ec:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ks:case nc:case Ao:return Math.ceil(s/4)*Math.ceil(t/4)*16;case qh:case ic:return Math.ceil(s/4)*Math.ceil(t/4)*8;case sc:case rc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function $g(s){switch(s){case ze:case kh:return{byteLength:1,components:1};case ir:case zh:case Bn:return{byteLength:2,components:1};case vc:case Mc:return{byteLength:2,components:4};case Ni:case Ec:case en:return{byteLength:4,components:1};case Oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function tm(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new At,h=new WeakMap;let d;const f=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(R,b){return u?new OffscreenCanvas(R,b):po("canvas")}function m(R,b,V){let $=1;const at=Rt(R);if((at.width>V||at.height>V)&&($=V/Math.max(at.width,at.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const et=Math.floor($*at.width),Dt=Math.floor($*at.height);d===void 0&&(d=A(et,Dt));const vt=b?A(et,Dt):d;return vt.width=et,vt.height=Dt,vt.getContext("2d").drawImage(R,0,0,et,Dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+et+"x"+Dt+")."),vt}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){s.generateMipmap(R)}function v(R){return R.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?s.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(R,b,V,$,at=!1){if(R!==null){if(s[R]!==void 0)return s[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let et=b;if(b===s.RED&&(V===s.FLOAT&&(et=s.R32F),V===s.HALF_FLOAT&&(et=s.R16F),V===s.UNSIGNED_BYTE&&(et=s.R8)),b===s.RED_INTEGER&&(V===s.UNSIGNED_BYTE&&(et=s.R8UI),V===s.UNSIGNED_SHORT&&(et=s.R16UI),V===s.UNSIGNED_INT&&(et=s.R32UI),V===s.BYTE&&(et=s.R8I),V===s.SHORT&&(et=s.R16I),V===s.INT&&(et=s.R32I)),b===s.RG&&(V===s.FLOAT&&(et=s.RG32F),V===s.HALF_FLOAT&&(et=s.RG16F),V===s.UNSIGNED_BYTE&&(et=s.RG8)),b===s.RG_INTEGER&&(V===s.UNSIGNED_BYTE&&(et=s.RG8UI),V===s.UNSIGNED_SHORT&&(et=s.RG16UI),V===s.UNSIGNED_INT&&(et=s.RG32UI),V===s.BYTE&&(et=s.RG8I),V===s.SHORT&&(et=s.RG16I),V===s.INT&&(et=s.RG32I)),b===s.RGB_INTEGER&&(V===s.UNSIGNED_BYTE&&(et=s.RGB8UI),V===s.UNSIGNED_SHORT&&(et=s.RGB16UI),V===s.UNSIGNED_INT&&(et=s.RGB32UI),V===s.BYTE&&(et=s.RGB8I),V===s.SHORT&&(et=s.RGB16I),V===s.INT&&(et=s.RGB32I)),b===s.RGBA_INTEGER&&(V===s.UNSIGNED_BYTE&&(et=s.RGBA8UI),V===s.UNSIGNED_SHORT&&(et=s.RGBA16UI),V===s.UNSIGNED_INT&&(et=s.RGBA32UI),V===s.BYTE&&(et=s.RGBA8I),V===s.SHORT&&(et=s.RGBA16I),V===s.INT&&(et=s.RGBA32I)),b===s.RGB&&V===s.UNSIGNED_INT_5_9_9_9_REV&&(et=s.RGB9_E5),b===s.RGBA){const Dt=at?Bo:ce.getTransfer($);V===s.FLOAT&&(et=s.RGBA32F),V===s.HALF_FLOAT&&(et=s.RGBA16F),V===s.UNSIGNED_BYTE&&(et=Dt===Ee?s.SRGB8_ALPHA8:s.RGBA8),V===s.UNSIGNED_SHORT_4_4_4_4&&(et=s.RGBA4),V===s.UNSIGNED_SHORT_5_5_5_1&&(et=s.RGB5_A1)}return(et===s.R16F||et===s.R32F||et===s.RG16F||et===s.RG32F||et===s.RGBA16F||et===s.RGBA32F)&&t.get("EXT_color_buffer_float"),et}function x(R,b){let V;return R?b===null||b===Ni||b===Cs?V=s.DEPTH24_STENCIL8:b===en?V=s.DEPTH32F_STENCIL8:b===ir&&(V=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ni||b===Cs?V=s.DEPTH_COMPONENT24:b===en?V=s.DEPTH_COMPONENT32F:b===ir&&(V=s.DEPTH_COMPONENT16),V}function I(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==dn&&R.minFilter!==An?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function _(R){const b=R.target;b.removeEventListener("dispose",_),B(b),b.isVideoTexture&&h.delete(b)}function C(R){const b=R.target;b.removeEventListener("dispose",C),M(b)}function B(R){const b=n.get(R);if(b.__webglInit===void 0)return;const V=R.source,$=f.get(V);if($){const at=$[b.__cacheKey];at.usedTimes--,at.usedTimes===0&&y(R),Object.keys($).length===0&&f.delete(V)}n.remove(R)}function y(R){const b=n.get(R);s.deleteTexture(b.__webglTexture);const V=R.source,$=f.get(V);delete $[b.__cacheKey],o.memory.textures--}function M(R){const b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let at=0;at<b.__webglFramebuffer[$].length;at++)s.deleteFramebuffer(b.__webglFramebuffer[$][at]);else s.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)s.deleteFramebuffer(b.__webglFramebuffer[$]);else s.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&s.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&s.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&s.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const V=R.textures;for(let $=0,at=V.length;$<at;$++){const et=n.get(V[$]);et.__webglTexture&&(s.deleteTexture(et.__webglTexture),o.memory.textures--),n.remove(V[$])}n.remove(R)}let S=0;function w(){S=0}function D(){const R=S;return R>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+i.maxTextures),S+=1,R}function P(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function Q(R,b){const V=n.get(R);if(R.isVideoTexture&&gt(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){const $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(V,R,b);return}}e.bindTexture(s.TEXTURE_2D,V.__webglTexture,s.TEXTURE0+b)}function F(R,b){const V=n.get(R);if(R.version>0&&V.__version!==R.version){W(V,R,b);return}e.bindTexture(s.TEXTURE_2D_ARRAY,V.__webglTexture,s.TEXTURE0+b)}function G(R,b){const V=n.get(R);if(R.version>0&&V.__version!==R.version){W(V,R,b);return}e.bindTexture(s.TEXTURE_3D,V.__webglTexture,s.TEXTURE0+b)}function N(R,b){const V=n.get(R);if(R.version>0&&V.__version!==R.version){nt(V,R,b);return}e.bindTexture(s.TEXTURE_CUBE_MAP,V.__webglTexture,s.TEXTURE0+b)}const H={[ys]:s.REPEAT,[Qn]:s.CLAMP_TO_EDGE,[Oa]:s.MIRRORED_REPEAT},J={[dn]:s.NEAREST,[IA]:s.NEAREST_MIPMAP_NEAREST,[xr]:s.NEAREST_MIPMAP_LINEAR,[An]:s.LINEAR,[Qo]:s.LINEAR_MIPMAP_NEAREST,[Nn]:s.LINEAR_MIPMAP_LINEAR},st={[TA]:s.NEVER,[FA]:s.ALWAYS,[RA]:s.LESS,[Xh]:s.LEQUAL,[DA]:s.EQUAL,[UA]:s.GEQUAL,[LA]:s.GREATER,[PA]:s.NOTEQUAL};function j(R,b){if(b.type===en&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===An||b.magFilter===Qo||b.magFilter===xr||b.magFilter===Nn||b.minFilter===An||b.minFilter===Qo||b.minFilter===xr||b.minFilter===Nn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(R,s.TEXTURE_WRAP_S,H[b.wrapS]),s.texParameteri(R,s.TEXTURE_WRAP_T,H[b.wrapT]),(R===s.TEXTURE_3D||R===s.TEXTURE_2D_ARRAY)&&s.texParameteri(R,s.TEXTURE_WRAP_R,H[b.wrapR]),s.texParameteri(R,s.TEXTURE_MAG_FILTER,J[b.magFilter]),s.texParameteri(R,s.TEXTURE_MIN_FILTER,J[b.minFilter]),b.compareFunction&&(s.texParameteri(R,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(R,s.TEXTURE_COMPARE_FUNC,st[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==xr&&b.minFilter!==Nn||b.type===en&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){const V=t.get("EXT_texture_filter_anisotropic");s.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function rt(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",_));const $=b.source;let at=f.get($);at===void 0&&(at={},f.set($,at));const et=P(b);if(et!==R.__cacheKey){at[et]===void 0&&(at[et]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,V=!0),at[et].usedTimes++;const Dt=at[R.__cacheKey];Dt!==void 0&&(at[R.__cacheKey].usedTimes--,Dt.usedTimes===0&&y(b)),R.__cacheKey=et,R.__webglTexture=at[et].texture}return V}function W(R,b,V){let $=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=s.TEXTURE_3D);const at=rt(R,b),et=b.source;e.bindTexture($,R.__webglTexture,s.TEXTURE0+V);const Dt=n.get(et);if(et.version!==Dt.__version||at===!0){e.activeTexture(s.TEXTURE0+V);const vt=ce.getPrimaries(ce.workingColorSpace),St=b.colorSpace===Sn?null:ce.getPrimaries(b.colorSpace),Yt=b.colorSpace===Sn||vt===St?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let ft=m(b.image,!1,i.maxTextureSize);ft=kt(b,ft);const Bt=r.convert(b.format,b.colorSpace),zt=r.convert(b.type);let Ot=E(b.internalFormat,Bt,zt,b.colorSpace,b.isVideoTexture);j($,b);let Tt;const Zt=b.mipmaps,qt=b.isVideoTexture!==!0,de=Dt.__version===void 0||at===!0,k=et.dataReady,Mt=I(b,ft);if(b.isDepthTexture)Ot=x(b.format===ws,b.type),de&&(qt?e.texStorage2D(s.TEXTURE_2D,1,Ot,ft.width,ft.height):e.texImage2D(s.TEXTURE_2D,0,Ot,ft.width,ft.height,0,Bt,zt,null));else if(b.isDataTexture)if(Zt.length>0){qt&&de&&e.texStorage2D(s.TEXTURE_2D,Mt,Ot,Zt[0].width,Zt[0].height);for(let K=0,it=Zt.length;K<it;K++)Tt=Zt[K],qt?k&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Tt.width,Tt.height,Bt,zt,Tt.data):e.texImage2D(s.TEXTURE_2D,K,Ot,Tt.width,Tt.height,0,Bt,zt,Tt.data);b.generateMipmaps=!1}else qt?(de&&e.texStorage2D(s.TEXTURE_2D,Mt,Ot,ft.width,ft.height),k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft.width,ft.height,Bt,zt,ft.data)):e.texImage2D(s.TEXTURE_2D,0,Ot,ft.width,ft.height,0,Bt,zt,ft.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){qt&&de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Ot,Zt[0].width,Zt[0].height,ft.depth);for(let K=0,it=Zt.length;K<it;K++)if(Tt=Zt[K],b.format!==Ge)if(Bt!==null)if(qt){if(k)if(b.layerUpdates.size>0){const wt=Vl(Tt.width,Tt.height,b.format,b.type);for(const xt of b.layerUpdates){const Wt=Tt.data.subarray(xt*wt/Tt.data.BYTES_PER_ELEMENT,(xt+1)*wt/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,xt,Tt.width,Tt.height,1,Bt,Wt)}b.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Tt.width,Tt.height,ft.depth,Bt,Tt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Ot,Tt.width,Tt.height,ft.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?k&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Tt.width,Tt.height,ft.depth,Bt,zt,Tt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Ot,Tt.width,Tt.height,ft.depth,0,Bt,zt,Tt.data)}else{qt&&de&&e.texStorage2D(s.TEXTURE_2D,Mt,Ot,Zt[0].width,Zt[0].height);for(let K=0,it=Zt.length;K<it;K++)Tt=Zt[K],b.format!==Ge?Bt!==null?qt?k&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Tt.width,Tt.height,Bt,Tt.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Ot,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?k&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Tt.width,Tt.height,Bt,zt,Tt.data):e.texImage2D(s.TEXTURE_2D,K,Ot,Tt.width,Tt.height,0,Bt,zt,Tt.data)}else if(b.isDataArrayTexture)if(qt){if(de&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Mt,Ot,ft.width,ft.height,ft.depth),k)if(b.layerUpdates.size>0){const K=Vl(ft.width,ft.height,b.format,b.type);for(const it of b.layerUpdates){const wt=ft.data.subarray(it*K/ft.data.BYTES_PER_ELEMENT,(it+1)*K/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,it,ft.width,ft.height,1,Bt,zt,wt)}b.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Bt,zt,ft.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ot,ft.width,ft.height,ft.depth,0,Bt,zt,ft.data);else if(b.isData3DTexture)qt?(de&&e.texStorage3D(s.TEXTURE_3D,Mt,Ot,ft.width,ft.height,ft.depth),k&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Bt,zt,ft.data)):e.texImage3D(s.TEXTURE_3D,0,Ot,ft.width,ft.height,ft.depth,0,Bt,zt,ft.data);else if(b.isFramebufferTexture){if(de)if(qt)e.texStorage2D(s.TEXTURE_2D,Mt,Ot,ft.width,ft.height);else{let K=ft.width,it=ft.height;for(let wt=0;wt<Mt;wt++)e.texImage2D(s.TEXTURE_2D,wt,Ot,K,it,0,Bt,zt,null),K>>=1,it>>=1}}else if(Zt.length>0){if(qt&&de){const K=Rt(Zt[0]);e.texStorage2D(s.TEXTURE_2D,Mt,Ot,K.width,K.height)}for(let K=0,it=Zt.length;K<it;K++)Tt=Zt[K],qt?k&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Bt,zt,Tt):e.texImage2D(s.TEXTURE_2D,K,Ot,Bt,zt,Tt);b.generateMipmaps=!1}else if(qt){if(de){const K=Rt(ft);e.texStorage2D(s.TEXTURE_2D,Mt,Ot,K.width,K.height)}k&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Bt,zt,ft)}else e.texImage2D(s.TEXTURE_2D,0,Ot,Bt,zt,ft);g(b)&&p($),Dt.__version=et.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function nt(R,b,V){if(b.image.length!==6)return;const $=rt(R,b),at=b.source;e.bindTexture(s.TEXTURE_CUBE_MAP,R.__webglTexture,s.TEXTURE0+V);const et=n.get(at);if(at.version!==et.__version||$===!0){e.activeTexture(s.TEXTURE0+V);const Dt=ce.getPrimaries(ce.workingColorSpace),vt=b.colorSpace===Sn?null:ce.getPrimaries(b.colorSpace),St=b.colorSpace===Sn||Dt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,St);const Yt=b.isCompressedTexture||b.image[0].isCompressedTexture,ft=b.image[0]&&b.image[0].isDataTexture,Bt=[];for(let it=0;it<6;it++)!Yt&&!ft?Bt[it]=m(b.image[it],!0,i.maxCubemapSize):Bt[it]=ft?b.image[it].image:b.image[it],Bt[it]=kt(b,Bt[it]);const zt=Bt[0],Ot=r.convert(b.format,b.colorSpace),Tt=r.convert(b.type),Zt=E(b.internalFormat,Ot,Tt,b.colorSpace),qt=b.isVideoTexture!==!0,de=et.__version===void 0||$===!0,k=at.dataReady;let Mt=I(b,zt);j(s.TEXTURE_CUBE_MAP,b);let K;if(Yt){qt&&de&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,Zt,zt.width,zt.height);for(let it=0;it<6;it++){K=Bt[it].mipmaps;for(let wt=0;wt<K.length;wt++){const xt=K[wt];b.format!==Ge?Ot!==null?qt?k&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,0,0,xt.width,xt.height,Ot,xt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,Zt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,0,0,xt.width,xt.height,Ot,Tt,xt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,Zt,xt.width,xt.height,0,Ot,Tt,xt.data)}}}else{if(K=b.mipmaps,qt&&de){K.length>0&&Mt++;const it=Rt(Bt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Mt,Zt,it.width,it.height)}for(let it=0;it<6;it++)if(ft){qt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Bt[it].width,Bt[it].height,Ot,Tt,Bt[it].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,Bt[it].width,Bt[it].height,0,Ot,Tt,Bt[it].data);for(let wt=0;wt<K.length;wt++){const Wt=K[wt].image[it].image;qt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,0,0,Wt.width,Wt.height,Ot,Tt,Wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,Zt,Wt.width,Wt.height,0,Ot,Tt,Wt.data)}}else{qt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Ot,Tt,Bt[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,Zt,Ot,Tt,Bt[it]);for(let wt=0;wt<K.length;wt++){const xt=K[wt];qt?k&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,0,0,Ot,Tt,xt.image[it]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,Zt,Ot,Tt,xt.image[it])}}}g(b)&&p(s.TEXTURE_CUBE_MAP),et.__version=at.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ct(R,b,V,$,at,et){const Dt=r.convert(V.format,V.colorSpace),vt=r.convert(V.type),St=E(V.internalFormat,Dt,vt,V.colorSpace),Yt=n.get(b),ft=n.get(V);if(ft.__renderTarget=b,!Yt.__hasExternalTextures){const Bt=Math.max(1,b.width>>et),zt=Math.max(1,b.height>>et);at===s.TEXTURE_3D||at===s.TEXTURE_2D_ARRAY?e.texImage3D(at,et,St,Bt,zt,b.depth,0,Dt,vt,null):e.texImage2D(at,et,St,Bt,zt,0,Dt,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,R),Ct(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,$,at,ft.__webglTexture,0,ot(b)):(at===s.TEXTURE_2D||at>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,$,at,ft.__webglTexture,et),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ut(R,b,V){if(s.bindRenderbuffer(s.RENDERBUFFER,R),b.depthBuffer){const $=b.depthTexture,at=$&&$.isDepthTexture?$.type:null,et=x(b.stencilBuffer,at),Dt=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=ot(b);Ct(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,et,b.width,b.height):V?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,et,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,et,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Dt,s.RENDERBUFFER,R)}else{const $=b.textures;for(let at=0;at<$.length;at++){const et=$[at],Dt=r.convert(et.format,et.colorSpace),vt=r.convert(et.type),St=E(et.internalFormat,Dt,vt,et.colorSpace),Yt=ot(b);V&&Ct(b)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,St,b.width,b.height):Ct(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt,St,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,St,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function tt(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),Q(b.depthTexture,0);const at=$.__webglTexture,et=ot(b);if(b.depthTexture.format===gs)Ct(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,at,0);else if(b.depthTexture.format===ws)Ct(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0,et):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,at,0);else throw new Error("Unknown depthTexture format")}function mt(R){const b=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const $=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){const at=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",at)};$.addEventListener("dispose",at),b.__depthDisposeCallback=at}b.__boundDepthTexture=$}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");tt(b.__webglFramebuffer,R)}else if(V){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=s.createRenderbuffer(),ut(b.__webglDepthbuffer[$],R,!1);else{const at=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,et=b.__webglDepthbuffer[$];s.bindRenderbuffer(s.RENDERBUFFER,et),s.framebufferRenderbuffer(s.FRAMEBUFFER,at,s.RENDERBUFFER,et)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ut(b.__webglDepthbuffer,R,!1);else{const $=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,at=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,at),s.framebufferRenderbuffer(s.FRAMEBUFFER,$,s.RENDERBUFFER,at)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function bt(R,b,V){const $=n.get(R);b!==void 0&&ct($.__webglFramebuffer,R,R.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),V!==void 0&&mt(R)}function Lt(R){const b=R.texture,V=n.get(R),$=n.get(b);R.addEventListener("dispose",C);const at=R.textures,et=R.isWebGLCubeRenderTarget===!0,Dt=at.length>1;if(Dt||($.__webglTexture===void 0&&($.__webglTexture=s.createTexture()),$.__version=b.version,o.memory.textures++),et){V.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer[vt]=[];for(let St=0;St<b.mipmaps.length;St++)V.__webglFramebuffer[vt][St]=s.createFramebuffer()}else V.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){V.__webglFramebuffer=[];for(let vt=0;vt<b.mipmaps.length;vt++)V.__webglFramebuffer[vt]=s.createFramebuffer()}else V.__webglFramebuffer=s.createFramebuffer();if(Dt)for(let vt=0,St=at.length;vt<St;vt++){const Yt=n.get(at[vt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),o.memory.textures++)}if(R.samples>0&&Ct(R)===!1){V.__webglMultisampledFramebuffer=s.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let vt=0;vt<at.length;vt++){const St=at[vt];V.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,V.__webglColorRenderbuffer[vt]);const Yt=r.convert(St.format,St.colorSpace),ft=r.convert(St.type),Bt=E(St.internalFormat,Yt,ft,St.colorSpace,R.isXRRenderTarget===!0),zt=ot(R);s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,Bt,R.width,R.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,V.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=s.createRenderbuffer(),ut(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(et){e.bindTexture(s.TEXTURE_CUBE_MAP,$.__webglTexture),j(s.TEXTURE_CUBE_MAP,b);for(let vt=0;vt<6;vt++)if(b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ct(V.__webglFramebuffer[vt][St],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,St);else ct(V.__webglFramebuffer[vt],R,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);g(b)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Dt){for(let vt=0,St=at.length;vt<St;vt++){const Yt=at[vt],ft=n.get(Yt);e.bindTexture(s.TEXTURE_2D,ft.__webglTexture),j(s.TEXTURE_2D,Yt),ct(V.__webglFramebuffer,R,Yt,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,0),g(Yt)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(vt=R.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,$.__webglTexture),j(vt,b),b.mipmaps&&b.mipmaps.length>0)for(let St=0;St<b.mipmaps.length;St++)ct(V.__webglFramebuffer[St],R,b,s.COLOR_ATTACHMENT0,vt,St);else ct(V.__webglFramebuffer,R,b,s.COLOR_ATTACHMENT0,vt,0);g(b)&&p(vt),e.unbindTexture()}R.depthBuffer&&mt(R)}function Z(R){const b=R.textures;for(let V=0,$=b.length;V<$;V++){const at=b[V];if(g(at)){const et=v(R),Dt=n.get(at).__webglTexture;e.bindTexture(et,Dt),p(et),e.unbindTexture()}}}const ht=[],L=[];function _t(R){if(R.samples>0){if(Ct(R)===!1){const b=R.textures,V=R.width,$=R.height;let at=s.COLOR_BUFFER_BIT;const et=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Dt=n.get(R),vt=b.length>1;if(vt)for(let St=0;St<b.length;St++)e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglFramebuffer);for(let St=0;St<b.length;St++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(at|=s.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(at|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[St]);const Yt=n.get(b[St]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Yt,0)}s.blitFramebuffer(0,0,V,$,0,0,V,$,at,s.NEAREST),c===!0&&(ht.length=0,L.length=0,ht.push(s.COLOR_ATTACHMENT0+St),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ht.push(et),L.push(et),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ht))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let St=0;St<b.length;St++){e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.RENDERBUFFER,Dt.__webglColorRenderbuffer[St]);const Yt=n.get(b[St]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+St,s.TEXTURE_2D,Yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Dt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){const b=R.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}}function ot(R){return Math.min(i.maxSamples,R.samples)}function Ct(R){const b=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function gt(R){const b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function kt(R,b){const V=R.colorSpace,$=R.format,at=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Hi&&V!==Sn&&(ce.getTransfer(V)===Ee?($!==Ge||at!==ze)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),b}function Rt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=D,this.resetTextureUnits=w,this.setTexture2D=Q,this.setTexture2DArray=F,this.setTexture3D=G,this.setTextureCube=N,this.rebindTextures=bt,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=Z,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Ct}function em(s,t){function e(n,i=Sn){let r;const o=ce.getTransfer(i);if(n===ze)return s.UNSIGNED_BYTE;if(n===vc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Mc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===Oh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===kh)return s.BYTE;if(n===zh)return s.SHORT;if(n===ir)return s.UNSIGNED_SHORT;if(n===Ec)return s.INT;if(n===Ni)return s.UNSIGNED_INT;if(n===en)return s.FLOAT;if(n===Bn)return s.HALF_FLOAT;if(n===Gh)return s.ALPHA;if(n===Hh)return s.RGB;if(n===Ge)return s.RGBA;if(n===Vh)return s.LUMINANCE;if(n===Wh)return s.LUMINANCE_ALPHA;if(n===gs)return s.DEPTH_COMPONENT;if(n===ws)return s.DEPTH_STENCIL;if(n===mi)return s.RED;if(n===_c)return s.RED_INTEGER;if(n===Fi)return s.RG;if(n===yc)return s.RG_INTEGER;if(n===Cc)return s.RGBA_INTEGER;if(n===eo||n===Ys||n===no||n===Js)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===eo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===eo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===no)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Js)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===Ga||n===co||n===Ha)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ha)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===lo||n===ho||n===uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===lo||n===ho)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===uo)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===sr||n===Va||n===Wa||n===qa||n===rr||n===Xa||n===Ya||n===Ja||n===Ka||n===ja||n===Za||n===$a||n===tc||n===ec)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===sr)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Va)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Wa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===qa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===rr)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Xa)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ya)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ja)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ka)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ja)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Za)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$a)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===tc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ec)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ks||n===nc||n===Ao)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ks)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===nc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ao)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qh||n===ic||n===sc||n===rc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ks)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ic)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===sc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===rc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Cs?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class nm extends rn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Te extends Re{constructor(){super(),this.isGroup=!0,this.type="Group"}}const im={type:"move"};class ha{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const m of t.hand.values()){const g=e.getJointPose(m,n),p=this._getHandJoint(l,m);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),u=.02,A=.005;l.inputState.pinching&&f>u+A?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=u-A&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(im)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Te;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const sm=`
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

}`;class om{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new He,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new zn({vertexShader:sm,fragmentShader:rm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Gt(new on(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class am extends Bs{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,u=null,A=null;const m=new om,g=e.getContextAttributes();let p=null,v=null;const E=[],x=[],I=new At;let _=null;const C=new rn;C.viewport=new ve;const B=new rn;B.viewport=new ve;const y=[C,B],M=new nm;let S=null,w=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let nt=E[W];return nt===void 0&&(nt=new ha,E[W]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(W){let nt=E[W];return nt===void 0&&(nt=new ha,E[W]=nt),nt.getGripSpace()},this.getHand=function(W){let nt=E[W];return nt===void 0&&(nt=new ha,E[W]=nt),nt.getHandSpace()};function D(W){const nt=x.indexOf(W.inputSource);if(nt===-1)return;const ct=E[nt];ct!==void 0&&(ct.update(W.inputSource,W.frame,l||o),ct.dispatchEvent({type:W.type,data:W.inputSource}))}function P(){i.removeEventListener("select",D),i.removeEventListener("selectstart",D),i.removeEventListener("selectend",D),i.removeEventListener("squeeze",D),i.removeEventListener("squeezestart",D),i.removeEventListener("squeezeend",D),i.removeEventListener("end",P),i.removeEventListener("inputsourceschange",Q);for(let W=0;W<E.length;W++){const nt=x[W];nt!==null&&(x[W]=null,E[W].disconnect(nt))}S=null,w=null,m.reset(),t.setRenderTarget(p),u=null,f=null,d=null,i=null,v=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(_),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(W){l=W},this.getBaseLayer=function(){return f!==null?f:u},this.getBinding=function(){return d},this.getFrame=function(){return A},this.getSession=function(){return i},this.setSession=async function(W){if(i=W,i!==null){if(p=t.getRenderTarget(),i.addEventListener("select",D),i.addEventListener("selectstart",D),i.addEventListener("selectend",D),i.addEventListener("squeeze",D),i.addEventListener("squeezestart",D),i.addEventListener("squeezeend",D),i.addEventListener("end",P),i.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await e.makeXRCompatible(),_=t.getPixelRatio(),t.getSize(I),i.renderState.layers===void 0){const nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new ki(u.framebufferWidth,u.framebufferHeight,{format:Ge,type:ze,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,ct=null,ut=null;g.depth&&(ut=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?ws:gs,ct=g.stencil?Cs:Ni);const tt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};d=new XRWebGLBinding(i,e),f=d.createProjectionLayer(tt),i.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),v=new ki(f.textureWidth,f.textureHeight,{format:Ge,type:ze,depthTexture:new ou(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(a),rt.setContext(i),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(W){for(let nt=0;nt<W.removed.length;nt++){const ct=W.removed[nt],ut=x.indexOf(ct);ut>=0&&(x[ut]=null,E[ut].disconnect(ct))}for(let nt=0;nt<W.added.length;nt++){const ct=W.added[nt];let ut=x.indexOf(ct);if(ut===-1){for(let mt=0;mt<E.length;mt++)if(mt>=x.length){x.push(ct),ut=mt;break}else if(x[mt]===null){x[mt]=ct,ut=mt;break}if(ut===-1)break}const tt=E[ut];tt&&tt.connect(ct)}}const F=new U,G=new U;function N(W,nt,ct){F.setFromMatrixPosition(nt.matrixWorld),G.setFromMatrixPosition(ct.matrixWorld);const ut=F.distanceTo(G),tt=nt.projectionMatrix.elements,mt=ct.projectionMatrix.elements,bt=tt[14]/(tt[10]-1),Lt=tt[14]/(tt[10]+1),Z=(tt[9]+1)/tt[5],ht=(tt[9]-1)/tt[5],L=(tt[8]-1)/tt[0],_t=(mt[8]+1)/mt[0],ot=bt*L,Ct=bt*_t,gt=ut/(-L+_t),kt=gt*-L;if(nt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(kt),W.translateZ(gt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),tt[10]===-1)W.projectionMatrix.copy(nt.projectionMatrix),W.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{const Rt=bt+gt,R=Lt+gt,b=ot-kt,V=Ct+(ut-kt),$=Z*Lt/R*Rt,at=ht*Lt/R*Rt;W.projectionMatrix.makePerspective(b,V,$,at,Rt,R),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function H(W,nt){nt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(nt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(i===null)return;let nt=W.near,ct=W.far;m.texture!==null&&(m.depthNear>0&&(nt=m.depthNear),m.depthFar>0&&(ct=m.depthFar)),M.near=B.near=C.near=nt,M.far=B.far=C.far=ct,(S!==M.near||w!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),S=M.near,w=M.far),C.layers.mask=W.layers.mask|2,B.layers.mask=W.layers.mask|4,M.layers.mask=C.layers.mask|B.layers.mask;const ut=W.parent,tt=M.cameras;H(M,ut);for(let mt=0;mt<tt.length;mt++)H(tt[mt],ut);tt.length===2?N(M,C,B):M.projectionMatrix.copy(C.projectionMatrix),J(W,M,ut)};function J(W,nt,ct){ct===null?W.matrix.copy(nt.matrixWorld):(W.matrix.copy(ct.matrixWorld),W.matrix.invert(),W.matrix.multiply(nt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(nt.projectionMatrix),W.projectionMatrixInverse.copy(nt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Is*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&u===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(M)};let st=null;function j(W,nt){if(h=nt.getViewerPose(l||o),A=nt,h!==null){const ct=h.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let ut=!1;ct.length!==M.cameras.length&&(M.cameras.length=0,ut=!0);for(let mt=0;mt<ct.length;mt++){const bt=ct[mt];let Lt=null;if(u!==null)Lt=u.getViewport(bt);else{const ht=d.getViewSubImage(f,bt);Lt=ht.viewport,mt===0&&(t.setRenderTargetTextures(v,ht.colorTexture,f.ignoreDepthValues?void 0:ht.depthStencilTexture),t.setRenderTarget(v))}let Z=y[mt];Z===void 0&&(Z=new rn,Z.layers.enable(mt),Z.viewport=new ve,y[mt]=Z),Z.matrix.fromArray(bt.transform.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.projectionMatrix.fromArray(bt.projectionMatrix),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert(),Z.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),mt===0&&(M.matrix.copy(Z.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ut===!0&&M.cameras.push(Z)}const tt=i.enabledFeatures;if(tt&&tt.includes("depth-sensing")){const mt=d.getDepthInformation(ct[0]);mt&&mt.isValid&&mt.texture&&m.init(t,mt,i.renderState)}}for(let ct=0;ct<E.length;ct++){const ut=x[ct],tt=E[ct];ut!==null&&tt!==void 0&&tt.update(ut,nt,l||o)}st&&st(W,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),A=null}const rt=new su;rt.setAnimationLoop(j),this.setAnimationLoop=function(W){st=W},this.dispose=function(){}}}const bi=new Ve,cm=new jt;function lm(s,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,eu(s)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function i(g,p,v,E,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&u(g,p,x)):p.isMeshMatcapMaterial?(r(g,p),A(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),m(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,v,E):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Xe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Xe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const v=t.get(p),E=v.envMap,x=v.envMapRotation;E&&(g.envMap.value=E,bi.copy(x),bi.x*=-1,bi.y*=-1,bi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),g.envMapRotation.value.setFromMatrix4(cm.makeRotationFromEuler(bi)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,v,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*v,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function u(g,p,v){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function A(g,p){p.matcap&&(g.matcap.value=p.matcap)}function m(g,p){const v=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function hm(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,E){const x=E.program;n.uniformBlockBinding(v,x)}function l(v,E){let x=i[v.id];x===void 0&&(A(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",g));const I=E.program;n.updateUBOMapping(v,I);const _=t.render.frame;r[v.id]!==_&&(f(v),r[v.id]=_)}function h(v){const E=d();v.__bindingPointIndex=E;const x=s.createBuffer(),I=v.__size,_=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,I,_),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,x),x}function d(){for(let v=0;v<a;v++)if(o.indexOf(v)===-1)return o.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(v){const E=i[v.id],x=v.uniforms,I=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let _=0,C=x.length;_<C;_++){const B=Array.isArray(x[_])?x[_]:[x[_]];for(let y=0,M=B.length;y<M;y++){const S=B[y];if(u(S,_,y,I)===!0){const w=S.__offset,D=Array.isArray(S.value)?S.value:[S.value];let P=0;for(let Q=0;Q<D.length;Q++){const F=D[Q],G=m(F);typeof F=="number"||typeof F=="boolean"?(S.__data[0]=F,s.bufferSubData(s.UNIFORM_BUFFER,w+P,S.__data)):F.isMatrix3?(S.__data[0]=F.elements[0],S.__data[1]=F.elements[1],S.__data[2]=F.elements[2],S.__data[3]=0,S.__data[4]=F.elements[3],S.__data[5]=F.elements[4],S.__data[6]=F.elements[5],S.__data[7]=0,S.__data[8]=F.elements[6],S.__data[9]=F.elements[7],S.__data[10]=F.elements[8],S.__data[11]=0):(F.toArray(S.__data,P),P+=G.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,w,S.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(v,E,x,I){const _=v.value,C=E+"_"+x;if(I[C]===void 0)return typeof _=="number"||typeof _=="boolean"?I[C]=_:I[C]=_.clone(),!0;{const B=I[C];if(typeof _=="number"||typeof _=="boolean"){if(B!==_)return I[C]=_,!0}else if(B.equals(_)===!1)return B.copy(_),!0}return!1}function A(v){const E=v.uniforms;let x=0;const I=16;for(let C=0,B=E.length;C<B;C++){const y=Array.isArray(E[C])?E[C]:[E[C]];for(let M=0,S=y.length;M<S;M++){const w=y[M],D=Array.isArray(w.value)?w.value:[w.value];for(let P=0,Q=D.length;P<Q;P++){const F=D[P],G=m(F),N=x%I,H=N%G.boundary,J=N+H;x+=H,J!==0&&I-J<G.storage&&(x+=I-J),w.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),w.__offset=x,x+=G.storage}}}const _=x%I;return _>0&&(x+=I-_),v.__size=x,v.__cache={},this}function m(v){const E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=48,E.storage=48):v.isMatrix4?(E.boundary=64,E.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),E}function g(v){const E=v.target;E.removeEventListener("dispose",g);const x=o.indexOf(E.__bindingPointIndex);o.splice(x,1),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function p(){for(const v in i)s.deleteBuffer(i[v]);o=[],i={},r={}}return{bind:c,update:l,dispose:p}}class um{constructor(t={}){const{canvas:e=$A(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const A=new Uint32Array(4),m=new Int32Array(4);let g=null,p=null;const v=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=vi,this.toneMappingExposure=1;const x=this;let I=!1,_=0,C=0,B=null,y=-1,M=null;const S=new ve,w=new ve;let D=null;const P=new Y(0);let Q=0,F=e.width,G=e.height,N=1,H=null,J=null;const st=new ve(0,0,F,G),j=new ve(0,0,F,G);let rt=!1;const W=new bc;let nt=!1,ct=!1;const ut=new jt,tt=new jt,mt=new U,bt=new ve,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Z=!1;function ht(){return B===null?N:1}let L=n;function _t(T,O){return e.getContext(T,O)}try{const T={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xc}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),L===null){const O="webgl2";if(L=_t(O,T),L===null)throw _t(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ot,Ct,gt,kt,Rt,R,b,V,$,at,et,Dt,vt,St,Yt,ft,Bt,zt,Ot,Tt,Zt,qt,de,k;function Mt(){ot=new g0(L),ot.init(),qt=new em(L,ot),Ct=new h0(L,ot,t,qt),gt=new Zg(L,ot),Ct.reverseDepthBuffer&&f&&gt.buffers.depth.setReversed(!0),kt=new E0(L),Rt=new Qg,R=new tm(L,ot,gt,Rt,Ct,qt,kt),b=new A0(x),V=new p0(x),$=new If(L),de=new c0(L,$),at=new m0(L,$,kt,de),et=new M0(L,at,$,kt),Ot=new v0(L,Ct,R),ft=new u0(Rt),Dt=new Fg(x,b,V,ot,Ct,de,ft),vt=new lm(x,Rt),St=new kg,Yt=new Wg(ot),zt=new a0(x,b,V,gt,et,u,c),Bt=new Kg(x,et,Ct),k=new hm(L,kt,Ct,gt),Tt=new l0(L,ot,kt),Zt=new x0(L,ot,kt),kt.programs=Dt.programs,x.capabilities=Ct,x.extensions=ot,x.properties=Rt,x.renderLists=St,x.shadowMap=Bt,x.state=gt,x.info=kt}Mt();const K=new am(x,L);this.xr=K,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const T=ot.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=ot.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(T){T!==void 0&&(N=T,this.setSize(F,G,!1))},this.getSize=function(T){return T.set(F,G)},this.setSize=function(T,O,q=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=T,G=O,e.width=Math.floor(T*N),e.height=Math.floor(O*N),q===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(F*N,G*N).floor()},this.setDrawingBufferSize=function(T,O,q){F=T,G=O,N=q,e.width=Math.floor(T*q),e.height=Math.floor(O*q),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(S)},this.getViewport=function(T){return T.copy(st)},this.setViewport=function(T,O,q,X){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,O,q,X),gt.viewport(S.copy(st).multiplyScalar(N).round())},this.getScissor=function(T){return T.copy(j)},this.setScissor=function(T,O,q,X){T.isVector4?j.set(T.x,T.y,T.z,T.w):j.set(T,O,q,X),gt.scissor(w.copy(j).multiplyScalar(N).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(T){gt.setScissorTest(rt=T)},this.setOpaqueSort=function(T){H=T},this.setTransparentSort=function(T){J=T},this.getClearColor=function(T){return T.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(T=!0,O=!0,q=!0){let X=0;if(T){let z=!1;if(B!==null){const pt=B.texture.format;z=pt===Cc||pt===yc||pt===_c}if(z){const pt=B.texture.type,It=pt===ze||pt===Ni||pt===ir||pt===Cs||pt===vc||pt===Mc,Ut=zt.getClearColor(),Pt=zt.getClearAlpha(),Vt=Ut.r,Xt=Ut.g,Ft=Ut.b;It?(A[0]=Vt,A[1]=Xt,A[2]=Ft,A[3]=Pt,L.clearBufferuiv(L.COLOR,0,A)):(m[0]=Vt,m[1]=Xt,m[2]=Ft,m[3]=Pt,L.clearBufferiv(L.COLOR,0,m))}else X|=L.COLOR_BUFFER_BIT}O&&(X|=L.DEPTH_BUFFER_BIT),q&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),St.dispose(),Yt.dispose(),Rt.dispose(),b.dispose(),V.dispose(),et.dispose(),de.dispose(),k.dispose(),Dt.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ds),K.removeEventListener("sessionend",lt),Et.stop()};function it(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),I=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),I=!1;const T=kt.autoReset,O=Bt.enabled,q=Bt.autoUpdate,X=Bt.needsUpdate,z=Bt.type;Mt(),kt.autoReset=T,Bt.enabled=O,Bt.autoUpdate=q,Bt.needsUpdate=X,Bt.type=z}function xt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Wt(T){const O=T.target;O.removeEventListener("dispose",Wt),ye(O)}function ye(T){Qe(T),Rt.remove(T)}function Qe(T){const O=Rt.get(T).programs;O!==void 0&&(O.forEach(function(q){Dt.releaseProgram(q)}),T.isShaderMaterial&&Dt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,q,X,z,pt){O===null&&(O=Lt);const It=z.isMesh&&z.matrixWorld.determinant()<0,Ut=Hn(T,O,q,X,z);gt.setMaterial(X,It);let Pt=q.index,Vt=1;if(X.wireframe===!0){if(Pt=at.getWireframeAttribute(q),Pt===void 0)return;Vt=2}const Xt=q.drawRange,Ft=q.attributes.position;let $t=Xt.start*Vt,xe=(Xt.start+Xt.count)*Vt;pt!==null&&($t=Math.max($t,pt.start*Vt),xe=Math.min(xe,(pt.start+pt.count)*Vt)),Pt!==null?($t=Math.max($t,0),xe=Math.min(xe,Pt.count)):Ft!=null&&($t=Math.max($t,0),xe=Math.min(xe,Ft.count));const Ie=xe-$t;if(Ie<0||Ie===1/0)return;de.setup(z,X,Ut,q,Pt);let nn,pe=Tt;if(Pt!==null&&(nn=$.get(Pt),pe=Zt,pe.setIndex(nn)),z.isMesh)X.wireframe===!0?(gt.setLineWidth(X.wireframeLinewidth*ht()),pe.setMode(L.LINES)):pe.setMode(L.TRIANGLES);else if(z.isLine){let Qt=X.linewidth;Qt===void 0&&(Qt=1),gt.setLineWidth(Qt*ht()),z.isLineSegments?pe.setMode(L.LINES):z.isLineLoop?pe.setMode(L.LINE_LOOP):pe.setMode(L.LINE_STRIP)}else z.isPoints?pe.setMode(L.POINTS):z.isSprite&&pe.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)pe.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(ot.get("WEBGL_multi_draw"))pe.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Qt=z._multiDrawStarts,Vn=z._multiDrawCounts,ge=z._multiDrawCount,_n=Pt?$.get(Pt).bytesPerElement:1,Xi=Rt.get(X).currentProgram.getUniforms();for(let cn=0;cn<ge;cn++)Xi.setValue(L,"_gl_DrawID",cn),pe.render(Qt[cn]/_n,Vn[cn])}else if(z.isInstancedMesh)pe.renderInstances($t,Ie,z.count);else if(q.isInstancedBufferGeometry){const Qt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Vn=Math.min(q.instanceCount,Qt);pe.renderInstances($t,Ie,Vn)}else pe.render($t,Ie)};function ue(T,O,q){T.transparent===!0&&T.side===tn&&T.forceSinglePass===!1?(T.side=Xe,T.needsUpdate=!0,Ne(T,O,q),T.side=_i,T.needsUpdate=!0,Ne(T,O,q),T.side=tn):Ne(T,O,q)}this.compile=function(T,O,q=null){q===null&&(q=T),p=Yt.get(q),p.init(O),E.push(p),q.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),T!==q&&T.traverseVisible(function(z){z.isLight&&z.layers.test(O.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const X=new Set;return T.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const pt=z.material;if(pt)if(Array.isArray(pt))for(let It=0;It<pt.length;It++){const Ut=pt[It];ue(Ut,q,z),X.add(Ut)}else ue(pt,q,z),X.add(pt)}),E.pop(),p=null,X},this.compileAsync=function(T,O,q=null){const X=this.compile(T,O,q);return new Promise(z=>{function pt(){if(X.forEach(function(It){Rt.get(It).currentProgram.isReady()&&X.delete(It)}),X.size===0){z(T);return}setTimeout(pt,10)}ot.get("KHR_parallel_shader_compile")!==null?pt():setTimeout(pt,10)})};let an=null;function vn(T){an&&an(T)}function Ds(){Et.stop()}function lt(){Et.start()}const Et=new su;Et.setAnimationLoop(vn),typeof self<"u"&&Et.setContext(self),this.setAnimationLoop=function(T){an=T,K.setAnimationLoop(T),T===null?Et.stop():Et.start()},K.addEventListener("sessionstart",Ds),K.addEventListener("sessionend",lt),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(O),O=K.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,O,B),p=Yt.get(T,E.length),p.init(O),E.push(p),tt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),W.setFromProjectionMatrix(tt),ct=this.localClippingEnabled,nt=ft.init(this.clippingPlanes,ct),g=St.get(T,v.length),g.init(),v.push(g),K.enabled===!0&&K.isPresenting===!0){const pt=x.xr.getDepthSensingMesh();pt!==null&&dt(pt,O,-1/0,x.sortObjects)}dt(T,O,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(H,J),Z=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,Z&&zt.addToRenderList(g,T),this.info.render.frame++,nt===!0&&ft.beginShadows();const q=p.state.shadowsArray;Bt.render(q,T,O),nt===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=g.opaque,z=g.transmissive;if(p.setupLights(),O.isArrayCamera){const pt=O.cameras;if(z.length>0)for(let It=0,Ut=pt.length;It<Ut;It++){const Pt=pt[It];Le(X,z,T,Pt)}Z&&zt.render(T);for(let It=0,Ut=pt.length;It<Ut;It++){const Pt=pt[It];Me(g,T,Pt,Pt.viewport)}}else z.length>0&&Le(X,z,T,O),Z&&zt.render(T),Me(g,T,O);B!==null&&(R.updateMultisampleRenderTarget(B),R.updateRenderTargetMipmap(B)),T.isScene===!0&&T.onAfterRender(x,T,O),de.resetDefaultState(),y=-1,M=null,E.pop(),E.length>0?(p=E[E.length-1],nt===!0&&ft.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function dt(T,O,q,X){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)q=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||W.intersectsSprite(T)){X&&bt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(tt);const It=et.update(T),Ut=T.material;Ut.visible&&g.push(T,It,Ut,q,bt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||W.intersectsObject(T))){const It=et.update(T),Ut=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),bt.copy(T.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),bt.copy(It.boundingSphere.center)),bt.applyMatrix4(T.matrixWorld).applyMatrix4(tt)),Array.isArray(Ut)){const Pt=It.groups;for(let Vt=0,Xt=Pt.length;Vt<Xt;Vt++){const Ft=Pt[Vt],$t=Ut[Ft.materialIndex];$t&&$t.visible&&g.push(T,It,$t,q,bt.z,Ft)}}else Ut.visible&&g.push(T,It,Ut,q,bt.z,null)}}const pt=T.children;for(let It=0,Ut=pt.length;It<Ut;It++)dt(pt[It],O,q,X)}function Me(T,O,q,X){const z=T.opaque,pt=T.transmissive,It=T.transparent;p.setupLightsView(q),nt===!0&&ft.setGlobalState(x.clippingPlanes,q),X&&gt.viewport(S.copy(X)),z.length>0&&le(z,O,q),pt.length>0&&le(pt,O,q),It.length>0&&le(It,O,q),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Le(T,O,q,X){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new ki(1,1,{generateMipmaps:!0,type:ot.has("EXT_color_buffer_half_float")||ot.has("EXT_color_buffer_float")?Bn:ze,minFilter:Nn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ce.workingColorSpace}));const pt=p.state.transmissionRenderTarget[X.id],It=X.viewport||S;pt.setSize(It.z,It.w);const Ut=x.getRenderTarget();x.setRenderTarget(pt),x.getClearColor(P),Q=x.getClearAlpha(),Q<1&&x.setClearColor(16777215,.5),x.clear(),Z&&zt.render(q);const Pt=x.toneMapping;x.toneMapping=vi;const Vt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),nt===!0&&ft.setGlobalState(x.clippingPlanes,X),le(T,q,X),R.updateMultisampleRenderTarget(pt),R.updateRenderTargetMipmap(pt),ot.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ft=0,$t=O.length;Ft<$t;Ft++){const xe=O[Ft],Ie=xe.object,nn=xe.geometry,pe=xe.material,Qt=xe.group;if(pe.side===tn&&Ie.layers.test(X.layers)){const Vn=pe.side;pe.side=Xe,pe.needsUpdate=!0,me(Ie,q,X,nn,pe,Qt),pe.side=Vn,pe.needsUpdate=!0,Xt=!0}}Xt===!0&&(R.updateMultisampleRenderTarget(pt),R.updateRenderTargetMipmap(pt))}x.setRenderTarget(Ut),x.setClearColor(P,Q),Vt!==void 0&&(X.viewport=Vt),x.toneMapping=Pt}function le(T,O,q){const X=O.isScene===!0?O.overrideMaterial:null;for(let z=0,pt=T.length;z<pt;z++){const It=T[z],Ut=It.object,Pt=It.geometry,Vt=X===null?It.material:X,Xt=It.group;Ut.layers.test(q.layers)&&me(Ut,O,q,Pt,Vt,Xt)}}function me(T,O,q,X,z,pt){T.onBeforeRender(x,O,q,X,z,pt),T.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),z.onBeforeRender(x,O,q,X,T,pt),z.transparent===!0&&z.side===tn&&z.forceSinglePass===!1?(z.side=Xe,z.needsUpdate=!0,x.renderBufferDirect(q,O,X,z,T,pt),z.side=_i,z.needsUpdate=!0,x.renderBufferDirect(q,O,X,z,T,pt),z.side=tn):x.renderBufferDirect(q,O,X,z,T,pt),T.onAfterRender(x,O,q,X,z,pt)}function Ne(T,O,q){O.isScene!==!0&&(O=Lt);const X=Rt.get(T),z=p.state.lights,pt=p.state.shadowsArray,It=z.state.version,Ut=Dt.getParameters(T,z.state,pt,O,q),Pt=Dt.getProgramCacheKey(Ut);let Vt=X.programs;X.environment=T.isMeshStandardMaterial?O.environment:null,X.fog=O.fog,X.envMap=(T.isMeshStandardMaterial?V:b).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Vt===void 0&&(T.addEventListener("dispose",Wt),Vt=new Map,X.programs=Vt);let Xt=Vt.get(Pt);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===It)return oi(T,Ut),Xt}else Ut.uniforms=Dt.getUniforms(T),T.onBeforeCompile(Ut,x),Xt=Dt.acquireProgram(Ut,Pt),Vt.set(Pt,Xt),X.uniforms=Ut.uniforms;const Ft=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ft.clippingPlanes=ft.uniform),oi(T,Ut),X.needsLights=mr(T),X.lightsStateVersion=It,X.needsLights&&(Ft.ambientLightColor.value=z.state.ambient,Ft.lightProbe.value=z.state.probe,Ft.directionalLights.value=z.state.directional,Ft.directionalLightShadows.value=z.state.directionalShadow,Ft.spotLights.value=z.state.spot,Ft.spotLightShadows.value=z.state.spotShadow,Ft.rectAreaLights.value=z.state.rectArea,Ft.ltc_1.value=z.state.rectAreaLTC1,Ft.ltc_2.value=z.state.rectAreaLTC2,Ft.pointLights.value=z.state.point,Ft.pointLightShadows.value=z.state.pointShadow,Ft.hemisphereLights.value=z.state.hemi,Ft.directionalShadowMap.value=z.state.directionalShadowMap,Ft.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ft.spotShadowMap.value=z.state.spotShadowMap,Ft.spotLightMatrix.value=z.state.spotLightMatrix,Ft.spotLightMap.value=z.state.spotLightMap,Ft.pointShadowMap.value=z.state.pointShadowMap,Ft.pointShadowMatrix.value=z.state.pointShadowMatrix),X.currentProgram=Xt,X.uniformsList=null,Xt}function Rn(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=io.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function oi(T,O){const q=Rt.get(T);q.outputColorSpace=O.outputColorSpace,q.batching=O.batching,q.batchingColor=O.batchingColor,q.instancing=O.instancing,q.instancingColor=O.instancingColor,q.instancingMorph=O.instancingMorph,q.skinning=O.skinning,q.morphTargets=O.morphTargets,q.morphNormals=O.morphNormals,q.morphColors=O.morphColors,q.morphTargetsCount=O.morphTargetsCount,q.numClippingPlanes=O.numClippingPlanes,q.numIntersection=O.numClipIntersection,q.vertexAlphas=O.vertexAlphas,q.vertexTangents=O.vertexTangents,q.toneMapping=O.toneMapping}function Hn(T,O,q,X,z){O.isScene!==!0&&(O=Lt),R.resetTextureUnits();const pt=O.fog,It=X.isMeshStandardMaterial?O.environment:null,Ut=B===null?x.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Hi,Pt=(X.isMeshStandardMaterial?V:b).get(X.envMap||It),Vt=X.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Xt=!!q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!q.morphAttributes.position,$t=!!q.morphAttributes.normal,xe=!!q.morphAttributes.color;let Ie=vi;X.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(Ie=x.toneMapping);const nn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,pe=nn!==void 0?nn.length:0,Qt=Rt.get(X),Vn=p.state.lights;if(nt===!0&&(ct===!0||T!==M)){const pn=T===M&&X.id===y;ft.setState(X,T,pn)}let ge=!1;X.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Vn.state.version||Qt.outputColorSpace!==Ut||z.isBatchedMesh&&Qt.batching===!1||!z.isBatchedMesh&&Qt.batching===!0||z.isBatchedMesh&&Qt.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Qt.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Qt.instancing===!1||!z.isInstancedMesh&&Qt.instancing===!0||z.isSkinnedMesh&&Qt.skinning===!1||!z.isSkinnedMesh&&Qt.skinning===!0||z.isInstancedMesh&&Qt.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Qt.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Qt.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Qt.instancingMorph===!1&&z.morphTexture!==null||Qt.envMap!==Pt||X.fog===!0&&Qt.fog!==pt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==ft.numPlanes||Qt.numIntersection!==ft.numIntersection)||Qt.vertexAlphas!==Vt||Qt.vertexTangents!==Xt||Qt.morphTargets!==Ft||Qt.morphNormals!==$t||Qt.morphColors!==xe||Qt.toneMapping!==Ie||Qt.morphTargetsCount!==pe)&&(ge=!0):(ge=!0,Qt.__version=X.version);let _n=Qt.currentProgram;ge===!0&&(_n=Ne(X,O,z));let Xi=!1,cn=!1,Ls=!1;const Se=_n.getUniforms(),Dn=Qt.uniforms;if(gt.useProgram(_n.program)&&(Xi=!0,cn=!0,Ls=!0),X.id!==y&&(y=X.id,cn=!0),Xi||M!==T){gt.buffers.depth.getReversed()?(ut.copy(T.projectionMatrix),ef(ut),nf(ut),Se.setValue(L,"projectionMatrix",ut)):Se.setValue(L,"projectionMatrix",T.projectionMatrix),Se.setValue(L,"viewMatrix",T.matrixWorldInverse);const ai=Se.map.cameraPosition;ai!==void 0&&ai.setValue(L,mt.setFromMatrixPosition(T.matrixWorld)),Ct.logarithmicDepthBuffer&&Se.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Se.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,cn=!0,Ls=!0)}if(z.isSkinnedMesh){Se.setOptional(L,z,"bindMatrix"),Se.setOptional(L,z,"bindMatrixInverse");const pn=z.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),Se.setValue(L,"boneTexture",pn.boneTexture,R))}z.isBatchedMesh&&(Se.setOptional(L,z,"batchingTexture"),Se.setValue(L,"batchingTexture",z._matricesTexture,R),Se.setOptional(L,z,"batchingIdTexture"),Se.setValue(L,"batchingIdTexture",z._indirectTexture,R),Se.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&Se.setValue(L,"batchingColorTexture",z._colorsTexture,R));const Ps=q.morphAttributes;if((Ps.position!==void 0||Ps.normal!==void 0||Ps.color!==void 0)&&Ot.update(z,q,_n),(cn||Qt.receiveShadow!==z.receiveShadow)&&(Qt.receiveShadow=z.receiveShadow,Se.setValue(L,"receiveShadow",z.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Dn.envMap.value=Pt,Dn.flipEnvMap.value=Pt.isCubeTexture&&Pt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&O.environment!==null&&(Dn.envMapIntensity.value=O.environmentIntensity),cn&&(Se.setValue(L,"toneMappingExposure",x.toneMappingExposure),Qt.needsLights&&Mn(Dn,Ls),pt&&X.fog===!0&&vt.refreshFogUniforms(Dn,pt),vt.refreshMaterialUniforms(Dn,X,N,G,p.state.transmissionRenderTarget[T.id]),io.upload(L,Rn(Qt),Dn,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(io.upload(L,Rn(Qt),Dn,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Se.setValue(L,"center",z.center),Se.setValue(L,"modelViewMatrix",z.modelViewMatrix),Se.setValue(L,"normalMatrix",z.normalMatrix),Se.setValue(L,"modelMatrix",z.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const pn=X.uniformsGroups;for(let ai=0,ci=pn.length;ai<ci;ai++){const Xc=pn[ai];k.update(Xc,_n),k.bind(Xc,_n)}}return _n}function Mn(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function mr(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(T,O,q){Rt.get(T.texture).__webglTexture=O,Rt.get(T.depthTexture).__webglTexture=q;const X=Rt.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=q===void 0,X.__autoAllocateDepthBuffer||ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){const q=Rt.get(T);q.__webglFramebuffer=O,q.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,q=0){B=T,_=O,C=q;let X=!0,z=null,pt=!1,It=!1;if(T){const Pt=Rt.get(T);if(Pt.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Pt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Pt.__hasExternalTextures)R.rebindTextures(T,Rt.get(T.texture).__webglTexture,Rt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ft=T.depthTexture;if(Pt.__boundDepthTexture!==Ft){if(Ft!==null&&Rt.has(Ft)&&(T.width!==Ft.image.width||T.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}const Vt=T.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(It=!0);const Xt=Rt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Xt[O])?z=Xt[O][q]:z=Xt[O],pt=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?z=Rt.get(T).__webglMultisampledFramebuffer:Array.isArray(Xt)?z=Xt[q]:z=Xt,S.copy(T.viewport),w.copy(T.scissor),D=T.scissorTest}else S.copy(st).multiplyScalar(N).floor(),w.copy(j).multiplyScalar(N).floor(),D=rt;if(gt.bindFramebuffer(L.FRAMEBUFFER,z)&&X&&gt.drawBuffers(T,z),gt.viewport(S),gt.scissor(w),gt.setScissorTest(D),pt){const Pt=Rt.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Pt.__webglTexture,q)}else if(It){const Pt=Rt.get(T.texture),Vt=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Pt.__webglTexture,q||0,Vt)}y=-1},this.readRenderTargetPixels=function(T,O,q,X,z,pt,It){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(Ut=Ut[It]),Ut){gt.bindFramebuffer(L.FRAMEBUFFER,Ut);try{const Pt=T.texture,Vt=Pt.format,Xt=Pt.type;if(!Ct.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ct.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-X&&q>=0&&q<=T.height-z&&L.readPixels(O,q,X,z,qt.convert(Vt),qt.convert(Xt),pt)}finally{const Pt=B!==null?Rt.get(B).__webglFramebuffer:null;gt.bindFramebuffer(L.FRAMEBUFFER,Pt)}}},this.readRenderTargetPixelsAsync=async function(T,O,q,X,z,pt,It){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=Rt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&It!==void 0&&(Ut=Ut[It]),Ut){const Pt=T.texture,Vt=Pt.format,Xt=Pt.type;if(!Ct.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ct.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-X&&q>=0&&q<=T.height-z){gt.bindFramebuffer(L.FRAMEBUFFER,Ut);const Ft=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ft),L.bufferData(L.PIXEL_PACK_BUFFER,pt.byteLength,L.STREAM_READ),L.readPixels(O,q,X,z,qt.convert(Vt),qt.convert(Xt),0);const $t=B!==null?Rt.get(B).__webglFramebuffer:null;gt.bindFramebuffer(L.FRAMEBUFFER,$t);const xe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await tf(L,xe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ft),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,pt),L.deleteBuffer(Ft),L.deleteSync(xe),pt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,q=0){T.isTexture!==!0&&(qs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);const X=Math.pow(2,-q),z=Math.floor(T.image.width*X),pt=Math.floor(T.image.height*X),It=O!==null?O.x:0,Ut=O!==null?O.y:0;R.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,q,0,0,It,Ut,z,pt),gt.unbindTexture()},this.copyTextureToTexture=function(T,O,q=null,X=null,z=0){T.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],O=arguments[2],z=arguments[3]||0,q=null);let pt,It,Ut,Pt,Vt,Xt,Ft,$t,xe;const Ie=T.isCompressedTexture?T.mipmaps[z]:T.image;q!==null?(pt=q.max.x-q.min.x,It=q.max.y-q.min.y,Ut=q.isBox3?q.max.z-q.min.z:1,Pt=q.min.x,Vt=q.min.y,Xt=q.isBox3?q.min.z:0):(pt=Ie.width,It=Ie.height,Ut=Ie.depth||1,Pt=0,Vt=0,Xt=0),X!==null?(Ft=X.x,$t=X.y,xe=X.z):(Ft=0,$t=0,xe=0);const nn=qt.convert(O.format),pe=qt.convert(O.type);let Qt;O.isData3DTexture?(R.setTexture3D(O,0),Qt=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Qt=L.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Qt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);const Vn=L.getParameter(L.UNPACK_ROW_LENGTH),ge=L.getParameter(L.UNPACK_IMAGE_HEIGHT),_n=L.getParameter(L.UNPACK_SKIP_PIXELS),Xi=L.getParameter(L.UNPACK_SKIP_ROWS),cn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Ie.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Ie.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Pt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Vt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xt);const Ls=T.isDataArrayTexture||T.isData3DTexture,Se=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){const Dn=Rt.get(T),Ps=Rt.get(O),pn=Rt.get(Dn.__renderTarget),ai=Rt.get(Ps.__renderTarget);gt.bindFramebuffer(L.READ_FRAMEBUFFER,pn.__webglFramebuffer),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ai.__webglFramebuffer);for(let ci=0;ci<Ut;ci++)Ls&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.get(T).__webglTexture,z,Xt+ci),T.isDepthTexture?(Se&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rt.get(O).__webglTexture,z,xe+ci),L.blitFramebuffer(Pt,Vt,pt,It,Ft,$t,pt,It,L.DEPTH_BUFFER_BIT,L.NEAREST)):Se?L.copyTexSubImage3D(Qt,z,Ft,$t,xe+ci,Pt,Vt,pt,It):L.copyTexSubImage2D(Qt,z,Ft,$t,xe+ci,Pt,Vt,pt,It);gt.bindFramebuffer(L.READ_FRAMEBUFFER,null),gt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Se?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Qt,z,Ft,$t,xe,pt,It,Ut,nn,pe,Ie.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Qt,z,Ft,$t,xe,pt,It,Ut,nn,Ie.data):L.texSubImage3D(Qt,z,Ft,$t,xe,pt,It,Ut,nn,pe,Ie):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,z,Ft,$t,pt,It,nn,pe,Ie.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,z,Ft,$t,Ie.width,Ie.height,nn,Ie.data):L.texSubImage2D(L.TEXTURE_2D,z,Ft,$t,pt,It,nn,pe,Ie);L.pixelStorei(L.UNPACK_ROW_LENGTH,Vn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge),L.pixelStorei(L.UNPACK_SKIP_PIXELS,_n),L.pixelStorei(L.UNPACK_SKIP_ROWS,Xi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,cn),z===0&&O.generateMipmaps&&L.generateMipmap(Qt),gt.unbindTexture()},this.copyTextureToTexture3D=function(T,O,q=null,X=null,z=0){return T.isTexture!==!0&&(qs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),q=arguments[0]||null,X=arguments[1]||null,T=arguments[2],O=arguments[3],z=arguments[4]||0),qs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,q,X,z)},this.initRenderTarget=function(T){Rt.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){_=0,C=0,B=null,gt.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}}class Tc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Y(t),this.near=e,this.far=n}clone(){return new Tc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class uu extends Re{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class Rc extends He{constructor(t=null,e=1,n=1,i,r,o,a,c,l=dn,h=dn,d,f){super(null,o,a,c,l,h,i,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Wl extends re{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const cs=new jt,ql=new jt,kr=[],Xl=new Wi,Am=new jt,ks=new Gt,zs=new qi;class ae extends Gt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Wl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Am)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Wi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),Xl.copy(t.boundingBox).applyMatrix4(cs),this.boundingBox.union(Xl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,cs),zs.copy(t.boundingSphere).applyMatrix4(cs),this.boundingSphere.union(zs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(ks.geometry=this.geometry,ks.material=this.material,ks.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),zs.copy(this.boundingSphere),zs.applyMatrix4(n),t.ray.intersectsSphere(zs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,cs),ql.multiplyMatrices(n,cs),ks.matrixWorld=ql,ks.raycast(t,kr);for(let o=0,a=kr.length;o<a;o++){const c=kr[o];c.instanceId=r,c.object=this,e.push(c)}kr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Wl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Rc(new Float32Array(i*this.count),i,this.count,mi,en));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<n.length;l++)o+=n[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Au extends si{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Y(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const go=new U,mo=new U,Yl=new jt,Os=new Sc,zr=new qi,ua=new U,Jl=new U;class fm extends Re{constructor(t=new ie,e=new Au){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)go.fromBufferAttribute(e,i-1),mo.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=go.distanceTo(mo);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zr.copy(n.boundingSphere),zr.applyMatrix4(i),zr.radius+=r,t.ray.intersectsSphere(zr)===!1)return;Yl.copy(i).invert(),Os.copy(t.ray).applyMatrix4(Yl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){const u=Math.max(0,o.start),A=Math.min(h.count,o.start+o.count);for(let m=u,g=A-1;m<g;m+=l){const p=h.getX(m),v=h.getX(m+1),E=Or(this,t,Os,c,p,v);E&&e.push(E)}if(this.isLineLoop){const m=h.getX(A-1),g=h.getX(u),p=Or(this,t,Os,c,m,g);p&&e.push(p)}}else{const u=Math.max(0,o.start),A=Math.min(f.count,o.start+o.count);for(let m=u,g=A-1;m<g;m+=l){const p=Or(this,t,Os,c,m,m+1);p&&e.push(p)}if(this.isLineLoop){const m=Or(this,t,Os,c,A-1,u);m&&e.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Or(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(go.fromBufferAttribute(o,i),mo.fromBufferAttribute(o,r),e.distanceSqToSegment(go,mo,ua,Jl)>n)return;ua.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ua);if(!(c<t.near||c>t.far))return{distance:c,point:Jl.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const Kl=new U,jl=new U;class dm extends fm{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)Kl.fromBufferAttribute(e,i),jl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Kl.distanceTo(jl);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Ro extends si{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Y(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Zl=new jt,cc=new Sc,Gr=new qi,Hr=new U;class Dc extends Re{constructor(t=new ie,e=new Ro){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere),Gr.applyMatrix4(i),Gr.radius+=r,t.ray.intersectsSphere(Gr)===!1)return;Zl.copy(i).invert(),cc.copy(t.ray).applyMatrix4(Zl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){const f=Math.max(0,o.start),u=Math.min(l.count,o.start+o.count);for(let A=f,m=u;A<m;A++){const g=l.getX(A);Hr.fromBufferAttribute(d,g),$l(Hr,g,c,i,t,e,this)}}else{const f=Math.max(0,o.start),u=Math.min(d.count,o.start+o.count);for(let A=f,m=u;A<m;A++)Hr.fromBufferAttribute(d,A),$l(Hr,A,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function $l(s,t,e,n,i,r,o){const a=cc.distanceSqToPoint(s);if(a<e){const c=new U;cc.closestPointToPoint(s,c),c.applyMatrix4(n);const l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Do extends He{constructor(t,e,n,i,r,o,a,c,l,h,d,f){super(null,o,a,c,l,h,i,r,d,f),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class pm extends Do{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=Qn,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class gm extends Do{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Qi),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class ri extends He{constructor(t,e,n,i,r,o,a,c,l){super(t,e,n,i,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class On{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,l;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),l=n[i]-o,l<0)a=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const h=n[i],f=n[i+1]-h,u=(o-h)/f;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new At:new U);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new U,i=[],r=[],o=[],a=new U,c=new jt;for(let u=0;u<=t;u++){const A=u/t;i[u]=this.getTangentAt(A,new U)}r[0]=new U,o[0]=new U;let l=Number.MAX_VALUE;const h=Math.abs(i[0].x),d=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const A=Math.acos(Oe(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,A))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Oe(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let A=1;A<=t;A++)r[A].applyMatrix4(c.makeRotationAxis(i[A],u*A)),o[A].crossVectors(i[A],r[A])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Lc extends On{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new At){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),f=c-this.aX,u=l-this.aY;c=f*h-u*d+this.aX,l=f*d+u*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class mm extends Lc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Pc(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){i(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let f=(o-r)/l-(a-r)/(l+h)+(a-o)/h,u=(a-o)/h-(c-o)/(h+d)+(c-a)/d;f*=h,u*=h,i(o,a,f,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Vr=new U,Aa=new Pc,fa=new Pc,da=new Pc;class xm extends On{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new U){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=i[(a-1)%r]:(Vr.subVectors(i[0],i[1]).add(i[0]),l=Vr);const d=i[a%r],f=i[(a+1)%r];if(this.closed||a+2<r?h=i[(a+2)%r]:(Vr.subVectors(i[r-1],i[r-2]).add(i[r-1]),h=Vr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let A=Math.pow(l.distanceToSquared(d),u),m=Math.pow(d.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(h),u);m<1e-4&&(m=1),A<1e-4&&(A=m),g<1e-4&&(g=m),Aa.initNonuniformCatmullRom(l.x,d.x,f.x,h.x,A,m,g),fa.initNonuniformCatmullRom(l.y,d.y,f.y,h.y,A,m,g),da.initNonuniformCatmullRom(l.z,d.z,f.z,h.z,A,m,g)}else this.curveType==="catmullrom"&&(Aa.initCatmullRom(l.x,d.x,f.x,h.x,this.tension),fa.initCatmullRom(l.y,d.y,f.y,h.y,this.tension),da.initCatmullRom(l.z,d.z,f.z,h.z,this.tension));return n.set(Aa.calc(c),fa.calc(c),da.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new U().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function th(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Em(s,t){const e=1-s;return e*e*t}function vm(s,t){return 2*(1-s)*s*t}function Mm(s,t){return s*s*t}function $s(s,t,e,n){return Em(s,t)+vm(s,e)+Mm(s,n)}function _m(s,t){const e=1-s;return e*e*e*t}function ym(s,t){const e=1-s;return 3*e*e*s*t}function Cm(s,t){return 3*(1-s)*s*s*t}function wm(s,t){return s*s*s*t}function tr(s,t,e,n,i){return _m(s,t)+ym(s,e)+Cm(s,n)+wm(s,i)}class fu extends On{constructor(t=new At,e=new At,n=new At,i=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new At){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,i.x,r.x,o.x,a.x),tr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Im extends On{constructor(t=new U,e=new U,n=new U,i=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(tr(t,i.x,r.x,o.x,a.x),tr(t,i.y,r.y,o.y,a.y),tr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class du extends On{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Sm extends On{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class pu extends On{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set($s(t,i.x,r.x,o.x),$s(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bm extends On{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set($s(t,i.x,r.x,o.x),$s(t,i.y,r.y,o.y),$s(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class gu extends On{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],l=i[o],h=i[o>i.length-2?i.length-1:o+1],d=i[o>i.length-3?i.length-1:o+2];return n.set(th(a,c.x,l.x,h.x,d.x),th(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new At().fromArray(i))}return this}}var lc=Object.freeze({__proto__:null,ArcCurve:mm,CatmullRomCurve3:xm,CubicBezierCurve:fu,CubicBezierCurve3:Im,EllipseCurve:Lc,LineCurve:du,LineCurve3:Sm,QuadraticBezierCurve:pu,QuadraticBezierCurve3:bm,SplineCurve:gu});class Bm extends On{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new lc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new lc[i.type]().fromJSON(i))}return this}}class hc extends Bm{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new du(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new pu(this.currentPoint.clone(),new At(t,e),new At(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new fu(this.currentPoint.clone(),new At(t,e),new At(n,i),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new gu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const l=new Lc(t,e,n,i,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class dr extends ie{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Oe(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],l=[],h=1/e,d=new U,f=new At,u=new U,A=new U,m=new U;let g=0,p=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-g,u.z=p*0,m.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(m.x,m.y,m.z);break;default:g=t[v+1].x-t[v].x,p=t[v+1].y-t[v].y,u.x=p*1,u.y=-g,u.z=p*0,A.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),c.push(u.x,u.y,u.z),m.copy(A)}for(let v=0;v<=e;v++){const E=n+v*h*i,x=Math.sin(E),I=Math.cos(E);for(let _=0;_<=t.length-1;_++){d.x=t[_].x*x,d.y=t[_].y,d.z=t[_].x*I,o.push(d.x,d.y,d.z),f.x=v/e,f.y=_/(t.length-1),a.push(f.x,f.y);const C=c[3*_+0]*x,B=c[3*_+1],y=c[3*_+0]*I;l.push(C,B,y)}}for(let v=0;v<e;v++)for(let E=0;E<t.length-1;E++){const x=E+v*t.length,I=x,_=x+t.length,C=x+t.length+1,B=x+1;r.push(I,_,B),r.push(C,B,_)}this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dr(t.points,t.segments,t.phiStart,t.phiLength)}}class Uc extends dr{constructor(t=1,e=1,n=4,i=8){const r=new hc;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Uc(t.radius,t.length,t.capSegments,t.radialSegments)}}class ne extends ie{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;i=Math.floor(i),r=Math.floor(r);const h=[],d=[],f=[],u=[];let A=0;const m=[],g=n/2;let p=0;v(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(h),this.setAttribute("position",new Ht(d,3)),this.setAttribute("normal",new Ht(f,3)),this.setAttribute("uv",new Ht(u,2));function v(){const x=new U,I=new U;let _=0;const C=(e-t)/n;for(let B=0;B<=r;B++){const y=[],M=B/r,S=M*(e-t)+t;for(let w=0;w<=i;w++){const D=w/i,P=D*c+a,Q=Math.sin(P),F=Math.cos(P);I.x=S*Q,I.y=-M*n+g,I.z=S*F,d.push(I.x,I.y,I.z),x.set(Q,C,F).normalize(),f.push(x.x,x.y,x.z),u.push(D,1-M),y.push(A++)}m.push(y)}for(let B=0;B<i;B++)for(let y=0;y<r;y++){const M=m[y][B],S=m[y+1][B],w=m[y+1][B+1],D=m[y][B+1];(t>0||y!==0)&&(h.push(M,S,D),_+=3),(e>0||y!==r-1)&&(h.push(S,w,D),_+=3)}l.addGroup(p,_,0),p+=_}function E(x){const I=A,_=new At,C=new U;let B=0;const y=x===!0?t:e,M=x===!0?1:-1;for(let w=1;w<=i;w++)d.push(0,g*M,0),f.push(0,M,0),u.push(.5,.5),A++;const S=A;for(let w=0;w<=i;w++){const P=w/i*c+a,Q=Math.cos(P),F=Math.sin(P);C.x=y*F,C.y=g*M,C.z=y*Q,d.push(C.x,C.y,C.z),f.push(0,M,0),_.x=Q*.5+.5,_.y=F*.5*M+.5,u.push(_.x,_.y),A++}for(let w=0;w<i;w++){const D=I+w,P=S+w;x===!0?h.push(P,P+1,D):h.push(P+1,P,D),B+=3}l.addGroup(p,B,x===!0?1:2),p+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ne(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class or extends ne{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new or(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Fc extends ie{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),l(n),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(v){const E=new U,x=new U,I=new U;for(let _=0;_<e.length;_+=3)u(e[_+0],E),u(e[_+1],x),u(e[_+2],I),c(E,x,I,v)}function c(v,E,x,I){const _=I+1,C=[];for(let B=0;B<=_;B++){C[B]=[];const y=v.clone().lerp(x,B/_),M=E.clone().lerp(x,B/_),S=_-B;for(let w=0;w<=S;w++)w===0&&B===_?C[B][w]=y:C[B][w]=y.clone().lerp(M,w/S)}for(let B=0;B<_;B++)for(let y=0;y<2*(_-B)-1;y++){const M=Math.floor(y/2);y%2===0?(f(C[B][M+1]),f(C[B+1][M]),f(C[B][M])):(f(C[B][M+1]),f(C[B+1][M+1]),f(C[B+1][M]))}}function l(v){const E=new U;for(let x=0;x<r.length;x+=3)E.x=r[x+0],E.y=r[x+1],E.z=r[x+2],E.normalize().multiplyScalar(v),r[x+0]=E.x,r[x+1]=E.y,r[x+2]=E.z}function h(){const v=new U;for(let E=0;E<r.length;E+=3){v.x=r[E+0],v.y=r[E+1],v.z=r[E+2];const x=g(v)/2/Math.PI+.5,I=p(v)/Math.PI+.5;o.push(x,1-I)}A(),d()}function d(){for(let v=0;v<o.length;v+=6){const E=o[v+0],x=o[v+2],I=o[v+4],_=Math.max(E,x,I),C=Math.min(E,x,I);_>.9&&C<.1&&(E<.2&&(o[v+0]+=1),x<.2&&(o[v+2]+=1),I<.2&&(o[v+4]+=1))}}function f(v){r.push(v.x,v.y,v.z)}function u(v,E){const x=v*3;E.x=t[x+0],E.y=t[x+1],E.z=t[x+2]}function A(){const v=new U,E=new U,x=new U,I=new U,_=new At,C=new At,B=new At;for(let y=0,M=0;y<r.length;y+=9,M+=6){v.set(r[y+0],r[y+1],r[y+2]),E.set(r[y+3],r[y+4],r[y+5]),x.set(r[y+6],r[y+7],r[y+8]),_.set(o[M+0],o[M+1]),C.set(o[M+2],o[M+3]),B.set(o[M+4],o[M+5]),I.copy(v).add(E).add(x).divideScalar(3);const S=g(I);m(_,M+0,v,S),m(C,M+2,E,S),m(B,M+4,x,S)}}function m(v,E,x,I){I<0&&v.x===1&&(o[E]=v.x-1),x.x===0&&x.z===0&&(o[E]=I/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function p(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fc(t.vertices,t.indices,t.radius,t.details)}}class Rs extends hc{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new hc().fromJSON(i))}return this}}const Tm={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=mu(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,f,u;if(n&&(r=Um(s,t,r,e)),s.length>80*e){a=l=s[0],c=h=s[1];for(let A=e;A<i;A+=e)d=s[A],f=s[A+1],d<a&&(a=d),f<c&&(c=f),d>l&&(l=d),f>h&&(h=f);u=Math.max(l-a,h-c),u=u!==0?32767/u:0}return ar(r,o,e,a,c,u,0),o}};function mu(s,t,e,n,i){let r,o;if(i===qm(s,t,e,n)>0)for(r=t;r<e;r+=n)o=eh(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=eh(r,s[r],s[r+1],o);return o&&Lo(o,o.next)&&(lr(o),o=o.next),o}function zi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Lo(e,e.next)||Be(e.prev,e,e.next)===0)){if(lr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ar(s,t,e,n,i,r,o){if(!s)return;!o&&r&&zm(s,n,i,r);let a=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Dm(s,n,i,r):Rm(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),lr(s),s=l.next,a=l.next;continue}if(s=l,s===a){o?o===1?(s=Lm(zi(s),t,e),ar(s,t,e,n,i,r,2)):o===2&&Pm(s,t,e,n,i,r):ar(zi(s),t,e,n,i,r,1);break}}}function Rm(s){const t=s.prev,e=s,n=s.next;if(Be(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=i<r?i<o?i:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,f=i>r?i>o?i:o:r>o?r:o,u=a>c?a>l?a:l:c>l?c:l;let A=n.next;for(;A!==t;){if(A.x>=h&&A.x<=f&&A.y>=d&&A.y<=u&&ds(i,a,r,c,o,l,A.x,A.y)&&Be(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function Dm(s,t,e,n){const i=s.prev,r=s,o=s.next;if(Be(i,r,o)>=0)return!1;const a=i.x,c=r.x,l=o.x,h=i.y,d=r.y,f=o.y,u=a<c?a<l?a:l:c<l?c:l,A=h<d?h<f?h:f:d<f?d:f,m=a>c?a>l?a:l:c>l?c:l,g=h>d?h>f?h:f:d>f?d:f,p=uc(u,A,t,e,n),v=uc(m,g,t,e,n);let E=s.prevZ,x=s.nextZ;for(;E&&E.z>=p&&x&&x.z<=v;){if(E.x>=u&&E.x<=m&&E.y>=A&&E.y<=g&&E!==i&&E!==o&&ds(a,h,c,d,l,f,E.x,E.y)&&Be(E.prev,E,E.next)>=0||(E=E.prevZ,x.x>=u&&x.x<=m&&x.y>=A&&x.y<=g&&x!==i&&x!==o&&ds(a,h,c,d,l,f,x.x,x.y)&&Be(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;E&&E.z>=p;){if(E.x>=u&&E.x<=m&&E.y>=A&&E.y<=g&&E!==i&&E!==o&&ds(a,h,c,d,l,f,E.x,E.y)&&Be(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;x&&x.z<=v;){if(x.x>=u&&x.x<=m&&x.y>=A&&x.y<=g&&x!==i&&x!==o&&ds(a,h,c,d,l,f,x.x,x.y)&&Be(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Lm(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!Lo(i,r)&&xu(i,n,n.next,r)&&cr(i,r)&&cr(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),lr(n),lr(n.next),n=s=r),n=n.next}while(n!==s);return zi(n)}function Pm(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Hm(o,a)){let c=Eu(o,a);o=zi(o,o.next),c=zi(c,c.next),ar(o,t,e,n,i,r,0),ar(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Um(s,t,e,n){const i=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,l=mu(s,a,c,n,!1),l===l.next&&(l.steiner=!0),i.push(Gm(l));for(i.sort(Fm),r=0;r<i.length;r++)e=Qm(i[r],e);return e}function Fm(s,t){return s.x-t.x}function Qm(s,t){const e=Nm(s,t);if(!e)return t;const n=Eu(e,s);return zi(n,n.next),zi(e,e.next)}function Nm(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const f=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=r&&f>n&&(n=f,i=e.x<e.next.x?e:e.next,f===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,l=i.y;let h=1/0,d;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&ds(o<l?r:n,o,c,l,o<l?n:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),cr(e,s)&&(d<h||d===h&&(e.x>i.x||e.x===i.x&&km(i,e)))&&(i=e,h=d)),e=e.next;while(e!==a);return i}function km(s,t){return Be(s.prev,s,t.prev)<0&&Be(t.next,s,s.next)<0}function zm(s,t,e,n){let i=s;do i.z===0&&(i.z=uc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Om(i)}function Om(s){let t,e,n,i,r,o,a,c,l=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<l&&(a++,n=n.nextZ,!!n);t++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(o>1);return s}function uc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Gm(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function ds(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function Hm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Vm(s,t)&&(cr(s,t)&&cr(t,s)&&Wm(s,t)&&(Be(s.prev,s,t.prev)||Be(s,t.prev,t))||Lo(s,t)&&Be(s.prev,s,s.next)>0&&Be(t.prev,t,t.next)>0)}function Be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Lo(s,t){return s.x===t.x&&s.y===t.y}function xu(s,t,e,n){const i=qr(Be(s,t,e)),r=qr(Be(s,t,n)),o=qr(Be(e,n,s)),a=qr(Be(e,n,t));return!!(i!==r&&o!==a||i===0&&Wr(s,e,t)||r===0&&Wr(s,n,t)||o===0&&Wr(e,s,n)||a===0&&Wr(e,t,n))}function Wr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function qr(s){return s>0?1:s<0?-1:0}function Vm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&xu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function cr(s,t){return Be(s.prev,s,s.next)<0?Be(s,t,s.next)>=0&&Be(s,s.prev,t)>=0:Be(s,t,s.prev)<0||Be(s,s.next,t)<0}function Wm(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Eu(s,t){const e=new Ac(s.i,s.x,s.y),n=new Ac(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function eh(s,t,e,n){const i=new Ac(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function lr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Ac(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qm(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class Mi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return Mi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];nh(t),ih(n,t);let o=t.length;e.forEach(nh);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,ih(n,e[c]);const a=Tm.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function nh(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function ih(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class pr extends ie{constructor(t=new Rs([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new Ht(i,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:u-.1,m=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,v=e.UVGenerator!==void 0?e.UVGenerator:Xm;let E,x=!1,I,_,C,B;p&&(E=p.getSpacedPoints(h),x=!0,f=!1,I=p.computeFrenetFrames(h,!1),_=new U,C=new U,B=new U),f||(g=0,u=0,A=0,m=0);const y=a.extractPoints(l);let M=y.shape;const S=y.holes;if(!Mi.isClockWise(M)){M=M.reverse();for(let Z=0,ht=S.length;Z<ht;Z++){const L=S[Z];Mi.isClockWise(L)&&(S[Z]=L.reverse())}}const D=Mi.triangulateShape(M,S),P=M;for(let Z=0,ht=S.length;Z<ht;Z++){const L=S[Z];M=M.concat(L)}function Q(Z,ht,L){return ht||console.error("THREE.ExtrudeGeometry: vec does not exist"),Z.clone().addScaledVector(ht,L)}const F=M.length,G=D.length;function N(Z,ht,L){let _t,ot,Ct;const gt=Z.x-ht.x,kt=Z.y-ht.y,Rt=L.x-Z.x,R=L.y-Z.y,b=gt*gt+kt*kt,V=gt*R-kt*Rt;if(Math.abs(V)>Number.EPSILON){const $=Math.sqrt(b),at=Math.sqrt(Rt*Rt+R*R),et=ht.x-kt/$,Dt=ht.y+gt/$,vt=L.x-R/at,St=L.y+Rt/at,Yt=((vt-et)*R-(St-Dt)*Rt)/(gt*R-kt*Rt);_t=et+gt*Yt-Z.x,ot=Dt+kt*Yt-Z.y;const ft=_t*_t+ot*ot;if(ft<=2)return new At(_t,ot);Ct=Math.sqrt(ft/2)}else{let $=!1;gt>Number.EPSILON?Rt>Number.EPSILON&&($=!0):gt<-Number.EPSILON?Rt<-Number.EPSILON&&($=!0):Math.sign(kt)===Math.sign(R)&&($=!0),$?(_t=-kt,ot=gt,Ct=Math.sqrt(b)):(_t=gt,ot=kt,Ct=Math.sqrt(b/2))}return new At(_t/Ct,ot/Ct)}const H=[];for(let Z=0,ht=P.length,L=ht-1,_t=Z+1;Z<ht;Z++,L++,_t++)L===ht&&(L=0),_t===ht&&(_t=0),H[Z]=N(P[Z],P[L],P[_t]);const J=[];let st,j=H.concat();for(let Z=0,ht=S.length;Z<ht;Z++){const L=S[Z];st=[];for(let _t=0,ot=L.length,Ct=ot-1,gt=_t+1;_t<ot;_t++,Ct++,gt++)Ct===ot&&(Ct=0),gt===ot&&(gt=0),st[_t]=N(L[_t],L[Ct],L[gt]);J.push(st),j=j.concat(st)}for(let Z=0;Z<g;Z++){const ht=Z/g,L=u*Math.cos(ht*Math.PI/2),_t=A*Math.sin(ht*Math.PI/2)+m;for(let ot=0,Ct=P.length;ot<Ct;ot++){const gt=Q(P[ot],H[ot],_t);ut(gt.x,gt.y,-L)}for(let ot=0,Ct=S.length;ot<Ct;ot++){const gt=S[ot];st=J[ot];for(let kt=0,Rt=gt.length;kt<Rt;kt++){const R=Q(gt[kt],st[kt],_t);ut(R.x,R.y,-L)}}}const rt=A+m;for(let Z=0;Z<F;Z++){const ht=f?Q(M[Z],j[Z],rt):M[Z];x?(C.copy(I.normals[0]).multiplyScalar(ht.x),_.copy(I.binormals[0]).multiplyScalar(ht.y),B.copy(E[0]).add(C).add(_),ut(B.x,B.y,B.z)):ut(ht.x,ht.y,0)}for(let Z=1;Z<=h;Z++)for(let ht=0;ht<F;ht++){const L=f?Q(M[ht],j[ht],rt):M[ht];x?(C.copy(I.normals[Z]).multiplyScalar(L.x),_.copy(I.binormals[Z]).multiplyScalar(L.y),B.copy(E[Z]).add(C).add(_),ut(B.x,B.y,B.z)):ut(L.x,L.y,d/h*Z)}for(let Z=g-1;Z>=0;Z--){const ht=Z/g,L=u*Math.cos(ht*Math.PI/2),_t=A*Math.sin(ht*Math.PI/2)+m;for(let ot=0,Ct=P.length;ot<Ct;ot++){const gt=Q(P[ot],H[ot],_t);ut(gt.x,gt.y,d+L)}for(let ot=0,Ct=S.length;ot<Ct;ot++){const gt=S[ot];st=J[ot];for(let kt=0,Rt=gt.length;kt<Rt;kt++){const R=Q(gt[kt],st[kt],_t);x?ut(R.x,R.y+E[h-1].y,E[h-1].x+L):ut(R.x,R.y,d+L)}}}W(),nt();function W(){const Z=i.length/3;if(f){let ht=0,L=F*ht;for(let _t=0;_t<G;_t++){const ot=D[_t];tt(ot[2]+L,ot[1]+L,ot[0]+L)}ht=h+g*2,L=F*ht;for(let _t=0;_t<G;_t++){const ot=D[_t];tt(ot[0]+L,ot[1]+L,ot[2]+L)}}else{for(let ht=0;ht<G;ht++){const L=D[ht];tt(L[2],L[1],L[0])}for(let ht=0;ht<G;ht++){const L=D[ht];tt(L[0]+F*h,L[1]+F*h,L[2]+F*h)}}n.addGroup(Z,i.length/3-Z,0)}function nt(){const Z=i.length/3;let ht=0;ct(P,ht),ht+=P.length;for(let L=0,_t=S.length;L<_t;L++){const ot=S[L];ct(ot,ht),ht+=ot.length}n.addGroup(Z,i.length/3-Z,1)}function ct(Z,ht){let L=Z.length;for(;--L>=0;){const _t=L;let ot=L-1;ot<0&&(ot=Z.length-1);for(let Ct=0,gt=h+g*2;Ct<gt;Ct++){const kt=F*Ct,Rt=F*(Ct+1),R=ht+_t+kt,b=ht+ot+kt,V=ht+ot+Rt,$=ht+_t+Rt;mt(R,b,V,$)}}}function ut(Z,ht,L){c.push(Z),c.push(ht),c.push(L)}function tt(Z,ht,L){bt(Z),bt(ht),bt(L);const _t=i.length/3,ot=v.generateTopUV(n,i,_t-3,_t-2,_t-1);Lt(ot[0]),Lt(ot[1]),Lt(ot[2])}function mt(Z,ht,L,_t){bt(Z),bt(ht),bt(_t),bt(ht),bt(L),bt(_t);const ot=i.length/3,Ct=v.generateSideWallUV(n,i,ot-6,ot-3,ot-2,ot-1);Lt(Ct[0]),Lt(Ct[1]),Lt(Ct[3]),Lt(Ct[1]),Lt(Ct[2]),Lt(Ct[3])}function bt(Z){i.push(c[Z*3+0]),i.push(c[Z*3+1]),i.push(c[Z*3+2])}function Lt(Z){r.push(Z.x),r.push(Z.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ym(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new lc[i.type]().fromJSON(i)),new pr(n,t.options)}}const Xm={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[i*3],h=t[i*3+1];return[new At(r,o),new At(a,c),new At(l,h)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],f=t[i*3],u=t[i*3+1],A=t[i*3+2],m=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new At(o,1-c),new At(l,1-d),new At(f,1-A),new At(m,1-p)]:[new At(a,1-c),new At(h,1-d),new At(u,1-A),new At(g,1-p)]}};function Ym(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class xs extends Fc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new xs(t.radius,t.detail)}}class Qc extends ie{constructor(t=new Rs([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let h=0;h<t.length;h++)l(t[h]),this.addGroup(a,c,h),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ht(i,3)),this.setAttribute("normal",new Ht(r,3)),this.setAttribute("uv",new Ht(o,2));function l(h){const d=i.length/3,f=h.extractPoints(e);let u=f.shape;const A=f.holes;Mi.isClockWise(u)===!1&&(u=u.reverse());for(let g=0,p=A.length;g<p;g++){const v=A[g];Mi.isClockWise(v)===!0&&(A[g]=v.reverse())}const m=Mi.triangulateShape(u,A);for(let g=0,p=A.length;g<p;g++){const v=A[g];u=u.concat(v)}for(let g=0,p=u.length;g<p;g++){const v=u[g];i.push(v.x,v.y,0),r.push(0,0,1),o.push(v.x,v.y)}for(let g=0,p=m.length;g<p;g++){const v=m[g],E=v[0]+d,x=v[1]+d,I=v[2]+d;n.push(E,x,I),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return Jm(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new Qc(n,t.curveSegments)}}function Jm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class we extends ie{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new U,f=new U,u=[],A=[],m=[],g=[];for(let p=0;p<=n;p++){const v=[],E=p/n;let x=0;p===0&&o===0?x=.5/e:p===n&&c===Math.PI&&(x=-.5/e);for(let I=0;I<=e;I++){const _=I/e;d.x=-t*Math.cos(i+_*r)*Math.sin(o+E*a),d.y=t*Math.cos(o+E*a),d.z=t*Math.sin(i+_*r)*Math.sin(o+E*a),A.push(d.x,d.y,d.z),f.copy(d).normalize(),m.push(f.x,f.y,f.z),g.push(_+x,1-E),v.push(l++)}h.push(v)}for(let p=0;p<n;p++)for(let v=0;v<e;v++){const E=h[p][v+1],x=h[p][v],I=h[p+1][v],_=h[p+1][v+1];(p!==0||o>0)&&u.push(E,x,_),(p!==n-1||c<Math.PI)&&u.push(x,I,_)}this.setIndex(u),this.setAttribute("position",new Ht(A,3)),this.setAttribute("normal",new Ht(m,3)),this.setAttribute("uv",new Ht(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class bs extends ie{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],l=[],h=new U,d=new U,f=new U;for(let u=0;u<=n;u++)for(let A=0;A<=i;A++){const m=A/i*r,g=u/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(m),d.y=(t+e*Math.cos(g))*Math.sin(m),d.z=e*Math.sin(g),a.push(d.x,d.y,d.z),h.x=t*Math.cos(m),h.y=t*Math.sin(m),f.subVectors(d,h).normalize(),c.push(f.x,f.y,f.z),l.push(A/i),l.push(u/n)}for(let u=1;u<=n;u++)for(let A=1;A<=i;A++){const m=(i+1)*u+A-1,g=(i+1)*(u-1)+A-1,p=(i+1)*(u-1)+A,v=(i+1)*u+A;o.push(m,g,v),o.push(g,p,v)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new bs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class hr extends si{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Y(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Km extends si{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Y(16777215),this.specular=new Y(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ae extends si{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Y(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bo,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Io,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const sh={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class jm{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&i.onStart!==void 0&&i.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){const u=l[d],A=l[d+1];if(u.global&&(u.lastIndex=0),u.test(h))return A}return null}}}const Zm=new jm;class Nc{constructor(t){this.manager=t!==void 0?t:Zm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Nc.DEFAULT_MATERIAL_NAME="__DEFAULT";const Kn={};class $m extends Error{constructor(t,e){super(t),this.response=e}}class pa extends Nc{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=sh.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(Kn[t]!==void 0){Kn[t].push({onLoad:e,onProgress:n,onError:i});return}Kn[t]=[],Kn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=Kn[t],d=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),u=f?parseInt(f):0,A=u!==0;let m=0;const g=new ReadableStream({start(p){v();function v(){d.read().then(({done:E,value:x})=>{if(E)p.close();else{m+=x.byteLength;const I=new ProgressEvent("progress",{lengthComputable:A,loaded:m,total:u});for(let _=0,C=h.length;_<C;_++){const B=h[_];B.onProgress&&B.onProgress(I)}p.enqueue(x),v()}},E=>{p.error(E)})}}});return new Response(g)}else throw new $m(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(a),f=d&&d[1]?d[1].toLowerCase():void 0,u=new TextDecoder(f);return l.arrayBuffer().then(A=>u.decode(A))}}}).then(l=>{sh.add(t,l);const h=Kn[t];delete Kn[t];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onLoad&&u.onLoad(l)}}).catch(l=>{const h=Kn[t];if(h===void 0)throw this.manager.itemError(t),l;delete Kn[t];for(let d=0,f=h.length;d<f;d++){const u=h[d];u.onError&&u.onError(l)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class Po extends Re{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Y(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class tx extends Po{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ga=new jt,rh=new U,oh=new U;class kc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bc,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;rh.setFromMatrixPosition(t.matrixWorld),e.position.copy(rh),oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(oh),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ex extends kc{constructor(){super(new rn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Is*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class nx extends Po{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ex}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const ah=new jt,Gs=new U,ma=new U;class ix extends kc{constructor(){super(new rn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gs.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gs),ma.copy(n.position),ma.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ma),n.updateMatrixWorld(),i.makeTranslation(-Gs.x,-Gs.y,-Gs.z),ah.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ah)}}class sx extends Po{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new ix}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class rx extends kc{constructor(){super(new ru(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class ox extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Re.DEFAULT_UP),this.updateMatrix(),this.target=new Re,this.shadow=new rx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xc);class ax extends uu{constructor(){super();const t=new se;t.deleteAttribute("uv");const e=new hr({side:Xe}),n=new hr,i=new sx(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Gt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Gt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Gt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Gt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const l=new Gt(t,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);const h=new Gt(t,n);h.position.set(2.291,-.756,-2.621),h.rotation.set(0,-.286,0),h.scale.set(1.546,1.552,1.496),this.add(h);const d=new Gt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const f=new Gt(t,ls(50));f.position.set(-16.116,14.37,8.208),f.scale.set(.1,2.428,2.739),this.add(f);const u=new Gt(t,ls(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const A=new Gt(t,ls(17));A.position.set(14.904,12.198,-1.832),A.scale.set(.15,4.265,6.331),this.add(A);const m=new Gt(t,ls(43));m.position.set(-.462,8.89,14.52),m.scale.set(4.38,5.441,.088),this.add(m);const g=new Gt(t,ls(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const p=new Gt(t,ls(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function ls(s){const t=new Ye;return t.color.setScalar(s),t}const cx=0,Oi=1,vu=2,Mu=3,Ln=320;class lx{constructor(t,e){this.g=t;const n=t.nx*t.nz,i=new Int16Array(e,0,n);this.h=new Float32Array(n);for(let r=0;r<n;r++)this.h[r]=i[r]/100;this.kind=new Uint8Array(e,n*2,n)}H(t,e){const n=this.g;let i=(t-n.x0)/n.step,r=(e-n.z0)/n.step;i=i<0?0:i>n.nx-1.001?n.nx-1.001:i,r=r<0?0:r>n.nz-1.001?n.nz-1.001:r;const o=i|0,a=r|0,c=i-o,l=r-a,h=n.nx,d=this.h,f=a*h+o;return c+l<=1?d[f]+(d[f+1]-d[f])*c+(d[f+h]-d[f])*l:d[f+h+1]+(d[f+h]-d[f+h+1])*(1-c)+(d[f+1]-d[f+h+1])*(1-l)}kindAt(t,e){const n=this.g,i=Math.round((t-n.x0)/n.step),r=Math.round((e-n.z0)/n.step);return i<0||r<0||i>=n.nx||r>=n.nz?Oi:this.kind[r*n.nx+i]}get bounds(){const t=this.g;return[t.x0,t.z0,t.x0+(t.nx-1)*t.step,t.z0+(t.nz-1)*t.step]}}const ch={[cx]:new Y("#978b80"),[Oi]:new Y("#5e7476"),[vu]:new Y("#86a63a"),[Mu]:new Y("#a89c8c")},xo={uWet:{value:0},uTime:{value:0}},_u=new Rc(new Uint8Array([0,0,0,255]),1,1);_u.needsUpdate=!0;function hx(s){s.uniforms.uWet=xo.uWet,s.uniforms.uTime=xo.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
  diffuseColor.rgb = gc;`)}function ux(s){const t=new Ae({vertexColors:!0,map:s||_u});return t.onBeforeCompile=hx,t.customProgramCacheKey=()=>"ground-v3",t}class Ax{constructor(t){this.G=t,this.group=new Te,this.tiles=new Map,this.painter=null,this.res=[1024,192],this.maskNear=230,this.group.name="ground"}build(t,e,n,i){const r=this.G,o=r.g,a=n===0?o.step:o.step*4,c=Math.round(Ln/a)+1,l=o.x0+t*Ln,h=o.z0+e*Ln,d=[],f=[],u=[],A=[],m=[],g=new Y;for(let _=0;_<c;_++)for(let C=0;C<c;C++){const B=l+C*a,y=h+_*a,M=r.H(B,y);d.push(B,M,y),u.push(C/(c-1),_/(c-1));const S=r.kindAt(B,y);g.copy(ch[S]??ch[0]),S===Oi&&g.multiplyScalar(.8),f.push(g.r,g.g,g.b),A.push(S===vu?1:0,S===Mu?1:0,S===Oi?1:0)}for(let _=0;_<c-1;_++)for(let C=0;C<c-1;C++){const B=_*c+C;m.push(B,B+c,B+1,B+1,B+c,B+c+1)}const p=[];for(let _=0;_<c;_++)p.push(_);for(let _=1;_<c;_++)p.push(_*c+c-1);for(let _=c-2;_>=0;_--)p.push((c-1)*c+_);for(let _=c-2;_>=0;_--)p.push(_*c);const v=d.length/3;for(const _ of p)d.push(d[_*3],d[_*3+1]-8,d[_*3+2]),f.push(f[_*3],f[_*3+1],f[_*3+2]),u.push(u[_*2],u[_*2+1]),A.push(A[_*3],A[_*3+1],A[_*3+2]);for(let _=0;_<p.length-1;_++){const C=p[_],B=p[_+1],y=v+_,M=v+_+1;m.push(C,B,y,B,M,y,C,y,B,B,y,M)}const E=new ie;E.setAttribute("position",new Ht(d,3)),E.setAttribute("color",new Ht(f,3)),E.setAttribute("uv",new Ht(u,2)),E.setAttribute("kw",new Ht(A,3)),E.setIndex(m),E.computeVertexNormals(),E.computeBoundingSphere();const x=this.painter?this.painter(l,h,Ln,i):null,I=new Gt(E,ux(x));return I.receiveShadow=!0,I.matrixAutoUpdate=!1,I.name=`ground_${t}_${e}_${n}`,{mesh:I,lod:n,mask:x,res:i,x0:l,z0:h}}freeMask(t){if(t.mask){const e=t.mask.image;t.mask.dispose(),e&&"width"in e&&(e.width=e.height=0),t.mask=null}}drop(t){this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),this.freeMask(t)}update(t,e,n,i,r=4){const o=this.G.g,a=Math.ceil((o.nx-1)*o.step/Ln),c=Math.ceil((o.nz-1)*o.step/Ln),l=new Map;for(let f=0;f<c;f++)for(let u=0;u<a;u++){const A=o.x0+(u+.5)*Ln,m=o.z0+(f+.5)*Ln,g=Math.max(0,Math.hypot(A-t,m-e)-Ln*.71);g<i&&l.set(`${u},${f}`,[g<n?0:1,g])}for(const[f,u]of this.tiles)l.has(f)||(this.drop(u),this.tiles.delete(f));const h=[...l].filter(([f,u])=>this.tiles.get(f)?.lod!==u[0]).sort((f,u)=>f[1][1]-u[1][1]);for(const[f,[u,A]]of h.slice(0,r)){const[m,g]=f.split(",").map(Number),p=this.tiles.get(f);p&&this.drop(p);const v=this.build(m,g,u,A<this.maskNear?this.res[0]:this.res[1]);this.group.add(v.mesh),this.tiles.set(f,v)}let d=0;if(this.painter)for(const[f,[,u]]of[...l].sort((A,m)=>A[1][1]-m[1][1])){const A=this.tiles.get(f);if(!A)continue;const m=u<this.maskNear?this.res[0]:u>this.maskNear+120?this.res[1]:A.res;if(m===A.res)continue;this.freeMask(A),A.mask=this.painter(A.x0,A.z0,Ln,m),A.res=m;const g=A.mesh.material;if(g.map=A.mask,g.needsUpdate=!1,++d>=Math.max(1,r>>1))break}return h.length+d}}const lh=2.3;function fx(s,t){const n=new Map,i=(o,a)=>o*100003+a;for(const o of s.ways){if(o.bridge)continue;let a=1e9,c=-1e9,l=1e9,h=-1e9;const d=o.pts;for(let u=0;u<d.length;u+=2)a=Math.min(a,d[u]),c=Math.max(c,d[u]),l=Math.min(l,d[u+1]),h=Math.max(h,d[u+1]);const f=o.width/2+lh+2;for(let u=Math.floor((a-f)/160);u<=Math.floor((c+f)/160);u++)for(let A=Math.floor((l-f)/160);A<=Math.floor((h+f)/160);A++){const m=i(u,A);let g=n.get(m);g||n.set(m,g=[]),g.push(o.i)}}const r=(o,a,c,l,h,d,f)=>{const u=a.pts,A=u.length/2;if(!a.hw){o.lineWidth=(a.width+2*c)*l,o.beginPath();for(let E=0;E<A;E++){const x=(u[2*E]-h)*l,I=(u[2*E+1]-d)*l;E?o.lineTo(x,I):o.moveTo(x,I)}o.stroke();return}const m=a.width/2,g=[],p=[],v=()=>{if(g.length>=4){o.beginPath(),o.moveTo(g[0],g[1]);for(let E=2;E<g.length;E+=2)o.lineTo(g[E],g[E+1]);for(let E=p.length-2;E>=0;E-=2)o.lineTo(p[E],p[E+1]);o.closePath(),o.fill()}g.length=0,p.length=0};for(let E=0;E<A;E++){const x=Math.max(0,E-1),I=Math.min(A-1,E+1);let _=u[2*I]-u[2*x],C=u[2*I+1]-u[2*x+1];const B=Math.hypot(_,C)||1;_/=B,C/=B;const y=a.hw[E]<m-.3;if(f&&y){v();continue}const M=(a.hw[E]+c)*l,S=(u[2*E]-h)*l,w=(u[2*E+1]-d)*l;g.push(S-C*M,w+_*M),p.push(S+C*M,w-_*M),(E===0||E===A-1)&&(o.beginPath(),o.arc(S,w,M,0,Math.PI*2),o.fill())}v()};return(o,a,c,l)=>{const h=document.createElement("canvas");h.width=h.height=l;const d=h.getContext("2d"),f=l/c;d.fillStyle="#000",d.fillRect(0,0,l,l),d.lineCap=d.lineJoin="round",d.globalCompositeOperation="lighter";const u=new Set,A=[];for(let g=Math.floor(o/160);g<=Math.floor((o+c)/160);g++)for(let p=Math.floor(a/160);p<=Math.floor((a+c)/160);p++)for(const v of n.get(i(g,p))||[])u.has(v)||(u.add(v),A.push(s.ways[v]));d.strokeStyle=d.fillStyle="#00ff00";for(const g of A)g.code>=2&&g.code<=6&&r(d,g,lh,f,o,a,!0);d.strokeStyle=d.fillStyle="#0000ff";for(const g of A)g.code===7&&r(d,g,0,f,o,a,!1);d.strokeStyle=d.fillStyle="#ff0000";for(const g of A)g.code!==7&&r(d,g,0,f,o,a,!1);const m=new ri(h);return m.flipY=!1,m.colorSpace=Sn,m.wrapS=m.wrapT=Qn,m.generateMipmaps=!0,m.minFilter=Nn,m.magFilter=An,m.anisotropy=l>=512?t:2,m}}const yu=new Set([1,2,3,4,5,6,7,9]);class dx{constructor(t,e){this.G=e,this.ways=[],this.nodes=[],this.grid=new Map,this.CELL=40,this.group=new Te,this.chunks=[],this.names=t.names,this.lamps=t.lamps,this.parts=t.parts??null;const n=new Map,i=(r,o)=>{const a=`${Math.round(r*2)},${Math.round(o*2)}`;let c=n.get(a);return c===void 0&&(c=this.nodes.length,n.set(a,c),this.nodes.push({id:c,x:r,z:o,ways:[]})),c};t.ways.forEach((r,o)=>{const a=r[5];let c=a;if(r[4]!==1&&!r[7]){c=[];for(let u=0;u+2<a.length;u+=2){const A=Math.hypot(a[u+2]-a[u],a[u+3]-a[u+1]),m=Math.max(1,Math.ceil(A/5));for(let g=0;g<m;g++)c.push(a[u]+(a[u+2]-a[u])*g/m,a[u+1]+(a[u+3]-a[u+1])*g/m)}c.push(a[a.length-2],a[a.length-1])}const l=new Float32Array(c),h=l.length/2,d=new Float32Array(h);for(let u=1;u<h;u++)d[u]=d[u-1]+Math.hypot(l[2*u]-l[2*u-2],l[2*u+1]-l[2*u-1]);const f={i:o,code:r[0],width:r[1],lanes:r[2],oneway:r[3]===1,bridge:r[4]===1,pts:l,ys:r[6]?new Float32Array(r[6]):null,hw:r[7]?new Float32Array(r[7]):null,len:d[h-1],cum:d,name:t.names[o],a:0,b:0};f.a=i(l[0],l[1]),f.b=i(l[2*h-2],l[2*h-1]),this.nodes[f.a].ways.push({w:o,end:0}),this.nodes[f.b].ways.push({w:o,end:1}),this.ways.push(f);for(let u=0;u<h-1;u++){const A=(l[2*u]+l[2*u+2])/2,m=(l[2*u+1]+l[2*u+3])/2,g=this.cellKey(A,m);let p=this.grid.get(g);p||this.grid.set(g,p=[]),p.push(o,u)}}),this.asphalt=new Ae({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),this.buildMeshes()}cellKey(t,e){return Math.floor(t/this.CELL)*100003+Math.floor(e/this.CELL)}halfAt(t,e,n=0){return t.hw?t.hw[e]+(t.hw[Math.min(e+1,t.hw.length-1)]-t.hw[e])*n:t.width/2}dirAt(t,e){const n=t.pts.length/2,i=e===0?1:-1;let r=e===0?0:n-1;const o=t.pts[2*r],a=t.pts[2*r+1];let c=0,l=0;for(;r+i>=0&&r+i<n&&Math.hypot(c,l)<8;)r+=i,c=t.pts[2*r]-o,l=t.pts[2*r+1]-a;const h=Math.hypot(c,l)||1;return[c/h,l/h]}yAt(t,e){return t.ys?t.ys[e]:this.G.H(t.pts[2*e],t.pts[2*e+1])}nearest(t,e,n=20,i,r){let o=null;const a=Math.ceil(n/this.CELL),c=Math.floor(t/this.CELL),l=Math.floor(e/this.CELL);for(let h=-a;h<=a;h++)for(let d=-a;d<=a;d++){const f=this.grid.get((c+h)*100003+(l+d));if(f)for(let u=0;u<f.length;u+=2){const A=this.ways[f[u]],m=f[u+1];if(i&&!i(A))continue;const g=A.pts[2*m],p=A.pts[2*m+1],v=A.pts[2*m+2]-g,E=A.pts[2*m+3]-p,x=v*v+E*E||1e-6,I=Math.max(0,Math.min(1,((t-g)*v+(e-p)*E)/x)),_=g+v*I,C=p+E*I;let B=Math.hypot(t-_,e-C);const y=this.yAt(A,m)*(1-I)+this.yAt(A,m+1)*I;if(!(r!==void 0&&Math.abs(y-r)>4)&&(r!==void 0&&(B+=Math.abs(y-r)*.5),B<n&&(!o||B<o.d))){const M=Math.sqrt(x);o={w:A,k:m,t:I,d:B,px:_,pz:C,y,dx:v/M,dz:E/M}}}}return o}deckAt(t,e,n){const i=this.nearest(t,e,14,r=>r.bridge,n);return!i||i.d>i.w.width/2+1.2?null:i.y}buildMeshes(){const e=new Map,n=(m,g)=>{const p=`${Math.floor(m/500)},${Math.floor(g/500)}`;let v=e.get(p);return v||e.set(p,v={road:[[],[]],walk:[[],[]],mark:[[],[]],deck:[[],[]]}),v};new Y,new Y("#b7aa9c");const i=new Y("#f2ead8");new Y("#f2ead8");const r=new Y("#8f877b"),o=new Y("#6f6a64"),a=(m,g,p,v,E,x)=>{m[0].push(...g,...p,...v,...p,...E,...v);for(let I=0;I<6;I++)m[1].push(x.r,x.g,x.b)},c=(m,g,p,v,E,x,I=0,_=1/0,C=0,B=0)=>{const y=m.width/2,M=m.pts.length/2,S=m.pts,w=D=>{const P=Math.max(0,D-1),Q=Math.min(M-1,D+1),F=S[2*Q]-S[2*P],G=S[2*Q+1]-S[2*P+1],N=Math.hypot(F,G)||1;return[-G/N,F/N]};for(let D=0;D<M-1;D++){const P=m.cum[D],Q=m.cum[D+1];if(Q<I||P>_||C>0&&Math.floor((P+Q)/2/C)%2===1)continue;const F=Math.max(0,(I-P)/(Q-P||1)),G=Math.min(1,(_-P)/(Q-P||1)),N=[S[2*D]+(S[2*D+2]-S[2*D])*F,S[2*D+1]+(S[2*D+3]-S[2*D+1])*F],H=[S[2*D]+(S[2*D+2]-S[2*D])*G,S[2*D+1]+(S[2*D+3]-S[2*D+1])*G],J=w(D),st=w(D+1),j=m.ys?this.yAt(m,D)*(1-F)+this.yAt(m,D+1)*F:null,rt=m.ys?this.yAt(m,D)*(1-G)+this.yAt(m,D+1)*G:null,W=(bt,Lt,Z,ht)=>{const L=bt[0]+Lt[0]*Z,_t=bt[1]+Lt[1]*Z;return[L,(ht??this.G.H(L,_t))+v,_t]},nt=n(N[0],N[1]);let ct=g,ut=g,tt=p,mt=p;if(m.hw&&B){const bt=m.hw[D]+(m.hw[D+1]-m.hw[D])*F,Lt=m.hw[D]+(m.hw[D+1]-m.hw[D])*G;if(B===1)ct*=bt/y,ut*=Lt/y,tt*=bt/y,mt*=Lt/y;else if(Math.min(bt,Lt)<y-.3)continue}a(nt[x],W(N,J,ct-tt/2,j),W(N,J,ct+tt/2,j),W(H,st,ut-mt/2,rt),W(H,st,ut+mt/2,rt),E)}},l=(m,g)=>{const[p,v]=this.dirAt(m,g);let E=0;for(const x of this.nodes[g===0?m.a:m.b].ways){const I=this.ways[x.w];if(I===m||I.code===7||I.code===8)continue;const[_,C]=this.dirAt(I,x.end);p*_+v*C<-.9||(E=Math.max(E,I.width/2+(I.code<=4||I.code===9?3.5:1.8)))}return E},h=new Y("#56575c");for(const m of this.ways){const g=m.width/2;if(m.bridge&&(c(m,0,m.width+1.6,.02,r,"deck"),this.bridgeSides(m,n,o),c(m,0,m.width,.06,h,"road")),m.code>6&&m.code!==9)continue;const p=l(m,0),v=m.len-l(m,1);if(v-p<4)continue;const E=m.bridge?.09:.06;if(!m.oneway&&m.lanes>=2&&m.width>=5.5&&c(m,0,.16,E,i,"mark",p,v,m.code<=3?0:4,1),m.code<=3&&(c(m,-(g-.3),.14,E,i,"mark",p,v,0,2),c(m,g-.3,.14,E,i,"mark",p,v,0,2)),m.lanes>=3||m.oneway&&m.lanes>=2){const x=m.width/m.lanes;for(let I=1;I<m.lanes;I++){const _=-g+I*x;Math.abs(_)<.3&&!m.oneway||c(m,_,.13,E,i,"mark",p,v,4,1)}}}const d=(m,g,p,v=!1)=>{if(!m[0].length)return null;const E=new ie;E.setAttribute("position",new Ht(m[0],3)),E.setAttribute("color",new Ht(m[1],3)),E.computeVertexNormals(),E.computeBoundingSphere();const x=new Gt(E,g);return x.renderOrder=p,x.receiveShadow=!0,x.castShadow=v,x.matrixAutoUpdate=!1,x},f=new Ae({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),u=new Ae({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),A=new Ae({vertexColors:!0,side:tn});this.roadMat=this.asphalt,this.markMat=u,this.walkMat=f;for(const[m,g]of e){const[p,v]=m.split(",").map(Number),E=new Te;E.name=`roads_${m}`;for(const x of[d(g.road,this.asphalt,2),d(g.mark,u,3),d(g.deck,A,0,!0)])x&&E.add(x);this.group.add(E),this.chunks.push({mesh:E,cx:(p+.5)*500,cz:(v+.5)*500})}}bridgeSides(t,e,n){const i=t.pts.length/2,r=t.pts,o=t.width/2+.8;for(let a=0;a<i-1;a++){const c=r[2*a+2]-r[2*a],l=r[2*a+3]-r[2*a+1],h=Math.hypot(c,l)||1,d=-l/h,f=c/h,u=this.yAt(t,a),A=this.yAt(t,a+1),m=e(r[2*a],r[2*a+1]).deck;for(const g of[-1,1]){const p=r[2*a]+d*o*g,v=r[2*a+1]+f*o*g,E=r[2*a+2]+d*o*g,x=r[2*a+3]+f*o*g,I=[[p,u-1,v],[E,A-1,x],[p,u+1,v],[E,A+1,x]];m[0].push(...I[0],...I[1],...I[2],...I[1],...I[3],...I[2]);for(let _=0;_<6;_++)m[1].push(n.r,n.g,n.b)}if(Math.floor(t.cum[a]/45)!==Math.floor(t.cum[a+1]/45)){const g=this.G.H(r[2*a],r[2*a+1]),p=u-1,v=Math.min(g,0)-3;if(p-v<2.5)continue;const E=1.4,x=r[2*a],I=r[2*a+1],_=[[-E,-E],[E,-E],[E,E],[-E,E]].map(([C,B])=>[x+d*C*(t.width/4)+c/h*B,I+f*C*(t.width/4)+l/h*B]);for(let C=0;C<4;C++){const B=_[C],y=_[(C+1)%4];m[0].push(B[0],v,B[1],y[0],v,y[1],B[0],p,B[1],y[0],v,y[1],y[0],p,y[1],B[0],p,B[1]);for(let M=0;M<6;M++)m[1].push(n.r*.9,n.g*.9,n.b*.9)}}}}update(t,e,n){for(const i of this.chunks)i.mesh.visible=Math.hypot(i.cx-t,i.cz-e)<n+360}isJunction(t){return t.ways.filter(e=>yu.has(this.ways[e.w].code)).length>=3}}class px{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(t){if(!this.workers[t]){const e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){const n=this.workersResolve[t];if(n&&n(e),this.queue.length){const{resolve:i,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=i,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{const i=this._getIdleWorker();i!==-1?(this._initWorker(i),this.workerStatus|=1<<i,this.workersResolve[i]=n,this.workers[i].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const gx=0,hh=2,mx=1,uh=2,xx=0,Ex=1,vx=10,Mx=0,Cu=9,wu=15,Iu=16,Su=22,bu=37,Bu=43,Tu=76,Ru=83,Du=97,Lu=100,Pu=103,Uu=109,Fu=165,Qu=166,zc=1000066e3;class _x{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}}class Hs{constructor(t,e,n,i){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=i,this._offset=0}_nextUint8(){const t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){const t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){const t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){const t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){const t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){const e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e){e===void 0&&(e=0);const n=this._offset;let i=0;for(;this._dataView.getUint8(this._offset)!==e&&i<t;)i++,this._offset++;return i<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,i)}}const Ke=[171,75,84,88,32,50,48,187,13,10,26,10];function Ah(s){return new TextDecoder().decode(s)}function yx(s){const t=new Uint8Array(s.buffer,s.byteOffset,Ke.length);if(t[0]!==Ke[0]||t[1]!==Ke[1]||t[2]!==Ke[2]||t[3]!==Ke[3]||t[4]!==Ke[4]||t[5]!==Ke[5]||t[6]!==Ke[6]||t[7]!==Ke[7]||t[8]!==Ke[8]||t[9]!==Ke[9]||t[10]!==Ke[10]||t[11]!==Ke[11])throw new Error("Missing KTX 2.0 identifier.");const e=new _x,n=17*Uint32Array.BYTES_PER_ELEMENT,i=new Hs(s,Ke.length,n,!0);e.vkFormat=i._nextUint32(),e.typeSize=i._nextUint32(),e.pixelWidth=i._nextUint32(),e.pixelHeight=i._nextUint32(),e.pixelDepth=i._nextUint32(),e.layerCount=i._nextUint32(),e.faceCount=i._nextUint32();const r=i._nextUint32();e.supercompressionScheme=i._nextUint32();const o=i._nextUint32(),a=i._nextUint32(),c=i._nextUint32(),l=i._nextUint32(),h=i._nextUint64(),d=i._nextUint64(),f=new Hs(s,Ke.length+n,3*r*8,!0);for(let G=0;G<r;G++)e.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+f._nextUint64(),f._nextUint64()),uncompressedByteLength:f._nextUint64()});const u=new Hs(s,o,a,!0),A={vendorId:u._skip(4)._nextUint16(),descriptorType:u._nextUint16(),versionNumber:u._nextUint16(),descriptorBlockSize:u._nextUint16(),colorModel:u._nextUint8(),colorPrimaries:u._nextUint8(),transferFunction:u._nextUint8(),flags:u._nextUint8(),texelBlockDimension:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],bytesPlane:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],samples:[]},m=(A.descriptorBlockSize/4-6)/4;for(let G=0;G<m;G++){const N={bitOffset:u._nextUint16(),bitLength:u._nextUint8(),channelType:u._nextUint8(),samplePosition:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&N.channelType?(N.sampleLower=u._nextInt32(),N.sampleUpper=u._nextInt32()):(N.sampleLower=u._nextUint32(),N.sampleUpper=u._nextUint32()),A.samples[G]=N}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(A);const g=new Hs(s,c,l,!0);for(;g._offset<l;){const G=g._nextUint32(),N=g._scan(G),H=Ah(N);if(e.keyValue[H]=g._nextUint8Array(G-N.byteLength-1),H.match(/^ktx/i)){const J=Ah(e.keyValue[H]);e.keyValue[H]=J.substring(0,J.lastIndexOf("\0"))}g._skip(G%4?4-G%4:0)}if(d<=0)return e;const p=new Hs(s,h,d,!0),v=p._nextUint16(),E=p._nextUint16(),x=p._nextUint32(),I=p._nextUint32(),_=p._nextUint32(),C=p._nextUint32(),B=[];for(let G=0;G<r;G++)B.push({imageFlags:p._nextUint32(),rgbSliceByteOffset:p._nextUint32(),rgbSliceByteLength:p._nextUint32(),alphaSliceByteOffset:p._nextUint32(),alphaSliceByteLength:p._nextUint32()});const y=h+p._offset,M=y+x,S=M+I,w=S+_,D=new Uint8Array(s.buffer,s.byteOffset+y,x),P=new Uint8Array(s.buffer,s.byteOffset+M,I),Q=new Uint8Array(s.buffer,s.byteOffset+S,_),F=new Uint8Array(s.buffer,s.byteOffset+w,C);return e.globalData={endpointCount:v,selectorCount:E,imageDescs:B,endpointsData:D,selectorsData:P,tablesData:Q,extendedData:F},e}let xa,Zn,fc;const Ea={env:{emscripten_notify_memory_growth:function(s){fc=new Uint8Array(Zn.exports.memory.buffer)}}};let Cx=class{init(){return xa||(xa=typeof fetch<"u"?fetch("data:application/wasm;base64,"+fh).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,Ea)).then(this._init):WebAssembly.instantiate(Buffer.from(fh,"base64"),Ea).then(this._init),xa)}_init(t){Zn=t.instance,Ea.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!Zn)throw new Error("ZSTDDecoder: Await .init() before decoding.");const n=t.byteLength,i=Zn.exports.malloc(n);fc.set(t,i),e=e||Number(Zn.exports.ZSTD_findDecompressedSize(i,n));const r=Zn.exports.malloc(e),o=Zn.exports.ZSTD_decompress(r,e,i,n),a=fc.slice(r,r+o);return Zn.exports.free(i),Zn.exports.free(r),a}};const fh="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",wx="display-p3",Ix="display-p3-linear",va=new WeakMap;let Ma=0,_a;class En extends Nc{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new px,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){const t=new pa(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);const e=t.loadAsync("basis_transcoder.js"),n=new pa(this.manager);n.setPath(this.transcoderPath),n.setResponseType("arraybuffer"),n.setWithCredentials(this.withCredentials);const i=n.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([e,i]).then(([r,o])=>{const a=En.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(En.EngineFormat),"let _EngineType = "+JSON.stringify(En.EngineType),"let _TranscoderFormat = "+JSON.stringify(En.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(En.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{const l=new Worker(this.workerSourceURL),h=this.transcoderBinary.slice(0);return l.postMessage({type:"init",config:this.workerConfig,transcoderBinary:h},[h]),l})}),Ma>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Ma++}return this.transcoderPending}load(t,e,n,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const r=new pa(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(t,o=>{this.parse(o,e,i)},n,i)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(va.has(t))return va.get(t).promise.then(e).catch(n);this._createTexture(t).then(i=>e?e(i):null).catch(n)}_createTextureFrom(t,e){const{type:n,error:i,data:{faces:r,width:o,height:a,format:c,type:l,dfdFlags:h}}=t;if(n==="error")return Promise.reject(i);let d;if(e.faceCount===6)d=new gm(r,c,l);else{const f=r[0].mipmaps;d=e.layerCount>1?new pm(f,o,a,e.layerCount,c,l):new Do(f,o,a,c,l)}return d.minFilter=r[0].mipmaps.length===1?An:Nn,d.magFilter=An,d.generateMipmaps=!1,d.needsUpdate=!0,d.colorSpace=Nu(e),d.premultiplyAlpha=!!(h&mx),d}async _createTexture(t,e={}){const n=yx(new Uint8Array(t)),i=n.vkFormat===zc&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===Mx||i&&!this.workerConfig.astcHDRSupported))return bx(n);const o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,n));return va.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Ma--,this}}En.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};En.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};En.EngineFormat={RGBAFormat:Ge,RGBA_ASTC_4x4_Format:sr,RGB_BPTC_UNSIGNED_Format:Ao,RGBA_BPTC_Format:Ks,RGBA_ETC2_EAC_Format:uo,RGBA_PVRTC_4BPPV1_Format:co,RGBA_S3TC_DXT5_Format:Js,RGB_ETC1_Format:lo,RGB_ETC2_Format:ho,RGB_PVRTC_4BPPV1_Format:ao,RGBA_S3TC_DXT1_Format:Ys};En.EngineType={UnsignedByteType:ze,HalfFloatType:Bn,FloatType:en};En.BasisWorker=function(){let s,t,e;const n=_EngineFormat,i=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(A){const m=A.data;switch(m.type){case"init":s=m.config,a(m.transcoderBinary);break;case"transcode":t.then(()=>{try{const{faces:g,buffers:p,width:v,height:E,hasAlpha:x,format:I,type:_,dfdFlags:C}=c(m.buffer);self.postMessage({type:"transcode",id:m.id,data:{faces:g,width:v,height:E,hasAlpha:x,format:I,type:_,dfdFlags:C}},p)}catch(g){console.error(g),self.postMessage({type:"error",id:m.id,error:g.message})}});break}});function a(A){t=new Promise(m=>{e={wasmBinary:A,onRuntimeInitialized:m},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(A){const m=new e.KTX2File(new Uint8Array(A));function g(){m.close(),m.delete()}if(!m.isValid())throw g(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let p;if(m.isUASTC())p=o.UASTC;else if(m.isETC1S())p=o.ETC1S;else if(m.isHDR())p=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const v=m.getWidth(),E=m.getHeight(),x=m.getLayers()||1,I=m.getLevels(),_=m.getFaces(),C=m.getHasAlpha(),B=m.getDFDFlags(),{transcoderFormat:y,engineFormat:M,engineType:S}=d(p,v,E,C);if(!v||!E||!I)throw g(),new Error("THREE.KTX2Loader:	Invalid texture");if(!m.startTranscoding())throw g(),new Error("THREE.KTX2Loader: .startTranscoding failed");const w=[],D=[];for(let P=0;P<_;P++){const Q=[];for(let F=0;F<I;F++){const G=[];let N,H;for(let st=0;st<x;st++){const j=m.getImageLevelInfo(F,st,P);P===0&&F===0&&st===0&&(j.origWidth%4!==0||j.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),I>1?(N=j.origWidth,H=j.origHeight):(N=j.width,H=j.height);let rt=new Uint8Array(m.getImageTranscodedSizeInBytes(F,st,0,y));const W=m.transcodeImage(rt,F,st,P,y,0,-1,-1);if(S===i.HalfFloatType&&(rt=new Uint16Array(rt.buffer,rt.byteOffset,rt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!W)throw g(),new Error("THREE.KTX2Loader: .transcodeImage failed.");G.push(rt)}const J=u(G);Q.push({data:J,width:N,height:H}),D.push(J.buffer)}w.push({mipmaps:Q,width:v,height:E,format:M,type:S})}return g(),{faces:w,buffers:D,width:v,height:E,hasAlpha:C,dfdFlags:B,format:M,type:S}}const l=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],h={[o.ETC1S]:l.filter(A=>A.basisFormat.includes(o.ETC1S)).sort((A,m)=>A.priorityUASTC-m.priorityUASTC),[o.UASTC]:l.filter(A=>A.basisFormat.includes(o.UASTC)).sort((A,m)=>A.priorityUASTC-m.priorityUASTC),[o.UASTC_HDR]:l.filter(A=>A.basisFormat.includes(o.UASTC_HDR)).sort((A,m)=>A.priorityHDR-m.priorityHDR)};function d(A,m,g,p){const v=h[A];for(let E=0;E<v.length;E++){const x=v[E];if(x.if&&!s[x.if]||!x.basisFormat.includes(A)||p&&x.transcoderFormat.length<2||x.needsPowerOfTwo&&!(f(m)&&f(g)))continue;const I=x.transcoderFormat[p?1:0],_=x.engineFormat[p?1:0],C=x.engineType[0];return{transcoderFormat:I,engineFormat:_,engineType:C}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function f(A){return A<=2?!0:(A&A-1)===0&&A!==0}function u(A){if(A.length===1)return A[0];let m=0;for(let v=0;v<A.length;v++){const E=A[v];m+=E.byteLength}const g=new Uint8Array(m);let p=0;for(let v=0;v<A.length;v++){const E=A[v];g.set(E,p),p+=E.byteLength}return g}};const Sx=new Set([Ge,Fi,mi]),ya={[Uu]:Ge,[Du]:Ge,[bu]:Ge,[Bu]:Ge,[Pu]:Fi,[Ru]:Fi,[Iu]:Fi,[Su]:Fi,[Lu]:mi,[Tu]:mi,[wu]:mi,[Cu]:mi,[zc]:sr,[Qu]:rr,[Fu]:rr},Ca={[Uu]:en,[Du]:Bn,[bu]:ze,[Bu]:ze,[Pu]:en,[Ru]:Bn,[Iu]:ze,[Su]:ze,[Lu]:en,[Tu]:Bn,[wu]:ze,[Cu]:ze,[zc]:Bn,[Qu]:ze,[Fu]:ze};async function bx(s){const{vkFormat:t}=s;if(ya[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let e;s.supercompressionScheme===hh&&(_a||(_a=new Promise(async r=>{const o=new Cx;await o.init(),r(o)})),e=await _a);const n=[];for(let r=0;r<s.levels.length;r++){const o=Math.max(1,s.pixelWidth>>r),a=Math.max(1,s.pixelHeight>>r),c=s.pixelDepth?Math.max(1,s.pixelDepth>>r):0,l=s.levels[r];let h;if(s.supercompressionScheme===gx)h=l.levelData;else if(s.supercompressionScheme===hh)h=e.decode(l.levelData,l.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let d;Ca[t]===en?d=new Float32Array(h.buffer,h.byteOffset,h.byteLength/Float32Array.BYTES_PER_ELEMENT):Ca[t]===Bn?d=new Uint16Array(h.buffer,h.byteOffset,h.byteLength/Uint16Array.BYTES_PER_ELEMENT):d=h,n.push({data:d,width:o,height:a,depth:c})}let i;if(Sx.has(ya[t]))i=s.pixelDepth===0?new Rc(n[0].data,s.pixelWidth,s.pixelHeight):new Kh(n[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");i=new Do(n,s.pixelWidth,s.pixelHeight)}return i.mipmaps=n,i.type=Ca[t],i.format=ya[t],i.colorSpace=Nu(s),i.needsUpdate=!0,Promise.resolve(i)}function Nu(s){const t=s.dataFormatDescriptor[0];return t.colorPrimaries===Ex?t.transferFunction===uh?Pe:Hi:t.colorPrimaries===vx?t.transferFunction===uh?wx:Ix:(t.colorPrimaries===xx||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Sn)}function Bx(s){return new Worker(""+new URL("buildings.worker-kZxW6ium.js",import.meta.url).href,{type:"module",name:s?.name})}const ku=new Ic(new Uint8Array([128,128,128,255]),1,1,1);ku.needsUpdate=!0;const dh=[0,.55,0,.45,.4,.55,.3,.15,.35,.1,.45],ni={uNight:{value:0},uWet:{value:0},uTex:{value:0},uSignDir:{value:1},tSign:{value:null},tArr:{value:ku},uMean:{value:dh.map(()=>new U(.5,.5,.5))},uHue:{value:dh}};async function Tx(s,t,e){try{const n=await(await fetch(`${s}tex/tex.json`)).json(),i=new En().setTranscoderPath(`${s}basis/`).detectSupport(t),r=await i.loadAsync(`${s}tex/walls_${e?512:1024}.ktx2`);return r.wrapS=r.wrapT=ys,r.anisotropy=e?2:4,r.colorSpace=Pe,r.needsUpdate=!0,i.dispose(),ni.uMean.value=n.means.map(o=>new U(o[0],o[1],o[2])),ni.tArr.value=r,ni.uTex.value=1,!0}catch(n){return console.warn("cephe dokuları yüklenemedi, düz renk kullanılıyor",n),!1}}const Rx=`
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
}`,Dx=["BAKKAL","ECZANE","KAFE","LOKANTA","BERBER","FIRIN","MARKET","KUAFÖR","ÇAY EVİ","KİTABEVİ","TERZİ","MANAV","KASAP","BÜFE","HALI KİLİM","ANTİKA","DÖNERCİ","TATLICI","ÇİÇEKÇİ","KIRTASİYE","NALBUR","KUYUMCU","BÖREKÇİ","PASTANE","TUHAFİYE","ÇANTACI","AYAKKABI","OPTİK","EMLAK","KEBAP","BALIKÇI","SAATÇİ"];function Lx(s){const t=s?256:512,e=s?32:64,n=document.createElement("canvas");n.width=t,n.height=e*32;const i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,n.width,n.height),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",Dx.forEach((o,a)=>{i.font=`bold ${e*(a%3===0?.66:.6)}px ${a%4===1?'Georgia, "Times New Roman", serif':'system-ui, "Segoe UI", Arial, sans-serif'}`,i.fillText(o,t/2,a*e+e*.54,t*.6)});const r=new ri(n);return r.wrapS=r.wrapT=Qn,r.anisotropy=4,r.generateMipmaps=!0,r.minFilter=Nn,r}function Px(){const s=new Ae({vertexColors:!0});return ni.tSign.value||(ni.tSign.value=Lx(matchMedia("(pointer: coarse)").matches)),s.onBeforeCompile=t=>{Object.assign(t.uniforms,ni),t.vertexShader=`attribute vec4 wa;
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
totalEmissiveRadiance += gEmis;`)},s}class Ux{constructor(t,e,n,i,r,o){this.CH=i,this.group=new Te,this.mat=Px(),this.slots=new Map,this.reqId=0,this.inflight=0,this.colliders=new Map,this.onCollidersChanged=null,this.chunks=e.map((a,c)=>({ci:c,cx:(a[0]+.5)*i,cz:(a[1]+.5)*i})),this.w=new Bx,this.w.postMessage({type:"init",buf:t,index:e,look:n,grid:r?.grid,gh:r?.gh,zones:o}),this.w.onmessage=a=>this.done(a.data),this.group.name="buildings"}done(t){this.inflight--;const e=this.slots.get(t.chunk);if(!e||e.pending!==t.id)return;e.pending=void 0,e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose());const n=new ie;n.setAttribute("position",new re(t.pos,3)),n.setAttribute("normal",new re(t.nor,3)),n.setAttribute("color",new re(t.col,3)),n.setAttribute("wa",new re(t.wa,4)),n.setAttribute("wb",new re(t.wb,4)),n.computeBoundingSphere();const i=new Gt(n,this.mat);i.matrixAutoUpdate=!1,i.castShadow=t.lod<2,i.receiveShadow=!0,this.group.add(i),e.mesh=i,e.lod=t.lod,t.lod<2&&(this.colliders.set(t.chunk,t.seg),this.onCollidersChanged?.())}update(t,e,n,i,r=0){const o=[];for(const c of this.chunks){const l=Math.max(0,Math.hypot(c.cx-t,c.cz-e)-this.CH*.71);l<i&&o.push([c.ci,l<r?0:l<n?1:2,l])}const a=new Set(o.map(c=>c[0]));for(const[c,l]of this.slots)a.has(c)||(l.mesh&&(this.group.remove(l.mesh),l.mesh.geometry.dispose()),this.slots.delete(c),this.colliders.delete(c)&&this.onCollidersChanged?.());o.sort((c,l)=>c[2]-l[2]);for(const[c,l]of o){if(this.inflight>=3)break;let h=this.slots.get(c);h&&(h.pending!==void 0?h.lod===l:h.lod===l&&h.mesh)||(h||(h={lod:l},this.slots.set(c,h)),h.lod=l,h.pending=++this.reqId,this.inflight++,l===2&&this.colliders.delete(c)&&this.onCollidersChanged?.(),this.w.postMessage({type:"build",id:h.pending,chunk:c,lod:l}))}}get busy(){return this.inflight>0}}function fe(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new ie;let l=0;for(let h=0;h<s.length;++h){const d=s[h];let f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in d.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(d.attributes[u]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in d.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(d.morphAttributes[u])}if(t){let u;if(e)u=d.index.count;else if(d.attributes.position!==void 0)u=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,u,h),l+=u}}if(e){let h=0;const d=[];for(let f=0;f<s.length;++f){const u=s[f].index;for(let A=0;A<u.count;++A)d.push(u.getX(A)+h);h+=s[f].attributes.position.count}c.setIndex(d)}for(const h in r){const d=ph(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<d;++f){const u=[];for(let m=0;m<o[h].length;++m)u.push(o[h][m][f]);const A=ph(u);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(A)}}return c}function ph(s){let t,e,n,i=-1,r=0;for(let l=0;l<s.length;++l){const h=s[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=h.gpuType),i!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new re(o,e,n);let c=0;for(let l=0;l<s.length;++l){const h=s[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let f=0,u=h.count;f<u;f++)for(let A=0;A<e;A++){const m=h.getComponent(f,A);a.setComponent(f+d,A,m)}}else o.set(h.array,c);c+=h.count*e}return i!==void 0&&(a.gpuType=i),a}function Eo(s,t){s=s.toNonIndexed();const e=new Y(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new re(i,3)),s}const gh=["#7d9a3c","#6c8c36","#8aa53e","#5d8733","#9aa33e","#b9a23a","#c98e30","#b5672c","#86a046","#6f9440","#a8b04a","#c7742b"].map(s=>new Y(s)),zu={uNight:{value:0}};function vo(s=!0){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32),i=s?"255,190,110":"255,245,220";n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},0.45)`),n.addColorStop(1,`rgba(${i},0)`),e.fillStyle=n,e.fillRect(0,0,64,64);const r=new ri(t);return r.colorSpace=Pe,r}function mh(s){const t=[],e=(r,o,a)=>{const c=Math.sin(r*12.9898+o*78.233+a*37.719)*43758.5453;return c-Math.floor(c)},n=s?[[0,5.3,0,2.5],[1.5,4.7,.6,1.8],[-1.3,4.9,-.7,1.9],[.2,6.6,-.4,1.9],[-.4,4.6,1.5,1.6]]:[[0,5.2,0,2.8],[.9,6.3,.3,1.9]];for(const[r,o,a,c]of n){const l=new xs(c,s?1:0).toNonIndexed();l.deleteAttribute("uv");const h=l.attributes.position,d=l.attributes.normal,f=new Float32Array(h.count*3);for(let u=0;u<h.count;u++){let A=h.getX(u),m=h.getY(u)*.9,g=h.getZ(u);const p=1+(e(Math.round(A*20),Math.round(m*20),Math.round(g*20))-.5)*(s?.3:.16);A*=p,m*=p,g*=p,h.setXYZ(u,A+r,m+o,g+a);const v=Math.hypot(A,m,g)||1,E=A+r,x=m+o-5.2,I=g+a,_=Math.hypot(E,x,I)||1,C=A/v*.55+E/_*.45,B=m/v*.55+x/_*.45,y=g/v*.55+I/_*.45,M=Math.hypot(C,B,y)||1;d.setXYZ(u,C/M,B/M,y/M);const S=.55+.45*Math.min(1,Math.max(0,(m+o-3.2)/4.2))+(e(u,r,c)-.5)*.1;f[u*3]=f[u*3+1]=f[u*3+2]=S}l.setAttribute("color",new re(f,3)),t.push(l)}const i=r=>{const o=Eo(r,"#3a2d25");return o.deleteAttribute("uv"),o};return t.push(i(new ne(.16,.3,3.6,s?7:5).translate(0,1.8,0))),s&&(t.push(i(new ne(.07,.13,2.2,5).translate(0,1.1,0).rotateZ(-.7).translate(.1,2.9,0))),t.push(i(new ne(.07,.12,2,5).translate(0,1,0).rotateZ(.75).rotateY(1.9).translate(-.1,3.1,0)))),fe(t)}function Fx(){const s=[[.02,1],[.6,1.7],[.85,3.6],[.74,6.2],[.42,8.4],[.02,9.8]].map(([o,a])=>new At(o,a)),t=new dr(s,8).toNonIndexed();t.deleteAttribute("uv");const e=t.attributes.position,n=new Float32Array(e.count*3),i=new Y("#33502f");for(let o=0;o<e.count;o++){const a=.7+.45*(e.getY(o)/9.8);n[o*3]=i.r*a,n[o*3+1]=i.g*a,n[o*3+2]=i.b*a}t.setAttribute("color",new re(n,3));const r=Eo(new ne(.12,.18,1.3,5).translate(0,.65,0),"#4a3a2e");return r.deleteAttribute("uv"),fe([t,r])}class Qx{constructor(t,e,n,i,r,o=[]){this.lamps=e,this.G=n,this.maxTrees=i,this.maxLamps=r,this.group=new Te,this.nearCap=260,this.last=new At(1e9,1e9),this.cgrid=null;const a=new DataView(t);this.nTrees=t.byteLength/10,this.trees=new Float32Array(this.nTrees*4);for(let f=0;f<this.nTrees;f++)this.trees[f*4]=a.getFloat32(f*10,!0),this.trees[f*4+1]=a.getFloat32(f*10+4,!0),this.trees[f*4+2]=a.getUint8(f*10+8)/100,this.trees[f*4+3]=a.getUint8(f*10+9);const c=new Ae({vertexColors:!0});this.treeMesh=new ae(mh(0),c,i),this.treeNear=new ae(mh(1),c,this.nearCap),this.pineMesh=new ae(Fx(),c,Math.ceil(i/3));const l=Eo(new ne(.07,.1,7,5).translate(0,3.5,0),"#3b3d40"),h=Eo(new se(1.4,.08,.08).translate(.7,7,0),"#3b3d40");this.lampMesh=new ae(fe([l,h]),c,r);const d=new Ae({color:"#d8d4c8",emissive:"#ffcf86",emissiveIntensity:0});d.onBeforeCompile=f=>{f.uniforms.uNight=zu.uNight,f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance = vec3(1.0, 0.82, 0.55) * uNight * 2.2;`)},this.bulbMesh=new ae(new se(.5,.15,.3).translate(1.3,6.9,0),d,r),this.poolMat=new Ye({map:vo(),transparent:!0,blending:vs,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12,fog:!0}),this.poolMesh=new ae(new on(16,16).rotateX(-Math.PI/2),this.poolMat,r),this.poolMesh.renderOrder=4,this.group.add(this.poolMesh),this.poolMesh.count=0,this.poolMesh.frustumCulled=!1;{const f=[];for(const m of e){const g=m[2]??0;f.push(m[0]+Math.cos(g)*1.3,n.H(m[0],m[1])+6.85,m[1]-Math.sin(g)*1.3)}f.push(...o);const u=new ie;u.setAttribute("position",new Ht(f,3)),this.cityMat=new Ro({map:vo(),size:4.2,sizeAttenuation:!0,transparent:!0,opacity:0,blending:vs,depthWrite:!1,fog:!1});const A=new Dc(u,this.cityMat);A.frustumCulled=!1,A.renderOrder=5,A.visible=!1,this.group.add(A),this.cityPts=A}for(const f of[this.treeMesh,this.treeNear,this.pineMesh,this.lampMesh,this.bulbMesh])f.count=0,f.castShadow=f!==this.bulbMesh,f.frustumCulled=!1,this.group.add(f)}query(t,e,n){if(!this.cgrid){this.cgrid=new Map;const o=(a,c,l)=>{const h=Math.floor(a/10)*100003+Math.floor(c/10);let d=this.cgrid.get(h);d||this.cgrid.set(h,d=[]),d.push(l)};for(let a=0;a<this.nTrees;a++)o(this.trees[a*4],this.trees[a*4+1],a);this.lamps.forEach((a,c)=>o(a[0],a[1],-(c+1)))}const i=Math.floor(t/10),r=Math.floor(e/10);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=this.cgrid.get((i+o)*100003+r+a);if(c)for(const l of c)if(l>=0){const h=this.trees[l*4],d=this.trees[l*4+1];Math.abs(h-t)<7&&Math.abs(d-e)<7&&n.push({x:h,z:d,r:.26*Math.max(.6,Math.min(1.6,this.trees[l*4+2]||1)),solid:!0,slow:0,dmg:0})}else{const h=this.lamps[-l-1];Math.abs(h[0]-t)<7&&Math.abs(h[1]-e)<7&&n.push({x:h[0],z:h[1],r:.14,solid:!0,slow:0,dmg:0})}}}night(t){this.poolMat.opacity=t*.6,this.poolMesh.visible=t>.05,this.cityMat.opacity=t,this.cityPts.visible=t>.05}update(t,e,n,i){if(this.last.distanceTo(new At(t,e))<60)return;this.last.set(t,e);const r=new jt,o=new Je,a=new U,c=new U,l=new U(0,1,0);let h=0,d=0,f=0;const u=this.trees,A=22500,m=n*n,g=[];for(let x=0;x<this.nTrees;x++){if(u[x*4+3]%3===2)continue;const I=u[x*4]-t,_=u[x*4+1]-e,C=I*I+_*_;C<A&&g.push(C)}g.sort((x,I)=>x-I);const p=g.length>this.nearCap?g[this.nearCap-1]:A;for(let x=0;x<this.nTrees;x++){const I=u[x*4],_=u[x*4+1],C=I-t,B=_-e;if(C*C+B*B>m)continue;const y=Math.max(.6,Math.min(1.6,u[x*4+2]||1)),M=u[x*4+3]%3===2;o.setFromAxisAngle(l,x*2.399%6.283),a.setScalar(y),c.set(I,this.G.H(I,_)-.2,_),r.compose(c,o,a);const S=gh[(x*7+(x>>3))%gh.length];M?d<this.pineMesh.instanceMatrix.count&&this.pineMesh.setMatrixAt(d++,r):C*C+B*B<=p&&f<this.nearCap?(this.treeNear.setColorAt(f,S),this.treeNear.setMatrixAt(f++,r)):h<this.treeMesh.instanceMatrix.count&&(this.treeMesh.setColorAt(h,S),this.treeMesh.setMatrixAt(h++,r))}this.treeMesh.count=h,this.pineMesh.count=d,this.treeNear.count=f,this.treeNear.instanceMatrix.needsUpdate=!0,this.treeNear.instanceColor&&(this.treeNear.instanceColor.needsUpdate=!0);let v=0;const E=i*i;for(const x of this.lamps){const I=x[0]-t,_=x[1]-e;if(I*I+_*_>E||v>=this.maxLamps)continue;o.setFromAxisAngle(l,x[2]??0),a.setScalar(1),c.set(x[0],this.G.H(x[0],x[1])-.1,x[1]),r.compose(c,o,a),this.lampMesh.setMatrixAt(v,r),this.bulbMesh.setMatrixAt(v,r);const C=x[0]+Math.cos(x[2]??0)*1.6,B=x[1]-Math.sin(x[2]??0)*1.6;c.set(C,this.G.H(C,B)+.25,B),r.compose(c,o,a),this.poolMesh.setMatrixAt(v,r),v++}this.lampMesh.count=this.bulbMesh.count=this.poolMesh.count=v,this.poolMesh.instanceMatrix.needsUpdate=!0;for(const x of[this.treeMesh,this.pineMesh,this.lampMesh,this.bulbMesh])x.instanceMatrix.needsUpdate=!0;this.treeMesh.instanceColor&&(this.treeMesh.instanceColor.needsUpdate=!0)}}const Oc={value:0},Nx={acik:"Açık",bulutlu:"Bulutlu",yagmur:"Yağmur",sis:"Sis"},hs=s=>new Y(s),us={day:{top:hs("#b9b6d6"),hor:hs("#efc2a8")},set:{top:hs("#a99cc4"),hor:hs("#f0946a")},night:{top:hs("#060a1c"),hor:hs("#1b2346")}};class kx{constructor(t,e,n,i){if(this.scene=t,this.shadows=e,this.farFog=n,this.hour=14,this.timeScale=1/300,this.weather="acik",this.night=0,this.wet=0,this.rainAmt=0,this.fogAmt=0,this.sunDir=new U,this.snapV=new U,this.snapR=new U,this.snapU=new U,this.fog=new Tc(14082794,200,n),t.fog=this.fog,this.hemi=new tx(14674160,9076070,1.2),t.add(this.hemi),this.sun=new ox(16773596,2.4),e){this.sun.castShadow=!0;const l=this.sun.shadow;l.mapSize.set(i?1024:2048,i?1024:2048);const h=l.camera;h.left=-90,h.right=90,h.top=90,h.bottom=-90,h.near=1,h.far=600,l.bias=-.0015,l.normalBias=.9}t.add(this.sun,this.sun.target),this.skyMat=new zn({side:Xe,depthWrite:!1,fog:!1,uniforms:{top:{value:new Y},hor:{value:new Y},sunDir:{value:new U},moonDir:{value:new U(.42,.6,.68).normalize()},night:{value:0},cloud:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 moonDir; uniform float night; uniform float cloud; varying vec3 vD;
        void main(){ float h = clamp(vD.y, -0.1, 1.0); vec3 c = mix(hor, top, smoothstep(0.0, 0.6, h));
          float s = max(dot(normalize(vD), sunDir), 0.0); c += vec3(1.0, 0.85, 0.6) * (pow(s, 600.0) * 3.0 + pow(s, 12.0) * 0.25) * (1.0 - night) * (1.0 - cloud * 0.85);
          c = mix(c, vec3(dot(c, vec3(0.33))) * 0.95, cloud * 0.55);
          float mo = max(dot(normalize(vD), moonDir), 0.0); // ay: parlak teker + hale
          c += vec3(0.86, 0.9, 1.0) * (smoothstep(0.99955, 0.9997, mo) * 1.6 + pow(mo, 500.0) * 0.35 + pow(mo, 30.0) * 0.06) * night * (1.0 - cloud * 0.8);
          c += vec3(0.5, 0.3, 0.14) * night * 0.5 * exp(-max(vD.y, 0.0) * 8.0); // ufukta şehir ışığı
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}),this.sky=new Gt(new we(5e3,24,12),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky);const r=[];for(let l=0;l<900;l++){const h=Math.random()*2-1,d=Math.random()*Math.PI*2,f=Math.sqrt(1-h*h);h<.05||r.push(f*Math.cos(d)*4500,Math.abs(h)*4500,f*Math.sin(d)*4500)}const o=new ie;o.setAttribute("position",new Ht(r,3)),this.stars=new Dc(o,new Ro({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),this.stars.frustumCulled=!1,t.add(this.stars);const a=new zn({transparent:!0,depthWrite:!1,fog:!1,uniforms:{t:{value:0},amt:{value:.25},col:{value:new Y(1,1,1)}},vertexShader:"varying vec2 vU; varying float vF; void main(){ vU = position.xz; vec4 w = modelMatrix * vec4(position,1.0); vF = 1.0 - smoothstep(1500.0, 4000.0, length(position.xz)); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float t; uniform float amt; uniform vec3 col; varying vec2 vU; varying float vF;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        void main(){ vec2 p = vU * 0.0012 + vec2(t * 0.004, t * 0.002); float v = n(p)*0.5 + n(p*2.1)*0.3 + n(p*4.3)*0.2; float a = smoothstep(1.0 - amt, 1.0 - amt + 0.25, v) * vF; gl_FragColor = vec4(col, a * 0.9);
          #include <colorspace_fragment>
        }`});this.clouds=new Gt(new on(9e3,9e3).rotateX(-Math.PI/2),a),this.clouds.position.y=600,this.clouds.frustumCulled=!1,this.clouds.renderOrder=-5,t.add(this.clouds),this.rainN=i?700:1800,this.rainPos=new Float32Array(this.rainN*6);for(let l=0;l<this.rainN;l++)this.respawnDrop(l,new U,!0);const c=new ie;c.setAttribute("position",new re(this.rainPos,3)),this.rain=new dm(c,new Au({color:11187392,transparent:!0,opacity:.45,fog:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,t.add(this.rain)}respawnDrop(t,e,n){const i=e.x+(Math.random()-.5)*70,r=e.z+(Math.random()-.5)*70,o=e.y+(n?Math.random()*40-10:30),a=this.rainPos;a[t*6]=i,a[t*6+1]=o,a[t*6+2]=r,a[t*6+3]=i+.08,a[t*6+4]=o-.9,a[t*6+5]=r+.05}setWeather(t){this.weather=t}update(t,e,n){this.hour=(this.hour+t*this.timeScale)%24;const i=this.hour,r=sn.clamp((i-7.2)/11.6,0,1),o=sn.degToRad(Math.max(2,50*Math.sin(Math.PI*r))),a=sn.degToRad(105+150*r);this.sunDir.set(Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)).normalize();const c=1-Math.min(1,Math.sin(o)/.5);this.night=Math.max(sn.smoothstep(i,18.2,19.6),1-sn.smoothstep(i,5.8,7.2));const l=c*(1-this.night),h={acik:[0,0,.18],bulutlu:[0,.15,.7],yagmur:[1,.25,.9],sis:[0,1,.5]}[this.weather],d=Math.min(1,t*.4);this.rainAmt+=(h[0]-this.rainAmt)*d,this.fogAmt+=(h[1]-this.fogAmt)*d;const f=this.weather==="acik"?.18:this.weather==="sis"?.5:this.weather==="bulutlu"?.7:.9,u=this.clouds.material;u.uniforms.amt.value+=(f-u.uniforms.amt.value)*d,u.uniforms.t.value+=t;const A=u.uniforms.amt.value;this.wet+=((this.weather==="yagmur"?1:0)-this.wet)*Math.min(1,t*(this.weather==="yagmur"?.15:.03));const m=us.day.top.clone().lerp(us.set.top,l*.7).lerp(us.night.top,this.night),g=us.day.hor.clone().lerp(us.set.hor,l*.8).lerp(us.night.hor,this.night),p=new Y(10134443).multiplyScalar(1-this.night*.85);m.lerp(p,Math.max(0,A-.2)*.7),g.lerp(p.clone().multiplyScalar(1.1),Math.max(0,A-.2)*.6),this.fogAmt>.01&&(g.lerp(new Y(12896459).multiplyScalar(1-this.night*.8),this.fogAmt*.8),m.lerp(g,this.fogAmt*.6)),this.skyMat.uniforms.top.value.copy(m),this.skyMat.uniforms.hor.value.copy(g),this.skyMat.uniforms.sunDir.value.copy(this.sunDir),this.skyMat.uniforms.night.value=this.night,this.skyMat.uniforms.cloud.value=Math.max(0,A-.2),u.uniforms.col.value.copy(g).lerp(new Y(1,1,1),.5*(1-this.night)).multiplyScalar(1-A*.25),this.fog.color.set("#a49ca2").lerp(new Y("#e0a07f"),c*.6*(1-this.night)).lerp(new Y("#252c48"),this.night).lerp(g,Math.max(this.fogAmt,Math.max(0,A-.4))),this.fog.near=sn.lerp(60,15,this.fogAmt)*(1-this.rainAmt*.4),this.fog.far=sn.lerp(this.farFog,260,this.fogAmt)*(1-this.rainAmt*.35),this.stars.material.opacity=this.night*(1-A);const v=1-Math.max(0,A-.3)*.75,E=this.night;this.sun.color.set("#ffcf90").lerp(new Y("#ff9a50"),c*.55),this.sun.intensity=(5.5-c*1.6)*(1-.8*E)*v,this.hemi.color.set("#b0a8b8").lerp(new Y("#d0a585"),c*.6).lerp(new Y("#5565a0"),E),this.hemi.groundColor.set("#7a6a5c").lerp(new Y("#9a7458"),c*.6).lerp(new Y("#2c3454"),E),this.hemi.intensity=(1.12+c*.15)*(1-.15*E)*(1+(1-v)*.5),E>.5&&this.sun.color.lerp(new Y("#8fa6d8"),(E-.5)*2);const x=this.sunDir.clone().lerp(this.skyMat.uniforms.moonDir.value,sn.smoothstep(E,.35,.9)).normalize(),I=this.snapV.copy(n);if(this.shadows){const _=180/this.sun.shadow.mapSize.x,C=this.snapR.set(x.z,0,-x.x).normalize(),B=this.snapU.crossVectors(x,C).normalize(),y=I.dot(C),M=I.dot(B),S=I.dot(x);I.set(0,0,0).addScaledVector(C,Math.round(y/_)*_).addScaledVector(B,Math.round(M/_)*_).addScaledVector(x,S)}if(this.sun.position.copy(I).addScaledVector(x,300),this.sun.target.position.copy(I),this.sky.position.copy(e),this.stars.position.copy(e),this.clouds.position.set(e.x,600,e.z),ni.uNight.value=sn.smoothstep(this.night+(this.weather==="yagmur"||this.weather==="sis"?.15:0),.25,.8),ni.uWet.value=this.wet,zu.uNight.value=Oc.value=ni.uNight.value,this.rain.visible=this.rainAmt>.05,this.rain.visible){const _=this.rainPos,C=t*26,B=Math.floor(this.rainN*this.rainAmt);for(let y=0;y<this.rainN;y++){if(y>=B){_[y*6+1]=_[y*6+4]=-999;continue}_[y*6+1]-=C,_[y*6+4]-=C,_[y*6]+=t*1.5,_[y*6+3]+=t*1.5,(_[y*6+1]<e.y-15||Math.abs(_[y*6]-e.x)>40||Math.abs(_[y*6+2]-e.z)>40)&&this.respawnDrop(y,e,_[y*6+1]<-900)}this.rain.geometry.attributes.position.needsUpdate=!0}}hourText(){const t=Math.floor(this.hour),e=Math.floor((this.hour-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}}class zx{constructor(t,e,n,i,r,o){this.wheelEl=t,this.c={throttle:0,brake:0,steer:0,handbrake:!1,horn:!1},this.keys=new Set,this.touchSteer=0,this.steerId=null,this.steerX0=0,this.gas=!1,this.brk=!1,this.hb=!1,this.hornT=!1,this.touch=!1,this.kSteer=0,this.tSm=0,this.onKey=null,addEventListener("keydown",h=>{if(["INPUT","TEXTAREA"].includes(h.target?.tagName))return;const d=h.key.toLowerCase();this.keys.has(d)||this.onKey?.(d),this.keys.add(d),["arrowup","arrowdown","arrowleft","arrowright"," "].includes(d)&&h.preventDefault()}),addEventListener("keyup",h=>this.keys.delete(h.key.toLowerCase())),addEventListener("blur",()=>this.keys.clear());const a=()=>Math.min(innerWidth*.22,130);e.addEventListener("pointerdown",h=>{this.touch=!0,this.steerId=h.pointerId,this.steerX0=h.clientX,e.setPointerCapture(h.pointerId),this.touchSteer=0,h.preventDefault()}),e.addEventListener("pointermove",h=>{h.pointerId===this.steerId&&(this.touchSteer=Math.max(-1,Math.min(1,(h.clientX-this.steerX0)/a())))});const c=h=>{h.pointerId===this.steerId&&(this.steerId=null,this.touchSteer=0)};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c);const l=(h,d)=>{h.addEventListener("pointerdown",u=>{this.touch=!0,d(!0),h.classList.add("on"),h.setPointerCapture(u.pointerId),u.preventDefault()});const f=()=>{d(!1),h.classList.remove("on")};h.addEventListener("pointerup",f),h.addEventListener("pointercancel",f),h.addEventListener("lostpointercapture",f)};l(n,h=>this.gas=h),l(i,h=>this.brk=h),l(r,h=>this.hb=h),l(o,h=>this.hornT=h)}has(...t){return t.some(e=>this.keys.has(e))}update(t){const e=this.c,n=(this.has("d","arrowright")?1:0)-(this.has("a","arrowleft")?1:0);n!==0?this.kSteer+=(n-this.kSteer)*Math.min(1,t*(n*this.kSteer<0?12:8)):this.kSteer+=(0-this.kSteer)*Math.min(1,t*12);const i=Math.sign(this.touchSteer)*Math.pow(Math.abs(this.touchSteer),1.35);this.tSm+=(i-this.tSm)*Math.min(1,t*16);let r=this.steerId!==null?this.tSm:this.kSteer;this.steerId===null&&(this.tSm=0);let o=this.has("w","arrowup")||this.gas?1:0,a=this.has("s","arrowdown")||this.brk?1:0,c=this.has(" ")||this.hb;const l=navigator.getGamepads?[...navigator.getGamepads()].find(h=>h):null;if(l){const h=l.axes[0]??0;Math.abs(h)>.12&&(r=h),o=Math.max(o,l.buttons[7]?.value??0),a=Math.max(a,l.buttons[6]?.value??0),c=c||!!l.buttons[0]?.pressed}e.steer=r,e.throttle=o,e.brake=a,e.handbrake=c,e.horn=this.has("h")||this.hornT,this.wheelEl.style.transform=`rotate(${r*120}deg)`}}const Ox="drv2_notes",dc="notes";function Gx(){return new Promise((s,t)=>{const e=indexedDB.open(Ox,1);e.onupgradeneeded=()=>e.result.createObjectStore(dc,{keyPath:"id"}),e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error)})}async function so(s,t){const e=await Gx();return new Promise((n,i)=>{const r=e.transaction(dc,s),o=t(r.objectStore(dc));o.onsuccess=()=>n(o.result),o.onerror=()=>i(o.error)})}const xh=()=>so("readonly",s=>s.getAll()).catch(()=>[]),pi=s=>s.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),xi=s=>String(s).padStart(2,"0"),wa=(s=new Date)=>`${s.getFullYear()}-${xi(s.getMonth()+1)}-${xi(s.getDate())} ${xi(s.getHours())}:${xi(s.getMinutes())}`;class Hx{constructor(t,e,n){this.grab=t,this.info=e,this.toast=n,this.count=0,this.pending=null,this.open=!1;const i=document.getElementById("top");this.btn=document.createElement("button"),this.btn.id="b-note",this.btn.type="button",this.btn.title="Not al: o anın ekran görüntüsü + konum (N). Basılı tut: notlar",this.btn.innerHTML='📝<span id="note-n"></span>',i.insertBefore(this.btn,i.firstChild.nextSibling);let r=0;this.btn.addEventListener("pointerdown",()=>{r=window.setTimeout(()=>{r=-1,this.showList()},550)}),this.btn.addEventListener("pointerup",()=>{r>0&&(clearTimeout(r),this.take()),r=0}),this.btn.addEventListener("pointerleave",()=>{r>0&&clearTimeout(r),r=0}),this.btn.addEventListener("contextmenu",o=>{o.preventDefault()}),this.el=document.createElement("div"),this.el.id="notes",this.el.hidden=!0,document.body.appendChild(this.el);for(const o of["keydown","keyup","pointerdown","touchstart"])this.el.addEventListener(o,a=>a.stopPropagation());this.refresh()}async refresh(){this.count=(await xh()).length;const t=document.getElementById("note-n");t.textContent=this.count?String(this.count):""}take(){if(this.open)return;let t="";try{t=this.grab()}catch{}this.pending={img:t,info:this.info(),screen:`${innerWidth}×${innerHeight}`};const e=this.pending.info;this.open=!0,this.el.hidden=!1,this.el.innerHTML=`<div class="nbox"><div class="nhead">Not <small>${pi(e.street||"")} · ${e.hourText}</small></div>
      ${t?`<img class="nshot" src="${t}" alt="">`:'<div class="nshot none">Ekran görüntüsü alınamadı</div>'}
      <textarea id="ntext" rows="3" placeholder="Ne yanlış? (örn. bina yolun ortasında, tabela ters, araba takıldı)"></textarea>
      <div class="nrow"><button id="nsave" class="pri">Kaydet</button><button id="ncancel">Vazgeç</button><button id="nlist">Notlar (${this.count})</button></div></div>`;const n=this.el.querySelector("#ntext");setTimeout(()=>n.focus(),50),this.el.querySelector("#nsave").onclick=()=>{this.save(n.value)},this.el.querySelector("#ncancel").onclick=()=>this.close(),this.el.querySelector("#nlist").onclick=()=>{this.showList()},n.onkeydown=i=>{i.key==="Enter"&&!i.shiftKey&&(i.preventDefault(),this.save(n.value)),i.key==="Escape"&&this.close()}}async save(t){if(!this.pending)return;const e=this.pending,n={id:Date.now(),text:t.trim()||"(yazı yok)",when:wa(),img:e.img,screen:e.screen,device:navigator.userAgent.replace(/\s*\(.*?\)\s*/g," ").slice(0,80),...e.info};try{await so("readwrite",i=>i.put(n))}catch{this.toast("Not kaydedilemedi");return}this.close(),await this.refresh(),this.toast(`Not kaydedildi (${this.count})`,1100)}close(){this.open=!1,this.el.hidden=!0,this.el.innerHTML="",this.pending=null}async showList(){const t=(await xh()).sort((e,n)=>e.id-n.id);this.open=!0,this.el.hidden=!1,this.el.innerHTML=`<div class="nbox wide"><div class="nhead">Notlar <small>${t.length} not · bu cihazda saklı</small></div>
      <div class="nlist">${t.length?t.map((e,n)=>`<div class="nitem"><b>${n+1}</b>${e.img?`<img src="${e.img}" alt="">`:""}<div><div>${pi(e.text)}</div><small>${pi(e.street||"—")} · saat ${e.hourText} · ${e.when}</small></div><button data-del="${e.id}" title="Sil">✕</button></div>`).join(""):'<p class="nempty">Henüz not yok. Oynarken 📝 düğmesine bas.</p>'}</div>
      <div class="nrow"><button id="nshare" class="pri" ${t.length?"":"disabled"}>Paylaş / indir</button><button id="nclear" ${t.length?"":"disabled"}>Hepsini sil</button><button id="nclose">Kapat</button></div>
      <p class="nhint">“Paylaş / indir” bütün notları resimleriyle tek bir dosyada toplar. O dosyayı sohbete ekle.</p></div>`,this.el.querySelectorAll("[data-del]").forEach(e=>e.onclick=async()=>{await so("readwrite",n=>n.delete(Number(e.dataset.del))),await this.refresh(),this.showList()}),this.el.querySelector("#nclose").onclick=()=>this.close(),this.el.querySelector("#nshare").onclick=()=>{this.share(t)},this.el.querySelector("#nclear").onclick=async()=>{const e=this.el.querySelector("#nclear");if(e.dataset.sure!=="1"){e.dataset.sure="1",e.textContent="Emin misin? Tekrar bas";return}await so("readwrite",n=>n.clear()),await this.refresh(),this.showList()}}async share(t){const e=location.origin+location.pathname,n=new Date,i=`surus-notlari-${n.getFullYear()}${xi(n.getMonth()+1)}${xi(n.getDate())}-${xi(n.getHours())}${xi(n.getMinutes())}.html`,r=t.map((h,d)=>{const f=`${e}?at=${h.x.toFixed(1)},${h.z.toFixed(1)},${h.yaw.toFixed(2)}&hour=${h.hour.toFixed(1)}&weather=${h.weather}`;return`<section><h2>${d+1}. ${pi(h.text)}</h2>${h.img?`<img src="${h.img}" alt="">`:""}<p>${pi(h.street||"—")} · oyun saati ${h.hourText} · hava ${pi(h.weather)} · kalite ${pi(h.quality)} · ${Math.round(h.speed*3.6)} km/sa<br>konum x ${h.x.toFixed(1)}, z ${h.z.toFixed(1)}, yön ${h.yaw.toFixed(2)} · ${h.when} · ekran ${h.screen}<br><a href="${pi(f)}">Bu noktaya git</a></p></section>`}).join(`
`),o=JSON.stringify(t.map(({img:h,...d})=>({...d,hasImg:!!h}))),a=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sürüş notları · ${wa(n)}</title>
<style>body{font:15px/1.45 system-ui,sans-serif;margin:0 auto;max-width:900px;padding:16px;background:#f4f2ee;color:#1d1d1f}section{background:#fff;border-radius:10px;padding:12px;margin:0 0 14px;box-shadow:0 1px 3px #0002}h2{font-size:17px;margin:0 0 8px}img{width:100%;border-radius:6px;display:block}p{margin:8px 0 0;color:#555;font-size:13px}</style></head>
<body><h1>İstanbul 3D Sürüş v2 · ${t.length} not · ${wa(n)}</h1>
${r}
<script type="application/json" id="notes-data">${o.replace(/</g,"\\u003c")}<\/script></body></html>`,c=new File([a],i,{type:"text/html"});try{if(navigator.canShare?.({files:[c]})){await navigator.share({files:[c],title:"Sürüş notları"}),this.afterShare();return}}catch(h){if(h.name==="AbortError")return}const l=document.createElement("a");l.href=URL.createObjectURL(c),l.download=i,document.body.appendChild(l),l.click(),l.remove(),setTimeout(()=>URL.revokeObjectURL(l.href),4e3),this.afterShare()}afterShare(){const t=this.el.querySelector(".nhint");t&&(t.textContent="Dosya hazır. Sohbete ekledikten sonra notları “Hepsini sil” ile temizleyebilirsin.")}}class Vx{constructor(){this.ctx=null,this.muted=!1}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.7,this.master.connect(e.destination);const n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);const i=this.noise.getChannelData(0);for(let A=0;A<n;A++)i[A]=Math.random()*2-1;const r=()=>{const A=e.createBufferSource();return A.buffer=this.noise,A.loop=!0,A.start(),A};this.eng1=e.createOscillator(),this.eng1.type="sawtooth",this.eng2=e.createOscillator(),this.eng2.type="square";const o=e.createWaveShaper(),a=new Float32Array(256);for(let A=0;A<256;A++){const m=A/128-1;a[A]=Math.tanh(m*2.2)}o.curve=a,this.engF=e.createBiquadFilter(),this.engF.type="lowpass",this.engF.Q.value=2,this.engG=e.createGain(),this.engG.gain.value=0;const c=e.createGain();c.gain.value=.5,this.eng1.connect(o),this.eng2.connect(c).connect(o),o.connect(this.engF).connect(this.engG).connect(this.master),this.eng1.start(),this.eng2.start();const l=e.createBiquadFilter();l.type="bandpass",l.frequency.value=1100,l.Q.value=6,this.tireG=e.createGain(),this.tireG.gain.value=0,r().connect(l).connect(this.tireG).connect(this.master),this.windF=e.createBiquadFilter(),this.windF.type="lowpass",this.windF.frequency.value=400,this.windG=e.createGain(),this.windG.gain.value=0,r().connect(this.windF).connect(this.windG).connect(this.master);const h=e.createBiquadFilter();h.type="highpass",h.frequency.value=2500,this.rainG=e.createGain(),this.rainG.gain.value=0,r().connect(h).connect(this.rainG).connect(this.master);const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=500,this.seaG=e.createGain(),this.seaG.gain.value=0,r().connect(d).connect(this.seaG).connect(this.master);const f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=170,this.cityG=e.createGain(),this.cityG.gain.value=0,r().connect(f).connect(this.cityG).connect(this.master),this.hornG=e.createGain(),this.hornG.gain.value=0;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=2200;for(const A of[415,494]){const m=e.createOscillator();m.type="square",m.frequency.value=A,m.connect(u),m.start()}u.connect(this.hornG).connect(this.master)}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.7)}update(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=.05,i=t.rpm/60*2;this.eng1.frequency.setTargetAtTime(i,e,n),this.eng2.frequency.setTargetAtTime(i*.5,e,n),this.engF.frequency.setTargetAtTime(300+t.throttle*1400+t.rpm*.25,e,n),this.engG.gain.setTargetAtTime(.07+t.throttle*.1,e,n),this.tireG.gain.setTargetAtTime(Math.min(.35,Math.max(0,t.slip-2.5)*.06),e,.04),this.windF.frequency.setTargetAtTime(300+t.speed*18,e,.1),this.windG.gain.setTargetAtTime(Math.min(.25,t.speed*t.speed*18e-5),e,.1),this.rainG.gain.setTargetAtTime(t.rain*.12,e,.3),this.seaG.gain.setTargetAtTime(t.sea*(.05+.04*Math.sin(t.t*.7)),e,.3),this.hornG.gain.setTargetAtTime(t.horn?.12:0,e,.01)}city(t,e){this.ctx&&this.cityG.gain.setTargetAtTime(t*(.1+.03*Math.sin(e*.31)),this.ctx.currentTime,.5)}tone(t,e,n,i,r=0,o=0){const a=this.ctx,c=a.currentTime+r,l=a.createOscillator(),h=a.createGain();l.type=t,e.forEach(([f,u],A)=>A?l.frequency.linearRampToValueAtTime(u,c+f*n):l.frequency.setValueAtTime(u,c)),h.gain.setValueAtTime(1e-4,c),h.gain.linearRampToValueAtTime(i,c+Math.min(.04,n*.2)),h.gain.exponentialRampToValueAtTime(8e-4,c+n);let d=l;if(o){const f=a.createBiquadFilter();f.type="bandpass",f.frequency.value=o,f.Q.value=2.5,l.connect(f),d=f}d.connect(h).connect(this.master),l.start(c),l.stop(c+n+.05)}gull(t){if(!this.ctx)return;const e=2+Math.floor(Math.random()*4),n=1500+Math.random()*500;this.tone("sawtooth",[[0,n*.8],[.25,n*1.25],[1,n*.9]],.55,t*.09,0,2200);for(let i=0;i<e;i++)this.tone("sawtooth",[[0,n],[.3,n*1.2],[1,n*.75]],.17,t*.08,.62+i*.21,2400)}ferryHorn(t){if(this.ctx)for(const e of[147,185])this.tone("sawtooth",[[0,e],[1,e*.995]],2.2,t*.11,0,420)}tramBell(t){if(this.ctx)for(const e of[0,.32])this.tone("sine",[[0,2090],[1,2085]],.5,t*.1,e),this.tone("sine",[[0,3140],[1,3130]],.3,t*.05,e)}meow(t){if(!this.ctx)return;const e=620+Math.random()*160;this.tone("sawtooth",[[0,e],[.3,e*1.45],[1,e*.85]],.55,t*.09,0,1500)}chirp(t){if(!this.ctx)return;const e=3200+Math.random()*1500;for(let n=0;n<3+Math.floor(Math.random()*3);n++)this.tone("sine",[[0,e],[.5,e*1.3],[1,e*.9]],.07,t*.05,n*.11+Math.random()*.03)}flutter(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.8;const o=e.createGain();o.gain.setValueAtTime(1e-4,n);for(let a=0;a<14;a++)o.gain.linearRampToValueAtTime(t*.16*(1-a/14),n+a*.07+.02),o.gain.linearRampToValueAtTime(t*.02,n+a*.07+.06);o.gain.linearRampToValueAtTime(1e-4,n+1.1),i.connect(r).connect(o).connect(this.master),i.start(n),i.stop(n+1.2)}farHorn(t){if(!this.ctx)return;const e=380+Math.random()*120;this.tone("square",[[0,e],[1,e]],.25+Math.random()*.3,t*.035,0,700)}bump(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=600+t*900;const o=e.createGain();o.gain.setValueAtTime(Math.min(.8,.15+t*.7),n),o.gain.exponentialRampToValueAtTime(.001,n+.35),i.connect(r).connect(o).connect(this.master),i.start(n,Math.random()),i.stop(n+.4);const a=e.createOscillator();a.frequency.setValueAtTime(90,n),a.frequency.exponentialRampToValueAtTime(40,n+.25);const c=e.createGain();c.gain.setValueAtTime(.5*t,n),c.gain.exponentialRampToValueAtTime(.001,n+.3),a.connect(c).connect(this.master),a.start(n),a.stop(n+.3)}chime(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime;(t?[660,880,1320]:[440,330]).forEach((i,r)=>{const o=e.createOscillator();o.type="triangle",o.frequency.value=i;const a=e.createGain();a.gain.setValueAtTime(0,n+r*.11),a.gain.linearRampToValueAtTime(.18,n+r*.11+.02),a.gain.exponentialRampToValueAtTime(.001,n+r*.11+.3),o.connect(a).connect(this.master),o.start(n+r*.11),o.stop(n+r*.11+.35)})}splash(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(3e3,e),i.frequency.exponentialRampToValueAtTime(200,e+1.2);const r=t.createGain();r.gain.setValueAtTime(.6,e),r.gain.exponentialRampToValueAtTime(.001,e+1.4),n.connect(i).connect(r).connect(this.master),n.start(e),n.stop(e+1.5)}}const pc=(s,t,e)=>s+(t-s)*e,Mo=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)};function ro(s,t){if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<=s[e][0]){const n=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return pc(s[e-1][1],s[e][1],n*n*(3-2*n))}return s[s.length-1][1]}function gc(s,t,e,n=!0){const i=s.map(v=>{const E=[];for(let x=0;x<t;x++){const I=x/t*Math.PI*2-Math.PI/2,_=Math.cos(I),C=Math.sin(I),B=2/v.n,y=(v.y0+v.y1)/2,M=(v.y1-v.y0)/2,S=y+M*Math.sign(C)*Math.pow(Math.abs(C),B),w=1-v.taper*Mo(v.y0,v.y1,S);E.push([v.w*w*Math.sign(_)*Math.pow(Math.abs(_),B),S,v.z])}return E}),r=i.map((v,E)=>v.map((x,I)=>{const _=i[Math.min(i.length-1,E+1)][I],C=i[Math.max(0,E-1)][I],B=v[(I+1)%t],y=v[(I+t-1)%t],M=new U(_[0]-C[0],_[1]-C[1],_[2]-C[2]),S=new U(B[0]-y[0],B[1]-y[1],B[2]-y[2]),w=new U().crossVectors(M,S).normalize(),D=(s[E].y0+s[E].y1)/2;return w.lengthSq()<.5&&w.set(x[0],x[1]-D,0).normalize(),w.x*x[0]+w.y*(x[1]-D)<0&&w.negate(),w})),o=[],a=[],c=[],l=(v,E,x)=>{const I=i[v][E%t],_=r[v][E%t];o.push(I[0],I[1],I[2]),a.push(_.x,_.y,_.z),c.push(x.r,x.g,x.b)};for(let v=0;v<s.length-1;v++)for(let E=0;E<t;E++){const x=(s[v].z+s[v+1].z)/2,I=(i[v][E][1]+i[v][(E+1)%t][1]+i[v+1][E][1]+i[v+1][(E+1)%t][1])/4,_=e(x,(E+.5)/t,I);l(v,E,_),l(v,E+1,_),l(v+1,E+1,_),l(v,E,_),l(v+1,E+1,_),l(v+1,E,_)}if(n)for(const[v,E]of[[0,!1],[s.length-1,!0]]){const x=i[v],I=0,_=(s[v].y0+s[v].y1)/2,C=E?1:-1,B=e(s[v].z,.25,_);for(let y=0;y<t;y++){const M=x[y],S=x[(y+1)%t],w=E?[[I,_,s[v].z],M,S]:[[I,_,s[v].z],S,M];for(const D of w)o.push(D[0],D[1],D[2]),a.push(0,0,C),c.push(B.r,B.g,B.b)}}const h=new ie;h.setAttribute("position",new Ht(o,3)),h.setAttribute("normal",new Ht(a,3)),h.setAttribute("color",new Ht(c,3));const d=h.attributes.position,f=h.attributes.normal,u=new U,A=new U,m=new U,g=new U,p=new U;for(let v=0;v<d.count;v+=3)if(u.fromBufferAttribute(d,v),A.fromBufferAttribute(d,v+1),m.fromBufferAttribute(d,v+2),g.crossVectors(A.clone().sub(u),m.clone().sub(u)),p.fromBufferAttribute(f,v),g.dot(p)<0)for(const E of[d,f,h.attributes.color]){const x=E.getX(v+1),I=E.getY(v+1),_=E.getZ(v+1);E.setXYZ(v+1,E.getX(v+2),E.getY(v+2),E.getZ(v+2)),E.setXYZ(v+2,x,I,_)}return h}function he(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=s.attributes.position.count,n=new Float32Array(e*3);for(let i=0;i<e;i++)n[i*3]=t.r,n[i*3+1]=t.g,n[i*3+2]=t.b;return s.setAttribute("color",new re(n,3)),s.clearGroups(),s}const Nt=(s,t,e,n,i,r,o)=>he(new se(s,t,e).translate(n,i,r),o),_e={length:4.5,halfW:.9,wheelR:.33,wheelZ:1.36,wheelX:.8},Ia=new Y("#0d1218"),Bi=new Y("#0c0d0f"),Sa=new Y("#c8ccd2"),Wx=new Y("#0b0b0c"),Vs=new Y("#b9bdc4");function mc(s,t,e=!1){const n=new Y(s),i=[],r=t?34:14,o=t?28:14,a=_e.length/2,c=[[-2.25,.9],[-2.16,.98],[-1.5,1.01],[-1.3,1],[1,.98],[1.6,.93],[2.1,.86],[2.25,.76]],l=[[-2.25,.38],[-2.1,.29],[2.05,.27],[2.25,.36]],h=[];for(let A=0;A<r;A++){const m=A/(r-1),g=-a+m*2*a,p=Math.abs(g)/a,v=_e.halfW*(1-.07*Math.pow(p,3))*(1-.13*Mo(.93,1,p));h.push({z:g,w:v,y0:ro(l,g),y1:ro(c,g),n:pc(4.6,2.8,Mo(.8,1,p)),taper:.04})}i.push(gc(h,o,(A,m,g)=>g<.4||Math.abs(A)>a-.16&&g<.56?Bi:n));const d=[[-1.5,.96],[-.95,1.43],[-.3,1.48],[.25,1.46],[1.12,.95]],f=[],u=t?22:9;for(let A=0;A<u;A++){const m=pc(-1.5,1.12,A/(u-1));f.push({z:m,w:.86*(1-.05*Math.pow(Math.abs(m+.17)/1.3,3)),y0:.9,y1:Math.max(.93,ro(d,m)),n:4.2,taper:.17})}if(i.push(gc(f,o,(A,m,g)=>{const p=m>.4&&m<.6;return A>-.95&&A<.27?p||g>1.37||g<1.01||Math.abs(A+.32)<.07?n:Ia:Math.abs(m-.5)>.17&&Math.abs(m-.5)<.22||g<1?n:Ia})),t){for(const A of[-1,1])for(const m of[_e.wheelZ,-1.36]){const g=new Rs,p=_e.wheelR+.1,v=Math.asin((.3-_e.wheelR)/p);g.absarc(0,0,p,v,Math.PI-v,!1),g.closePath(),i.push(he(new Qc(g,14).rotateY(A*Math.PI/2).translate(A*(_e.halfW-.012),_e.wheelR,m),Bi)),i.push(Nt(.012,.6,.014,A*(_e.halfW-.004),.68,.28,Bi),Nt(.012,.56,.014,A*(_e.halfW-.004),.7,-.74,Bi)),i.push(Nt(.02,.03,.16,A*(_e.halfW+.002),.84,-.05,Sa),Nt(.02,.03,.16,A*(_e.halfW+.002),.84,-1,Sa)),i.push(Nt(.15,.09,.08,A*(_e.halfW+.02),1.04,.86,n),Nt(.13,.075,.012,A*(_e.halfW+.02),1.04,.815,Ia))}i.push(Nt(.9,.14,.04,0,.52,2.24,Bi)),i.push(Nt(.5,.03,.04,0,.72,2.235,Sa)),i.push(Nt(.5,.11,.02,0,.42,2.235,new Y("#e9e9e4")).translate(0,0,.03),Nt(.5,.11,.02,0,.62,-2.275,new Y("#e9e9e4"))),i.push(Nt(.9,.04,.06,0,.34,-2.2,Bi)),e&&i.push(Nt(.6,.16,.24,0,1.52,-.3,new Y("#f7f3e8")))}return fe(i)}function Gc(s){const t=_e.wheelR,e=.215,n=[],i=[[t*.58,-e/2],[t*.93,-e/2],[t,-e/2+.035],[t,e/2-.035],[t*.93,e/2],[t*.58,e/2]].map(([r,o])=>new At(r,o));if(n.push(he(new dr(i,s?22:12).rotateZ(Math.PI/2),Wx)),n.push(he(new ne(t*.6,t*.6,e*.9,s?18:10,1,!1).rotateZ(Math.PI/2),s?new Y("#2a2c30"):Vs)),s){for(let r=0;r<5;r++){const o=r/5*Math.PI*2;n.push(he(new se(e+.012,t*.52,.055).translate(0,t*.3,0).rotateX(o),Vs))}n.push(he(new ne(.06,.06,e+.02,10).rotateZ(Math.PI/2),Vs)),n.push(he(new bs(t*.6,.014,6,20).rotateY(Math.PI/2).translate(e/2,0,0),Vs),he(new bs(t*.6,.014,6,20).rotateY(Math.PI/2).translate(-e/2,0,0),Vs))}return fe(n)}function Ou(){return new hr({vertexColors:!0,metalness:.45,roughness:.3,envMapIntensity:.9})}function qx(){return new hr({vertexColors:!0,metalness:.5,roughness:.5,envMapIntensity:.7})}function _o(s){const t=s?2.2:-2.21,e=s?.74:.84,n=[];for(const i of[-1,1]){const r=new we(1,10,8).scale(.2,s?.075:.07,.06).rotateY(i*(s?-.3:.3)).translate(i*.56,e,t);r.deleteAttribute("uv"),n.push(r.index?r.toNonIndexed():r)}return fe(n)}class Xx{constructor(){this.grid=new Map,this.segs=[],this.C=16}rebuild(t){this.grid.clear(),this.segs=[...t],this.segs.forEach((e,n)=>{for(let i=0;i<e.length;i+=4){const r=Math.min(e[i],e[i+2]),o=Math.max(e[i],e[i+2]),a=Math.min(e[i+1],e[i+3]),c=Math.max(e[i+1],e[i+3]);for(let l=Math.floor(r/this.C);l<=Math.floor(o/this.C);l++)for(let h=Math.floor(a/this.C);h<=Math.floor(c/this.C);h++){const d=l*100003+h;let f=this.grid.get(d);f||this.grid.set(d,f=[]),f.push(n,i)}}})}push(t,e,n){let i=0,r=0,o=0;const a=new Set;for(let c=Math.floor((t-n)/this.C);c<=Math.floor((t+n)/this.C);c++)for(let l=Math.floor((e-n)/this.C);l<=Math.floor((e+n)/this.C);l++){const h=this.grid.get(c*100003+l);if(h)for(let d=0;d<h.length;d+=2){const f=h[d]*1e7+h[d+1];if(a.has(f))continue;a.add(f);const u=this.segs[h[d]],A=h[d+1],m=u[A],g=u[A+1],p=u[A+2]-m,v=u[A+3]-g,E=p*p+v*v||1e-6,x=Math.max(0,Math.min(1,((t-m)*p+(e-g)*v)/E)),I=t-(m+p*x),_=e-(g+v*x),C=Math.hypot(I,_);if(C<n&&C>1e-4){const B=n-C;i+=I/C*B,r+=_/C*B,o=Math.max(o,B)}}}return o>0?[i,r,o]:null}}const Ws=[0,11,19,27,35,44],Yx=11.5,Jx=.7;class Kx{constructor(t,e,n,i){this.G=t,this.R=e,this.walls=n,this.x=0,this.z=0,this.y=0,this.vy=0,this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.rpm=900,this.gear=1,this.slip=0,this.pitch=0,this.roll=0,this.airborne=!1,this.vmax=39,this.damage=0,this.lastHit=0,this.inWater=0,this.broken=!1,this.wet=0,this.rx=0,this.rz=0,this.ry=0,this.ryaw=0,this.rpitch=0,this.rroll=0,this.pv={x:0,z:0,y:0,yaw:0,pitch:0,roll:0},this.thr=0,this.brk=0,this.gripK=7.5,this.stopT=0,this.brakedIn=!1,this.slide=0,this.aLong=0,this.offroad=0,this.offT=0,this.bodyP=0,this.bodyR=0,this.bodyPv=0,this.bodyRv=0,this.rumble=0,this.shell=new Te,this.safe={x:0,z:0,yaw:0},this.safeT=0,this.obj=new Te,this.wheels=[],this.spin=0,this.onHit=null,this.onSplash=null,this.extraGround=null,this.body=new Gt(mc("#1b4f8f",1),Ou()),this.body.castShadow=!0,this.obj.add(this.shell),this.shell.add(this.body);const r=Gc(1),o=qx();for(const[a,c]of[[-.8,_e.wheelZ],[_e.wheelX,_e.wheelZ],[-.8,-1.36],[_e.wheelX,-1.36]]){const l=new Gt(r,o);l.position.set(a,_e.wheelR,c),l.castShadow=!0,this.obj.add(l),this.wheels.push(l)}if(this.headMat=new Ye({color:"#fff6dc"}),this.brakeMat=new Ye({color:"#5a0d0d"}),this.shell.add(new Gt(_o(!0),this.headMat),new Gt(_o(!1),this.brakeMat)),i){const a=new nx(16773328,0,70,.55,.5,1.2);a.position.set(0,.9,2),a.target.position.set(0,0,20),this.obj.add(a,a.target),this.headlight=a}else this.headlight=null;this.poolMat=new Ye({map:vo(!1),transparent:!0,blending:vs,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12}),this.pool=new Gt(new on(9,20).rotateX(-Math.PI/2).translate(0,0,13),this.poolMat),this.pool.renderOrder=4,this.pool.frustumCulled=!1}get groundFx(){return this.pool}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return[Math.sin(this.yaw),Math.cos(this.yaw)]}get vLong(){const[t,e]=this.fwd;return this.vx*t+this.vz*e}place(t,e,n,i){this.x=t,this.z=e,this.yaw=n,this.vx=this.vz=this.vy=0,this.yawRate=0,this.y=this.groundY(t,e,i??this.G.H(t,e)+2),this.inWater=0,this.airborne=!1,this.safe={x:t,z:e,yaw:n},this.pv={x:t,z:e,y:this.y,yaw:n,pitch:this.pitch,roll:this.roll},this.interp(1)}interp(t){const e=this.pv;this.rx=e.x+(this.x-e.x)*t,this.rz=e.z+(this.z-e.z)*t,this.ry=e.y+(this.y-e.y)*t;let n=this.yaw-e.yaw;n=Math.atan2(Math.sin(n),Math.cos(n)),this.ryaw=e.yaw+n*t,this.rpitch=e.pitch+(this.pitch-e.pitch)*t,this.rroll=e.roll+(this.roll-e.roll)*t}get rfwd(){return[Math.sin(this.ryaw),Math.cos(this.ryaw)]}resetToRoad(){const t=this.R.nearest(this.safe.x,this.safe.z,80,e=>e.code<=7);if(t){const e=Math.atan2(t.dx,t.dz);this.place(t.px,t.pz,this.vLong<0?e+Math.PI:e,t.w.ys?t.y+.5:void 0)}else this.place(this.safe.x,this.safe.z,this.safe.yaw)}groundY(t,e,n){let i=this.G.H(t,e);this.extraGround&&i<4&&(i=Math.max(i,this.extraGround(t,e)));const r=this.R.deckAt(t,e,n);return r!==null&&r>i-.5?r+.05:i}step(t,e,n,i=[]){{const tt=this.pv;tt.x=this.x,tt.z=this.z,tt.y=this.y,tt.yaw=this.yaw,tt.pitch=this.pitch,tt.roll=this.roll}const[r,o]=this.fwd,a=-o,c=r;let l=this.vx*r+this.vz*o,h=this.vx*a+this.vz*c;const d=Math.abs(l),f=(1-.22*this.wet)*(1-.35*this.offroad),u=.6/(1+d/13);this.steer+=(e.steer*u-this.steer)*Math.min(1,t*(12-Math.min(6,d/6)));const A=this.broken?0:e.throttle,m=this.damage/100;this.thr+=(A-this.thr)*Math.min(1,t*(A>this.thr?7:14)),this.brk+=(e.brake-this.brk)*Math.min(1,t*(e.brake>this.brk?12:16));const g=!this.airborne;let p=0;if(g){const tt=this.thr,mt=this.brk;e.brake>0&&l>1.5?this.brakedIn=!0:e.brake===0&&(this.brakedIn=!1,this.stopT=0),tt>.02&&(l<-.5?p+=14*tt:p+=(8.2*Math.pow(Math.max(0,1-l/(this.vmax*(1-.3*m))),.75)+(l<6?2.2*(1-l/6):0))*tt*(.8+.2*f)*(1-.3*m)),mt>.02&&(l>.5?p-=12.5*mt*(.72+.28*f):e.throttle===0&&(this.brakedIn?(this.stopT+=t,l*=Math.max(0,1-t*10),this.stopT>.4&&(this.brakedIn=!1)):p-=5*mt*(l>-8.5?1:0))),e.handbrake&&Math.abs(l)>.2&&(p-=Math.sign(l)*4.5),p-=Math.sign(l)*(.25+.0012*l*l+(tt<.05?.75+.02*d:0))*(Math.abs(l)>.05?1:0),e.throttle===0&&e.brake===0&&Math.abs(l)<.5&&(l*=Math.max(0,1-t*4)),p-=9.81*Math.sin(this.pitch)*.9,p-=Math.sign(l)*this.offroad*(1+.02*l*l)*(Math.abs(l)>.3?1:0),p-=Math.sign(l)*this.slide*2.2}if(l+=p*t,this.aLong+=(p-this.aLong)*Math.min(1,t*6),this.offT-=t,this.offT<=0){this.offT=.05;const tt=this.R.nearest(this.x,this.z,16,void 0,this.y),mt=!!tt&&tt.d<this.R.halfAt(tt.w,tt.k,tt.t)+2.6;this.offroad+=((mt?0:1)-this.offroad)*.25}const v=(g?e.handbrake?1.3:7.5-Math.min(3,d/12):.2)*(.6+.4*f);this.gripK+=(v-this.gripK)*Math.min(1,t*(v<this.gripK?20:3.2));const E=h;h*=Math.exp(-this.gripK*t);let I=l*Math.tan(this.steer)/2.6;e.handbrake&&(I*=1.45);const _=Yx*f*(e.handbrake?1.9:1)/Math.max(3,d),C=Math.abs(I)/_;let B=0;C>1&&g&&(B=Math.min(1,(C-1)*1.2),I=Math.sign(I)*_*(1+.12*Math.min(1,C-1)),h-=Math.sign(I)*B*l*.5*t),this.slide+=(B-this.slide)*Math.min(1,t*8),this.slip=Math.abs(E)+this.slide*Math.min(5,d*.3)+(this.brk>.5&&d>8&&l>0?d*.15:0)+(e.handbrake&&d>4?4:0),g||(I=this.yawRate),this.yawRate+=(I-this.yawRate)*Math.min(1,t*(e.handbrake?4:10));const y=this.yaw-this.yawRate*t*(g?Jx:1);this.yaw-=this.yawRate*t;{const tt=Math.sin(y),mt=Math.cos(y);this.vx=tt*l-mt*h,this.vz=mt*l+tt*h}const[M,S]=this.fwd,w=-S,D=M;this.x+=this.vx*t,this.z+=this.vz*t;let P=0,Q=!1;for(const tt of[1.35,0,-1.35]){const mt=this.x+M*tt,bt=this.z+S*tt,Lt=this.walls.push(mt,bt,1);if(Lt){this.x+=Lt[0],this.z+=Lt[1];const Z=Math.hypot(Lt[0],Lt[1])||1,ht=Lt[0]/Z,L=Lt[1]/Z,_t=this.vx*ht+this.vz*L;_t<0&&(this.vx-=_t*ht*1.12,this.vz-=_t*L*1.12,P=Math.max(P,-_t)),Q=!0,tt!==0&&(this.yaw-=Math.sign(tt)*(Lt[0]*w+Lt[1]*D)*.3)}}if(Q){const tt=Math.exp(-t*.5);this.vx*=tt,this.vz*=tt;const mt=Math.hypot(this.vx,this.vz);if(mt>2&&this.vx*M+this.vz*S>0){let bt=Math.atan2(this.vx,this.vz)-this.yaw;bt=Math.atan2(Math.sin(bt),Math.cos(bt)),Math.abs(bt)<1.1&&(this.yaw+=bt*Math.min(1,t*5)*Math.min(1,mt/8))}}for(const tt of n){const mt=this.x-tt.x,bt=this.z-tt.z,Lt=Math.hypot(mt,bt),Z=2+tt.r;if(Lt<Z&&Lt>.001){const ht=mt/Lt,L=bt/Lt,_t=Z-Lt;this.x+=ht*_t*.7,this.z+=L*_t*.7;const ot=(this.vx-tt.vx)*ht+(this.vz-tt.vz)*L;ot<0&&(this.vx-=ot*ht*.9,this.vz-=ot*L*.9,P=Math.max(P,-ot),tt.hit?.(-ot))}}for(const tt of i)for(const mt of[1.35,0,-1.35]){const bt=this.x+M*mt-tt.x,Lt=this.z+S*mt-tt.z,Z=Math.hypot(bt,Lt),ht=.95+tt.r;if(Z>=ht||Z<.001)continue;const L=Math.hypot(this.vx,this.vz);if(!tt.solid&&L>1.5){tt.hit?.(this.vx/L,this.vz/L,L);const kt=1-tt.slow;this.vx*=kt,this.vz*=kt,this.damage=Math.min(100,this.damage+tt.dmg*Math.min(1.5,L/12)),this.onHit?.(Math.min(.7,.15+L/40));break}const _t=bt/Z,ot=Lt/Z,Ct=ht-Z;this.x+=_t*Ct,this.z+=ot*Ct;const gt=this.vx*_t+this.vz*ot;gt<0&&(this.vx-=gt*_t*1.2,this.vz-=gt*ot*1.2,P=Math.max(P,-gt*1.25)),mt!==0&&(this.yaw-=Math.sign(mt)*(_t*Ct*w+ot*Ct*D)*.3)}P>2.5&&performance.now()-this.lastHit>250&&(this.lastHit=performance.now(),this.damage=Math.min(100,this.damage+P*.8),this.onHit?.(Math.min(1,P/15)));const F=this.groundY(this.x,this.z,this.y);this.vy-=9.81*t,this.y+=this.vy*t,this.y<=F?(this.airborne&&this.vy<-6&&this.onHit?.(Math.min(1,-this.vy/20)),this.y=F,this.vy=0,this.airborne=!1):this.y>F+.35&&(this.airborne=!0);const G=this.groundY(this.x+M*1.35,this.z+S*1.35,this.y),N=this.groundY(this.x-M*1.35,this.z-S*1.35,this.y),H=this.groundY(this.x+w*.85,this.z+D*.85,this.y),J=this.groundY(this.x-w*.85,this.z-D*.85,this.y),st=Math.atan2(G-N,2.7),j=Math.atan2(H-J,1.7);this.airborne||(this.pitch+=(st-this.pitch)*Math.min(1,t*12),this.roll+=(j-this.roll)*Math.min(1,t*12)),this.G.kindAt(this.x,this.z)===1&&this.y<.6?(this.inWater+=t,this.vx*=1-t*3,this.vz*=1-t*3,this.inWater>0&&this.inWater-t<=0&&this.onSplash?.(),this.inWater>1.6&&this.resetToRoad()):(this.inWater=0,this.safeT+=t,this.safeT>1&&!this.airborne&&(this.safeT=0,this.R.nearest(this.x,this.z,6,void 0,this.y)&&(this.safe={x:this.x,z:this.z,yaw:this.yaw})));const W=Math.abs(l);for(;this.gear<Ws.length-1&&W>Ws[this.gear]*.93;)this.gear++;for(;this.gear>1&&W<Ws[this.gear-1]*.62;)this.gear--;const nt=Ws[this.gear-1]*.5,ct=Ws[this.gear],ut=l<-.3?900+W*260:850+Math.max(0,(W-nt)/(ct-nt))*5200+e.throttle*(this.gear===1&&W<3?1800:300);this.rpm+=(Math.min(6800,ut)-this.rpm)*Math.min(1,t*8),this.spin+=l*t/_e.wheelR}sync(t,e,n=1/60){this.obj.position.set(this.rx,this.ry,this.rz),this.obj.rotation.set(0,0,0),this.obj.rotateY(this.ryaw),this.obj.rotateX(-this.rpitch),this.obj.rotateZ(-this.rroll);const i=sn.clamp(-this.aLong*.0045,-.05,.06),r=sn.clamp(-this.yawRate*this.vLong*.011,-.075,.075),o=90,a=11,c=Math.min(n,1/30);this.bodyPv+=((i-this.bodyP)*o-this.bodyPv*a)*c,this.bodyP+=this.bodyPv*c,this.bodyRv+=((r-this.bodyR)*o-this.bodyRv*a)*c,this.bodyR+=this.bodyRv*c,this.rumble+=n*(8+this.speed*2.2);const l=this.offroad*Math.min(1,this.speed/8)*(this.airborne?0:1);this.shell.rotation.set(this.bodyP+Math.sin(this.rumble*1.7)*.008*l,0,this.bodyR+Math.sin(this.rumble*2.3)*.012*l),this.shell.position.y=Math.abs(Math.sin(this.rumble))*.035*l-Math.abs(this.bodyP)*.25,this.wheels.forEach((f,u)=>{f.rotation.set(this.spin,u<2?-this.steer:0,0,"YXZ")}),this.brakeMat.color.set(t.brake>0&&this.vLong>.3?"#ff2a1a":e>.3?"#b3160f":"#7a1210"),this.headMat.color.set(e>.3?"#ffffff":"#dfe3e6"),this.headlight&&(this.headlight.intensity=e*60),this.poolMat.opacity=e*(this.headlight?.25:.55),this.pool.visible=e>.05;const[h,d]=this.rfwd;this.pool.position.set(this.rx,this.G.H(this.rx+h*12,this.rz+d*12)+.3,this.rz),this.pool.rotation.set(0,this.ryaw,0)}}const ba=s=>s<=4||s===9,Eh=13,vh=11,Ba=3,Mh=1.5;class jx{constructor(t,e,n){this.R=t,this.G=e,this.list=[],this.byNode=new Map,this.t=0,this.shown=[],this.last=new At(1e9,1e9),this.redState=new Map,this.onRedRun=null;for(const r of t.nodes){const o=r.ways.filter(u=>yu.has(t.ways[u.w].code)&&t.ways[u.w].code!==7);if(o.length<3||!o.some(u=>ba(t.ways[u.w].code)))continue;const a=o.map(u=>{const A=t.ways[u.w],[m,g]=t.dirAt(A,u.end);return{w:u.w,end:u.end,dx:m,dz:g,hw:A.width/2,phase:0}}),c=a.reduce((u,A)=>{const m=t.ways[u.w],g=t.ways[A.w],p=m.code===9?3.5:m.code,v=g.code===9?3.5:g.code;return v<p||v===p&&g.width>m.width?A:u}),l=Math.atan2(c.dz,c.dx);let h=0;for(const u of a){let A=Math.abs(((Math.atan2(u.dz,u.dx)-l)%Math.PI+Math.PI)%Math.PI);A=Math.min(A,Math.PI-A),u.phase=A<.7?0:1,h+=u.phase}if(h===0||h===a.length||!a.some(u=>u.phase===0&&ba(t.ways[u.w].code))||!a.some(u=>u.phase===1&&ba(t.ways[u.w].code)))continue;const d=Math.max(...a.map(u=>u.hw))+4,f={node:r,ap:a,stop:d,off:r.id*7.31%30,cycle:Eh+vh+2*(Ba+Mh)};this.list.push(f),this.byNode.set(r.id,f)}{const r=new Map,o=(c,l)=>`${Math.floor(c/40)},${Math.floor(l/40)}`;for(const c of this.list){const l=o(c.node.x,c.node.z);let h=r.get(l);h||r.set(l,h=[]),h.push(c)}const a=new Set;for(const c of this.list){if(a.has(c))continue;const l=[c],h=[c];for(a.add(c);h.length;){const m=h.pop(),g=Math.floor(m.node.x/40),p=Math.floor(m.node.z/40);for(let v=g-1;v<=g+1;v++)for(let E=p-1;E<=p+1;E++)for(const x of r.get(`${v},${E}`)||[])!a.has(x)&&Math.hypot(x.node.x-m.node.x,x.node.z-m.node.z)<32&&(a.add(x),l.push(x),h.push(x))}if(l.length<2)continue;let d=c.ap[0],f=99,u=0;for(const m of l)for(const g of m.ap){const p=t.ways[g.w],v=p.code===9?3.5:p.code;(v<f||v===f&&p.width>u)&&(f=v,u=p.width,d=g)}const A=Math.atan2(d.dz,d.dx);for(const m of l){m.off=c.off;const g=m.ap.map(p=>{let v=Math.abs(((Math.atan2(p.dz,p.dx)-A)%Math.PI+Math.PI)%Math.PI);return v=Math.min(v,Math.PI-v),v<.7?0:1});g.some(p=>p===0)&&g.some(p=>p===1)&&m.ap.forEach((p,v)=>p.phase=g[v])}}}const i=new Ae({color:"#30343a"});this.poles=new ae(new ne(.08,.1,3.4,6).translate(0,1.7,0),i,600),this.heads=new ae(new se(.34,1,.26).translate(0,3.6,0),i,600),this.lamps=new ae(new we(.11,8,6),new Ye({color:16777215}),1800),this.stripes=new ae(new se(1,.03,1),new Ae({color:"#ecebe4",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),4e3);for(const r of[this.poles,this.heads,this.lamps,this.stripes])r.count=0,r.frustumCulled=!1,n.add(r);this.poles.castShadow=this.heads.castShadow=!0,this.stripes.receiveShadow=!0}state(t,e){const n=this.byNode.get(t);if(!n)return"g";const i=n.ap.find(r=>r.w===e);return i?this.phaseLight(n,i.phase):"g"}stateDir(t,e,n){const i=this.byNode.get(t);if(!i)return"g";let r=i.ap[0],o=1e9;for(const a of i.ap){const c=a.dx*e+a.dz*n;c<o&&(o=c,r=a)}return this.phaseLight(i,r.phase)}stopDist(t){return this.byNode.get(t)?.stop??0}phaseLight(t,e){const n=(this.t+t.off)%t.cycle,i=Eh,r=i+Ba,o=r+Mh,a=o+vh,c=a+Ba;return e===0?n<i?"g":n<r?"y":"r":n>=o&&n<a?"g":n>=a&&n<c?"y":"r"}rebuild(t,e){this.shown=[];let n=0,i=0;const r=new jt,o=new Je,a=new U(1,1,1),c=new U,l=new U(0,1,0);for(const h of this.list)if(!(Math.hypot(h.node.x-t,h.node.z-e)>420))for(const d of h.ap){if(n>=600)break;const f=this.R.ways[d.w];if(f.oneway&&d.end===0)continue;const u=d.dz,A=-d.dx,m=h.node.x+d.dx*(h.stop-1)+u*(d.hw+1.1),g=h.node.z+d.dz*(h.stop-1)+A*(d.hw+1.1),p=this.G.H(m,g),v=Math.atan2(d.dx,d.dz);o.setFromAxisAngle(l,v),c.set(m,p,g),r.compose(c,o,a),this.poles.setMatrixAt(n,r),this.heads.setMatrixAt(n,r),this.shown.push({s:h,a:d,i:n}),n++;const E=h.node.x+d.dx*h.stop,x=h.node.z+d.dz*h.stop;f.oneway&&d.hw;const I=f.oneway?f.width:d.hw,_=f.oneway?0:d.hw/2,C=E+u*_,B=x+A*_;o.setFromAxisAngle(l,v),c.set(C,this.G.H(C,B)+.08,B),a.set(I-.3,1,.4),r.compose(c,o,a),i<4e3&&this.stripes.setMatrixAt(i++,r);for(let y=-d.hw+.5;y<d.hw-.3&&i<4e3;y+=1){const M=h.node.x+d.dx*(h.stop-2.2)+u*y,S=h.node.z+d.dz*(h.stop-2.2)+A*y;c.set(M,this.G.H(M,S)+.08,S),a.set(.5,1,2.6),r.compose(c,o,a),this.stripes.setMatrixAt(i++,r)}a.set(1,1,1)}this.poles.count=this.heads.count=n,this.lamps.count=n*3,this.stripes.count=i,this.poles.instanceMatrix.needsUpdate=this.heads.instanceMatrix.needsUpdate=this.stripes.instanceMatrix.needsUpdate=!0}update(t,e){this.t+=t,this.last.distanceTo(new At(e.x,e.z))>80&&(this.last.set(e.x,e.z),this.rebuild(e.x,e.z));const n=new jt,i=new Je,r=new U(1,1,1),o=new U,a=new U(0,1,0),c=new Y,l=new Y("#2a2a2a"),h={r:new Y("#ff3020"),y:new Y("#ffb000"),g:new Y("#30e070")};for(const{s:f,a:u,i:A}of this.shown){const m=this.phaseLight(f,u.phase),g=u.dz,p=-u.dx,v=f.node.x+u.dx*(f.stop-1)+g*(u.hw+1.1),E=f.node.z+u.dz*(f.stop-1)+p*(u.hw+1.1),x=this.G.H(v,E);i.setFromAxisAngle(a,Math.atan2(u.dx,u.dz)),["r","y","g"].forEach((I,_)=>{o.set(v+u.dx*.14,x+3.95-_*.33,E+u.dz*.14),n.compose(o,i,r),this.lamps.setMatrixAt(A*3+_,n),this.lamps.setColorAt(A*3+_,m===I?c.copy(h[I]).multiplyScalar(2.2):l)})}this.lamps.instanceMatrix.needsUpdate=!0,this.lamps.instanceColor&&(this.lamps.instanceColor.needsUpdate=!0);const d=this.R.nearest(e.x,e.z,10,void 0,e.y);for(const f of this.list){const u=Math.hypot(f.node.x-e.x,f.node.z-e.z);if(u>40){this.redState.delete(f.node.id);continue}const A=this.redState.get(f.node.id)||{inside:!1,light:"g"},m=u<f.stop-1.5;if(!m&&d&&(d.w.a===f.node.id||d.w.b===f.node.id)&&(A.light=this.state(f.node.id,d.w.i)),m&&!A.inside&&A.light==="r"&&e.vLong>3){const g=[(f.node.x-e.x)/(u||1),(f.node.z-e.z)/(u||1)];g[0]*e.fwd[0]+g[1]*e.fwd[1]>.3&&this.onRedRun?.()}A.inside=m,this.redState.set(f.node.id,A)}}}const un=new Y(1,1,1),gr=new Y("#0d1218"),fn=new Y("#131416"),ur=new Y("#fff1c8"),Ar=new Y("#c8160c"),Gu=new Y("#ffa726"),_h=new Y("#dfdfda"),yo=new Y("#ebe9e2"),Xr=(s,t,e,n)=>Math.abs(s-n.r)<.004&&Math.abs(t-n.g)<.004&&Math.abs(e-n.b)<.004;function Gn(s){const t=fe(s.map(r=>{const o=r.index?r.toNonIndexed():r;return o.deleteAttribute("uv"),o})),e=t.attributes.color,n=e.count,i=new Float32Array(n*2);for(let r=0;r<n;r++){const o=e.getX(r),a=e.getY(r),c=e.getZ(r);i[2*r]=Xr(o,a,c,un)?1:0,i[2*r+1]=Xr(o,a,c,ur)||Xr(o,a,c,Ar)||Xr(o,a,c,Gu)?1:0}return t.setAttribute("aFx",new re(i,2)),t}function Hc(s){return s.onBeforeCompile=t=>{t.uniforms.uNight=Oc,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aFx; varying float vGlow;`).replace("#include <color_vertex>",`vColor = color;
#ifdef USE_INSTANCING_COLOR
 vColor *= mix(vec3(1.0), instanceColor.xyz, aFx.x);
#endif
 vGlow = aFx.y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow; uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * (0.5 + 1.8 * uNight);`)},s}const Hu=()=>Hc(new hr({vertexColors:!0,metalness:.3,roughness:.42,envMapIntensity:.8})),Uo=(s,t,e)=>s.flatMap(n=>(t?[-t,t]:[0]).map(i=>{const r=e/_e.wheelR;return Gc(0).scale(t?r:r*.6,r,r).translate(i,e,n)})),Vc=(s,t,e,n,i)=>[-1,1].flatMap(r=>[Nt(.3,.13,.05,r*s,t,n,ur),Nt(.13,.26,.05,r*(s+.08),e,i,Ar)]);function Fo(s,t,e,n,i,r,o,a,c=.08,l=-s,h=s){const d=[];for(let g=0;g<i;g++){const p=l+(h-l)*g/(i-1),v=Math.abs(p-(l+h)/2)/((h-l)/2);d.push({z:p,w:t*(1-c*Mo(.86,1,v)),y0:e,y1:ro(n,p),n:r,taper:.04})}const f=(h-l)/(i-1),u=a.glassFrom??l+f,A=a.glassTo??h-f,m=a.every??3;return gc(d,16,(g,p,v)=>v<e+.16?fn:a.roof&&v>o[1]+.3?a.roof:v>o[0]&&v<o[1]&&g>u&&g<A?Math.floor((g-l)/f+.01)%m===0?a.low??un:gr:a.stripe&&v>a.stripe[0]&&v<a.stripe[1]?a.stripe[2]:a.low??un,!1)}function Zx(){const s=[Fo(2.6,.95,.36,[[-2.6,1.98],[-2.45,2.1],[1.2,2.1],[1.8,1.72],[2.25,1.14],[2.6,.98]],16,6,[1.24,1.8],{glassFrom:-2.2,glassTo:2,every:4})];return s.push(Nt(1.72,1.5,.04,0,1.25,-2.58,un),Nt(1.5,.5,.04,0,1.55,-2.6,gr),Nt(1.6,.5,.04,0,.66,2.585,un),Nt(1.7,.16,.1,0,.44,2.6,fn),Nt(1.7,.16,.1,0,.44,-2.6,fn)),s.push(...Vc(.62,.84,1,2.61,-2.61),...Uo([1.62,-1.62],.84,.36)),Gn(s)}function $x(){const t=[Fo(5.75,1.26,.42,[[-5.75,3.05],[5.75,3.05]],24,10,[1.45,2.5],{roof:_h,every:3},.02)];for(const e of[-1,1])t.push(Nt(2.44,1.05,.05,0,.98,e*5.75,un),Nt(2.36,1.1,.05,0,2.05,e*(5.75+.005),gr),Nt(2.44,.42,.05,0,2.82,e*5.75,_h));t.push(Nt(1.5,.26,.04,0,2.8,5.75+.04,Gu),Nt(2.5,.2,.12,0,.5,5.75,fn),Nt(2.5,.2,.12,0,.5,-5.75,fn));for(const e of[3.3,-.4])t.push(Nt(.03,1.9,1.2,1.262,1.42,e,fn));return t.push(...Vc(.9,.82,1.05,5.75+.04,-5.75-.04),...Uo([3.7,-3.3],1.06,.5)),Gn(t)}function tE(){const s=new Y("#4f6f86"),t=[Fo(0,.95,.4,[[.75,1.98],[.9,2.08],[1.75,2.08],[2.2,1.55],[2.55,1.2],[2.75,1.02]],9,6,[1.3,1.82],{glassFrom:.9,glassTo:2.3,every:9},.06,.75,2.75)];t.push(Nt(1.78,1.5,.04,0,1.3,.76,un),Nt(1.6,.46,.04,0,.66,2.74,un),Nt(1.7,.16,.1,0,.44,2.75,fn)),t.push(Nt(1.5,.22,3.6,0,.6,-1,fn),Nt(1.92,.08,3.5,0,.78,-1,fn));for(const e of[-1,1])t.push(Nt(.06,.42,3.5,e*.95,1.03,-1,un));return t.push(Nt(1.92,.42,.06,0,1.03,-2.74,un),Nt(1.92,.6,.06,0,1.12,.72,un)),t.push(Nt(1.74,.62,2.9,0,1.22,-1.15,s),Nt(1.5,.2,2.7,0,1.62,-1.15,s)),t.push(...Vc(.62,.84,.92,2.76,-2.78),...Uo([1.8,-1.75],.84,.38)),Gn(t)}function eE(){const s=new Y("#2d3036"),t=new Y("#2b3550"),e=new Y("#d8a784"),n=(r,o,a,c,l)=>he(new we(r,8,6).translate(o,a,c),l),i=[...Uo([.62,-.62],0,.24)];i.push(Nt(.26,.2,1,0,.42,-.02,fn),Nt(.34,.5,.07,0,.66,.46,yo),Nt(.3,.3,.6,0,.5,-.4,yo),Nt(.3,.07,.62,0,.7,-.28,fn)),i.push(Nt(.6,.035,.035,0,1,.44,fn),Nt(.05,.36,.05,0,.84,.46,fn),Nt(.14,.1,.05,0,.9,.52,ur),Nt(.12,.06,.04,0,.62,-.72,Ar)),i.push(Nt(.46,.42,.42,0,.98,-.66,un)),i.push(Nt(.34,.16,.46,0,.8,-.02,t),Nt(.12,.4,.14,-.17,.56,.16,t),Nt(.12,.4,.14,.17,.56,.16,t)),i.push(he(new se(.38,.54,.22).rotateX(.22).translate(0,1.13,-.08),s));for(const r of[-1,1])i.push(he(new se(.1,.1,.5).rotateX(.35).translate(r*.24,1.15,.2),s),n(.05,r*.27,1.03,.43,e));return i.push(n(.135,0,1.56,.02,un),Nt(.2,.07,.03,0,1.56,.14,gr)),Gn(i)}function nE(){const t=new Y("#c23a2c"),e=new Y("#8f959c"),n=[Fo(4.7,1.22,.32,[[-4.7,3.1],[-4.7+.5,3.3],[4.7-.5,3.3],[4.7,3.1]],20,9,[1.4,2.6],{low:yo,roof:e,stripe:[1.02,1.4,t],every:4},.16)];for(const i of[-1,1])n.push(Nt(2,2.7,.05,0,1.7,i*(4.7-.01),gr),Nt(2.05,.5,.06,0,.6,i*4.7,yo),Nt(.3,.12,.05,-.7,.86,i*(4.7+.03),i>0?ur:Ar),Nt(.3,.12,.05,.7,.86,i*(4.7+.03),i>0?ur:Ar));return n.push(Nt(1.6,.25,2.2,0,3.4,0,e)),Gn(n)}const kn=new Y(1,1,1),Gi=new Y("#d6a583"),Wc=new Y("#1c1c1e"),er=(s,t,e,n,i,r,o=0)=>he(new Uc(s,t,2,8).scale(e,1,n).translate(0,i,o),r),Yr={hip:.86,shoulder:1.4,shoulderX:.225,hipX:.085};function iE(s){const t=[];return s===0?t.push(er(.15,.34,1.22,.78,1.17,kn)):s===1?t.push(er(.15,.44,1.12,.8,1.1,kn)):t.push(he(new ne(.17,.25,1.1,10).scale(1,1,.8).translate(0,.9,0),kn),er(.15,.1,1.15,.8,1.38,kn)),t.push(he(new ne(.05,.055,.1,6).translate(0,1.51,0),Gi),he(new we(.112,10,8).scale(.95,1.08,1).translate(0,1.64,.005),Gi)),s===0?t.push(he(new we(.12,10,6,0,Math.PI*2,0,Math.PI*.52).translate(0,1.655,-.018),new Y("#2a1e16"))):s===1?t.push(he(new we(.125,10,6,0,Math.PI*2,0,Math.PI*.55).translate(0,1.655,-.02),new Y("#4a2f1c")),he(new we(.11,8,6).scale(1,1.5,.6).translate(0,1.52,-.08),new Y("#4a2f1c"))):t.push(he(new we(.128,10,8,0,Math.PI*2,0,Math.PI*.62).translate(0,1.65,-.02),new Y("#c9c2b4")),he(new we(.12,8,6).scale(1.05,1.2,.8).translate(0,1.5,-.04),new Y("#c9c2b4"))),Gn(t)}function yh(){return Gn([er(.048,.42,1,1,-.26,kn),he(new we(.05,6,5).translate(0,-.56,0),Gi)])}function Ch(){return Gn([er(.07,.6,1,1,-.4,kn),he(new se(.11,.08,.25).translate(0,-.82,.045),Wc)])}function Vu(){const s=new Y("#30343c"),t=new Y("#2a1e16"),e=(i,r,o,a,c,l,h)=>he(new se(i,r,o).translate(a,c,l),h),n=[e(.36,.5,.2,0,.78,-.02,kn),he(new we(.11,8,6).translate(0,1.17,0),Gi),he(new we(.118,8,5,0,Math.PI*2,0,Math.PI*.52).translate(0,1.185,-.015),t)];for(const i of[-1,1])n.push(e(.14,.13,.44,i*.1,.53,.2,s),e(.12,.46,.12,i*.1,.24,.4,s),e(.11,.07,.24,i*.1,.035,.45,Wc),he(new se(.09,.36,.1).rotateX(-.7).translate(i*.22,.78,.1),kn),he(new we(.045,6,5).translate(i*.2,.62,.24),Gi));return Gn(n)}function qc(s,t){const e=new Y(t),n=s.attributes.color,i=s.attributes.aFx;for(let r=0;r<n.count;r++)i.getX(r)>.5&&n.setXYZ(r,e.r,e.g,e.b);return s.deleteAttribute("aFx"),s}function Wu(s="#30343c"){const t=new Y(s),e=new Y("#2a1e16"),n=(r,o,a,c,l,h,d)=>he(new se(r,o,a).translate(c,l,h),d),i=[n(.38,.56,.21,0,1.17,0,kn),he(new we(.11,8,6).translate(0,1.62,0),Gi),he(new we(.118,8,5,0,Math.PI*2,0,Math.PI*.52).translate(0,1.635,-.015),e)];for(const r of[-1,1])i.push(n(.15,.86,.16,r*.095,.47,0,t),n(.12,.07,.25,r*.095,.035,.05,Wc),he(new se(.1,.5,.11).rotateX(-.9).translate(r*.24,1.22,.2),kn),he(new we(.048,6,5).translate(r*.24,1.07,.4),Gi));return Gn(i)}const wh={1:16,2:13.5,3:11.5,4:10,5:10,6:8,7:5,9:9.5},oo=["#f4f4f2","#f4f4f2","#d0d2d4","#2a2c30","#1f3b70","#8a1c1c","#7d8a93","#4a5a3a","#c9b48a","#9a9ea3"],sE=[{len:4.4,r:1.3,sf:1,colors:oo},{len:11.5,r:2.6,sf:.85,colors:["#d8322a","#2f6db3","#e2b021","#2f9e97","#7a4fa3"]},{len:4.4,r:1.3,sf:1.05,colors:["#f2c200"]},{len:5.2,r:1.5,sf:.95,colors:["#f4f4f2","#e9e4d2","#2f6db3","#f4f4f2","#9aa0a6","#e2b021"]},{len:5.6,r:1.5,sf:.9,colors:["#f4f4f2","#f4f4f2","#2f5d9a","#b3261e","#d0d2d4"]},{len:1.9,r:.6,sf:1.15,colors:["#d8322a","#f2c200","#2f9e60","#f47b20","#f4f4f2"]}],Ih=["#2b3550","#30343c","#1e1e1e","#5a5146","#6b6f78","#3d4a5c","#7a6a55","#22303f"],Sh=["#2d4a7a","#7a2d2d","#3d3d3d","#d9d2c3","#5b7a3a","#a86b2d","#6b4a8a","#c94f3d","#1e1e1e","#8fa8c8","#e6e1d6"],bh=new jt().makeScale(0,0,0),rE=new Y(1.6,.12,.06),oE=new Y(.5,.03,.02),aE=s=>s.code>=2&&s.code<=7&&!s.bridge&&s.len>20;class cE{constructor(t,e,n,i,r,o,a=90){this.R=t,this.G=e,this.sig=n,this.nCar=r,this.nPed=o,this.nPark=a,this.cars=[],this.peds=[],this.kindMesh=[],this.pedBodies=[],this.pedLimbs=[],this.obstacles=[],this.hold=new Map,this.jn=new Map,this.blockers=[],this.px=0,this.pz=0,this.tmpM=new jt,this.q=new Je,this.e=new Ve,this.P=new U,this.S=new U(1,1,1),this.onPedHit=null,this.pedD=new Map,this.catMesh=null,this.cats=[],this.catAt=[1e9,1e9],this.meowT=6,this.onMeow=null,this.parkMesh=null,this.parked=[],this.parkAt=[1e9,1e9],this.driveWays=t.ways.filter(u=>u.code!==8&&u.code!==7&&u.len>25),this.walkWays=t.ways.filter(u=>u.code>=2&&u.code<=7&&!u.bridge&&u.len>20),new Ae({vertexColors:!0});const c=(u,A,m,g=1)=>u.flatMap(p=>[-A,A].map(v=>Gc(0).scale(g,g,g).translate(v,m,p)));this.carMesh=new ae(fe([mc("#ffffff",0),...c([_e.wheelZ,-1.36],_e.wheelX,_e.wheelR)]),Ou(),r);const l=Hu(),h=u=>Math.max(3,Math.ceil(r*u)+2),d=new ae(fe([mc("#ffffff",0),Nt(.56,.15,.22,0,1.55,-.3,new Y("#fff6c8")),...c([_e.wheelZ,-1.36],_e.wheelX,_e.wheelR)]),this.carMesh.material,h(.3));this.kindMesh=[this.carMesh,new ae($x(),l,h(.14)),d,new ae(Zx(),l,h(.22)),new ae(tE(),l,h(.18)),new ae(eE(),l,h(.22))],this.headMesh=new ae(_o(!0),new Ye({color:"#fff4d6"}),r+4),this.tailMesh=new ae(_o(!1),new Ye({color:"#ffffff"}),r+4),this.beamMat=new Ye({map:vo(!1),transparent:!0,opacity:0,blending:vs,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12}),this.beamMesh=new ae(new on(5,11).rotateX(-Math.PI/2).translate(0,.14,7),this.beamMat,r+4),this.beamMesh.count=0,this.beamMesh.frustumCulled=!1,this.beamMesh.renderOrder=4,this.beamMesh.visible=!1,i.add(this.beamMesh);const f=Hc(new Ae({vertexColors:!0}));this.pedBodies=[0,1,2].map(u=>new ae(iE(u),f,o)),this.pedLimbs=[yh(),yh(),Ch(),Ch()].map(u=>new ae(u,f,o));for(const u of[...this.kindMesh,this.headMesh,this.tailMesh,...this.pedBodies,...this.pedLimbs])u.count=0,u.frustumCulled=!1,u.castShadow=u!==this.headMesh&&u!==this.tailMesh,i.add(u)}rank(t){return t===9?3.5:t}junc(t){let e=this.jn.get(t);if(!e){let n=0,i=99,r=0;const o=[];for(const c of this.R.nodes[t].ways){const l=this.R.ways[c.w];if(l.code===7||l.code===8)continue;n++;const h=this.rank(l.code);h<i&&(i=h,o.length=0),h===i&&o.push(this.R.dirAt(l,c.end)),r=Math.max(r,h)}const a=o.length===1||o.length===2&&o[0][0]*o[1][0]+o[0][1]*o[1][1]<-.5;this.jn.set(t,e={n,top:i,pri:r>i&&a})}return e}rnd(t){return t[Math.floor(Math.random()*t.length)]}pose(t,e,n,i){const r=n===1?e:t.len-e,o=t.cum;let a=0,c=0,l=o.length-1;for(;c<l;){const C=c+l+1>>1;o[C]<=r?c=C:l=C-1}a=Math.min(c,o.length-2);const h=Math.max(0,Math.min(1,(r-o[a])/(o[a+1]-o[a]||1))),d=t.pts[2*a],f=t.pts[2*a+1],u=t.pts[2*a+2],A=t.pts[2*a+3];let m=(u-d)*n,g=(A-f)*n;const p=Math.hypot(m,g)||1;m/=p,g/=p;const v=-g,E=m;if(t.hw){const C=this.R.halfAt(t,a,h),B=t.width/2;i=Math.abs(i)<=B?i*(C/B):Math.sign(i)*Math.max(.3,C-.5)}const x=d+(u-d)*h+v*i,I=f+(A-f)*h+E*i,_=t.ys?this.R.yAt(t,a)*(1-h)+this.R.yAt(t,a+1)*h:this.G.H(x,I);return{x,y:_,z:I,dx:m,dz:g}}parkSides(t){return t.bridge||t.code<4||t.code>6||t.len<30?0:(t.oneway?t.width>=8:t.width>=10)?2:t.oneway&&t.width>=6?1:0}laneOff(t){const e=this.parkSides(t),n=t.width/2;if(e&&t.oneway)return e===2?0:-Math.max(0,Math.min(.6,n-2.4));const i=t.oneway?t.lanes>=2?(Math.random()<.5?-1:1)*t.width/4:0:Math.min(t.width/4,2.2)*(t.lanes>=4?1.4:1);return e?Math.min(i,n-3.2):i}spawnCar(t,e,n,i,r,o){for(let a=0;a<30;a++){const c=Math.random()*Math.PI*2,l=(o?30:120)+Math.pow(Math.random(),1.4)*(o?330:260),h=Math.random()<.65,d=this.R.nearest(e+Math.cos(c)*l,n+Math.sin(c)*l,70,I=>I.code!==8&&I.code!==7&&I.len>25&&(!h||I.code<=4));if(!d)continue;const f=Math.hypot(d.px-e,d.pz-n);if(f<(o?25:110)||f>420||!o&&((d.px-e)*i+(d.pz-n)*r)/f>.5&&f<250)continue;const u=d.w,A=u.oneway||Math.random()<.5?1:-1,m=u.cum[d.k]+(u.cum[d.k+1]-u.cum[d.k])*d.t,g=A===1?m:u.len-m;if(this.cars.some(I=>I.alive&&Math.abs(I.x-d.px)<11&&Math.abs(I.z-d.pz)<11&&(I.way!==u||I.dir===A)))continue;const p=Math.random();let v=p<.17?2:p<.27?3:p<.34?4:p<.45?5:p<.52?1:0;v===1&&u.code>3&&(v=0),v===4&&u.code>5&&(v=3);const E=sE[v],x=t||{};Object.assign(x,{way:u,dir:A,s:g,v:wh[u.code]*.7,lane:this.laneOff(u)+(v===5?.5:0),kind:v,col:new Y(this.rnd(E.colors)),stun:0,honk:0,len:E.len,alive:!0,x:0,y:0,z:0,yaw:0,pitch:0,ox:0,oz:0,brk:0,pedWait:0,sf:(.85+Math.random()*.3)*E.sf,nx:null,left:!1,nd:1,yieldT:0,faceT:0,stuckT:0,roll:0,ghostT:0,atRed:!1});{const I=this.pose(u,g,A,x.lane);x.x=I.x,x.z=I.z,x.yaw=Math.atan2(I.dx,I.dz)}return x.ob={x:x.x,z:x.z,r:E.r,vx:0,vz:0,hit:()=>{x.stun=2.5,x.v=0}},x}return null}pickNext(t){const e=t.way,n=t.dir===1?e.b:e.a,r=this.R.nodes[n].ways.filter(f=>f.w!==e.i&&this.R.ways[f.w].code!==8&&this.R.ways[f.w].code!==7&&!(this.R.ways[f.w].oneway&&f.end===1));if(t.nx=null,t.left=!1,t.nd=1,!r.length)return;const[o,a]=(()=>{const f=this.pose(e,Math.max(0,e.len-3),t.dir,0);return[f.dx,f.dz]})();let c=r[0],l=-1e9,h=0,d=1;for(const f of r){const u=this.R.ways[f.w],A=f.end===0?1:-1,m=this.pose(u,Math.min(3,u.len*.5),A,0),g=m.dx*o+m.dz*a,p=g*.6+(5-Math.min(5,u.code))*.15+Math.random()*1.1;p>l&&(l=p,c=f,d=g,h=m.dx*-a+m.dz*o)}t.nx={w:c.w,end:c.end},t.left=h<-.45,t.nd=d}nextWay(t){const e=t.way;t.nx||this.pickNext(t);const n=t.nx;return t.nx=null,t.left=!1,t.nd=1,t.yieldT=0,n?(t.way=this.R.ways[n.w],t.dir=n.end===0?1:-1,t.s=0,t.lane=this.laneOff(t.way),!0):e.oneway||Math.hypot(t.x-this.px,t.z-this.pz)>70?!1:(t.dir=t.dir===1?-1:1,t.s=0,!0)}update(t,e,n){const i=e.x,r=e.z,[o,a]=e.fwd;for(this.px=i,this.pz=r;this.cars.length<this.nCar;){const A=this.spawnCar(null,i,r,o,a,!0);if(!A)break;this.cars.push(A)}for(const A of this.cars)if(!A.alive||Math.hypot(A.x-i,A.z-r)>520){const m=this.spawnCar(A,i,r,o,a,!1);A.alive=!!m}for(const[A,m]of this.hold)m.t-=t,m.age+=t,(m.t<=0||!m.a.alive)&&this.hold.delete(A);for(const A of this.cars){if(!A.alive)continue;const m=A.way;let g=(wh[m.code]??9)*A.sf;A.stun>0&&(A.stun-=t,g=0);const p=m.len-A.s,v=A.dir===1?m.b:m.a,E=this.sig.stopDist(v);if(A.atRed=!1,E>0){const j=this.sig.state(v,m.i),rt=p-E;if(A.atRed=j!=="g"&&rt>-1&&rt<60,j!=="g"&&rt>-1&&!(j==="y"&&rt<A.v*.9))g=Math.min(g,Math.max(0,Math.sqrt(Math.max(0,2*3.5*(rt-1)))));else if(j==="g"&&rt>-1&&rt<16&&(!A.nx&&!A.left&&this.pickNext(A),A.left&&A.yieldT<7)){const W=this.pose(m,A.s,A.dir,0);let nt=!1;for(const ct of this.cars){if(ct===A||!ct.alive||ct.way===m||(ct.dir===1?ct.way.b:ct.way.a)!==v)continue;const ut=ct.way.len-ct.s;if(!(ut>E+24||ct.v<1.2&&ut>E-1)&&Math.sin(ct.yaw)*W.dx+Math.cos(ct.yaw)*W.dz<-.6){nt=!0;break}}if(!nt&&e.speed>3){const ct=this.R.nodes[v],ut=ct.x-i,tt=ct.z-r,mt=Math.hypot(ut,tt);mt<E+30&&mt>2&&(e.vx*ut+e.vz*tt)/(mt*e.speed)>.8&&(e.vx*W.dx+e.vz*W.dz)/e.speed<-.6&&(nt=!0)}nt&&(g=Math.min(g,Math.max(0,Math.sqrt(Math.max(0,2*3.5*(rt-1))))),A.v<.5&&(A.yieldT+=t))}}else if(p<30){const j=this.junc(v);if(j.n>=3){const rt=this.hold.get(v),W=Math.max(0,Math.sqrt(Math.max(0,2*3.5*(p-7))));if(j.pri&&this.rank(m.code)===j.top)A.nx||this.pickNext(A),A.nd<.75&&p<18&&(g=Math.min(g,6.5)),rt&&rt.a!==A&&rt.in&&!rt.pri?g=Math.min(g,W):(!rt||!rt.pri||rt.a===A)&&this.hold.set(v,{a:A,t:2.5,pri:!0,in:p<7,age:rt&&rt.a===A?rt.age:0});else if(p<18){g=Math.min(g,6.5);const nt=A.yieldT>9,ct=!!rt&&rt.a!==A&&rt.age>6;rt&&rt.a!==A&&!ct&&!(nt&&!rt.in)?(g=Math.min(g,W),A.v<.5&&(A.yieldT+=t)):p<11&&this.hold.set(v,{a:A,t:5,pri:!1,in:p<7||nt||ct||!!rt&&rt.a===A&&rt.in,age:rt&&rt.a===A?rt.age:0})}}}const x=this.pose(m,A.s,A.dir,A.lane);let I=1e9,_=!1;const C=(j,rt,W,nt)=>{const ct=j-x.x,ut=rt-x.z,tt=ct*x.dx+ut*x.dz;if(tt<=0||tt>30)return;const mt=Math.abs(-ct*x.dz+ut*x.dx);if(!(mt>2.2)){if(nt!==void 0&&Math.sin(nt)*x.dx+Math.cos(nt)*x.dz<-.5){if(mt>1.1)return;tt<14&&(_=!0)}I=Math.min(I,tt-W/2-A.len/2)}};A.ghostT>0?A.ghostT-=t:A.stuckT>30&&!A.atRed&&(A.ghostT=5,A.stuckT=0);const B=A.ghostT>0;if(!B)for(const j of this.cars)j!==A&&j.alive&&Math.abs(j.x-x.x)<32&&Math.abs(j.z-x.z)<32&&C(j.x,j.z,j.len,j.yaw);if(_&&A.v<.4?(A.faceT+=t,A.faceT>2.5&&(A.ghostT=4,A.faceT=0)):A.faceT=0,C(i,r,4.4),!B){for(let j=0;j<this.blockers.length;j+=4)if(Math.abs(this.blockers[j]-x.x)<34&&Math.abs(this.blockers[j+1]-x.z)<34){if(this.blockers[j+2]*x.dx+this.blockers[j+3]*x.dz<-.3)continue;C(this.blockers[j],this.blockers[j+1],9.6)}}if(A.pedWait<6){let j=!1;for(const rt of this.peds){if(!rt.alive||Math.abs(rt.x-x.x)>16||Math.abs(rt.z-x.z)>16)continue;const W=rt.x-x.x,nt=rt.z-x.z,ct=W*x.dx+nt*x.dz;ct<=A.len/2||ct>14+A.len/2||Math.abs(-W*x.dz+nt*x.dx)>1.35||(I=Math.min(I,ct-A.len/2-.4),j=!0)}j&&A.v<.5?A.pedWait+=t:j||(A.pedWait=0)}else A.pedWait+=t,A.pedWait>9&&(A.pedWait=0);I<1e8&&(g=Math.min(g,Math.max(0,(I-3)*.9)),I<6&&Math.hypot(i-x.x,r-x.z)<9&&e.speed<1&&(A.honk+=t)),A.brk=g<A.v-.3||A.v<.3&&g<.3?1:Math.max(0,A.brk-t*4);const y=g>A.v?2.6:6;if(A.v+=Math.sign(g-A.v)*Math.min(Math.abs(g-A.v),y*t),A.s+=A.v*t,A.stuckT=A.v<.3&&!A.atRed?A.stuckT+t:A.v<.3?A.stuckT:0,A.stuckT>45&&Math.hypot(A.x-i,A.z-r)>90){A.alive=!1;continue}let M=!1;if(A.s>=m.len){const j=this.hold.get(v);j&&j.a===A&&(j.t=Math.min(j.t,j.pri?.7:1.6));const rt=A.s-m.len;if(!this.nextWay(A)){A.alive=!1;continue}A.s=rt,M=!0}const S=this.pose(A.way,A.s,A.dir,A.lane);M&&A.x!==0&&(A.ox=A.x+Math.sin(A.yaw)*A.v*t-S.x,A.oz=A.z+Math.cos(A.yaw)*A.v*t-S.z,Math.hypot(A.ox,A.oz)>9&&(A.ox=A.oz=0));const w=Math.exp(-t*Math.max(.8,A.v*.28));A.ox*=w,A.oz*=w;const D=S.x+A.ox,P=S.z+A.oz,Q=D-A.x,F=P-A.z,G=Math.hypot(Q,F);let H=(G>.02&&A.x!==0&&G<3?Math.atan2(Q,F):Math.atan2(S.dx,S.dz))-A.yaw;H=Math.atan2(Math.sin(H),Math.cos(H)),A.yaw+=H*Math.min(1,t*7),A.ob.vx=Q/Math.max(t,.001),A.ob.vz=F/Math.max(t,.001),A.x=D,A.z=P;const J=A.way.ys?S.y:this.G.H(S.x+S.dx*1.5,S.z+S.dz*1.5),st=A.way.ys?S.y:this.G.H(S.x-S.dx*1.5,S.z-S.dz*1.5);if(A.y=A.way.ys?S.y+.05:(J+st)/2,A.pitch=Math.atan2(J-st,3),A.way.ys)A.roll=0;else{const j=this.G.H(S.x-S.dz*.8,S.z+S.dx*.8),rt=this.G.H(S.x+S.dz*.8,S.z-S.dx*.8);A.roll+=(Math.atan2(j-rt,1.6)-A.roll)*Math.min(1,t*8),A.y=Math.max(A.y,(j+rt)/2-.05)}A.ob.x=A.x,A.ob.z=A.z}this.obstacles=this.cars.filter(A=>A.alive&&Math.hypot(A.x-i,A.z-r)<30).map(A=>A.ob),this.updateParked(i,r);let c=0;const l=[0,0,0,0,0,0],h=this.tmpM,d=this.q,f=this.P,u=this.S;for(const A of this.cars){if(!A.alive)continue;this.e.set(-A.pitch,A.yaw,-A.roll,"YXZ"),d.setFromEuler(this.e),f.set(A.x,A.y,A.z),h.compose(f,d,u);const m=this.kindMesh[A.kind];l[A.kind]>=m.instanceMatrix.count||(m.setMatrixAt(l[A.kind],h),m.setColorAt(l[A.kind]++,A.col),c<this.beamMesh.instanceMatrix.count&&(this.beamMesh.setMatrixAt(c,h),A.kind===0||A.kind===2?(this.headMesh.setMatrixAt(c,h),this.tailMesh.setMatrixAt(c,h),this.tailMesh.setColorAt(c,A.brk>.3?rE:oE)):(this.headMesh.setMatrixAt(c,bh),this.tailMesh.setMatrixAt(c,bh)),c++))}this.kindMesh.forEach((A,m)=>{A.count=l[m],A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0)}),this.headMesh.count=this.tailMesh.count=this.beamMesh.count=c,this.beamMat.opacity=n*.3,this.beamMesh.visible=n>.05;for(const A of[this.headMesh,this.tailMesh,this.beamMesh])A.instanceMatrix.needsUpdate=!0;this.tailMesh.instanceColor&&(this.tailMesh.instanceColor.needsUpdate=!0),this.updatePeds(t,e)}near(t,e,n){for(const i of this.cars)if(i.alive&&Math.abs(i.x-t)<n&&Math.abs(i.z-e)<n)return!0;return!1}pedSide(t,e=1){if(t.code===7)return(Math.random()-.5)*t.width*.8;const n=t.width/2+.7+Math.random()*1.3;return t.oneway&&t.code<=5?n*e:n*(Math.random()<.5?-1:1)}spawnPed(t,e,n,i){for(let r=0;r<20;r++){const o=this.R.nearest(e+(Math.random()-.5)*360,n+(Math.random()-.5)*360,50,aE);if(!o)continue;const a=Math.hypot(o.px-e,o.pz-n);if(a<(i?12:80)||a>180)continue;const c=o.w,l=Math.random()<.5?1:-1,h=c.cum[o.k]+(c.cum[o.k+1]-c.cum[o.k])*o.t,d=t||{},f=Math.random()<.07;Object.assign(d,{way:c,dir:l,s:l===1?h:c.len-h,side:this.pedSide(c,l),v:1.05+Math.random()*.6,ex:0,ez:0,tx:0,tz:0,hold:0,ox:0,oz:0,nw:-1,ne:0,ns:0,cu:1,cx0:0,cz0:0,cd:1,chk:Math.random(),x:0,y:0,z:0,yaw:0,ph:Math.random()*6,col:new Y(this.rnd(Sh)),col2:new Y(this.rnd(Ih)),variant:Math.random()<.45?0:Math.random()<.7?1:2,alive:!0,wait:0,sc:f?.6+Math.random()*.12:.9+Math.random()*.18,run:0});{const u=this.pose(d.way,d.s,d.dir,d.side);d.x=u.x,d.z=u.z,d.yaw=Math.atan2(u.dx,u.dz)}return d}return null}pedDist(t){const e=this.sig.stopDist(t);if(e>0)return e-2.2;let n=this.pedD.get(t);if(n===void 0){n=0;for(const i of this.R.nodes[t].ways){const r=this.R.ways[i.w];r.code!==7&&r.code!==8&&(n=Math.max(n,r.width/2))}n=Math.max(2,n+1.2),this.pedD.set(t,n)}return n}pedTurn(t){const e=t.way,n=t.dir===1?e.b:e.a,i=this.R.nodes[n],r=this.sig.stopDist(n),o=this.pedDist(n),a=t.x-t.ex,c=t.z-t.ez;if(t.nw<0){const A=i.ways.filter(x=>{const I=this.R.ways[x.w];return x.w!==e.i&&I.code>=2&&I.code<=7&&!I.bridge&&I.len>7});if(!A.length||Math.random()<.15){t.dir=t.dir===1?-1:1,t.s=Math.min(Math.max(.5,e.len-3),o),t.side=-t.side;return}const m=this.rnd(A),g=this.R.ways[m.w],p=m.end===0?1:-1,v=Math.max(.5,Math.min(g.len-3,o));let E=this.pedSide(g,p);if(g.code!==7&&!(g.oneway&&g.code<=5)){const x=this.pose(g,v,p,E),I=this.pose(g,v,p,-E);Math.hypot(I.x-a,I.z-c)<Math.hypot(x.x-a,x.z-c)&&(E=-E)}t.nw=m.w,t.ne=m.end,t.ns=E}const l=this.R.ways[t.nw],h=t.ne===0?1:-1,d=Math.max(.5,Math.min(l.len-3,o)),f=this.pose(l,d,h,t.ns),u=Math.hypot(f.x-a,f.z-c);if(r>0&&u>5){const A=this.pose(e,t.s,t.dir,0),m=(f.x-A.x)*-A.dz+(f.z-A.z)*A.dx,g=e.code!==7&&Math.abs(m)>1.5&&m*t.side<0,p=this.sig.state(n,e.i);if(g?p!=="r":p!=="g"){t.wait=.4;return}}t.way=l,t.dir=h,t.s=d,t.side=t.ns,t.nw=-1,t.ox=t.oz=0,u>.3&&u<45&&(t.cx0=a,t.cz0=c,t.cd=u,t.cu=0)}updatePeds(t,e){const n=e.x,i=e.z,r=e.speed;for(;this.peds.length<this.nPed;){const u=this.spawnPed(null,n,i,!0);if(!u)break;this.peds.push(u),Math.random()<.3&&this.peds.length<this.nPed&&this.peds.push({...u,side:u.side+(u.side<0?-.62:.62),ph:u.ph+1.7,col:new Y(this.rnd(Sh)),col2:new Y(this.rnd(Ih)),variant:Math.floor(Math.random()*3),sc:.9+Math.random()*.18})}for(const u of this.peds)if(!u.alive||Math.hypot(u.x-n,u.z-i)>215){const A=this.spawnPed(u,n,i,!1);u.alive=!!A}let o=0;const a=[0,0,0],c=this.tmpM,l=this.q,h=this.P,d=new U,f=this.e;for(const u of this.peds){if(!u.alive)continue;d.setScalar(u.sc);const A=u.x-n,m=u.z-i,g=Math.hypot(A,m);if(u.run=Math.max(0,u.run-t*1.5),g<16&&r>1.5){const H=e.vx/r,J=e.vz/r,st=A*H+m*J,j=-A*J+m*H;if(st>-1.5&&st<3+r*1.25&&Math.abs(j)<2.4){const rt=j>=0?1:-1,W=3.1-Math.abs(j);u.tx=u.ex-J*rt*W,u.tz=u.ez+H*rt*W;const nt=Math.hypot(u.tx,u.tz);nt>5&&(u.tx*=5/nt,u.tz*=5/nt),u.hold=1.6,u.run=1}}if(u.hold>0)u.hold-=t;else{const H=Math.exp(-t*.9);u.tx*=H,u.tz*=H}const p=Math.min(1,t*6);u.ex+=(u.tx-u.ex)*p,u.ez+=(u.tz-u.ez)*p;const v=u.wait<=0;if(v?u.cu<1?u.cu=Math.min(1,u.cu+u.v*t/u.cd):u.s+=u.v*t:u.wait-=t,u.cu>=1&&v){const H=this.pedDist(u.dir===1?u.way.b:u.way.a);u.s>u.way.len-H&&(u.s=Math.max(0,u.way.len-H),this.pedTurn(u))}if(u.chk-=t,u.chk<=0&&u.cu>=1&&u.way.code!==7){u.chk=.8+Math.random()*.4;const H=this.pose(u.way,u.s,u.dir,u.side),J=this.R.nearest(H.x,H.z,12,st=>st!==u.way&&st.code!==7&&st.code!==8&&!st.bridge);J&&J.d<this.R.halfAt(J.w,J.k,J.t)+.4&&Math.abs(u.side)<u.way.width/2+9&&(u.side+=Math.sign(u.side||1)*1.2)}const E=this.pose(u.way,u.s,u.dir,u.side);let x=E.x+u.ex,I=E.z+u.ez;u.cu<1&&(x=u.cx0+(E.x-u.cx0)*u.cu+u.ex,I=u.cz0+(E.z-u.cz0)*u.cu+u.ez);{const H=x-n,J=I-i,st=Math.hypot(H,J);if(st<1.5&&st>.01){const j=(1.5-st)/st;u.ex+=H*j,u.ez+=J*j,u.tx=u.ex,u.tz=u.ez,u.hold=1,x+=H*j,I+=J*j}}const _=x-u.x,C=I-u.z,B=Math.hypot(_,C),y=B/Math.max(t,.001);let S=(B>.004&&B<2?Math.atan2(_,C):Math.atan2(E.dx,E.dz))-u.yaw;S=Math.atan2(Math.sin(S),Math.cos(S)),u.yaw+=S*Math.min(1,t*9);const w=y>.25&&B<2;if(w&&(u.ph+=Math.min(y,5)*t*3.6),u.x=x,u.z=I,u.y=this.G.H(x,I)+(u.way.code!==7&&u.cu>=1?.12:.03),o>=this.nPed)continue;const D=w?Math.sin(u.ph)*(.5+.35*u.run):0,P=w?Math.abs(Math.cos(u.ph))*.035*u.sc:0,Q=Math.sin(u.yaw),F=Math.cos(u.yaw),G=u.y+P;f.set(w?.05+.12*u.run:0,u.yaw,0,"YXZ"),l.setFromEuler(f),h.set(u.x,G,u.z),c.compose(h,l,d);const N=this.pedBodies[u.variant];N.setMatrixAt(a[u.variant],c),N.setColorAt(a[u.variant]++,u.col);for(let H=0;H<4;H++){const J=H<2,st=(H%2?1:-1)*(J?Yr.shoulderX:Yr.hipX)*u.sc,j=(J?Yr.shoulder:Yr.hip)*u.sc,rt=(H%2?1:-1)*(J?-D*.8:D);!J&&u.variant===2?f.set(rt*.35,u.yaw,0,"YXZ"):f.set(rt,u.yaw,0,"YXZ"),l.setFromEuler(f),h.set(u.x+F*st,G+j,u.z-Q*st),c.compose(h,l,d);const W=this.pedLimbs[H];W.setMatrixAt(o,c),W.setColorAt(o,J?u.col:u.col2)}o++}this.pedBodies.forEach((u,A)=>{u.count=a[A],u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)});for(const u of this.pedLimbs)u.count=o,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0);this.updateCats(n,i,r)}updateCats(t,e,n){if(!this.catMesh){const i=o=>(o=o.index?o.toNonIndexed():o,o.deleteAttribute("uv"),o),r=fe([i(new we(1,8,6).scale(.1,.15,.13).translate(0,.15,0)),i(new we(1,8,6).scale(.085,.1,.09).translate(0,.2,.05)),i(new we(.075,8,6).translate(0,.35,.07)),i(new or(.03,.06,4).translate(-.045,.43,.06)),i(new or(.03,.06,4).translate(.045,.43,.06)),i(new ne(.018,.022,.3,5).rotateZ(Math.PI/2).rotateY(.5).translate(.1,.03,-.12))]);this.catMesh=new ae(r,new Ae,14),this.catMesh.count=0,this.catMesh.frustumCulled=!1,this.catMesh.castShadow=!0,this.carMesh.parent.add(this.catMesh)}if(Math.hypot(t-this.catAt[0],e-this.catAt[1])>40){this.catAt=[t,e];const i=150,r=[],o=["#d98a3d","#2a2a2a","#f1ede4","#8a8a86","#c9a26b","#5b4a3a","#e6c9a0"],a=(l,h,d)=>{const f=Math.sin(l*12.9898+h*78.233+d*37.719)*43758.5453;return f-Math.floor(f)};for(const l of this.R.ways)if(!(l.code<4||l.code>7||l.bridge||l.len<24||Math.hypot(l.pts[0]-t,l.pts[1]-e)>i+l.len))for(let h=0,d=Math.max(1,Math.round(l.len/35));h<d;h++){if(a(l.i,h,3)>.16*Math.min(1,l.len/35))continue;const f=a(l.i,h,5)<.5?-1:1,u=this.pose(l,Math.min(l.len-6,12+h*35),1,f*(l.width/2+2.1)),A=Math.hypot(u.x-t,u.z-e);A<i&&r.push([u.x,u.z,Math.atan2(u.dx,u.dz)-f*(1.2+a(l.i,h,9)),Math.floor(a(l.i,h,11)*o.length),A])}r.sort((l,h)=>l[4]-h[4]),this.cats=r.slice(0,14);const c=new Y;this.cats.forEach(([l,h,d,f],u)=>{this.q.setFromAxisAngle(new U(0,1,0),d),this.P.set(l,this.G.H(l,h)+.1,h),this.tmpM.compose(this.P,this.q,this.S),this.catMesh.setMatrixAt(u,this.tmpM),this.catMesh.setColorAt(u,c.set(o[f]))}),this.catMesh.count=this.cats.length,this.catMesh.instanceMatrix.needsUpdate=!0,this.catMesh.instanceColor&&(this.catMesh.instanceColor.needsUpdate=!0)}this.meowT-=1/60,this.meowT<0&&n<4&&this.cats.some(i=>Math.hypot(i[0]-t,i[1]-e)<9)&&(this.meowT=7+Math.random()*8,this.onMeow?.())}updateParked(t,e){if(this.parkMesh||(this.parkMesh=new ae(this.carMesh.geometry,this.carMesh.material,this.nPark),this.parkMesh.castShadow=!0,this.parkMesh.frustumCulled=!1,this.parkMesh.count=0,this.carMesh.parent.add(this.parkMesh)),Math.hypot(t-this.parkAt[0],e-this.parkAt[1])>50){this.parkAt=[t,e];const n=230,i=[],r=(f,u,A)=>{const m=Math.sin(f*12.9898+u*78.233+A*37.719)*43758.5453;return m-Math.floor(m)};for(const f of this.R.ways){const u=this.parkSides(f);if(!u)continue;const A=u===2;if(Math.hypot(f.pts[0]-t,f.pts[1]-e)>n+f.len)continue;const m=6.4,g=Math.floor((f.len-22)/m);for(let p=0;p<g;p++)for(const v of A?[-1,1]:[1]){if(r(f.i,p,v)>.42)continue;const E=11+(p+.5)*m,x=f.width/2,I=this.pose(f,E,1,v*(x-1.08));if(f.hw&&this.R.halfAt(f,Math.min(f.hw.length-2,Math.floor(E/5)))<x-.2)continue;const _=Math.hypot(I.x-t,I.z-e);_>n||i.push([I.x,I.z,Math.atan2(I.dx,I.dz)+(v<0&&!f.oneway?Math.PI:0),Math.floor(r(f.i,p,7)*oo.length),_])}}i.sort((f,u)=>f[4]-u[4]);const o=this.tmpM,a=this.q,c=this.P,l=this.S,h=new Y;let d=0;this.parked=[];for(const[f,u,A,m]of i.slice(0,this.nPark)){const g=this.G.H(f+Math.sin(A)*1.4,u+Math.cos(A)*1.4),p=this.G.H(f-Math.sin(A)*1.4,u-Math.cos(A)*1.4);this.e.set(-Math.atan2(g-p,2.8),A,0,"YXZ"),a.setFromEuler(this.e),c.set(f,(g+p)/2,u),o.compose(c,a,l),this.parkMesh.setMatrixAt(d,o),this.parkMesh.setColorAt(d++,h.set(oo[m]==="#f2c200"?"#8a8f96":oo[m]));for(const v of[-1.1,1.1])this.parked.push({x:f+Math.sin(A)*v,z:u+Math.cos(A)*v,r:-.25,vx:0,vz:0})}this.parkMesh.count=d,this.parkMesh.instanceMatrix.needsUpdate=!0,this.parkMesh.instanceColor&&(this.parkMesh.instanceColor.needsUpdate=!0)}for(const n of this.parked)Math.abs(n.x-t)<12&&Math.abs(n.z-e)<12&&this.obstacles.push(n)}dots(){return this.cars.filter(t=>t.alive).map(t=>[t.x,t.z])}}const mn=4;class lE{constructor(t,e,n){this.cv=t;const[i,r,o,a]=n.bounds;this.x0=i,this.z0=r;const c=Math.ceil((o-i)/mn),l=Math.ceil((a-r)/mn);this.bg=document.createElement("canvas"),this.bg.width=c,this.bg.height=l;const h=this.bg.getContext("2d"),d=h.createImageData(c,l);for(let f=0;f<l;f++)for(let u=0;u<c;u++){const A=n.kindAt(i+u*mn,r+f*mn),m=(f*c+u)*4,g=A===1?[38,70,92]:A===2?[70,92,58]:[58,60,64];d.data[m]=g[0],d.data[m+1]=g[1],d.data[m+2]=g[2],d.data[m+3]=255}h.putImageData(d,0,0),h.lineCap=h.lineJoin="round";for(const f of[0,1])for(const u of e.ways){if(u.code===8)continue;const A=u.code<=3;if(f===0&&!A)h.strokeStyle="#8b8d92",h.lineWidth=Math.max(1.2,u.width/mn);else if(f===1&&A)h.strokeStyle="#d9d2bd",h.lineWidth=Math.max(2,u.width/mn);else continue;h.beginPath();for(let m=0;m<u.pts.length;m+=2){const g=(u.pts[m]-i)/mn,p=(u.pts[m+1]-r)/mn;m?h.lineTo(g,p):h.moveTo(g,p)}h.stroke()}this.ctx=t.getContext("2d")}draw(t,e,n,i,r=[]){const o=this.cv,a=this.ctx,c=o.classList.contains("big"),l=c?600:300;o.width!==l&&(o.width=o.height=l);const h=c?.5:1.15;a.save(),a.fillStyle="#26292e",a.fillRect(0,0,l,l),a.translate(l/2,l/2),c||a.rotate(Math.PI+t.yaw),a.scale(h,h);const d=(t.x-this.x0)/mn,f=(t.z-this.z0)/mn;a.drawImage(this.bg,-d,-f);const u=(A,m)=>[(A-this.x0)/mn-d,(m-this.z0)/mn-f];if(n.length>=4){a.strokeStyle="#ffd84a",a.lineWidth=3.2/h*1.6,a.lineJoin=a.lineCap="round",a.beginPath();for(let A=0;A<n.length;A+=2){const[m,g]=u(n[A],n[A+1]);A?a.lineTo(m,g):a.moveTo(m,g)}a.stroke()}a.fillStyle="#e8e8e8";for(const[A,m]of i.dots()){const[g,p]=u(A,m);a.fillRect(g-1.2,p-1.2,2.4,2.4)}a.textAlign="center",a.textBaseline="middle";for(const A of r){const[m,g]=u(A.x,A.z);a.save(),a.translate(m,g),c||a.rotate(-(Math.PI+t.yaw)),a.scale(1/h,1/h),a.font=`bold ${c?20:15}px system-ui, sans-serif`,a.lineWidth=3,a.strokeStyle="#1b1e24",a.fillStyle=A.found?"#ffd84a":"#ffffff";const p=A.found?"★":"?";a.strokeText(p,0,0),a.fillText(p,0,0),c&&A.found&&(a.font="12px system-ui, sans-serif",a.strokeText(A.name,0,16),a.fillStyle="#fff",a.fillText(A.name,0,16)),a.restore()}if(e){const[A,m]=u(e.x,e.z);a.fillStyle="#ffd84a",a.strokeStyle="#1b1e24",a.lineWidth=2/h,a.beginPath(),a.arc(A,m,7/h,0,Math.PI*2),a.fill(),a.stroke()}a.restore(),a.save(),a.translate(l/2,l/2),c&&a.rotate(-t.yaw+Math.PI),a.fillStyle="#f2c200",a.strokeStyle="#1b1e24",a.lineWidth=2,a.beginPath(),a.moveTo(0,-12),a.lineTo(8,9),a.lineTo(0,4),a.lineTo(-8,9),a.closePath(),a.fill(),a.stroke(),a.restore()}}const Bh=700;class hE{constructor(){this.group=new Te,this.pos=new Float32Array(Bh*18),this.head=0,this.last=[null,null],this.NS=90,this.sp=new Float32Array(270),this.sc=new Float32Array(360),this.age=new Float32Array(90).fill(9),this.sh=0,this.emit=0,this.shade=new Float32Array(90).fill(.82);const t=new ie;t.setAttribute("position",new re(this.pos,3)),this.mesh=new Gt(t,new Ye({color:789517,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-10})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.group.add(this.mesh);const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(.5,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,64,64);const r=new ie;r.setAttribute("position",new re(this.sp,3)),r.setAttribute("color",new re(this.sc,4)),this.smoke=new Dc(r,new Ro({map:new ri(e),size:2.4,sizeAttenuation:!0,transparent:!0,vertexColors:!0,depthWrite:!1})),this.smoke.frustumCulled=!1,this.smoke.renderOrder=6,this.group.add(this.smoke);for(let o=0;o<this.NS;o++)this.sp[o*3+1]=-999}puff(t,e,n,i=.82){const r=this.sh;this.sh=(this.sh+1)%this.NS,this.sp[r*3]=t,this.sp[r*3+1]=e,this.sp[r*3+2]=n,this.age[r]=0,this.shade[r]=i}update(t,e,n,i,r){if(e>.12){for(let o=0;o<2;o++){const a=n[o],c=this.last[o];if(c&&Math.hypot(a[0]-c[0],a[2]-c[2])<3&&Math.hypot(a[0]-c[0],a[2]-c[2])>.12){const l=this.head*18,h=.11,d=this.pos;this.head=(this.head+1)%Bh;const f=[c[0]-i*h,c[1]+.03,c[2]-r*h],u=[c[0]+i*h,c[1]+.03,c[2]+r*h],A=[a[0]-i*h,a[1]+.03,a[2]-r*h],m=[a[0]+i*h,a[1]+.03,a[2]+r*h];d.set([...f,...A,...u,...u,...A,...m],l),this.last[o]=a}else(!c||Math.hypot(a[0]-c[0],a[2]-c[2])>=3)&&(this.last[o]=a)}for(this.mesh.geometry.attributes.position.needsUpdate=!0,this.emit+=t*30*e;this.emit>1;){this.emit-=1;const o=n[Math.random()*2|0],a=this.sh;this.sh=(this.sh+1)%this.NS,this.sp[a*3]=o[0]+(Math.random()-.5)*.4,this.sp[a*3+1]=o[1]+.25,this.sp[a*3+2]=o[2]+(Math.random()-.5)*.4,this.age[a]=0,this.shade[a]=.82}}else this.last[0]=this.last[1]=null;for(let o=0;o<this.NS;o++){const a=this.age[o]+=t;if(a>1.6){this.sc[o*4+3]=0;continue}this.sp[o*3+1]+=t*.9;const c=1-a/1.6;this.sc[o*4]=this.sc[o*4+1]=this.sc[o*4+2]=this.shade[o],this.sc[o*4+3]=(this.shade[o]<.5?.5:.3)*c}this.smoke.geometry.attributes.position.needsUpdate=!0,this.smoke.geometry.attributes.color.needsUpdate=!0}}const uE={ayasofya:"537’de İmparator I. Justinianus döneminde tamamlandı.",sultanahmet:"1609–1617 arasında yapıldı; altı minarelidir. Mimarı Sedefkâr Mehmed Ağa.",yenicami:"Yapımına 1597’de başlandı, 1665’te tamamlandı.",galata:"1348’de Cenevizliler tarafından yapıldı.",rustempasa:"Mimar Sinan’ın eseri (1560’lar); İznik çinileriyle ünlüdür.",nusretiye:"II. Mahmud yaptırdı, 1826’da tamamlandı. Mimarı Krikor Balyan.",ayatriada:"Taksim’deki Rum Ortodoks kilisesi; 1880’de ibadete açıldı.",stantoine:"İstiklal Caddesi’ndeki Katolik kilisesi; 1912’de tamamlandı. Mimarı Giulio Mongeri.",topkapi:"Fatih Sultan Mehmed 1460’larda yaptırdı; yaklaşık 400 yıl Osmanlı sarayı oldu.",dikilitas:"MÖ 15. yüzyılda Mısır’da III. Thutmose için yapıldı; 390’da I. Theodosius buraya diktirdi.",ormedikilitas:"Yapım tarihi kesin bilinmiyor; 10. yüzyılda VII. Konstantinos onarttı.",yilanlisutun:"MÖ 479’daki Plataia zaferi anısına Delfi’de dikildi; 4. yüzyılda buraya getirildi.",almancesmesi:"Alman İmparatoru II. Wilhelm’in hediyesi; 1901’de açıldı."},AE={topkapi:170,ayasofya:110,sultanahmet:110,yenicami:90,stantoine:70};class fE{constructor(t,e,n){this.R=t,this.lms=e,this.ui=n,this.found=new Set,this.ways=new Set,this.km=0,this.total=0,this.done=0,this.saveT=0,this.cardT=0,this.lastX=NaN,this.lastZ=NaN,this.chipT=0;for(const i of t.ways)i.code!==8&&(this.total+=i.len);try{const i=JSON.parse(localStorage.getItem("drv2_explore")||"null");if(i){for(const o of i.lm||[])e.some(a=>a.id===o)&&this.found.add(o);let r=i.ways||[];if(i.v!==2&&t.parts){const o=[];let a=0;for(const l of t.parts)o.push(a),a+=l;const c=r;r=[];for(const l of c)for(let h=0;h<(t.parts[l]??0);h++)r.push(o[l]+h)}for(const o of r)t.ways[o]&&!this.ways.has(o)&&(this.ways.add(o),t.ways[o].code!==8&&(this.done+=t.ways[o].len));this.km=i.km||0}}catch{}this.chip()}get markers(){return this.lms.map(t=>({x:t.x,z:t.z,found:this.found.has(t.id),name:t.name}))}get percent(){return this.total?this.done/this.total*100:0}chip(){this.ui.chip.textContent=`🧭 ${this.found.size}/${this.lms.length} · %${this.percent.toFixed(1).replace(".",",")} sokak · ${this.km.toFixed(1).replace(".",",")} km`}save(){try{localStorage.setItem("drv2_explore",JSON.stringify({v:2,lm:[...this.found],ways:[...this.ways],km:Math.round(this.km*100)/100}))}catch{}}reset(){this.found.clear(),this.ways.clear(),this.km=0,this.done=0,this.save(),this.chip()}update(t,e){if(!Number.isNaN(this.lastX)){const i=Math.hypot(e.x-this.lastX,e.z-this.lastZ);i<20&&(this.km+=i/1e3)}this.lastX=e.x,this.lastZ=e.z;const n=this.R.nearest(e.x,e.z,7,i=>i.code!==8,e.y);n&&!this.ways.has(n.w.i)&&(this.ways.add(n.w.i),this.done+=n.w.len);for(const i of this.lms)this.found.has(i.id)||Math.hypot(i.x-e.x,i.z-e.z)<(AE[i.id]??i.r??55)&&(this.found.add(i.id),this.save(),this.chip(),this.ui.cardTitle.textContent=`Keşfedildi: ${i.name}  (${this.found.size}/${this.lms.length})`,this.ui.cardText.textContent=i.fact||uE[i.id]||"",this.ui.card.classList.add("on"),this.cardT=9,this.ui.chime());this.cardT>0&&(this.cardT-=t,this.cardT<=0&&this.ui.card.classList.remove("on")),this.chipT+=t,this.chipT>1&&(this.chipT=0,this.chip()),this.saveT+=t,this.saveT>15&&(this.saveT=0,this.save())}}function dE(s){const t=document.createElement("canvas");t.width=t.height=s;const e=t.getContext("2d"),n=e.createImageData(s,s),i=new Float32Array(s*s);for(let o=0;o<4;o++){const a=4<<o,c=1/(o+1),l=[];for(let h=0;h<(a+1)*(a+1);h++)l.push(Math.random());for(let h=0;h<s;h++)for(let d=0;d<s;d++){const f=d/s*a,u=h/s*a,A=Math.floor(f),m=Math.floor(u),g=f-A,p=u-m,v=l[m*(a+1)+A],E=l[m*(a+1)+(A+1)%a],x=l[(m+1)%a*(a+1)+A],I=l[(m+1)%a*(a+1)+(A+1)%a],_=C=>C*C*(3-2*C);i[h*s+d]+=(v*(1-_(g))+E*_(g))*(1-_(p))*c+(x*(1-_(g))+I*_(g))*_(p)*c}}for(let o=0;o<s;o++)for(let a=0;a<s;a++){const c=i[o*s+(a+1)%s]-i[o*s+(a-1+s)%s],l=i[(o+1)%s*s+a]-i[(o-1+s)%s*s+a],h=(o*s+a)*4;n.data[h]=128+c*160,n.data[h+1]=128+l*160,n.data[h+2]=255,n.data[h+3]=255}e.putImageData(n,0,0);const r=new ri(t);return r.wrapS=r.wrapT=ys,r}class pE{constructor(t){this.tex=dE(t?128:256),this.tex.repeat.set(160,160),this.mat=new Km({color:"#3f8ba3",specular:"#cfd8dc",shininess:170,normalMap:this.tex,normalScale:new At(.5,.5),transparent:!0,opacity:.94}),this.mesh=new Gt(new on(16e3,16e3).rotateX(-Math.PI/2),this.mat),this.mesh.position.y=0,this.mesh.receiveShadow=!1,this.mesh.renderOrder=1,this.mesh.name="sea"}update(t,e,n){this.mesh.position.set(Math.round(n.x/100)*100,0,Math.round(n.z/100)*100),this.tex.offset.set(t*.004%1+this.mesh.position.x/100,t*.0025%1+this.mesh.position.z/100);const i=new Y("#3f8ba3"),r=new Y("#081320");this.mat.color.copy(i).lerp(r,e.night).lerp(new Y("#4d5d66"),Math.max(0,e.fogAmt*.5)),this.mat.specular.setScalar((.24*(1-e.night)+.22*e.night)*(1-e.rainAmt*.5)),this.mat.normalScale.setScalar(.5+e.rainAmt*.4)}}function qu(s){s.index&&(s=s.toNonIndexed());const t=Object.keys(s.attributes);for(const e of t){const n=s.attributes[e],i=n.itemSize,r=n.array;for(let o=0;o<n.count;o+=3)for(let a=0;a<i;a++){const c=r[(o+1)*i+a];r[(o+1)*i+a]=r[(o+2)*i+a],r[(o+2)*i+a]=c}}return s.computeVertexNormals(),s}function $n(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new Y(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new re(i,3)),s.clearGroups(),s}function gE(){const s=(n,i,r,o,a)=>{const c=new Rs;return c.moveTo(-n,-i*.42),c.lineTo(-n,i*.2),c.quadraticCurveTo(-n,i*.42,0,i*.5),c.quadraticCurveTo(n,i*.42,n,i*.2),c.lineTo(n,-i*.42),c.quadraticCurveTo(n*.9,-i*.5,0,-i*.5),c.quadraticCurveTo(-n*.9,-i*.5,-n,-i*.42),$n(qu(new pr(c,{depth:o,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,r,0)),a)},t=(n,i,r,o,a,c)=>$n(new se(n,i,r).translate(0,o,a),c),e=[s(4.2,36,-.6,1,"#23262b"),s(4.3,36.4,.4,1.6,"#f3f1ea"),t(7.4,2.3,24,3.15,-1,"#f3f1ea"),t(7.5,.8,22,3.3,-1,"#1e2a36"),t(6.4,2.1,15,5.3,-2,"#f3f1ea"),t(6.5,.7,13.5,5.5,-2,"#1e2a36"),t(7.8,.14,25,4.34,-1,"#d9d5c8"),t(6.8,.14,16,6.4,-2,"#d9d5c8"),t(3.6,1.7,3.6,7.3,2.5,"#f3f1ea"),$n(new ne(.9,1.1,3.2,10).translate(0,8,-4),"#e0a020"),$n(new ne(.95,.95,.6,10).translate(0,9.5,-4),"#1b1b1d"),$n(new ne(.06,.06,4,5).translate(0,9.5,4),"#d9d5c8")];return fe(e)}function Xu(){const s=new Ae({vertexColors:!0});return s.onBeforeCompile=t=>{t.uniforms.uNight=Oc,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (vColor.b > vColor.r * 2.0 && vColor.b < 0.08) totalEmissiveRadiance += vec3(1.0, 0.75, 0.42) * 1.1 * uNight;`)},s}function Yu(){const s=document.createElement("canvas");s.width=32,s.height=128;const t=s.getContext("2d"),e=t.createLinearGradient(0,0,0,128);return e.addColorStop(0,"rgba(255,255,255,0.55)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(10,0),t.lineTo(22,0),t.lineTo(32,128),t.lineTo(0,128),t.fill(),new Ye({map:new ri(s),transparent:!0,depthWrite:!1})}class mE{constructor(t,e,n){this.group=new Te,this.boats=[],this.onHorn=null;const[i,r,o,a]=t.bounds,c=40,l=Math.floor((o-i)/c),h=Math.floor((a-r)/c),d=new Uint8Array(l*h);for(let I=0;I<h;I++)for(let _=0;_<l;_++){const C=i+(_+.5)*c,B=r+(I+.5)*c;let y=1;for(const[M,S]of[[0,0],[45,0],[-45,0],[0,45],[0,-45],[32,32],[-32,32],[32,-32],[-32,-32]])if(t.kindAt(C+M,B+S)!==Oi){y=0;break}d[I*l+_]=y}const f=(I,_)=>{const C=Math.floor((I-i)/c),B=Math.floor((_-r)/c);let y=-1,M=1e9;for(let S=Math.max(0,B-14);S<=Math.min(h-1,B+14);S++)for(let w=Math.max(0,C-14);w<=Math.min(l-1,C+14);w++)if(d[S*l+w]){const D=(w-C)**2+(S-B)**2;D<M&&(M=D,y=S*l+w)}return y},u=I=>{const _=new Int32Array(l*h).fill(-2);_[I]=-1;const C=[I];for(let B=0;B<C.length;B++){const y=C[B],M=y%l,S=y/l|0;for(const[w,D]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const P=M+w,Q=S+D;if(P<0||Q<0||P>=l||Q>=h)continue;const F=Q*l+P;!d[F]||_[F]!==-2||(_[F]=y,C.push(F))}}return{prev:_,reach:C}};for(const I of n)for(let _=0;_<I.length;_+=2){const C=Math.floor((I[_]-i)/c),B=Math.floor((I[_+1]-r)/c);for(let y=B-2;y<=B+2;y++)for(let M=C-2;M<=C+2;M++)M>=0&&y>=0&&M<l&&y<h&&(d[y*l+M]=0)}const A=I=>e.find(_=>_.name===I),m=I=>[I.x+I.ox*51,I.z+I.oz*51],g=[],p=(I,_)=>{if(!I)return;const C=f(...m(I));if(C<0)return;if(_){const S=f(...m(_));S>=0&&g.push([C,S,m(I),m(_)]);return}const{reach:B}=u(C);let y=C,M=-1e9;for(const S of B){const w=S%l,D=S/l|0,P=w+D*.5;P>M&&(M=P,y=S)}g.push([C,y,m(I),null])};p(A("KARAKÖY"),A("BEŞİKTAŞ")),p(A("EMİNÖNÜ")),p(A("KASIMPAŞA"),A("BALAT")||A("FENER")),p(A("SİRKECİ"),A("KABATAŞ")),this.nav={ok:d,nx:l,nz:h,x0:i,z0:r,ST:c};const v=gE(),E=Xu(),x=Yu();g.forEach(([I,_,C,B],y)=>{const{prev:M}=u(I);if(M[_]===-2)return;let S=[];for(let F=_;F>=0;F=M[F])S.push([i+(F%l+.5)*c,r+((F/l|0)+.5)*c]);S.reverse();for(let F=0;F<3;F++){const G=[S[0]];for(let N=0;N<S.length-1;N++){const H=S[N],J=S[N+1];G.push([H[0]*.75+J[0]*.25,H[1]*.75+J[1]*.25],[H[0]*.25+J[0]*.75,H[1]*.25+J[1]*.75])}G.push(S[S.length-1]),S=G}C&&S.unshift(C),B&&S.push(B);const w=[0];for(let F=1;F<S.length;F++)w.push(w[F-1]+Math.hypot(S[F][0]-S[F-1][0],S[F][1]-S[F-1][1]));if(w[w.length-1]<300)return;const D=new Te,P=new Gt(v,E);P.castShadow=!0,D.add(P);const Q=new Gt(new on(14,60).rotateX(-Math.PI/2).translate(0,.08,-46),x);Q.renderOrder=2,D.add(Q),this.group.add(D),this.boats.push({path:S.flat(),cum:w,len:w[w.length-1],s:y*.37%1*w[w.length-1],dir:y%2?-1:1,wait:0,obj:D,ph:y*2.1})})}update(t,e){for(const n of this.boats){n.wait>0?(n.wait-=t,n.wait<=0&&this.onHorn?.(n.obj.position.x,n.obj.position.z)):(n.s+=n.dir*6.5*t,n.s>=n.len?(n.s=n.len,n.dir=-1,n.wait=14):n.s<=0&&(n.s=0,n.dir=1,n.wait=14));let i=0,r=n.cum.length-1;for(;i<r;){const A=i+r+1>>1;n.cum[A]<=n.s?i=A:r=A-1}const o=Math.min(i,n.cum.length-2),a=(n.s-n.cum[o])/(n.cum[o+1]-n.cum[o]||1),c=n.path[2*o],l=n.path[2*o+1],h=n.path[2*o+2],d=n.path[2*o+3];n.obj.position.set(c+(h-c)*a,.15+Math.sin(e*.9+n.ph)*.12,l+(d-l)*a);let u=Math.atan2((h-c)*n.dir,(d-l)*n.dir)-n.obj.rotation.y;u=Math.atan2(Math.sin(u),Math.cos(u)),n.obj.rotation.y+=u*Math.min(1,t*.8),n.obj.rotation.z=Math.sin(e*.7+n.ph)*.012,n.obj.children[1].visible=n.wait<=0}}get count(){return this.boats.length}}const ii="#0c1420";function Tn(s,t,e,n,i,r=.3){const o=new Rs,a=t*(.5-r);return o.moveTo(-s,-t*.45),o.lineTo(-s,a),o.quadraticCurveTo(-s,t*.42,0,t*.5),o.quadraticCurveTo(s,t*.42,s,a),o.lineTo(s,-t*.45),o.quadraticCurveTo(s*.9,-t*.5,0,-t*.5),o.quadraticCurveTo(-s*.9,-t*.5,-s,-t*.45),$n(qu(new pr(o,{depth:n,bevelEnabled:!1,curveSegments:5}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,e,0)),i)}const be=(s,t,e,n,i,r,o=0)=>$n(new se(s,t,e).translate(o,n,i),r),fr=(s,t,e,n,i,r=0)=>$n(new ne(s,s,t,6).translate(r,e,n),i);function Th(s,t){const e=new ie,[n,i,r]=s;return e.setAttribute("position",new Ht([.02,n[0],n[1],.02,i[0],i[1],.02,r[0],r[1],-.02,n[0],n[1],-.02,r[0],r[1],-.02,i[0],i[1]],3)),e.computeVertexNormals(),$n(e,t)}function xE(){return fe([Tn(1.3,7.5,-.35,.75,"#f2efe6"),Tn(1.36,7.6,.4,.22,"#2b6ea8"),be(1.5,1.15,1.7,1.15,-1.4,"#f2efe6"),be(1.54,.4,1.3,1.35,-1.35,ii),be(1.7,.08,1.9,1.76,-1.4,"#d7d2c4"),fr(.04,2.6,2,.9,"#6b5a48"),be(.9,.3,1.1,.75,1.6,"#c9772e")])}function EE(){return fe([Tn(1.45,9,-.3,.8,"#f1c21b",.38),Tn(1.5,9.1,.5,.18,"#1b1b1d",.38),be(2.2,.9,3.6,1.1,-.8,"#f4f1e8"),be(2.24,.42,3.2,1.2,-.8,ii),be(2.3,.08,3.8,1.6,-.8,"#f1c21b"),be(1.9,.5,.08,1.1,1.05,ii)])}function vE(){const s=[Tn(2.9,22,-.5,1,"#1d2733"),Tn(3,22.2,.5,1,"#f4f1ea"),Tn(3.03,22.3,.95,.18,"#b3261e"),be(5.2,1.9,13,2.45,-1.5,"#f4f1ea"),be(5.26,.8,12,2.6,-1.5,ii),be(5.6,.12,14,3.46,-1.5,"#d9d5c8"),be(5.4,.1,11,5.4,-2,"#b3261e"),be(2.4,1.5,2.4,4.25,3.6,"#f4f1ea"),be(2.44,.6,2,4.4,3.7,ii)];for(const t of[-2.6,2.6])for(const e of[-7,-3.5,0,3])s.push(fr(.05,1.9,4.45,e,"#d9d5c8",t));return fe(s)}function ME(){return fe([Tn(1.5,11,-.3,.9,"#f6f4ee",.4),Tn(1.54,11.1,.6,.12,"#1f3f66",.4),be(1.7,.5,3.4,.95,-.6,"#f6f4ee"),be(1.74,.2,2.8,1,-.6,ii),fr(.07,13,7.1,.9,"#c8c8c4"),be(.08,.08,4.6,1.9,-1.4,"#c8c8c4"),Th([[2,.8],[13.3,.8],[2,-3.6]],"#f7f5ef"),Th([[1.4,1.1],[11.5,1],[1.2,5.2]],"#efeee6")])}function Rh(s){const t=r=>{const o=Math.sin(r*91.7+s*13.3)*43758.5;return o-Math.floor(o)},e=[Tn(8,110,-1.2,2.2,"#7a1f1c",.16),Tn(8.1,110.4,1,3.6,s%2?"#1f2a38":"#22262b",.16),be(15.6,.3,96,4.75,-3,"#5d6166"),be(13,11,9,10.3,-44,"#f0eee8"),be(13.1,.8,8,13.6,-44,ii),be(13.1,.8,8,11.2,-44,ii),be(13.1,.8,8,8.8,-44,ii),be(17,.5,5,15.9,-43,"#f0eee8"),fr(1.4,4.5,18,-47,s%2?"#c9772e":"#1d5fb4"),fr(.12,9,9.4,46,"#d9d5c8")],n=["#b3402a","#2f6f9f","#3f8f5a","#d8a531","#8a8f96","#a34d7a","#d9d5c8"];let i=0;for(let r=-32;r<=38;r+=6.6)for(const o of[-5.4,-1.8,1.8,5.4]){const a=1+Math.floor(t(i++)*3.4);for(let c=0;c<a;c++)e.push(be(3.3,2.5,6.1,6.2+c*2.55,r,n[Math.floor(t(i++*3+c)*n.length)],o))}return fe(e)}class _E{constructor(t,e,n,i){this.nav=e,this.group=new Te,this.boats=[],this.near=new Uint8Array(0),this.edges=[],this.anch=[],this.M=new jt,this.q=new Je,this.e=new Ve,this.P=new U,this.S=new U(1,1,1);const{ok:r,nx:o,nz:a}=e,c=Xu(),l=Yu();let h=r;for(let w=0;w<2;w++){const D=new Uint8Array(o*a);for(let P=1;P<a-1;P++)for(let Q=1;Q<o-1;Q++){let F=h[P*o+Q];for(let G=-1;G<=1&&F;G++)for(let N=-1;N<=1;N++)if(!h[(P+G)*o+Q+N]){F=0;break}D[P*o+Q]=F}h=D}this.wide=h;const d=new Int32Array(o*a).fill(-1),f=[];for(let w=0;w<o*a;w++){if(!r[w]||d[w]>=0)continue;const D=f.length;let P=0;const Q=[w];d[w]=D;for(let F=0;F<Q.length;F++){const G=Q[F];P++;const N=G%o,H=G/o|0;for(const[J,st]of[[1,0],[-1,0],[0,1],[0,-1]]){const j=N+J,rt=H+st;if(j<0||rt<0||j>=o||rt>=a)continue;const W=rt*o+j;r[W]&&d[W]<0&&(d[W]=D,Q.push(W))}}f.push(P)}const u=f.indexOf(Math.max(...f,0)),A=[],m=[];for(let w=0;w<o*a;w++)r[w]&&(d[w]===u?A.push(w):f[d[w]]>60&&m.push(w));for(let w=0;w<o*a;w++){const D=w%o,P=w/o|0;h[w]&&d[w]===u&&(D<3||P<3||D>o-4||P>a-4)&&this.edges.push(w)}if(!A.length){this.anchored=new ae(new ie,c,1),this.anchored.count=0;return}const g={fish:{geom:xE(),v:2.4,turn:.9,len:7.5,bob:.1,wake:[3,12,-9],wide:!1,heel:0},taxi:{geom:EE(),v:11,turn:1.3,len:9,bob:.12,wake:[5,30,-19],wide:!1,heel:0},tour:{geom:vE(),v:5,turn:.7,len:22,bob:.1,wake:[9,40,-30],wide:!1,heel:0},sail:{geom:ME(),v:3.2,turn:.6,len:11,bob:.1,wake:[3,14,-12],wide:!1,heel:.12},cargo0:{geom:Rh(0),v:5.5,turn:.22,len:110,bob:.03,wake:[22,120,-112],wide:!0,heel:0},cargo1:{geom:Rh(1),v:5,turn:.22,len:110,bob:.03,wake:[22,120,-112],wide:!0,heel:0}};{const w=new Int16Array(o*a).fill(-1),D=[];for(let Q=0;Q<o*a;Q++)r[Q]||(w[Q]=0,D.push(Q));for(let Q=0;Q<D.length;Q++){const F=D[Q],G=F%o,N=F/o|0;if(!(w[F]>=15))for(const[H,J]of[[1,0],[-1,0],[0,1],[0,-1]]){const st=G+H,j=N+J;if(st<0||j<0||st>=o||j>=a)continue;const rt=j*o+st;w[rt]<0&&(w[rt]=w[F]+1,D.push(rt))}}const P=Q=>{const F=Q%o,G=Q/o|0;for(let N=0;N<8;N++){const H=e.x0+(F+.5)*e.ST+Math.cos(N*.785)*520,J=e.z0+(G+.5)*e.ST+Math.sin(N*.785)*520;if(t.kindAt(H,J)!==Oi&&H>t.bounds[0]+60&&H<t.bounds[2]-60&&J>t.bounds[1]+60&&J<t.bounds[3]-60)return!0}return!1};this.near=new Uint8Array(o*a);for(const Q of A)w[Q]>0&&w[Q]<=15&&P(Q)&&(this.near[Q]=1)}const p=A.filter(w=>this.near[w]),v=p.length>30?p:A,E=w=>w[Math.floor(Math.random()*w.length)],x=(w,D,P=!1)=>{const Q=new Te,F=new Gt(w.geom,c);if(F.castShadow=w.len>15,Q.add(F),w.wake){const N=new Gt(new on(w.wake[0],w.wake[1]).rotateX(-Math.PI/2).translate(0,.08,w.wake[2]),l);N.renderOrder=2,Q.add(N)}const G={k:w,path:[],cum:[],len:0,s:0,v:w.v,obj:Q,ph:Math.random()*6,end:D,edge:P};if(this.route(G)){G.s=Math.random()*G.len*.8;{const N=this.at(G);Q.position.set(N[0],.1,N[1]),Q.rotation.y=N[2]}this.group.add(Q),this.boats.push(G)}},I=w=>Math.max(1,Math.round(w*i));for(let w=0;w<I(5);w++)x(g.fish,E(v));for(let w=0;w<I(4);w++)x(g.taxi,E(v));for(let w=0;w<I(3);w++)x(g.tour,E(v));for(let w=0;w<I(4);w++)x(g.sail,E(v));m.length&&(x(g.fish,E(m)),x(g.taxi,E(m)),x(g.fish,E(m))),this.edges.length>4&&(x(g.cargo0,E(this.edges),!0),x(g.cargo1,E(this.edges),!0));const[_,C,B,y]=t.bounds,M=(w,D)=>t.kindAt(w,D)===Oi;for(let w=0;w<6e3&&this.anch.length<Math.round(30*i);w++){const D=_+Math.random()*(B-_),P=C+Math.random()*(y-C);if(!M(D,P))continue;let Q=!0,F=!1;for(let G=0;G<8;G++){const N=Math.cos(G*.785),H=Math.sin(G*.785);if(!M(D+N*18,P+H*18)||!M(D+N*32,P+H*32)){Q=!1;break}M(D+N*85,P+H*85)||(F=!0)}!Q||!F||n.some(G=>Math.hypot(G.x-D,G.z-P)<150)||this.anch.some(G=>Math.hypot(G[0]-D,G[1]-P)<45)||this.anch.push([D,P,Math.random()*6.28,Math.random()*6])}this.anchored=new ae(g.fish.geom,c,Math.max(1,this.anch.length)),this.anchored.count=this.anch.length,this.anchored.frustumCulled=!1;const S=["#ffffff","#ffe9e2","#e6f1ff","#eaf7e6","#fff4d8"];this.anch.forEach((w,D)=>this.anchored.setColorAt(D,new Y(S[D%S.length]))),this.group.add(this.anchored)}route(t){const{nx:e,nz:n,x0:i,z0:r,ST:o}=this.nav,a=t.k.wide?this.wide:this.nav.ok;let c=t.end;if(t.edge&&t.len>0)for(let g=0;g<30;g++){const p=this.edges[Math.floor(Math.random()*this.edges.length)];if(Math.hypot(p%e-c%e,(p/e|0)-(c/e|0))>40){c=p;break}}if(!a[c])return!1;const l=new Int32Array(e*n).fill(-2),h=new Int32Array(e*n);l[c]=-1;const d=[c];for(let g=0;g<d.length;g++){const p=d[g],v=p%e,E=p/e|0;for(const[x,I]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const _=v+x,C=E+I;if(_<0||C<0||_>=e||C>=n)continue;const B=C*e+_;!a[B]||l[B]!==-2||(l[B]=p,h[B]=h[p]+1,d.push(B))}}let f=t.edge?this.edges.filter(g=>l[g]!==-2&&h[g]>40):d.filter(g=>h[g]>14&&this.near[g]);if(!f.length&&!t.edge&&(f=d.filter(g=>h[g]>14)),!f.length){if(d.length<8)return!1;f=d.slice(Math.floor(d.length*.7))}const u=f[Math.floor(Math.random()*f.length)];let A=[];for(let g=u;g>=0;g=l[g])A.push([i+(g%e+.5)*o,r+((g/e|0)+.5)*o]);if(A.reverse(),A.length<2)return!1;t.len>0&&!t.edge&&(A[0]=[t.obj.position.x,t.obj.position.z]);for(let g=0;g<3;g++){const p=[A[0]];for(let v=0;v<A.length-1;v++){const E=A[v],x=A[v+1];p.push([E[0]*.75+x[0]*.25,E[1]*.75+x[1]*.25],[E[0]*.25+x[0]*.75,E[1]*.25+x[1]*.75])}p.push(A[A.length-1]),A=p}const m=[0];for(let g=1;g<A.length;g++)m.push(m[g-1]+Math.hypot(A[g][0]-A[g-1][0],A[g][1]-A[g-1][1]));return t.path=A.flat(),t.cum=m,t.len=m[m.length-1],t.s=0,t.end=u,t.len>1}at(t){let e=0,n=t.cum.length-1;for(;e<n;){const h=e+n+1>>1;t.cum[h]<=t.s?e=h:n=h-1}const i=Math.min(e,t.cum.length-2),r=(t.s-t.cum[i])/(t.cum[i+1]-t.cum[i]||1),o=t.path[2*i],a=t.path[2*i+1],c=t.path[2*i+2],l=t.path[2*i+3];return[o+(c-o)*r,a+(l-a)*r,Math.atan2(c-o,l-a)]}update(t,e,n){for(const i of this.boats){const r=i.obj,o=i.k,a=Math.sin(r.rotation.y),c=Math.cos(r.rotation.y);let l=o.v;const h=(A,m,g)=>{const p=A-r.position.x,v=m-r.position.z,E=p*a+v*c;E>0&&E<o.len*1.2+g+30&&Math.abs(p*c-v*a)<g+8&&(l=Math.min(l,o.v*.15))};if(!o.wide){for(const A of this.boats)A!==i&&A.k.len>=o.len&&h(A.obj.position.x,A.obj.position.z,A.k.len*.5);for(const A of n)h(A.position.x,A.position.z,18)}if(i.v+=(l-i.v)*Math.min(1,t*.8),i.s+=i.v*t,i.s>=i.len){const A=i.edge;if(this.route(i)||(i.s=0),A){const m=this.at(i);r.position.set(m[0],.1,m[1]),r.rotation.y=m[2]}}const d=this.at(i);r.position.set(d[0],.1+Math.sin(e*1.1+i.ph)*o.bob,d[1]);let f=d[2]-r.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f));const u=f*Math.min(1,t*o.turn);r.rotation.y+=u,r.rotation.z=Math.sin(e*.9+i.ph)*(o.len>50?.004:.03)+(o.turn>1?-u/Math.max(t,.001)*.25:0)+o.heel,r.rotation.x=Math.sin(e*1.3+i.ph*2)*(o.len>50?.002:.015)-(o.turn>1?.03*i.v/o.v:0),r.children[1]&&(r.children[1].visible=i.v>o.v*.3)}for(let i=0;i<this.anch.length;i++){const r=this.anch[i];this.e.set(Math.sin(e*1.2+r[3])*.03,r[2]+Math.sin(e*.13+r[3])*.25,Math.sin(e*.9+r[3]*2)*.05,"YXZ"),this.q.setFromEuler(this.e),this.P.set(r[0],.05+Math.sin(e*1.1+r[3])*.08,r[1]),this.M.compose(this.P,this.q,this.S),this.anchored.setMatrixAt(i,this.M)}this.anchored.instanceMatrix.needsUpdate=!0}get count(){return this.boats.length+this.anch.length}}function gi(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new Y(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new re(i,3)),s.clearGroups(),s}const te=(s,t,e,n,i,r,o)=>gi(new se(s,t,e).translate(n,i,r),o),xn=(s,t,e,n,i,r=0)=>gi(new ne(s,s,t,6).translate(e,r+t/2,n),i),Jr=(s,t,e,n,i,r=0)=>gi(new ne(s,s,.03,t).rotateY(r).rotateX(Math.PI/2).translate(0,e,n),i),Pn=s=>fe(s),Ti={bin:()=>Pn([xn(.035,1,0,0,"#3b3d40"),te(.36,.5,.28,0,.82,.12,"#4d6b58"),te(.38,.05,.3,0,1.09,.12,"#33473b"),te(.2,.06,.01,0,.98,.265,"#1d2a22")]),shelter:()=>Pn([te(4.3,.1,1.7,0,2.55,0,"#3a3f45"),te(4.3,.22,.12,0,2.42,.8,"#c8302a"),te(4,1.75,.05,0,1.45,-.78,"#a9c7d2"),te(.05,1.75,1.3,-2,1.45,-.1,"#a9c7d2"),xn(.05,2.5,-2.05,-.78,"#3a3f45"),xn(.05,2.5,2.05,-.78,"#3a3f45"),xn(.05,2.5,-2.05,.6,"#3a3f45"),xn(.05,2.5,2.05,.6,"#3a3f45"),te(2.6,.07,.42,-.4,.5,-.5,"#8a5a33"),te(.06,.5,.36,-1.5,.25,-.5,"#3a3f45"),te(.06,.5,.36,.7,.25,-.5,"#3a3f45"),xn(.04,2.9,2.6,.5,"#8d9399"),te(.5,.5,.05,2.6,2.65,.5,"#1d5fb4"),te(.24,.3,.06,2.6,2.65,.5,"#f3f1ea"),te(.5,.22,.05,2.6,2.24,.5,"#f3f1ea")]),bench:()=>Pn([te(1.8,.07,.5,0,.46,0,"#8a5a33"),te(1.8,.42,.06,0,.78,-.24,"#8a5a33"),te(.07,.46,.5,-.8,.23,0,"#2f3134"),te(.07,.46,.5,.8,.23,0,"#2f3134"),te(.07,.5,.07,-.8,.72,-.24,"#2f3134"),te(.07,.5,.07,.8,.72,-.24,"#2f3134")]),planter:()=>Pn([te(.9,.5,.9,0,.25,0,"#b8b2a6"),te(.96,.07,.96,0,.5,0,"#a39c8e"),gi(new xs(.46,1).scale(1,.75,1).translate(0,.82,0),"#4d7d3a"),...[[.2,1.1,.15,"#e2476b"],[-.22,1.05,-.1,"#f0c330"],[.05,1.14,-.25,"#f2f0ea"],[-.1,1.08,.28,"#e2476b"],[.3,.98,-.2,"#f0c330"],[-.3,.96,.18,"#f2f0ea"]].map(([s,t,e,n])=>gi(new xs(.09,0).translate(s,t,e),n))]),board:()=>Pn([xn(.05,.9,-.45,0,"#3a3f45"),xn(.05,.9,.45,0,"#3a3f45"),te(1.36,1.96,.16,0,1.88,0,"#2f3134")]),kiosk:()=>Pn([te(2.6,2.3,2,0,1.15,0,"#ffffff"),te(2.9,.14,2.5,0,2.38,.15,"#c8302a"),te(2,.9,.05,0,1.55,1,"#1c2530"),te(2.3,.08,.5,0,1.05,1.2,"#d9d5c8"),te(2.4,.38,.06,0,2.12,1.02,"#f1c21b"),te(.5,.9,.4,-1.75,.45,.7,"#c8302a"),te(.5,.5,.4,1.75,.25,.6,"#2f6f9f")]),sign0:()=>Pn([xn(.03,2.5,0,0,"#8d9399"),Jr(.34,8,2.25,.03,"#c8201c",Math.PI/8),te(.4,.1,.02,0,2.25,.055,"#f6f4ee")]),sign1:()=>Pn([xn(.03,2.5,0,0,"#8d9399"),Jr(.33,16,2.25,.03,"#c8201c"),Jr(.25,16,2.25,.045,"#f6f4ee"),te(.09,.2,.02,-.08,2.25,.065,"#15171a"),te(.13,.2,.02,.07,2.25,.065,"#15171a"),te(.05,.1,.022,.07,2.25,.066,"#f6f4ee")]),sign2:()=>Pn([xn(.03,2.5,0,0,"#8d9399"),Jr(.32,16,2.25,.03,"#1d5fb4"),te(.08,.3,.02,0,2.2,.055,"#f6f4ee"),gi(new ne(.13,.13,.02,3).rotateX(Math.PI/2).rotateZ(Math.PI).translate(0,2.4,.055),"#f6f4ee")]),sign3:()=>Pn([xn(.03,2.5,0,0,"#8d9399"),te(.6,.6,.03,0,2.2,.03,"#1d5fb4"),gi(new ne(.26,.26,.02,3).rotateX(Math.PI/2).translate(0,2.17,.05),"#f6f4ee"),te(.06,.2,.022,0,2.15,.062,"#15171a"),gi(new xs(.045,0).translate(0,2.3,.06),"#15171a")])};function yE(){const s=document.createElement("canvas");s.width=1024,s.height=384;const t=s.getContext("2d");[["#0e4c7a","#ffffff","BOĞAZ","TURU","her gün 10.00"],["#b3261e","#fff3d6","TAZE","ÇAY","demlikte"],["#f1c21b","#2a1b10","LOKUM","BAKLAVA","1890’dan beri"],["#1f6b4a","#f6f4ee","KONSER","CUMARTESİ","sahilde 21.00"]].forEach(([i,r,o,a,c],l)=>{const h=l*256;t.fillStyle=i,t.fillRect(h,0,256,384),t.fillStyle="rgba(255,255,255,0.10)",t.beginPath(),t.arc(h+200,70,120,0,7),t.fill(),t.beginPath(),t.arc(h+40,340,90,0,7),t.fill(),t.fillStyle=r,t.textAlign="center",t.font="800 54px system-ui, sans-serif",t.fillText(o,h+128,150,230),t.fillText(a,h+128,215,230),t.font="500 26px system-ui, sans-serif",t.fillText(c,h+128,280,230),t.fillRect(h+78,300,100,5)});const n=new ri(s);return n.colorSpace=Pe,n.anisotropy=4,n}function CE(s){const t=e=>{const n=new on(1.24,1.84);e&&n.rotateY(Math.PI),n.translate(0,1.88,e?-.085:.085);const i=n.attributes.uv;for(let r=0;r<i.count;r++)i.setX(r,(s+i.getX(r))/4);return n};return fe([t(!1),t(!0)])}const wE=["#efe6d2","#d6e3ec"].map(s=>new Y(s)),IE={0:[.3,!1,.05,1.5,[0]],1:[.8,!0,0,0,[-1.5,0,1.5]],2:[.5,!1,.16,4,[-.5,.5]],3:[.55,!1,.22,5,[0]],4:[.3,!0,0,0,[-.45,.45]],5:[1.2,!0,0,0,[-.6,.6]],6:[.2,!1,.04,2,[0]]};class SE{constructor(t,e,n){this.items=t,this.heightAt=e,this.radius=n,this.group=new Te,this.down=new Map,this.anim=0,this.cgrid=new Map,this.qa=new Je,this.ax=new U,this.onKnock=null,this.cells=new Map,this.last=new At(1e9,1e9),this.mesh={},this.m4=new jt,this.q=new Je,this.P=new U,this.S=new U(1,1,1),this.up=new U(0,1,0);for(let a=0;a<t.length;a+=5){const c=Math.floor(t[a+1]/2e3)*4096+Math.floor(t[a+2]/2e3);let l=this.cells.get(c);l||this.cells.set(c,l=[]),l.push(a)}for(let a=0;a<t.length;a+=5){const c=Math.floor(t[a+1]/100)*100003+Math.floor(t[a+2]/100);let l=this.cgrid.get(c);l||this.cgrid.set(c,l=[]),l.push(a)}const i=new Ae({vertexColors:!0}),r=(a,c,l,h,d=i)=>{const f=new ae(c,d,l);f.count=0,f.frustumCulled=!1,f.castShadow=h,f.receiveShadow=!0,this.group.add(f),this.mesh[a]=f},o=n>240?1:.6;r("0",Ti.bin(),Math.round(520*o),!1),r("1",Ti.shelter(),Math.round(60*o),!0),r("2",Ti.bench(),Math.round(140*o),!1),r("3",Ti.planter(),Math.round(320*o),!1),r("4",Ti.board(),Math.round(48*o),!0),r("5",Ti.kiosk(),12,!0);for(let a=0;a<4;a++)r("6"+a,Ti["sign"+a](),Math.round(110*o),!1);this.adMat=new Ae({map:yE(),emissive:16777215,emissiveIntensity:0}),this.adMat.emissiveMap=this.adMat.map;for(let a=0;a<4;a++)r("a"+a,CE(a),Math.round(16*o),!1,this.adMat)}night(t){this.adMat.emissiveIntensity=t*.75}query(t,e,n){const i=Math.floor(t/10),r=Math.floor(e/10);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=this.cgrid.get((i+o)*100003+r+a);if(c)for(const l of c){if(this.down.has(l))continue;const h=this.items[l+1]/10,d=this.items[l+2]/10;if(Math.abs(h-t)>8||Math.abs(d-e)>8)continue;const f=this.items[l],u=IE[f];if(!u)continue;const A=this.items[l+3]/100,m=Math.cos(A),g=-Math.sin(A);for(const p of u[4])n.push({x:h+m*p,z:d+g*p,r:u[0],solid:u[1],slow:u[2],dmg:u[3],hit:u[1]?void 0:(v,E,x)=>{this.down.has(l)||(this.down.set(l,{dx:v,dz:E,t:0}),this.anim++,this.onKnock?.(f,x))}})}}}tick(t,e,n){if(!this.anim)return;let i=0;for(const r of this.down.values())r.t<1&&(r.t=Math.min(1,r.t+t*2.8),r.t<1&&i++);this.anim=i,this.update(e,n,!0)}update(t,e,n=!1){if(!n&&Math.hypot(this.last.x-t,this.last.y-e)<45)return;if(!n)this.last.set(t,e);else if(this.last.x>1e8)return;t=this.last.x,e=this.last.y;const i={};for(const f in this.mesh)i[f]=0;const r=this.radius,o=Math.floor((t-r)/200),a=Math.floor((t+r)/200),c=Math.floor((e-r)/200),l=Math.floor((e+r)/200);let h;const d=(f,u,A,m,g,p)=>{const v=this.mesh[f],E=i[f];if(!(E>=v.instanceMatrix.count)){if(this.q.setFromAxisAngle(this.up,g),h){const x=1-(1-h.t)*(1-h.t);this.qa.setFromAxisAngle(this.ax.set(h.dz,0,-h.dx),1.48*x),this.q.premultiply(this.qa),A+=.12*x}this.P.set(u,A,m),this.m4.compose(this.P,this.q,this.S),v.setMatrixAt(E,this.m4),p&&v.setColorAt(E,p),i[f]=E+1}};for(let f=o;f<=a;f++)for(let u=c;u<=l;u++){const A=this.cells.get(f*4096+u);if(A)for(const m of A){const g=this.items[m+1]/10,p=this.items[m+2]/10,v=Math.hypot(g-t,p-e);if(v>r)continue;const E=this.items[m],x=this.items[m+3]/100,I=this.items[m+4];if(v>r*.6&&(E===0||E===3||E===2))continue;const _=this.heightAt(g,p)+(E===6||E===4||E===0?.1:.12);h=this.down.get(m),E===6?d("6"+I,g,_,p,x):E===4?(d("4",g,_,p,x),d("a"+I,g,_,p,x)):E===5?d("5",g,_,p,x,wE[I%2]):d(String(E),g,_,p,x)}}for(const f in this.mesh){const u=this.mesh[f];u.count=i[f],u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)}}}const Dh=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93","#8a8f96","#e07b39"],Ce=10.6,Kr=.7,jr=.22,Zr=-2.6;function bE(s){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.fillStyle="#a39d92",n.fillRect(0,0,256,256);let i=7;const r=()=>(i=i*16807%2147483647,i/2147483647);for(let a=0;a<4;a++)for(let c=0;c<4;c++){const l=146+r()*13;n.fillStyle=`rgb(${l+3},${l+1},${l-5})`,n.fillRect(c*64+1,a*64+1,62,62)}for(let a=0;a<2600;a++){const c=r();n.fillStyle=c>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",n.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}n.strokeStyle="rgba(60,56,50,0.55)",n.lineWidth=1.5;for(let a=0;a<=4;a++)n.beginPath(),n.moveTo(a*64,0),n.lineTo(a*64,256),n.moveTo(0,a*64),n.lineTo(256,a*64),n.stroke();const o=new ri(e);return o.wrapS=o.wrapT=ys,o.colorSpace=Pe,o.anisotropy=s,o}function $e(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new Y(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new re(i,3)),s.clearGroups(),s}function BE(){const s=(t,e,n,i,r)=>{const o=new Rs;return o.moveTo(-t*.8,-e/2),o.lineTo(-t,e*.1),o.quadraticCurveTo(-t*.8,e*.4,0,e/2),o.quadraticCurveTo(t*.8,e*.4,t,e*.1),o.lineTo(t*.8,-e/2),o.closePath(),$e(new pr(o,{depth:i,bevelEnabled:!1,curveSegments:4}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,n,0),r)};return fe([s(1.15,6.5,-.25,.75,"#ffffff"),s(1.2,6.6,.5,.14,"#5c4a3a"),$e(new se(1.5,1,1.7).translate(0,1.1,-1.4),"#e9e4d8"),$e(new se(1.7,.1,1.9).translate(0,1.65,-1.4),"#5c4a3a"),$e(new ne(.035,.035,2.2,4).translate(0,1.7,.6),"#5c4a3a")])}function TE(s){const t=document.createElement("canvas");t.width=512,t.height=96;const e=t.getContext("2d");e.fillStyle="#14365c",e.fillRect(0,0,512,96),e.strokeStyle="#f2efe6",e.lineWidth=4,e.strokeRect(5,5,502,86),e.fillStyle="#f2efe6",e.font='bold 54px system-ui, "Segoe UI", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(s,256,51,470);const n=new ri(t);return n.colorSpace=Pe,n.anisotropy=4,n}class RE{constructor(t,e,n=4){this.G=e,this.group=new Te,this.bollards=[],this.boats=[],this.benches=[],this.last=new At(1e9,1e9),this.glow=[],this.lit=[],this.top=new Map,this.piers=t.piers;const i=new Ae({map:bE(n),vertexColors:!0,side:tn}),r=(l,h)=>e.H(l,h);let o=11;const a=()=>(o=o*16807%2147483647,o/2147483647);for(const l of t.lines){const h=l.p.length/2,d=!!l.c,f=l.p,u=new Float32Array(h*2),A=new Float32Array(h);for(let M=0;M<h;M++){const S=d?(M-1+h)%h:Math.max(0,M-1),w=d?(M+1)%h:Math.min(h-1,M+1),D=f[2*w]-f[2*S],P=f[2*w+1]-f[2*S+1],Q=Math.hypot(D,P)||1;u[2*M]=-P/Q,u[2*M+1]=D/Q,A[M]=Math.max(1.25,r(f[2*M]-u[2*M]*1.5,f[2*M+1]-u[2*M+1]*1.5))+.06}{const M=A.slice(),S=w=>d?(w+h)%h:Math.max(0,Math.min(h-1,w));for(let w=0;w<h;w++){let D=0;for(let P=-3;P<=3;P++)D=Math.max(D,M[S(w+P)]);A[w]=D}for(let w=0;w<4;w++){const D=A.slice();for(let P=0;P<h;P++)A[P]=Math.max(M[P],(D[S(P-1)]+2*D[P]+D[S(P+1)])/4)}}const m=d?h:h-1;let g=[],p=[],v=[],E=0,x=0;const I=()=>{if(!g.length)return;const M=new ie;M.setAttribute("position",new Ht(g,3)),M.setAttribute("uv",new Ht(p,2)),M.setAttribute("color",new Ht(v,3)),M.computeVertexNormals(),M.computeBoundingSphere();const S=new Gt(M,i);S.receiveShadow=!0,S.matrixAutoUpdate=!1,this.group.add(S),g=[],p=[],v=[],E=0},_=(M,S,w,D,P,Q,F,G,N)=>{g.push(...M,...S,...w,...M,...w,...D),p.push(...P,...Q,...F,...P,...F,...G);for(let H=0;H<6;H++)v.push(N,N,N*.985)},C=4.4,B=M=>{const S=f[2*M],w=f[2*M+1],D=u[2*M],P=u[2*M+1],Q=A[M];return{in:[S-D*.3,Q,w-P*.3],mid:[S+D*(Ce-Kr),Q,w+P*(Ce-Kr)],midT:[S+D*(Ce-Kr),Q+jr,w+P*(Ce-Kr)],outT:[S+D*Ce,Q+jr,w+P*Ce],outB:[S+D*Ce,Zr,w+P*Ce],inB:[S-D*.3,Zr,w-P*.3],y:Q}},y=M=>_(M.in,M.outT,M.outB,M.inB,[0,0],[Ce/C,0],[Ce/C,.6],[0,.6],.62);for(let M=0;M<m;M++){const S=(M+1)%h,w=l.n[M]!=="1"&&l.n[S]!=="1",D=Math.hypot(f[2*S]-f[2*M],f[2*S+1]-f[2*M+1]);if(!w){x+=D;continue}const P=B(M),Q=B(S),F=H=>[H[0]/C,H[2]/C],G=M>0||d?l.n[(M-1+h)%h]!=="1":!1,N=S<h-1||d?l.n[(S+1)%h]!=="1":!1;G||y(P),N||y(Q),_(P.in,Q.in,Q.mid,P.mid,F(P.in),F(Q.in),F(Q.mid),F(P.mid),.92),_(P.mid,Q.mid,Q.midT,P.midT,[x/C,0],[(x+D)/C,0],[(x+D)/C,.05],[x/C,.05],.8),_(P.midT,Q.midT,Q.outT,P.outT,F(P.midT),F(Q.midT),F(Q.outT),F(P.outT),1.08),_(P.outT,Q.outT,Q.outB,P.outB,[x/C,0],[(x+D)/C,0],[(x+D)/C,(Q.y+jr-Zr)/C],[x/C,(P.y+jr-Zr)/C],.66),x+=D;for(let H=0;H<=1.001;H+=.34)for(let J=-.3;J<=Ce-.2;J+=1.7){const st=u[2*M]+(u[2*S]-u[2*M])*H,j=u[2*M+1]+(u[2*S+1]-u[2*M+1])*H,rt=f[2*M]+(f[2*S]-f[2*M])*H+st*J,W=f[2*M+1]+(f[2*S+1]-f[2*M+1])*H+j*J,nt=P.y+(Q.y-P.y)*H;for(const[ct,ut]of[[0,0],[1.25,0],[0,1.25],[-1.25,0],[0,-1.25]]){const tt=Math.floor((rt+ct)/2.5)*100003+Math.floor((W+ut)/2.5);J+1.3<Ce&&(this.top.get(tt)??-1e9)<nt&&this.top.set(tt,nt)}}M%9===5&&!t.piers.some(H=>Math.hypot(H.x-f[2*M],H.z-f[2*M+1])<26)&&this.benches.push(f[2*M]+u[2*M]*(Ce-3.4),P.y,f[2*M+1]+u[2*M+1]*(Ce-3.4),Math.atan2(u[2*M],u[2*M+1])),M%3===0&&this.bollards.push(P.mid[0]-u[2*M]*.45,P.y,P.mid[2]-u[2*M+1]*.45,0),a()<.045&&!t.piers.some(H=>Math.hypot(H.x-f[2*M],H.z-f[2*M+1])<70)&&e.kindAt(f[2*M]+u[2*M]*(Ce+14),f[2*M+1]+u[2*M+1]*(Ce+14))===1&&this.boats.push(f[2*M]+u[2*M]*(Ce+1.9),0,f[2*M+1]+u[2*M+1]*(Ce+1.9),Math.atan2(-u[2*M+1],u[2*M])+(a()<.5?Math.PI:0)+(a()-.5)*.2),++E>=60&&I()}I()}const c=new Ae({color:"#2b2d31"});this.bollMesh=new ae(fe([new ne(.15,.2,.5,8).translate(0,.25,0),new ne(.26,.2,.14,8).translate(0,.57,0)]),c,260),this.boatMesh=new ae(BE(),new Ae({vertexColors:!0}),48);{const l="#8a5a33",h="#2b2d31",d=[$e(new se(1.7,.06,.46).translate(0,.46,0),l),$e(new se(1.7,.36,.05).rotateX(-.18).translate(0,.78,-.25),l)];for(const f of[-.72,.72])d.push($e(new se(.06,.46,.4).translate(f,.23,0),h),$e(new se(.06,.5,.05).rotateX(-.18).translate(f,.72,-.24),h));this.benchMesh=new ae(fe(d),new Ae({vertexColors:!0}),40)}this.sitMesh=new ae(Vu(),Hc(new Ae({vertexColors:!0})),40);for(const l of[this.bollMesh,this.boatMesh,this.benchMesh,this.sitMesh])l.count=0,l.frustumCulled=!1,l.castShadow=!0,this.group.add(l);for(const l of t.piers)this.buildPier(l)}topAt(t,e){return this.top.get(Math.floor(t/2.5)*100003+Math.floor(e/2.5))??-1/0}buildPier(t){const e=new Te,n=Math.max(1.25,this.G.H(t.x-t.ox*1.5,t.z-t.oz*1.5));e.position.set(t.x+t.ox*Ce,0,t.z+t.oz*Ce),e.rotation.y=Math.atan2(t.ox,t.oz);const i=(E,x,I,_,C,B,y)=>$e(new se(E,x,I).translate(_,C,B),y),r=[],o=7,a=34,c=10,l=1.05;for(const E of[-9,9]){const x=new se(2.6,.18,o+1.2);x.rotateX(Math.atan2(n+.2-l,o+1)),r.push($e(x.translate(E,(n+.2+l)/2,o/2-.2),"#8a8478"));for(const I of[-1.25,1.25]){const _=new se(.06,.06,o+1.2);_.rotateX(Math.atan2(n+.2-l,o+1)),r.push($e(_.translate(E+I,(n+.2+l)/2+1,o/2-.2),"#d8d4c8"))}}r.push(i(a,1.5,c,0,l-.75,o+c/2,"#4b4f55"),i(a+.3,.12,c+.3,0,l+.02,o+c/2,"#9a958c"));for(let E=-3;E<=3;E++)r.push($e(new bs(.45,.16,5,10).rotateY(0).translate(E*5,l-.55,o+c+.12),"#17181a"));const h=22,d=3.3,f=5.2,u=o+3.4;r.push(i(h,d,f,0,l+d/2,u,"#ece6d6"),i(h+1.6,.16,f+1.8,0,l+d+.08,u,"#d8d2c2"));{const E=new ne(.01,1,1.5,4,1).rotateY(Math.PI/4);E.scale((h+1.2)/Math.SQRT2,1,(f+1.4)/Math.SQRT2),r.push($e(E.translate(0,l+d+.9,u),"#a9482f"))}for(const E of[-14.5,14.5])r.push($e(new ne(.06,.08,5,5).translate(E,l+2.5,o+1.2),"#3b3d40"));for(let E=-3;E<=3;E++)for(const x of[o+.2,o+c-.2])r.push($e(new ne(.04,.04,1,4).translate(E*5.5,l+.5,x),"#d8d4c8"));for(const E of[o+.2])for(const[x,I]of[[-16.5,-10.4],[-7.6,7.6],[10.4,16.5]])r.push(i(I-x,.05,.05,(x+I)/2,l+1,E,"#d8d4c8"));const A=new Gt(fe(r),new Ae({vertexColors:!0}));A.castShadow=!0,A.receiveShadow=!0,e.add(A);const m=new Ae({color:"#27323c",emissive:"#ffc070",emissiveIntensity:0});this.lit.push(m);const g=[];for(let E=-4;E<=4;E++)for(const x of[-1,1])g.push(new on(1.7,1.5).rotateY(x>0?0:Math.PI).translate(E*2.3,l+1.85,u+x*(f/2+.02)));e.add(new Gt(fe(g),m));const p=new Ae({map:TE(t.name),emissive:"#ffffff",emissiveMap:null,emissiveIntensity:0});p.emissiveMap=p.map,this.lit.push(p);for(const E of[-1,1]){const x=new Gt(new on(9,1.7),p);x.position.set(0,l+d+2.6,u+E*.12),x.rotation.y=E>0?0:Math.PI,e.add(x)}e.add(new Gt(new se(9.3,1.9,.18).translate(0,l+d+2.6,u),new Ae({color:"#0f2a48"})));for(const E of[-3.8,3.8])e.add(new Gt(new se(.14,1.3,.14).translate(E,l+d+1.2,u),new Ae({color:"#0f2a48"})));const v=new Ye({color:"#ffd9a0",transparent:!0,opacity:0});this.glow.push(v);for(const E of[-14.5,14.5])e.add(new Gt(new we(.28,8,6).translate(E,l+5.1,o+1.2),v));this.group.add(e)}berth(t,e=30){return[t.x+t.ox*(Ce+e),t.z+t.oz*(Ce+e)]}night(t){for(const e of this.lit)e.emissiveIntensity=t*.9;for(const e of this.glow)e.opacity=.25+.75*t,e.color.set(t>.3?"#ffd9a0":"#d8d4c8")}update(t,e,n){if(this.boatMesh.position.y=Math.sin(n*1.1)*.05,this.last.distanceTo(new At(t,e))<50)return;this.last.set(t,e);const i=new jt,r=new Je,o=new U(1,1,1),a=new U,c=new U(0,1,0),l=new Y;let h=0;const d=this.bollards,f=260*260;for(let p=0;p<d.length&&h<260;p+=4){const v=d[p]-t,E=d[p+2]-e;v*v+E*E>f||(a.set(d[p],d[p+1],d[p+2]),r.identity(),i.compose(a,r,o),this.bollMesh.setMatrixAt(h++,i))}this.bollMesh.count=h,this.bollMesh.instanceMatrix.needsUpdate=!0;{let p=0,v=0;const E=this.benches;for(let x=0;x<E.length&&p<40;x+=4){const I=E[x]-t,_=E[x+2]-e;if(I*I+_*_>f)continue;a.set(E[x],E[x+1],E[x+2]),r.setFromAxisAngle(c,E[x+3]),i.compose(a,r,o),this.benchMesh.setMatrixAt(p,i),p++;const C=Math.abs(Math.sin(E[x]*12.9898+E[x+2]*78.233)*43758.5453)%1;for(let B=0;B<2;B++)if(C<(B?.22:.5)&&v<40){const y=B?.42:-.38,M=Math.cos(E[x+3]),S=Math.sin(E[x+3]);a.set(E[x]+M*y,E[x+1],E[x+2]-S*y),i.compose(a,r,o),this.sitMesh.setMatrixAt(v,i),this.sitMesh.setColorAt(v++,l.set(Dh[Math.floor(C*97+B*3)%Dh.length]))}}this.benchMesh.count=p,this.benchMesh.instanceMatrix.needsUpdate=!0,this.sitMesh.count=v,this.sitMesh.instanceMatrix.needsUpdate=!0,this.sitMesh.instanceColor&&(this.sitMesh.instanceColor.needsUpdate=!0)}let u=0;const A=this.boats,m=700*700,g=["#ffffff","#3a6ea5","#c0392b","#2a9d8f","#f2e9d0","#1f3a5f"];for(let p=0;p<A.length&&u<48;p+=4){const v=A[p]-t,E=A[p+2]-e;v*v+E*E>m||(a.set(A[p],0,A[p+2]),r.setFromAxisAngle(c,A[p+3]),i.compose(a,r,o),this.boatMesh.setMatrixAt(u,i),this.boatMesh.setColorAt(u,l.set(g[p/4%g.length])),u++)}this.boatMesh.count=u,this.boatMesh.instanceMatrix.needsUpdate=!0,this.boatMesh.instanceColor&&(this.boatMesh.instanceColor.needsUpdate=!0)}}const Lh=3,DE=9.75;class LE{constructor(t,e,n){this.group=new Te,this.obstacles=[],this.carPos=[],this.lines=[],this.trams=[],this.onBell=null,this.blocked=null,this.light=null,this.A=new U,this.B=new U,this.M=new jt,this.q=new Je,this.e=new Ve,this.S=new U(1,1,1);const i=[];for(const a of t){const c=[];for(let u=0;u+2<a.length;u+=2){const A=Math.hypot(a[u+2]-a[u],a[u+3]-a[u+1]),m=Math.max(1,Math.round(A/4));for(let g=u===0?0:1;g<=m;g++){const p=a[u]+(a[u+2]-a[u])*g/m,v=a[u+1]+(a[u+3]-a[u+1])*g/m,E=n.H(p,v),x=e.deckAt(p,v,E+6);c.push(p,(x!==null&&x>E+.8?x:Math.max(E,.4))+.05,v)}}const l=c.length/3;if(l<3)continue;for(let u=0;u<2;u++)for(let A=1;A<l-1;A++)c[3*A+1]=(c[3*A-2]+2*c[3*A+1]+c[3*A+4])/4;const h=new Float32Array(c),d=new Float32Array(l);for(let u=1;u<l;u++)d[u]=d[u-1]+Math.hypot(h[3*u]-h[3*u-3],h[3*u+2]-h[3*u-1]);const f={p:h,cum:d,len:d[l-1]};this.lines.push(f);for(let u=0;u<l-1;u++){const A=h[3*u],m=h[3*u+1],g=h[3*u+2],p=h[3*u+3],v=h[3*u+4],E=h[3*u+5];let x=-(E-g),I=p-A;const _=Math.hypot(x,I)||1;x/=_,I/=_;for(const C of[-.72,.72]){const B=[A+x*(C-.05),m,g+I*(C-.05)],y=[A+x*(C+.05),m,g+I*(C+.05)],M=[p+x*(C-.05),v,E+I*(C-.05)],S=[p+x*(C+.05),v,E+I*(C+.05)];i.push(...B,...M,...S,...B,...S,...y)}}if(f.len>=600){const u=Math.max(1,Math.round(f.len/1700));for(let A=0;A<u;A++)this.trams.push({line:f,s:30+(f.len-60)*(A+.37)/u,wait:0,next:0,v:0})}}for(const a of this.trams)a.next=a.s+200+Math.random()*250;for(const a of this.lines){const c=a.p.length/3,l=a.p[3*c-3],h=a.p[3*c-1];let d=90;for(const f of this.lines){if(f===a||f.len<300)continue;const u=Math.hypot(f.p[0]-l,f.p[2]-h);u<d&&(d=u,a.next=f)}}const r=new ie;r.setAttribute("position",new Ht(i,3)),r.computeVertexNormals();const o=new Gt(r,new Ae({color:"#2c2e33",side:tn,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-10}));o.frustumCulled=!1,o.renderOrder=3,this.group.add(o),this.mesh=new ae(nE(),Hu(),Math.max(1,this.trams.length*Lh)),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.group.add(this.mesh)}setSignals(t,e){this.light=e;for(const n of this.lines){n.sig=[];const i=n.cum.length;for(const r of t){let o=-1,a=6;for(let u=0;u<i;u++){const A=n.p[3*u]-r.node.x;if(A>6||A<-6)continue;const m=Math.hypot(A,n.p[3*u+2]-r.node.z);m<a&&(a=m,o=u)}if(o<0)continue;const c=Math.max(0,o-2),l=Math.min(i-1,o+2);let h=n.p[3*l]-n.p[3*c],d=n.p[3*l+2]-n.p[3*c+2];const f=Math.hypot(h,d)||1;h/=f,d/=f,n.sig.push({s:n.cum[o],node:r.node.id,stop:r.stop,dx:h,dz:d})}n.sig.sort((r,o)=>r.s-o.s)}}at(t,e,n){e=Math.max(0,Math.min(t.len-.01,e));let i=0,r=t.cum.length-1;for(;i<r;){const c=i+r+1>>1;t.cum[c]<=e?i=c:r=c-1}const o=Math.min(i,t.cum.length-2),a=(e-t.cum[o])/(t.cum[o+1]-t.cum[o]||1);return n.set(t.p[3*o]+(t.p[3*o+3]-t.p[3*o])*a,t.p[3*o+1]+(t.p[3*o+4]-t.p[3*o+1])*a,t.p[3*o+2]+(t.p[3*o+5]-t.p[3*o+2])*a)}update(t,e,n){let i=0;this.obstacles.length=0,this.carPos.length=0;for(const r of this.trams){const o=this.at(r.line,r.s,this.A),a=Math.hypot(o.x-e,o.z-n);if(r.wait>0)r.wait-=t,r.v=0,r.wait<=0&&a<170&&this.onBell?.(a);else{if(r.v+=Math.sign(9.5-r.v)*Math.min(Math.abs(9.5-r.v),1.2*t),r.next-r.s<30&&(r.v=Math.min(r.v,Math.max(.6,Math.sqrt(2*Math.max(0,r.next-r.s))))),this.light&&r.line.sig)for(const c of r.line.sig){const l=c.s-c.stop-1-(r.s+4.7);if(l<-2)continue;if(l>45)break;const h=this.light(c.node,c.dx,c.dz);h!=="g"&&!(h==="y"&&l<r.v*1.2)&&(r.v=Math.min(r.v,Math.sqrt(2*1.3*Math.max(0,l))));break}if(r.stuck=r.v<.2?(r.stuck||0)+t:0,(r.stuck||0)>14&&(r.stuck=0),a<320&&this.blocked&&(r.stuck||0)<8){const c=this.at(r.line,r.s+4.7+5,this.B),l=this.blocked(c.x,c.z),h=this.at(r.line,r.s+4.7+11,this.B);l?r.v=Math.max(0,r.v-9*t):this.blocked(h.x,h.z)&&(r.v=Math.min(r.v,2.5))}r.s+=r.v*t,r.s>=r.line.len-2?(r.line.next&&(r.line=r.line.next),r.s=30,r.next=150+Math.random()*250,r.wait=9,r.v=0):r.s>=r.next&&(r.wait=7,r.next=r.s+380+Math.random()*220)}if(!(a>700))for(let c=0;c<Lh;c++){const l=r.s-c*DE;if(l<5)continue;const h=this.at(r.line,l+3.2,this.A),d=this.at(r.line,l-3.2,this.B),f=h.x-d.x,u=h.y-d.y,A=h.z-d.z;if(this.e.set(-Math.atan2(u,Math.hypot(f,A)),Math.atan2(f,A),0,"YXZ"),this.q.setFromEuler(this.e),h.add(d).multiplyScalar(.5),this.M.compose(h,this.q,this.S),this.mesh.setMatrixAt(i++,this.M),this.carPos.push(h.x,h.z,f/6.4,A/6.4),a<70)for(const m of[-3,0,3])this.obstacles.push({x:h.x+f/6.4*m,z:h.z+A/6.4*m,r:1.55,vx:f/6.4*r.v,vz:A/6.4*r.v})}}this.mesh.count=i,this.mesh.instanceMatrix.needsUpdate=!0}dots(){const t=[];for(const e of this.trams){const n=this.at(e.line,e.s,this.A);t.push([n.x,n.z])}return t}}class PE{constructor(t,e){this.G=t,this.gulls=[],this.flocks=[],this.timer=0,this.uTime={value:0},this.nearest={d:1e9,sea:!1},this.M=new jt,this.q=new Je,this.e=new Ve,this.P=new U,this.S=new U(1.5,1.5,1.5);const n=(c,l)=>{c=c.index?c.toNonIndexed():c,c.deleteAttribute("uv"),c.deleteAttribute("normal");const h=new Y(l),d=c.attributes.position.count,f=new Float32Array(d*3);for(let u=0;u<d;u++)f[3*u]=h.r,f[3*u+1]=h.g,f[3*u+2]=h.b;return c.setAttribute("color",new re(f,3)),c},i=c=>{const l=new ie,h=.05*c,d=.36*c,f=.68*c;l.setAttribute("position",new Ht([h,0,.12,d,0,.1,d,0,-.1,h,0,.12,d,0,-.1,h,0,-.1,d,0,.1,f,0,-.02,d,0,-.1],3));const u=[.86,.88,.9],A=[.2,.21,.23];return l.setAttribute("color",new Ht([...u,...u,...u,...u,...u,...u,...u,...A,...u],3)),l},r=fe([n(new we(1,6,5).scale(.07,.065,.24),"#f4f4f0"),n(new or(.02,.07,4).rotateX(Math.PI/2).translate(0,0,.27),"#e0a020"),i(1),i(-1)]),o=new Ye({vertexColors:!0,side:tn});o.onBeforeCompile=c=>{c.uniforms.uTime=this.uTime,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 float fl = sin(uTime * 6.5 + instanceMatrix[3][0] * 0.31 + instanceMatrix[3][2] * 0.17);
 transformed.y += abs(position.x) * (0.25 + fl * 0.55) - 0.1 * step(0.3, abs(position.x)) * (abs(position.x) - 0.3) * (1.0 + fl);
#endif`)},this.mesh=new ae(r,o,e),this.mesh.frustumCulled=!1,this.mesh.count=0;const a=Math.max(2,Math.round(e/6));for(let c=0;c<a;c++)this.flocks.push({x:1e9,z:0,tx:0,tz:0,sea:!1});for(let c=0;c<e;c++)this.gulls.push({f:c%a,r:7+Math.random()*24,h:9+Math.random()*20,a:Math.random()*6.28,w:(Math.random()<.5?-1:1)*(6+Math.random()*3)})}update(t,e,n,i,r){if(this.uTime.value=e,this.mesh.visible=r<.75,!this.mesh.visible){this.nearest.d=1e9;return}this.timer-=t,this.timer<=0&&(this.timer=5,this.flocks.forEach((o,a)=>{let c=null;for(let l=0;l<14;l++){const h=Math.random()*6.28,d=50+Math.random()*220,f=n+Math.cos(h)*d,u=i+Math.sin(h)*d;this.G.kindAt(f,u)===1&&(!c||d<c[2])&&(c=[f,u,d])}if(o.sea=!!c,!c){const l=a*2.4+e*.05;c=[n+Math.cos(l)*70,i+Math.sin(l)*70,0]}o.tx=c[0],o.tz=c[1],Math.hypot(o.x-n,o.z-i)>600&&(o.x=o.tx,o.z=o.tz)})),this.nearest.d=1e9;for(const o of this.flocks){const a=Math.min(1,t*.25);o.x+=(o.tx-o.x)*a,o.z+=(o.tz-o.z)*a;const c=Math.hypot(o.x-n,o.z-i);c<this.nearest.d&&(this.nearest.d=c,this.nearest.sea=o.sea)}this.gulls.forEach((o,a)=>{const c=this.flocks[o.f];o.a+=o.w/o.r*t;const l=o.r*(1+.25*Math.sin(o.a*.37+a));this.P.set(c.x+Math.cos(o.a)*l,o.h+(c.sea?0:14)+Math.sin(o.a*.6+a)*2.5,c.z+Math.sin(o.a)*l);const h=Math.sign(o.w);this.e.set(0,Math.atan2(-Math.sin(o.a)*h,Math.cos(o.a)*h),-.4*h,"YXZ"),this.q.setFromEuler(this.e),this.M.compose(this.P,this.q,this.S),this.mesh.setMatrixAt(a,this.M)}),this.mesh.count=this.gulls.length,this.mesh.instanceMatrix.needsUpdate=!0}}function UE(s){const t=c=>new Y(c),e=[],n=(c,l)=>{c=c.index?c.toNonIndexed():c,c.deleteAttribute("uv");const h=c.attributes.position.count,d=new Float32Array(h*3);for(let f=0;f<h;f++)d[3*f]=l.r,d[3*f+1]=l.g,d[3*f+2]=l.b;return c.setAttribute("color",new re(d,3)),c},i=(c,l,h,d,f,u,A)=>n(new se(c,l,h).translate(d,f,u),t(A)),r=[];r.push(i(1.5,.55,.78,0,.82,0,"#b3261e"),i(1.56,.05,.84,0,1.11,0,"#e8e2d2"),i(1.5,.05,.78,0,1.65,0,"#b3261e"));for(const[c,l]of[[-.72,-.36],[.72,-.36],[-.72,.36],[.72,.36]])r.push(i(.04,1,.04,c,1.62,l,"#e8e2d2"));for(let c=0;c<6;c++)r.push(i(.3,.05,1.06,-.75+c*.3,2.14,0,c%2?"#f2efe6":"#c8281e"));for(const c of[-.5,.5])r.push(n(new ne(.24,.24,.06,14).rotateX(Math.PI/2).translate(c,.24,.42),t("#2a2c30")),n(new ne(.24,.24,.06,14).rotateX(Math.PI/2).translate(c,.24,-.42),t("#2a2c30")));for(let c=0;c<18;c++){const l=Math.floor(c/6),h=c%6;r.push(n(new bs(.09,.034,5,10).rotateX(Math.PI/2-.25).translate(-.58+h*.232,1.19+l*.075,.18-l*.14),t(c%4?"#b5732a":"#9c5f1f")))}r.push(qc(Wu(),"#f1ede4").translate(0,0,-.85));const o=fe(r);for(const[c,l,h,d]of s)e.push(o.clone().rotateY(d).translate(c,l,h));const a=new Gt(e.length?fe(e):new ie,new Ae({vertexColors:!0}));return a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a}const Fn=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");const e=new Y(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[3*r]=e.r,i[3*r+1]=e.g,i[3*r+2]=e.b;return s.setAttribute("color",new re(i,3)),s},Co=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93","#8a8f96","#30343c","#e07b39"];function FE(s,t,e){const n=[];if(!e)return new Te;let i=0;const r=(a,c)=>{const l=Math.sin(a*12.9898+c*78.233)*43758.5453;return l-Math.floor(l)};for(const a of s.ways){if(!a.bridge||!a.ys||a.code>3)continue;let c=!1;for(let l=0;l<a.pts.length;l+=2)if(Math.hypot(a.pts[l]-e.x,a.pts[l+1]-e.z)<230){c=!0;break}if(c)for(let l=1;l<a.pts.length/2-1&&i<40;l++){const h=a.pts[2*l],d=a.pts[2*l+1];if(t.kindAt(h,d)!==1||Math.hypot(h-e.x,d-e.z)>230)continue;let f=a.pts[2*l+2]-a.pts[2*l-2],u=a.pts[2*l+3]-a.pts[2*l-1];const A=Math.hypot(f,u)||1;f/=A,u/=A;for(const m of[-1,1]){if(r(h+m,d)>.42||i>=40)continue;const g=a.width/2+.45,p=h-u*m*g+f*(r(d,h)-.5)*3,v=d+f*m*g+u*(r(d,h)-.5)*3,E=Math.atan2(-u*m,f*m),x=a.ys[l]+.08,I=fe([qc(Wu(i%3?"#30343c":"#4a5568"),Co[i%Co.length]),Fn(new ne(.012,.02,3.4,4).rotateX(.95).translate(.18,1.75,1.55),"#2a2a2a"),Fn(new se(.28,.3,.2).translate(.45,.15,.1),i%2?"#2e6f9e":"#c9ccd0")]);n.push(I.rotateY(E).translate(p,x,v)),i++}}}const o=new Gt(n.length?fe(n):new ie,new Ae({vertexColors:!0}));return o.castShadow=!0,o}function QE(s){const t=[];let e=0;for(const[i,r,o,a]of s){const c=[];for(let l=0;l<4;l++){const h=l%2*2.6-1.3,d=Math.floor(l/2)*2.6;c.push(Fn(new ne(.42,.42,.04,10).translate(h,.72,d),"#e8e2d2"),Fn(new ne(.03,.03,.7,5).translate(h,.36,d),"#2b2d31"),Fn(new ne(.035,.03,.09,6).translate(h+.12,.78,d+.05),"#b3261e"),Fn(new ne(.035,.03,.09,6).translate(h-.14,.78,d-.08),"#b3261e"));for(let f=0;f<3;f++){const u=f*2.1+l,A=h+Math.cos(u)*.85,m=d+Math.sin(u)*.85;c.push(Fn(new ne(.17,.15,.44,8).translate(A,.22,m),"#8a5a33")),(e+f+l)%4!==0&&c.push(qc(Vu(),Co[(e+f*2+l)%Co.length]).rotateY(Math.atan2(h-A,d-m)).translate(A,0,m))}}t.push(fe(c).rotateY(a).translate(i,r,o)),e++}const n=new Gt(t.length?fe(t):new ie,new Ae({vertexColors:!0}));return n.castShadow=!0,n.receiveShadow=!0,n}class NE{constructor(t,e){this.G=t,this.R=e,this.uTime={value:0},this.N=16,this.fx=0,this.fz=0,this.state="none",this.t=0,this.cool=2,this.b=[],this.onFlush=null,this.M=new jt,this.q=new Je,this.e=new Ve,this.P=new U,this.S=new U;const n=o=>{const a=new ie;return a.setAttribute("position",new Ht([.03*o,.02,.07,.3*o,.02,.02,.03*o,.02,-.08],3)),Fn(a,"#6f7782")},i=fe([Fn(new we(1,6,5).scale(.06,.065,.13).translate(0,.07,0),"#8a919c"),Fn(new we(.04,5,4).translate(0,.14,.11),"#5d6b78"),n(1),n(-1)].map(o=>(o.deleteAttribute("normal"),o))),r=new Ye({vertexColors:!0,side:tn});r.onBeforeCompile=o=>{o.uniforms.uTime=this.uTime,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += abs(position.x) * sin(uTime * 22.0 + instanceMatrix[3][0] * 3.1) * 0.9;
#endif`)},this.mesh=new ae(i,r,this.N),this.mesh.count=0,this.mesh.frustumCulled=!1;for(let o=0;o<this.N;o++)this.b.push({ox:0,oz:0,a:0,va:0,vx:0,vz:0})}update(t,e,n,i){if(this.uTime.value=e,this.t+=t,this.state==="none"||this.state==="ground"&&Math.hypot(this.fx-n.x,this.fz-n.z)>170){if(this.state="none",this.mesh.count=0,this.cool-=t,this.cool>0||i>.6)return;this.cool=2.5;for(let o=0;o<24;o++){const a=Math.random()*6.28,c=25+Math.random()*90,l=n.x+Math.cos(a)*c,h=n.z+Math.sin(a)*c;if(!(this.G.kindAt(l,h)!==3||this.R.nearest(l,h,5,d=>d.code<=6))){this.fx=l,this.fz=h,this.state="ground";for(const d of this.b){const f=Math.random()*6.28,u=Math.sqrt(Math.random())*4.5;d.ox=Math.cos(f)*u,d.oz=Math.sin(f)*u,d.a=Math.random()*6.28,d.va=0}break}}if(this.state==="none")return}if(this.state==="ground"&&n.speed>1.5&&Math.hypot(this.fx-n.x,this.fz-n.z)<11){this.state="fly",this.t=0,this.onFlush?.();const o=Math.atan2(this.fz-n.z,this.fx-n.x);for(const a of this.b){const c=o+(Math.random()-.5)*1.6,l=6+Math.random()*3;a.vx=Math.cos(c)*l,a.vz=Math.sin(c)*l}}if(this.state==="fly"&&this.t>7){this.state="none",this.cool=5,this.mesh.count=0;return}const r=this.G.H(this.fx,this.fz);this.b.forEach((o,a)=>{if(this.state==="ground"){Math.random()<t*.5&&(o.va=(Math.random()-.5)*3),o.a+=o.va*t,o.va*=.96;const c=Math.abs(o.va)>.3?0:.25;o.ox+=Math.sin(o.a)*c*t,o.oz+=Math.cos(o.a)*c*t;const l=this.fx+o.ox,h=this.fz+o.oz;this.P.set(l,this.G.H(l,h)+.03,h),this.e.set(.25+.25*Math.max(0,Math.sin(e*5+a*1.7)),o.a,0,"YXZ"),this.S.set(.3,1.3,1.3)}else{const c=this.t,l=this.fx+o.ox+o.vx*c,h=this.fz+o.oz+o.vz*c,d=r+.2+9*(1-Math.exp(-c*.7))+Math.sin(c*2+a)*.4;this.P.set(l,d,h),this.e.set(-.25,Math.atan2(o.vx,o.vz),0,"YXZ"),this.S.set(1.5,1.5,1.5)}this.q.setFromEuler(this.e),this.M.compose(this.P,this.q,this.S),this.mesh.setMatrixAt(a,this.M)}),this.mesh.count=this.N,this.mesh.instanceMatrix.needsUpdate=!0}}class kE{constructor(t,e){this.base=t,this.far=e,this.group=new Te,this.tiles=[],this.mat=new Ae({vertexColors:!0,flatShading:!0,side:tn}),this.wallKeys=new Set,this.wallData=new Map,this.CS=500,this.near=[],this.nearKey="",this.busy=0,this.ready=!1,this.onWalls=null,fetch(t+"index.json").then(n=>n.json()).then(n=>{this.tiles=n.tiles.map(i=>({i:i[0],j:i[1],x:i[2],z:i[3],mesh:null,state:0})),this.CS=n.wallChunk;for(const i of n.walls)this.wallKeys.add(i);this.ready=!0}).catch(n=>console.warn("lm index",n))}get segs(){return this.near}get loading(){return!this.ready||this.busy>0}async load(t){t.state=1,this.busy++;try{const e=await(await fetch(`${this.base}lm_${t.i}_${t.j}.bin`)).arrayBuffer(),n=new DataView(e),i=n.getUint32(0,!0),r=n.getUint32(4,!0),o=n.getFloat32(8,!0),a=n.getFloat32(12,!0);let c=16;const l=new Uint16Array(e,c,i*3);c+=i*6;const h=new Uint8Array(e,c,i*3);c+=i*3,c+=(4-c%4)%4;const d=new ie;d.setAttribute("position",new re(l,3)),d.setAttribute("color",new re(h,3,!0)),d.setIndex(new re(i<65536?new Uint16Array(e,c,r):new Uint32Array(e,c,r),1));const f=new Gt(d,this.mat);f.scale.setScalar(.05),f.position.set(o,-60,a),f.matrixAutoUpdate=!1,f.updateMatrix(),f.updateMatrixWorld(),d.computeBoundingSphere(),f.castShadow=f.receiveShadow=!0,this.group.add(f),t.mesh=f,t.state=2}catch(e){console.warn("lm",t.i,t.j,e),t.state=0}this.busy--}update(t,e){if(!this.ready)return;let n=null,i=this.far;for(const h of this.tiles){const d=Math.hypot(h.x-t,h.z-e);h.state===0?d<i&&(i=d,n=h):h.state===2&&h.mesh&&(d>this.far+600?(this.group.remove(h.mesh),h.mesh.geometry.dispose(),h.mesh=null,h.state=0):h.mesh.visible=d<this.far+200)}n&&this.busy<3&&this.load(n);const r=Math.floor(t/this.CS),o=Math.floor(e/this.CS),a=[];for(let h=-1;h<=1;h++)for(let d=-1;d<=1;d++){const f=`${r+h}_${o+d}`;this.wallKeys.has(f)&&a.push(f)}for(const h of a)this.wallData.has(h)||(this.wallData.set(h,null),fetch(`${this.base}lmc_${h}.bin`).then(d=>d.arrayBuffer()).then(d=>{this.wallData.set(h,new Float32Array(d)),this.nearKey=""}).catch(()=>this.wallData.delete(h)));const c=a.filter(h=>this.wallData.get(h)),l=c.join(",");l!==this.nearKey&&(this.nearKey=l,this.near=c.map(h=>this.wallData.get(h)),this.onWalls?.())}}const In=new URLSearchParams(location.search),ee=s=>document.getElementById(s),Ju="./data/",zE=new URL("../istanbul3d/",location.href).href,$r=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820||innerWidth<700,Ku={dusuk:{park:50,mask:512,detail:90,pr:1.25,shadows:!0,near:330,far:900,groundNear:500,fog:900,trees:600,lamps:120,cars:24,peds:45,lights:!1},orta:{park:90,mask:1024,detail:160,pr:1.5,shadows:!0,near:450,far:1300,groundNear:700,fog:1300,trees:1400,lamps:220,cars:42,peds:90,lights:!0},yuksek:{park:150,mask:1024,detail:280,pr:2,shadows:!0,near:650,far:1900,groundNear:950,fog:1900,trees:2600,lamps:360,cars:70,peds:150,lights:!0}},nr=(()=>{try{return localStorage.getItem("drv2_q")}catch{return null}})(),to=!In.get("q")&&(!nr||nr==="oto");let Es=In.get("q")||(nr&&nr!=="oto"?nr:"orta");Ku[Es]||(Es="orta");const oe=Ku[Es],ju=ee("lbar"),wo=ee("ltext");let Ph=0;const OE=7,GE=s=>{Ph++,ju.style.width=`${Ph/(OE+1)*100}%`,wo.textContent=s};async function Ri(s,t,e){const n=await fetch(Ju+s);if(!n.ok)throw new Error(`${s}: ${n.status}`);const i=t==="json"?await n.json():await n.arrayBuffer();return GE(e),i}async function HE(){const[s,t,e,n,i,r,o]=await Promise.all([Ri("meta.json","json","Bilgiler"),Ri("ground.bin","bin","Zemin"),Ri("roads.json","json","Yollar"),Ri("buildings.bin","bin","Binalar"),Ri("trees.bin","bin","Ağaçlar"),Ri("shore.json","json","Kıyı"),Ri("furniture.json","json","Sokaklar").catch(()=>({items:[]}))]);wo.textContent="Şehir kuruluyor…",await new Promise(lt=>setTimeout(lt,30));const a=new um({antialias:!0,powerPreference:"high-performance"});let c=Math.min(devicePixelRatio,oe.pr);a.setPixelRatio(c);const l=Math.min(devicePixelRatio,1.1);a.setSize(innerWidth,innerHeight),a.shadowMap.enabled=oe.shadows,a.shadowMap.type=Fh,a.outputColorSpace=Pe,a.toneMapping=Qh,a.toneMappingExposure=1,ee("app").appendChild(a.domElement);const h=new uu;{const lt=new oc(a);h.environment=lt.fromScene(new ax,.04).texture,lt.dispose()}const d=new rn(60,innerWidth/innerHeight,.3,6e3);addEventListener("resize",()=>{d.aspect=innerWidth/innerHeight,d.updateProjectionMatrix(),a.setSize(innerWidth,innerHeight)});const f=new lx(s.grid,t),u=new Ax(f);h.add(u.group);const A=new dx(e,f);h.add(A.group),u.painter=fx(A,Math.min(8,a.capabilities.getMaxAnisotropy())),u.res=[oe.mask,192];const m=new Ux(n,s.chunks,s.look,s.chunk,{grid:s.grid,gh:t.slice(0,s.grid.nx*s.grid.nz*2)},s.zones);h.add(m.group);const g=[];for(const lt of A.ways)if(!(!lt.bridge||!lt.ys||lt.code>6))for(let Et=3;Et<lt.pts.length/2-1;Et+=7){const dt=lt.pts[2*Et+2]-lt.pts[2*Et],Me=lt.pts[2*Et+3]-lt.pts[2*Et+1],Le=Math.hypot(dt,Me)||1;for(const le of[-1,1])g.push(lt.pts[2*Et]-Me/Le*(lt.width/2+.6)*le,lt.ys[Et]+6.5,lt.pts[2*Et+1]+dt/Le*(lt.width/2+.6)*le)}const p=new Qx(i,A.lamps,f,oe.trees,oe.lamps,g);h.add(p.group);const v=new pE($r);h.add(v.mesh);const E=new RE(r,f,Math.min(8,a.capabilities.getMaxAnisotropy()));h.add(E.group);const x=new mE(f,r.piers,A.ways.filter(lt=>lt.bridge).map(lt=>lt.pts));h.add(x.group);const I=new _E(f,x.nav,r.piers,oe.cars>50?1.3:oe.cars>30?1:.6);h.add(I.group);const _=new SE(o.items,(lt,Et)=>{const dt=f.H(lt,Et);return dt<4?Math.max(dt,E.topAt(lt,Et)):dt},oe.cars>50?330:oe.cars>30?260:190);h.add(_.group);const C=new kx(h,oe.shadows,oe.fog,$r),B=new Xx;m.onCollidersChanged=()=>{y=!0};let y=!1;const M=new zx(ee("wheel"),ee("steerzone"),ee("gas"),ee("brake"),ee("hb"),ee("horn")),S=new Vx,w=new Kx(f,A,B,oe.lights);h.add(w.obj,w.groundFx),w.extraGround=(lt,Et)=>E.topAt(lt,Et);const D=new jx(A,f,h),P=new cE(A,f,D,h,oe.cars,oe.peds,oe.park),Q=new lE(ee("minimap"),A,f),F=(lt,Et=1800)=>{const dt=ee("toast");dt.textContent=lt,dt.classList.add("on"),clearTimeout(F.h),F.h=window.setTimeout(()=>dt.classList.remove("on"),Et)};let G=0;w.onHit=lt=>{S.bump(lt),G=Math.min(1,G+.35+lt*.8)};const N=new hE;h.add(N.group);const H=new fE(A,s.landmarks,{chip:ee("explore"),card:ee("card"),cardTitle:ee("card-title"),cardText:ee("card-text"),chime:()=>S.chime(!0)});w.onSplash=()=>{S.splash(),F(`Denize düştün!
Yola geri alınıyorsun`,1600)},P.onMeow=()=>S.meow(1);const J=new LE(e.trams||[],A,f);h.add(J.group);const st=new PE(f,oe.cars>50?24:oe.cars>30?18:10);h.add(st.mesh);{const lt=[];for(const Et of r.piers){const dt=Et.x+Et.ox*(Ce-5)-Et.oz*15,Me=Et.z+Et.oz*(Ce-5)+Et.ox*15;lt.push([dt,Math.max(f.H(dt,Me),E.topAt(dt,Me)),Me,Math.atan2(-Et.ox,-Et.oz)])}for(const Et of s.landmarks){const dt=A.nearest(Et.x,Et.z,170,Ne=>Ne.code>=3&&Ne.code<=7&&!Ne.bridge);if(!dt)continue;const Me=(Et.x-dt.px)*-dt.dz+(Et.z-dt.pz)*dt.dx>0?1:-1,Le=A.halfAt(dt.w,dt.k,dt.t)+1.9,le=dt.px-dt.dz*Me*Le,me=dt.pz+dt.dx*Me*Le;lt.push([le,f.H(le,me)+.1,me,Math.atan2(dt.dz*Me,-dt.dx*Me)])}h.add(UE(lt)),h.add(QE(r.piers.map(Et=>{const dt=Et.x+Et.ox*(Ce-6.5)+Et.oz*19,Me=Et.z+Et.oz*(Ce-6.5)-Et.ox*19;return[dt,Math.max(f.H(dt,Me),E.topAt(dt,Me)),Me,Math.atan2(-Et.oz,Et.ox)]}))),h.add(FE(A,f,s.landmarks.find(Et=>Et.id==="galatakoprusu")))}const j=new NE(f,A);h.add(j.mesh),j.onFlush=()=>S.flutter(1),J.blocked=(lt,Et)=>Math.hypot(w.x-lt,w.z-Et)<3.2||P.near(lt,Et,3),J.setSignals(D.list,(lt,Et,dt)=>D.stateDir(lt,Et,dt)),J.onBell=lt=>S.tramBell(Math.max(.15,1-lt/170)),x.onHorn=(lt,Et)=>{const dt=Math.hypot(lt-w.x,Et-w.z);dt<900&&S.ferryHorn(Math.max(.12,1-dt/900))};let rt=4,W=6,nt=15;const ct=s.spawns.find(lt=>lt.id===(In.get("spawn")||"eminonu"))||s.spawns[0];if(In.get("at")){const[lt,Et,dt]=In.get("at").split(",").map(Number);ct.x=lt,ct.z=Et,ct.yaw=dt||0}w.place(ct.x,ct.z,ct.yaw);const ut=Tx(zE,a,$r),tt=new kE(Ju+"lm/",oe.far+500);h.add(tt.group),tt.onWalls=()=>{y=!0},matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch"),addEventListener("pointerdown",lt=>{lt.pointerType==="touch"&&document.body.classList.add("touch"),S.start()},{capture:!0}),addEventListener("keydown",()=>S.start(),{capture:!0});let mt=0;const bt=["Takip","Uzak","Kaput"],Lt=["acik","bulutlu","yagmur","sis"],Z={acik:"🌤",bulutlu:"☁︎",yagmur:"🌧",sis:"🌫"},ht=()=>{const lt=Lt[(Lt.indexOf(C.weather)+1)%Lt.length];C.setWeather(lt),ee("b-weather").textContent=Z[lt],F(`Hava: ${Nx[lt]}`)},L=[[8,"Sabah","🌅"],[14,"Öğle","☀️"],[18.3,"Gün batımı","🌇"],[22,"Gece","🌙"]],_t=()=>{const lt=C.hour;ee("b-time").textContent=lt>=19.2||lt<6.5?"🌙":lt>=17.5?"🌇":lt<10?"🌅":"☀️"},ot=()=>{const lt=C.hour,Et=L.find(([dt])=>dt>lt+.4)||L[0];C.hour=Et[0],_t(),F(`${Et[1]} · ${C.hourText()}`,1100)},Ct=()=>{mt=(mt+1)%bt.length,F(`Kamera: ${bt[mt]}`,900)};ee("b-weather").onclick=ht,ee("b-time").onclick=ot,ee("b-cam").onclick=Ct,ee("b-reset").onclick=()=>w.resetToRoad();const gt=new Hx(()=>{a.render(h,d);const lt=a.domElement,Et=Math.min(1,1280/lt.width),dt=document.createElement("canvas");return dt.width=Math.round(lt.width*Et),dt.height=Math.round(lt.height*Et),dt.getContext("2d").drawImage(lt,0,0,dt.width,dt.height),dt.toDataURL("image/jpeg",.72)},()=>({x:w.x,z:w.z,yaw:w.yaw,hour:C.hour,hourText:C.hourText(),weather:C.weather,quality:to?"oto":Es,street:ee("street").textContent||"",speed:w.speed,spawn:In.get("spawn")||""}),F);ee("b-sound").onclick=()=>{S.start(),S.setMuted(!S.muted),ee("b-sound").textContent=S.muted?"🔇":"🔊"};const kt={oto:"Oto",dusuk:"Düşük",orta:"Orta",yuksek:"Yüksek"};ee("b-q").textContent=to?"Oto":kt[Es],ee("b-q").onclick=()=>{const lt=["oto","dusuk","orta","yuksek"],Et=to?"oto":Es,dt=lt[(lt.indexOf(Et)+1)%lt.length];try{localStorage.setItem("drv2_q",dt)}catch{}F(`Kalite: ${kt[dt]} — yeniden yükleniyor`,1200),setTimeout(()=>location.reload(),700)},ee("minimap").onclick=()=>ee("minimap").classList.toggle("big"),M.onKey=lt=>{if(lt==="n"&&!gt.open){gt.take();return}lt==="c"?Ct():lt==="r"?w.resetToRoad():lt==="t"?ot():lt==="y"?ht():lt==="m"&&ee("minimap").classList.toggle("big")},In.get("hour")&&(C.hour=Number(In.get("hour"))),_t(),In.get("weather")&&Lt.includes(In.get("weather"))&&(C.setWeather(In.get("weather")),C.rainAmt=C.weather==="yagmur"?1:0,ee("b-weather").textContent=Z[C.weather]),await(async()=>{for(let lt=0;lt<60;lt++){const Et=u.update(w.x,w.z,oe.groundNear,oe.far+400,40);if(m.update(w.x,w.z,oe.near,oe.far,oe.detail),tt.update(w.x,w.z),!Et&&!m.busy&&!tt.loading&&lt>3)break;wo.textContent="Binalar kuruluyor…",ju.style.width=`${(7+Math.min(1,lt/20))/8*100}%`,await new Promise(dt=>setTimeout(dt,60))}B.rebuild([...m.colliders.values(),...tt.segs]),y=!1,w.place(ct.x,ct.z,ct.yaw)})(),await Promise.race([ut,new Promise(lt=>setTimeout(lt,6e3))]),p.update(w.x,w.z,260,300),_.update(w.x,w.z),ee("loading").classList.add("done"),F($r||document.body.classList.contains("touch")?"Sağda gaz/fren, solda sürükle: direksiyon":"W A S D ile sür",3500);const R=new U,b=new U;let V=!1,$=0,at=0,et=0,Dt=1,vt=0,St=0,Yt=0;const ft=lt=>{const[Et,dt]=w.rfwd,Me=w.speed,Le=w.rx,le=w.ry,me=w.rz;let Ne=7.6,Rn=2.7,oi=1.4;mt===1&&(Ne=14,Rn=5.5,oi=1.2);const Hn=d.aspect<.8;if(Hn&&(Ne*=1.25,Rn*=1.25),vt+=(Me-vt)*(1-Math.exp(-lt*3)),mt===2)R.set(Le+Et*.3,le+1.45,me+dt*.3),b.set(Le+Et*20,le+1.2+Math.sin(w.rpitch)*20,me+dt*20),V=!1;else{const T=w.vLong>0?.3*sn.smoothstep(Me,3,9):0,O=Math.atan2(w.vx,w.vz),q=Math.atan2(Et*(1-T)+Math.sin(O)*T,dt*(1-T)+Math.cos(O)*T),X=le+Rn+vt*.02;V||($=q,at=X,et=le+oi,Dt=1,St=0,V=!0);let z=q-$;z=Math.atan2(Math.sin(z),Math.cos(z)),$+=z*(1-Math.exp(-lt*5.5));const pt=Ne+Math.min(2.4,vt*.07),It=Le-Math.sin($)*pt,Ut=me-Math.cos($)*pt;let Pt=1;for(let $t=1;$t<=8;$t++){const xe=$t/8;if(B.push(Le+(It-Le)*xe,me+(Ut-me)*xe,.6)){Pt=Math.max(.25,($t-1)/8);break}}Dt+=(Pt-Dt)*(1-Math.exp(-lt*(Pt<Dt?14:2.5)));const Vt=Le+(It-Le)*Dt,Xt=me+(Ut-me)*Dt;at+=(Math.max(X,f.H(Vt,Xt)+1.2)-at)*(1-Math.exp(-lt*7)),R.set(Vt,at,Xt);const Ft=sn.clamp(w.yawRate*2.2,-3,3)*Math.min(1,Me/8);St+=(Ft-St)*(1-Math.exp(-lt*5)),et+=(le+oi-et)*(1-Math.exp(-lt*10)),b.set(Le+Et*4+dt*St,et,me+dt*4-Et*St)}d.position.copy(R),d.lookAt(b),G*=Math.exp(-lt*5),Yt+=lt;const Mn=G*.22+w.offroad*Math.min(1,Me/10)*.02;Mn>.002&&(d.position.x+=Math.sin(Yt*53)*Mn*.5,d.position.y+=Math.sin(Yt*41+1.3)*Mn*.5,d.rotation.z+=Math.sin(Yt*37+.6)*Mn*.03);const mr=(mt===2?70:58)+(Hn?16:0)+Math.min(14,vt*.32);Math.abs(d.fov-mr)>.05&&(d.fov+=(mr-d.fov)*Math.min(1,lt*3),d.updateProjectionMatrix())};let Bt=0,zt=0,Ot=1/60;const Tt=1/120,Zt=[];let qt=0,de=0;const k=ee("dmg");let Mt=16,K=0,it=0,wt=0,xt=0,Wt=0,ye=9;const Qe=ee("kmh"),ue=ee("gear"),an=ee("clock"),vn=ee("street"),Ds=lt=>{const Et=Math.min(.1,zt?Math.max(.001,(lt-zt)/1e3):.016666666666666666);zt=lt,Math.abs(Et-Ot)>Ot*.6?Ot=Et:Ot+=(Et-Ot)*.12;const dt=Ot;xt+=dt,M.update(dt),Bt+=dt;let Me=0;const Le=J.obstacles.length?P.obstacles.concat(J.obstacles):P.obstacles;for(Zt.length=0,_.query(w.x,w.z,Zt),p.query(w.x,w.z,Zt);Bt>=Tt&&Me<12;)w.step(Tt,M.c,Le,Zt),Bt-=Tt,Me++;Me===12&&(Bt=0),w.wet=C.wet,w.interp(Math.min(1,Bt/Tt)),y&&(B.rebuild([...m.colliders.values(),...tt.segs]),y=!1),D.update(dt,w),J.update(dt,w.x,w.z),P.blockers=J.carPos,P.update(dt,w,C.night),st.update(dt,xt,w.x,w.z,C.night),j.update(dt,xt,w,C.night);{const le=1-C.night;S.city(.35+.65*le,xt),rt-=dt,rt<0&&(rt=5+Math.random()*9,st.nearest.d<260&&le>.3&&S.gull(Math.max(.2,1-st.nearest.d/260)*(st.nearest.sea?1:.5))),W-=dt,W<0&&(W=3+Math.random()*7,le>.5&&C.rainAmt<.2&&[0,25,-25].some(me=>f.kindAt(w.x+me,w.z+me)===2||f.kindAt(w.x-me,w.z+me)===2)&&S.chirp(w.speed<8?1:.5)),nt-=dt,nt<0&&(nt=14+Math.random()*30,le>.2&&S.farHorn(.5+Math.random()*.5))}C.update(dt,d.position,w.obj.position.set(w.rx,w.ry,w.rz)),v.update(xt,C,d.position),p.night(C.night),x.update(dt,xt),I.update(dt,xt,x.group.children),_.night(C.night),E.update(w.x,w.z,xt),E.night(C.night),w.sync(M.c,C.night,dt),h.environmentIntensity=1-.8*C.night;{const[le,me]=w.fwd,Ne=-me,Rn=le,oi=w.airborne?0:sn.clamp((w.slip-3.2)/5,0,1)*Math.min(1,w.speed/5),Hn=[w.x-le*1.36-Ne*.8,0,w.z-me*1.36-Rn*.8],Mn=[w.x-le*1.36+Ne*.8,0,w.z-me*1.36+Rn*.8];Hn[1]=w.groundY(Hn[0],Hn[2],w.y),Mn[1]=w.groundY(Mn[0],Mn[2],w.y),N.update(dt,oi*(1-w.offroad),[Hn,Mn],Ne,Rn)}_.tick(dt,w.x,w.z);{const le=w.damage;if(le>55&&!w.inWater)for(de+=dt*(le-45)*.35;de>1;){de-=1;const[me,Ne]=w.rfwd;N.puff(w.rx+me*1.7+(Math.random()-.5)*.5,w.ry+.95,w.rz+Ne*1.7+(Math.random()-.5)*.5,le>80?.16:.4)}le>=100&&!w.broken&&(w.broken=!0,qt=3.2,F(`Araba hurdaya döndü!
Onarılıp yola konuyor…`,3e3)),w.broken&&(qt-=dt,qt<=0&&(w.broken=!1,w.damage=0,w.resetToRoad(),F("Araba onarıldı",1400)))}if(H.update(dt,w),ft(dt),it+=dt,it>.15&&(it=0,u.update(w.x,w.z,oe.groundNear,oe.far+400,3),m.update(w.x,w.z,oe.near,oe.far,oe.detail),A.update(w.x,w.z,oe.far),p.update(w.x,w.z,oe.trees>1e3?380:260,oe.lamps>200?320:230),_.update(w.x,w.z),tt.update(w.x,w.z)),A.asphalt.color.setScalar(1-C.wet*.3),xo.uWet.value=C.wet,xo.uTime.value=xt,S.update({rpm:w.rpm,throttle:M.c.throttle,speed:w.speed,slip:w.slip,horn:M.c.horn,rain:C.rainAmt,sea:f.kindAt(w.x+w.fwd[0]*30,w.z+w.fwd[1]*30)===1?1:0,t:xt}),wt+=dt,wt>.1){wt=0;{const me=Math.round(w.damage);me>0?(k.hidden=!1,k.textContent=`🔧 ${me}%`,k.classList.toggle("bad",me>=70)):k.hidden=!0}Qe.textContent=String(Math.round(w.speed*3.6)),ue.textContent=w.vLong<-.5?"G":String(w.gear),an.textContent=C.hourText(),_t(),Q.draw(w,null,[],P,H.markers);const le=A.nearest(w.x,w.z,12,void 0,w.y);vn.textContent=le?.w.name||""}a.render(h,d),Mt+=(Et*1e3-Mt)*.05,K+=Et,Wt+=Et,to&&K>1.5&&(K=0,Mt>22.5&&c>l?(Wt<6&&(ye=Math.max(l,c-.15)),c=Math.max(l,c-.15),a.setPixelRatio(c)):Mt<18.2&&Wt>8&&c<Math.min(ye,devicePixelRatio,oe.pr)&&(c=Math.min(ye,devicePixelRatio,oe.pr,c+.15),a.setPixelRatio(c),Wt=0)),requestAnimationFrame(Ds)};window.__drv2={seaTraffic:I,furniture:_,props:p,skid:N,trams:J,gulls:st,pigeons:j,monuments:tt,shore:E,groundView:u,explore:H,ferries:x,car:w,env:C,roads:A,G:f,traffic:P,signals:D,blds:m,camera:d,renderer:a,scene:h,setCam:lt=>mt=lt,get ft(){return Mt},get pr(){return c}},requestAnimationFrame(Ds)}HE().catch(s=>{console.error(s),wo.textContent=`Hata: ${s.message}`});
