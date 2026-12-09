(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const r of i)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(i){const r={};return i.integrity&&(r.integrity=i.integrity),i.referrerPolicy&&(r.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?r.credentials="include":i.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(i){if(i.ep)return;i.ep=!0;const r=e(i);fetch(i.href,r)}})();const Sc="170",hf=0,rh=1,lf=2,Xl=1,Yl=2,Zn=3,yi=0,Ke=1,on=2,Ei=0,xs=1,_s=2,oh=3,ah=4,uf=5,Ui=100,ff=101,Af=102,df=103,pf=104,mf=200,gf=201,xf=202,Ef=203,ka=204,za=205,Mf=206,vf=207,yf=208,_f=209,wf=210,Cf=211,If=212,Sf=213,bf=214,Oa=0,Ga=1,Ha=2,ws=3,Va=4,Wa=5,qa=6,Xa=7,Do=0,Bf=1,Tf=2,Mi=0,Rf=1,Df=2,Lf=3,Jl=4,Pf=5,Uf=6,Ff=7,Kl=300,Ni=301,Cs=302,Ya=303,Ja=304,Lo=306,Is=1e3,kn=1001,Ka=1002,xn=1003,Qf=1004,wr=1005,mn=1006,Ho=1007,zn=1008,Qe=1009,jl=1010,Zl=1011,cr=1012,bc=1013,ki=1014,an=1015,Rn=1016,Bc=1017,Tc=1018,Ss=1020,$l=35902,tu=1021,eu=1022,Ge=1023,nu=1024,iu=1025,Es=1026,bs=1027,gi=1028,Rc=1029,Qi=1030,Dc=1031,Lc=1033,ao=33776,$s=33777,co=33778,tr=33779,Ao=35840,ja=35841,po=35842,Za=35843,mo=36196,go=37492,xo=37496,hr=37808,$a=37809,tc=37810,ec=37811,lr=37812,nc=37813,ic=37814,sc=37815,rc=37816,oc=37817,ac=37818,cc=37819,hc=37820,lc=37821,er=36492,uc=36494,Eo=36495,su=36283,fc=36284,Ac=36285,dc=36286,Nf=3200,kf=3201,Po=0,zf=1,Bn="",Be="srgb",Vi="srgb-linear",Uo="linear",Ee="srgb",Ki=7680,ch=519,Of=512,Gf=513,Hf=514,ru=515,Vf=516,Wf=517,qf=518,Xf=519,hh=35044,lh="300 es",ti=2e3,Mo=2001;class Ds{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const i=this._listeners[t];if(i!==void 0){const r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,t);t.target=null}}}const Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let uh=1234567;const nr=Math.PI/180,Bs=180/Math.PI;function Wi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[n&255]+Ye[n>>8&255]+Ye[n>>16&255]+Ye[n>>24&255]).toLowerCase()}function Ne(s,t,e){return Math.max(t,Math.min(e,s))}function Pc(s,t){return(s%t+t)%t}function Yf(s,t,e,n,i){return n+(s-t)*(i-n)/(e-t)}function Jf(s,t,e){return s!==t?(e-s)/(t-s):0}function ir(s,t,e){return(1-e)*s+e*t}function Kf(s,t,e,n){return ir(s,t,1-Math.exp(-e*n))}function jf(s,t=1){return t-Math.abs(Pc(s,t*2)-t)}function Zf(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function $f(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function tA(s,t){return s+Math.floor(Math.random()*(t-s+1))}function eA(s,t){return s+Math.random()*(t-s)}function nA(s){return s*(.5-Math.random())}function iA(s){s!==void 0&&(uh=s);let t=uh+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function sA(s){return s*nr}function rA(s){return s*Bs}function oA(s){return(s&s-1)===0&&s!==0}function aA(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function cA(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hA(s,t,e,n,i){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),h=r((t+n)/2),l=o((t+n)/2),f=r((t-n)/2),d=o((t-n)/2),u=r((n-t)/2),A=o((n-t)/2);switch(i){case"XYX":s.set(a*l,c*f,c*d,a*h);break;case"YZY":s.set(c*d,a*l,c*f,a*h);break;case"ZXZ":s.set(c*f,c*d,a*l,a*h);break;case"XZX":s.set(a*l,c*A,c*u,a*h);break;case"YXY":s.set(c*u,a*l,c*A,a*h);break;case"ZYZ":s.set(c*A,c*u,a*l,a*h);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ps(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function tn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const rn={DEG2RAD:nr,RAD2DEG:Bs,generateUUID:Wi,clamp:Ne,euclideanModulo:Pc,mapLinear:Yf,inverseLerp:Jf,lerp:ir,damp:Kf,pingpong:jf,smoothstep:Zf,smootherstep:$f,randInt:tA,randFloat:eA,randFloatSpread:nA,seededRandom:iA,degToRad:sA,radToDeg:rA,isPowerOfTwo:oA,ceilPowerOfTwo:aA,floorPowerOfTwo:cA,setQuaternionFromProperEuler:hA,normalize:tn,denormalize:ps};class At{constructor(t=0,e=0){At.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*i+t.x,this.y=r*i+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class jt{constructor(t,e,n,i,r,o,a,c,h){jt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,h)}set(t,e,n,i,r,o,a,c,h){const l=this.elements;return l[0]=t,l[1]=i,l[2]=a,l[3]=e,l[4]=r,l[5]=c,l[6]=n,l[7]=o,l[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],l=n[4],f=n[7],d=n[2],u=n[5],A=n[8],g=i[0],p=i[3],m=i[6],x=i[1],E=i[4],M=i[7],C=i[2],v=i[5],b=i[8];return r[0]=o*g+a*x+c*C,r[3]=o*p+a*E+c*v,r[6]=o*m+a*M+c*b,r[1]=h*g+l*x+f*C,r[4]=h*p+l*E+f*v,r[7]=h*m+l*M+f*b,r[2]=d*g+u*x+A*C,r[5]=d*p+u*E+A*v,r[8]=d*m+u*M+A*b,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8];return e*o*l-e*a*h-n*r*l+n*a*c+i*r*h-i*o*c}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],f=l*o-a*h,d=a*c-l*r,u=h*r-o*c,A=e*f+n*d+i*u;if(A===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/A;return t[0]=f*g,t[1]=(i*h-l*n)*g,t[2]=(a*n-i*o)*g,t[3]=d*g,t[4]=(l*e-i*c)*g,t[5]=(i*r-a*e)*g,t[6]=u*g,t[7]=(n*c-h*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,o,a){const c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+t,-i*h,i*c,-i*(-h*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Vo=new jt;function ou(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function vo(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lA(){const s=vo("canvas");return s.style.display="block",s}const fh={};function js(s){s in fh||(fh[s]=!0,console.warn(s))}function uA(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function fA(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function AA(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Ae={enabled:!0,workingColorSpace:Vi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Ee&&(s.r=ei(s.r),s.g=ei(s.g),s.b=ei(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Ee&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Bn?Uo:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function ei(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ms(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const Ah=[.64,.33,.3,.6,.15,.06],dh=[.2126,.7152,.0722],ph=[.3127,.329],mh=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gh=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ae.define({[Vi]:{primaries:Ah,whitePoint:ph,transfer:Uo,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:dh,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:Ah,whitePoint:ph,transfer:Ee,toXYZ:mh,fromXYZ:gh,luminanceCoefficients:dh,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}});let ji;class dA{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ji===void 0&&(ji=vo("canvas")),ji.width=t.width,ji.height=t.height;const n=ji.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ji}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=vo("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=ei(r[o]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ei(e[n]/255)*255):e[n]=ei(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let pA=0;class au{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pA++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Wo(i[o].image)):r.push(Wo(i[o]))}else r=Wo(i);n.url=r}return e||(t.images[this.uuid]=n),n}}function Wo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?dA.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let mA=0;class He extends Ds{constructor(t=He.DEFAULT_IMAGE,e=He.DEFAULT_MAPPING,n=kn,i=kn,r=mn,o=zn,a=Ge,c=Qe,h=He.DEFAULT_ANISOTROPY,l=Bn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mA++}),this.uuid=Wi(),this.name="",this.source=new au(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Is:t.x=t.x-Math.floor(t.x);break;case kn:t.x=t.x<0?0:1;break;case Ka:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Is:t.y=t.y-Math.floor(t.y);break;case kn:t.y=t.y<0?0:1;break;case Ka:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Kl;He.DEFAULT_ANISOTROPY=1;class ve{constructor(t=0,e=0,n=0,i=1){ve.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*i+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r;const c=t.elements,h=c[0],l=c[4],f=c[8],d=c[1],u=c[5],A=c[9],g=c[2],p=c[6],m=c[10];if(Math.abs(l-d)<.01&&Math.abs(f-g)<.01&&Math.abs(A-p)<.01){if(Math.abs(l+d)<.1&&Math.abs(f+g)<.1&&Math.abs(A+p)<.1&&Math.abs(h+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const E=(h+1)/2,M=(u+1)/2,C=(m+1)/2,v=(l+d)/4,b=(f+g)/4,I=(A+p)/4;return E>M&&E>C?E<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(E),i=v/n,r=b/n):M>C?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=v/i,r=I/i):C<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(C),n=b/r,i=I/r),this.set(n,i,r,e),this}let x=Math.sqrt((p-A)*(p-A)+(f-g)*(f-g)+(d-l)*(d-l));return Math.abs(x)<.001&&(x=1),this.x=(p-A)/x,this.y=(f-g)/x,this.z=(d-l)/x,this.w=Math.acos((h+u+m-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class gA extends Ds{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);const i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new He(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new au(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class zi extends gA{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Uc extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class cu extends He{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=xn,this.minFilter=xn,this.wrapR=kn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class je{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,o,a){let c=n[i+0],h=n[i+1],l=n[i+2],f=n[i+3];const d=r[o+0],u=r[o+1],A=r[o+2],g=r[o+3];if(a===0){t[e+0]=c,t[e+1]=h,t[e+2]=l,t[e+3]=f;return}if(a===1){t[e+0]=d,t[e+1]=u,t[e+2]=A,t[e+3]=g;return}if(f!==g||c!==d||h!==u||l!==A){let p=1-a;const m=c*d+h*u+l*A+f*g,x=m>=0?1:-1,E=1-m*m;if(E>Number.EPSILON){const C=Math.sqrt(E),v=Math.atan2(C,m*x);p=Math.sin(p*v)/C,a=Math.sin(a*v)/C}const M=a*x;if(c=c*p+d*M,h=h*p+u*M,l=l*p+A*M,f=f*p+g*M,p===1-a){const C=1/Math.sqrt(c*c+h*h+l*l+f*f);c*=C,h*=C,l*=C,f*=C}}t[e]=c,t[e+1]=h,t[e+2]=l,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,i,r,o){const a=n[i],c=n[i+1],h=n[i+2],l=n[i+3],f=r[o],d=r[o+1],u=r[o+2],A=r[o+3];return t[e]=a*A+l*f+c*u-h*d,t[e+1]=c*A+l*d+h*f-a*u,t[e+2]=h*A+l*u+a*d-c*f,t[e+3]=l*A-a*f-c*d-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,i=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,h=a(n/2),l=a(i/2),f=a(r/2),d=c(n/2),u=c(i/2),A=c(r/2);switch(o){case"XYZ":this._x=d*l*f+h*u*A,this._y=h*u*f-d*l*A,this._z=h*l*A+d*u*f,this._w=h*l*f-d*u*A;break;case"YXZ":this._x=d*l*f+h*u*A,this._y=h*u*f-d*l*A,this._z=h*l*A-d*u*f,this._w=h*l*f+d*u*A;break;case"ZXY":this._x=d*l*f-h*u*A,this._y=h*u*f+d*l*A,this._z=h*l*A+d*u*f,this._w=h*l*f-d*u*A;break;case"ZYX":this._x=d*l*f-h*u*A,this._y=h*u*f+d*l*A,this._z=h*l*A-d*u*f,this._w=h*l*f+d*u*A;break;case"YZX":this._x=d*l*f+h*u*A,this._y=h*u*f+d*l*A,this._z=h*l*A-d*u*f,this._w=h*l*f-d*u*A;break;case"XZY":this._x=d*l*f-h*u*A,this._y=h*u*f-d*l*A,this._z=h*l*A+d*u*f,this._w=h*l*f+d*u*A;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],i=e[4],r=e[8],o=e[1],a=e[5],c=e[9],h=e[2],l=e[6],f=e[10],d=n+a+f;if(d>0){const u=.5/Math.sqrt(d+1);this._w=.25/u,this._x=(l-c)*u,this._y=(r-h)*u,this._z=(o-i)*u}else if(n>a&&n>f){const u=2*Math.sqrt(1+n-a-f);this._w=(l-c)/u,this._x=.25*u,this._y=(i+o)/u,this._z=(r+h)/u}else if(a>f){const u=2*Math.sqrt(1+a-n-f);this._w=(r-h)/u,this._x=(i+o)/u,this._y=.25*u,this._z=(c+l)/u}else{const u=2*Math.sqrt(1+f-n-a);this._w=(o-i)/u,this._x=(r+h)/u,this._y=(c+l)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ne(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,i=t._y,r=t._z,o=t._w,a=e._x,c=e._y,h=e._z,l=e._w;return this._x=n*l+o*a+i*h-r*c,this._y=i*l+o*c+r*a-n*h,this._z=r*l+o*h+n*c-i*a,this._w=o*l-n*a-i*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,i=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+i*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*i+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const h=Math.sqrt(c),l=Math.atan2(h,a),f=Math.sin((1-e)*l)/h,d=Math.sin(e*l)/h;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=i*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(t=0,e=0,n=0){P.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xh.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,i=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,i=this.z,r=t.x,o=t.y,a=t.z,c=t.w,h=2*(o*i-a*n),l=2*(a*e-r*i),f=2*(r*n-o*e);return this.x=e+c*h+o*f-a*l,this.y=n+c*l+a*h-r*f,this.z=i+c*f+r*l-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,i=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=i*c-r*a,this.y=r*o-n*c,this.z=n*a-i*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qo=new P,xh=new je;class qi{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Cn):Cn.fromBufferAttribute(r,o),Cn.applyMatrix4(t.matrixWorld),this.expandByPoint(Cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Cr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cr.copy(n.boundingBox)),Cr.applyMatrix4(t.matrixWorld),this.union(Cr)}const i=t.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Cn),Cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ns),Ir.subVectors(this.max,Ns),Zi.subVectors(t.a,Ns),$i.subVectors(t.b,Ns),ts.subVectors(t.c,Ns),ci.subVectors($i,Zi),hi.subVectors(ts,$i),wi.subVectors(Zi,ts);let e=[0,-ci.z,ci.y,0,-hi.z,hi.y,0,-wi.z,wi.y,ci.z,0,-ci.x,hi.z,0,-hi.x,wi.z,0,-wi.x,-ci.y,ci.x,0,-hi.y,hi.x,0,-wi.y,wi.x,0];return!Xo(e,Zi,$i,ts,Ir)||(e=[1,0,0,0,1,0,0,0,1],!Xo(e,Zi,$i,ts,Ir))?!1:(Sr.crossVectors(ci,hi),e=[Sr.x,Sr.y,Sr.z],Xo(e,Zi,$i,ts,Ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(qn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),qn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),qn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),qn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),qn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),qn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),qn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),qn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(qn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const qn=[new P,new P,new P,new P,new P,new P,new P,new P],Cn=new P,Cr=new qi,Zi=new P,$i=new P,ts=new P,ci=new P,hi=new P,wi=new P,Ns=new P,Ir=new P,Sr=new P,Ci=new P;function Xo(s,t,e,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ci.fromArray(s,r);const a=i.x*Math.abs(Ci.x)+i.y*Math.abs(Ci.y)+i.z*Math.abs(Ci.z),c=t.dot(Ci),h=e.dot(Ci),l=n.dot(Ci);if(Math.max(-Math.max(c,h,l),Math.min(c,h,l))>a)return!1}return!0}const xA=new qi,ks=new P,Yo=new P;class Xi{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):xA.setFromPoints(t).getCenter(n);let i=0;for(let r=0,o=t.length;r<o;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);const e=ks.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ks,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Yo.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(Yo)),this.expandByPoint(ks.copy(t.center).sub(Yo))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xn=new P,Jo=new P,br=new P,li=new P,Ko=new P,Br=new P,jo=new P;class Fc{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xn.copy(this.origin).addScaledVector(this.direction,e),Xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Jo.copy(t).add(e).multiplyScalar(.5),br.copy(e).sub(t).normalize(),li.copy(this.origin).sub(Jo);const r=t.distanceTo(e)*.5,o=-this.direction.dot(br),a=li.dot(this.direction),c=-li.dot(br),h=li.lengthSq(),l=Math.abs(1-o*o);let f,d,u,A;if(l>0)if(f=o*c-a,d=o*a-c,A=r*l,f>=0)if(d>=-A)if(d<=A){const g=1/l;f*=g,d*=g,u=f*(f+o*d+2*a)+d*(o*f+d+2*c)+h}else d=r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+h;else d=-r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+h;else d<=-A?(f=Math.max(0,-(-o*r+a)),d=f>0?-r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+h):d<=A?(f=0,d=Math.min(Math.max(-r,-c),r),u=d*(d+2*c)+h):(f=Math.max(0,-(o*r+a)),d=f>0?r:Math.min(Math.max(-r,-c),r),u=-f*f+d*(d+2*c)+h);else d=o>0?-r:r,f=Math.max(0,-(o*d+a)),u=-f*f+d*(d+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,f),i&&i.copy(Jo).addScaledVector(br,d),u}intersectSphere(t,e){Xn.subVectors(t.center,this.origin);const n=Xn.dot(this.direction),i=Xn.dot(Xn)-n*n,r=t.radius*t.radius;if(i>r)return null;const o=Math.sqrt(r-i),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,o,a,c;const h=1/this.direction.x,l=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,i=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,i=(t.min.x-d.x)*h),l>=0?(r=(t.min.y-d.y)*l,o=(t.max.y-d.y)*l):(r=(t.max.y-d.y)*l,o=(t.min.y-d.y)*l),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),f>=0?(a=(t.min.z-d.z)*f,c=(t.max.z-d.z)*f):(a=(t.max.z-d.z)*f,c=(t.min.z-d.z)*f),n>c||a>i)||((a>n||n!==n)&&(n=a),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,Xn)!==null}intersectTriangle(t,e,n,i,r){Ko.subVectors(e,t),Br.subVectors(n,t),jo.crossVectors(Ko,Br);let o=this.direction.dot(jo),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;li.subVectors(this.origin,t);const c=a*this.direction.dot(Br.crossVectors(li,Br));if(c<0)return null;const h=a*this.direction.dot(Ko.cross(li));if(h<0||c+h>o)return null;const l=-a*li.dot(jo);return l<0?null:this.at(l/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $t{constructor(t,e,n,i,r,o,a,c,h,l,f,d,u,A,g,p){$t.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,o,a,c,h,l,f,d,u,A,g,p)}set(t,e,n,i,r,o,a,c,h,l,f,d,u,A,g,p){const m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=c,m[2]=h,m[6]=l,m[10]=f,m[14]=d,m[3]=u,m[7]=A,m[11]=g,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new $t().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,i=1/es.setFromMatrixColumn(t,0).length(),r=1/es.setFromMatrixColumn(t,1).length(),o=1/es.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,i=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(i),h=Math.sin(i),l=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const d=o*l,u=o*f,A=a*l,g=a*f;e[0]=c*l,e[4]=-c*f,e[8]=h,e[1]=u+A*h,e[5]=d-g*h,e[9]=-a*c,e[2]=g-d*h,e[6]=A+u*h,e[10]=o*c}else if(t.order==="YXZ"){const d=c*l,u=c*f,A=h*l,g=h*f;e[0]=d+g*a,e[4]=A*a-u,e[8]=o*h,e[1]=o*f,e[5]=o*l,e[9]=-a,e[2]=u*a-A,e[6]=g+d*a,e[10]=o*c}else if(t.order==="ZXY"){const d=c*l,u=c*f,A=h*l,g=h*f;e[0]=d-g*a,e[4]=-o*f,e[8]=A+u*a,e[1]=u+A*a,e[5]=o*l,e[9]=g-d*a,e[2]=-o*h,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const d=o*l,u=o*f,A=a*l,g=a*f;e[0]=c*l,e[4]=A*h-u,e[8]=d*h+g,e[1]=c*f,e[5]=g*h+d,e[9]=u*h-A,e[2]=-h,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const d=o*c,u=o*h,A=a*c,g=a*h;e[0]=c*l,e[4]=g-d*f,e[8]=A*f+u,e[1]=f,e[5]=o*l,e[9]=-a*l,e[2]=-h*l,e[6]=u*f+A,e[10]=d-g*f}else if(t.order==="XZY"){const d=o*c,u=o*h,A=a*c,g=a*h;e[0]=c*l,e[4]=-f,e[8]=h*l,e[1]=d*f+g,e[5]=o*l,e[9]=u*f-A,e[2]=A*f-u,e[6]=a*l,e[10]=g*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(EA,t,MA)}lookAt(t,e,n){const i=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),ui.crossVectors(n,fn),ui.lengthSq()===0&&(Math.abs(n.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),ui.crossVectors(n,fn)),ui.normalize(),Tr.crossVectors(fn,ui),i[0]=ui.x,i[4]=Tr.x,i[8]=fn.x,i[1]=ui.y,i[5]=Tr.y,i[9]=fn.y,i[2]=ui.z,i[6]=Tr.z,i[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,i=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],l=n[1],f=n[5],d=n[9],u=n[13],A=n[2],g=n[6],p=n[10],m=n[14],x=n[3],E=n[7],M=n[11],C=n[15],v=i[0],b=i[4],I=i[8],_=i[12],y=i[1],T=i[5],S=i[9],w=i[13],F=i[2],N=i[6],U=i[10],k=i[14],Q=i[3],q=i[7],j=i[11],Z=i[15];return r[0]=o*v+a*y+c*F+h*Q,r[4]=o*b+a*T+c*N+h*q,r[8]=o*I+a*S+c*U+h*j,r[12]=o*_+a*w+c*k+h*Z,r[1]=l*v+f*y+d*F+u*Q,r[5]=l*b+f*T+d*N+u*q,r[9]=l*I+f*S+d*U+u*j,r[13]=l*_+f*w+d*k+u*Z,r[2]=A*v+g*y+p*F+m*Q,r[6]=A*b+g*T+p*N+m*q,r[10]=A*I+g*S+p*U+m*j,r[14]=A*_+g*w+p*k+m*Z,r[3]=x*v+E*y+M*F+C*Q,r[7]=x*b+E*T+M*N+C*q,r[11]=x*I+E*S+M*U+C*j,r[15]=x*_+E*w+M*k+C*Z,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],o=t[1],a=t[5],c=t[9],h=t[13],l=t[2],f=t[6],d=t[10],u=t[14],A=t[3],g=t[7],p=t[11],m=t[15];return A*(+r*c*f-i*h*f-r*a*d+n*h*d+i*a*u-n*c*u)+g*(+e*c*u-e*h*d+r*o*d-i*o*u+i*h*l-r*c*l)+p*(+e*h*f-e*a*u-r*o*f+n*o*u+r*a*l-n*h*l)+m*(-i*a*l-e*c*f+e*a*d+i*o*f-n*o*d+n*c*l)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],o=t[4],a=t[5],c=t[6],h=t[7],l=t[8],f=t[9],d=t[10],u=t[11],A=t[12],g=t[13],p=t[14],m=t[15],x=f*p*h-g*d*h+g*c*u-a*p*u-f*c*m+a*d*m,E=A*d*h-l*p*h-A*c*u+o*p*u+l*c*m-o*d*m,M=l*g*h-A*f*h+A*a*u-o*g*u-l*a*m+o*f*m,C=A*f*c-l*g*c-A*a*d+o*g*d+l*a*p-o*f*p,v=e*x+n*E+i*M+r*C;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/v;return t[0]=x*b,t[1]=(g*d*r-f*p*r-g*i*u+n*p*u+f*i*m-n*d*m)*b,t[2]=(a*p*r-g*c*r+g*i*h-n*p*h-a*i*m+n*c*m)*b,t[3]=(f*c*r-a*d*r-f*i*h+n*d*h+a*i*u-n*c*u)*b,t[4]=E*b,t[5]=(l*p*r-A*d*r+A*i*u-e*p*u-l*i*m+e*d*m)*b,t[6]=(A*c*r-o*p*r-A*i*h+e*p*h+o*i*m-e*c*m)*b,t[7]=(o*d*r-l*c*r+l*i*h-e*d*h-o*i*u+e*c*u)*b,t[8]=M*b,t[9]=(A*f*r-l*g*r-A*n*u+e*g*u+l*n*m-e*f*m)*b,t[10]=(o*g*r-A*a*r+A*n*h-e*g*h-o*n*m+e*a*m)*b,t[11]=(l*a*r-o*f*r-l*n*h+e*f*h+o*n*u-e*a*u)*b,t[12]=C*b,t[13]=(l*g*i-A*f*i+A*n*d-e*g*d-l*n*p+e*f*p)*b,t[14]=(A*a*i-o*g*i-A*n*c+e*g*c+o*n*p-e*a*p)*b,t[15]=(o*f*i-l*a*i+l*n*c-e*f*c-o*n*d+e*a*d)*b,this}scale(t){const e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),i=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,h=r*o,l=r*a;return this.set(h*o+n,h*a-i*c,h*c+i*a,0,h*a+i*c,l*a+n,l*c-i*o,0,h*c-i*a,l*c+i*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,o){return this.set(1,n,r,0,t,1,o,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){const i=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,h=r+r,l=o+o,f=a+a,d=r*h,u=r*l,A=r*f,g=o*l,p=o*f,m=a*f,x=c*h,E=c*l,M=c*f,C=n.x,v=n.y,b=n.z;return i[0]=(1-(g+m))*C,i[1]=(u+M)*C,i[2]=(A-E)*C,i[3]=0,i[4]=(u-M)*v,i[5]=(1-(d+m))*v,i[6]=(p+x)*v,i[7]=0,i[8]=(A+E)*b,i[9]=(p-x)*b,i[10]=(1-(d+g))*b,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){const i=this.elements;let r=es.set(i[0],i[1],i[2]).length();const o=es.set(i[4],i[5],i[6]).length(),a=es.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],In.copy(this);const h=1/r,l=1/o,f=1/a;return In.elements[0]*=h,In.elements[1]*=h,In.elements[2]*=h,In.elements[4]*=l,In.elements[5]*=l,In.elements[6]*=l,In.elements[8]*=f,In.elements[9]*=f,In.elements[10]*=f,e.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,i,r,o,a=ti){const c=this.elements,h=2*r/(e-t),l=2*r/(n-i),f=(e+t)/(e-t),d=(n+i)/(n-i);let u,A;if(a===ti)u=-(o+r)/(o-r),A=-2*o*r/(o-r);else if(a===Mo)u=-o/(o-r),A=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=l,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=A,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,o,a=ti){const c=this.elements,h=1/(e-t),l=1/(n-i),f=1/(o-r),d=(e+t)*h,u=(n+i)*l;let A,g;if(a===ti)A=(o+r)*f,g=-2*f;else if(a===Mo)A=r*f,g=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*l,c[9]=0,c[13]=-u,c[2]=0,c[6]=0,c[10]=g,c[14]=-A,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const es=new P,In=new $t,EA=new P(0,0,0),MA=new P(1,1,1),ui=new P,Tr=new P,fn=new P,Eh=new $t,Mh=new je;class Ve{constructor(t=0,e=0,n=0,i=Ve.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const i=t.elements,r=i[0],o=i[4],a=i[8],c=i[1],h=i[5],l=i[9],f=i[2],d=i[6],u=i[10];switch(e){case"XYZ":this._y=Math.asin(Ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ne(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ne(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,u),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ne(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-l,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-l,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Eh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Eh,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mh.setFromEuler(this),this.setFromQuaternion(Mh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ve.DEFAULT_ORDER="XYZ";class hu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vA=0;const vh=new P,ns=new je,Yn=new $t,Rr=new P,zs=new P,yA=new P,_A=new je,yh=new P(1,0,0),_h=new P(0,1,0),wh=new P(0,0,1),Ch={type:"added"},wA={type:"removed"},is={type:"childadded",child:null},Zo={type:"childremoved",child:null};class Te extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vA++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Te.DEFAULT_UP.clone();const t=new P,e=new Ve,n=new je,i=new P(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new $t},normalMatrix:{value:new jt}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Te.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.multiply(ns),this}rotateOnWorldAxis(t,e){return ns.setFromAxisAngle(t,e),this.quaternion.premultiply(ns),this}rotateX(t){return this.rotateOnAxis(yh,t)}rotateY(t){return this.rotateOnAxis(_h,t)}rotateZ(t){return this.rotateOnAxis(wh,t)}translateOnAxis(t,e){return vh.copy(t).applyQuaternion(this.quaternion),this.position.add(vh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yh,t)}translateY(t){return this.translateOnAxis(_h,t)}translateZ(t){return this.translateOnAxis(wh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Yn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);const i=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Yn.lookAt(zs,Rr,this.up):Yn.lookAt(Rr,zs,this.up),this.quaternion.setFromRotationMatrix(Yn),i&&(Yn.extractRotation(i.matrixWorld),ns.setFromRotationMatrix(Yn),this.quaternion.premultiply(ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ch),is.child=t,this.dispatchEvent(is),is.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(wA),Zo.child=t,this.dispatchEvent(Zo),Zo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Yn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Yn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Yn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ch),is.child=t,this.dispatchEvent(is),is.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,yA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,_A,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let h=0,l=c.length;h<l;h++){const f=c[h];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(t.materials,this.material[c]));i.material=a}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];i.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),h=o(t.textures),l=o(t.images),f=o(t.shapes),d=o(t.skeletons),u=o(t.animations),A=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),l.length>0&&(n.images=l),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),u.length>0&&(n.animations=u),A.length>0&&(n.nodes=A)}return n.object=i,n;function o(a){const c=[];for(const h in a){const l=a[h];delete l.metadata,c.push(l)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const i=t.children[n];this.add(i.clone())}return this}}Te.DEFAULT_UP=new P(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Sn=new P,Jn=new P,$o=new P,Kn=new P,ss=new P,rs=new P,Ih=new P,ta=new P,ea=new P,na=new P,ia=new ve,sa=new ve,ra=new ve;class Tn{constructor(t=new P,e=new P,n=new P){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Sn.subVectors(t,e),i.cross(Sn);const r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Sn.subVectors(i,e),Jn.subVectors(n,e),$o.subVectors(t,e);const o=Sn.dot(Sn),a=Sn.dot(Jn),c=Sn.dot($o),h=Jn.dot(Jn),l=Jn.dot($o),f=o*h-a*a;if(f===0)return r.set(0,0,0),null;const d=1/f,u=(h*c-a*l)*d,A=(o*l-a*c)*d;return r.set(1-u-A,A,u)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,Kn)===null?!1:Kn.x>=0&&Kn.y>=0&&Kn.x+Kn.y<=1}static getInterpolation(t,e,n,i,r,o,a,c){return this.getBarycoord(t,e,n,i,Kn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Kn.x),c.addScaledVector(o,Kn.y),c.addScaledVector(a,Kn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,o){return ia.setScalar(0),sa.setScalar(0),ra.setScalar(0),ia.fromBufferAttribute(t,e),sa.fromBufferAttribute(t,n),ra.fromBufferAttribute(t,i),o.setScalar(0),o.addScaledVector(ia,r.x),o.addScaledVector(sa,r.y),o.addScaledVector(ra,r.z),o}static isFrontFacing(t,e,n,i){return Sn.subVectors(n,e),Jn.subVectors(t,e),Sn.cross(Jn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Sn.subVectors(this.c,this.b),Jn.subVectors(this.a,this.b),Sn.cross(Jn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Tn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Tn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return Tn.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return Tn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Tn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,i=this.b,r=this.c;let o,a;ss.subVectors(i,n),rs.subVectors(r,n),ta.subVectors(t,n);const c=ss.dot(ta),h=rs.dot(ta);if(c<=0&&h<=0)return e.copy(n);ea.subVectors(t,i);const l=ss.dot(ea),f=rs.dot(ea);if(l>=0&&f<=l)return e.copy(i);const d=c*f-l*h;if(d<=0&&c>=0&&l<=0)return o=c/(c-l),e.copy(n).addScaledVector(ss,o);na.subVectors(t,r);const u=ss.dot(na),A=rs.dot(na);if(A>=0&&u<=A)return e.copy(r);const g=u*h-c*A;if(g<=0&&h>=0&&A<=0)return a=h/(h-A),e.copy(n).addScaledVector(rs,a);const p=l*A-u*f;if(p<=0&&f-l>=0&&u-A>=0)return Ih.subVectors(r,i),a=(f-l)/(f-l+(u-A)),e.copy(i).addScaledVector(Ih,a);const m=1/(p+g+d);return o=g*m,a=d*m,e.copy(n).addScaledVector(ss,o).addScaledVector(rs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fi={h:0,s:0,l:0},Dr={h:0,s:0,l:0};function oa(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class Y{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Be){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ae.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Ae.workingColorSpace){if(t=Pc(t,1),e=Ne(e,0,1),n=Ne(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=oa(o,r,t+1/3),this.g=oa(o,r,t),this.b=oa(o,r,t-1/3)}return Ae.toWorkingColorSpace(this,i),this}setStyle(t,e=Be){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Be){const n=lu[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ei(t.r),this.g=ei(t.g),this.b=ei(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Be){return Ae.fromWorkingColorSpace(Je.copy(this),t),Math.round(Ne(Je.r*255,0,255))*65536+Math.round(Ne(Je.g*255,0,255))*256+Math.round(Ne(Je.b*255,0,255))}getHexString(t=Be){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.fromWorkingColorSpace(Je.copy(this),e);const n=Je.r,i=Je.g,r=Je.b,o=Math.max(n,i,r),a=Math.min(n,i,r);let c,h;const l=(a+o)/2;if(a===o)c=0,h=0;else{const f=o-a;switch(h=l<=.5?f/(o+a):f/(2-o-a),o){case n:c=(i-r)/f+(i<r?6:0);break;case i:c=(r-n)/f+2;break;case r:c=(n-i)/f+4;break}c/=6}return t.h=c,t.s=h,t.l=l,t}getRGB(t,e=Ae.workingColorSpace){return Ae.fromWorkingColorSpace(Je.copy(this),e),t.r=Je.r,t.g=Je.g,t.b=Je.b,t}getStyle(t=Be){Ae.fromWorkingColorSpace(Je.copy(this),t);const e=Je.r,n=Je.g,i=Je.b;return t!==Be?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(fi),this.setHSL(fi.h+t,fi.s+e,fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(fi),t.getHSL(Dr);const n=ir(fi.h,Dr.h,e),i=ir(fi.s,Dr.s,e),r=ir(fi.l,Dr.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Je=new Y;Y.NAMES=lu;let CA=0;class si extends Ds{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:CA++}),this.uuid=Wi(),this.name="",this.blending=xs,this.side=yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=za,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=ws,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ch,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ki,this.stencilZFail=Ki,this.stencilZPass=Ki,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==xs&&(n.blending=this.blending),this.side!==yi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ka&&(n.blendSrc=this.blendSrc),this.blendDst!==za&&(n.blendDst=this.blendDst),this.blendEquation!==Ui&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ws&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ch&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ki&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ki&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ki&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=i(t.textures),o=i(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ke extends si{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Y(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const De=new P,Lr=new At;class oe{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=hh,this.updateRanges=[],this.gpuType=an,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Lr.fromBufferAttribute(this,e),Lr.applyMatrix3(t),this.setXY(e,Lr.x,Lr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix3(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyMatrix4(t),this.setXYZ(e,De.x,De.y,De.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.applyNormalMatrix(t),this.setXYZ(e,De.x,De.y,De.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)De.fromBufferAttribute(this,e),De.transformDirection(t),this.setXYZ(e,De.x,De.y,De.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ps(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=tn(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ps(e,this.array)),e}setX(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ps(e,this.array)),e}setY(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ps(e,this.array)),e}setZ(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ps(e,this.array)),e}setW(t,e){return this.normalized&&(e=tn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=tn(e,this.array),n=tn(n,this.array),i=tn(i,this.array),r=tn(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==hh&&(t.usage=this.usage),t}}class uu extends oe{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class fu extends oe{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Ht extends oe{constructor(t,e,n){super(new Float32Array(t),e,n)}}let IA=0;const Mn=new $t,aa=new Te,os=new P,An=new qi,Os=new qi,Fe=new P;class se extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:IA++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ou(t)?fu:uu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Mn.makeRotationFromQuaternion(t),this.applyMatrix4(Mn),this}rotateX(t){return Mn.makeRotationX(t),this.applyMatrix4(Mn),this}rotateY(t){return Mn.makeRotationY(t),this.applyMatrix4(Mn),this}rotateZ(t){return Mn.makeRotationZ(t),this.applyMatrix4(Mn),this}translate(t,e,n){return Mn.makeTranslation(t,e,n),this.applyMatrix4(Mn),this}scale(t,e,n){return Mn.makeScale(t,e,n),this.applyMatrix4(Mn),this}lookAt(t){return aa.lookAt(t),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let i=0,r=t.length;i<r;i++){const o=t[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(n,3))}else{for(let n=0,i=e.count;n<i;n++){const r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){const r=e[n];An.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,An.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,An.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(An.min),this.boundingBox.expandByPoint(An.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){const n=this.boundingSphere.center;if(An.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Os.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(An.min,Os.min),An.expandByPoint(Fe),Fe.addVectors(An.max,Os.max),An.expandByPoint(Fe)):(An.expandByPoint(Os.min),An.expandByPoint(Os.max))}An.getCenter(n);let i=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let h=0,l=a.count;h<l;h++)Fe.fromBufferAttribute(a,h),c&&(os.fromBufferAttribute(t,h),Fe.add(os)),i=Math.max(i,n.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oe(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let I=0;I<n.count;I++)a[I]=new P,c[I]=new P;const h=new P,l=new P,f=new P,d=new At,u=new At,A=new At,g=new P,p=new P;function m(I,_,y){h.fromBufferAttribute(n,I),l.fromBufferAttribute(n,_),f.fromBufferAttribute(n,y),d.fromBufferAttribute(r,I),u.fromBufferAttribute(r,_),A.fromBufferAttribute(r,y),l.sub(h),f.sub(h),u.sub(d),A.sub(d);const T=1/(u.x*A.y-A.x*u.y);isFinite(T)&&(g.copy(l).multiplyScalar(A.y).addScaledVector(f,-u.y).multiplyScalar(T),p.copy(f).multiplyScalar(u.x).addScaledVector(l,-A.x).multiplyScalar(T),a[I].add(g),a[_].add(g),a[y].add(g),c[I].add(p),c[_].add(p),c[y].add(p))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let I=0,_=x.length;I<_;++I){const y=x[I],T=y.start,S=y.count;for(let w=T,F=T+S;w<F;w+=3)m(t.getX(w+0),t.getX(w+1),t.getX(w+2))}const E=new P,M=new P,C=new P,v=new P;function b(I){C.fromBufferAttribute(i,I),v.copy(C);const _=a[I];E.copy(_),E.sub(C.multiplyScalar(C.dot(_))).normalize(),M.crossVectors(v,_);const T=M.dot(c[I])<0?-1:1;o.setXYZW(I,E.x,E.y,E.z,T)}for(let I=0,_=x.length;I<_;++I){const y=x[I],T=y.start,S=y.count;for(let w=T,F=T+S;w<F;w+=3)b(t.getX(w+0)),b(t.getX(w+1)),b(t.getX(w+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new oe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,u=n.count;d<u;d++)n.setXYZ(d,0,0,0);const i=new P,r=new P,o=new P,a=new P,c=new P,h=new P,l=new P,f=new P;if(t)for(let d=0,u=t.count;d<u;d+=3){const A=t.getX(d+0),g=t.getX(d+1),p=t.getX(d+2);i.fromBufferAttribute(e,A),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),l.subVectors(o,r),f.subVectors(i,r),l.cross(f),a.fromBufferAttribute(n,A),c.fromBufferAttribute(n,g),h.fromBufferAttribute(n,p),a.add(l),c.add(l),h.add(l),n.setXYZ(A,a.x,a.y,a.z),n.setXYZ(g,c.x,c.y,c.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let d=0,u=e.count;d<u;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),l.subVectors(o,r),f.subVectors(i,r),l.cross(f),n.setXYZ(d+0,l.x,l.y,l.z),n.setXYZ(d+1,l.x,l.y,l.z),n.setXYZ(d+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){const h=a.array,l=a.itemSize,f=a.normalized,d=new h.constructor(c.length*l);let u=0,A=0;for(let g=0,p=c.length;g<p;g++){a.isInterleavedBufferAttribute?u=c[g]*a.data.stride+a.offset:u=c[g]*l;for(let m=0;m<l;m++)d[A++]=h[u++]}return new oe(d,l,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new se,n=this.index.array,i=this.attributes;for(const a in i){const c=i[a],h=t(c,n);e.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const c=[],h=r[a];for(let l=0,f=h.length;l<f;l++){const d=h[l],u=t(d,n);c.push(u)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const c in n){const h=n[c];t.data.attributes[c]=h.toJSON(t.data)}const i={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],l=[];for(let f=0,d=h.length;f<d;f++){const u=h[f];l.push(u.toJSON(t.data))}l.length>0&&(i[c]=l,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const i=t.attributes;for(const h in i){const l=i[h];this.setAttribute(h,l.clone(e))}const r=t.morphAttributes;for(const h in r){const l=[],f=r[h];for(let d=0,u=f.length;d<u;d++)l.push(f[d].clone(e));this.morphAttributes[h]=l}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let h=0,l=o.length;h<l;h++){const f=o[h];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Sh=new $t,Ii=new Fc,Pr=new Xi,bh=new P,Ur=new P,Fr=new P,Qr=new P,ca=new P,Nr=new P,Bh=new P,kr=new P;class Nt extends Te{constructor(t=new se,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(i,t);const a=this.morphTargetInfluences;if(r&&a){Nr.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const l=a[c],f=r[c];l!==0&&(ca.fromBufferAttribute(f,t),o?Nr.addScaledVector(ca,l):Nr.addScaledVector(ca.sub(e),l))}e.add(Nr)}return e}raycast(t,e){const n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pr.copy(n.boundingSphere),Pr.applyMatrix4(r),Ii.copy(t.ray).recast(t.near),!(Pr.containsPoint(Ii.origin)===!1&&(Ii.intersectSphere(Pr,bh)===null||Ii.origin.distanceToSquared(bh)>(t.far-t.near)**2))&&(Sh.copy(r).invert(),Ii.copy(t.ray).applyMatrix4(Sh),!(n.boundingBox!==null&&Ii.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ii)))}_computeIntersections(t,e,n){let i;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,l=r.attributes.uv1,f=r.attributes.normal,d=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let A=0,g=d.length;A<g;A++){const p=d[A],m=o[p.materialIndex],x=Math.max(p.start,u.start),E=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let M=x,C=E;M<C;M+=3){const v=a.getX(M),b=a.getX(M+1),I=a.getX(M+2);i=zr(this,m,t,n,h,l,f,v,b,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const A=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let p=A,m=g;p<m;p+=3){const x=a.getX(p),E=a.getX(p+1),M=a.getX(p+2);i=zr(this,o,t,n,h,l,f,x,E,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(o))for(let A=0,g=d.length;A<g;A++){const p=d[A],m=o[p.materialIndex],x=Math.max(p.start,u.start),E=Math.min(c.count,Math.min(p.start+p.count,u.start+u.count));for(let M=x,C=E;M<C;M+=3){const v=M,b=M+1,I=M+2;i=zr(this,m,t,n,h,l,f,v,b,I),i&&(i.faceIndex=Math.floor(M/3),i.face.materialIndex=p.materialIndex,e.push(i))}}else{const A=Math.max(0,u.start),g=Math.min(c.count,u.start+u.count);for(let p=A,m=g;p<m;p+=3){const x=p,E=p+1,M=p+2;i=zr(this,o,t,n,h,l,f,x,E,M),i&&(i.faceIndex=Math.floor(p/3),e.push(i))}}}}function SA(s,t,e,n,i,r,o,a){let c;if(t.side===Ke?c=n.intersectTriangle(o,r,i,!0,a):c=n.intersectTriangle(i,r,o,t.side===yi,a),c===null)return null;kr.copy(a),kr.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(kr);return h<e.near||h>e.far?null:{distance:h,point:kr.clone(),object:s}}function zr(s,t,e,n,i,r,o,a,c,h){s.getVertexPosition(a,Ur),s.getVertexPosition(c,Fr),s.getVertexPosition(h,Qr);const l=SA(s,t,e,n,Ur,Fr,Qr,Bh);if(l){const f=new P;Tn.getBarycoord(Bh,Ur,Fr,Qr,f),i&&(l.uv=Tn.getInterpolatedAttribute(i,a,c,h,f,new At)),r&&(l.uv1=Tn.getInterpolatedAttribute(r,a,c,h,f,new At)),o&&(l.normal=Tn.getInterpolatedAttribute(o,a,c,h,f,new P),l.normal.dot(n.direction)>0&&l.normal.multiplyScalar(-1));const d={a,b:c,c:h,normal:new P,materialIndex:0};Tn.getNormal(Ur,Fr,Qr,d.normal),l.face=d,l.barycoord=f}return l}class te extends se{constructor(t=1,e=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};const a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);const c=[],h=[],l=[],f=[];let d=0,u=0;A("z","y","x",-1,-1,n,e,t,o,r,0),A("z","y","x",1,-1,n,e,-t,o,r,1),A("x","z","y",1,1,t,n,e,i,o,2),A("x","z","y",1,-1,t,n,-e,i,o,3),A("x","y","z",1,-1,t,e,n,i,r,4),A("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new Ht(h,3)),this.setAttribute("normal",new Ht(l,3)),this.setAttribute("uv",new Ht(f,2));function A(g,p,m,x,E,M,C,v,b,I,_){const y=M/b,T=C/I,S=M/2,w=C/2,F=v/2,N=b+1,U=I+1;let k=0,Q=0;const q=new P;for(let j=0;j<U;j++){const Z=j*T-w;for(let J=0;J<N;J++){const rt=J*y-S;q[g]=rt*x,q[p]=Z*E,q[m]=F,h.push(q.x,q.y,q.z),q[g]=0,q[p]=0,q[m]=v>0?1:-1,l.push(q.x,q.y,q.z),f.push(J/b),f.push(1-j/I),k+=1}}for(let j=0;j<I;j++)for(let Z=0;Z<b;Z++){const J=d+Z+N*j,rt=d+Z+N*(j+1),V=d+(Z+1)+N*(j+1),st=d+(Z+1)+N*j;c.push(J,rt,st),c.push(rt,V,st),Q+=6}a.addGroup(u,Q,_),u+=Q,d+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new te(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ts(s){const t={};for(const e in s){t[e]={};for(const n in s[e]){const i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function en(s){const t={};for(let e=0;e<s.length;e++){const n=Ts(s[e]);for(const i in n)t[i]=n[i]}return t}function bA(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Au(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const BA={clone:Ts,merge:en};var TA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,RA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Gn extends si{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=TA,this.fragmentShader=RA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ts(t.uniforms),this.uniformsGroups=bA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?e.uniforms[i]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[i]={type:"m4",value:o.toArray()}:e.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class du extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ai=new P,Th=new At,Rh=new At;class hn extends du{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Bs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(nr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(nr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ai.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z),Ai.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ai.x,Ai.y).multiplyScalar(-t/Ai.z)}getViewSize(t,e){return this.getViewBounds(t,Th,Rh),e.subVectors(Rh,Th)}setViewOffset(t,e,n,i,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(nr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*i/c,e-=o.offsetY*n/h,i*=o.width/c,n*=o.height/h}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const as=-90,cs=1;class DA extends Te{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new hn(as,cs,t,e);i.layers=this.layers,this.add(i);const r=new hn(as,cs,t,e);r.layers=this.layers,this.add(r);const o=new hn(as,cs,t,e);o.layers=this.layers,this.add(o);const a=new hn(as,cs,t,e);a.layers=this.layers,this.add(a);const c=new hn(as,cs,t,e);c.layers=this.layers,this.add(c);const h=new hn(as,cs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,i,r,o,a,c]=e;for(const h of e)this.remove(h);if(t===ti)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Mo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,h,l]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),A=t.xr.enabled;t.xr.enabled=!1;const g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,o),t.setRenderTarget(n,2,i),t.render(e,a),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,h),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,i),t.render(e,l),t.setRenderTarget(f,d,u),t.xr.enabled=A,n.texture.needsPMREMUpdate=!0}}class pu extends He{constructor(t,e,n,i,r,o,a,c,h,l){t=t!==void 0?t:[],e=e!==void 0?e:Ni,super(t,e,n,i,r,o,a,c,h,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class LA extends zi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new pu(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new te(5,5,5),r=new Gn({name:"CubemapFromEquirect",uniforms:Ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:Ei});r.uniforms.tEquirect.value=e;const o=new Nt(i,r),a=e.minFilter;return e.minFilter===zn&&(e.minFilter=mn),new DA(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,i){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,i);t.setRenderTarget(r)}}const ha=new P,PA=new P,UA=new jt;class Li{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const i=ha.subVectors(n,e).cross(PA.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ha),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||UA.getNormalMatrix(t),i=this.coplanarPoint(ha).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Si=new Xi,Or=new P;class Qc{constructor(t=new Li,e=new Li,n=new Li,i=new Li,r=new Li,o=new Li){this.planes=[t,e,n,i,r,o]}set(t,e,n,i,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ti){const n=this.planes,i=t.elements,r=i[0],o=i[1],a=i[2],c=i[3],h=i[4],l=i[5],f=i[6],d=i[7],u=i[8],A=i[9],g=i[10],p=i[11],m=i[12],x=i[13],E=i[14],M=i[15];if(n[0].setComponents(c-r,d-h,p-u,M-m).normalize(),n[1].setComponents(c+r,d+h,p+u,M+m).normalize(),n[2].setComponents(c+o,d+l,p+A,M+x).normalize(),n[3].setComponents(c-o,d-l,p-A,M-x).normalize(),n[4].setComponents(c-a,d-f,p-g,M-E).normalize(),e===ti)n[5].setComponents(c+a,d+f,p+g,M+E).normalize();else if(e===Mo)n[5].setComponents(a,f,g,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){const e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const i=e[n];if(Or.x=i.normal.x>0?t.max.x:t.min.x,Or.y=i.normal.y>0?t.max.y:t.min.y,Or.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mu(){let s=null,t=!1,e=null,n=null;function i(r,o){e(r,o),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function FA(s){const t=new WeakMap;function e(a,c){const h=a.array,l=a.usage,f=h.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,h,l),a.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?u=s.HALF_FLOAT:u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,h){const l=c.array,f=c.updateRanges;if(s.bindBuffer(h,a),f.length===0)s.bufferSubData(h,0,l);else{f.sort((u,A)=>u.start-A.start);let d=0;for(let u=1;u<f.length;u++){const A=f[d],g=f[u];g.start<=A.start+A.count+1?A.count=Math.max(A.count,g.start+g.count-A.start):(++d,f[d]=g)}f.length=d+1;for(let u=0,A=f.length;u<A;u++){const g=f[u];s.bufferSubData(h,g.start*l.BYTES_PER_ELEMENT,l,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(s.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const l=t.get(a);(!l||l.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=t.get(a);if(h===void 0)t.set(a,e(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:i,remove:r,update:o}}class Ze extends se{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};const r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(i),h=a+1,l=c+1,f=t/a,d=e/c,u=[],A=[],g=[],p=[];for(let m=0;m<l;m++){const x=m*d-o;for(let E=0;E<h;E++){const M=E*f-r;A.push(M,-x,0),g.push(0,0,1),p.push(E/a),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<a;x++){const E=x+h*m,M=x+h*(m+1),C=x+1+h*(m+1),v=x+1+h*m;u.push(E,M,v),u.push(M,C,v)}this.setIndex(u),this.setAttribute("position",new Ht(A,3)),this.setAttribute("normal",new Ht(g,3)),this.setAttribute("uv",new Ht(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ze(t.width,t.height,t.widthSegments,t.heightSegments)}}var QA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,NA=`#ifdef USE_ALPHAHASH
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
#endif`,kA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,OA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,GA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,HA=`#ifdef USE_AOMAP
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
#endif`,VA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,WA=`#ifdef USE_BATCHING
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
#endif`,qA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,XA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,YA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,JA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,KA=`#ifdef USE_IRIDESCENCE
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
#endif`,jA=`#ifdef USE_BUMPMAP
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
#endif`,ZA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,$A=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,td=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ed=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,id=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,od=`#define PI 3.141592653589793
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
} // validated`,ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cd=`vec3 transformedNormal = objectNormal;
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
#endif`,hd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ld=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ud=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ad="gl_FragColor = linearToOutputTexel( gl_FragColor );",dd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pd=`#ifdef USE_ENVMAP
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
#endif`,md=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gd=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ed=`#ifdef USE_ENVMAP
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
#endif`,Md=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_d=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wd=`#ifdef USE_GRADIENTMAP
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
}`,Cd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Id=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bd=`uniform bool receiveShadow;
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
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Td=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ld=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pd=`PhysicalMaterial material;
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
#endif`,Ud=`struct PhysicalMaterial {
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
}`,Fd=`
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
#endif`,Qd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Nd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Od=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Wd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qd=`#if defined( USE_POINTS_UV )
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
#endif`,Xd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Yd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zd=`#ifdef USE_MORPHTARGETS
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
#endif`,$d=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ap=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,pp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,mp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vp=`float getShadowMask() {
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
}`,yp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_p=`#ifdef USE_SKINNING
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
#endif`,wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cp=`#ifdef USE_SKINNING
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
#endif`,Ip=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Bp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tp=`#ifdef USE_TRANSMISSION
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
#endif`,Rp=`#ifdef USE_TRANSMISSION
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Up=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qp=`uniform sampler2D t2D;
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,zp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gp=`#include <common>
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
}`,Hp=`#if DEPTH_PACKING == 3200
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
}`,Vp=`#define DISTANCE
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
}`,Wp=`#define DISTANCE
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
}`,qp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,jp=`uniform vec3 diffuse;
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
}`,Zp=`#define LAMBERT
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
}`,$p=`#define LAMBERT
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
}`,t0=`#define MATCAP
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
}`,e0=`#define MATCAP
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
}`,n0=`#define NORMAL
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
}`,i0=`#define NORMAL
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
}`,s0=`#define PHONG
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
}`,r0=`#define PHONG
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
}`,o0=`#define STANDARD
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
}`,a0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,h0=`#define TOON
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
}`,l0=`uniform float size;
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
}`,u0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,A0=`uniform vec3 color;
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
}`,d0=`uniform float rotation;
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
}`,p0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:QA,alphahash_pars_fragment:NA,alphamap_fragment:kA,alphamap_pars_fragment:zA,alphatest_fragment:OA,alphatest_pars_fragment:GA,aomap_fragment:HA,aomap_pars_fragment:VA,batching_pars_vertex:WA,batching_vertex:qA,begin_vertex:XA,beginnormal_vertex:YA,bsdfs:JA,iridescence_fragment:KA,bumpmap_pars_fragment:jA,clipping_planes_fragment:ZA,clipping_planes_pars_fragment:$A,clipping_planes_pars_vertex:td,clipping_planes_vertex:ed,color_fragment:nd,color_pars_fragment:id,color_pars_vertex:sd,color_vertex:rd,common:od,cube_uv_reflection_fragment:ad,defaultnormal_vertex:cd,displacementmap_pars_vertex:hd,displacementmap_vertex:ld,emissivemap_fragment:ud,emissivemap_pars_fragment:fd,colorspace_fragment:Ad,colorspace_pars_fragment:dd,envmap_fragment:pd,envmap_common_pars_fragment:md,envmap_pars_fragment:gd,envmap_pars_vertex:xd,envmap_physical_pars_fragment:Bd,envmap_vertex:Ed,fog_vertex:Md,fog_pars_vertex:vd,fog_fragment:yd,fog_pars_fragment:_d,gradientmap_pars_fragment:wd,lightmap_pars_fragment:Cd,lights_lambert_fragment:Id,lights_lambert_pars_fragment:Sd,lights_pars_begin:bd,lights_toon_fragment:Td,lights_toon_pars_fragment:Rd,lights_phong_fragment:Dd,lights_phong_pars_fragment:Ld,lights_physical_fragment:Pd,lights_physical_pars_fragment:Ud,lights_fragment_begin:Fd,lights_fragment_maps:Qd,lights_fragment_end:Nd,logdepthbuf_fragment:kd,logdepthbuf_pars_fragment:zd,logdepthbuf_pars_vertex:Od,logdepthbuf_vertex:Gd,map_fragment:Hd,map_pars_fragment:Vd,map_particle_fragment:Wd,map_particle_pars_fragment:qd,metalnessmap_fragment:Xd,metalnessmap_pars_fragment:Yd,morphinstance_vertex:Jd,morphcolor_vertex:Kd,morphnormal_vertex:jd,morphtarget_pars_vertex:Zd,morphtarget_vertex:$d,normal_fragment_begin:tp,normal_fragment_maps:ep,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:cp,iridescence_pars_fragment:hp,opaque_fragment:lp,packing:up,premultiplied_alpha_fragment:fp,project_vertex:Ap,dithering_fragment:dp,dithering_pars_fragment:pp,roughnessmap_fragment:mp,roughnessmap_pars_fragment:gp,shadowmap_pars_fragment:xp,shadowmap_pars_vertex:Ep,shadowmap_vertex:Mp,shadowmask_pars_fragment:vp,skinbase_vertex:yp,skinning_pars_vertex:_p,skinning_vertex:wp,skinnormal_vertex:Cp,specularmap_fragment:Ip,specularmap_pars_fragment:Sp,tonemapping_fragment:bp,tonemapping_pars_fragment:Bp,transmission_fragment:Tp,transmission_pars_fragment:Rp,uv_pars_fragment:Dp,uv_pars_vertex:Lp,uv_vertex:Pp,worldpos_vertex:Up,background_vert:Fp,background_frag:Qp,backgroundCube_vert:Np,backgroundCube_frag:kp,cube_vert:zp,cube_frag:Op,depth_vert:Gp,depth_frag:Hp,distanceRGBA_vert:Vp,distanceRGBA_frag:Wp,equirect_vert:qp,equirect_frag:Xp,linedashed_vert:Yp,linedashed_frag:Jp,meshbasic_vert:Kp,meshbasic_frag:jp,meshlambert_vert:Zp,meshlambert_frag:$p,meshmatcap_vert:t0,meshmatcap_frag:e0,meshnormal_vert:n0,meshnormal_frag:i0,meshphong_vert:s0,meshphong_frag:r0,meshphysical_vert:o0,meshphysical_frag:a0,meshtoon_vert:c0,meshtoon_frag:h0,points_vert:l0,points_frag:u0,shadow_vert:f0,shadow_frag:A0,sprite_vert:d0,sprite_frag:p0},Ct={common:{diffuse:{value:new Y(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Y(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Y(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Qn={basic:{uniforms:en([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:en([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Y(0)}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:en([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:en([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:en([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Y(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:en([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:en([Ct.points,Ct.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:en([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:en([Ct.common,Ct.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:en([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:en([Ct.sprite,Ct.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distanceRGBA:{uniforms:en([Ct.common,Ct.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distanceRGBA_vert,fragmentShader:Zt.distanceRGBA_frag},shadow:{uniforms:en([Ct.lights,Ct.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Qn.physical={uniforms:en([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};const Gr={r:0,b:0,g:0},bi=new Ve,m0=new $t;function g0(s,t,e,n,i,r,o){const a=new Y(0);let c=r===!0?0:1,h,l,f=null,d=0,u=null;function A(x){let E=x.isScene===!0?x.background:null;return E&&E.isTexture&&(E=(x.backgroundBlurriness>0?e:t).get(E)),E}function g(x){let E=!1;const M=A(x);M===null?m(a,c):M&&M.isColor&&(m(M,1),E=!0);const C=s.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,o):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||E)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function p(x,E){const M=A(E);M&&(M.isCubeTexture||M.mapping===Lo)?(l===void 0&&(l=new Nt(new te(1,1,1),new Gn({name:"BackgroundCubeMaterial",uniforms:Ts(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(C,v,b){this.matrixWorld.copyPosition(b.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),bi.copy(E.backgroundRotation),bi.x*=-1,bi.y*=-1,bi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(bi.y*=-1,bi.z*=-1),l.material.uniforms.envMap.value=M,l.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=E.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(bi)),l.material.toneMapped=Ae.getTransfer(M.colorSpace)!==Ee,(f!==M||d!==M.version||u!==s.toneMapping)&&(l.material.needsUpdate=!0,f=M,d=M.version,u=s.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Nt(new Ze(2,2),new Gn({name:"BackgroundMaterial",uniforms:Ts(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:yi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=E.backgroundIntensity,h.material.toneMapped=Ae.getTransfer(M.colorSpace)!==Ee,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||u!==s.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,u=s.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function m(x,E){x.getRGB(Gr,Au(s)),n.buffers.color.setClear(Gr.r,Gr.g,Gr.b,E,o)}return{getClearColor:function(){return a},setClearColor:function(x,E=1){a.set(x),c=E,m(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(x){c=x,m(a,c)},render:g,addToRenderList:p}}function x0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null);let r=i,o=!1;function a(y,T,S,w,F){let N=!1;const U=f(w,S,T);r!==U&&(r=U,h(r.object)),N=u(y,w,S,F),N&&A(y,w,S,F),F!==null&&t.update(F,s.ELEMENT_ARRAY_BUFFER),(N||o)&&(o=!1,M(y,T,S,w),F!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function c(){return s.createVertexArray()}function h(y){return s.bindVertexArray(y)}function l(y){return s.deleteVertexArray(y)}function f(y,T,S){const w=S.wireframe===!0;let F=n[y.id];F===void 0&&(F={},n[y.id]=F);let N=F[T.id];N===void 0&&(N={},F[T.id]=N);let U=N[w];return U===void 0&&(U=d(c()),N[w]=U),U}function d(y){const T=[],S=[],w=[];for(let F=0;F<e;F++)T[F]=0,S[F]=0,w[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:S,attributeDivisors:w,object:y,attributes:{},index:null}}function u(y,T,S,w){const F=r.attributes,N=T.attributes;let U=0;const k=S.getAttributes();for(const Q in k)if(k[Q].location>=0){const j=F[Q];let Z=N[Q];if(Z===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(Z=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(Z=y.instanceColor)),j===void 0||j.attribute!==Z||Z&&j.data!==Z.data)return!0;U++}return r.attributesNum!==U||r.index!==w}function A(y,T,S,w){const F={},N=T.attributes;let U=0;const k=S.getAttributes();for(const Q in k)if(k[Q].location>=0){let j=N[Q];j===void 0&&(Q==="instanceMatrix"&&y.instanceMatrix&&(j=y.instanceMatrix),Q==="instanceColor"&&y.instanceColor&&(j=y.instanceColor));const Z={};Z.attribute=j,j&&j.data&&(Z.data=j.data),F[Q]=Z,U++}r.attributes=F,r.attributesNum=U,r.index=w}function g(){const y=r.newAttributes;for(let T=0,S=y.length;T<S;T++)y[T]=0}function p(y){m(y,0)}function m(y,T){const S=r.newAttributes,w=r.enabledAttributes,F=r.attributeDivisors;S[y]=1,w[y]===0&&(s.enableVertexAttribArray(y),w[y]=1),F[y]!==T&&(s.vertexAttribDivisor(y,T),F[y]=T)}function x(){const y=r.newAttributes,T=r.enabledAttributes;for(let S=0,w=T.length;S<w;S++)T[S]!==y[S]&&(s.disableVertexAttribArray(S),T[S]=0)}function E(y,T,S,w,F,N,U){U===!0?s.vertexAttribIPointer(y,T,S,F,N):s.vertexAttribPointer(y,T,S,w,F,N)}function M(y,T,S,w){g();const F=w.attributes,N=S.getAttributes(),U=T.defaultAttributeValues;for(const k in N){const Q=N[k];if(Q.location>=0){let q=F[k];if(q===void 0&&(k==="instanceMatrix"&&y.instanceMatrix&&(q=y.instanceMatrix),k==="instanceColor"&&y.instanceColor&&(q=y.instanceColor)),q!==void 0){const j=q.normalized,Z=q.itemSize,J=t.get(q);if(J===void 0)continue;const rt=J.buffer,V=J.type,st=J.bytesPerElement,ut=V===s.INT||V===s.UNSIGNED_INT||q.gpuType===bc;if(q.isInterleavedBufferAttribute){const ht=q.data,tt=ht.stride,xt=q.offset;if(ht.isInstancedInterleavedBuffer){for(let Mt=0;Mt<Q.locationSize;Mt++)m(Q.location+Mt,ht.meshPerAttribute);y.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=ht.meshPerAttribute*ht.count)}else for(let Mt=0;Mt<Q.locationSize;Mt++)p(Q.location+Mt);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let Mt=0;Mt<Q.locationSize;Mt++)E(Q.location+Mt,Z/Q.locationSize,V,j,tt*st,(xt+Z/Q.locationSize*Mt)*st,ut)}else{if(q.isInstancedBufferAttribute){for(let ht=0;ht<Q.locationSize;ht++)m(Q.location+ht,q.meshPerAttribute);y.isInstancedMesh!==!0&&w._maxInstanceCount===void 0&&(w._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let ht=0;ht<Q.locationSize;ht++)p(Q.location+ht);s.bindBuffer(s.ARRAY_BUFFER,rt);for(let ht=0;ht<Q.locationSize;ht++)E(Q.location+ht,Z/Q.locationSize,V,j,Z*st,Z/Q.locationSize*ht*st,ut)}}else if(U!==void 0){const j=U[k];if(j!==void 0)switch(j.length){case 2:s.vertexAttrib2fv(Q.location,j);break;case 3:s.vertexAttrib3fv(Q.location,j);break;case 4:s.vertexAttrib4fv(Q.location,j);break;default:s.vertexAttrib1fv(Q.location,j)}}}}x()}function C(){I();for(const y in n){const T=n[y];for(const S in T){const w=T[S];for(const F in w)l(w[F].object),delete w[F];delete T[S]}delete n[y]}}function v(y){if(n[y.id]===void 0)return;const T=n[y.id];for(const S in T){const w=T[S];for(const F in w)l(w[F].object),delete w[F];delete T[S]}delete n[y.id]}function b(y){for(const T in n){const S=n[T];if(S[y.id]===void 0)continue;const w=S[y.id];for(const F in w)l(w[F].object),delete w[F];delete S[y.id]}}function I(){_(),o=!0,r!==i&&(r=i,h(r.object))}function _(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:I,resetDefaultState:_,dispose:C,releaseStatesOfGeometry:v,releaseStatesOfProgram:b,initAttributes:g,enableAttribute:p,disableUnusedAttributes:x}}function E0(s,t,e){let n;function i(h){n=h}function r(h,l){s.drawArrays(n,h,l),e.update(l,n,1)}function o(h,l,f){f!==0&&(s.drawArraysInstanced(n,h,l,f),e.update(l,n,f))}function a(h,l,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,l,0,f);let u=0;for(let A=0;A<f;A++)u+=l[A];e.update(u,n,1)}function c(h,l,f,d){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let A=0;A<h.length;A++)o(h[A],l[A],d[A]);else{u.multiDrawArraysInstancedWEBGL(n,h,0,l,0,d,0,f);let A=0;for(let g=0;g<f;g++)A+=l[g]*d[g];e.update(A,n,1)}}this.setMode=i,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function M0(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const b=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==Ge&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const I=b===Rn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(b!==Qe&&n.convert(b)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==an&&!I)}function c(b){if(b==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp";const l=c(h);l!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",l,"instead."),h=l);const f=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),u=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),x=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),E=s.getParameter(s.MAX_VARYING_VECTORS),M=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=A>0,v=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:f,reverseDepthBuffer:d,maxTextures:u,maxVertexTextures:A,maxTextureSize:g,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:E,maxFragmentUniforms:M,vertexTextures:C,maxSamples:v}}function v0(s){const t=this;let e=null,n=0,i=!1,r=!1;const o=new Li,a=new jt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const u=f.length!==0||d||n!==0||i;return i=d,n=f.length,u},this.beginShadows=function(){r=!0,l(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=l(f,d,0)},this.setState=function(f,d,u){const A=f.clippingPlanes,g=f.clipIntersection,p=f.clipShadows,m=s.get(f);if(!i||A===null||A.length===0||r&&!p)r?l(null):h();else{const x=r?0:n,E=x*4;let M=m.clippingState||null;c.value=M,M=l(A,d,E,u);for(let C=0;C!==E;++C)M[C]=e[C];m.clippingState=M,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=x}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function l(f,d,u,A){const g=f!==null?f.length:0;let p=null;if(g!==0){if(p=c.value,A!==!0||p===null){const m=u+g*4,x=d.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let E=0,M=u;E!==g;++E,M+=4)o.copy(f[E]).applyMatrix4(x,a),o.normal.toArray(p,M),p[M+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}function y0(s){let t=new WeakMap;function e(o,a){return a===Ya?o.mapping=Ni:a===Ja&&(o.mapping=Cs),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ya||a===Ja)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const h=new LA(c.height);return h.fromEquirectangularTexture(s,o),t.set(o,h),o.addEventListener("dispose",i),e(h.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class gu extends du{constructor(t=-1,e=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=i+e,c=i-e;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=l*this.view.offsetY,c=a-l*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const ms=4,Dh=[.125,.215,.35,.446,.526,.582],Fi=20,la=new gu,Lh=new Y;let ua=null,fa=0,Aa=0,da=!1;const Pi=(1+Math.sqrt(5))/2,hs=1/Pi,Ph=[new P(-Pi,hs,0),new P(Pi,hs,0),new P(-hs,0,Pi),new P(hs,0,Pi),new P(0,Pi,-hs),new P(0,Pi,hs),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)];class pc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Qh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ua,fa,Aa),this._renderer.xr.enabled=da,t.scissorTest=!1,Hr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ni||t.mapping===Cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ua=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),da=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:Rn,format:Ge,colorSpace:Vi,depthBuffer:!1},i=Uh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uh(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_0(r)),this._blurMaterial=w0(r,t,e)}return i}_compileMaterial(t){const e=new Nt(this._lodPlanes[0],t);this._renderer.compile(e,la)}_sceneToCubeUV(t,e,n,i){const a=new hn(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],l=this._renderer,f=l.autoClear,d=l.toneMapping;l.getClearColor(Lh),l.toneMapping=Mi,l.autoClear=!1;const u=new ke({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),A=new Nt(new te,u);let g=!1;const p=t.background;p?p.isColor&&(u.color.copy(p),t.background=null,g=!0):(u.color.copy(Lh),g=!0);for(let m=0;m<6;m++){const x=m%3;x===0?(a.up.set(0,c[m],0),a.lookAt(h[m],0,0)):x===1?(a.up.set(0,0,c[m]),a.lookAt(0,h[m],0)):(a.up.set(0,c[m],0),a.lookAt(0,0,h[m]));const E=this._cubeSize;Hr(i,x*E,m>2?E:0,E,E),l.setRenderTarget(i),g&&l.render(A,a),l.render(t,a)}A.geometry.dispose(),A.material.dispose(),l.toneMapping=d,l.autoClear=f,t.background=p}_textureToCubeUV(t,e){const n=this._renderer,i=t.mapping===Ni||t.mapping===Cs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Qh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());const r=i?this._cubemapMaterial:this._equirectMaterial,o=new Nt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;Hr(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,la)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const i=this._lodPlanes.length;for(let r=1;r<i;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Ph[(i-r-1)%Ph.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,i,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,i,"latitudinal",r),this._halfBlur(o,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,o,a){const c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const l=3,f=new Nt(this._lodPlanes[i],h),d=h.uniforms,u=this._sizeLods[n]-1,A=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*Fi-1),g=r/A,p=isFinite(r)?1+Math.floor(l*g):Fi;p>Fi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Fi}`);const m=[];let x=0;for(let b=0;b<Fi;++b){const I=b/g,_=Math.exp(-I*I/2);m.push(_),b===0?x+=_:b<p&&(x+=2*_)}for(let b=0;b<m.length;b++)m[b]=m[b]/x;d.envMap.value=t.texture,d.samples.value=p,d.weights.value=m,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:E}=this;d.dTheta.value=A,d.mipInt.value=E-n;const M=this._sizeLods[i],C=3*M*(i>E-ms?i-E+ms:0),v=4*(this._cubeSize-M);Hr(e,C,v,3*M,2*M),c.setRenderTarget(e),c.render(f,la)}}function _0(s){const t=[],e=[],n=[];let i=s;const r=s-ms+1+Dh.length;for(let o=0;o<r;o++){const a=Math.pow(2,i);e.push(a);let c=1/a;o>s-ms?c=Dh[o-s+ms-1]:o===0&&(c=0),n.push(c);const h=1/(a-2),l=-h,f=1+h,d=[l,l,f,l,f,f,l,l,f,f,l,f],u=6,A=6,g=3,p=2,m=1,x=new Float32Array(g*A*u),E=new Float32Array(p*A*u),M=new Float32Array(m*A*u);for(let v=0;v<u;v++){const b=v%3*2/3-1,I=v>2?0:-1,_=[b,I,0,b+2/3,I,0,b+2/3,I+1,0,b,I,0,b+2/3,I+1,0,b,I+1,0];x.set(_,g*A*v),E.set(d,p*A*v);const y=[v,v,v,v,v,v];M.set(y,m*A*v)}const C=new se;C.setAttribute("position",new oe(x,g)),C.setAttribute("uv",new oe(E,p)),C.setAttribute("faceIndex",new oe(M,m)),t.push(C),i>ms&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Uh(s,t,e){const n=new zi(s,t,e);return n.texture.mapping=Lo,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Hr(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function w0(s,t,e){const n=new Float32Array(Fi),i=new P(0,1,0);return new Gn({name:"SphericalGaussianBlur",defines:{n:Fi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Fh(){return new Gn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nc(),fragmentShader:`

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
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Qh(){return new Gn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ei,depthTest:!1,depthWrite:!1})}function Nc(){return`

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
	`}function C0(s){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const c=a.mapping,h=c===Ya||c===Ja,l=c===Ni||c===Cs;if(h||l){let f=t.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return e===null&&(e=new pc(s)),f=h?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return h&&u&&u.height>0||l&&u&&i(u)?(e===null&&(e=new pc(s)),f=h?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function i(a){let c=0;const h=6;for(let l=0;l<h;l++)a[l]!==void 0&&c++;return c===h}function r(a){const c=a.target;c.removeEventListener("dispose",r);const h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function I0(s){const t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const i=e(n);return i===null&&js("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function S0(s,t,e,n){const i={},r=new WeakMap;function o(f){const d=f.target;d.index!==null&&t.remove(d.index);for(const A in d.attributes)t.remove(d.attributes[A]);for(const A in d.morphAttributes){const g=d.morphAttributes[A];for(let p=0,m=g.length;p<m;p++)t.remove(g[p])}d.removeEventListener("dispose",o),delete i[d.id];const u=r.get(d);u&&(t.remove(u),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function a(f,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,e.memory.geometries++),d}function c(f){const d=f.attributes;for(const A in d)t.update(d[A],s.ARRAY_BUFFER);const u=f.morphAttributes;for(const A in u){const g=u[A];for(let p=0,m=g.length;p<m;p++)t.update(g[p],s.ARRAY_BUFFER)}}function h(f){const d=[],u=f.index,A=f.attributes.position;let g=0;if(u!==null){const x=u.array;g=u.version;for(let E=0,M=x.length;E<M;E+=3){const C=x[E+0],v=x[E+1],b=x[E+2];d.push(C,v,v,b,b,C)}}else if(A!==void 0){const x=A.array;g=A.version;for(let E=0,M=x.length/3-1;E<M;E+=3){const C=E+0,v=E+1,b=E+2;d.push(C,v,v,b,b,C)}}else return;const p=new(ou(d)?fu:uu)(d,1);p.version=g;const m=r.get(f);m&&t.remove(m),r.set(f,p)}function l(f){const d=r.get(f);if(d){const u=f.index;u!==null&&d.version<u.version&&h(f)}else h(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:l}}function b0(s,t,e){let n;function i(d){n=d}let r,o;function a(d){r=d.type,o=d.bytesPerElement}function c(d,u){s.drawElements(n,u,r,d*o),e.update(u,n,1)}function h(d,u,A){A!==0&&(s.drawElementsInstanced(n,u,r,d*o,A),e.update(u,n,A))}function l(d,u,A){if(A===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,d,0,A);let p=0;for(let m=0;m<A;m++)p+=u[m];e.update(p,n,1)}function f(d,u,A,g){if(A===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<d.length;m++)h(d[m]/o,u[m],g[m]);else{p.multiDrawElementsInstancedWEBGL(n,u,0,r,d,0,g,0,A);let m=0;for(let x=0;x<A;x++)m+=u[x]*g[x];e.update(m,n,1)}}this.setMode=i,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=l,this.renderMultiDrawInstances=f}function B0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case s.TRIANGLES:e.triangles+=a*(r/3);break;case s.LINES:e.lines+=a*(r/2);break;case s.LINE_STRIP:e.lines+=a*(r-1);break;case s.LINE_LOOP:e.lines+=a*r;break;case s.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function T0(s,t,e){const n=new WeakMap,i=new ve;function r(o,a,c){const h=o.morphTargetInfluences,l=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=l!==void 0?l.length:0;let d=n.get(a);if(d===void 0||d.count!==f){let _=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();const u=a.morphAttributes.position!==void 0,A=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let E=0;u===!0&&(E=1),A===!0&&(E=2),g===!0&&(E=3);let M=a.attributes.position.count*E,C=1;M>t.maxTextureSize&&(C=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);const v=new Float32Array(M*C*4*f),b=new Uc(v,M,C,f);b.type=an,b.needsUpdate=!0;const I=E*4;for(let y=0;y<f;y++){const T=p[y],S=m[y],w=x[y],F=M*C*4*y;for(let N=0;N<T.count;N++){const U=N*I;u===!0&&(i.fromBufferAttribute(T,N),v[F+U+0]=i.x,v[F+U+1]=i.y,v[F+U+2]=i.z,v[F+U+3]=0),A===!0&&(i.fromBufferAttribute(S,N),v[F+U+4]=i.x,v[F+U+5]=i.y,v[F+U+6]=i.z,v[F+U+7]=0),g===!0&&(i.fromBufferAttribute(w,N),v[F+U+8]=i.x,v[F+U+9]=i.y,v[F+U+10]=i.z,v[F+U+11]=w.itemSize===4?i.w:1)}}d={count:f,texture:b,size:new At(M,C)},n.set(a,d),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<h.length;g++)u+=h[g];const A=a.morphTargetsRelative?1:1-u;c.getUniforms().setValue(s,"morphTargetBaseInfluence",A),c.getUniforms().setValue(s,"morphTargetInfluences",h)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function R0(s,t,e,n){let i=new WeakMap;function r(c){const h=n.render.frame,l=c.geometry,f=t.get(c,l);if(i.get(f)!==h&&(t.update(f),i.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),i.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,h))),c.isSkinnedMesh){const d=c.skeleton;i.get(d)!==h&&(d.update(),i.set(d,h))}return f}function o(){i=new WeakMap}function a(c){const h=c.target;h.removeEventListener("dispose",a),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:o}}class xu extends He{constructor(t,e,n,i,r,o,a,c,h,l=Es){if(l!==Es&&l!==bs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&l===Es&&(n=ki),n===void 0&&l===bs&&(n=Ss),super(null,i,r,o,a,c,l,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:xn,this.minFilter=c!==void 0?c:xn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Eu=new He,Nh=new xu(1,1),Mu=new Uc,vu=new cu,yu=new pu,kh=[],zh=[],Oh=new Float32Array(16),Gh=new Float32Array(9),Hh=new Float32Array(4);function Ls(s,t,e){const n=s[0];if(n<=0||n>0)return s;const i=t*e;let r=kh[i];if(r===void 0&&(r=new Float32Array(i),kh[i]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,s[o].toArray(r,a)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function Pe(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Fo(s,t){let e=zh[t];e===void 0&&(e=new Int32Array(t),zh[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function D0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Pe(e,t)}}function P0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Pe(e,t)}}function U0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Pe(e,t)}}function F0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,n))return;Hh.set(n),s.uniformMatrix2fv(this.addr,!1,Hh),Pe(e,n)}}function Q0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,n))return;Gh.set(n),s.uniformMatrix3fv(this.addr,!1,Gh),Pe(e,n)}}function N0(s,t){const e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Pe(e,t)}else{if(Le(e,n))return;Oh.set(n),s.uniformMatrix4fv(this.addr,!1,Oh),Pe(e,n)}}function k0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function z0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Pe(e,t)}}function O0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Pe(e,t)}}function G0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Pe(e,t)}}function H0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function V0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Pe(e,t)}}function W0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Pe(e,t)}}function q0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Pe(e,t)}}function X0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(Nh.compareFunction=ru,r=Nh):r=Eu,e.setTexture2D(t||r,i)}function Y0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||vu,i)}function J0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||yu,i)}function K0(s,t,e){const n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||Mu,i)}function j0(s){switch(s){case 5126:return D0;case 35664:return L0;case 35665:return P0;case 35666:return U0;case 35674:return F0;case 35675:return Q0;case 35676:return N0;case 5124:case 35670:return k0;case 35667:case 35671:return z0;case 35668:case 35672:return O0;case 35669:case 35673:return G0;case 5125:return H0;case 36294:return V0;case 36295:return W0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return J0;case 36289:case 36303:case 36311:case 36292:return K0}}function Z0(s,t){s.uniform1fv(this.addr,t)}function $0(s,t){const e=Ls(t,this.size,2);s.uniform2fv(this.addr,e)}function tm(s,t){const e=Ls(t,this.size,3);s.uniform3fv(this.addr,e)}function em(s,t){const e=Ls(t,this.size,4);s.uniform4fv(this.addr,e)}function nm(s,t){const e=Ls(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function im(s,t){const e=Ls(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function sm(s,t){const e=Ls(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function rm(s,t){s.uniform1iv(this.addr,t)}function om(s,t){s.uniform2iv(this.addr,t)}function am(s,t){s.uniform3iv(this.addr,t)}function cm(s,t){s.uniform4iv(this.addr,t)}function hm(s,t){s.uniform1uiv(this.addr,t)}function lm(s,t){s.uniform2uiv(this.addr,t)}function um(s,t){s.uniform3uiv(this.addr,t)}function fm(s,t){s.uniform4uiv(this.addr,t)}function Am(s,t,e){const n=this.cache,i=t.length,r=Fo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2D(t[o]||Eu,r[o])}function dm(s,t,e){const n=this.cache,i=t.length,r=Fo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture3D(t[o]||vu,r[o])}function pm(s,t,e){const n=this.cache,i=t.length,r=Fo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTextureCube(t[o]||yu,r[o])}function mm(s,t,e){const n=this.cache,i=t.length,r=Fo(e,i);Le(n,r)||(s.uniform1iv(this.addr,r),Pe(n,r));for(let o=0;o!==i;++o)e.setTexture2DArray(t[o]||Mu,r[o])}function gm(s){switch(s){case 5126:return Z0;case 35664:return $0;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return om;case 35668:case 35672:return am;case 35669:case 35673:return cm;case 5125:return hm;case 36294:return lm;case 36295:return um;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return dm;case 35680:case 36300:case 36308:case 36293:return pm;case 36289:case 36303:case 36311:case 36292:return mm}}class xm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=j0(e.type)}}class Em{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gm(e.type)}}class Mm{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const i=this.seq;for(let r=0,o=i.length;r!==o;++r){const a=i[r];a.setValue(t,e[a.id],n)}}}const pa=/(\w+)(\])?(\[|\.)?/g;function Vh(s,t){s.seq.push(t),s.map[t.id]=t}function vm(s,t,e){const n=s.name,i=n.length;for(pa.lastIndex=0;;){const r=pa.exec(n),o=pa.lastIndex;let a=r[1];const c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===i){Vh(e,h===void 0?new xm(a,s,t):new Em(a,s,t));break}else{let f=e.map[a];f===void 0&&(f=new Mm(a),Vh(e,f)),e=f}}}class ho{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const r=t.getActiveUniform(e,i),o=t.getUniformLocation(e,r.name);vm(r,o,this)}}setValue(t,e,n,i){const r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){const i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,i)}}static seqWithValue(t,e){const n=[];for(let i=0,r=t.length;i!==r;++i){const o=t[i];o.id in e&&n.push(o)}return n}}function Wh(s,t,e){const n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}const ym=37297;let _m=0;function wm(s,t){const e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=i;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}const qh=new jt;function Cm(s){Ae._getMatrix(qh,Ae.workingColorSpace,s);const t=`mat3( ${qh.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(s)){case Uo:return[t,"LinearTransferOETF"];case Ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Xh(s,t,e){const n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";const r=/ERROR: 0:(\d+)/.exec(i);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+wm(s.getShaderSource(t),o)}else return i}function Im(s,t){const e=Cm(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sm(s,t){let e;switch(t){case Rf:e="Linear";break;case Df:e="Reinhard";break;case Lf:e="Cineon";break;case Jl:e="ACESFilmic";break;case Uf:e="AgX";break;case Ff:e="Neutral";break;case Pf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Vr=new P;function bm(){Ae.getLuminanceCoefficients(Vr);const s=Vr.x.toFixed(4),t=Vr.y.toFixed(4),e=Vr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bm(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zs).join(`
`)}function Tm(s){const t=[];for(const e in s){const n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Rm(s,t){const e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const r=s.getActiveAttrib(t,i),o=r.name;let a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:s.getAttribLocation(t,o),locationSize:a}}return e}function Zs(s){return s!==""}function Yh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Dm=/^[ \t]*#include +<([\w\d./]+)>/gm;function mc(s){return s.replace(Dm,Pm)}const Lm=new Map;function Pm(s,t){let e=Zt[t];if(e===void 0){const n=Lm.get(t);if(n!==void 0)e=Zt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return mc(e)}const Um=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kh(s){return s.replace(Um,Fm)}function Fm(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function jh(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Qm(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Xl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Yl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Zn&&(t="SHADOWMAP_TYPE_VSM"),t}function Nm(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ni:case Cs:t="ENVMAP_TYPE_CUBE";break;case Lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function km(s){let t="ENVMAP_MODE_REFLECTION";return s.envMap&&s.envMapMode===Cs&&(t="ENVMAP_MODE_REFRACTION"),t}function zm(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Do:t="ENVMAP_BLENDING_MULTIPLY";break;case Bf:t="ENVMAP_BLENDING_MIX";break;case Tf:t="ENVMAP_BLENDING_ADD";break}return t}function Om(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Gm(s,t,e,n){const i=s.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Qm(e),h=Nm(e),l=km(e),f=zm(e),d=Om(e),u=Bm(e),A=Tm(r),g=i.createProgram();let p,m,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Zs).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A].filter(Zs).join(`
`),m.length>0&&(m+=`
`)):(p=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zs).join(`
`),m=[jh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,A,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+l:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Mi?"#define TONE_MAPPING":"",e.toneMapping!==Mi?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Mi?Sm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,Im("linearToOutputTexel",e.outputColorSpace),bm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zs).join(`
`)),o=mc(o),o=Yh(o,e),o=Jh(o,e),a=mc(a),a=Yh(a,e),a=Jh(a,e),o=Kh(o),a=Kh(a),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",e.glslVersion===lh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===lh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const E=x+p+o,M=x+m+a,C=Wh(i,i.VERTEX_SHADER,E),v=Wh(i,i.FRAGMENT_SHADER,M);i.attachShader(g,C),i.attachShader(g,v),e.index0AttributeName!==void 0?i.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(g,0,"position"),i.linkProgram(g);function b(T){if(s.debug.checkShaderErrors){const S=i.getProgramInfoLog(g).trim(),w=i.getShaderInfoLog(C).trim(),F=i.getShaderInfoLog(v).trim();let N=!0,U=!0;if(i.getProgramParameter(g,i.LINK_STATUS)===!1)if(N=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,g,C,v);else{const k=Xh(i,C,"vertex"),Q=Xh(i,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(g,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+S+`
`+k+`
`+Q)}else S!==""?console.warn("THREE.WebGLProgram: Program Info Log:",S):(w===""||F==="")&&(U=!1);U&&(T.diagnostics={runnable:N,programLog:S,vertexShader:{log:w,prefix:p},fragmentShader:{log:F,prefix:m}})}i.deleteShader(C),i.deleteShader(v),I=new ho(i,g),_=Rm(i,g)}let I;this.getUniforms=function(){return I===void 0&&b(this),I};let _;this.getAttributes=function(){return _===void 0&&b(this),_};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=i.getProgramParameter(g,ym)),y},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=_m++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=v,this}let Hm=0;class Vm{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Wm(t),e.set(t,n)),n}}class Wm{constructor(t){this.id=Hm++,this.code=t,this.usedTimes=0}}function qm(s,t,e,n,i,r,o){const a=new hu,c=new Vm,h=new Set,l=[],f=i.logarithmicDepthBuffer,d=i.vertexTextures;let u=i.precision;const A={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return h.add(_),_===0?"uv":`uv${_}`}function p(_,y,T,S,w){const F=S.fog,N=w.geometry,U=_.isMeshStandardMaterial?S.environment:null,k=(_.isMeshStandardMaterial?e:t).get(_.envMap||U),Q=k&&k.mapping===Lo?k.image.height:null,q=A[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const j=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=j!==void 0?j.length:0;let J=0;N.morphAttributes.position!==void 0&&(J=1),N.morphAttributes.normal!==void 0&&(J=2),N.morphAttributes.color!==void 0&&(J=3);let rt,V,st,ut;if(q){const Kt=Qn[q];rt=Kt.vertexShader,V=Kt.fragmentShader}else rt=_.vertexShader,V=_.fragmentShader,c.update(_),st=c.getVertexShaderID(_),ut=c.getFragmentShaderID(_);const ht=s.getRenderTarget(),tt=s.state.buffers.depth.getReversed(),xt=w.isInstancedMesh===!0,Mt=w.isBatchedMesh===!0,Dt=!!_.map,$=!!_.matcap,lt=!!k,L=!!_.aoMap,yt=!!_.lightMap,at=!!_.bumpMap,It=!!_.normalMap,mt=!!_.displacementMap,kt=!!_.emissiveMap,Bt=!!_.metalnessMap,D=!!_.roughnessMap,B=_.anisotropy>0,H=_.clearcoat>0,et=_.dispersion>0,ct=_.iridescence>0,nt=_.sheen>0,Pt=_.transmission>0,vt=B&&!!_.anisotropyMap,bt=H&&!!_.clearcoatMap,Yt=H&&!!_.clearcoatNormalMap,ft=H&&!!_.clearcoatRoughnessMap,Tt=ct&&!!_.iridescenceMap,zt=ct&&!!_.iridescenceThicknessMap,Gt=nt&&!!_.sheenColorMap,Lt=nt&&!!_.sheenRoughnessMap,Jt=!!_.specularMap,Xt=!!_.specularColorMap,ce=!!_.specularIntensityMap,O=Pt&&!!_.transmissionMap,_t=Pt&&!!_.thicknessMap,K=!!_.gradientMap,ot=!!_.alphaMap,St=_.alphaTest>0,wt=!!_.alphaHash,qt=!!_.extensions;let _e=Mi;_.toneMapped&&(ht===null||ht.isXRRenderTarget===!0)&&(_e=s.toneMapping);const Re={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:rt,fragmentShader:V,defines:_.defines,customVertexShaderID:st,customFragmentShaderID:ut,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:Mt,batchingColor:Mt&&w._colorsTexture!==null,instancing:xt,instancingColor:xt&&w.instanceColor!==null,instancingMorph:xt&&w.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ht===null?s.outputColorSpace:ht.isXRRenderTarget===!0?ht.texture.colorSpace:Vi,alphaToCoverage:!!_.alphaToCoverage,map:Dt,matcap:$,envMap:lt,envMapMode:lt&&k.mapping,envMapCubeUVHeight:Q,aoMap:L,lightMap:yt,bumpMap:at,normalMap:It,displacementMap:d&&mt,emissiveMap:kt,normalMapObjectSpace:It&&_.normalMapType===zf,normalMapTangentSpace:It&&_.normalMapType===Po,metalnessMap:Bt,roughnessMap:D,anisotropy:B,anisotropyMap:vt,clearcoat:H,clearcoatMap:bt,clearcoatNormalMap:Yt,clearcoatRoughnessMap:ft,dispersion:et,iridescence:ct,iridescenceMap:Tt,iridescenceThicknessMap:zt,sheen:nt,sheenColorMap:Gt,sheenRoughnessMap:Lt,specularMap:Jt,specularColorMap:Xt,specularIntensityMap:ce,transmission:Pt,transmissionMap:O,thicknessMap:_t,gradientMap:K,opaque:_.transparent===!1&&_.blending===xs&&_.alphaToCoverage===!1,alphaMap:ot,alphaTest:St,alphaHash:wt,combine:_.combine,mapUv:Dt&&g(_.map.channel),aoMapUv:L&&g(_.aoMap.channel),lightMapUv:yt&&g(_.lightMap.channel),bumpMapUv:at&&g(_.bumpMap.channel),normalMapUv:It&&g(_.normalMap.channel),displacementMapUv:mt&&g(_.displacementMap.channel),emissiveMapUv:kt&&g(_.emissiveMap.channel),metalnessMapUv:Bt&&g(_.metalnessMap.channel),roughnessMapUv:D&&g(_.roughnessMap.channel),anisotropyMapUv:vt&&g(_.anisotropyMap.channel),clearcoatMapUv:bt&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:Yt&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ft&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:zt&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:Lt&&g(_.sheenRoughnessMap.channel),specularMapUv:Jt&&g(_.specularMap.channel),specularColorMapUv:Xt&&g(_.specularColorMap.channel),specularIntensityMapUv:ce&&g(_.specularIntensityMap.channel),transmissionMapUv:O&&g(_.transmissionMap.channel),thicknessMapUv:_t&&g(_.thicknessMap.channel),alphaMapUv:ot&&g(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(It||B),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:w.isPoints===!0&&!!N.attributes.uv&&(Dt||ot),fog:!!F,useFog:_.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:tt,skinning:w.isSkinnedMesh===!0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:J,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:_e,decodeVideoTexture:Dt&&_.map.isVideoTexture===!0&&Ae.getTransfer(_.map.colorSpace)===Ee,decodeVideoTextureEmissive:kt&&_.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(_.emissiveMap.colorSpace)===Ee,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===on,flipSided:_.side===Ke,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qt&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&_.extensions.multiDraw===!0||Mt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Re.vertexUv1s=h.has(1),Re.vertexUv2s=h.has(2),Re.vertexUv3s=h.has(3),h.clear(),Re}function m(_){const y=[];if(_.shaderID?y.push(_.shaderID):(y.push(_.customVertexShaderID),y.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)y.push(T),y.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(x(y,_),E(y,_),y.push(s.outputColorSpace)),y.push(_.customProgramCacheKey),y.join()}function x(_,y){_.push(y.precision),_.push(y.outputColorSpace),_.push(y.envMapMode),_.push(y.envMapCubeUVHeight),_.push(y.mapUv),_.push(y.alphaMapUv),_.push(y.lightMapUv),_.push(y.aoMapUv),_.push(y.bumpMapUv),_.push(y.normalMapUv),_.push(y.displacementMapUv),_.push(y.emissiveMapUv),_.push(y.metalnessMapUv),_.push(y.roughnessMapUv),_.push(y.anisotropyMapUv),_.push(y.clearcoatMapUv),_.push(y.clearcoatNormalMapUv),_.push(y.clearcoatRoughnessMapUv),_.push(y.iridescenceMapUv),_.push(y.iridescenceThicknessMapUv),_.push(y.sheenColorMapUv),_.push(y.sheenRoughnessMapUv),_.push(y.specularMapUv),_.push(y.specularColorMapUv),_.push(y.specularIntensityMapUv),_.push(y.transmissionMapUv),_.push(y.thicknessMapUv),_.push(y.combine),_.push(y.fogExp2),_.push(y.sizeAttenuation),_.push(y.morphTargetsCount),_.push(y.morphAttributeCount),_.push(y.numDirLights),_.push(y.numPointLights),_.push(y.numSpotLights),_.push(y.numSpotLightMaps),_.push(y.numHemiLights),_.push(y.numRectAreaLights),_.push(y.numDirLightShadows),_.push(y.numPointLightShadows),_.push(y.numSpotLightShadows),_.push(y.numSpotLightShadowsWithMaps),_.push(y.numLightProbes),_.push(y.shadowMapType),_.push(y.toneMapping),_.push(y.numClippingPlanes),_.push(y.numClipIntersection),_.push(y.depthPacking)}function E(_,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){const y=A[_.type];let T;if(y){const S=Qn[y];T=BA.clone(S.uniforms)}else T=_.uniforms;return T}function C(_,y){let T;for(let S=0,w=l.length;S<w;S++){const F=l[S];if(F.cacheKey===y){T=F,++T.usedTimes;break}}return T===void 0&&(T=new Gm(s,y,_,r),l.push(T)),T}function v(_){if(--_.usedTimes===0){const y=l.indexOf(_);l[y]=l[l.length-1],l.pop(),_.destroy()}}function b(_){c.remove(_)}function I(){c.dispose()}return{getParameters:p,getProgramCacheKey:m,getUniforms:M,acquireProgram:C,releaseProgram:v,releaseShaderCache:b,programs:l,dispose:I}}function Xm(){let s=new WeakMap;function t(o){return s.has(o)}function e(o){let a=s.get(o);return a===void 0&&(a={},s.set(o,a)),a}function n(o){s.delete(o)}function i(o,a,c){s.get(o)[a]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function Ym(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Zh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function $h(){const s=[];let t=0;const e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function o(f,d,u,A,g,p){let m=s[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:u,groupOrder:A,renderOrder:f.renderOrder,z:g,group:p},s[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=u,m.groupOrder=A,m.renderOrder=f.renderOrder,m.z=g,m.group=p),t++,m}function a(f,d,u,A,g,p){const m=o(f,d,u,A,g,p);u.transmission>0?n.push(m):u.transparent===!0?i.push(m):e.push(m)}function c(f,d,u,A,g,p){const m=o(f,d,u,A,g,p);u.transmission>0?n.unshift(m):u.transparent===!0?i.unshift(m):e.unshift(m)}function h(f,d){e.length>1&&e.sort(f||Ym),n.length>1&&n.sort(d||Zh),i.length>1&&i.sort(d||Zh)}function l(){for(let f=t,d=s.length;f<d;f++){const u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:a,unshift:c,finish:l,sort:h}}function Jm(){let s=new WeakMap;function t(n,i){const r=s.get(n);let o;return r===void 0?(o=new $h,s.set(n,[o])):i>=r.length?(o=new $h,r.push(o)):o=r[i],o}function e(){s=new WeakMap}return{get:t,dispose:e}}function Km(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Y};break;case"SpotLight":e={position:new P,direction:new P,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Y,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Y,groundColor:new Y};break;case"RectAreaLight":e={color:new Y,position:new P,halfWidth:new P,halfHeight:new P};break}return s[t.id]=e,e}}}function jm(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Zm=0;function $m(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function tg(s){const t=new Km,e=jm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new P);const i=new P,r=new $t,o=new $t;function a(h){let l=0,f=0,d=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let u=0,A=0,g=0,p=0,m=0,x=0,E=0,M=0,C=0,v=0,b=0;h.sort($m);for(let _=0,y=h.length;_<y;_++){const T=h[_],S=T.color,w=T.intensity,F=T.distance,N=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)l+=S.r*w,f+=S.g*w,d+=S.b*w;else if(T.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(T.sh.coefficients[U],w);b++}else if(T.isDirectionalLight){const U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){const k=T.shadow,Q=e.get(T);Q.shadowIntensity=k.intensity,Q.shadowBias=k.bias,Q.shadowNormalBias=k.normalBias,Q.shadowRadius=k.radius,Q.shadowMapSize=k.mapSize,n.directionalShadow[u]=Q,n.directionalShadowMap[u]=N,n.directionalShadowMatrix[u]=T.shadow.matrix,x++}n.directional[u]=U,u++}else if(T.isSpotLight){const U=t.get(T);U.position.setFromMatrixPosition(T.matrixWorld),U.color.copy(S).multiplyScalar(w),U.distance=F,U.coneCos=Math.cos(T.angle),U.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),U.decay=T.decay,n.spot[g]=U;const k=T.shadow;if(T.map&&(n.spotLightMap[C]=T.map,C++,k.updateMatrices(T),T.castShadow&&v++),n.spotLightMatrix[g]=k.matrix,T.castShadow){const Q=e.get(T);Q.shadowIntensity=k.intensity,Q.shadowBias=k.bias,Q.shadowNormalBias=k.normalBias,Q.shadowRadius=k.radius,Q.shadowMapSize=k.mapSize,n.spotShadow[g]=Q,n.spotShadowMap[g]=N,M++}g++}else if(T.isRectAreaLight){const U=t.get(T);U.color.copy(S).multiplyScalar(w),U.halfWidth.set(T.width*.5,0,0),U.halfHeight.set(0,T.height*.5,0),n.rectArea[p]=U,p++}else if(T.isPointLight){const U=t.get(T);if(U.color.copy(T.color).multiplyScalar(T.intensity),U.distance=T.distance,U.decay=T.decay,T.castShadow){const k=T.shadow,Q=e.get(T);Q.shadowIntensity=k.intensity,Q.shadowBias=k.bias,Q.shadowNormalBias=k.normalBias,Q.shadowRadius=k.radius,Q.shadowMapSize=k.mapSize,Q.shadowCameraNear=k.camera.near,Q.shadowCameraFar=k.camera.far,n.pointShadow[A]=Q,n.pointShadowMap[A]=N,n.pointShadowMatrix[A]=T.shadow.matrix,E++}n.point[A]=U,A++}else if(T.isHemisphereLight){const U=t.get(T);U.skyColor.copy(T.color).multiplyScalar(w),U.groundColor.copy(T.groundColor).multiplyScalar(w),n.hemi[m]=U,m++}}p>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=f,n.ambient[2]=d;const I=n.hash;(I.directionalLength!==u||I.pointLength!==A||I.spotLength!==g||I.rectAreaLength!==p||I.hemiLength!==m||I.numDirectionalShadows!==x||I.numPointShadows!==E||I.numSpotShadows!==M||I.numSpotMaps!==C||I.numLightProbes!==b)&&(n.directional.length=u,n.spot.length=g,n.rectArea.length=p,n.point.length=A,n.hemi.length=m,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=E,n.pointShadowMap.length=E,n.spotShadow.length=M,n.spotShadowMap.length=M,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=E,n.spotLightMatrix.length=M+C-v,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=v,n.numLightProbes=b,I.directionalLength=u,I.pointLength=A,I.spotLength=g,I.rectAreaLength=p,I.hemiLength=m,I.numDirectionalShadows=x,I.numPointShadows=E,I.numSpotShadows=M,I.numSpotMaps=C,I.numLightProbes=b,n.version=Zm++)}function c(h,l){let f=0,d=0,u=0,A=0,g=0;const p=l.matrixWorldInverse;for(let m=0,x=h.length;m<x;m++){const E=h[m];if(E.isDirectionalLight){const M=n.directional[f];M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),f++}else if(E.isSpotLight){const M=n.spot[u];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(E.matrixWorld),i.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(i),M.direction.transformDirection(p),u++}else if(E.isRectAreaLight){const M=n.rectArea[A];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),o.identity(),r.copy(E.matrixWorld),r.premultiply(p),o.extractRotation(r),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),A++}else if(E.isPointLight){const M=n.point[d];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),d++}else if(E.isHemisphereLight){const M=n.hemi[g];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:a,setupView:c,state:n}}function tl(s){const t=new tg(s),e=[],n=[];function i(l){h.camera=l,e.length=0,n.length=0}function r(l){e.push(l)}function o(l){n.push(l)}function a(){t.setup(e)}function c(l){t.setupView(e,l)}const h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function eg(s){let t=new WeakMap;function e(i,r=0){const o=t.get(i);let a;return o===void 0?(a=new tl(s),t.set(i,[a])):r>=o.length?(a=new tl(s),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class ng extends si{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class ig extends si{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rg=`uniform sampler2D shadow_pass;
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
}`;function og(s,t,e){let n=new Qc;const i=new At,r=new At,o=new ve,a=new ng({depthPacking:kf}),c=new ig,h={},l=e.maxTextureSize,f={[yi]:Ke,[Ke]:yi,[on]:on},d=new Gn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:sg,fragmentShader:rg}),u=d.clone();u.defines.HORIZONTAL_PASS=1;const A=new se;A.setAttribute("position",new oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new Nt(A,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xl;let m=this.type;this.render=function(v,b,I){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;const _=s.getRenderTarget(),y=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),S=s.state;S.setBlending(Ei),S.buffers.color.setClear(1,1,1,1),S.buffers.depth.setTest(!0),S.setScissorTest(!1);const w=m!==Zn&&this.type===Zn,F=m===Zn&&this.type!==Zn;for(let N=0,U=v.length;N<U;N++){const k=v[N],Q=k.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;i.copy(Q.mapSize);const q=Q.getFrameExtents();if(i.multiply(q),r.copy(Q.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(r.x=Math.floor(l/q.x),i.x=r.x*q.x,Q.mapSize.x=r.x),i.y>l&&(r.y=Math.floor(l/q.y),i.y=r.y*q.y,Q.mapSize.y=r.y)),Q.map===null||w===!0||F===!0){const Z=this.type!==Zn?{minFilter:xn,magFilter:xn}:{};Q.map!==null&&Q.map.dispose(),Q.map=new zi(i.x,i.y,Z),Q.map.texture.name=k.name+".shadowMap",Q.camera.updateProjectionMatrix()}s.setRenderTarget(Q.map),s.clear();const j=Q.getViewportCount();for(let Z=0;Z<j;Z++){const J=Q.getViewport(Z);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),S.viewport(o),Q.updateMatrices(k,Z),n=Q.getFrustum(),M(b,I,Q.camera,k,this.type)}Q.isPointLightShadow!==!0&&this.type===Zn&&x(Q,I),Q.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(_,y,T)};function x(v,b){const I=t.update(g);d.defines.VSM_SAMPLES!==v.blurSamples&&(d.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,d.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new zi(i.x,i.y)),d.uniforms.shadow_pass.value=v.map.texture,d.uniforms.resolution.value=v.mapSize,d.uniforms.radius.value=v.radius,s.setRenderTarget(v.mapPass),s.clear(),s.renderBufferDirect(b,null,I,d,g,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value=v.mapSize,u.uniforms.radius.value=v.radius,s.setRenderTarget(v.map),s.clear(),s.renderBufferDirect(b,null,I,u,g,null)}function E(v,b,I,_){let y=null;const T=I.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(T!==void 0)y=T;else if(y=I.isPointLight===!0?c:a,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const S=y.uuid,w=b.uuid;let F=h[S];F===void 0&&(F={},h[S]=F);let N=F[w];N===void 0&&(N=y.clone(),F[w]=N,b.addEventListener("dispose",C)),y=N}if(y.visible=b.visible,y.wireframe=b.wireframe,_===Zn?y.side=b.shadowSide!==null?b.shadowSide:b.side:y.side=b.shadowSide!==null?b.shadowSide:f[b.side],y.alphaMap=b.alphaMap,y.alphaTest=b.alphaTest,y.map=b.map,y.clipShadows=b.clipShadows,y.clippingPlanes=b.clippingPlanes,y.clipIntersection=b.clipIntersection,y.displacementMap=b.displacementMap,y.displacementScale=b.displacementScale,y.displacementBias=b.displacementBias,y.wireframeLinewidth=b.wireframeLinewidth,y.linewidth=b.linewidth,I.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const S=s.properties.get(y);S.light=I}return y}function M(v,b,I,_,y){if(v.visible===!1)return;if(v.layers.test(b.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&y===Zn)&&(!v.frustumCulled||n.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(I.matrixWorldInverse,v.matrixWorld);const w=t.update(v),F=v.material;if(Array.isArray(F)){const N=w.groups;for(let U=0,k=N.length;U<k;U++){const Q=N[U],q=F[Q.materialIndex];if(q&&q.visible){const j=E(v,q,_,y);v.onBeforeShadow(s,v,b,I,w,j,Q),s.renderBufferDirect(I,null,w,j,v,Q),v.onAfterShadow(s,v,b,I,w,j,Q)}}}else if(F.visible){const N=E(v,F,_,y);v.onBeforeShadow(s,v,b,I,w,N,null),s.renderBufferDirect(I,null,w,N,v,null),v.onAfterShadow(s,v,b,I,w,N,null)}}const S=v.children;for(let w=0,F=S.length;w<F;w++)M(S[w],b,I,_,y)}function C(v){v.target.removeEventListener("dispose",C);for(const I in h){const _=h[I],y=v.target.uuid;y in _&&(_[y].dispose(),delete _[y])}}}const ag={[Oa]:Ga,[Ha]:qa,[Va]:Xa,[ws]:Wa,[Ga]:Oa,[qa]:Ha,[Xa]:Va,[Wa]:ws};function cg(s,t){function e(){let O=!1;const _t=new ve;let K=null;const ot=new ve(0,0,0,0);return{setMask:function(St){K!==St&&!O&&(s.colorMask(St,St,St,St),K=St)},setLocked:function(St){O=St},setClear:function(St,wt,qt,_e,Re){Re===!0&&(St*=_e,wt*=_e,qt*=_e),_t.set(St,wt,qt,_e),ot.equals(_t)===!1&&(s.clearColor(St,wt,qt,_e),ot.copy(_t))},reset:function(){O=!1,K=null,ot.set(-1,0,0,0)}}}function n(){let O=!1,_t=!1,K=null,ot=null,St=null;return{setReversed:function(wt){if(_t!==wt){const qt=t.get("EXT_clip_control");_t?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);const _e=St;St=null,this.setClear(_e)}_t=wt},getReversed:function(){return _t},setTest:function(wt){wt?ht(s.DEPTH_TEST):tt(s.DEPTH_TEST)},setMask:function(wt){K!==wt&&!O&&(s.depthMask(wt),K=wt)},setFunc:function(wt){if(_t&&(wt=ag[wt]),ot!==wt){switch(wt){case Oa:s.depthFunc(s.NEVER);break;case Ga:s.depthFunc(s.ALWAYS);break;case Ha:s.depthFunc(s.LESS);break;case ws:s.depthFunc(s.LEQUAL);break;case Va:s.depthFunc(s.EQUAL);break;case Wa:s.depthFunc(s.GEQUAL);break;case qa:s.depthFunc(s.GREATER);break;case Xa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ot=wt}},setLocked:function(wt){O=wt},setClear:function(wt){St!==wt&&(_t&&(wt=1-wt),s.clearDepth(wt),St=wt)},reset:function(){O=!1,K=null,ot=null,St=null,_t=!1}}}function i(){let O=!1,_t=null,K=null,ot=null,St=null,wt=null,qt=null,_e=null,Re=null;return{setTest:function(Kt){O||(Kt?ht(s.STENCIL_TEST):tt(s.STENCIL_TEST))},setMask:function(Kt){_t!==Kt&&!O&&(s.stencilMask(Kt),_t=Kt)},setFunc:function(Kt,We,ln){(K!==Kt||ot!==We||St!==ln)&&(s.stencilFunc(Kt,We,ln),K=Kt,ot=We,St=ln)},setOp:function(Kt,We,ln){(wt!==Kt||qt!==We||_e!==ln)&&(s.stencilOp(Kt,We,ln),wt=Kt,qt=We,_e=ln)},setLocked:function(Kt){O=Kt},setClear:function(Kt){Re!==Kt&&(s.clearStencil(Kt),Re=Kt)},reset:function(){O=!1,_t=null,K=null,ot=null,St=null,wt=null,qt=null,_e=null,Re=null}}}const r=new e,o=new n,a=new i,c=new WeakMap,h=new WeakMap;let l={},f={},d=new WeakMap,u=[],A=null,g=!1,p=null,m=null,x=null,E=null,M=null,C=null,v=null,b=new Y(0,0,0),I=0,_=!1,y=null,T=null,S=null,w=null,F=null;const N=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,k=0;const Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(Q)[1]),U=k>=1):Q.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),U=k>=2);let q=null,j={};const Z=s.getParameter(s.SCISSOR_BOX),J=s.getParameter(s.VIEWPORT),rt=new ve().fromArray(Z),V=new ve().fromArray(J);function st(O,_t,K,ot){const St=new Uint8Array(4),wt=s.createTexture();s.bindTexture(O,wt),s.texParameteri(O,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(O,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let qt=0;qt<K;qt++)O===s.TEXTURE_3D||O===s.TEXTURE_2D_ARRAY?s.texImage3D(_t,0,s.RGBA,1,1,ot,0,s.RGBA,s.UNSIGNED_BYTE,St):s.texImage2D(_t+qt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,St);return wt}const ut={};ut[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ht(s.DEPTH_TEST),o.setFunc(ws),at(!1),It(rh),ht(s.CULL_FACE),L(Ei);function ht(O){l[O]!==!0&&(s.enable(O),l[O]=!0)}function tt(O){l[O]!==!1&&(s.disable(O),l[O]=!1)}function xt(O,_t){return f[O]!==_t?(s.bindFramebuffer(O,_t),f[O]=_t,O===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=_t),O===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=_t),!0):!1}function Mt(O,_t){let K=u,ot=!1;if(O){K=d.get(_t),K===void 0&&(K=[],d.set(_t,K));const St=O.textures;if(K.length!==St.length||K[0]!==s.COLOR_ATTACHMENT0){for(let wt=0,qt=St.length;wt<qt;wt++)K[wt]=s.COLOR_ATTACHMENT0+wt;K.length=St.length,ot=!0}}else K[0]!==s.BACK&&(K[0]=s.BACK,ot=!0);ot&&s.drawBuffers(K)}function Dt(O){return A!==O?(s.useProgram(O),A=O,!0):!1}const $={[Ui]:s.FUNC_ADD,[ff]:s.FUNC_SUBTRACT,[Af]:s.FUNC_REVERSE_SUBTRACT};$[df]=s.MIN,$[pf]=s.MAX;const lt={[mf]:s.ZERO,[gf]:s.ONE,[xf]:s.SRC_COLOR,[ka]:s.SRC_ALPHA,[wf]:s.SRC_ALPHA_SATURATE,[yf]:s.DST_COLOR,[Mf]:s.DST_ALPHA,[Ef]:s.ONE_MINUS_SRC_COLOR,[za]:s.ONE_MINUS_SRC_ALPHA,[_f]:s.ONE_MINUS_DST_COLOR,[vf]:s.ONE_MINUS_DST_ALPHA,[Cf]:s.CONSTANT_COLOR,[If]:s.ONE_MINUS_CONSTANT_COLOR,[Sf]:s.CONSTANT_ALPHA,[bf]:s.ONE_MINUS_CONSTANT_ALPHA};function L(O,_t,K,ot,St,wt,qt,_e,Re,Kt){if(O===Ei){g===!0&&(tt(s.BLEND),g=!1);return}if(g===!1&&(ht(s.BLEND),g=!0),O!==uf){if(O!==p||Kt!==_){if((m!==Ui||M!==Ui)&&(s.blendEquation(s.FUNC_ADD),m=Ui,M=Ui),Kt)switch(O){case xs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _s:s.blendFunc(s.ONE,s.ONE);break;case oh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ah:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case xs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case _s:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case oh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case ah:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}x=null,E=null,C=null,v=null,b.set(0,0,0),I=0,p=O,_=Kt}return}St=St||_t,wt=wt||K,qt=qt||ot,(_t!==m||St!==M)&&(s.blendEquationSeparate($[_t],$[St]),m=_t,M=St),(K!==x||ot!==E||wt!==C||qt!==v)&&(s.blendFuncSeparate(lt[K],lt[ot],lt[wt],lt[qt]),x=K,E=ot,C=wt,v=qt),(_e.equals(b)===!1||Re!==I)&&(s.blendColor(_e.r,_e.g,_e.b,Re),b.copy(_e),I=Re),p=O,_=!1}function yt(O,_t){O.side===on?tt(s.CULL_FACE):ht(s.CULL_FACE);let K=O.side===Ke;_t&&(K=!K),at(K),O.blending===xs&&O.transparent===!1?L(Ei):L(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);const ot=O.stencilWrite;a.setTest(ot),ot&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),kt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ht(s.SAMPLE_ALPHA_TO_COVERAGE):tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function at(O){y!==O&&(O?s.frontFace(s.CW):s.frontFace(s.CCW),y=O)}function It(O){O!==hf?(ht(s.CULL_FACE),O!==T&&(O===rh?s.cullFace(s.BACK):O===lf?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):tt(s.CULL_FACE),T=O}function mt(O){O!==S&&(U&&s.lineWidth(O),S=O)}function kt(O,_t,K){O?(ht(s.POLYGON_OFFSET_FILL),(w!==_t||F!==K)&&(s.polygonOffset(_t,K),w=_t,F=K)):tt(s.POLYGON_OFFSET_FILL)}function Bt(O){O?ht(s.SCISSOR_TEST):tt(s.SCISSOR_TEST)}function D(O){O===void 0&&(O=s.TEXTURE0+N-1),q!==O&&(s.activeTexture(O),q=O)}function B(O,_t,K){K===void 0&&(q===null?K=s.TEXTURE0+N-1:K=q);let ot=j[K];ot===void 0&&(ot={type:void 0,texture:void 0},j[K]=ot),(ot.type!==O||ot.texture!==_t)&&(q!==K&&(s.activeTexture(K),q=K),s.bindTexture(O,_t||ut[O]),ot.type=O,ot.texture=_t)}function H(){const O=j[q];O!==void 0&&O.type!==void 0&&(s.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function et(){try{s.compressedTexImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ct(){try{s.compressedTexImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function nt(){try{s.texSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pt(){try{s.texSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function vt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function bt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Yt(){try{s.texStorage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ft(){try{s.texStorage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Tt(){try{s.texImage2D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{s.texImage3D.apply(s,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Gt(O){rt.equals(O)===!1&&(s.scissor(O.x,O.y,O.z,O.w),rt.copy(O))}function Lt(O){V.equals(O)===!1&&(s.viewport(O.x,O.y,O.z,O.w),V.copy(O))}function Jt(O,_t){let K=h.get(_t);K===void 0&&(K=new WeakMap,h.set(_t,K));let ot=K.get(O);ot===void 0&&(ot=s.getUniformBlockIndex(_t,O.name),K.set(O,ot))}function Xt(O,_t){const ot=h.get(_t).get(O);c.get(_t)!==ot&&(s.uniformBlockBinding(_t,ot,O.__bindingPointIndex),c.set(_t,ot))}function ce(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),o.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),l={},q=null,j={},f={},d=new WeakMap,u=[],A=null,g=!1,p=null,m=null,x=null,E=null,M=null,C=null,v=null,b=new Y(0,0,0),I=0,_=!1,y=null,T=null,S=null,w=null,F=null,rt.set(0,0,s.canvas.width,s.canvas.height),V.set(0,0,s.canvas.width,s.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:ht,disable:tt,bindFramebuffer:xt,drawBuffers:Mt,useProgram:Dt,setBlending:L,setMaterial:yt,setFlipSided:at,setCullFace:It,setLineWidth:mt,setPolygonOffset:kt,setScissorTest:Bt,activeTexture:D,bindTexture:B,unbindTexture:H,compressedTexImage2D:et,compressedTexImage3D:ct,texImage2D:Tt,texImage3D:zt,updateUBOMapping:Jt,uniformBlockBinding:Xt,texStorage2D:Yt,texStorage3D:ft,texSubImage2D:nt,texSubImage3D:Pt,compressedTexSubImage2D:vt,compressedTexSubImage3D:bt,scissor:Gt,viewport:Lt,reset:ce}}function el(s,t,e,n){const i=hg(n);switch(e){case tu:return s*t;case nu:return s*t;case iu:return s*t*2;case gi:return s*t/i.components*i.byteLength;case Rc:return s*t/i.components*i.byteLength;case Qi:return s*t*2/i.components*i.byteLength;case Dc:return s*t*2/i.components*i.byteLength;case eu:return s*t*3/i.components*i.byteLength;case Ge:return s*t*4/i.components*i.byteLength;case Lc:return s*t*4/i.components*i.byteLength;case ao:case $s:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case co:case tr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ja:case Za:return Math.max(s,16)*Math.max(t,8)/4;case Ao:case po:return Math.max(s,8)*Math.max(t,8)/2;case mo:case go:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case xo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case hr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case $a:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case tc:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case ec:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case lr:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case nc:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case ic:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case sc:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case rc:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case oc:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ac:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case cc:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case hc:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case lc:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case er:case uc:case Eo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case su:case fc:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Ac:case dc:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function hg(s){switch(s){case Qe:case jl:return{byteLength:1,components:1};case cr:case Zl:case Rn:return{byteLength:2,components:1};case Bc:case Tc:return{byteLength:2,components:4};case ki:case bc:case an:return{byteLength:4,components:1};case $l:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function lg(s,t,e,n,i,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new At,l=new WeakMap;let f;const d=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function A(D,B){return u?new OffscreenCanvas(D,B):vo("canvas")}function g(D,B,H){let et=1;const ct=Bt(D);if((ct.width>H||ct.height>H)&&(et=H/Math.max(ct.width,ct.height)),et<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const nt=Math.floor(et*ct.width),Pt=Math.floor(et*ct.height);f===void 0&&(f=A(nt,Pt));const vt=B?A(nt,Pt):f;return vt.width=nt,vt.height=Pt,vt.getContext("2d").drawImage(D,0,0,nt,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ct.width+"x"+ct.height+") to ("+nt+"x"+Pt+")."),vt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ct.width+"x"+ct.height+")."),D;return D}function p(D){return D.generateMipmaps}function m(D){s.generateMipmap(D)}function x(D){return D.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?s.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function E(D,B,H,et,ct=!1){if(D!==null){if(s[D]!==void 0)return s[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let nt=B;if(B===s.RED&&(H===s.FLOAT&&(nt=s.R32F),H===s.HALF_FLOAT&&(nt=s.R16F),H===s.UNSIGNED_BYTE&&(nt=s.R8)),B===s.RED_INTEGER&&(H===s.UNSIGNED_BYTE&&(nt=s.R8UI),H===s.UNSIGNED_SHORT&&(nt=s.R16UI),H===s.UNSIGNED_INT&&(nt=s.R32UI),H===s.BYTE&&(nt=s.R8I),H===s.SHORT&&(nt=s.R16I),H===s.INT&&(nt=s.R32I)),B===s.RG&&(H===s.FLOAT&&(nt=s.RG32F),H===s.HALF_FLOAT&&(nt=s.RG16F),H===s.UNSIGNED_BYTE&&(nt=s.RG8)),B===s.RG_INTEGER&&(H===s.UNSIGNED_BYTE&&(nt=s.RG8UI),H===s.UNSIGNED_SHORT&&(nt=s.RG16UI),H===s.UNSIGNED_INT&&(nt=s.RG32UI),H===s.BYTE&&(nt=s.RG8I),H===s.SHORT&&(nt=s.RG16I),H===s.INT&&(nt=s.RG32I)),B===s.RGB_INTEGER&&(H===s.UNSIGNED_BYTE&&(nt=s.RGB8UI),H===s.UNSIGNED_SHORT&&(nt=s.RGB16UI),H===s.UNSIGNED_INT&&(nt=s.RGB32UI),H===s.BYTE&&(nt=s.RGB8I),H===s.SHORT&&(nt=s.RGB16I),H===s.INT&&(nt=s.RGB32I)),B===s.RGBA_INTEGER&&(H===s.UNSIGNED_BYTE&&(nt=s.RGBA8UI),H===s.UNSIGNED_SHORT&&(nt=s.RGBA16UI),H===s.UNSIGNED_INT&&(nt=s.RGBA32UI),H===s.BYTE&&(nt=s.RGBA8I),H===s.SHORT&&(nt=s.RGBA16I),H===s.INT&&(nt=s.RGBA32I)),B===s.RGB&&H===s.UNSIGNED_INT_5_9_9_9_REV&&(nt=s.RGB9_E5),B===s.RGBA){const Pt=ct?Uo:Ae.getTransfer(et);H===s.FLOAT&&(nt=s.RGBA32F),H===s.HALF_FLOAT&&(nt=s.RGBA16F),H===s.UNSIGNED_BYTE&&(nt=Pt===Ee?s.SRGB8_ALPHA8:s.RGBA8),H===s.UNSIGNED_SHORT_4_4_4_4&&(nt=s.RGBA4),H===s.UNSIGNED_SHORT_5_5_5_1&&(nt=s.RGB5_A1)}return(nt===s.R16F||nt===s.R32F||nt===s.RG16F||nt===s.RG32F||nt===s.RGBA16F||nt===s.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function M(D,B){let H;return D?B===null||B===ki||B===Ss?H=s.DEPTH24_STENCIL8:B===an?H=s.DEPTH32F_STENCIL8:B===cr&&(H=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):B===null||B===ki||B===Ss?H=s.DEPTH_COMPONENT24:B===an?H=s.DEPTH_COMPONENT32F:B===cr&&(H=s.DEPTH_COMPONENT16),H}function C(D,B){return p(D)===!0||D.isFramebufferTexture&&D.minFilter!==xn&&D.minFilter!==mn?Math.log2(Math.max(B.width,B.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?B.mipmaps.length:1}function v(D){const B=D.target;B.removeEventListener("dispose",v),I(B),B.isVideoTexture&&l.delete(B)}function b(D){const B=D.target;B.removeEventListener("dispose",b),y(B)}function I(D){const B=n.get(D);if(B.__webglInit===void 0)return;const H=D.source,et=d.get(H);if(et){const ct=et[B.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&_(D),Object.keys(et).length===0&&d.delete(H)}n.remove(D)}function _(D){const B=n.get(D);s.deleteTexture(B.__webglTexture);const H=D.source,et=d.get(H);delete et[B.__cacheKey],o.memory.textures--}function y(D){const B=n.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),n.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(B.__webglFramebuffer[et]))for(let ct=0;ct<B.__webglFramebuffer[et].length;ct++)s.deleteFramebuffer(B.__webglFramebuffer[et][ct]);else s.deleteFramebuffer(B.__webglFramebuffer[et]);B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer[et])}else{if(Array.isArray(B.__webglFramebuffer))for(let et=0;et<B.__webglFramebuffer.length;et++)s.deleteFramebuffer(B.__webglFramebuffer[et]);else s.deleteFramebuffer(B.__webglFramebuffer);if(B.__webglDepthbuffer&&s.deleteRenderbuffer(B.__webglDepthbuffer),B.__webglMultisampledFramebuffer&&s.deleteFramebuffer(B.__webglMultisampledFramebuffer),B.__webglColorRenderbuffer)for(let et=0;et<B.__webglColorRenderbuffer.length;et++)B.__webglColorRenderbuffer[et]&&s.deleteRenderbuffer(B.__webglColorRenderbuffer[et]);B.__webglDepthRenderbuffer&&s.deleteRenderbuffer(B.__webglDepthRenderbuffer)}const H=D.textures;for(let et=0,ct=H.length;et<ct;et++){const nt=n.get(H[et]);nt.__webglTexture&&(s.deleteTexture(nt.__webglTexture),o.memory.textures--),n.remove(H[et])}n.remove(D)}let T=0;function S(){T=0}function w(){const D=T;return D>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+i.maxTextures),T+=1,D}function F(D){const B=[];return B.push(D.wrapS),B.push(D.wrapT),B.push(D.wrapR||0),B.push(D.magFilter),B.push(D.minFilter),B.push(D.anisotropy),B.push(D.internalFormat),B.push(D.format),B.push(D.type),B.push(D.generateMipmaps),B.push(D.premultiplyAlpha),B.push(D.flipY),B.push(D.unpackAlignment),B.push(D.colorSpace),B.join()}function N(D,B){const H=n.get(D);if(D.isVideoTexture&&mt(D),D.isRenderTargetTexture===!1&&D.version>0&&H.__version!==D.version){const et=D.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(H,D,B);return}}e.bindTexture(s.TEXTURE_2D,H.__webglTexture,s.TEXTURE0+B)}function U(D,B){const H=n.get(D);if(D.version>0&&H.__version!==D.version){V(H,D,B);return}e.bindTexture(s.TEXTURE_2D_ARRAY,H.__webglTexture,s.TEXTURE0+B)}function k(D,B){const H=n.get(D);if(D.version>0&&H.__version!==D.version){V(H,D,B);return}e.bindTexture(s.TEXTURE_3D,H.__webglTexture,s.TEXTURE0+B)}function Q(D,B){const H=n.get(D);if(D.version>0&&H.__version!==D.version){st(H,D,B);return}e.bindTexture(s.TEXTURE_CUBE_MAP,H.__webglTexture,s.TEXTURE0+B)}const q={[Is]:s.REPEAT,[kn]:s.CLAMP_TO_EDGE,[Ka]:s.MIRRORED_REPEAT},j={[xn]:s.NEAREST,[Qf]:s.NEAREST_MIPMAP_NEAREST,[wr]:s.NEAREST_MIPMAP_LINEAR,[mn]:s.LINEAR,[Ho]:s.LINEAR_MIPMAP_NEAREST,[zn]:s.LINEAR_MIPMAP_LINEAR},Z={[Of]:s.NEVER,[Xf]:s.ALWAYS,[Gf]:s.LESS,[ru]:s.LEQUAL,[Hf]:s.EQUAL,[qf]:s.GEQUAL,[Vf]:s.GREATER,[Wf]:s.NOTEQUAL};function J(D,B){if(B.type===an&&t.has("OES_texture_float_linear")===!1&&(B.magFilter===mn||B.magFilter===Ho||B.magFilter===wr||B.magFilter===zn||B.minFilter===mn||B.minFilter===Ho||B.minFilter===wr||B.minFilter===zn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(D,s.TEXTURE_WRAP_S,q[B.wrapS]),s.texParameteri(D,s.TEXTURE_WRAP_T,q[B.wrapT]),(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)&&s.texParameteri(D,s.TEXTURE_WRAP_R,q[B.wrapR]),s.texParameteri(D,s.TEXTURE_MAG_FILTER,j[B.magFilter]),s.texParameteri(D,s.TEXTURE_MIN_FILTER,j[B.minFilter]),B.compareFunction&&(s.texParameteri(D,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(D,s.TEXTURE_COMPARE_FUNC,Z[B.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(B.magFilter===xn||B.minFilter!==wr&&B.minFilter!==zn||B.type===an&&t.has("OES_texture_float_linear")===!1)return;if(B.anisotropy>1||n.get(B).__currentAnisotropy){const H=t.get("EXT_texture_filter_anisotropic");s.texParameterf(D,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(B.anisotropy,i.getMaxAnisotropy())),n.get(B).__currentAnisotropy=B.anisotropy}}}function rt(D,B){let H=!1;D.__webglInit===void 0&&(D.__webglInit=!0,B.addEventListener("dispose",v));const et=B.source;let ct=d.get(et);ct===void 0&&(ct={},d.set(et,ct));const nt=F(B);if(nt!==D.__cacheKey){ct[nt]===void 0&&(ct[nt]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,H=!0),ct[nt].usedTimes++;const Pt=ct[D.__cacheKey];Pt!==void 0&&(ct[D.__cacheKey].usedTimes--,Pt.usedTimes===0&&_(B)),D.__cacheKey=nt,D.__webglTexture=ct[nt].texture}return H}function V(D,B,H){let et=s.TEXTURE_2D;(B.isDataArrayTexture||B.isCompressedArrayTexture)&&(et=s.TEXTURE_2D_ARRAY),B.isData3DTexture&&(et=s.TEXTURE_3D);const ct=rt(D,B),nt=B.source;e.bindTexture(et,D.__webglTexture,s.TEXTURE0+H);const Pt=n.get(nt);if(nt.version!==Pt.__version||ct===!0){e.activeTexture(s.TEXTURE0+H);const vt=Ae.getPrimaries(Ae.workingColorSpace),bt=B.colorSpace===Bn?null:Ae.getPrimaries(B.colorSpace),Yt=B.colorSpace===Bn||vt===bt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,B.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,B.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let ft=g(B.image,!1,i.maxTextureSize);ft=kt(B,ft);const Tt=r.convert(B.format,B.colorSpace),zt=r.convert(B.type);let Gt=E(B.internalFormat,Tt,zt,B.colorSpace,B.isVideoTexture);J(et,B);let Lt;const Jt=B.mipmaps,Xt=B.isVideoTexture!==!0,ce=Pt.__version===void 0||ct===!0,O=nt.dataReady,_t=C(B,ft);if(B.isDepthTexture)Gt=M(B.format===bs,B.type),ce&&(Xt?e.texStorage2D(s.TEXTURE_2D,1,Gt,ft.width,ft.height):e.texImage2D(s.TEXTURE_2D,0,Gt,ft.width,ft.height,0,Tt,zt,null));else if(B.isDataTexture)if(Jt.length>0){Xt&&ce&&e.texStorage2D(s.TEXTURE_2D,_t,Gt,Jt[0].width,Jt[0].height);for(let K=0,ot=Jt.length;K<ot;K++)Lt=Jt[K],Xt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Lt.width,Lt.height,Tt,zt,Lt.data):e.texImage2D(s.TEXTURE_2D,K,Gt,Lt.width,Lt.height,0,Tt,zt,Lt.data);B.generateMipmaps=!1}else Xt?(ce&&e.texStorage2D(s.TEXTURE_2D,_t,Gt,ft.width,ft.height),O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ft.width,ft.height,Tt,zt,ft.data)):e.texImage2D(s.TEXTURE_2D,0,Gt,ft.width,ft.height,0,Tt,zt,ft.data);else if(B.isCompressedTexture)if(B.isCompressedArrayTexture){Xt&&ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Gt,Jt[0].width,Jt[0].height,ft.depth);for(let K=0,ot=Jt.length;K<ot;K++)if(Lt=Jt[K],B.format!==Ge)if(Tt!==null)if(Xt){if(O)if(B.layerUpdates.size>0){const St=el(Lt.width,Lt.height,B.format,B.type);for(const wt of B.layerUpdates){const qt=Lt.data.subarray(wt*St/Lt.data.BYTES_PER_ELEMENT,(wt+1)*St/Lt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,wt,Lt.width,Lt.height,1,Tt,qt)}B.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Lt.width,Lt.height,ft.depth,Tt,Lt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,K,Gt,Lt.width,Lt.height,ft.depth,0,Lt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Xt?O&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,K,0,0,0,Lt.width,Lt.height,ft.depth,Tt,zt,Lt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,K,Gt,Lt.width,Lt.height,ft.depth,0,Tt,zt,Lt.data)}else{Xt&&ce&&e.texStorage2D(s.TEXTURE_2D,_t,Gt,Jt[0].width,Jt[0].height);for(let K=0,ot=Jt.length;K<ot;K++)Lt=Jt[K],B.format!==Ge?Tt!==null?Xt?O&&e.compressedTexSubImage2D(s.TEXTURE_2D,K,0,0,Lt.width,Lt.height,Tt,Lt.data):e.compressedTexImage2D(s.TEXTURE_2D,K,Gt,Lt.width,Lt.height,0,Lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Lt.width,Lt.height,Tt,zt,Lt.data):e.texImage2D(s.TEXTURE_2D,K,Gt,Lt.width,Lt.height,0,Tt,zt,Lt.data)}else if(B.isDataArrayTexture)if(Xt){if(ce&&e.texStorage3D(s.TEXTURE_2D_ARRAY,_t,Gt,ft.width,ft.height,ft.depth),O)if(B.layerUpdates.size>0){const K=el(ft.width,ft.height,B.format,B.type);for(const ot of B.layerUpdates){const St=ft.data.subarray(ot*K/ft.data.BYTES_PER_ELEMENT,(ot+1)*K/ft.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,ot,ft.width,ft.height,1,Tt,zt,St)}B.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,Tt,zt,ft.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Gt,ft.width,ft.height,ft.depth,0,Tt,zt,ft.data);else if(B.isData3DTexture)Xt?(ce&&e.texStorage3D(s.TEXTURE_3D,_t,Gt,ft.width,ft.height,ft.depth),O&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,Tt,zt,ft.data)):e.texImage3D(s.TEXTURE_3D,0,Gt,ft.width,ft.height,ft.depth,0,Tt,zt,ft.data);else if(B.isFramebufferTexture){if(ce)if(Xt)e.texStorage2D(s.TEXTURE_2D,_t,Gt,ft.width,ft.height);else{let K=ft.width,ot=ft.height;for(let St=0;St<_t;St++)e.texImage2D(s.TEXTURE_2D,St,Gt,K,ot,0,Tt,zt,null),K>>=1,ot>>=1}}else if(Jt.length>0){if(Xt&&ce){const K=Bt(Jt[0]);e.texStorage2D(s.TEXTURE_2D,_t,Gt,K.width,K.height)}for(let K=0,ot=Jt.length;K<ot;K++)Lt=Jt[K],Xt?O&&e.texSubImage2D(s.TEXTURE_2D,K,0,0,Tt,zt,Lt):e.texImage2D(s.TEXTURE_2D,K,Gt,Tt,zt,Lt);B.generateMipmaps=!1}else if(Xt){if(ce){const K=Bt(ft);e.texStorage2D(s.TEXTURE_2D,_t,Gt,K.width,K.height)}O&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Tt,zt,ft)}else e.texImage2D(s.TEXTURE_2D,0,Gt,Tt,zt,ft);p(B)&&m(et),Pt.__version=nt.version,B.onUpdate&&B.onUpdate(B)}D.__version=B.version}function st(D,B,H){if(B.image.length!==6)return;const et=rt(D,B),ct=B.source;e.bindTexture(s.TEXTURE_CUBE_MAP,D.__webglTexture,s.TEXTURE0+H);const nt=n.get(ct);if(ct.version!==nt.__version||et===!0){e.activeTexture(s.TEXTURE0+H);const Pt=Ae.getPrimaries(Ae.workingColorSpace),vt=B.colorSpace===Bn?null:Ae.getPrimaries(B.colorSpace),bt=B.colorSpace===Bn||Pt===vt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,B.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,B.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,bt);const Yt=B.isCompressedTexture||B.image[0].isCompressedTexture,ft=B.image[0]&&B.image[0].isDataTexture,Tt=[];for(let ot=0;ot<6;ot++)!Yt&&!ft?Tt[ot]=g(B.image[ot],!0,i.maxCubemapSize):Tt[ot]=ft?B.image[ot].image:B.image[ot],Tt[ot]=kt(B,Tt[ot]);const zt=Tt[0],Gt=r.convert(B.format,B.colorSpace),Lt=r.convert(B.type),Jt=E(B.internalFormat,Gt,Lt,B.colorSpace),Xt=B.isVideoTexture!==!0,ce=nt.__version===void 0||et===!0,O=ct.dataReady;let _t=C(B,zt);J(s.TEXTURE_CUBE_MAP,B);let K;if(Yt){Xt&&ce&&e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,Jt,zt.width,zt.height);for(let ot=0;ot<6;ot++){K=Tt[ot].mipmaps;for(let St=0;St<K.length;St++){const wt=K[St];B.format!==Ge?Gt!==null?Xt?O&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,0,0,wt.width,wt.height,Gt,wt.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,Jt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,0,0,wt.width,wt.height,Gt,Lt,wt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St,Jt,wt.width,wt.height,0,Gt,Lt,wt.data)}}}else{if(K=B.mipmaps,Xt&&ce){K.length>0&&_t++;const ot=Bt(Tt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,_t,Jt,ot.width,ot.height)}for(let ot=0;ot<6;ot++)if(ft){Xt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Tt[ot].width,Tt[ot].height,Gt,Lt,Tt[ot].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Jt,Tt[ot].width,Tt[ot].height,0,Gt,Lt,Tt[ot].data);for(let St=0;St<K.length;St++){const qt=K[St].image[ot].image;Xt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,0,0,qt.width,qt.height,Gt,Lt,qt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,Jt,qt.width,qt.height,0,Gt,Lt,qt.data)}}else{Xt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,0,0,Gt,Lt,Tt[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0,Jt,Gt,Lt,Tt[ot]);for(let St=0;St<K.length;St++){const wt=K[St];Xt?O&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,0,0,Gt,Lt,wt.image[ot]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,St+1,Jt,Gt,Lt,wt.image[ot])}}}p(B)&&m(s.TEXTURE_CUBE_MAP),nt.__version=ct.version,B.onUpdate&&B.onUpdate(B)}D.__version=B.version}function ut(D,B,H,et,ct,nt){const Pt=r.convert(H.format,H.colorSpace),vt=r.convert(H.type),bt=E(H.internalFormat,Pt,vt,H.colorSpace),Yt=n.get(B),ft=n.get(H);if(ft.__renderTarget=B,!Yt.__hasExternalTextures){const Tt=Math.max(1,B.width>>nt),zt=Math.max(1,B.height>>nt);ct===s.TEXTURE_3D||ct===s.TEXTURE_2D_ARRAY?e.texImage3D(ct,nt,bt,Tt,zt,B.depth,0,Pt,vt,null):e.texImage2D(ct,nt,bt,Tt,zt,0,Pt,vt,null)}e.bindFramebuffer(s.FRAMEBUFFER,D),It(B)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,et,ct,ft.__webglTexture,0,at(B)):(ct===s.TEXTURE_2D||ct>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,et,ct,ft.__webglTexture,nt),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ht(D,B,H){if(s.bindRenderbuffer(s.RENDERBUFFER,D),B.depthBuffer){const et=B.depthTexture,ct=et&&et.isDepthTexture?et.type:null,nt=M(B.stencilBuffer,ct),Pt=B.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,vt=at(B);It(B)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,vt,nt,B.width,B.height):H?s.renderbufferStorageMultisample(s.RENDERBUFFER,vt,nt,B.width,B.height):s.renderbufferStorage(s.RENDERBUFFER,nt,B.width,B.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Pt,s.RENDERBUFFER,D)}else{const et=B.textures;for(let ct=0;ct<et.length;ct++){const nt=et[ct],Pt=r.convert(nt.format,nt.colorSpace),vt=r.convert(nt.type),bt=E(nt.internalFormat,Pt,vt,nt.colorSpace),Yt=at(B);H&&It(B)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Yt,bt,B.width,B.height):It(B)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Yt,bt,B.width,B.height):s.renderbufferStorage(s.RENDERBUFFER,bt,B.width,B.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function tt(D,B){if(B&&B.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,D),!(B.depthTexture&&B.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const et=n.get(B.depthTexture);et.__renderTarget=B,(!et.__webglTexture||B.depthTexture.image.width!==B.width||B.depthTexture.image.height!==B.height)&&(B.depthTexture.image.width=B.width,B.depthTexture.image.height=B.height,B.depthTexture.needsUpdate=!0),N(B.depthTexture,0);const ct=et.__webglTexture,nt=at(B);if(B.depthTexture.format===Es)It(B)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ct,0);else if(B.depthTexture.format===bs)It(B)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0,nt):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ct,0);else throw new Error("Unknown depthTexture format")}function xt(D){const B=n.get(D),H=D.isWebGLCubeRenderTarget===!0;if(B.__boundDepthTexture!==D.depthTexture){const et=D.depthTexture;if(B.__depthDisposeCallback&&B.__depthDisposeCallback(),et){const ct=()=>{delete B.__boundDepthTexture,delete B.__depthDisposeCallback,et.removeEventListener("dispose",ct)};et.addEventListener("dispose",ct),B.__depthDisposeCallback=ct}B.__boundDepthTexture=et}if(D.depthTexture&&!B.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");tt(B.__webglFramebuffer,D)}else if(H){B.__webglDepthbuffer=[];for(let et=0;et<6;et++)if(e.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer[et]),B.__webglDepthbuffer[et]===void 0)B.__webglDepthbuffer[et]=s.createRenderbuffer(),ht(B.__webglDepthbuffer[et],D,!1);else{const ct=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,nt=B.__webglDepthbuffer[et];s.bindRenderbuffer(s.RENDERBUFFER,nt),s.framebufferRenderbuffer(s.FRAMEBUFFER,ct,s.RENDERBUFFER,nt)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,B.__webglFramebuffer),B.__webglDepthbuffer===void 0)B.__webglDepthbuffer=s.createRenderbuffer(),ht(B.__webglDepthbuffer,D,!1);else{const et=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=B.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,et,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Mt(D,B,H){const et=n.get(D);B!==void 0&&ut(et.__webglFramebuffer,D,D.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),H!==void 0&&xt(D)}function Dt(D){const B=D.texture,H=n.get(D),et=n.get(B);D.addEventListener("dispose",b);const ct=D.textures,nt=D.isWebGLCubeRenderTarget===!0,Pt=ct.length>1;if(Pt||(et.__webglTexture===void 0&&(et.__webglTexture=s.createTexture()),et.__version=B.version,o.memory.textures++),nt){H.__webglFramebuffer=[];for(let vt=0;vt<6;vt++)if(B.mipmaps&&B.mipmaps.length>0){H.__webglFramebuffer[vt]=[];for(let bt=0;bt<B.mipmaps.length;bt++)H.__webglFramebuffer[vt][bt]=s.createFramebuffer()}else H.__webglFramebuffer[vt]=s.createFramebuffer()}else{if(B.mipmaps&&B.mipmaps.length>0){H.__webglFramebuffer=[];for(let vt=0;vt<B.mipmaps.length;vt++)H.__webglFramebuffer[vt]=s.createFramebuffer()}else H.__webglFramebuffer=s.createFramebuffer();if(Pt)for(let vt=0,bt=ct.length;vt<bt;vt++){const Yt=n.get(ct[vt]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=s.createTexture(),o.memory.textures++)}if(D.samples>0&&It(D)===!1){H.__webglMultisampledFramebuffer=s.createFramebuffer(),H.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let vt=0;vt<ct.length;vt++){const bt=ct[vt];H.__webglColorRenderbuffer[vt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,H.__webglColorRenderbuffer[vt]);const Yt=r.convert(bt.format,bt.colorSpace),ft=r.convert(bt.type),Tt=E(bt.internalFormat,Yt,ft,bt.colorSpace,D.isXRRenderTarget===!0),zt=at(D);s.renderbufferStorageMultisample(s.RENDERBUFFER,zt,Tt,D.width,D.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+vt,s.RENDERBUFFER,H.__webglColorRenderbuffer[vt])}s.bindRenderbuffer(s.RENDERBUFFER,null),D.depthBuffer&&(H.__webglDepthRenderbuffer=s.createRenderbuffer(),ht(H.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(nt){e.bindTexture(s.TEXTURE_CUBE_MAP,et.__webglTexture),J(s.TEXTURE_CUBE_MAP,B);for(let vt=0;vt<6;vt++)if(B.mipmaps&&B.mipmaps.length>0)for(let bt=0;bt<B.mipmaps.length;bt++)ut(H.__webglFramebuffer[vt][bt],D,B,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,bt);else ut(H.__webglFramebuffer[vt],D,B,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0);p(B)&&m(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let vt=0,bt=ct.length;vt<bt;vt++){const Yt=ct[vt],ft=n.get(Yt);e.bindTexture(s.TEXTURE_2D,ft.__webglTexture),J(s.TEXTURE_2D,Yt),ut(H.__webglFramebuffer,D,Yt,s.COLOR_ATTACHMENT0+vt,s.TEXTURE_2D,0),p(Yt)&&m(s.TEXTURE_2D)}e.unbindTexture()}else{let vt=s.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(vt=D.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(vt,et.__webglTexture),J(vt,B),B.mipmaps&&B.mipmaps.length>0)for(let bt=0;bt<B.mipmaps.length;bt++)ut(H.__webglFramebuffer[bt],D,B,s.COLOR_ATTACHMENT0,vt,bt);else ut(H.__webglFramebuffer,D,B,s.COLOR_ATTACHMENT0,vt,0);p(B)&&m(vt),e.unbindTexture()}D.depthBuffer&&xt(D)}function $(D){const B=D.textures;for(let H=0,et=B.length;H<et;H++){const ct=B[H];if(p(ct)){const nt=x(D),Pt=n.get(ct).__webglTexture;e.bindTexture(nt,Pt),m(nt),e.unbindTexture()}}}const lt=[],L=[];function yt(D){if(D.samples>0){if(It(D)===!1){const B=D.textures,H=D.width,et=D.height;let ct=s.COLOR_BUFFER_BIT;const nt=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Pt=n.get(D),vt=B.length>1;if(vt)for(let bt=0;bt<B.length;bt++)e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let bt=0;bt<B.length;bt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ct|=s.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ct|=s.STENCIL_BUFFER_BIT)),vt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);const Yt=n.get(B[bt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Yt,0)}s.blitFramebuffer(0,0,H,et,0,0,H,et,ct,s.NEAREST),c===!0&&(lt.length=0,L.length=0,lt.push(s.COLOR_ATTACHMENT0+bt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(lt.push(nt),L.push(nt),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,L)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,lt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),vt)for(let bt=0;bt<B.length;bt++){e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.RENDERBUFFER,Pt.__webglColorRenderbuffer[bt]);const Yt=n.get(B[bt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,Pt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+bt,s.TEXTURE_2D,Yt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&c){const B=D.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[B])}}}function at(D){return Math.min(i.maxSamples,D.samples)}function It(D){const B=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&B.__useRenderToTexture!==!1}function mt(D){const B=o.render.frame;l.get(D)!==B&&(l.set(D,B),D.update())}function kt(D,B){const H=D.colorSpace,et=D.format,ct=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||H!==Vi&&H!==Bn&&(Ae.getTransfer(H)===Ee?(et!==Ge||ct!==Qe)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),B}function Bt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=w,this.resetTextureUnits=S,this.setTexture2D=N,this.setTexture2DArray=U,this.setTexture3D=k,this.setTextureCube=Q,this.rebindTextures=Mt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=$,this.updateMultisampleRenderTarget=yt,this.setupDepthRenderbuffer=xt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=It}function ug(s,t){function e(n,i=Bn){let r;const o=Ae.getTransfer(i);if(n===Qe)return s.UNSIGNED_BYTE;if(n===Bc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===Tc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===$l)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===jl)return s.BYTE;if(n===Zl)return s.SHORT;if(n===cr)return s.UNSIGNED_SHORT;if(n===bc)return s.INT;if(n===ki)return s.UNSIGNED_INT;if(n===an)return s.FLOAT;if(n===Rn)return s.HALF_FLOAT;if(n===tu)return s.ALPHA;if(n===eu)return s.RGB;if(n===Ge)return s.RGBA;if(n===nu)return s.LUMINANCE;if(n===iu)return s.LUMINANCE_ALPHA;if(n===Es)return s.DEPTH_COMPONENT;if(n===bs)return s.DEPTH_STENCIL;if(n===gi)return s.RED;if(n===Rc)return s.RED_INTEGER;if(n===Qi)return s.RG;if(n===Dc)return s.RG_INTEGER;if(n===Lc)return s.RGBA_INTEGER;if(n===ao||n===$s||n===co||n===tr)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ao)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===$s)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===co)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ao||n===ja||n===po||n===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===po)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===mo||n===go||n===xo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===mo||n===go)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xo)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===hr||n===$a||n===tc||n===ec||n===lr||n===nc||n===ic||n===sc||n===rc||n===oc||n===ac||n===cc||n===hc||n===lc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===hr)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===$a)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===tc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ec)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lr)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===nc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ic)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===sc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===rc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ac)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===cc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===er||n===uc||n===Eo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===er)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===uc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Eo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===su||n===fc||n===Ac||n===dc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===er)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ac)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===dc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}class fg extends hn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Ce extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Ag={type:"move"};class ma{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,o=null;const a=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(const g of t.hand.values()){const p=e.getJointPose(g,n),m=this._getHandJoint(h,g);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const l=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=l.position.distanceTo(f.position),u=.02,A=.005;h.inputState.pinching&&d>u+A?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=u-A&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ag)))}return a!==null&&(a.visible=i!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const dg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pg=`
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

}`;class mg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const i=new He,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new Gn({vertexShader:dg,fragmentShader:pg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Nt(new Ze(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gg extends Ds{constructor(t,e){super();const n=this;let i=null,r=1,o=null,a="local-floor",c=1,h=null,l=null,f=null,d=null,u=null,A=null;const g=new mg,p=e.getContextAttributes();let m=null,x=null;const E=[],M=[],C=new At;let v=null;const b=new hn;b.viewport=new ve;const I=new hn;I.viewport=new ve;const _=[b,I],y=new fg;let T=null,S=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let st=E[V];return st===void 0&&(st=new ma,E[V]=st),st.getTargetRaySpace()},this.getControllerGrip=function(V){let st=E[V];return st===void 0&&(st=new ma,E[V]=st),st.getGripSpace()},this.getHand=function(V){let st=E[V];return st===void 0&&(st=new ma,E[V]=st),st.getHandSpace()};function w(V){const st=M.indexOf(V.inputSource);if(st===-1)return;const ut=E[st];ut!==void 0&&(ut.update(V.inputSource,V.frame,h||o),ut.dispatchEvent({type:V.type,data:V.inputSource}))}function F(){i.removeEventListener("select",w),i.removeEventListener("selectstart",w),i.removeEventListener("selectend",w),i.removeEventListener("squeeze",w),i.removeEventListener("squeezestart",w),i.removeEventListener("squeezeend",w),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",N);for(let V=0;V<E.length;V++){const st=M[V];st!==null&&(M[V]=null,E[V].disconnect(st))}T=null,S=null,g.reset(),t.setRenderTarget(m),u=null,d=null,f=null,i=null,x=null,rt.stop(),n.isPresenting=!1,t.setPixelRatio(v),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return d!==null?d:u},this.getBinding=function(){return f},this.getFrame=function(){return A},this.getSession=function(){return i},this.setSession=async function(V){if(i=V,i!==null){if(m=t.getRenderTarget(),i.addEventListener("select",w),i.addEventListener("selectstart",w),i.addEventListener("selectend",w),i.addEventListener("squeeze",w),i.addEventListener("squeezestart",w),i.addEventListener("squeezeend",w),i.addEventListener("end",F),i.addEventListener("inputsourceschange",N),p.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(C),i.renderState.layers===void 0){const st={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(i,e,st),i.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),x=new zi(u.framebufferWidth,u.framebufferHeight,{format:Ge,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:p.stencil})}else{let st=null,ut=null,ht=null;p.depth&&(ht=p.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=p.stencil?bs:Es,ut=p.stencil?Ss:ki);const tt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:r};f=new XRWebGLBinding(i,e),d=f.createProjectionLayer(tt),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new zi(d.textureWidth,d.textureHeight,{format:Ge,type:Qe,depthTexture:new xu(d.textureWidth,d.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:p.stencil,colorSpace:t.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await i.requestReferenceSpace(a),rt.setContext(i),rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(V){for(let st=0;st<V.removed.length;st++){const ut=V.removed[st],ht=M.indexOf(ut);ht>=0&&(M[ht]=null,E[ht].disconnect(ut))}for(let st=0;st<V.added.length;st++){const ut=V.added[st];let ht=M.indexOf(ut);if(ht===-1){for(let xt=0;xt<E.length;xt++)if(xt>=M.length){M.push(ut),ht=xt;break}else if(M[xt]===null){M[xt]=ut,ht=xt;break}if(ht===-1)break}const tt=E[ht];tt&&tt.connect(ut)}}const U=new P,k=new P;function Q(V,st,ut){U.setFromMatrixPosition(st.matrixWorld),k.setFromMatrixPosition(ut.matrixWorld);const ht=U.distanceTo(k),tt=st.projectionMatrix.elements,xt=ut.projectionMatrix.elements,Mt=tt[14]/(tt[10]-1),Dt=tt[14]/(tt[10]+1),$=(tt[9]+1)/tt[5],lt=(tt[9]-1)/tt[5],L=(tt[8]-1)/tt[0],yt=(xt[8]+1)/xt[0],at=Mt*L,It=Mt*yt,mt=ht/(-L+yt),kt=mt*-L;if(st.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(kt),V.translateZ(mt),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),tt[10]===-1)V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse);else{const Bt=Mt+mt,D=Dt+mt,B=at-kt,H=It+(ht-kt),et=$*Dt/D*Bt,ct=lt*Dt/D*Bt;V.projectionMatrix.makePerspective(B,H,et,ct,Bt,D),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function q(V,st){st===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(st.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(i===null)return;let st=V.near,ut=V.far;g.texture!==null&&(g.depthNear>0&&(st=g.depthNear),g.depthFar>0&&(ut=g.depthFar)),y.near=I.near=b.near=st,y.far=I.far=b.far=ut,(T!==y.near||S!==y.far)&&(i.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,S=y.far),b.layers.mask=V.layers.mask|2,I.layers.mask=V.layers.mask|4,y.layers.mask=b.layers.mask|I.layers.mask;const ht=V.parent,tt=y.cameras;q(y,ht);for(let xt=0;xt<tt.length;xt++)q(tt[xt],ht);tt.length===2?Q(y,b,I):y.projectionMatrix.copy(b.projectionMatrix),j(V,y,ht)};function j(V,st,ut){ut===null?V.matrix.copy(st.matrixWorld):(V.matrix.copy(ut.matrixWorld),V.matrix.invert(),V.matrix.multiply(st.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(st.projectionMatrix),V.projectionMatrixInverse.copy(st.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Bs*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&u===null))return c},this.setFoveation=function(V){c=V,d!==null&&(d.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(y)};let Z=null;function J(V,st){if(l=st.getViewerPose(h||o),A=st,l!==null){const ut=l.views;u!==null&&(t.setRenderTargetFramebuffer(x,u.framebuffer),t.setRenderTarget(x));let ht=!1;ut.length!==y.cameras.length&&(y.cameras.length=0,ht=!0);for(let xt=0;xt<ut.length;xt++){const Mt=ut[xt];let Dt=null;if(u!==null)Dt=u.getViewport(Mt);else{const lt=f.getViewSubImage(d,Mt);Dt=lt.viewport,xt===0&&(t.setRenderTargetTextures(x,lt.colorTexture,d.ignoreDepthValues?void 0:lt.depthStencilTexture),t.setRenderTarget(x))}let $=_[xt];$===void 0&&($=new hn,$.layers.enable(xt),$.viewport=new ve,_[xt]=$),$.matrix.fromArray(Mt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(Mt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),xt===0&&(y.matrix.copy($.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ht===!0&&y.cameras.push($)}const tt=i.enabledFeatures;if(tt&&tt.includes("depth-sensing")){const xt=f.getDepthInformation(ut[0]);xt&&xt.isValid&&xt.texture&&g.init(t,xt,i.renderState)}}for(let ut=0;ut<E.length;ut++){const ht=M[ut],tt=E[ut];ht!==null&&tt!==void 0&&tt.update(ht,st,h||o)}Z&&Z(V,st),st.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:st}),A=null}const rt=new mu;rt.setAnimationLoop(J),this.setAnimationLoop=function(V){Z=V},this.dispose=function(){}}}const Bi=new Ve,xg=new $t;function Eg(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,Au(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function i(p,m,x,E,M){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(p,m):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),l(p,m)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&u(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),A(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),g(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?c(p,m,x,E):m.isSpriteMaterial?h(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ke&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ke&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const x=t.get(m),E=x.envMap,M=x.envMapRotation;E&&(p.envMap.value=E,Bi.copy(M),Bi.x*=-1,Bi.y*=-1,Bi.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(Bi.y*=-1,Bi.z*=-1),p.envMapRotation.value.setFromMatrix4(xg.makeRotationFromEuler(Bi)),p.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,x,E){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=E*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function u(p,m,x){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ke&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function A(p,m){m.matcap&&(p.matcap.value=m.matcap)}function g(p,m){const x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Mg(s,t,e,n){let i={},r={},o=[];const a=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,E){const M=E.program;n.uniformBlockBinding(x,M)}function h(x,E){let M=i[x.id];M===void 0&&(A(x),M=l(x),i[x.id]=M,x.addEventListener("dispose",p));const C=E.program;n.updateUBOMapping(x,C);const v=t.render.frame;r[x.id]!==v&&(d(x),r[x.id]=v)}function l(x){const E=f();x.__bindingPointIndex=E;const M=s.createBuffer(),C=x.__size,v=x.usage;return s.bindBuffer(s.UNIFORM_BUFFER,M),s.bufferData(s.UNIFORM_BUFFER,C,v),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,E,M),M}function f(){for(let x=0;x<a;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){const E=i[x.id],M=x.uniforms,C=x.__cache;s.bindBuffer(s.UNIFORM_BUFFER,E);for(let v=0,b=M.length;v<b;v++){const I=Array.isArray(M[v])?M[v]:[M[v]];for(let _=0,y=I.length;_<y;_++){const T=I[_];if(u(T,v,_,C)===!0){const S=T.__offset,w=Array.isArray(T.value)?T.value:[T.value];let F=0;for(let N=0;N<w.length;N++){const U=w[N],k=g(U);typeof U=="number"||typeof U=="boolean"?(T.__data[0]=U,s.bufferSubData(s.UNIFORM_BUFFER,S+F,T.__data)):U.isMatrix3?(T.__data[0]=U.elements[0],T.__data[1]=U.elements[1],T.__data[2]=U.elements[2],T.__data[3]=0,T.__data[4]=U.elements[3],T.__data[5]=U.elements[4],T.__data[6]=U.elements[5],T.__data[7]=0,T.__data[8]=U.elements[6],T.__data[9]=U.elements[7],T.__data[10]=U.elements[8],T.__data[11]=0):(U.toArray(T.__data,F),F+=k.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,S,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function u(x,E,M,C){const v=x.value,b=E+"_"+M;if(C[b]===void 0)return typeof v=="number"||typeof v=="boolean"?C[b]=v:C[b]=v.clone(),!0;{const I=C[b];if(typeof v=="number"||typeof v=="boolean"){if(I!==v)return C[b]=v,!0}else if(I.equals(v)===!1)return I.copy(v),!0}return!1}function A(x){const E=x.uniforms;let M=0;const C=16;for(let b=0,I=E.length;b<I;b++){const _=Array.isArray(E[b])?E[b]:[E[b]];for(let y=0,T=_.length;y<T;y++){const S=_[y],w=Array.isArray(S.value)?S.value:[S.value];for(let F=0,N=w.length;F<N;F++){const U=w[F],k=g(U),Q=M%C,q=Q%k.boundary,j=Q+q;M+=q,j!==0&&C-j<k.storage&&(M+=C-j),S.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),S.__offset=M,M+=k.storage}}}const v=M%C;return v>0&&(M+=C-v),x.__size=M,x.__cache={},this}function g(x){const E={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(E.boundary=4,E.storage=4):x.isVector2?(E.boundary=8,E.storage=8):x.isVector3||x.isColor?(E.boundary=16,E.storage=12):x.isVector4?(E.boundary=16,E.storage=16):x.isMatrix3?(E.boundary=48,E.storage=48):x.isMatrix4?(E.boundary=64,E.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),E}function p(x){const E=x.target;E.removeEventListener("dispose",p);const M=o.indexOf(E.__bindingPointIndex);o.splice(M,1),s.deleteBuffer(i[E.id]),delete i[E.id],delete r[E.id]}function m(){for(const x in i)s.deleteBuffer(i[x]);o=[],i={},r={}}return{bind:c,update:h,dispose:m}}class vg{constructor(t={}){const{canvas:e=lA(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let u;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=n.getContextAttributes().alpha}else u=o;const A=new Uint32Array(4),g=new Int32Array(4);let p=null,m=null;const x=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Be,this.toneMapping=Mi,this.toneMappingExposure=1;const M=this;let C=!1,v=0,b=0,I=null,_=-1,y=null;const T=new ve,S=new ve;let w=null;const F=new Y(0);let N=0,U=e.width,k=e.height,Q=1,q=null,j=null;const Z=new ve(0,0,U,k),J=new ve(0,0,U,k);let rt=!1;const V=new Qc;let st=!1,ut=!1;const ht=new $t,tt=new $t,xt=new P,Mt=new ve,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $=!1;function lt(){return I===null?Q:1}let L=n;function yt(R,z){return e.getContext(R,z)}try{const R={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:l,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Sc}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",St,!1),e.addEventListener("webglcontextcreationerror",wt,!1),L===null){const z="webgl2";if(L=yt(z,R),L===null)throw yt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let at,It,mt,kt,Bt,D,B,H,et,ct,nt,Pt,vt,bt,Yt,ft,Tt,zt,Gt,Lt,Jt,Xt,ce,O;function _t(){at=new I0(L),at.init(),Xt=new ug(L,at),It=new M0(L,at,t,Xt),mt=new cg(L,at),It.reverseDepthBuffer&&d&&mt.buffers.depth.setReversed(!0),kt=new B0(L),Bt=new Xm,D=new lg(L,at,mt,Bt,It,Xt,kt),B=new y0(M),H=new C0(M),et=new FA(L),ce=new x0(L,et),ct=new S0(L,et,kt,ce),nt=new R0(L,ct,et,kt),Gt=new T0(L,It,D),ft=new v0(Bt),Pt=new qm(M,B,H,at,It,ce,ft),vt=new Eg(M,Bt),bt=new Jm,Yt=new eg(at),zt=new g0(M,B,H,mt,nt,u,c),Tt=new og(M,nt,It),O=new Mg(L,kt,It,mt),Lt=new E0(L,at,kt),Jt=new b0(L,at,kt),kt.programs=Pt.programs,M.capabilities=It,M.extensions=at,M.properties=Bt,M.renderLists=bt,M.shadowMap=Tt,M.state=mt,M.info=kt}_t();const K=new gg(M,L);this.xr=K,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const R=at.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=at.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(R){R!==void 0&&(Q=R,this.setSize(U,k,!1))},this.getSize=function(R){return R.set(U,k)},this.setSize=function(R,z,W=!0){if(K.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=R,k=z,e.width=Math.floor(R*Q),e.height=Math.floor(z*Q),W===!0&&(e.style.width=R+"px",e.style.height=z+"px"),this.setViewport(0,0,R,z)},this.getDrawingBufferSize=function(R){return R.set(U*Q,k*Q).floor()},this.setDrawingBufferSize=function(R,z,W){U=R,k=z,Q=W,e.width=Math.floor(R*W),e.height=Math.floor(z*W),this.setViewport(0,0,R,z)},this.getCurrentViewport=function(R){return R.copy(T)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,z,W,X){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,z,W,X),mt.viewport(T.copy(Z).multiplyScalar(Q).round())},this.getScissor=function(R){return R.copy(J)},this.setScissor=function(R,z,W,X){R.isVector4?J.set(R.x,R.y,R.z,R.w):J.set(R,z,W,X),mt.scissor(S.copy(J).multiplyScalar(Q).round())},this.getScissorTest=function(){return rt},this.setScissorTest=function(R){mt.setScissorTest(rt=R)},this.setOpaqueSort=function(R){q=R},this.setTransparentSort=function(R){j=R},this.getClearColor=function(R){return R.copy(zt.getClearColor())},this.setClearColor=function(){zt.setClearColor.apply(zt,arguments)},this.getClearAlpha=function(){return zt.getClearAlpha()},this.setClearAlpha=function(){zt.setClearAlpha.apply(zt,arguments)},this.clear=function(R=!0,z=!0,W=!0){let X=0;if(R){let G=!1;if(I!==null){const dt=I.texture.format;G=dt===Lc||dt===Dc||dt===Rc}if(G){const dt=I.texture.type,gt=dt===Qe||dt===ki||dt===cr||dt===Ss||dt===Bc||dt===Tc,Rt=zt.getClearColor(),Ut=zt.getClearAlpha(),Vt=Rt.r,Wt=Rt.g,Ft=Rt.b;gt?(A[0]=Vt,A[1]=Wt,A[2]=Ft,A[3]=Ut,L.clearBufferuiv(L.COLOR,0,A)):(g[0]=Vt,g[1]=Wt,g[2]=Ft,g[3]=Ut,L.clearBufferiv(L.COLOR,0,g))}else X|=L.COLOR_BUFFER_BIT}z&&(X|=L.DEPTH_BUFFER_BIT),W&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",St,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),bt.dispose(),Yt.dispose(),Bt.dispose(),B.dispose(),H.dispose(),nt.dispose(),ce.dispose(),O.dispose(),Pt.dispose(),K.dispose(),K.removeEventListener("sessionstart",vr),K.removeEventListener("sessionend",yr),Wn.stop()};function ot(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function St(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const R=kt.autoReset,z=Tt.enabled,W=Tt.autoUpdate,X=Tt.needsUpdate,G=Tt.type;_t(),kt.autoReset=R,Tt.enabled=z,Tt.autoUpdate=W,Tt.needsUpdate=X,Tt.type=G}function wt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function qt(R){const z=R.target;z.removeEventListener("dispose",qt),_e(z)}function _e(R){Re(R),Bt.remove(R)}function Re(R){const z=Bt.get(R).programs;z!==void 0&&(z.forEach(function(W){Pt.releaseProgram(W)}),R.isShaderMaterial&&Pt.releaseShaderCache(R))}this.renderBufferDirect=function(R,z,W,X,G,dt){z===null&&(z=Dt);const gt=G.isMesh&&G.matrixWorld.determinant()<0,Rt=Ue(R,z,W,X,G);mt.setMaterial(X,gt);let Ut=W.index,Vt=1;if(X.wireframe===!0){if(Ut=ct.getWireframeAttribute(W),Ut===void 0)return;Vt=2}const Wt=W.drawRange,Ft=W.attributes.position;let re=Wt.start*Vt,ge=(Wt.start+Wt.count)*Vt;dt!==null&&(re=Math.max(re,dt.start*Vt),ge=Math.min(ge,(dt.start+dt.count)*Vt)),Ut!==null?(re=Math.max(re,0),ge=Math.min(ge,Ut.count)):Ft!=null&&(re=Math.max(re,0),ge=Math.min(ge,Ft.count));const xe=ge-re;if(xe<0||xe===1/0)return;ce.setup(G,X,Rt,W,Ut);let ze,he=Lt;if(Ut!==null&&(ze=et.get(Ut),he=Jt,he.setIndex(ze)),G.isMesh)X.wireframe===!0?(mt.setLineWidth(X.wireframeLinewidth*lt()),he.setMode(L.LINES)):he.setMode(L.TRIANGLES);else if(G.isLine){let Qt=X.linewidth;Qt===void 0&&(Qt=1),mt.setLineWidth(Qt*lt()),G.isLineSegments?he.setMode(L.LINES):G.isLineLoop?he.setMode(L.LINE_LOOP):he.setMode(L.LINE_STRIP)}else G.isPoints?he.setMode(L.POINTS):G.isSprite&&he.setMode(L.TRIANGLES);if(G.isBatchedMesh)if(G._multiDrawInstances!==null)he.renderMultiDrawInstances(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount,G._multiDrawInstances);else if(at.get("WEBGL_multi_draw"))he.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else{const Qt=G._multiDrawStarts,cn=G._multiDrawCounts,le=G._multiDrawCount,wn=Ut?et.get(Ut).bytesPerElement:1,Ji=Bt.get(X).currentProgram.getUniforms();for(let un=0;un<le;un++)Ji.setValue(L,"_gl_DrawID",un),he.render(Qt[un]/wn,cn[un])}else if(G.isInstancedMesh)he.renderInstances(re,xe,G.count);else if(W.isInstancedBufferGeometry){const Qt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,cn=Math.min(W.instanceCount,Qt);he.renderInstances(re,xe,cn)}else he.render(re,xe)};function Kt(R,z,W){R.transparent===!0&&R.side===on&&R.forceSinglePass===!1?(R.side=Ke,R.needsUpdate=!0,Et(R,z,W),R.side=yi,R.needsUpdate=!0,Et(R,z,W),R.side=on):Et(R,z,W)}this.compile=function(R,z,W=null){W===null&&(W=R),m=Yt.get(W),m.init(z),E.push(m),W.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),R!==W&&R.traverseVisible(function(G){G.isLight&&G.layers.test(z.layers)&&(m.pushLight(G),G.castShadow&&m.pushShadow(G))}),m.setupLights();const X=new Set;return R.traverse(function(G){if(!(G.isMesh||G.isPoints||G.isLine||G.isSprite))return;const dt=G.material;if(dt)if(Array.isArray(dt))for(let gt=0;gt<dt.length;gt++){const Rt=dt[gt];Kt(Rt,W,G),X.add(Rt)}else Kt(dt,W,G),X.add(dt)}),E.pop(),m=null,X},this.compileAsync=function(R,z,W=null){const X=this.compile(R,z,W);return new Promise(G=>{function dt(){if(X.forEach(function(gt){Bt.get(gt).currentProgram.isReady()&&X.delete(gt)}),X.size===0){G(R);return}setTimeout(dt,10)}at.get("KHR_parallel_shader_compile")!==null?dt():setTimeout(dt,10)})};let We=null;function ln(R){We&&We(R)}function vr(){Wn.stop()}function yr(){Wn.start()}const Wn=new mu;Wn.setAnimationLoop(ln),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(R){We=R,K.setAnimationLoop(R),R===null?Wn.stop():Wn.start()},K.addEventListener("sessionstart",vr),K.addEventListener("sessionend",yr),this.render=function(R,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(K.cameraAutoUpdate===!0&&K.updateCamera(z),z=K.getCamera()),R.isScene===!0&&R.onBeforeRender(M,R,z,I),m=Yt.get(R,E.length),m.init(z),E.push(m),tt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),V.setFromProjectionMatrix(tt),ut=this.localClippingEnabled,st=ft.init(this.clippingPlanes,ut),p=bt.get(R,x.length),p.init(),x.push(p),K.enabled===!0&&K.isPresenting===!0){const dt=M.xr.getDepthSensingMesh();dt!==null&&Us(dt,z,-1/0,M.sortObjects)}Us(R,z,0,M.sortObjects),p.finish(),M.sortObjects===!0&&p.sort(q,j),$=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,$&&zt.addToRenderList(p,R),this.info.render.frame++,st===!0&&ft.beginShadows();const W=m.state.shadowsArray;Tt.render(W,R,z),st===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset();const X=p.opaque,G=p.transmissive;if(m.setupLights(),z.isArrayCamera){const dt=z.cameras;if(G.length>0)for(let gt=0,Rt=dt.length;gt<Rt;gt++){const Ut=dt[gt];_r(X,G,R,Ut)}$&&zt.render(R);for(let gt=0,Rt=dt.length;gt<Rt;gt++){const Ut=dt[gt];ri(p,R,Ut,Ut.viewport)}}else G.length>0&&_r(X,G,R,z),$&&zt.render(R),ri(p,R,z);I!==null&&(D.updateMultisampleRenderTarget(I),D.updateRenderTargetMipmap(I)),R.isScene===!0&&R.onAfterRender(M,R,z),ce.resetDefaultState(),_=-1,y=null,E.pop(),E.length>0?(m=E[E.length-1],st===!0&&ft.setGlobalState(M.clippingPlanes,m.state.camera)):m=null,x.pop(),x.length>0?p=x[x.length-1]:p=null};function Us(R,z,W,X){if(R.visible===!1)return;if(R.layers.test(z.layers)){if(R.isGroup)W=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(z);else if(R.isLight)m.pushLight(R),R.castShadow&&m.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||V.intersectsSprite(R)){X&&Mt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(tt);const gt=nt.update(R),Rt=R.material;Rt.visible&&p.push(R,gt,Rt,W,Mt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||V.intersectsObject(R))){const gt=nt.update(R),Rt=R.material;if(X&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Mt.copy(R.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Mt.copy(gt.boundingSphere.center)),Mt.applyMatrix4(R.matrixWorld).applyMatrix4(tt)),Array.isArray(Rt)){const Ut=gt.groups;for(let Vt=0,Wt=Ut.length;Vt<Wt;Vt++){const Ft=Ut[Vt],re=Rt[Ft.materialIndex];re&&re.visible&&p.push(R,gt,re,W,Mt.z,Ft)}}else Rt.visible&&p.push(R,gt,Rt,W,Mt.z,null)}}const dt=R.children;for(let gt=0,Rt=dt.length;gt<Rt;gt++)Us(dt[gt],z,W,X)}function ri(R,z,W,X){const G=R.opaque,dt=R.transmissive,gt=R.transparent;m.setupLightsView(W),st===!0&&ft.setGlobalState(M.clippingPlanes,W),X&&mt.viewport(T.copy(X)),G.length>0&&_i(G,z,W),dt.length>0&&_i(dt,z,W),gt.length>0&&_i(gt,z,W),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function _r(R,z,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[X.id]===void 0&&(m.state.transmissionRenderTarget[X.id]=new zi(1,1,{generateMipmaps:!0,type:at.has("EXT_color_buffer_half_float")||at.has("EXT_color_buffer_float")?Rn:Qe,minFilter:zn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const dt=m.state.transmissionRenderTarget[X.id],gt=X.viewport||T;dt.setSize(gt.z,gt.w);const Rt=M.getRenderTarget();M.setRenderTarget(dt),M.getClearColor(F),N=M.getClearAlpha(),N<1&&M.setClearColor(16777215,.5),M.clear(),$&&zt.render(W);const Ut=M.toneMapping;M.toneMapping=Mi;const Vt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),m.setupLightsView(X),st===!0&&ft.setGlobalState(M.clippingPlanes,X),_i(R,W,X),D.updateMultisampleRenderTarget(dt),D.updateRenderTargetMipmap(dt),at.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Ft=0,re=z.length;Ft<re;Ft++){const ge=z[Ft],xe=ge.object,ze=ge.geometry,he=ge.material,Qt=ge.group;if(he.side===on&&xe.layers.test(X.layers)){const cn=he.side;he.side=Ke,he.needsUpdate=!0,it(xe,W,X,ze,he,Qt),he.side=cn,he.needsUpdate=!0,Wt=!0}}Wt===!0&&(D.updateMultisampleRenderTarget(dt),D.updateRenderTargetMipmap(dt))}M.setRenderTarget(Rt),M.setClearColor(F,N),Vt!==void 0&&(X.viewport=Vt),M.toneMapping=Ut}function _i(R,z,W){const X=z.isScene===!0?z.overrideMaterial:null;for(let G=0,dt=R.length;G<dt;G++){const gt=R[G],Rt=gt.object,Ut=gt.geometry,Vt=X===null?gt.material:X,Wt=gt.group;Rt.layers.test(W.layers)&&it(Rt,z,W,Ut,Vt,Wt)}}function it(R,z,W,X,G,dt){R.onBeforeRender(M,z,W,X,G,dt),R.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),G.onBeforeRender(M,z,W,X,R,dt),G.transparent===!0&&G.side===on&&G.forceSinglePass===!1?(G.side=Ke,G.needsUpdate=!0,M.renderBufferDirect(W,z,X,G,R,dt),G.side=yi,G.needsUpdate=!0,M.renderBufferDirect(W,z,X,G,R,dt),G.side=on):M.renderBufferDirect(W,z,X,G,R,dt),R.onAfterRender(M,z,W,X,G,dt)}function Et(R,z,W){z.isScene!==!0&&(z=Dt);const X=Bt.get(R),G=m.state.lights,dt=m.state.shadowsArray,gt=G.state.version,Rt=Pt.getParameters(R,G.state,dt,z,W),Ut=Pt.getProgramCacheKey(Rt);let Vt=X.programs;X.environment=R.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(R.isMeshStandardMaterial?H:B).get(R.envMap||X.environment),X.envMapRotation=X.environment!==null&&R.envMap===null?z.environmentRotation:R.envMapRotation,Vt===void 0&&(R.addEventListener("dispose",qt),Vt=new Map,X.programs=Vt);let Wt=Vt.get(Ut);if(Wt!==void 0){if(X.currentProgram===Wt&&X.lightsStateVersion===gt)return ye(R,Rt),Wt}else Rt.uniforms=Pt.getUniforms(R),R.onBeforeCompile(Rt,M),Wt=Pt.acquireProgram(Rt,Ut),Vt.set(Ut,Wt),X.uniforms=Rt.uniforms;const Ft=X.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ft.clippingPlanes=ft.uniform),ye(R,Rt),X.needsLights=Xe(R),X.lightsStateVersion=gt,X.needsLights&&(Ft.ambientLightColor.value=G.state.ambient,Ft.lightProbe.value=G.state.probe,Ft.directionalLights.value=G.state.directional,Ft.directionalLightShadows.value=G.state.directionalShadow,Ft.spotLights.value=G.state.spot,Ft.spotLightShadows.value=G.state.spotShadow,Ft.rectAreaLights.value=G.state.rectArea,Ft.ltc_1.value=G.state.rectAreaLTC1,Ft.ltc_2.value=G.state.rectAreaLTC2,Ft.pointLights.value=G.state.point,Ft.pointLightShadows.value=G.state.pointShadow,Ft.hemisphereLights.value=G.state.hemi,Ft.directionalShadowMap.value=G.state.directionalShadowMap,Ft.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Ft.spotShadowMap.value=G.state.spotShadowMap,Ft.spotLightMatrix.value=G.state.spotLightMatrix,Ft.spotLightMap.value=G.state.spotLightMap,Ft.pointShadowMap.value=G.state.pointShadowMap,Ft.pointShadowMatrix.value=G.state.pointShadowMatrix),X.currentProgram=Wt,X.uniformsList=null,Wt}function pt(R){if(R.uniformsList===null){const z=R.currentProgram.getUniforms();R.uniformsList=ho.seqWithValue(z.seq,R.uniforms)}return R.uniformsList}function ye(R,z){const W=Bt.get(R);W.outputColorSpace=z.outputColorSpace,W.batching=z.batching,W.batchingColor=z.batchingColor,W.instancing=z.instancing,W.instancingColor=z.instancingColor,W.instancingMorph=z.instancingMorph,W.skinning=z.skinning,W.morphTargets=z.morphTargets,W.morphNormals=z.morphNormals,W.morphColors=z.morphColors,W.morphTargetsCount=z.morphTargetsCount,W.numClippingPlanes=z.numClippingPlanes,W.numIntersection=z.numClipIntersection,W.vertexAlphas=z.vertexAlphas,W.vertexTangents=z.vertexTangents,W.toneMapping=z.toneMapping}function Ue(R,z,W,X,G){z.isScene!==!0&&(z=Dt),D.resetTextureUnits();const dt=z.fog,gt=X.isMeshStandardMaterial?z.environment:null,Rt=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Vi,Ut=(X.isMeshStandardMaterial?H:B).get(X.envMap||gt),Vt=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Wt=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!W.morphAttributes.position,re=!!W.morphAttributes.normal,ge=!!W.morphAttributes.color;let xe=Mi;X.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xe=M.toneMapping);const ze=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,he=ze!==void 0?ze.length:0,Qt=Bt.get(X),cn=m.state.lights;if(st===!0&&(ut===!0||R!==y)){const En=R===y&&X.id===_;ft.setState(X,R,En)}let le=!1;X.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==cn.state.version||Qt.outputColorSpace!==Rt||G.isBatchedMesh&&Qt.batching===!1||!G.isBatchedMesh&&Qt.batching===!0||G.isBatchedMesh&&Qt.batchingColor===!0&&G.colorTexture===null||G.isBatchedMesh&&Qt.batchingColor===!1&&G.colorTexture!==null||G.isInstancedMesh&&Qt.instancing===!1||!G.isInstancedMesh&&Qt.instancing===!0||G.isSkinnedMesh&&Qt.skinning===!1||!G.isSkinnedMesh&&Qt.skinning===!0||G.isInstancedMesh&&Qt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Qt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Qt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Qt.instancingMorph===!1&&G.morphTexture!==null||Qt.envMap!==Ut||X.fog===!0&&Qt.fog!==dt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==ft.numPlanes||Qt.numIntersection!==ft.numIntersection)||Qt.vertexAlphas!==Vt||Qt.vertexTangents!==Wt||Qt.morphTargets!==Ft||Qt.morphNormals!==re||Qt.morphColors!==ge||Qt.toneMapping!==xe||Qt.morphTargetsCount!==he)&&(le=!0):(le=!0,Qt.__version=X.version);let wn=Qt.currentProgram;le===!0&&(wn=Et(X,z,G));let Ji=!1,un=!1,Fs=!1;const Ie=wn.getUniforms(),Pn=Qt.uniforms;if(mt.useProgram(wn.program)&&(Ji=!0,un=!0,Fs=!0),X.id!==_&&(_=X.id,un=!0),Ji||y!==R){mt.buffers.depth.getReversed()?(ht.copy(R.projectionMatrix),fA(ht),AA(ht),Ie.setValue(L,"projectionMatrix",ht)):Ie.setValue(L,"projectionMatrix",R.projectionMatrix),Ie.setValue(L,"viewMatrix",R.matrixWorldInverse);const oi=Ie.map.cameraPosition;oi!==void 0&&oi.setValue(L,xt.setFromMatrixPosition(R.matrixWorld)),It.logarithmicDepthBuffer&&Ie.setValue(L,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Ie.setValue(L,"isOrthographic",R.isOrthographicCamera===!0),y!==R&&(y=R,un=!0,Fs=!0)}if(G.isSkinnedMesh){Ie.setOptional(L,G,"bindMatrix"),Ie.setOptional(L,G,"bindMatrixInverse");const En=G.skeleton;En&&(En.boneTexture===null&&En.computeBoneTexture(),Ie.setValue(L,"boneTexture",En.boneTexture,D))}G.isBatchedMesh&&(Ie.setOptional(L,G,"batchingTexture"),Ie.setValue(L,"batchingTexture",G._matricesTexture,D),Ie.setOptional(L,G,"batchingIdTexture"),Ie.setValue(L,"batchingIdTexture",G._indirectTexture,D),Ie.setOptional(L,G,"batchingColorTexture"),G._colorsTexture!==null&&Ie.setValue(L,"batchingColorTexture",G._colorsTexture,D));const Qs=W.morphAttributes;if((Qs.position!==void 0||Qs.normal!==void 0||Qs.color!==void 0)&&Gt.update(G,W,wn),(un||Qt.receiveShadow!==G.receiveShadow)&&(Qt.receiveShadow=G.receiveShadow,Ie.setValue(L,"receiveShadow",G.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Pn.envMap.value=Ut,Pn.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(Pn.envMapIntensity.value=z.environmentIntensity),un&&(Ie.setValue(L,"toneMappingExposure",M.toneMappingExposure),Qt.needsLights&&qe(Pn,Fs),dt&&X.fog===!0&&vt.refreshFogUniforms(Pn,dt),vt.refreshMaterialUniforms(Pn,X,Q,k,m.state.transmissionRenderTarget[R.id]),ho.upload(L,pt(Qt),Pn,D)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(ho.upload(L,pt(Qt),Pn,D),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Ie.setValue(L,"center",G.center),Ie.setValue(L,"modelViewMatrix",G.modelViewMatrix),Ie.setValue(L,"normalMatrix",G.normalMatrix),Ie.setValue(L,"modelMatrix",G.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){const En=X.uniformsGroups;for(let oi=0,ai=En.length;oi<ai;oi++){const sh=En[oi];O.update(sh,wn),O.bind(sh,wn)}}return wn}function qe(R,z){R.ambientLightColor.needsUpdate=z,R.lightProbe.needsUpdate=z,R.directionalLights.needsUpdate=z,R.directionalLightShadows.needsUpdate=z,R.pointLights.needsUpdate=z,R.pointLightShadows.needsUpdate=z,R.spotLights.needsUpdate=z,R.spotLightShadows.needsUpdate=z,R.rectAreaLights.needsUpdate=z,R.hemisphereLights.needsUpdate=z}function Xe(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(R,z,W){Bt.get(R.texture).__webglTexture=z,Bt.get(R.depthTexture).__webglTexture=W;const X=Bt.get(R);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||at.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(R,z){const W=Bt.get(R);W.__webglFramebuffer=z,W.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(R,z=0,W=0){I=R,v=z,b=W;let X=!0,G=null,dt=!1,gt=!1;if(R){const Ut=Bt.get(R);if(Ut.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Ut.__webglFramebuffer===void 0)D.setupRenderTarget(R);else if(Ut.__hasExternalTextures)D.rebindTextures(R,Bt.get(R.texture).__webglTexture,Bt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const Ft=R.depthTexture;if(Ut.__boundDepthTexture!==Ft){if(Ft!==null&&Bt.has(Ft)&&(R.width!==Ft.image.width||R.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(R)}}const Vt=R.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(gt=!0);const Wt=Bt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Wt[z])?G=Wt[z][W]:G=Wt[z],dt=!0):R.samples>0&&D.useMultisampledRTT(R)===!1?G=Bt.get(R).__webglMultisampledFramebuffer:Array.isArray(Wt)?G=Wt[W]:G=Wt,T.copy(R.viewport),S.copy(R.scissor),w=R.scissorTest}else T.copy(Z).multiplyScalar(Q).floor(),S.copy(J).multiplyScalar(Q).floor(),w=rt;if(mt.bindFramebuffer(L.FRAMEBUFFER,G)&&X&&mt.drawBuffers(R,G),mt.viewport(T),mt.scissor(S),mt.setScissorTest(w),dt){const Ut=Bt.get(R.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ut.__webglTexture,W)}else if(gt){const Ut=Bt.get(R.texture),Vt=z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.__webglTexture,W||0,Vt)}_=-1},this.readRenderTargetPixels=function(R,z,W,X,G,dt,gt){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){mt.bindFramebuffer(L.FRAMEBUFFER,Rt);try{const Ut=R.texture,Vt=Ut.format,Wt=Ut.type;if(!It.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!It.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=R.width-X&&W>=0&&W<=R.height-G&&L.readPixels(z,W,X,G,Xt.convert(Vt),Xt.convert(Wt),dt)}finally{const Ut=I!==null?Bt.get(I).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,Ut)}}},this.readRenderTargetPixelsAsync=async function(R,z,W,X,G,dt,gt){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Bt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&gt!==void 0&&(Rt=Rt[gt]),Rt){const Ut=R.texture,Vt=Ut.format,Wt=Ut.type;if(!It.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!It.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=R.width-X&&W>=0&&W<=R.height-G){mt.bindFramebuffer(L.FRAMEBUFFER,Rt);const Ft=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ft),L.bufferData(L.PIXEL_PACK_BUFFER,dt.byteLength,L.STREAM_READ),L.readPixels(z,W,X,G,Xt.convert(Vt),Xt.convert(Wt),0);const re=I!==null?Bt.get(I).__webglFramebuffer:null;mt.bindFramebuffer(L.FRAMEBUFFER,re);const ge=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await uA(L,ge,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ft),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,dt),L.deleteBuffer(Ft),L.deleteSync(ge),dt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(R,z=null,W=0){R.isTexture!==!0&&(js("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,R=arguments[1]);const X=Math.pow(2,-W),G=Math.floor(R.image.width*X),dt=Math.floor(R.image.height*X),gt=z!==null?z.x:0,Rt=z!==null?z.y:0;D.setTexture2D(R,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,gt,Rt,G,dt),mt.unbindTexture()},this.copyTextureToTexture=function(R,z,W=null,X=null,G=0){R.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,R=arguments[1],z=arguments[2],G=arguments[3]||0,W=null);let dt,gt,Rt,Ut,Vt,Wt,Ft,re,ge;const xe=R.isCompressedTexture?R.mipmaps[G]:R.image;W!==null?(dt=W.max.x-W.min.x,gt=W.max.y-W.min.y,Rt=W.isBox3?W.max.z-W.min.z:1,Ut=W.min.x,Vt=W.min.y,Wt=W.isBox3?W.min.z:0):(dt=xe.width,gt=xe.height,Rt=xe.depth||1,Ut=0,Vt=0,Wt=0),X!==null?(Ft=X.x,re=X.y,ge=X.z):(Ft=0,re=0,ge=0);const ze=Xt.convert(z.format),he=Xt.convert(z.type);let Qt;z.isData3DTexture?(D.setTexture3D(z,0),Qt=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(D.setTexture2DArray(z,0),Qt=L.TEXTURE_2D_ARRAY):(D.setTexture2D(z,0),Qt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);const cn=L.getParameter(L.UNPACK_ROW_LENGTH),le=L.getParameter(L.UNPACK_IMAGE_HEIGHT),wn=L.getParameter(L.UNPACK_SKIP_PIXELS),Ji=L.getParameter(L.UNPACK_SKIP_ROWS),un=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,xe.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,xe.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ut),L.pixelStorei(L.UNPACK_SKIP_ROWS,Vt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Wt);const Fs=R.isDataArrayTexture||R.isData3DTexture,Ie=z.isDataArrayTexture||z.isData3DTexture;if(R.isRenderTargetTexture||R.isDepthTexture){const Pn=Bt.get(R),Qs=Bt.get(z),En=Bt.get(Pn.__renderTarget),oi=Bt.get(Qs.__renderTarget);mt.bindFramebuffer(L.READ_FRAMEBUFFER,En.__webglFramebuffer),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let ai=0;ai<Rt;ai++)Fs&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.get(R).__webglTexture,G,Wt+ai),R.isDepthTexture?(Ie&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Bt.get(z).__webglTexture,G,ge+ai),L.blitFramebuffer(Ut,Vt,dt,gt,Ft,re,dt,gt,L.DEPTH_BUFFER_BIT,L.NEAREST)):Ie?L.copyTexSubImage3D(Qt,G,Ft,re,ge+ai,Ut,Vt,dt,gt):L.copyTexSubImage2D(Qt,G,Ft,re,ge+ai,Ut,Vt,dt,gt);mt.bindFramebuffer(L.READ_FRAMEBUFFER,null),mt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ie?R.isDataTexture||R.isData3DTexture?L.texSubImage3D(Qt,G,Ft,re,ge,dt,gt,Rt,ze,he,xe.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Qt,G,Ft,re,ge,dt,gt,Rt,ze,xe.data):L.texSubImage3D(Qt,G,Ft,re,ge,dt,gt,Rt,ze,he,xe):R.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,G,Ft,re,dt,gt,ze,he,xe.data):R.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,G,Ft,re,xe.width,xe.height,ze,xe.data):L.texSubImage2D(L.TEXTURE_2D,G,Ft,re,dt,gt,ze,he,xe);L.pixelStorei(L.UNPACK_ROW_LENGTH,cn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,le),L.pixelStorei(L.UNPACK_SKIP_PIXELS,wn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Ji),L.pixelStorei(L.UNPACK_SKIP_IMAGES,un),G===0&&z.generateMipmaps&&L.generateMipmap(Qt),mt.unbindTexture()},this.copyTextureToTexture3D=function(R,z,W=null,X=null,G=0){return R.isTexture!==!0&&(js("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,R=arguments[2],z=arguments[3],G=arguments[4]||0),js('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(R,z,W,X,G)},this.initRenderTarget=function(R){Bt.get(R).__webglFramebuffer===void 0&&D.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?D.setTextureCube(R,0):R.isData3DTexture?D.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?D.setTexture2DArray(R,0):D.setTexture2D(R,0),mt.unbindTexture()},this.resetState=function(){v=0,b=0,I=null,mt.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}}class kc{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Y(t),this.near=e,this.far=n}clone(){return new kc(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class _u extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ve,this.environmentIntensity=1,this.environmentRotation=new Ve,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class zc extends He{constructor(t=null,e=1,n=1,i,r,o,a,c,h=xn,l=xn,f,d){super(null,o,a,c,h,l,i,r,f,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nl extends oe{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ls=new $t,il=new $t,Wr=[],sl=new qi,yg=new $t,Gs=new Nt,Hs=new Xi;class fe extends Nt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new nl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,yg)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),sl.copy(t.boundingBox).applyMatrix4(ls),this.boundingBox.union(sl)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Xi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ls),Hs.copy(t.boundingSphere).applyMatrix4(ls),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=i[o+a]}raycast(t,e){const n=this.matrixWorld,i=this.count;if(Gs.geometry=this.geometry,Gs.material=this.material,Gs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,ls),il.multiplyMatrices(n,ls),Gs.matrixWorld=il,Gs.raycast(t,Wr);for(let o=0,a=Wr.length;o<a;o++){const c=Wr[o];c.instanceId=r,c.object=this,e.push(c)}Wr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new nl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new zc(new Float32Array(i*this.count),i,this.count,gi,an));const r=this.morphTexture.source.data.data;let o=0;for(let h=0;h<n.length;h++)o+=n[h];const a=this.geometry.morphTargetsRelative?1:1-o,c=i*t;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class wu extends si{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Y(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const yo=new P,_o=new P,rl=new $t,Vs=new Fc,qr=new Xi,ga=new P,ol=new P;class _g extends Te{constructor(t=new se,e=new wu){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[0];for(let i=1,r=e.count;i<r;i++)yo.fromBufferAttribute(e,i-1),_o.fromBufferAttribute(e,i),n[i]=n[i-1],n[i]+=yo.distanceTo(_o);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),qr.copy(n.boundingSphere),qr.applyMatrix4(i),qr.radius+=r,t.ray.intersectsSphere(qr)===!1)return;rl.copy(i).invert(),Vs.copy(t.ray).applyMatrix4(rl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,l=n.index,d=n.attributes.position;if(l!==null){const u=Math.max(0,o.start),A=Math.min(l.count,o.start+o.count);for(let g=u,p=A-1;g<p;g+=h){const m=l.getX(g),x=l.getX(g+1),E=Xr(this,t,Vs,c,m,x);E&&e.push(E)}if(this.isLineLoop){const g=l.getX(A-1),p=l.getX(u),m=Xr(this,t,Vs,c,g,p);m&&e.push(m)}}else{const u=Math.max(0,o.start),A=Math.min(d.count,o.start+o.count);for(let g=u,p=A-1;g<p;g+=h){const m=Xr(this,t,Vs,c,g,g+1);m&&e.push(m)}if(this.isLineLoop){const g=Xr(this,t,Vs,c,A-1,u);g&&e.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Xr(s,t,e,n,i,r){const o=s.geometry.attributes.position;if(yo.fromBufferAttribute(o,i),_o.fromBufferAttribute(o,r),e.distanceSqToSegment(yo,_o,ga,ol)>n)return;ga.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(ga);if(!(c<t.near||c>t.far))return{distance:c,point:ol.clone().applyMatrix4(s.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:s}}const al=new P,cl=new P;class wg extends _g{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,n=[];for(let i=0,r=e.count;i<r;i+=2)al.fromBufferAttribute(e,i),cl.fromBufferAttribute(e,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+al.distanceTo(cl);t.setAttribute("lineDistance",new Ht(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Qo extends si{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Y(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const hl=new $t,gc=new Fc,Yr=new Xi,Jr=new P;class Oc extends Te{constructor(t=new se,e=new Qo){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yr.copy(n.boundingSphere),Yr.applyMatrix4(i),Yr.radius+=r,t.ray.intersectsSphere(Yr)===!1)return;hl.copy(i).invert(),gc.copy(t.ray).applyMatrix4(hl);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=n.index,f=n.attributes.position;if(h!==null){const d=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let A=d,g=u;A<g;A++){const p=h.getX(A);Jr.fromBufferAttribute(f,p),ll(Jr,p,c,i,t,e,this)}}else{const d=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let A=d,g=u;A<g;A++)Jr.fromBufferAttribute(f,A),ll(Jr,A,c,i,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ll(s,t,e,n,i,r,o){const a=gc.distanceSqToPoint(s);if(a<e){const c=new P;gc.closestPointToPoint(s,c),c.applyMatrix4(n);const h=i.ray.origin.distanceTo(c);if(h<i.near||h>i.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class No extends He{constructor(t,e,n,i,r,o,a,c,h,l,f,d){super(null,o,a,c,h,l,i,r,f,d),this.isCompressedTexture=!0,this.image={width:e,height:n},this.mipmaps=t,this.flipY=!1,this.generateMipmaps=!1}}class Cg extends No{constructor(t,e,n,i,r,o){super(t,e,n,r,o),this.isCompressedArrayTexture=!0,this.image.depth=i,this.wrapR=kn,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ig extends No{constructor(t,e,n){super(void 0,t[0].width,t[0].height,e,n,Ni),this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=t}}class Ln extends He{constructor(t,e,n,i,r,o,a,c,h){super(t,e,n,i,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,i=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let i=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,c=r-1,h;for(;a<=c;)if(i=Math.floor(a+(c-a)/2),h=n[i]-o,h<0)a=i+1;else if(h>0)c=i-1;else{c=i;break}if(i=c,n[i]===o)return i/(r-1);const l=n[i],d=n[i+1]-l,u=(o-l)/d;return(i+u)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);const o=this.getPoint(i),a=this.getPoint(r),c=e||(o.isVector2?new At:new P);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new P,i=[],r=[],o=[],a=new P,c=new $t;for(let u=0;u<=t;u++){const A=u/t;i[u]=this.getTangentAt(A,new P)}r[0]=new P,o[0]=new P;let h=Number.MAX_VALUE;const l=Math.abs(i[0].x),f=Math.abs(i[0].y),d=Math.abs(i[0].z);l<=h&&(h=l,n.set(1,0,0)),f<=h&&(h=f,n.set(0,1,0)),d<=h&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(i[u-1],i[u]),a.length()>Number.EPSILON){a.normalize();const A=Math.acos(Ne(i[u-1].dot(i[u]),-1,1));r[u].applyMatrix4(c.makeRotationAxis(a,A))}o[u].crossVectors(i[u],r[u])}if(e===!0){let u=Math.acos(Ne(r[0].dot(r[t]),-1,1));u/=t,i[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let A=1;A<=t;A++)r[A].applyMatrix4(c.makeRotationAxis(i[A],u*A)),o[A].crossVectors(i[A],r[A])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Gc extends Hn{constructor(t=0,e=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new At){const n=e,i=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const l=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=c-this.aX,u=h-this.aY;c=d*l-u*f+this.aX,h=d*f+u*l+this.aY}return n.set(c,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class Sg extends Gc{constructor(t,e,n,i,r,o){super(t,e,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Hc(){let s=0,t=0,e=0,n=0;function i(r,o,a,c){s=r,t=a,e=-3*r+3*o-2*a-c,n=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,h){i(o,a,h*(a-r),h*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,h,l,f){let d=(o-r)/h-(a-r)/(h+l)+(a-o)/l,u=(a-o)/l-(c-o)/(l+f)+(c-a)/f;d*=l,u*=l,i(o,a,d,u)},calc:function(r){const o=r*r,a=o*r;return s+t*r+e*o+n*a}}}const Kr=new P,xa=new Hc,Ea=new Hc,Ma=new Hc;class bg extends Hn{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new P){const n=e,i=this.points,r=i.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let h,l;this.closed||a>0?h=i[(a-1)%r]:(Kr.subVectors(i[0],i[1]).add(i[0]),h=Kr);const f=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?l=i[(a+2)%r]:(Kr.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Kr),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let A=Math.pow(h.distanceToSquared(f),u),g=Math.pow(f.distanceToSquared(d),u),p=Math.pow(d.distanceToSquared(l),u);g<1e-4&&(g=1),A<1e-4&&(A=g),p<1e-4&&(p=g),xa.initNonuniformCatmullRom(h.x,f.x,d.x,l.x,A,g,p),Ea.initNonuniformCatmullRom(h.y,f.y,d.y,l.y,A,g,p),Ma.initNonuniformCatmullRom(h.z,f.z,d.z,l.z,A,g,p)}else this.curveType==="catmullrom"&&(xa.initCatmullRom(h.x,f.x,d.x,l.x,this.tension),Ea.initCatmullRom(h.y,f.y,d.y,l.y,this.tension),Ma.initCatmullRom(h.z,f.z,d.z,l.z,this.tension));return n.set(xa.calc(c),Ea.calc(c),Ma.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new P().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function ul(s,t,e,n,i){const r=(n-t)*.5,o=(i-e)*.5,a=s*s,c=s*a;return(2*e-2*n+r+o)*c+(-3*e+3*n-2*r-o)*a+r*s+e}function Bg(s,t){const e=1-s;return e*e*t}function Tg(s,t){return 2*(1-s)*s*t}function Rg(s,t){return s*s*t}function sr(s,t,e,n){return Bg(s,t)+Tg(s,e)+Rg(s,n)}function Dg(s,t){const e=1-s;return e*e*e*t}function Lg(s,t){const e=1-s;return 3*e*e*s*t}function Pg(s,t){return 3*(1-s)*s*s*t}function Ug(s,t){return s*s*s*t}function rr(s,t,e,n,i){return Dg(s,t)+Lg(s,e)+Pg(s,n)+Ug(s,i)}class Cu extends Hn{constructor(t=new At,e=new At,n=new At,i=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new At){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(t,i.x,r.x,o.x,a.x),rr(t,i.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Fg extends Hn{constructor(t=new P,e=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(rr(t,i.x,r.x,o.x,a.x),rr(t,i.y,r.y,o.y,a.y),rr(t,i.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Iu extends Hn{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Qg extends Hn{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Su extends Hn{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(sr(t,i.x,r.x,o.x),sr(t,i.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ng extends Hn{constructor(t=new P,e=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new P){const n=e,i=this.v0,r=this.v1,o=this.v2;return n.set(sr(t,i.x,r.x,o.x),sr(t,i.y,r.y,o.y),sr(t,i.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bu extends Hn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){const n=e,i=this.points,r=(i.length-1)*t,o=Math.floor(r),a=r-o,c=i[o===0?o:o-1],h=i[o],l=i[o>i.length-2?i.length-1:o+1],f=i[o>i.length-3?i.length-1:o+2];return n.set(ul(a,c.x,h.x,l.x,f.x),ul(a,c.y,h.y,l.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const i=t.points[e];this.points.push(new At().fromArray(i))}return this}}var xc=Object.freeze({__proto__:null,ArcCurve:Sg,CatmullRomCurve3:bg,CubicBezierCurve:Cu,CubicBezierCurve3:Fg,EllipseCurve:Gc,LineCurve:Iu,LineCurve3:Qg,QuadraticBezierCurve:Su,QuadraticBezierCurve3:Ng,SplineCurve:bu});class kg extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new xc[n](e,t))}return this}getPoint(t,e){const n=t*this.getLength(),i=this.getCurveLengths();let r=0;for(;r<i.length;){if(i[r]>=n){const o=i[r]-n,a=this.curves[r],c=a.getLength(),h=c===0?0:1-o/c;return a.getPointAt(h,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let n;for(let i=0,r=this.curves;i<r.length;i++){const o=r[i],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let h=0;h<c.length;h++){const l=c[h];n&&n.equals(l)||(e.push(l),n=l)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){const i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){const i=t.curves[e];this.curves.push(new xc[i.type]().fromJSON(i))}return this}}class Ec extends kg{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const n=new Iu(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){const r=new Su(this.currentPoint.clone(),new At(t,e),new At(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,o){const a=new Cu(this.currentPoint.clone(),new At(t,e),new At(n,i),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),n=new bu(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,i,r,o),this}absarc(t,e,n,i,r,o){return this.absellipse(t,e,n,n,i,r,o),this}ellipse(t,e,n,i,r,o,a,c){const h=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(t+h,e+l,n,i,r,o,a,c),this}absellipse(t,e,n,i,r,o,a,c){const h=new Gc(t,e,n,i,r,o,a,c);if(this.curves.length>0){const f=h.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(h);const l=h.getPoint(1);return this.currentPoint.copy(l),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Er extends se{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ne(i,0,Math.PI*2);const r=[],o=[],a=[],c=[],h=[],l=1/e,f=new P,d=new At,u=new P,A=new P,g=new P;let p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-p,u.z=m*0,g.copy(u),u.normalize(),c.push(u.x,u.y,u.z);break;case t.length-1:c.push(g.x,g.y,g.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,u.x=m*1,u.y=-p,u.z=m*0,A.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),c.push(u.x,u.y,u.z),g.copy(A)}for(let x=0;x<=e;x++){const E=n+x*l*i,M=Math.sin(E),C=Math.cos(E);for(let v=0;v<=t.length-1;v++){f.x=t[v].x*M,f.y=t[v].y,f.z=t[v].x*C,o.push(f.x,f.y,f.z),d.x=x/e,d.y=v/(t.length-1),a.push(d.x,d.y);const b=c[3*v+0]*M,I=c[3*v+1],_=c[3*v+0]*C;h.push(b,I,_)}}for(let x=0;x<e;x++)for(let E=0;E<t.length-1;E++){const M=E+x*t.length,C=M,v=M+t.length,b=M+t.length+1,I=M+1;r.push(C,v,I),r.push(b,I,v)}this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Er(t.points,t.segments,t.phiStart,t.phiLength)}}class Vc extends Er{constructor(t=1,e=1,n=4,i=8){const r=new Ec;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(n),i),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:n,radialSegments:i}}static fromJSON(t){return new Vc(t.radius,t.length,t.capSegments,t.radialSegments)}}class ee extends se{constructor(t=1,e=1,n=1,i=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const h=this;i=Math.floor(i),r=Math.floor(r);const l=[],f=[],d=[],u=[];let A=0;const g=[],p=n/2;let m=0;x(),o===!1&&(t>0&&E(!0),e>0&&E(!1)),this.setIndex(l),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(d,3)),this.setAttribute("uv",new Ht(u,2));function x(){const M=new P,C=new P;let v=0;const b=(e-t)/n;for(let I=0;I<=r;I++){const _=[],y=I/r,T=y*(e-t)+t;for(let S=0;S<=i;S++){const w=S/i,F=w*c+a,N=Math.sin(F),U=Math.cos(F);C.x=T*N,C.y=-y*n+p,C.z=T*U,f.push(C.x,C.y,C.z),M.set(N,b,U).normalize(),d.push(M.x,M.y,M.z),u.push(w,1-y),_.push(A++)}g.push(_)}for(let I=0;I<i;I++)for(let _=0;_<r;_++){const y=g[_][I],T=g[_+1][I],S=g[_+1][I+1],w=g[_][I+1];(t>0||_!==0)&&(l.push(y,T,w),v+=3),(e>0||_!==r-1)&&(l.push(T,S,w),v+=3)}h.addGroup(m,v,0),m+=v}function E(M){const C=A,v=new At,b=new P;let I=0;const _=M===!0?t:e,y=M===!0?1:-1;for(let S=1;S<=i;S++)f.push(0,p*y,0),d.push(0,y,0),u.push(.5,.5),A++;const T=A;for(let S=0;S<=i;S++){const F=S/i*c+a,N=Math.cos(F),U=Math.sin(F);b.x=_*U,b.y=p*y,b.z=_*N,f.push(b.x,b.y,b.z),d.push(0,y,0),v.x=N*.5+.5,v.y=U*.5*y+.5,u.push(v.x,v.y),A++}for(let S=0;S<i;S++){const w=C+S,F=T+S;M===!0?l.push(F,F+1,w):l.push(F+1,F,w),I+=3}h.addGroup(m,I,M===!0?1:2),m+=I}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ee(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class ur extends ee{constructor(t=1,e=1,n=32,i=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new ur(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Wc extends se{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};const r=[],o=[];a(i),h(n),l(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(x){const E=new P,M=new P,C=new P;for(let v=0;v<e.length;v+=3)u(e[v+0],E),u(e[v+1],M),u(e[v+2],C),c(E,M,C,x)}function c(x,E,M,C){const v=C+1,b=[];for(let I=0;I<=v;I++){b[I]=[];const _=x.clone().lerp(M,I/v),y=E.clone().lerp(M,I/v),T=v-I;for(let S=0;S<=T;S++)S===0&&I===v?b[I][S]=_:b[I][S]=_.clone().lerp(y,S/T)}for(let I=0;I<v;I++)for(let _=0;_<2*(v-I)-1;_++){const y=Math.floor(_/2);_%2===0?(d(b[I][y+1]),d(b[I+1][y]),d(b[I][y])):(d(b[I][y+1]),d(b[I+1][y+1]),d(b[I+1][y]))}}function h(x){const E=new P;for(let M=0;M<r.length;M+=3)E.x=r[M+0],E.y=r[M+1],E.z=r[M+2],E.normalize().multiplyScalar(x),r[M+0]=E.x,r[M+1]=E.y,r[M+2]=E.z}function l(){const x=new P;for(let E=0;E<r.length;E+=3){x.x=r[E+0],x.y=r[E+1],x.z=r[E+2];const M=p(x)/2/Math.PI+.5,C=m(x)/Math.PI+.5;o.push(M,1-C)}A(),f()}function f(){for(let x=0;x<o.length;x+=6){const E=o[x+0],M=o[x+2],C=o[x+4],v=Math.max(E,M,C),b=Math.min(E,M,C);v>.9&&b<.1&&(E<.2&&(o[x+0]+=1),M<.2&&(o[x+2]+=1),C<.2&&(o[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function u(x,E){const M=x*3;E.x=t[M+0],E.y=t[M+1],E.z=t[M+2]}function A(){const x=new P,E=new P,M=new P,C=new P,v=new At,b=new At,I=new At;for(let _=0,y=0;_<r.length;_+=9,y+=6){x.set(r[_+0],r[_+1],r[_+2]),E.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),v.set(o[y+0],o[y+1]),b.set(o[y+2],o[y+3]),I.set(o[y+4],o[y+5]),C.copy(x).add(E).add(M).divideScalar(3);const T=p(C);g(v,y+0,x,T),g(b,y+2,E,T),g(I,y+4,M,T)}}function g(x,E,M,C){C<0&&x.x===1&&(o[E]=x.x-1),M.x===0&&M.z===0&&(o[E]=C/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Wc(t.vertices,t.indices,t.radius,t.details)}}class Yi extends Ec{constructor(t){super(t),this.uuid=Wi(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){const i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){const i=t.holes[e];this.holes.push(new Ec().fromJSON(i))}return this}}const zg={triangulate:function(s,t,e=2){const n=t&&t.length,i=n?t[0]*e:s.length;let r=Bu(s,0,i,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,h,l,f,d,u;if(n&&(r=Wg(s,t,r,e)),s.length>80*e){a=h=s[0],c=l=s[1];for(let A=e;A<i;A+=e)f=s[A],d=s[A+1],f<a&&(a=f),d<c&&(c=d),f>h&&(h=f),d>l&&(l=d);u=Math.max(h-a,l-c),u=u!==0?32767/u:0}return fr(r,o,e,a,c,u,0),o}};function Bu(s,t,e,n,i){let r,o;if(i===nx(s,t,e,n)>0)for(r=t;r<e;r+=n)o=fl(r,s[r],s[r+1],o);else for(r=e-n;r>=t;r-=n)o=fl(r,s[r],s[r+1],o);return o&&ko(o,o.next)&&(dr(o),o=o.next),o}function Oi(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(ko(e,e.next)||be(e.prev,e,e.next)===0)){if(dr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function fr(s,t,e,n,i,r,o){if(!s)return;!o&&r&&Kg(s,n,i,r);let a=s,c,h;for(;s.prev!==s.next;){if(c=s.prev,h=s.next,r?Gg(s,n,i,r):Og(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(h.i/e|0),dr(s),s=h.next,a=h.next;continue}if(s=h,s===a){o?o===1?(s=Hg(Oi(s),t,e),fr(s,t,e,n,i,r,2)):o===2&&Vg(s,t,e,n,i,r):fr(Oi(s),t,e,n,i,r,1);break}}}function Og(s){const t=s.prev,e=s,n=s.next;if(be(t,e,n)>=0)return!1;const i=t.x,r=e.x,o=n.x,a=t.y,c=e.y,h=n.y,l=i<r?i<o?i:o:r<o?r:o,f=a<c?a<h?a:h:c<h?c:h,d=i>r?i>o?i:o:r>o?r:o,u=a>c?a>h?a:h:c>h?c:h;let A=n.next;for(;A!==t;){if(A.x>=l&&A.x<=d&&A.y>=f&&A.y<=u&&gs(i,a,r,c,o,h,A.x,A.y)&&be(A.prev,A,A.next)>=0)return!1;A=A.next}return!0}function Gg(s,t,e,n){const i=s.prev,r=s,o=s.next;if(be(i,r,o)>=0)return!1;const a=i.x,c=r.x,h=o.x,l=i.y,f=r.y,d=o.y,u=a<c?a<h?a:h:c<h?c:h,A=l<f?l<d?l:d:f<d?f:d,g=a>c?a>h?a:h:c>h?c:h,p=l>f?l>d?l:d:f>d?f:d,m=Mc(u,A,t,e,n),x=Mc(g,p,t,e,n);let E=s.prevZ,M=s.nextZ;for(;E&&E.z>=m&&M&&M.z<=x;){if(E.x>=u&&E.x<=g&&E.y>=A&&E.y<=p&&E!==i&&E!==o&&gs(a,l,c,f,h,d,E.x,E.y)&&be(E.prev,E,E.next)>=0||(E=E.prevZ,M.x>=u&&M.x<=g&&M.y>=A&&M.y<=p&&M!==i&&M!==o&&gs(a,l,c,f,h,d,M.x,M.y)&&be(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;E&&E.z>=m;){if(E.x>=u&&E.x<=g&&E.y>=A&&E.y<=p&&E!==i&&E!==o&&gs(a,l,c,f,h,d,E.x,E.y)&&be(E.prev,E,E.next)>=0)return!1;E=E.prevZ}for(;M&&M.z<=x;){if(M.x>=u&&M.x<=g&&M.y>=A&&M.y<=p&&M!==i&&M!==o&&gs(a,l,c,f,h,d,M.x,M.y)&&be(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Hg(s,t,e){let n=s;do{const i=n.prev,r=n.next.next;!ko(i,r)&&Tu(i,n,n.next,r)&&Ar(i,r)&&Ar(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),dr(n),dr(n.next),n=s=r),n=n.next}while(n!==s);return Oi(n)}function Vg(s,t,e,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&$g(o,a)){let c=Ru(o,a);o=Oi(o,o.next),c=Oi(c,c.next),fr(o,t,e,n,i,r,0),fr(c,t,e,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Wg(s,t,e,n){const i=[];let r,o,a,c,h;for(r=0,o=t.length;r<o;r++)a=t[r]*n,c=r<o-1?t[r+1]*n:s.length,h=Bu(s,a,c,n,!1),h===h.next&&(h.steiner=!0),i.push(Zg(h));for(i.sort(qg),r=0;r<i.length;r++)e=Xg(i[r],e);return e}function qg(s,t){return s.x-t.x}function Xg(s,t){const e=Yg(s,t);if(!e)return t;const n=Ru(e,s);return Oi(n,n.next),Oi(e,e.next)}function Yg(s,t){let e=t,n=-1/0,i;const r=s.x,o=s.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const d=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>n&&(n=d,i=e.x<e.next.x?e:e.next,d===r))return i}e=e.next}while(e!==t);if(!i)return null;const a=i,c=i.x,h=i.y;let l=1/0,f;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&gs(o<h?r:n,o,c,h,o<h?n:r,o,e.x,e.y)&&(f=Math.abs(o-e.y)/(r-e.x),Ar(e,s)&&(f<l||f===l&&(e.x>i.x||e.x===i.x&&Jg(i,e)))&&(i=e,l=f)),e=e.next;while(e!==a);return i}function Jg(s,t){return be(s.prev,s,t.prev)<0&&be(t.next,s,s.next)<0}function Kg(s,t,e,n){let i=s;do i.z===0&&(i.z=Mc(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,jg(i)}function jg(s){let t,e,n,i,r,o,a,c,h=1;do{for(e=s,s=null,r=null,o=0;e;){for(o++,n=e,a=0,t=0;t<h&&(a++,n=n.nextZ,!!n);t++);for(c=h;a>0||c>0&&n;)a!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,a--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,h*=2}while(o>1);return s}function Mc(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function Zg(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function gs(s,t,e,n,i,r,o,a){return(i-o)*(t-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(i-o)*(n-a)}function $g(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!tx(s,t)&&(Ar(s,t)&&Ar(t,s)&&ex(s,t)&&(be(s.prev,s,t.prev)||be(s,t.prev,t))||ko(s,t)&&be(s.prev,s,s.next)>0&&be(t.prev,t,t.next)>0)}function be(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function ko(s,t){return s.x===t.x&&s.y===t.y}function Tu(s,t,e,n){const i=Zr(be(s,t,e)),r=Zr(be(s,t,n)),o=Zr(be(e,n,s)),a=Zr(be(e,n,t));return!!(i!==r&&o!==a||i===0&&jr(s,e,t)||r===0&&jr(s,n,t)||o===0&&jr(e,s,n)||a===0&&jr(e,t,n))}function jr(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function Zr(s){return s>0?1:s<0?-1:0}function tx(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&Tu(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function Ar(s,t){return be(s.prev,s,s.next)<0?be(s,t,s.next)>=0&&be(s,s.prev,t)>=0:be(s,t,s.prev)<0||be(s,s.next,t)<0}function ex(s,t){let e=s,n=!1;const i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ru(s,t){const e=new vc(s.i,s.x,s.y),n=new vc(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function fl(s,t,e,n){const i=new vc(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function dr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function vc(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function nx(s,t,e,n){let i=0;for(let r=t,o=e-n;r<e;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}class vi{static area(t){const e=t.length;let n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return vi.area(t)<0}static triangulateShape(t,e){const n=[],i=[],r=[];Al(t),dl(n,t);let o=t.length;e.forEach(Al);for(let c=0;c<e.length;c++)i.push(o),o+=e[c].length,dl(n,e[c]);const a=zg.triangulate(n,i);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function Al(s){const t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function dl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}class Ps extends se{constructor(t=new Yi([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const n=this,i=[],r=[];for(let a=0,c=t.length;a<c;a++){const h=t[a];o(h)}this.setAttribute("position",new Ht(i,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function o(a){const c=[],h=e.curveSegments!==void 0?e.curveSegments:12,l=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1;let d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,A=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3;const m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:ix;let E,M=!1,C,v,b,I;m&&(E=m.getSpacedPoints(l),M=!0,d=!1,C=m.computeFrenetFrames(l,!1),v=new P,b=new P,I=new P),d||(p=0,u=0,A=0,g=0);const _=a.extractPoints(h);let y=_.shape;const T=_.holes;if(!vi.isClockWise(y)){y=y.reverse();for(let $=0,lt=T.length;$<lt;$++){const L=T[$];vi.isClockWise(L)&&(T[$]=L.reverse())}}const w=vi.triangulateShape(y,T),F=y;for(let $=0,lt=T.length;$<lt;$++){const L=T[$];y=y.concat(L)}function N($,lt,L){return lt||console.error("THREE.ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(lt,L)}const U=y.length,k=w.length;function Q($,lt,L){let yt,at,It;const mt=$.x-lt.x,kt=$.y-lt.y,Bt=L.x-$.x,D=L.y-$.y,B=mt*mt+kt*kt,H=mt*D-kt*Bt;if(Math.abs(H)>Number.EPSILON){const et=Math.sqrt(B),ct=Math.sqrt(Bt*Bt+D*D),nt=lt.x-kt/et,Pt=lt.y+mt/et,vt=L.x-D/ct,bt=L.y+Bt/ct,Yt=((vt-nt)*D-(bt-Pt)*Bt)/(mt*D-kt*Bt);yt=nt+mt*Yt-$.x,at=Pt+kt*Yt-$.y;const ft=yt*yt+at*at;if(ft<=2)return new At(yt,at);It=Math.sqrt(ft/2)}else{let et=!1;mt>Number.EPSILON?Bt>Number.EPSILON&&(et=!0):mt<-Number.EPSILON?Bt<-Number.EPSILON&&(et=!0):Math.sign(kt)===Math.sign(D)&&(et=!0),et?(yt=-kt,at=mt,It=Math.sqrt(B)):(yt=mt,at=kt,It=Math.sqrt(B/2))}return new At(yt/It,at/It)}const q=[];for(let $=0,lt=F.length,L=lt-1,yt=$+1;$<lt;$++,L++,yt++)L===lt&&(L=0),yt===lt&&(yt=0),q[$]=Q(F[$],F[L],F[yt]);const j=[];let Z,J=q.concat();for(let $=0,lt=T.length;$<lt;$++){const L=T[$];Z=[];for(let yt=0,at=L.length,It=at-1,mt=yt+1;yt<at;yt++,It++,mt++)It===at&&(It=0),mt===at&&(mt=0),Z[yt]=Q(L[yt],L[It],L[mt]);j.push(Z),J=J.concat(Z)}for(let $=0;$<p;$++){const lt=$/p,L=u*Math.cos(lt*Math.PI/2),yt=A*Math.sin(lt*Math.PI/2)+g;for(let at=0,It=F.length;at<It;at++){const mt=N(F[at],q[at],yt);ht(mt.x,mt.y,-L)}for(let at=0,It=T.length;at<It;at++){const mt=T[at];Z=j[at];for(let kt=0,Bt=mt.length;kt<Bt;kt++){const D=N(mt[kt],Z[kt],yt);ht(D.x,D.y,-L)}}}const rt=A+g;for(let $=0;$<U;$++){const lt=d?N(y[$],J[$],rt):y[$];M?(b.copy(C.normals[0]).multiplyScalar(lt.x),v.copy(C.binormals[0]).multiplyScalar(lt.y),I.copy(E[0]).add(b).add(v),ht(I.x,I.y,I.z)):ht(lt.x,lt.y,0)}for(let $=1;$<=l;$++)for(let lt=0;lt<U;lt++){const L=d?N(y[lt],J[lt],rt):y[lt];M?(b.copy(C.normals[$]).multiplyScalar(L.x),v.copy(C.binormals[$]).multiplyScalar(L.y),I.copy(E[$]).add(b).add(v),ht(I.x,I.y,I.z)):ht(L.x,L.y,f/l*$)}for(let $=p-1;$>=0;$--){const lt=$/p,L=u*Math.cos(lt*Math.PI/2),yt=A*Math.sin(lt*Math.PI/2)+g;for(let at=0,It=F.length;at<It;at++){const mt=N(F[at],q[at],yt);ht(mt.x,mt.y,f+L)}for(let at=0,It=T.length;at<It;at++){const mt=T[at];Z=j[at];for(let kt=0,Bt=mt.length;kt<Bt;kt++){const D=N(mt[kt],Z[kt],yt);M?ht(D.x,D.y+E[l-1].y,E[l-1].x+L):ht(D.x,D.y,f+L)}}}V(),st();function V(){const $=i.length/3;if(d){let lt=0,L=U*lt;for(let yt=0;yt<k;yt++){const at=w[yt];tt(at[2]+L,at[1]+L,at[0]+L)}lt=l+p*2,L=U*lt;for(let yt=0;yt<k;yt++){const at=w[yt];tt(at[0]+L,at[1]+L,at[2]+L)}}else{for(let lt=0;lt<k;lt++){const L=w[lt];tt(L[2],L[1],L[0])}for(let lt=0;lt<k;lt++){const L=w[lt];tt(L[0]+U*l,L[1]+U*l,L[2]+U*l)}}n.addGroup($,i.length/3-$,0)}function st(){const $=i.length/3;let lt=0;ut(F,lt),lt+=F.length;for(let L=0,yt=T.length;L<yt;L++){const at=T[L];ut(at,lt),lt+=at.length}n.addGroup($,i.length/3-$,1)}function ut($,lt){let L=$.length;for(;--L>=0;){const yt=L;let at=L-1;at<0&&(at=$.length-1);for(let It=0,mt=l+p*2;It<mt;It++){const kt=U*It,Bt=U*(It+1),D=lt+yt+kt,B=lt+at+kt,H=lt+at+Bt,et=lt+yt+Bt;xt(D,B,H,et)}}}function ht($,lt,L){c.push($),c.push(lt),c.push(L)}function tt($,lt,L){Mt($),Mt(lt),Mt(L);const yt=i.length/3,at=x.generateTopUV(n,i,yt-3,yt-2,yt-1);Dt(at[0]),Dt(at[1]),Dt(at[2])}function xt($,lt,L,yt){Mt($),Mt(lt),Mt(yt),Mt(lt),Mt(L),Mt(yt);const at=i.length/3,It=x.generateSideWallUV(n,i,at-6,at-3,at-2,at-1);Dt(It[0]),Dt(It[1]),Dt(It[3]),Dt(It[1]),Dt(It[2]),Dt(It[3])}function Mt($){i.push(c[$*3+0]),i.push(c[$*3+1]),i.push(c[$*3+2])}function Dt($){r.push($.x),r.push($.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return sx(e,n,t)}static fromJSON(t,e){const n=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];n.push(a)}const i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new xc[i.type]().fromJSON(i)),new Ps(n,t.options)}}const ix={generateTopUV:function(s,t,e,n,i){const r=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],h=t[i*3],l=t[i*3+1];return[new At(r,o),new At(a,c),new At(h,l)]},generateSideWallUV:function(s,t,e,n,i,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],h=t[n*3],l=t[n*3+1],f=t[n*3+2],d=t[i*3],u=t[i*3+1],A=t[i*3+2],g=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-l)<Math.abs(o-h)?[new At(o,1-c),new At(h,1-f),new At(d,1-A),new At(g,1-m)]:[new At(a,1-c),new At(l,1-f),new At(u,1-A),new At(p,1-m)]}};function sx(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){const r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class vs extends Wc{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new vs(t.radius,t.detail)}}class qc extends se{constructor(t=new Yi([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};const n=[],i=[],r=[],o=[];let a=0,c=0;if(Array.isArray(t)===!1)h(t);else for(let l=0;l<t.length;l++)h(t[l]),this.addGroup(a,c,l),a+=c,c=0;this.setIndex(n),this.setAttribute("position",new Ht(i,3)),this.setAttribute("normal",new Ht(r,3)),this.setAttribute("uv",new Ht(o,2));function h(l){const f=i.length/3,d=l.extractPoints(e);let u=d.shape;const A=d.holes;vi.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,m=A.length;p<m;p++){const x=A[p];vi.isClockWise(x)===!0&&(A[p]=x.reverse())}const g=vi.triangulateShape(u,A);for(let p=0,m=A.length;p<m;p++){const x=A[p];u=u.concat(x)}for(let p=0,m=u.length;p<m;p++){const x=u[p];i.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=g.length;p<m;p++){const x=g[p],E=x[0]+f,M=x[1]+f,C=x[2]+f;n.push(E,M,C),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes;return rx(e,t)}static fromJSON(t,e){const n=[];for(let i=0,r=t.shapes.length;i<r;i++){const o=e[t.shapes[i]];n.push(o)}return new qc(n,t.curveSegments)}}function rx(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){const i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}class we extends se{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let h=0;const l=[],f=new P,d=new P,u=[],A=[],g=[],p=[];for(let m=0;m<=n;m++){const x=[],E=m/n;let M=0;m===0&&o===0?M=.5/e:m===n&&c===Math.PI&&(M=-.5/e);for(let C=0;C<=e;C++){const v=C/e;f.x=-t*Math.cos(i+v*r)*Math.sin(o+E*a),f.y=t*Math.cos(o+E*a),f.z=t*Math.sin(i+v*r)*Math.sin(o+E*a),A.push(f.x,f.y,f.z),d.copy(f).normalize(),g.push(d.x,d.y,d.z),p.push(v+M,1-E),x.push(h++)}l.push(x)}for(let m=0;m<n;m++)for(let x=0;x<e;x++){const E=l[m][x+1],M=l[m][x],C=l[m+1][x],v=l[m+1][x+1];(m!==0||o>0)&&u.push(E,M,v),(m!==n-1||c<Math.PI)&&u.push(M,C,v)}this.setIndex(u),this.setAttribute("position",new Ht(A,3)),this.setAttribute("normal",new Ht(g,3)),this.setAttribute("uv",new Ht(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new we(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Rs extends se{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);const o=[],a=[],c=[],h=[],l=new P,f=new P,d=new P;for(let u=0;u<=n;u++)for(let A=0;A<=i;A++){const g=A/i*r,p=u/n*Math.PI*2;f.x=(t+e*Math.cos(p))*Math.cos(g),f.y=(t+e*Math.cos(p))*Math.sin(g),f.z=e*Math.sin(p),a.push(f.x,f.y,f.z),l.x=t*Math.cos(g),l.y=t*Math.sin(g),d.subVectors(f,l).normalize(),c.push(d.x,d.y,d.z),h.push(A/i),h.push(u/n)}for(let u=1;u<=n;u++)for(let A=1;A<=i;A++){const g=(i+1)*u+A-1,p=(i+1)*(u-1)+A-1,m=(i+1)*(u-1)+A,x=(i+1)*u+A;o.push(g,p,x),o.push(p,m,x)}this.setIndex(o),this.setAttribute("position",new Ht(a,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Rs(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class pr extends si{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Y(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class ox extends si{static get type(){return"MeshPhongMaterial"}constructor(t){super(),this.isMeshPhongMaterial=!0,this.color=new Y(16777215),this.specular=new Y(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class pe extends si{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Y(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Po,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ve,this.combine=Do,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}const pl={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class ax{constructor(t,e,n){const i=this;let r=!1,o=0,a=0,c;const h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(l){a++,r===!1&&i.onStart!==void 0&&i.onStart(l,o,a),r=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return c?c(l):l},this.setURLModifier=function(l){return c=l,this},this.addHandler=function(l,f){return h.push(l,f),this},this.removeHandler=function(l){const f=h.indexOf(l);return f!==-1&&h.splice(f,2),this},this.getHandler=function(l){for(let f=0,d=h.length;f<d;f+=2){const u=h[f],A=h[f+1];if(u.global&&(u.lastIndex=0),u.test(l))return A}return null}}}const cx=new ax;class Xc{constructor(t){this.manager=t!==void 0?t:cx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}Xc.DEFAULT_MATERIAL_NAME="__DEFAULT";const jn={};class hx extends Error{constructor(t,e){super(t),this.response=e}}class va extends Xc{constructor(t){super(t)}load(t,e,n,i){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const r=pl.get(t);if(r!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(r),this.manager.itemEnd(t)},0),r;if(jn[t]!==void 0){jn[t].push({onLoad:e,onProgress:n,onError:i});return}jn[t]=[],jn[t].push({onLoad:e,onProgress:n,onError:i});const o=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(h=>{if(h.status===200||h.status===0){if(h.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||h.body===void 0||h.body.getReader===void 0)return h;const l=jn[t],f=h.body.getReader(),d=h.headers.get("X-File-Size")||h.headers.get("Content-Length"),u=d?parseInt(d):0,A=u!==0;let g=0;const p=new ReadableStream({start(m){x();function x(){f.read().then(({done:E,value:M})=>{if(E)m.close();else{g+=M.byteLength;const C=new ProgressEvent("progress",{lengthComputable:A,loaded:g,total:u});for(let v=0,b=l.length;v<b;v++){const I=l[v];I.onProgress&&I.onProgress(C)}m.enqueue(M),x()}},E=>{m.error(E)})}}});return new Response(p)}else throw new hx(`fetch for "${h.url}" responded with ${h.status}: ${h.statusText}`,h)}).then(h=>{switch(c){case"arraybuffer":return h.arrayBuffer();case"blob":return h.blob();case"document":return h.text().then(l=>new DOMParser().parseFromString(l,a));case"json":return h.json();default:if(a===void 0)return h.text();{const f=/charset="?([^;"\s]*)"?/i.exec(a),d=f&&f[1]?f[1].toLowerCase():void 0,u=new TextDecoder(d);return h.arrayBuffer().then(A=>u.decode(A))}}}).then(h=>{pl.add(t,h);const l=jn[t];delete jn[t];for(let f=0,d=l.length;f<d;f++){const u=l[f];u.onLoad&&u.onLoad(h)}}).catch(h=>{const l=jn[t];if(l===void 0)throw this.manager.itemError(t),h;delete jn[t];for(let f=0,d=l.length;f<d;f++){const u=l[f];u.onError&&u.onError(h)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class zo extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Y(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class lx extends zo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Y(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ya=new $t,ml=new P,gl=new P;class Yc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.map=null,this.mapPass=null,this.matrix=new $t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qc,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new ve(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;ml.setFromMatrixPosition(t.matrixWorld),e.position.copy(ml),gl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(gl),e.updateMatrixWorld(),ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ux extends Yc{constructor(){super(new hn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,n=Bs*2*t.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=t.distance||e.far;(n!==e.fov||i!==e.aspect||r!==e.far)&&(e.fov=n,e.aspect=i,e.far=r,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class fx extends zo{constructor(t,e,n=0,i=Math.PI/3,r=0,o=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new ux}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const xl=new $t,Ws=new P,_a=new P;class Ax extends Yc{constructor(){super(new hn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new At(4,2),this._viewportCount=6,this._viewports=[new ve(2,1,1,1),new ve(0,1,1,1),new ve(3,1,1,1),new ve(1,1,1,1),new ve(3,0,1,1),new ve(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,i=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ws.setFromMatrixPosition(t.matrixWorld),n.position.copy(Ws),_a.copy(n.position),_a.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(_a),n.updateMatrixWorld(),i.makeTranslation(-Ws.x,-Ws.y,-Ws.z),xl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(xl)}}class dx extends zo{constructor(t,e,n=0,i=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Ax}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class px extends Yc{constructor(){super(new gu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class mx extends zo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new px}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sc);class gx extends _u{constructor(){super();const t=new te;t.deleteAttribute("uv");const e=new pr({side:Ke}),n=new pr,i=new dx(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const r=new Nt(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);const o=new Nt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new Nt(t,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const c=new Nt(t,n);c.position.set(6.167,.857,7.803),c.rotation.set(0,.561,0),c.scale.set(3.927,6.285,3.687),this.add(c);const h=new Nt(t,n);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);const l=new Nt(t,n);l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),this.add(l);const f=new Nt(t,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);const d=new Nt(t,us(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const u=new Nt(t,us(50));u.position.set(-16.109,18.021,-8.207),u.scale.set(.1,2.425,2.751),this.add(u);const A=new Nt(t,us(17));A.position.set(14.904,12.198,-1.832),A.scale.set(.15,4.265,6.331),this.add(A);const g=new Nt(t,us(43));g.position.set(-.462,8.89,14.52),g.scale.set(4.38,5.441,.088),this.add(g);const p=new Nt(t,us(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const m=new Nt(t,us(100));m.position.set(0,20,0),m.scale.set(1,.1,1),this.add(m)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function us(s){const t=new ke;return t.color.setScalar(s),t}const xx=0,Gi=1,Du=2,Lu=3,Un=320;class Ex{constructor(t,e){this.g=t;const n=t.nx*t.nz,i=new Int16Array(e,0,n);this.h=new Float32Array(n);for(let r=0;r<n;r++)this.h[r]=i[r]/100;this.kind=new Uint8Array(e,n*2,n)}H(t,e){const n=this.g;let i=(t-n.x0)/n.step,r=(e-n.z0)/n.step;i=i<0?0:i>n.nx-1.001?n.nx-1.001:i,r=r<0?0:r>n.nz-1.001?n.nz-1.001:r;const o=i|0,a=r|0,c=i-o,h=r-a,l=n.nx,f=this.h,d=a*l+o;return c+h<=1?f[d]+(f[d+1]-f[d])*c+(f[d+l]-f[d])*h:f[d+l+1]+(f[d+l]-f[d+l+1])*(1-c)+(f[d+1]-f[d+l+1])*(1-h)}kindAt(t,e){const n=this.g,i=Math.round((t-n.x0)/n.step),r=Math.round((e-n.z0)/n.step);return i<0||r<0||i>=n.nx||r>=n.nz?Gi:this.kind[r*n.nx+i]}get bounds(){const t=this.g;return[t.x0,t.z0,t.x0+(t.nx-1)*t.step,t.z0+(t.nz-1)*t.step]}}const El={[xx]:new Y("#978b80"),[Gi]:new Y("#5e7476"),[Du]:new Y("#86a63a"),[Lu]:new Y("#a89c8c")},wo={uWet:{value:0},uTime:{value:0}},Pu=new zc(new Uint8Array([0,0,0,255]),1,1);Pu.needsUpdate=!0;function Mx(s){s.uniforms.uWet=wo.uWet,s.uniforms.uTime=wo.uTime,s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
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
  diffuseColor.rgb = gc;`)}function vx(s){const t=new pe({vertexColors:!0,map:s||Pu});return t.onBeforeCompile=Mx,t.customProgramCacheKey=()=>"ground-v3",t}class yx{constructor(t){this.G=t,this.group=new Ce,this.tiles=new Map,this.painter=null,this.res=[1024,192],this.maskNear=230,this.group.name="ground"}build(t,e,n,i){const r=this.G,o=r.g,a=n===0?o.step:o.step*4,c=Math.round(Un/a)+1,h=o.x0+t*Un,l=o.z0+e*Un,f=[],d=[],u=[],A=[],g=[],p=new Y;for(let v=0;v<c;v++)for(let b=0;b<c;b++){const I=h+b*a,_=l+v*a,y=r.H(I,_);f.push(I,y,_),u.push(b/(c-1),v/(c-1));const T=r.kindAt(I,_);p.copy(El[T]??El[0]),T===Gi&&p.multiplyScalar(.8),d.push(p.r,p.g,p.b),A.push(T===Du?1:0,T===Lu?1:0,T===Gi?1:0)}for(let v=0;v<c-1;v++)for(let b=0;b<c-1;b++){const I=v*c+b;g.push(I,I+c,I+1,I+1,I+c,I+c+1)}const m=[];for(let v=0;v<c;v++)m.push(v);for(let v=1;v<c;v++)m.push(v*c+c-1);for(let v=c-2;v>=0;v--)m.push((c-1)*c+v);for(let v=c-2;v>=0;v--)m.push(v*c);const x=f.length/3;for(const v of m)f.push(f[v*3],f[v*3+1]-8,f[v*3+2]),d.push(d[v*3],d[v*3+1],d[v*3+2]),u.push(u[v*2],u[v*2+1]),A.push(A[v*3],A[v*3+1],A[v*3+2]);for(let v=0;v<m.length-1;v++){const b=m[v],I=m[v+1],_=x+v,y=x+v+1;g.push(b,I,_,I,y,_,b,_,I,I,_,y)}const E=new se;E.setAttribute("position",new Ht(f,3)),E.setAttribute("color",new Ht(d,3)),E.setAttribute("uv",new Ht(u,2)),E.setAttribute("kw",new Ht(A,3)),E.setIndex(g),E.computeVertexNormals(),E.computeBoundingSphere();const M=this.painter?this.painter(h,l,Un,i):null,C=new Nt(E,vx(M));return C.receiveShadow=!0,C.matrixAutoUpdate=!1,C.name=`ground_${t}_${e}_${n}`,{mesh:C,lod:n,mask:M,res:i,x0:h,z0:l}}freeMask(t){if(t.mask){const e=t.mask.image;t.mask.dispose(),e&&"width"in e&&(e.width=e.height=0),t.mask=null}}drop(t){this.group.remove(t.mesh),t.mesh.geometry.dispose(),t.mesh.material.dispose(),this.freeMask(t)}update(t,e,n,i,r=4){const o=this.G.g,a=Math.ceil((o.nx-1)*o.step/Un),c=Math.ceil((o.nz-1)*o.step/Un),h=new Map;for(let d=0;d<c;d++)for(let u=0;u<a;u++){const A=o.x0+(u+.5)*Un,g=o.z0+(d+.5)*Un,p=Math.max(0,Math.hypot(A-t,g-e)-Un*.71);p<i&&h.set(`${u},${d}`,[p<n?0:1,p])}for(const[d,u]of this.tiles)h.has(d)||(this.drop(u),this.tiles.delete(d));const l=[...h].filter(([d,u])=>this.tiles.get(d)?.lod!==u[0]).sort((d,u)=>d[1][1]-u[1][1]);for(const[d,[u,A]]of l.slice(0,r)){const[g,p]=d.split(",").map(Number),m=this.tiles.get(d);m&&this.drop(m);const x=this.build(g,p,u,A<this.maskNear?this.res[0]:this.res[1]);this.group.add(x.mesh),this.tiles.set(d,x)}let f=0;if(this.painter)for(const[d,[,u]]of[...h].sort((A,g)=>A[1][1]-g[1][1])){const A=this.tiles.get(d);if(!A)continue;const g=u<this.maskNear?this.res[0]:u>this.maskNear+120?this.res[1]:A.res;if(g===A.res)continue;this.freeMask(A),A.mask=this.painter(A.x0,A.z0,Un,g),A.res=g;const p=A.mesh.material;if(p.map=A.mask,p.needsUpdate=!1,++f>=Math.max(1,r>>1))break}return l.length+f}}const Ml=2.3;function _x(s,t){const n=new Map,i=(o,a)=>o*100003+a;for(const o of s.ways){if(o.bridge)continue;let a=1e9,c=-1e9,h=1e9,l=-1e9;const f=o.pts;for(let u=0;u<f.length;u+=2)a=Math.min(a,f[u]),c=Math.max(c,f[u]),h=Math.min(h,f[u+1]),l=Math.max(l,f[u+1]);const d=o.width/2+Ml+2;for(let u=Math.floor((a-d)/160);u<=Math.floor((c+d)/160);u++)for(let A=Math.floor((h-d)/160);A<=Math.floor((l+d)/160);A++){const g=i(u,A);let p=n.get(g);p||n.set(g,p=[]),p.push(o.i)}}const r=(o,a,c,h,l,f,d)=>{const u=a.pts,A=u.length/2;if(!a.hw){o.lineWidth=(a.width+2*c)*h,o.beginPath();for(let E=0;E<A;E++){const M=(u[2*E]-l)*h,C=(u[2*E+1]-f)*h;E?o.lineTo(M,C):o.moveTo(M,C)}o.stroke();return}const g=a.width/2,p=[],m=[],x=()=>{if(p.length>=4){o.beginPath(),o.moveTo(p[0],p[1]);for(let E=2;E<p.length;E+=2)o.lineTo(p[E],p[E+1]);for(let E=m.length-2;E>=0;E-=2)o.lineTo(m[E],m[E+1]);o.closePath(),o.fill()}p.length=0,m.length=0};for(let E=0;E<A;E++){const M=Math.max(0,E-1),C=Math.min(A-1,E+1);let v=u[2*C]-u[2*M],b=u[2*C+1]-u[2*M+1];const I=Math.hypot(v,b)||1;v/=I,b/=I;const _=a.hw[E]<g-.3;if(d&&_){x();continue}const y=(a.hw[E]+c)*h,T=(u[2*E]-l)*h,S=(u[2*E+1]-f)*h;p.push(T-b*y,S+v*y),m.push(T+b*y,S-v*y),(E===0||E===A-1)&&(o.beginPath(),o.arc(T,S,y,0,Math.PI*2),o.fill())}x()};return(o,a,c,h)=>{const l=document.createElement("canvas");l.width=l.height=h;const f=l.getContext("2d"),d=h/c;f.fillStyle="#000",f.fillRect(0,0,h,h),f.lineCap=f.lineJoin="round",f.globalCompositeOperation="lighter";const u=new Set,A=[];for(let p=Math.floor(o/160);p<=Math.floor((o+c)/160);p++)for(let m=Math.floor(a/160);m<=Math.floor((a+c)/160);m++)for(const x of n.get(i(p,m))||[])u.has(x)||(u.add(x),A.push(s.ways[x]));f.strokeStyle=f.fillStyle="#00ff00";for(const p of A)p.code>=2&&p.code<=6&&r(f,p,Ml,d,o,a,!0);f.strokeStyle=f.fillStyle="#0000ff";for(const p of A)p.code===7&&r(f,p,0,d,o,a,!1);f.strokeStyle=f.fillStyle="#ff0000";for(const p of A)p.code!==7&&r(f,p,0,d,o,a,!1);const g=new Ln(l);return g.flipY=!1,g.colorSpace=Bn,g.wrapS=g.wrapT=kn,g.generateMipmaps=!0,g.minFilter=zn,g.magFilter=mn,g.anisotropy=h>=512?t:2,g}}const Uu=new Set([1,2,3,4,5,6,7,9]);class wx{constructor(t,e){this.G=e,this.ways=[],this.nodes=[],this.grid=new Map,this.CELL=40,this.group=new Ce,this.chunks=[],this.names=t.names,this.lamps=t.lamps,this.parts=t.parts??null;const n=new Map,i=(r,o)=>{const a=`${Math.round(r*2)},${Math.round(o*2)}`;let c=n.get(a);return c===void 0&&(c=this.nodes.length,n.set(a,c),this.nodes.push({id:c,x:r,z:o,ways:[]})),c};t.ways.forEach((r,o)=>{const a=r[5];let c=a;if(r[4]!==1&&!r[7]){c=[];for(let u=0;u+2<a.length;u+=2){const A=Math.hypot(a[u+2]-a[u],a[u+3]-a[u+1]),g=Math.max(1,Math.ceil(A/5));for(let p=0;p<g;p++)c.push(a[u]+(a[u+2]-a[u])*p/g,a[u+1]+(a[u+3]-a[u+1])*p/g)}c.push(a[a.length-2],a[a.length-1])}const h=new Float32Array(c),l=h.length/2,f=new Float32Array(l);for(let u=1;u<l;u++)f[u]=f[u-1]+Math.hypot(h[2*u]-h[2*u-2],h[2*u+1]-h[2*u-1]);const d={i:o,code:r[0],width:r[1],lanes:r[2],oneway:r[3]===1,bridge:r[4]===1,pts:h,ys:r[6]?new Float32Array(r[6]):null,hw:r[7]?new Float32Array(r[7]):null,len:f[l-1],cum:f,name:t.names[o],a:0,b:0};d.a=i(h[0],h[1]),d.b=i(h[2*l-2],h[2*l-1]),this.nodes[d.a].ways.push({w:o,end:0}),this.nodes[d.b].ways.push({w:o,end:1}),this.ways.push(d);for(let u=0;u<l-1;u++){const A=(h[2*u]+h[2*u+2])/2,g=(h[2*u+1]+h[2*u+3])/2,p=this.cellKey(A,g);let m=this.grid.get(p);m||this.grid.set(p,m=[]),m.push(o,u)}}),this.asphalt=new pe({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),this.buildMeshes()}cellKey(t,e){return Math.floor(t/this.CELL)*100003+Math.floor(e/this.CELL)}halfAt(t,e,n=0){return t.hw?t.hw[e]+(t.hw[Math.min(e+1,t.hw.length-1)]-t.hw[e])*n:t.width/2}dirAt(t,e){const n=t.pts.length/2,i=e===0?1:-1;let r=e===0?0:n-1;const o=t.pts[2*r],a=t.pts[2*r+1];let c=0,h=0;for(;r+i>=0&&r+i<n&&Math.hypot(c,h)<8;)r+=i,c=t.pts[2*r]-o,h=t.pts[2*r+1]-a;const l=Math.hypot(c,h)||1;return[c/l,h/l]}yAt(t,e){return t.ys?t.ys[e]:this.G.H(t.pts[2*e],t.pts[2*e+1])}nearest(t,e,n=20,i,r){let o=null;const a=Math.ceil(n/this.CELL),c=Math.floor(t/this.CELL),h=Math.floor(e/this.CELL);for(let l=-a;l<=a;l++)for(let f=-a;f<=a;f++){const d=this.grid.get((c+l)*100003+(h+f));if(d)for(let u=0;u<d.length;u+=2){const A=this.ways[d[u]],g=d[u+1];if(i&&!i(A))continue;const p=A.pts[2*g],m=A.pts[2*g+1],x=A.pts[2*g+2]-p,E=A.pts[2*g+3]-m,M=x*x+E*E||1e-6,C=Math.max(0,Math.min(1,((t-p)*x+(e-m)*E)/M)),v=p+x*C,b=m+E*C;let I=Math.hypot(t-v,e-b);const _=this.yAt(A,g)*(1-C)+this.yAt(A,g+1)*C;if(!(r!==void 0&&Math.abs(_-r)>4)&&(r!==void 0&&(I+=Math.abs(_-r)*.5),I<n&&(!o||I<o.d))){const y=Math.sqrt(M);o={w:A,k:g,t:C,d:I,px:v,pz:b,y:_,dx:x/y,dz:E/y}}}}return o}deckAt(t,e,n){const i=this.nearest(t,e,14,r=>r.bridge,n);return!i||i.d>i.w.width/2+1.2?null:i.y}buildMeshes(){const e=new Map,n=(g,p)=>{const m=`${Math.floor(g/500)},${Math.floor(p/500)}`;let x=e.get(m);return x||e.set(m,x={road:[[],[]],walk:[[],[]],mark:[[],[]],deck:[[],[]]}),x};new Y,new Y("#b7aa9c");const i=new Y("#f2ead8");new Y("#f2ead8");const r=new Y("#8f877b"),o=new Y("#6f6a64"),a=(g,p,m,x,E,M)=>{g[0].push(...p,...m,...x,...m,...E,...x);for(let C=0;C<6;C++)g[1].push(M.r,M.g,M.b)},c=(g,p,m,x,E,M,C=0,v=1/0,b=0,I=0)=>{const _=g.width/2,y=g.pts.length/2,T=g.pts,S=w=>{const F=Math.max(0,w-1),N=Math.min(y-1,w+1),U=T[2*N]-T[2*F],k=T[2*N+1]-T[2*F+1],Q=Math.hypot(U,k)||1;return[-k/Q,U/Q]};for(let w=0;w<y-1;w++){const F=g.cum[w],N=g.cum[w+1];if(N<C||F>v||b>0&&Math.floor((F+N)/2/b)%2===1)continue;const U=Math.max(0,(C-F)/(N-F||1)),k=Math.min(1,(v-F)/(N-F||1)),Q=[T[2*w]+(T[2*w+2]-T[2*w])*U,T[2*w+1]+(T[2*w+3]-T[2*w+1])*U],q=[T[2*w]+(T[2*w+2]-T[2*w])*k,T[2*w+1]+(T[2*w+3]-T[2*w+1])*k],j=S(w),Z=S(w+1),J=g.ys?this.yAt(g,w)*(1-U)+this.yAt(g,w+1)*U:null,rt=g.ys?this.yAt(g,w)*(1-k)+this.yAt(g,w+1)*k:null,V=(Mt,Dt,$,lt)=>{const L=Mt[0]+Dt[0]*$,yt=Mt[1]+Dt[1]*$;return[L,(lt??this.G.H(L,yt))+x,yt]},st=n(Q[0],Q[1]);let ut=p,ht=p,tt=m,xt=m;if(g.hw&&I){const Mt=g.hw[w]+(g.hw[w+1]-g.hw[w])*U,Dt=g.hw[w]+(g.hw[w+1]-g.hw[w])*k;if(I===1)ut*=Mt/_,ht*=Dt/_,tt*=Mt/_,xt*=Dt/_;else if(Math.min(Mt,Dt)<_-.3)continue}a(st[M],V(Q,j,ut-tt/2,J),V(Q,j,ut+tt/2,J),V(q,Z,ht-xt/2,rt),V(q,Z,ht+xt/2,rt),E)}},h=(g,p)=>{const[m,x]=this.dirAt(g,p);let E=0;for(const M of this.nodes[p===0?g.a:g.b].ways){const C=this.ways[M.w];if(C===g||C.code===7||C.code===8)continue;const[v,b]=this.dirAt(C,M.end);m*v+x*b<-.9||(E=Math.max(E,C.width/2+(C.code<=4||C.code===9?3.5:1.8)))}return E},l=new Y("#56575c");for(const g of this.ways){const p=g.width/2;if(g.bridge&&(c(g,0,g.width+1.6,.02,r,"deck"),this.bridgeSides(g,n,o),c(g,0,g.width,.06,l,"road")),g.code>6&&g.code!==9)continue;const m=h(g,0),x=g.len-h(g,1);if(x-m<4)continue;const E=g.bridge?.09:.06;if(!g.oneway&&g.lanes>=2&&g.width>=5.5&&c(g,0,.16,E,i,"mark",m,x,g.code<=3?0:4,1),g.code<=3&&(c(g,-(p-.3),.14,E,i,"mark",m,x,0,2),c(g,p-.3,.14,E,i,"mark",m,x,0,2)),g.lanes>=3||g.oneway&&g.lanes>=2){const M=g.width/g.lanes;for(let C=1;C<g.lanes;C++){const v=-p+C*M;Math.abs(v)<.3&&!g.oneway||c(g,v,.13,E,i,"mark",m,x,4,1)}}}const f=(g,p,m,x=!1)=>{if(!g[0].length)return null;const E=new se;E.setAttribute("position",new Ht(g[0],3)),E.setAttribute("color",new Ht(g[1],3)),E.computeVertexNormals(),E.computeBoundingSphere();const M=new Nt(E,p);return M.renderOrder=m,M.receiveShadow=!0,M.castShadow=x,M.matrixAutoUpdate=!1,M},d=new pe({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2}),u=new pe({vertexColors:!0,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),A=new pe({vertexColors:!0,side:on});this.roadMat=this.asphalt,this.markMat=u,this.walkMat=d;for(const[g,p]of e){const[m,x]=g.split(",").map(Number),E=new Ce;E.name=`roads_${g}`;for(const M of[f(p.road,this.asphalt,2),f(p.mark,u,3),f(p.deck,A,0,!0)])M&&E.add(M);this.group.add(E),this.chunks.push({mesh:E,cx:(m+.5)*500,cz:(x+.5)*500})}}bridgeSides(t,e,n){const i=t.pts.length/2,r=t.pts,o=t.width/2+.8;for(let a=0;a<i-1;a++){const c=r[2*a+2]-r[2*a],h=r[2*a+3]-r[2*a+1],l=Math.hypot(c,h)||1,f=-h/l,d=c/l,u=this.yAt(t,a),A=this.yAt(t,a+1),g=e(r[2*a],r[2*a+1]).deck;for(const p of[-1,1]){const m=r[2*a]+f*o*p,x=r[2*a+1]+d*o*p,E=r[2*a+2]+f*o*p,M=r[2*a+3]+d*o*p,C=[[m,u-1,x],[E,A-1,M],[m,u+1,x],[E,A+1,M]];g[0].push(...C[0],...C[1],...C[2],...C[1],...C[3],...C[2]);for(let v=0;v<6;v++)g[1].push(n.r,n.g,n.b)}if(Math.floor(t.cum[a]/45)!==Math.floor(t.cum[a+1]/45)){const p=this.G.H(r[2*a],r[2*a+1]),m=u-1,x=Math.min(p,0)-3;if(m-x<2.5||m-Math.max(p,0)>22)continue;const E=1.4,M=r[2*a],C=r[2*a+1],v=[[-E,-E],[E,-E],[E,E],[-E,E]].map(([b,I])=>[M+f*b*(t.width/4)+c/l*I,C+d*b*(t.width/4)+h/l*I]);for(let b=0;b<4;b++){const I=v[b],_=v[(b+1)%4];g[0].push(I[0],x,I[1],_[0],x,_[1],I[0],m,I[1],_[0],x,_[1],_[0],m,_[1],I[0],m,I[1]);for(let y=0;y<6;y++)g[1].push(n.r*.9,n.g*.9,n.b*.9)}}}}update(t,e,n){for(const i of this.chunks)i.mesh.visible=Math.hypot(i.cx-t,i.cz-e)<n+360}isJunction(t){return t.ways.filter(e=>Uu.has(this.ways[e.w].code)).length>=3}}class Cx{constructor(t=4){this.pool=t,this.queue=[],this.workers=[],this.workersResolve=[],this.workerStatus=0}_initWorker(t){if(!this.workers[t]){const e=this.workerCreator();e.addEventListener("message",this._onMessage.bind(this,t)),this.workers[t]=e}}_getIdleWorker(){for(let t=0;t<this.pool;t++)if(!(this.workerStatus&1<<t))return t;return-1}_onMessage(t,e){const n=this.workersResolve[t];if(n&&n(e),this.queue.length){const{resolve:i,msg:r,transfer:o}=this.queue.shift();this.workersResolve[t]=i,this.workers[t].postMessage(r,o)}else this.workerStatus^=1<<t}setWorkerCreator(t){this.workerCreator=t}setWorkerLimit(t){this.pool=t}postMessage(t,e){return new Promise(n=>{const i=this._getIdleWorker();i!==-1?(this._initWorker(i),this.workerStatus|=1<<i,this.workersResolve[i]=n,this.workers[i].postMessage(t,e)):this.queue.push({resolve:n,msg:t,transfer:e})})}dispose(){this.workers.forEach(t=>t.terminate()),this.workersResolve.length=0,this.workers.length=0,this.queue.length=0,this.workerStatus=0}}const Ix=0,vl=2,Sx=1,yl=2,bx=0,Bx=1,Tx=10,Rx=0,Fu=9,Qu=15,Nu=16,ku=22,zu=37,Ou=43,Gu=76,Hu=83,Vu=97,Wu=100,qu=103,Xu=109,Yu=165,Ju=166,Jc=1000066e3;class Dx{constructor(){this.vkFormat=0,this.typeSize=1,this.pixelWidth=0,this.pixelHeight=0,this.pixelDepth=0,this.layerCount=0,this.faceCount=1,this.supercompressionScheme=0,this.levels=[],this.dataFormatDescriptor=[{vendorId:0,descriptorType:0,descriptorBlockSize:0,versionNumber:2,colorModel:0,colorPrimaries:1,transferFunction:2,flags:0,texelBlockDimension:[0,0,0,0],bytesPlane:[0,0,0,0,0,0,0,0],samples:[]}],this.keyValue={},this.globalData=null}}class qs{constructor(t,e,n,i){this._dataView=void 0,this._littleEndian=void 0,this._offset=void 0,this._dataView=new DataView(t.buffer,t.byteOffset+e,n),this._littleEndian=i,this._offset=0}_nextUint8(){const t=this._dataView.getUint8(this._offset);return this._offset+=1,t}_nextUint16(){const t=this._dataView.getUint16(this._offset,this._littleEndian);return this._offset+=2,t}_nextUint32(){const t=this._dataView.getUint32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint64(){const t=this._dataView.getUint32(this._offset,this._littleEndian)+4294967296*this._dataView.getUint32(this._offset+4,this._littleEndian);return this._offset+=8,t}_nextInt32(){const t=this._dataView.getInt32(this._offset,this._littleEndian);return this._offset+=4,t}_nextUint8Array(t){const e=new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+this._offset,t);return this._offset+=t,e}_skip(t){return this._offset+=t,this}_scan(t,e){e===void 0&&(e=0);const n=this._offset;let i=0;for(;this._dataView.getUint8(this._offset)!==e&&i<t;)i++,this._offset++;return i<t&&this._offset++,new Uint8Array(this._dataView.buffer,this._dataView.byteOffset+n,i)}}const $e=[171,75,84,88,32,50,48,187,13,10,26,10];function _l(s){return new TextDecoder().decode(s)}function Lx(s){const t=new Uint8Array(s.buffer,s.byteOffset,$e.length);if(t[0]!==$e[0]||t[1]!==$e[1]||t[2]!==$e[2]||t[3]!==$e[3]||t[4]!==$e[4]||t[5]!==$e[5]||t[6]!==$e[6]||t[7]!==$e[7]||t[8]!==$e[8]||t[9]!==$e[9]||t[10]!==$e[10]||t[11]!==$e[11])throw new Error("Missing KTX 2.0 identifier.");const e=new Dx,n=17*Uint32Array.BYTES_PER_ELEMENT,i=new qs(s,$e.length,n,!0);e.vkFormat=i._nextUint32(),e.typeSize=i._nextUint32(),e.pixelWidth=i._nextUint32(),e.pixelHeight=i._nextUint32(),e.pixelDepth=i._nextUint32(),e.layerCount=i._nextUint32(),e.faceCount=i._nextUint32();const r=i._nextUint32();e.supercompressionScheme=i._nextUint32();const o=i._nextUint32(),a=i._nextUint32(),c=i._nextUint32(),h=i._nextUint32(),l=i._nextUint64(),f=i._nextUint64(),d=new qs(s,$e.length+n,3*r*8,!0);for(let k=0;k<r;k++)e.levels.push({levelData:new Uint8Array(s.buffer,s.byteOffset+d._nextUint64(),d._nextUint64()),uncompressedByteLength:d._nextUint64()});const u=new qs(s,o,a,!0),A={vendorId:u._skip(4)._nextUint16(),descriptorType:u._nextUint16(),versionNumber:u._nextUint16(),descriptorBlockSize:u._nextUint16(),colorModel:u._nextUint8(),colorPrimaries:u._nextUint8(),transferFunction:u._nextUint8(),flags:u._nextUint8(),texelBlockDimension:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],bytesPlane:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],samples:[]},g=(A.descriptorBlockSize/4-6)/4;for(let k=0;k<g;k++){const Q={bitOffset:u._nextUint16(),bitLength:u._nextUint8(),channelType:u._nextUint8(),samplePosition:[u._nextUint8(),u._nextUint8(),u._nextUint8(),u._nextUint8()],sampleLower:-1/0,sampleUpper:1/0};64&Q.channelType?(Q.sampleLower=u._nextInt32(),Q.sampleUpper=u._nextInt32()):(Q.sampleLower=u._nextUint32(),Q.sampleUpper=u._nextUint32()),A.samples[k]=Q}e.dataFormatDescriptor.length=0,e.dataFormatDescriptor.push(A);const p=new qs(s,c,h,!0);for(;p._offset<h;){const k=p._nextUint32(),Q=p._scan(k),q=_l(Q);if(e.keyValue[q]=p._nextUint8Array(k-Q.byteLength-1),q.match(/^ktx/i)){const j=_l(e.keyValue[q]);e.keyValue[q]=j.substring(0,j.lastIndexOf("\0"))}p._skip(k%4?4-k%4:0)}if(f<=0)return e;const m=new qs(s,l,f,!0),x=m._nextUint16(),E=m._nextUint16(),M=m._nextUint32(),C=m._nextUint32(),v=m._nextUint32(),b=m._nextUint32(),I=[];for(let k=0;k<r;k++)I.push({imageFlags:m._nextUint32(),rgbSliceByteOffset:m._nextUint32(),rgbSliceByteLength:m._nextUint32(),alphaSliceByteOffset:m._nextUint32(),alphaSliceByteLength:m._nextUint32()});const _=l+m._offset,y=_+M,T=y+C,S=T+v,w=new Uint8Array(s.buffer,s.byteOffset+_,M),F=new Uint8Array(s.buffer,s.byteOffset+y,C),N=new Uint8Array(s.buffer,s.byteOffset+T,v),U=new Uint8Array(s.buffer,s.byteOffset+S,b);return e.globalData={endpointCount:x,selectorCount:E,imageDescs:I,endpointsData:w,selectorsData:F,tablesData:N,extendedData:U},e}let wa,$n,yc;const Ca={env:{emscripten_notify_memory_growth:function(s){yc=new Uint8Array($n.exports.memory.buffer)}}};let Px=class{init(){return wa||(wa=typeof fetch<"u"?fetch("data:application/wasm;base64,"+wl).then(t=>t.arrayBuffer()).then(t=>WebAssembly.instantiate(t,Ca)).then(this._init):WebAssembly.instantiate(Buffer.from(wl,"base64"),Ca).then(this._init),wa)}_init(t){$n=t.instance,Ca.env.emscripten_notify_memory_growth(0)}decode(t,e=0){if(!$n)throw new Error("ZSTDDecoder: Await .init() before decoding.");const n=t.byteLength,i=$n.exports.malloc(n);yc.set(t,i),e=e||Number($n.exports.ZSTD_findDecompressedSize(i,n));const r=$n.exports.malloc(e),o=$n.exports.ZSTD_decompress(r,e,i,n),a=yc.slice(r,r+o);return $n.exports.free(i),$n.exports.free(r),a}};const wl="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IAMNACAEQQNxBEADQCACRQ0FIAAgAkF/aiICaiIDIAEgAmotAAA6AAAgA0EDcQ0ACwsgAkEDTQ0AA0AgACACQXxqIgJqIAEgAmooAgA2AgAgAkEDSw0ACwsgAkUNAgNAIAAgAkF/aiICaiABIAJqLQAAOgAAIAINAAsMAgsgAkEDTQ0AIAIhBANAIAMgASgCADYCACABQQRqIQEgA0EEaiEDIARBfGoiBEEDSw0ACyACQQNxIQILIAJFDQADQCADIAEtAAA6AAAgA0EBaiEDIAFBAWohASACQX9qIgINAAsLIAAL8wICAn8BfgJAIAJFDQAgACACaiIDQX9qIAE6AAAgACABOgAAIAJBA0kNACADQX5qIAE6AAAgACABOgABIANBfWogAToAACAAIAE6AAIgAkEHSQ0AIANBfGogAToAACAAIAE6AAMgAkEJSQ0AIABBACAAa0EDcSIEaiIDIAFB/wFxQYGChAhsIgE2AgAgAyACIARrQXxxIgRqIgJBfGogATYCACAEQQlJDQAgAyABNgIIIAMgATYCBCACQXhqIAE2AgAgAkF0aiABNgIAIARBGUkNACADIAE2AhggAyABNgIUIAMgATYCECADIAE2AgwgAkFwaiABNgIAIAJBbGogATYCACACQWhqIAE2AgAgAkFkaiABNgIAIAQgA0EEcUEYciIEayICQSBJDQAgAa0iBUIghiAFhCEFIAMgBGohAQNAIAEgBTcDGCABIAU3AxAgASAFNwMIIAEgBTcDACABQSBqIQEgAkFgaiICQR9LDQALCyAACy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAIajYCACADCy8BAn8gACgCBCAAKAIAQQJ0aiICLQACIQMgACACLwEAIAEgAi0AAxAFajYCACADCx8AIAAgASACKAIEEAg2AgAgARAEGiAAIAJBCGo2AgQLCAAgAGdBH3MLugUBDX8jAEEQayIKJAACfyAEQQNNBEAgCkEANgIMIApBDGogAyAEEAsaIAAgASACIApBDGpBBBAVIgBBbCAAEAMbIAAgACAESxsMAQsgAEEAIAEoAgBBAXRBAmoQECENQVQgAygAACIGQQ9xIgBBCksNABogAiAAQQVqNgIAIAMgBGoiAkF8aiEMIAJBeWohDiACQXtqIRAgAEEGaiELQQQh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ASIDNgLE4AEgACgCvOABIQQgACABNgK84AEgACABIAJqNgK44AEgACABIAQgA2tqNgLA4AELpgEBAX8gACAAKALs4QEQFjYCyOABIABCADcD+OABIABCADcDuOABIABBwOABakIANwMAIABBqNAAaiIBQYyAgOAANgIAIABBADYCmOIBIABCADcDiOEBIABCAzcDgOEBIABBrNABakHgEikCADcCACAAQbTQAWpB6BIoAgA2AgAgACABNgIMIAAgAEGYIGo2AgggACAAQaAwajYCBCAAIABBEGo2AgALYQEBf0G4fyEDAkAgAUEDSQ0AIAIgABAhIgFBA3YiADYCCCACIAFBAXE2AgQgAiABQQF2QQNxIgM2AgACQCADQX9qIgFBAksNAAJAIAFBAWsOAgEAAgtBbA8LIAAhAwsgAwsMACAAIAEgAkEAEC4LiAQCA38CfiADEBYhBCAAQQBBKBAQIQAgBCACSwRAIAQPCyABRQRAQX8PCwJAAkAgA0EBRg0AIAEoAAAiBkGo6r5pRg0AQXYhAyAGQXBxQdDUtMIBRw0BQQghAyACQQhJDQEgAEEAQSgQECEAIAEoAAQhASAAQQE2AhQgACABrTcDAEEADwsgASACIAMQLyIDIAJLDQAgACADNgIYQXIhAyABIARqIgVBf2otAAAiAkEIcQ0AIAJBIHEiBkUEQEFwIQMgBS0AACIFQacBSw0BIAVBB3GtQgEgBUEDdkEKaq2GIgdCA4h+IAd8IQggBEEBaiEECyACQQZ2IQMgAkECdiEFAkAgAkEDcUF/aiICQQJLBEBBACECDAELAkACQAJAIAJBAWsOAgECAAsgASAEai0AACECIARBAWohBAwCCyABIARqLwAAIQIgBEECaiEEDAELIAEgBGooAAAhAiAEQQRqIQQLIAVBAXEhBQJ+AkACQAJAIANBf2oiA0ECTQRAIANBAWsOAgIDAQtCfyAGRQ0DGiABIARqMQAADAMLIAEgBGovAACtQoACfAwCCyABIARqKAAArQwBCyABIARqKQAACyEHIAAgBTYCICAAIAI2AhwgACAHNwMAQQAhAyAAQQA2AhQgACAHIAggBhsiBzcDCCAAIAdCgIAIIAdCgIAIVBs+AhALIAMLWwEBf0G4fyEDIAIQFiICIAFNBH8gACACakF/ai0AACIAQQNxQQJ0QaAeaigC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C0Egak8NAQsgByAHKQNoNwMQIAcgBykDYDcDCCAEIA0gB0EIaiAHQdwAaiAPIA4gESAQEB4hCwwBCyACIARqIQggBCAKEAcgAkERTwRAIARBEGohAgNAIAIgCkEQaiIKEAcgAkEQaiICIAhJDQALCyAIIAlrIQIgByATNgJcIAkgCCAOa0sEQCAJIAggEWtLBEBBbCELDAILIBAgAiAOayICaiIKIANqIBBNBEAgCCAKIAMQDxoMAgsgCCAKQQAgAmsQDyEIIAcgAiADaiIDNgJkIAggAmshCCAOIQILIAlBEE8EQCADIAhqIQMDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALDAELAkAgCUEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgCUECdCIDQcAeaigCAGoiAhAXIAIgA0HgHmooAgBrIQIgBygCZCEDDAELIAggAhAMCyADQQlJDQAgAyAIaiEDIAhBCGoiCCACQQhqIgJrQQ9MBEADQCAIIAIQDCACQQhqIQIgCEEIaiIIIANJDQAMAgALAAsDQCAIIAIQByACQRBqIQIgCEEQaiIIIANJDQALCyAHQRhqEAQaIAsgDCALEAMiAhshDCAEIAQgC2ogAhshBCAFQX9qIgUNAAsgDBADDQFBbCEMIAdBGGoQBEECSQ0BQQAhCANAIAhBA0cEQCAAIAhBAnQiAmpBrNABaiACIAdqKAJENgIAIAhBAWohCAwBCwsgBygCXCEIC0G6fyEMIA8gCGsiACANIARrSw0AIAQEfyAEIAggABALIABqBUEACyABayEMCyAHQfAAaiQAIAwLkRcCFn8FfiMAQdABayIHJAAgByAAKALw4QEiCDYCvAEgASACaiESIAggACgCgOIBaiETAkACQCAFRQRAIAEhAwwBCyAAKALE4AEhESAAKALA4AEhFSAAKAK84AEhDyAAQQE2AozhAUEAIQgDQCAIQQNHBEAgByAIQQJ0IgJqIAAgAmpBrNABaigCADYCVCAIQQFqIQgMAQsLIAcgETYCZCAHIA82AmAgByABIA9rNgJoQWwhECAHQShqIAMgBBAGEAMNASAFQQQgBUEESBshFyAHQTxqIAdBKGogACgCABATIAdBxABqIAdBKGogACgCCBATIAdBzABqIAdBKGogACgCBBATQQAhBCAHQeAAaiEMIAdB5ABqIQoDQCAHQShqEARBAksgBCAXTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEJIAcoAkggBygCREEDdGopAgAiH0IgiKchCCAeQiCIISAgHUIgiKchAgJAIB9CEIinQf8BcSIDQQJPBEACQCAGRSADQRlJckUEQCAIIAdBKGogA0EgIAcoAixrIg0gDSADSxsiDRAFIAMgDWsiA3RqIQggB0EoahAEGiADRQ0BIAdBKGogAxAFIAhqIQgMAQsgB0EoaiADEAUgCGohCCAHQShqEAQaCyAHKQJUISEgByAINgJUIAcgITcDWAwBCwJAIANFBEAgAgRAIAcoAlQhCAwDCyAHKAJYIQgMAQsCQAJAIAdBKGpBARAFIAggAkVqaiIDQQNGBEAgBygCVEF/aiIDIANFaiEIDAELIANBAnQgB2ooAlQiCCAIRWohCCADQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAg2AlQLICCnIQMgCQRAIAdBKGogCRAFIANqIQMLIAkgC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgAmohAgsgB0EoahAEGiAHIAcoAmggAmoiCSADajYCaCAKIAwgCCAJSxsoAgAhDSAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogB0EoaiAfQhiIp0H/AXEQCCEOIAdB8ABqIARBBHRqIgsgCSANaiAIazYCDCALIAg2AgggCyADNgIEIAsgAjYCACAHIA4gH6dB//8DcWo2AkQgBEEBaiEEDAELCyAEIBdIDQEgEkFgaiEYIAdB4ABqIRogB0HkAGohGyABIQMDQCAHQShqEARBAksgBCAFTnJFBEAgBygCQCAHKAI8QQN0aikCACIdQhCIp0H/AXEhCyAHKAJQIAcoAkxBA3RqKQIAIh5CEIinQf8BcSEIIAcoAkggBygCREEDdGopAgAiH0IgiKchCSAeQiCIISAgHUIgiKchDAJAIB9CEIinQf8BcSICQQJPBEACQCAGRSACQRlJckUEQCAJIAdBKGogAkEgIAcoAixrIgogCiACSxsiChAFIAIgCmsiAnRqIQkgB0EoahAEGiACRQ0BIAdBKGogAhAFIAlqIQkMAQsgB0EoaiACEAUgCWohCSAHQShqEAQaCyAHKQJUISEgByAJNgJUIAcgITcDWAwBCwJAIAJFBEAgDARAIAcoAlQhCQwDCyAHKAJYIQkMAQsCQAJAIAdBKGpBARAFIAkgDEVqaiICQQNGBEAgBygCVEF/aiICIAJFaiEJDAELIAJBAnQgB2ooAlQiCSAJRWohCSACQQFGDQELIAcgBygCWDYCXAsLIAcgBygCVDYCWCAHIAk2AlQLICCnIRQgCARAIAdBKGogCBAFIBRqIRQLIAggC2pBFE8EQCAHQShqEAQaCyALBEAgB0EoaiALEAUgDGohDAsgB0EoahAEGiAHIAcoAmggDGoiGSAUajYCaCAbIBogCSAZSxsoAgAhHCAHIAdBKGogHUIYiKdB/wFxEAggHadB//8DcWo2AjwgByAHQShqIB5CGIinQf8BcRAIIB6nQf//A3FqNgJMIAdBKGoQBBogByAHQShqIB9CGIinQf8BcRAIIB+nQf//A3FqNgJEIAcgB0HwAGogBEEDcUEEdGoiDSkDCCIdNwPIASAHIA0pAwAiHjcDwAECQAJAAkAgBygCvAEiDiAepyICaiIWIBNLDQAgAyAHKALEASIKIAJqIgtqIBhLDQAgEiADayALQSBqTw0BCyAHIAcpA8gBNwMQIAcgBykDwAE3AwggAyASIAdBCGogB0G8AWogEyAPIBUgERAeIQsMAQsgAiADaiEIIAMgDhAHIAJBEU8EQCADQRBqIQIDQCACIA5BEGoiDhAHIAJBEGoiAiAISQ0ACwsgCCAdpyIOayECIAcgFjYCvAEgDiAIIA9rSwRAIA4gCCAVa0sEQEFsIQsMAgsgESACIA9rIgJqIhYgCmogEU0EQCAIIBYgChAPGgwCCyAIIBZBACACaxAPIQggByACIApqIgo2AsQBIAggAmshCCAPIQILIA5BEE8EQCAIIApqIQoDQCAIIAIQByACQRBqIQIgCEEQaiIIIApJDQALDAELAkAgDkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgDkECdCIKQcAeaigCAGoiAhAXIAIgCkHgHmooAgBrIQIgBygCxAEhCgwBCyAIIAIQDAsgCkEJSQ0AIAggCmohCiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAKSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAKSQ0ACwsgCxADBEAgCyEQDAQFIA0gDDYCACANIBkgHGogCWs2AgwgDSAJNgIIIA0gFDYCBCAEQQFqIQQgAyALaiEDDAILAAsLIAQgBUgNASAEIBdrIQtBACEEA0AgCyAFSARAIAcgB0HwAGogC0EDcUEEdGoiAikDCCIdNwPIASAHIAIpAwAiHjcDwAECQAJAAkAgBygCvAEiDCAepyICaiIKIBNLDQAgAyAHKALEASIJIAJqIhBqIBhLDQAgEiADayAQQSBqTw0BCyAHIAcpA8gBNwMgIAcgBykDwAE3AxggAyASIAdBGGogB0G8AWogEyAPIBUgERAeIRAMAQsgAiADaiEIIAMgDBAHIAJBEU8EQCADQRBqIQIDQCACIAxBEGoiDBAHIAJBEGoiAiAISQ0ACwsgCCAdpyIGayECIAcgCjYCvAEgBiAIIA9rSwRAIAYgCCAVa0sEQEFsIRAMAgsgESACIA9rIgJqIgwgCWogEU0EQCAIIAwgCRAPGgwCCyAIIAxBACACaxAPIQggByACIAlqIgk2AsQBIAggAmshCCAPIQILIAZBEE8EQCAIIAlqIQYDQCAIIAIQByACQRBqIQIgCEEQaiIIIAZJDQALDAELAkAgBkEHTQRAIAggAi0AADoAACAIIAItAAE6AAEgCCACLQACOgACIAggAi0AAzoAAyAIQQRqIAIgBkECdCIGQcAeaigCAGoiAhAXIAIgBkHgHmooAgBrIQIgBygCxAEhCQwBCyAIIAIQDAsgCUEJSQ0AIAggCWohBiAIQQhqIgggAkEIaiICa0EPTARAA0AgCCACEAwgAkEIaiECIAhBCGoiCCAGSQ0ADAIACwALA0AgCCACEAcgAkEQaiECIAhBEGoiCCAGSQ0ACwsgEBADDQMgC0EBaiELIAMgEGohAwwBCwsDQCAEQQNHBEAgACAEQQJ0IgJqQazQAWogAiAHaigCVDYCACAEQQFqIQQMAQsLIAcoArwBIQgLQbp/IRAgEyAIayIAIBIgA2tLDQAgAwR/IAMgCCAAEAsgAGoFQQALIAFrIRALIAdB0AFqJAAgEAslACAAQgA3AgAgAEEAOwEIIABBADoACyAAIAE2AgwgACACOgAKC7QFAQN/IwBBMGsiBCQAIABB/wFqIgVBfWohBgJAIAMvAQIEQCAEQRhqIAEgAhAGIgIQAw0BIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahASOgAAIAMgBEEIaiAEQRhqEBI6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0FIAEgBEEQaiAEQRhqEBI6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBSABIARBCGogBEEYahASOgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEjoAACABIAJqIABrIQIMAwsgAyAEQRBqIARBGGoQEjoAAiADIARBCGogBEEYahASOgADIANBBGohAwwAAAsACyAEQRhqIAEgAhAGIgIQAw0AIARBEGogBEEYaiADEBwgBEEIaiAEQRhqIAMQHCAAIQMDQAJAIARBGGoQBCADIAZPckUEQCADIARBEGogBEEYahAROgAAIAMgBEEIaiAEQRhqEBE6AAEgBEEYahAERQ0BIANBAmohAwsgBUF+aiEFAn8DQEG6fyECIAMiASAFSw0EIAEgBEEQaiAEQRhqEBE6AAAgAUEBaiEDIARBGGoQBEEDRgRAQQIhAiAEQQhqDAILIAMgBUsNBCABIARBCGogBEEYahAROgABIAFBAmohA0EDIQIgBEEYahAEQQNHDQALIARBEGoLIQUgAyAFIARBGGoQEToAACABIAJqIABrIQIMAgsgAyAEQRBqIARBGGoQEToAAiADIARBCGogBEEYahAROgADIANBBGohAwwAAAsACyAEQTBqJAAgAgtpAQF/An8CQAJAIAJBB00NACABKAAAQbfIwuF+Rw0AIAAgASgABDYCmOIBQWIgAEEQaiABIAIQPiIDEAMNAhogAEKBgICAEDcDiOEBIAAgASADaiACIANrECoMAQsgACABIAIQKgtBAAsLrQMBBn8jAEGAAWsiAyQAQWIhCAJAIAJBCUkNACAAQZjQAGogAUEIaiIEIAJBeGogAEGY0AAQMyIFEAMiBg0AIANBHzYCfCADIANB/ABqIANB+ABqIAQgBCAFaiAGGyIEIAEgAmoiAiAEaxAVIgUQAw0AIAMoAnwiBkEfSw0AIAMoAngiB0EJTw0AIABBiCBqIAMgBkGAC0GADCAHEBggA0E0NgJ8IAMgA0H8AGogA0H4AGogBCAFaiIEIAIgBGsQFSIFEAMNACADKAJ8IgZBNEsNACADKAJ4IgdBCk8NACAAQZAwaiADIAZBgA1B4A4gBxAYIANBIzYCfCADIANB/ABqIANB+ABqIAQgBWoiBCACIARrEBUiBRADDQAgAygCfCIGQSNLDQAgAygCeCIHQQpPDQAgACADIAZBwBBB0BEgBxAYIAQgBWoiBEEMaiIFIAJLDQAgAiAFayEFQQAhAgNAIAJBA0cEQCAEKAAAIgZBf2ogBU8NAiAAIAJBAnRqQZzQAWogBjYCACACQQFqIQIgBEEEaiEEDAELCyAEIAFrIQgLIANBgAFqJAAgCAtGAQN/IABBCGohAyAAKAIEIQJBACEAA0AgACACdkUEQCABIAMgAEEDdGotAAJBFktqIQEgAEEBaiEADAELCyABQQggAmt0C4YDAQV/Qbh/IQcCQCADRQ0AIAItAAAiBEUEQCABQQA2AgBBAUG4fyADQQFGGw8LAn8gAkEBaiIFIARBGHRBGHUiBkF/Sg0AGiAGQX9GBEAgA0EDSA0CIAUvAABBgP4BaiEEIAJBA2oMAQsgA0ECSA0BIAItAAEgBEEIdHJBgIB+aiEEIAJBAmoLIQUgASAENgIAIAVBAWoiASACIANqIgNLDQBBbCEHIABBEGogACAFLQAAIgVBBnZBI0EJIAEgAyABa0HAEEHQEUHwEiAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBmCBqIABBCGogBUEEdkEDcUEfQQggASABIAZqIAgbIgEgAyABa0GAC0GADEGAFyAAKAKM4QEgACgCnOIBIAQQHyIGEAMiCA0AIABBoDBqIABBBGogBUECdkEDcUE0QQkgASABIAZqIAgbIgEgAyABa0GADUHgDkGQGSAAKAKM4QEgACgCnOIBIAQQHyIAEAMNACAAIAFqIAJrIQcLIAcLrQMBCn8jAEGABGsiCCQAAn9BUiACQf8BSw0AGkFUIANBDEsNABogAkEBaiELIABBBGohCUGAgAQgA0F/anRBEHUhCkEAIQJBASEEQQEgA3QiB0F/aiIMIQUDQCACIAtGRQRAAkAgASACQQF0Ig1qLwEAIgZB//8DRgRAIAkgBUECdGogAjoAAiAFQX9qIQVBASEGDAELIARBACAKIAZBEHRBEHVKGyEECyAIIA1qIAY7AQAgAkEBaiECDAELCyAAIAQ7AQIgACADOwEAIAdBA3YgB0EBdmpBA2ohBkEAIQRBACECA0AgBCALRkUEQCABIARBAXRqLgEAIQpBACEAA0AgACAKTkUEQCAJIAJBAnRqIAQ6AAIDQCACIAZqIAxxIgIgBUsNAAsgAEEBaiEADAELCyAEQQFqIQQMAQsLQX8gAg0AGkEAIQIDfyACIAdGBH9BAAUgCCAJIAJBAnRqIgAtAAJBAXRqIgEgAS8BACIBQQFqOwEAIAAgAyABEBRrIgU6AAMgACABIAVB/wFxdCAHazsBACACQQFqIQIMAQsLCyEFIAhBgARqJAAgBQvjBgEIf0FsIQcCQCACQQNJDQACQAJAAkACQCABLQAAIgNBA3EiCUEBaw4DAwEAAgsgACgCiOEBDQBBYg8LIAJBBUkNAkEDIQYgASgAACEFAn8CQAJAIANBAnZBA3EiCEF+aiIEQQFNBEAgBEEBaw0BDAILIAVBDnZB/wdxIQQgBUEEdkH/B3EhAyAIRQwCCyAFQRJ2IQRBBCEGIAVBBHZB//8AcSEDQQAMAQsgBUEEdkH//w9xIgNBgIAISw0DIAEtAARBCnQgBUEWdnIhBEEFIQZBAAshBSAEIAZqIgogAksNAgJAIANBgQZJDQAgACgCnOIBRQ0AQQAhAgNAIAJBg4ABSw0BIAJBQGshAgwAAAsACwJ/IAlBA0YEQCABIAZqIQEgAEHw4gFqIQIgACgCDCEGIAUEQCACIAMgASAEIAYQXwwCCyACIAMgASAEIAYQXQwBCyAAQbjQAWohAiABIAZqIQEgAEHw4gFqIQYgAEGo0ABqIQggBQRAIAggBiADIAEgBCACEF4MAQsgCCAGIAMgASAEIAIQXAsQAw0CIAAgAzYCgOIBIABBATYCiOEBIAAgAEHw4gFqNgLw4QEgCUECRgRAIAAgAEGo0ABqNgIMCyAAIANqIgBBiOMBakIANwAAIABBgOMBakIANwAAIABB+OIBakIANwAAIABB8OIBakIANwAAIAoPCwJ/AkACQAJAIANBAnZBA3FBf2oiBEECSw0AIARBAWsOAgACAQtBASEEIANBA3YMAgtBAiEEIAEvAABBBHYMAQtBAyEEIAEQIUEEdgsiAyAEaiIFQSBqIAJLBEAgBSACSw0CIABB8OIBaiABIARqIAMQCyEBIAAgAzYCgOIBIAAgATYC8OEBIAEgA2oiAEIANwAYIABCADcAECAAQgA3AAggAEIANwAAIAUPCyAAIAM2AoDiASAAIAEgBGo2AvDhASAFDwsCfwJAAkACQCADQQJ2QQNxQX9qIgRBAksNACAEQQFrDgIAAgELQQEhByADQQN2DAILQQIhByABLwAAQQR2DAELIAJBBEkgARAhIgJBj4CAAUtyDQFBAyEHIAJBBHYLIQIgAEHw4gFqIAEgB2otAAAgAkEgahAQIQEgACACNgKA4gEgACABNgLw4QEgB0EBaiEHCyAHC0sAIABC+erQ0OfJoeThADcDICAAQgA3AxggAELP1tO+0ser2UI3AxAgAELW64Lu6v2J9eAANwMIIABCADcDACAAQShqQQBBKBAQGgviAgICfwV+IABBKGoiASAAKAJIaiECAn4gACkDACIDQiBaBEAgACkDECIEQgeJIAApAwgiBUIBiXwgACkDGCIGQgyJfCAAKQMgIgdCEol8IAUQGSAEEBkgBhAZIAcQGQwBCyAAKQMYQsXP2bLx5brqJ3wLIAN8IQMDQCABQQhqIgAgAk0EQEIAIAEpAAAQCSADhUIbiUKHla+vmLbem55/fkLj3MqV/M7y9YV/fCEDIAAhAQwBCwsCQCABQQRqIgAgAksEQCABIQAMAQsgASgAAK1Ch5Wvr5i23puef34gA4VCF4lCz9bTvtLHq9lCfkL5893xmfaZqxZ8IQMLA0AgACACSQRAIAAxAABCxc/ZsvHluuonfiADhUILiUKHla+vmLbem55/fiEDIABBAWohAAwBCwsgA0IhiCADhULP1tO+0ser2UJ+IgNCHYggA4VC+fPd8Zn2masWfiIDQiCIIAOFC+8CAgJ/BH4gACAAKQMAIAKtfDcDAAJAAkAgACgCSCIDIAJqIgRBH00EQCABRQ0BIAAgA2pBKGogASACECAgACgCSCACaiEEDAELIAEgAmohAgJ/IAMEQCAAQShqIgQgA2ogAUEgIANrECAgACAAKQMIIAQpAAAQCTcDCCAAIAApAxAgACkAMBAJNwMQIAAgACkDGCAAKQA4EAk3AxggACAAKQMgIABBQGspAAAQCTcDICAAKAJIIQMgAEEANgJIIAEgA2tBIGohAQsgAUEgaiACTQsEQCACQWBqIQMgACkDICEFIAApAxghBiAAKQMQIQcgACkDCCEIA0AgCCABKQAAEAkhCCAHIAEpAAgQCSEHIAYgASkAEBAJIQYgBSABKQAYEAkhBSABQSBqIgEgA00NAAsgACAFNwMgIAAgBjcDGCAAIAc3AxAgACAINwMICyABIAJPDQEgAEEoaiABIAIgAWsiBBAgCyAAIAQ2AkgLCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQEBogAwVBun8LCy8BAX8gAEUEQEG2f0EAIAMbDwtBun8hBCADIAFNBH8gACACIAMQCxogAwVBun8LC6gCAQZ/IwBBEGsiByQAIABB2OABaikDAEKAgIAQViEIQbh/IQUCQCAEQf//B0sNACAAIAMgBBBCIgUQAyIGDQAgACgCnOIBIQkgACAHQQxqIAMgAyAFaiAGGyIKIARBACAFIAYbayIGEEAiAxADBEAgAyEFDAELIAcoAgwhBCABRQRAQbp/IQUgBEEASg0BCyAGIANrIQUgAyAKaiEDAkAgCQRAIABBADYCnOIBDAELAkACQAJAIARBBUgNACAAQdjgAWopAwBCgICACFgNAAwBCyAAQQA2ApziAQwBCyAAKAIIED8hBiAAQQA2ApziASAGQRRPDQELIAAgASACIAMgBSAEIAgQOSEFDAELIAAgASACIAMgBSAEIAgQOiEFCyAHQRBqJAAgBQtnACAAQdDgAWogASACIAAoAuzhARAuIgEQAwRAIAEPC0G4fyECAkAgAQ0AIABB7OABaigCACIBBEBBYCECIAAoApjiASABRw0BC0EAIQIgAEHw4AFqKAIARQ0AIABBkOEBahBDCyACCycBAX8QVyIERQRAQUAPCyAEIAAgASACIAMgBBBLEE8hACAEEFYgAAs/AQF/AkACQAJAIAAoAqDiAUEBaiIBQQJLDQAgAUEBaw4CAAECCyAAEDBBAA8LIABBADYCoOIBCyAAKAKU4gELvAMCB38BfiMAQRBrIgkkAEG4fyEGAkAgBCgCACIIQQVBCSAAKALs4QEiBRtJDQAgAygCACIHQQFBBSAFGyAFEC8iBRADBEAgBSEGDAELIAggBUEDakkNACAAIAcgBRBJIgYQAw0AIAEgAmohCiAAQZDhAWohCyAIIAVrIQIgBSAHaiEHIAEhBQNAIAcgAiAJECwiBhADDQEgAkF9aiICIAZJBEBBuH8hBgwCCyAJKAIAIghBAksEQEFsIQYMAgsgB0EDaiEHAn8CQAJAAkAgCEEBaw4CAgABCyAAIAUgCiAFayAHIAYQSAwCCyAFIAogBWsgByAGEEcMAQsgBSAKIAVrIActAAAgCSgCCBBGCyIIEAMEQCAIIQYMAgsgACgC8OABBEAgCyAFIAgQRQsgAiAGayECIAYgB2ohByAFIAhqIQUgCSgCBEUNAAsgACkD0OABIgxCf1IEQEFsIQYgDCAFIAFrrFINAQsgACgC8OABBEBBaiEGIAJBBEkNASALEEQhDCAHKAAAIAynRw0BIAdBBGohByACQXxqIQILIAMgBzYCACAEIAI2AgAgBSABayEGCyAJQRBqJAAgBgsuACAAECsCf0EAQQAQAw0AGiABRSACRXJFBEBBYiAAIAEgAhA9EAMNARoLQQALCzcAIAEEQCAAIAAoAsTgASABKAIEIAEoAghqRzYCnOIBCyAAECtBABADIAFFckUEQCAAIAEQWwsL0QIBB38jAEEQayIGJAAgBiAENgIIIAYgAzYCDCAFBEAgBSgCBCEKIAUoAgghCQsgASEIAkACQANAIAAoAuzhARAWIQsCQANAIAQgC0kNASADKAAAQXBxQdDUtMIBRgRAIAMgBBAiIgcQAw0EIAQgB2shBCADIAdqIQMMAQsLIAYgAzYCDCAGIAQ2AggCQCAFBEAgACAFEE5BACEHQQAQA0UNAQwFCyAAIAogCRBNIgcQAw0ECyAAIAgQUCAMQQFHQQAgACAIIAIgBkEMaiAGQQhqEEwiByIDa0EAIAMQAxtBCkdyRQRAQbh/IQcMBAsgBxADDQMgAiAHayECIAcgCGohCEEBIQwgBigCDCEDIAYoAgghBAwBCwsgBiADNgIMIAYgBDYCCEG4fyEHIAQNASAIIAFrIQcMAQsgBiADNgIMIAYgBDYCCAsgBkEQaiQAIAcLRgECfyABIAAoArjgASICRwRAIAAgAjYCxOABIAAgATYCuOABIAAoArzgASEDIAAgATYCvOABIAAgASADIAJrajYCwOABCwutAgIEfwF+IwBBQGoiBCQAAkACQCACQQhJDQAgASgAAEFwcUHQ1LTCAUcNACABIAIQIiEBIABCADcDCCAAQQA2AgQgACABNgIADAELIARBGGogASACEC0iAxADBEAgACADEBoMAQsgAwRAIABBuH8QGgwBCyACIAQoAjAiA2shAiABIANqIQMDQAJAIAAgAyACIARBCGoQLCIFEAMEfyAFBSACIAVBA2oiBU8NAUG4fwsQGgwCCyAGQQFqIQYgAiAFayECIAMgBWohAyAEKAIMRQ0ACyAEKAI4BEAgAkEDTQRAIABBuH8QGgwCCyADQQRqIQMLIAQoAighAiAEKQMYIQcgAEEANgIEIAAgAyABazYCACAAIAIgBmytIAcgB0J/URs3AwgLIARBQGskAAslAQF/IwBBEGsiAiQAIAIgACABEFEgAigCACEAIAJBEGokACAAC30BBH8jAEGQBGsiBCQAIARB/wE2AggCQCAEQRBqIARBCGogBEEMaiABIAIQFSIGEAMEQCAGIQUMAQtBVCEFIAQoAgwiB0EGSw0AIAMgBEEQaiAEKAIIIAcQQSIFEAMNACAAIAEgBmogAiAGayADEDwhBQsgBEGQBGokACAFC4cBAgJ/An5BABAWIQMCQANAIAEgA08EQAJAIAAoAABBcHFB0NS0wgFGBEAgACABECIiAhADRQ0BQn4PCyAAIAEQVSIEQn1WDQMgBCAFfCIFIARUIQJCfiEEIAINAyAAIAEQUiICEAMNAwsgASACayEBIAAgAmohAAwBCwtCfiAFIAEbIQQLIAQLPwIBfwF+IwBBMGsiAiQAAn5CfiACQQhqIAAgARAtDQAaQgAgAigCHEEBRg0AGiACKQMICyEDIAJBMGokACADC40BAQJ/IwBBMGsiASQAAkAgAEUNACAAKAKI4gENACABIABB/OEBaigCADYCKCABIAApAvThATcDICAAEDAgACgCqOIBIQIgASABKAIoNgIYIAEgASkDIDcDECACIAFBEGoQGyAAQQA2AqjiASABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALKgECfyMAQRBrIgAkACAAQQA2AgggAEIANwMAIAAQWCEBIABBEGokACABC4cBAQN/IwBBEGsiAiQAAkAgACgCAEUgACgCBEVzDQAgAiAAKAIINgIIIAIgACkCADcDAAJ/IAIoAgAiAQRAIAIoAghBqOMJIAERBQAMAQtBqOMJECgLIgFFDQAgASAAKQIANwL04QEgAUH84QFqIAAoAgg2AgAgARBZIAEhAwsgAkEQaiQAIAMLywEBAn8jAEEgayIBJAAgAEGBgIDAADYCtOIBIABBADYCiOIBIABBADYC7OEBIABCADcDkOIBIABBADYCpOMJIABBADYC3OIBIABCADcCzOIBIABBADYCvOIBIABBADYCxOABIABCADcCnOIBIABBpOIBakIANwIAIABBrOIBakEANgIAIAFCADcCECABQgA3AhggASABKQMYNwMIIAEgASkDEDcDACABKAIIQQh2QQFxIQIgAEEANgLg4gEgACACNgKM4gEgAUEgaiQAC3YBA38jAEEwayIBJAAgAARAIAEgAEHE0AFqIgIoAgA2AiggASAAKQK80AE3AyAgACgCACEDIAEgAigCADYCGCABIAApArzQATcDECADIAFBEGoQGyABIAEoAig2AgggASABKQMgNwMAIAAgARAbCyABQTBqJAALzAEBAX8gACABKAK00AE2ApjiASAAIAEoAgQiAjYCwOABIAAgAjYCvOABIAAgAiABKAIIaiICNgK44AEgACACNgLE4AEgASgCuNABBEAgAEKBgICAEDcDiOEBIAAgAUGk0ABqNgIMIAAgAUGUIGo2AgggACABQZwwajYCBCAAIAFBDGo2AgAgAEGs0AFqIAFBqNABaigCADYCACAAQbDQAWogAUGs0AFqKAIANgIAIABBtNABaiABQbDQAWooAgA2AgAPCyAAQgA3A4jhAQs7ACACRQRAQbp/DwsgBEUEQEFsDwsgAiAEEGAEQCAAIAEgAiADIAQgBRBhDwsgACABIAIgAyAEIAUQZQtGAQF/IwBBEGsiBSQAIAVBCGogBBAOAn8gBS0ACQRAIAAgASACIAMgBBAyDAELIAAgASACIAMgBBA0CyEAIAVBEGokACAACzQAIAAgAyAEIAUQNiIFEAMEQCAFDwsgBSAESQR/IAEgAiADIAVqIAQgBWsgABA1BUG4fwsLRgEBfyMAQRBrIgUkACAFQQhqIAQQDgJ/IAUtAAkEQCAAIAEgAiADIAQQYgwBCyAAIAEgAiADIAQQNQshACAFQRBqJAAgAAtZAQF/QQ8hAiABIABJBEAgAUEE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",Ux="display-p3",Fx="display-p3-linear",Ia=new WeakMap;let Sa=0,ba;class _n extends Xc{constructor(t){super(t),this.transcoderPath="",this.transcoderBinary=null,this.transcoderPending=null,this.workerPool=new Cx,this.workerSourceURL="",this.workerConfig=null,typeof MSC_TRANSCODER<"u"&&console.warn('THREE.KTX2Loader: Please update to latest "basis_transcoder". "msc_basis_transcoder" is no longer supported in three.js r125+.')}setTranscoderPath(t){return this.transcoderPath=t,this}setWorkerLimit(t){return this.workerPool.setWorkerLimit(t),this}async detectSupportAsync(t){return this.workerConfig={astcSupported:await t.hasFeatureAsync("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:await t.hasFeatureAsync("texture-compression-etc1"),etc2Supported:await t.hasFeatureAsync("texture-compression-etc2"),dxtSupported:await t.hasFeatureAsync("texture-compression-bc"),bptcSupported:await t.hasFeatureAsync("texture-compression-bptc"),pvrtcSupported:await t.hasFeatureAsync("texture-compression-pvrtc")},this}detectSupport(t){return t.isWebGPURenderer===!0?this.workerConfig={astcSupported:t.hasFeature("texture-compression-astc"),astcHDRSupported:!1,etc1Supported:t.hasFeature("texture-compression-etc1"),etc2Supported:t.hasFeature("texture-compression-etc2"),dxtSupported:t.hasFeature("texture-compression-bc"),bptcSupported:t.hasFeature("texture-compression-bptc"),pvrtcSupported:t.hasFeature("texture-compression-pvrtc")}:this.workerConfig={astcSupported:t.extensions.has("WEBGL_compressed_texture_astc"),astcHDRSupported:t.extensions.has("WEBGL_compressed_texture_astc")&&t.extensions.get("WEBGL_compressed_texture_astc").getSupportedProfiles().includes("hdr"),etc1Supported:t.extensions.has("WEBGL_compressed_texture_etc1"),etc2Supported:t.extensions.has("WEBGL_compressed_texture_etc"),dxtSupported:t.extensions.has("WEBGL_compressed_texture_s3tc"),bptcSupported:t.extensions.has("EXT_texture_compression_bptc"),pvrtcSupported:t.extensions.has("WEBGL_compressed_texture_pvrtc")||t.extensions.has("WEBKIT_WEBGL_compressed_texture_pvrtc")},this}init(){if(!this.transcoderPending){const t=new va(this.manager);t.setPath(this.transcoderPath),t.setWithCredentials(this.withCredentials);const e=t.loadAsync("basis_transcoder.js"),n=new va(this.manager);n.setPath(this.transcoderPath),n.setResponseType("arraybuffer"),n.setWithCredentials(this.withCredentials);const i=n.loadAsync("basis_transcoder.wasm");this.transcoderPending=Promise.all([e,i]).then(([r,o])=>{const a=_n.BasisWorker.toString(),c=["/* constants */","let _EngineFormat = "+JSON.stringify(_n.EngineFormat),"let _EngineType = "+JSON.stringify(_n.EngineType),"let _TranscoderFormat = "+JSON.stringify(_n.TranscoderFormat),"let _BasisFormat = "+JSON.stringify(_n.BasisFormat),"/* basis_transcoder.js */",r,"/* worker */",a.substring(a.indexOf("{")+1,a.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([c])),this.transcoderBinary=o,this.workerPool.setWorkerCreator(()=>{const h=new Worker(this.workerSourceURL),l=this.transcoderBinary.slice(0);return h.postMessage({type:"init",config:this.workerConfig,transcoderBinary:l},[l]),h})}),Sa>0&&console.warn("THREE.KTX2Loader: Multiple active KTX2 loaders may cause performance issues. Use a single KTX2Loader instance, or call .dispose() on old instances."),Sa++}return this.transcoderPending}load(t,e,n,i){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");const r=new va(this.manager);r.setResponseType("arraybuffer"),r.setWithCredentials(this.withCredentials),r.load(t,o=>{this.parse(o,e,i)},n,i)}parse(t,e,n){if(this.workerConfig===null)throw new Error("THREE.KTX2Loader: Missing initialization with `.detectSupport( renderer )`.");if(Ia.has(t))return Ia.get(t).promise.then(e).catch(n);this._createTexture(t).then(i=>e?e(i):null).catch(n)}_createTextureFrom(t,e){const{type:n,error:i,data:{faces:r,width:o,height:a,format:c,type:h,dfdFlags:l}}=t;if(n==="error")return Promise.reject(i);let f;if(e.faceCount===6)f=new Ig(r,c,h);else{const d=r[0].mipmaps;f=e.layerCount>1?new Cg(d,o,a,e.layerCount,c,h):new No(d,o,a,c,h)}return f.minFilter=r[0].mipmaps.length===1?mn:zn,f.magFilter=mn,f.generateMipmaps=!1,f.needsUpdate=!0,f.colorSpace=Ku(e),f.premultiplyAlpha=!!(l&Sx),f}async _createTexture(t,e={}){const n=Lx(new Uint8Array(t)),i=n.vkFormat===Jc&&n.dataFormatDescriptor[0].colorModel===167;if(!(n.vkFormat===Rx||i&&!this.workerConfig.astcHDRSupported))return Nx(n);const o=e,a=this.init().then(()=>this.workerPool.postMessage({type:"transcode",buffer:t,taskConfig:o},[t])).then(c=>this._createTextureFrom(c.data,n));return Ia.set(t,{promise:a}),a}dispose(){return this.workerPool.dispose(),this.workerSourceURL&&URL.revokeObjectURL(this.workerSourceURL),Sa--,this}}_n.BasisFormat={ETC1S:0,UASTC:1,UASTC_HDR:2};_n.TranscoderFormat={ETC1:0,ETC2:1,BC1:2,BC3:3,BC4:4,BC5:5,BC7_M6_OPAQUE_ONLY:6,BC7_M5:7,PVRTC1_4_RGB:8,PVRTC1_4_RGBA:9,ASTC_4x4:10,ATC_RGB:11,ATC_RGBA_INTERPOLATED_ALPHA:12,RGBA32:13,RGB565:14,BGR565:15,RGBA4444:16,BC6H:22,RGB_HALF:24,RGBA_HALF:25};_n.EngineFormat={RGBAFormat:Ge,RGBA_ASTC_4x4_Format:hr,RGB_BPTC_UNSIGNED_Format:Eo,RGBA_BPTC_Format:er,RGBA_ETC2_EAC_Format:xo,RGBA_PVRTC_4BPPV1_Format:po,RGBA_S3TC_DXT5_Format:tr,RGB_ETC1_Format:mo,RGB_ETC2_Format:go,RGB_PVRTC_4BPPV1_Format:Ao,RGBA_S3TC_DXT1_Format:$s};_n.EngineType={UnsignedByteType:Qe,HalfFloatType:Rn,FloatType:an};_n.BasisWorker=function(){let s,t,e;const n=_EngineFormat,i=_EngineType,r=_TranscoderFormat,o=_BasisFormat;self.addEventListener("message",function(A){const g=A.data;switch(g.type){case"init":s=g.config,a(g.transcoderBinary);break;case"transcode":t.then(()=>{try{const{faces:p,buffers:m,width:x,height:E,hasAlpha:M,format:C,type:v,dfdFlags:b}=c(g.buffer);self.postMessage({type:"transcode",id:g.id,data:{faces:p,width:x,height:E,hasAlpha:M,format:C,type:v,dfdFlags:b}},m)}catch(p){console.error(p),self.postMessage({type:"error",id:g.id,error:p.message})}});break}});function a(A){t=new Promise(g=>{e={wasmBinary:A,onRuntimeInitialized:g},BASIS(e)}).then(()=>{e.initializeBasis(),e.KTX2File===void 0&&console.warn("THREE.KTX2Loader: Please update Basis Universal transcoder.")})}function c(A){const g=new e.KTX2File(new Uint8Array(A));function p(){g.close(),g.delete()}if(!g.isValid())throw p(),new Error("THREE.KTX2Loader:	Invalid or unsupported .ktx2 file");let m;if(g.isUASTC())m=o.UASTC;else if(g.isETC1S())m=o.ETC1S;else if(g.isHDR())m=o.UASTC_HDR;else throw new Error("THREE.KTX2Loader: Unknown Basis encoding");const x=g.getWidth(),E=g.getHeight(),M=g.getLayers()||1,C=g.getLevels(),v=g.getFaces(),b=g.getHasAlpha(),I=g.getDFDFlags(),{transcoderFormat:_,engineFormat:y,engineType:T}=f(m,x,E,b);if(!x||!E||!C)throw p(),new Error("THREE.KTX2Loader:	Invalid texture");if(!g.startTranscoding())throw p(),new Error("THREE.KTX2Loader: .startTranscoding failed");const S=[],w=[];for(let F=0;F<v;F++){const N=[];for(let U=0;U<C;U++){const k=[];let Q,q;for(let Z=0;Z<M;Z++){const J=g.getImageLevelInfo(U,Z,F);F===0&&U===0&&Z===0&&(J.origWidth%4!==0||J.origHeight%4!==0)&&console.warn("THREE.KTX2Loader: ETC1S and UASTC textures should use multiple-of-four dimensions."),C>1?(Q=J.origWidth,q=J.origHeight):(Q=J.width,q=J.height);let rt=new Uint8Array(g.getImageTranscodedSizeInBytes(U,Z,0,_));const V=g.transcodeImage(rt,U,Z,F,_,0,-1,-1);if(T===i.HalfFloatType&&(rt=new Uint16Array(rt.buffer,rt.byteOffset,rt.byteLength/Uint16Array.BYTES_PER_ELEMENT)),!V)throw p(),new Error("THREE.KTX2Loader: .transcodeImage failed.");k.push(rt)}const j=u(k);N.push({data:j,width:Q,height:q}),w.push(j.buffer)}S.push({mipmaps:N,width:x,height:E,format:y,type:T})}return p(),{faces:S,buffers:w,width:x,height:E,hasAlpha:b,dfdFlags:I,format:y,type:T}}const h=[{if:"astcSupported",basisFormat:[o.UASTC],transcoderFormat:[r.ASTC_4x4,r.ASTC_4x4],engineFormat:[n.RGBA_ASTC_4x4_Format,n.RGBA_ASTC_4x4_Format],engineType:[i.UnsignedByteType],priorityETC1S:1/0,priorityUASTC:1,needsPowerOfTwo:!1},{if:"bptcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC7_M5,r.BC7_M5],engineFormat:[n.RGBA_BPTC_Format,n.RGBA_BPTC_Format],engineType:[i.UnsignedByteType],priorityETC1S:3,priorityUASTC:2,needsPowerOfTwo:!1},{if:"dxtSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.BC1,r.BC3],engineFormat:[n.RGBA_S3TC_DXT1_Format,n.RGBA_S3TC_DXT5_Format],engineType:[i.UnsignedByteType],priorityETC1S:4,priorityUASTC:5,needsPowerOfTwo:!1},{if:"etc2Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1,r.ETC2],engineFormat:[n.RGB_ETC2_Format,n.RGBA_ETC2_EAC_Format],engineType:[i.UnsignedByteType],priorityETC1S:1,priorityUASTC:3,needsPowerOfTwo:!1},{if:"etc1Supported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.ETC1],engineFormat:[n.RGB_ETC1_Format],engineType:[i.UnsignedByteType],priorityETC1S:2,priorityUASTC:4,needsPowerOfTwo:!1},{if:"pvrtcSupported",basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.PVRTC1_4_RGB,r.PVRTC1_4_RGBA],engineFormat:[n.RGB_PVRTC_4BPPV1_Format,n.RGBA_PVRTC_4BPPV1_Format],engineType:[i.UnsignedByteType],priorityETC1S:5,priorityUASTC:6,needsPowerOfTwo:!0},{if:"bptcSupported",basisFormat:[o.UASTC_HDR],transcoderFormat:[r.BC6H],engineFormat:[n.RGB_BPTC_UNSIGNED_Format],engineType:[i.HalfFloatType],priorityHDR:1,needsPowerOfTwo:!1},{basisFormat:[o.ETC1S,o.UASTC],transcoderFormat:[r.RGBA32,r.RGBA32],engineFormat:[n.RGBAFormat,n.RGBAFormat],engineType:[i.UnsignedByteType,i.UnsignedByteType],priorityETC1S:100,priorityUASTC:100,needsPowerOfTwo:!1},{basisFormat:[o.UASTC_HDR],transcoderFormat:[r.RGBA_HALF],engineFormat:[n.RGBAFormat],engineType:[i.HalfFloatType],priorityHDR:100,needsPowerOfTwo:!1}],l={[o.ETC1S]:h.filter(A=>A.basisFormat.includes(o.ETC1S)).sort((A,g)=>A.priorityUASTC-g.priorityUASTC),[o.UASTC]:h.filter(A=>A.basisFormat.includes(o.UASTC)).sort((A,g)=>A.priorityUASTC-g.priorityUASTC),[o.UASTC_HDR]:h.filter(A=>A.basisFormat.includes(o.UASTC_HDR)).sort((A,g)=>A.priorityHDR-g.priorityHDR)};function f(A,g,p,m){const x=l[A];for(let E=0;E<x.length;E++){const M=x[E];if(M.if&&!s[M.if]||!M.basisFormat.includes(A)||m&&M.transcoderFormat.length<2||M.needsPowerOfTwo&&!(d(g)&&d(p)))continue;const C=M.transcoderFormat[m?1:0],v=M.engineFormat[m?1:0],b=M.engineType[0];return{transcoderFormat:C,engineFormat:v,engineType:b}}throw new Error("THREE.KTX2Loader: Failed to identify transcoding target.")}function d(A){return A<=2?!0:(A&A-1)===0&&A!==0}function u(A){if(A.length===1)return A[0];let g=0;for(let x=0;x<A.length;x++){const E=A[x];g+=E.byteLength}const p=new Uint8Array(g);let m=0;for(let x=0;x<A.length;x++){const E=A[x];p.set(E,m),m+=E.byteLength}return p}};const Qx=new Set([Ge,Qi,gi]),Ba={[Xu]:Ge,[Vu]:Ge,[zu]:Ge,[Ou]:Ge,[qu]:Qi,[Hu]:Qi,[Nu]:Qi,[ku]:Qi,[Wu]:gi,[Gu]:gi,[Qu]:gi,[Fu]:gi,[Jc]:hr,[Ju]:lr,[Yu]:lr},Ta={[Xu]:an,[Vu]:Rn,[zu]:Qe,[Ou]:Qe,[qu]:an,[Hu]:Rn,[Nu]:Qe,[ku]:Qe,[Wu]:an,[Gu]:Rn,[Qu]:Qe,[Fu]:Qe,[Jc]:Rn,[Ju]:Qe,[Yu]:Qe};async function Nx(s){const{vkFormat:t}=s;if(Ba[t]===void 0)throw new Error("THREE.KTX2Loader: Unsupported vkFormat.");let e;s.supercompressionScheme===vl&&(ba||(ba=new Promise(async r=>{const o=new Px;await o.init(),r(o)})),e=await ba);const n=[];for(let r=0;r<s.levels.length;r++){const o=Math.max(1,s.pixelWidth>>r),a=Math.max(1,s.pixelHeight>>r),c=s.pixelDepth?Math.max(1,s.pixelDepth>>r):0,h=s.levels[r];let l;if(s.supercompressionScheme===Ix)l=h.levelData;else if(s.supercompressionScheme===vl)l=e.decode(h.levelData,h.uncompressedByteLength);else throw new Error("THREE.KTX2Loader: Unsupported supercompressionScheme.");let f;Ta[t]===an?f=new Float32Array(l.buffer,l.byteOffset,l.byteLength/Float32Array.BYTES_PER_ELEMENT):Ta[t]===Rn?f=new Uint16Array(l.buffer,l.byteOffset,l.byteLength/Uint16Array.BYTES_PER_ELEMENT):f=l,n.push({data:f,width:o,height:a,depth:c})}let i;if(Qx.has(Ba[t]))i=s.pixelDepth===0?new zc(n[0].data,s.pixelWidth,s.pixelHeight):new cu(n[0].data,s.pixelWidth,s.pixelHeight,s.pixelDepth);else{if(s.pixelDepth>0)throw new Error("THREE.KTX2Loader: Unsupported pixelDepth.");i=new No(n,s.pixelWidth,s.pixelHeight)}return i.mipmaps=n,i.type=Ta[t],i.format=Ba[t],i.colorSpace=Ku(s),i.needsUpdate=!0,Promise.resolve(i)}function Ku(s){const t=s.dataFormatDescriptor[0];return t.colorPrimaries===Bx?t.transferFunction===yl?Be:Vi:t.colorPrimaries===Tx?t.transferFunction===yl?Ux:Fx:(t.colorPrimaries===bx||console.warn(`THREE.KTX2Loader: Unsupported color primaries, "${t.colorPrimaries}"`),Bn)}function kx(s){return new Worker(""+new URL("buildings.worker-kZxW6ium.js",import.meta.url).href,{type:"module",name:s?.name})}const ju=new Uc(new Uint8Array([128,128,128,255]),1,1,1);ju.needsUpdate=!0;const Cl=[0,.55,0,.45,.4,.55,.3,.15,.35,.1,.45],ni={uNight:{value:0},uWet:{value:0},uTex:{value:0},uSignDir:{value:1},tSign:{value:null},tArr:{value:ju},uMean:{value:Cl.map(()=>new P(.5,.5,.5))},uHue:{value:Cl}};async function zx(s,t,e){try{const n=await(await fetch(`${s}tex/tex.json`)).json(),i=new _n().setTranscoderPath(`${s}basis/`).detectSupport(t),r=await i.loadAsync(`${s}tex/walls_${e?512:1024}.ktx2`);return r.wrapS=r.wrapT=Is,r.anisotropy=e?2:4,r.colorSpace=Be,r.needsUpdate=!0,i.dispose(),ni.uMean.value=n.means.map(o=>new P(o[0],o[1],o[2])),ni.tArr.value=r,ni.uTex.value=1,!0}catch(n){return console.warn("cephe dokuları yüklenemedi, düz renk kullanılıyor",n),!1}}const Ox=`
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
}`,Gx=["BAKKAL","ECZANE","KAFE","LOKANTA","BERBER","FIRIN","MARKET","KUAFÖR","ÇAY EVİ","KİTABEVİ","TERZİ","MANAV","KASAP","BÜFE","HALI KİLİM","ANTİKA","DÖNERCİ","TATLICI","ÇİÇEKÇİ","KIRTASİYE","NALBUR","KUYUMCU","BÖREKÇİ","PASTANE","TUHAFİYE","ÇANTACI","AYAKKABI","OPTİK","EMLAK","KEBAP","BALIKÇI","SAATÇİ"];function Hx(s){const t=s?256:512,e=s?32:64,n=document.createElement("canvas");n.width=t,n.height=e*32;const i=n.getContext("2d");i.fillStyle="#000",i.fillRect(0,0,n.width,n.height),i.fillStyle="#fff",i.textAlign="center",i.textBaseline="middle",Gx.forEach((o,a)=>{i.font=`bold ${e*(a%3===0?.66:.6)}px ${a%4===1?'Georgia, "Times New Roman", serif':'system-ui, "Segoe UI", Arial, sans-serif'}`,i.fillText(o,t/2,a*e+e*.54,t*.6)});const r=new Ln(n);return r.wrapS=r.wrapT=kn,r.anisotropy=4,r.generateMipmaps=!0,r.minFilter=zn,r}function Vx(){const s=new pe({vertexColors:!0});return ni.tSign.value||(ni.tSign.value=Hx(matchMedia("(pointer: coarse)").matches)),s.onBeforeCompile=t=>{Object.assign(t.uniforms,ni),t.vertexShader=`attribute vec4 wa;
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
`+Ox+`
`+t.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb = facade(diffuseColor.rgb) * (1.0 - uWet * 0.2);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += gEmis;`)},s}class Wx{constructor(t,e,n,i,r,o){this.CH=i,this.group=new Ce,this.mat=Vx(),this.slots=new Map,this.reqId=0,this.inflight=0,this.colliders=new Map,this.onCollidersChanged=null,this.chunks=e.map((a,c)=>({ci:c,cx:(a[0]+.5)*i,cz:(a[1]+.5)*i})),this.w=new kx,this.w.postMessage({type:"init",buf:t,index:e,look:n,grid:r?.grid,gh:r?.gh,zones:o}),this.w.onmessage=a=>this.done(a.data),this.group.name="buildings"}done(t){this.inflight--;const e=this.slots.get(t.chunk);if(!e||e.pending!==t.id)return;e.pending=void 0,e.mesh&&(this.group.remove(e.mesh),e.mesh.geometry.dispose());const n=new se;n.setAttribute("position",new oe(t.pos,3)),n.setAttribute("normal",new oe(t.nor,3)),n.setAttribute("color",new oe(t.col,3)),n.setAttribute("wa",new oe(t.wa,4)),n.setAttribute("wb",new oe(t.wb,4)),n.computeBoundingSphere();const i=new Nt(n,this.mat);i.matrixAutoUpdate=!1,i.castShadow=t.lod<2,i.receiveShadow=!0,this.group.add(i),e.mesh=i,e.lod=t.lod,t.lod<2&&(this.colliders.set(t.chunk,t.seg),this.onCollidersChanged?.())}update(t,e,n,i,r=0){const o=[];for(const c of this.chunks){const h=Math.max(0,Math.hypot(c.cx-t,c.cz-e)-this.CH*.71);h<i&&o.push([c.ci,h<r?0:h<n?1:2,h])}const a=new Set(o.map(c=>c[0]));for(const[c,h]of this.slots)a.has(c)||(h.mesh&&(this.group.remove(h.mesh),h.mesh.geometry.dispose()),this.slots.delete(c),this.colliders.delete(c)&&this.onCollidersChanged?.());o.sort((c,h)=>c[2]-h[2]);for(const[c,h]of o){if(this.inflight>=3)break;let l=this.slots.get(c);l&&(l.pending!==void 0?l.lod===h:l.lod===h&&l.mesh)||(l||(l={lod:h},this.slots.set(c,l)),l.lod=h,l.pending=++this.reqId,this.inflight++,h===2&&this.colliders.delete(c)&&this.onCollidersChanged?.(),this.w.postMessage({type:"build",id:l.pending,chunk:c,lod:h}))}}get busy(){return this.inflight>0}}function ae(s,t=!1){const e=s[0].index!==null,n=new Set(Object.keys(s[0].attributes)),i=new Set(Object.keys(s[0].morphAttributes)),r={},o={},a=s[0].morphTargetsRelative,c=new se;let h=0;for(let l=0;l<s.length;++l){const f=s[l];let d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const u in f.attributes){if(!n.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+'. All geometries must have compatible attributes; make sure "'+u+'" attribute exists among all geometries, or in none of them.'),null;r[u]===void 0&&(r[u]=[]),r[u].push(f.attributes[u]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const u in f.morphAttributes){if(!i.has(u))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+".  .morphAttributes must be consistent throughout all geometries."),null;o[u]===void 0&&(o[u]=[]),o[u].push(f.morphAttributes[u])}if(t){let u;if(e)u=f.index.count;else if(f.attributes.position!==void 0)u=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+l+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,u,l),h+=u}}if(e){let l=0;const f=[];for(let d=0;d<s.length;++d){const u=s[d].index;for(let A=0;A<u.count;++A)f.push(u.getX(A)+l);l+=s[d].attributes.position.count}c.setIndex(f)}for(const l in r){const f=Il(r[l]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" attribute."),null;c.setAttribute(l,f)}for(const l in o){const f=o[l][0].length;if(f===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[l]=[];for(let d=0;d<f;++d){const u=[];for(let g=0;g<o[l].length;++g)u.push(o[l][g][d]);const A=Il(u);if(!A)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+l+" morphAttribute."),null;c.morphAttributes[l].push(A)}}return c}function Il(s){let t,e,n,i=-1,r=0;for(let h=0;h<s.length;++h){const l=s[h];if(t===void 0&&(t=l.array.constructor),t!==l.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=l.itemSize),e!==l.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=l.normalized),n!==l.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(i===-1&&(i=l.gpuType),i!==l.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=l.count*e}const o=new t(r),a=new oe(o,e,n);let c=0;for(let h=0;h<s.length;++h){const l=s[h];if(l.isInterleavedBufferAttribute){const f=c/e;for(let d=0,u=l.count;d<u;d++)for(let A=0;A<e;A++){const g=l.getComponent(d,A);a.setComponent(d+f,A,g)}}else o.set(l.array,c);c+=l.count*e}return i!==void 0&&(a.gpuType=i),a}function Co(s,t){s=s.toNonIndexed();const e=new Y(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new oe(i,3)),s}const Sl=["#7d9a3c","#6c8c36","#8aa53e","#5d8733","#9aa33e","#b9a23a","#c98e30","#b5672c","#86a046","#6f9440","#a8b04a","#c7742b"].map(s=>new Y(s)),Zu={uNight:{value:0}};function Io(s=!0){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d"),n=e.createRadialGradient(32,32,0,32,32,32),i=s?"255,190,110":"255,245,220";n.addColorStop(0,`rgba(${i},1)`),n.addColorStop(.45,`rgba(${i},0.45)`),n.addColorStop(1,`rgba(${i},0)`),e.fillStyle=n,e.fillRect(0,0,64,64);const r=new Ln(t);return r.colorSpace=Be,r}function bl(s){const t=[],e=(r,o,a)=>{const c=Math.sin(r*12.9898+o*78.233+a*37.719)*43758.5453;return c-Math.floor(c)},n=s?[[0,5.3,0,2.5],[1.5,4.7,.6,1.8],[-1.3,4.9,-.7,1.9],[.2,6.6,-.4,1.9],[-.4,4.6,1.5,1.6]]:[[0,5.2,0,2.8],[.9,6.3,.3,1.9]];for(const[r,o,a,c]of n){const h=new vs(c,s?1:0).toNonIndexed();h.deleteAttribute("uv");const l=h.attributes.position,f=h.attributes.normal,d=new Float32Array(l.count*3);for(let u=0;u<l.count;u++){let A=l.getX(u),g=l.getY(u)*.9,p=l.getZ(u);const m=1+(e(Math.round(A*20),Math.round(g*20),Math.round(p*20))-.5)*(s?.3:.16);A*=m,g*=m,p*=m,l.setXYZ(u,A+r,g+o,p+a);const x=Math.hypot(A,g,p)||1,E=A+r,M=g+o-5.2,C=p+a,v=Math.hypot(E,M,C)||1,b=A/x*.55+E/v*.45,I=g/x*.55+M/v*.45,_=p/x*.55+C/v*.45,y=Math.hypot(b,I,_)||1;f.setXYZ(u,b/y,I/y,_/y);const T=.55+.45*Math.min(1,Math.max(0,(g+o-3.2)/4.2))+(e(u,r,c)-.5)*.1;d[u*3]=d[u*3+1]=d[u*3+2]=T}h.setAttribute("color",new oe(d,3)),t.push(h)}const i=r=>{const o=Co(r,"#3a2d25");return o.deleteAttribute("uv"),o};return t.push(i(new ee(.16,.3,3.6,s?7:5).translate(0,1.8,0))),s&&(t.push(i(new ee(.07,.13,2.2,5).translate(0,1.1,0).rotateZ(-.7).translate(.1,2.9,0))),t.push(i(new ee(.07,.12,2,5).translate(0,1,0).rotateZ(.75).rotateY(1.9).translate(-.1,3.1,0)))),ae(t)}function qx(){const s=[[.02,1],[.6,1.7],[.85,3.6],[.74,6.2],[.42,8.4],[.02,9.8]].map(([o,a])=>new At(o,a)),t=new Er(s,8).toNonIndexed();t.deleteAttribute("uv");const e=t.attributes.position,n=new Float32Array(e.count*3),i=new Y("#33502f");for(let o=0;o<e.count;o++){const a=.7+.45*(e.getY(o)/9.8);n[o*3]=i.r*a,n[o*3+1]=i.g*a,n[o*3+2]=i.b*a}t.setAttribute("color",new oe(n,3));const r=Co(new ee(.12,.18,1.3,5).translate(0,.65,0),"#4a3a2e");return r.deleteAttribute("uv"),ae([t,r])}class Xx{constructor(t,e,n,i,r,o=[]){this.lamps=e,this.G=n,this.maxTrees=i,this.maxLamps=r,this.group=new Ce,this.nearCap=260,this.last=new At(1e9,1e9),this.cgrid=null;const a=new DataView(t);this.nTrees=t.byteLength/10,this.trees=new Float32Array(this.nTrees*4);for(let d=0;d<this.nTrees;d++)this.trees[d*4]=a.getFloat32(d*10,!0),this.trees[d*4+1]=a.getFloat32(d*10+4,!0),this.trees[d*4+2]=a.getUint8(d*10+8)/100,this.trees[d*4+3]=a.getUint8(d*10+9);const c=new pe({vertexColors:!0});this.treeMesh=new fe(bl(0),c,i),this.treeNear=new fe(bl(1),c,this.nearCap),this.pineMesh=new fe(qx(),c,Math.ceil(i/3));const h=Co(new ee(.07,.1,7,5).translate(0,3.5,0),"#3b3d40"),l=Co(new te(1.4,.08,.08).translate(.7,7,0),"#3b3d40");this.lampMesh=new fe(ae([h,l]),c,r);const f=new pe({color:"#d8d4c8",emissive:"#ffcf86",emissiveIntensity:0});f.onBeforeCompile=d=>{d.uniforms.uNight=Zu.uNight,d.fragmentShader=d.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance = vec3(1.0, 0.82, 0.55) * uNight * 2.2;`)},this.bulbMesh=new fe(new te(.5,.15,.3).translate(1.3,6.9,0),f,r),this.poolMat=new ke({map:Io(),transparent:!0,blending:_s,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12,fog:!0}),this.poolMesh=new fe(new Ze(16,16).rotateX(-Math.PI/2),this.poolMat,r),this.poolMesh.renderOrder=4,this.group.add(this.poolMesh),this.poolMesh.count=0,this.poolMesh.frustumCulled=!1;{const d=[];for(const g of e){const p=g[2]??0;d.push(g[0]+Math.cos(p)*1.3,n.H(g[0],g[1])+6.85,g[1]-Math.sin(p)*1.3)}d.push(...o);const u=new se;u.setAttribute("position",new Ht(d,3)),this.cityMat=new Qo({map:Io(),size:4.2,sizeAttenuation:!0,transparent:!0,opacity:0,blending:_s,depthWrite:!1,fog:!1});const A=new Oc(u,this.cityMat);A.frustumCulled=!1,A.renderOrder=5,A.visible=!1,this.group.add(A),this.cityPts=A}for(const d of[this.treeMesh,this.treeNear,this.pineMesh,this.lampMesh,this.bulbMesh])d.count=0,d.castShadow=d!==this.bulbMesh,d.frustumCulled=!1,this.group.add(d)}query(t,e,n){if(!this.cgrid){this.cgrid=new Map;const o=(a,c,h)=>{const l=Math.floor(a/10)*100003+Math.floor(c/10);let f=this.cgrid.get(l);f||this.cgrid.set(l,f=[]),f.push(h)};for(let a=0;a<this.nTrees;a++)o(this.trees[a*4],this.trees[a*4+1],a);this.lamps.forEach((a,c)=>o(a[0],a[1],-(c+1)))}const i=Math.floor(t/10),r=Math.floor(e/10);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=this.cgrid.get((i+o)*100003+r+a);if(c)for(const h of c)if(h>=0){const l=this.trees[h*4],f=this.trees[h*4+1];Math.abs(l-t)<7&&Math.abs(f-e)<7&&n.push({x:l,z:f,r:.26*Math.max(.6,Math.min(1.6,this.trees[h*4+2]||1)),solid:!0,slow:0,dmg:0})}else{const l=this.lamps[-h-1];Math.abs(l[0]-t)<7&&Math.abs(l[1]-e)<7&&n.push({x:l[0],z:l[1],r:.14,solid:!0,slow:0,dmg:0})}}}night(t){this.poolMat.opacity=t*.6,this.poolMesh.visible=t>.05,this.cityMat.opacity=t,this.cityPts.visible=t>.05}update(t,e,n,i){if(this.last.distanceTo(new At(t,e))<60)return;this.last.set(t,e);const r=new $t,o=new je,a=new P,c=new P,h=new P(0,1,0);let l=0,f=0,d=0;const u=this.trees,A=22500,g=n*n,p=[];for(let M=0;M<this.nTrees;M++){if(u[M*4+3]%3===2)continue;const C=u[M*4]-t,v=u[M*4+1]-e,b=C*C+v*v;b<A&&p.push(b)}p.sort((M,C)=>M-C);const m=p.length>this.nearCap?p[this.nearCap-1]:A;for(let M=0;M<this.nTrees;M++){const C=u[M*4],v=u[M*4+1],b=C-t,I=v-e;if(b*b+I*I>g)continue;const _=Math.max(.6,Math.min(1.6,u[M*4+2]||1)),y=u[M*4+3]%3===2;o.setFromAxisAngle(h,M*2.399%6.283),a.setScalar(_),c.set(C,this.G.H(C,v)-.2,v),r.compose(c,o,a);const T=Sl[(M*7+(M>>3))%Sl.length];y?f<this.pineMesh.instanceMatrix.count&&this.pineMesh.setMatrixAt(f++,r):b*b+I*I<=m&&d<this.nearCap?(this.treeNear.setColorAt(d,T),this.treeNear.setMatrixAt(d++,r)):l<this.treeMesh.instanceMatrix.count&&(this.treeMesh.setColorAt(l,T),this.treeMesh.setMatrixAt(l++,r))}this.treeMesh.count=l,this.pineMesh.count=f,this.treeNear.count=d,this.treeNear.instanceMatrix.needsUpdate=!0,this.treeNear.instanceColor&&(this.treeNear.instanceColor.needsUpdate=!0);let x=0;const E=i*i;for(const M of this.lamps){const C=M[0]-t,v=M[1]-e;if(C*C+v*v>E||x>=this.maxLamps)continue;o.setFromAxisAngle(h,M[2]??0),a.setScalar(1),c.set(M[0],this.G.H(M[0],M[1])-.1,M[1]),r.compose(c,o,a),this.lampMesh.setMatrixAt(x,r),this.bulbMesh.setMatrixAt(x,r);const b=M[0]+Math.cos(M[2]??0)*1.6,I=M[1]-Math.sin(M[2]??0)*1.6;c.set(b,this.G.H(b,I)+.25,I),r.compose(c,o,a),this.poolMesh.setMatrixAt(x,r),x++}this.lampMesh.count=this.bulbMesh.count=this.poolMesh.count=x,this.poolMesh.instanceMatrix.needsUpdate=!0;for(const M of[this.treeMesh,this.pineMesh,this.lampMesh,this.bulbMesh])M.instanceMatrix.needsUpdate=!0;this.treeMesh.instanceColor&&(this.treeMesh.instanceColor.needsUpdate=!0)}}const Kc={value:0},Yx={acik:"Açık",bulutlu:"Bulutlu",yagmur:"Yağmur",sis:"Sis"},fs=s=>new Y(s),As={day:{top:fs("#b9b6d6"),hor:fs("#efc2a8")},set:{top:fs("#a99cc4"),hor:fs("#f0946a")},night:{top:fs("#060a1c"),hor:fs("#1b2346")}};class Jx{constructor(t,e,n,i){if(this.scene=t,this.shadows=e,this.farFog=n,this.hour=14,this.timeScale=1/300,this.weather="acik",this.night=0,this.wet=0,this.rainAmt=0,this.fogAmt=0,this.sunDir=new P,this.snapV=new P,this.snapR=new P,this.snapU=new P,this.fog=new kc(14082794,200,n),t.fog=this.fog,this.hemi=new lx(14674160,9076070,1.2),t.add(this.hemi),this.sun=new mx(16773596,2.4),e){this.sun.castShadow=!0;const h=this.sun.shadow;h.mapSize.set(i?1024:2048,i?1024:2048);const l=h.camera;l.left=-90,l.right=90,l.top=90,l.bottom=-90,l.near=1,l.far=600,h.bias=-.0015,h.normalBias=.9}t.add(this.sun,this.sun.target),this.skyMat=new Gn({side:Ke,depthWrite:!1,fog:!1,uniforms:{top:{value:new Y},hor:{value:new Y},sunDir:{value:new P},moonDir:{value:new P(.42,.6,.68).normalize()},night:{value:0},cloud:{value:0}},vertexShader:"varying vec3 vD; void main(){ vD = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`uniform vec3 top; uniform vec3 hor; uniform vec3 sunDir; uniform vec3 moonDir; uniform float night; uniform float cloud; varying vec3 vD;
        void main(){ float h = clamp(vD.y, -0.1, 1.0); vec3 c = mix(hor, top, smoothstep(0.0, 0.6, h));
          float s = max(dot(normalize(vD), sunDir), 0.0); c += vec3(1.0, 0.85, 0.6) * (pow(s, 600.0) * 3.0 + pow(s, 12.0) * 0.25) * (1.0 - night) * (1.0 - cloud * 0.85);
          c = mix(c, vec3(dot(c, vec3(0.33))) * 0.95, cloud * 0.55);
          float mo = max(dot(normalize(vD), moonDir), 0.0); // ay: parlak teker + hale
          c += vec3(0.86, 0.9, 1.0) * (smoothstep(0.99955, 0.9997, mo) * 1.6 + pow(mo, 500.0) * 0.35 + pow(mo, 30.0) * 0.06) * night * (1.0 - cloud * 0.8);
          c += vec3(0.5, 0.3, 0.14) * night * 0.5 * exp(-max(vD.y, 0.0) * 8.0); // ufukta şehir ışığı
          gl_FragColor = vec4(c, 1.0);
          #include <colorspace_fragment>
        }`}),this.sky=new Nt(new we(5e3,24,12),this.skyMat),this.sky.frustumCulled=!1,this.sky.renderOrder=-10,t.add(this.sky);const r=[];for(let h=0;h<900;h++){const l=Math.random()*2-1,f=Math.random()*Math.PI*2,d=Math.sqrt(1-l*l);l<.05||r.push(d*Math.cos(f)*4500,Math.abs(l)*4500,d*Math.sin(f)*4500)}const o=new se;o.setAttribute("position",new Ht(r,3)),this.stars=new Oc(o,new Qo({color:16777215,size:2,sizeAttenuation:!1,transparent:!0,opacity:0,fog:!1,depthWrite:!1})),this.stars.frustumCulled=!1,t.add(this.stars);const a=new Gn({transparent:!0,depthWrite:!1,fog:!1,uniforms:{t:{value:0},amt:{value:.25},col:{value:new Y(1,1,1)}},vertexShader:"varying vec2 vU; varying float vF; void main(){ vU = position.xz; vec4 w = modelMatrix * vec4(position,1.0); vF = 1.0 - smoothstep(1500.0, 4000.0, length(position.xz)); gl_Position = projectionMatrix * viewMatrix * w; }",fragmentShader:`uniform float t; uniform float amt; uniform vec3 col; varying vec2 vU; varying float vF;
        float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
        void main(){ vec2 p = vU * 0.0012 + vec2(t * 0.004, t * 0.002); float v = n(p)*0.5 + n(p*2.1)*0.3 + n(p*4.3)*0.2; float a = smoothstep(1.0 - amt, 1.0 - amt + 0.25, v) * vF; gl_FragColor = vec4(col, a * 0.9);
          #include <colorspace_fragment>
        }`});this.clouds=new Nt(new Ze(9e3,9e3).rotateX(-Math.PI/2),a),this.clouds.position.y=600,this.clouds.frustumCulled=!1,this.clouds.renderOrder=-5,t.add(this.clouds),this.rainN=i?700:1800,this.rainPos=new Float32Array(this.rainN*6);for(let h=0;h<this.rainN;h++)this.respawnDrop(h,new P,!0);const c=new se;c.setAttribute("position",new oe(this.rainPos,3)),this.rain=new wg(c,new wu({color:11187392,transparent:!0,opacity:.45,fog:!1})),this.rain.frustumCulled=!1,this.rain.visible=!1,t.add(this.rain)}respawnDrop(t,e,n){const i=e.x+(Math.random()-.5)*70,r=e.z+(Math.random()-.5)*70,o=e.y+(n?Math.random()*40-10:30),a=this.rainPos;a[t*6]=i,a[t*6+1]=o,a[t*6+2]=r,a[t*6+3]=i+.08,a[t*6+4]=o-.9,a[t*6+5]=r+.05}setWeather(t){this.weather=t}update(t,e,n){this.hour=(this.hour+t*this.timeScale)%24;const i=this.hour,r=rn.clamp((i-7.2)/11.6,0,1),o=rn.degToRad(Math.max(2,50*Math.sin(Math.PI*r))),a=rn.degToRad(105+150*r);this.sunDir.set(Math.sin(a)*Math.cos(o),Math.sin(o),-Math.cos(a)*Math.cos(o)).normalize();const c=1-Math.min(1,Math.sin(o)/.5);this.night=Math.max(rn.smoothstep(i,18.2,19.6),1-rn.smoothstep(i,5.8,7.2));const h=c*(1-this.night),l={acik:[0,0,.18],bulutlu:[0,.15,.7],yagmur:[1,.25,.9],sis:[0,1,.5]}[this.weather],f=Math.min(1,t*.4);this.rainAmt+=(l[0]-this.rainAmt)*f,this.fogAmt+=(l[1]-this.fogAmt)*f;const d=this.weather==="acik"?.18:this.weather==="sis"?.5:this.weather==="bulutlu"?.7:.9,u=this.clouds.material;u.uniforms.amt.value+=(d-u.uniforms.amt.value)*f,u.uniforms.t.value+=t;const A=u.uniforms.amt.value;this.wet+=((this.weather==="yagmur"?1:0)-this.wet)*Math.min(1,t*(this.weather==="yagmur"?.15:.03));const g=As.day.top.clone().lerp(As.set.top,h*.7).lerp(As.night.top,this.night),p=As.day.hor.clone().lerp(As.set.hor,h*.8).lerp(As.night.hor,this.night),m=new Y(10134443).multiplyScalar(1-this.night*.85);g.lerp(m,Math.max(0,A-.2)*.7),p.lerp(m.clone().multiplyScalar(1.1),Math.max(0,A-.2)*.6),this.fogAmt>.01&&(p.lerp(new Y(12896459).multiplyScalar(1-this.night*.8),this.fogAmt*.8),g.lerp(p,this.fogAmt*.6)),this.skyMat.uniforms.top.value.copy(g),this.skyMat.uniforms.hor.value.copy(p),this.skyMat.uniforms.sunDir.value.copy(this.sunDir),this.skyMat.uniforms.night.value=this.night,this.skyMat.uniforms.cloud.value=Math.max(0,A-.2),u.uniforms.col.value.copy(p).lerp(new Y(1,1,1),.5*(1-this.night)).multiplyScalar(1-A*.25),this.fog.color.set("#a49ca2").lerp(new Y("#e0a07f"),c*.6*(1-this.night)).lerp(new Y("#252c48"),this.night).lerp(p,Math.max(this.fogAmt,Math.max(0,A-.4))),this.fog.near=rn.lerp(60,15,this.fogAmt)*(1-this.rainAmt*.4),this.fog.far=rn.lerp(this.farFog,260,this.fogAmt)*(1-this.rainAmt*.35),this.stars.material.opacity=this.night*(1-A);const x=1-Math.max(0,A-.3)*.75,E=this.night;this.sun.color.set("#ffcf90").lerp(new Y("#ff9a50"),c*.55),this.sun.intensity=(5.5-c*1.6)*(1-.8*E)*x,this.hemi.color.set("#b0a8b8").lerp(new Y("#d0a585"),c*.6).lerp(new Y("#5565a0"),E),this.hemi.groundColor.set("#7a6a5c").lerp(new Y("#9a7458"),c*.6).lerp(new Y("#2c3454"),E),this.hemi.intensity=(1.12+c*.15)*(1-.15*E)*(1+(1-x)*.5),E>.5&&this.sun.color.lerp(new Y("#8fa6d8"),(E-.5)*2);const M=this.sunDir.clone().lerp(this.skyMat.uniforms.moonDir.value,rn.smoothstep(E,.35,.9)).normalize(),C=this.snapV.copy(n);if(this.shadows){const v=180/this.sun.shadow.mapSize.x,b=this.snapR.set(M.z,0,-M.x).normalize(),I=this.snapU.crossVectors(M,b).normalize(),_=C.dot(b),y=C.dot(I),T=C.dot(M);C.set(0,0,0).addScaledVector(b,Math.round(_/v)*v).addScaledVector(I,Math.round(y/v)*v).addScaledVector(M,T)}if(this.sun.position.copy(C).addScaledVector(M,300),this.sun.target.position.copy(C),this.sky.position.copy(e),this.stars.position.copy(e),this.clouds.position.set(e.x,600,e.z),ni.uNight.value=rn.smoothstep(this.night+(this.weather==="yagmur"||this.weather==="sis"?.15:0),.25,.8),ni.uWet.value=this.wet,Zu.uNight.value=Kc.value=ni.uNight.value,this.rain.visible=this.rainAmt>.05,this.rain.visible){const v=this.rainPos,b=t*26,I=Math.floor(this.rainN*this.rainAmt);for(let _=0;_<this.rainN;_++){if(_>=I){v[_*6+1]=v[_*6+4]=-999;continue}v[_*6+1]-=b,v[_*6+4]-=b,v[_*6]+=t*1.5,v[_*6+3]+=t*1.5,(v[_*6+1]<e.y-15||Math.abs(v[_*6]-e.x)>40||Math.abs(v[_*6+2]-e.z)>40)&&this.respawnDrop(_,e,v[_*6+1]<-900)}this.rain.geometry.attributes.position.needsUpdate=!0}}hourText(){const t=Math.floor(this.hour),e=Math.floor((this.hour-t)*60);return`${String(t).padStart(2,"0")}:${String(e).padStart(2,"0")}`}}class Kx{constructor(t,e,n,i,r,o){this.wheelEl=t,this.c={throttle:0,brake:0,steer:0,handbrake:!1,horn:!1},this.keys=new Set,this.touchSteer=0,this.steerId=null,this.steerX0=0,this.gas=!1,this.brk=!1,this.hb=!1,this.hornT=!1,this.touch=!1,this.kSteer=0,this.tSm=0,this.onKey=null,addEventListener("keydown",l=>{if(["INPUT","TEXTAREA"].includes(l.target?.tagName))return;const f=l.key.toLowerCase();this.keys.has(f)||this.onKey?.(f),this.keys.add(f),["arrowup","arrowdown","arrowleft","arrowright"," "].includes(f)&&l.preventDefault()}),addEventListener("keyup",l=>this.keys.delete(l.key.toLowerCase())),addEventListener("blur",()=>this.keys.clear());const a=()=>Math.min(innerWidth*.22,130);e.addEventListener("pointerdown",l=>{this.touch=!0,this.steerId=l.pointerId,this.steerX0=l.clientX,e.setPointerCapture(l.pointerId),this.touchSteer=0,l.preventDefault()}),e.addEventListener("pointermove",l=>{l.pointerId===this.steerId&&(this.touchSteer=Math.max(-1,Math.min(1,(l.clientX-this.steerX0)/a())))});const c=l=>{l.pointerId===this.steerId&&(this.steerId=null,this.touchSteer=0)};e.addEventListener("pointerup",c),e.addEventListener("pointercancel",c);const h=(l,f)=>{l.addEventListener("pointerdown",u=>{this.touch=!0,f(!0),l.classList.add("on"),l.setPointerCapture(u.pointerId),u.preventDefault()});const d=()=>{f(!1),l.classList.remove("on")};l.addEventListener("pointerup",d),l.addEventListener("pointercancel",d),l.addEventListener("lostpointercapture",d)};h(n,l=>this.gas=l),h(i,l=>this.brk=l),h(r,l=>this.hb=l),h(o,l=>this.hornT=l)}has(...t){return t.some(e=>this.keys.has(e))}update(t){const e=this.c,n=(this.has("d","arrowright")?1:0)-(this.has("a","arrowleft")?1:0);n!==0?this.kSteer+=(n-this.kSteer)*Math.min(1,t*(n*this.kSteer<0?12:8)):this.kSteer+=(0-this.kSteer)*Math.min(1,t*12);const i=Math.sign(this.touchSteer)*Math.pow(Math.abs(this.touchSteer),1.35);this.tSm+=(i-this.tSm)*Math.min(1,t*16);let r=this.steerId!==null?this.tSm:this.kSteer;this.steerId===null&&(this.tSm=0);let o=this.has("w","arrowup")||this.gas?1:0,a=this.has("s","arrowdown")||this.brk?1:0,c=this.has(" ")||this.hb;const h=navigator.getGamepads?[...navigator.getGamepads()].find(l=>l):null;if(h){const l=h.axes[0]??0;Math.abs(l)>.12&&(r=l),o=Math.max(o,h.buttons[7]?.value??0),a=Math.max(a,h.buttons[6]?.value??0),c=c||!!h.buttons[0]?.pressed}e.steer=r,e.throttle=o,e.brake=a,e.handbrake=c,e.horn=this.has("h")||this.hornT,this.wheelEl.style.transform=`rotate(${r*120}deg)`}}const jx="drv2_notes",_c="notes";function Zx(){return new Promise((s,t)=>{const e=indexedDB.open(jx,1);e.onupgradeneeded=()=>e.result.createObjectStore(_c,{keyPath:"id"}),e.onsuccess=()=>s(e.result),e.onerror=()=>t(e.error)})}async function lo(s,t){const e=await Zx();return new Promise((n,i)=>{const r=e.transaction(_c,s),o=t(r.objectStore(_c));o.onsuccess=()=>n(o.result),o.onerror=()=>i(o.error)})}const Bl=()=>lo("readonly",s=>s.getAll()).catch(()=>[]),di=s=>s.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),xi=s=>String(s).padStart(2,"0"),Ra=(s=new Date)=>`${s.getFullYear()}-${xi(s.getMonth()+1)}-${xi(s.getDate())} ${xi(s.getHours())}:${xi(s.getMinutes())}`;class $x{constructor(t,e,n){this.grab=t,this.info=e,this.toast=n,this.count=0,this.pending=null,this.open=!1;const i=document.getElementById("top");this.btn=document.createElement("button"),this.btn.id="b-note",this.btn.type="button",this.btn.title="Not al: o anın ekran görüntüsü + konum (N). Basılı tut: notlar",this.btn.innerHTML='📝<span id="note-n"></span>',i.insertBefore(this.btn,i.firstChild.nextSibling);let r=0;this.btn.addEventListener("pointerdown",()=>{r=window.setTimeout(()=>{r=-1,this.showList()},550)}),this.btn.addEventListener("pointerup",()=>{r>0&&(clearTimeout(r),this.take()),r=0}),this.btn.addEventListener("pointerleave",()=>{r>0&&clearTimeout(r),r=0}),this.btn.addEventListener("contextmenu",o=>{o.preventDefault()}),this.el=document.createElement("div"),this.el.id="notes",this.el.hidden=!0,document.body.appendChild(this.el);for(const o of["keydown","keyup","pointerdown","touchstart"])this.el.addEventListener(o,a=>a.stopPropagation());this.refresh()}async refresh(){this.count=(await Bl()).length;const t=document.getElementById("note-n");t.textContent=this.count?String(this.count):""}take(){if(this.open)return;let t="";try{t=this.grab()}catch{}this.pending={img:t,info:this.info(),screen:`${innerWidth}×${innerHeight}`};const e=this.pending.info;this.open=!0,this.el.hidden=!1,this.el.innerHTML=`<div class="nbox"><div class="nhead">Not <small>${di(e.street||"")} · ${e.hourText}</small></div>
      ${t?`<img class="nshot" src="${t}" alt="">`:'<div class="nshot none">Ekran görüntüsü alınamadı</div>'}
      <textarea id="ntext" rows="3" placeholder="Ne yanlış? (örn. bina yolun ortasında, tabela ters, araba takıldı)"></textarea>
      <div class="nrow"><button id="nsave" class="pri">Kaydet</button><button id="ncancel">Vazgeç</button><button id="nlist">Notlar (${this.count})</button></div></div>`;const n=this.el.querySelector("#ntext");setTimeout(()=>n.focus(),50),this.el.querySelector("#nsave").onclick=()=>{this.save(n.value)},this.el.querySelector("#ncancel").onclick=()=>this.close(),this.el.querySelector("#nlist").onclick=()=>{this.showList()},n.onkeydown=i=>{i.key==="Enter"&&!i.shiftKey&&(i.preventDefault(),this.save(n.value)),i.key==="Escape"&&this.close()}}async save(t){if(!this.pending)return;const e=this.pending,n={id:Date.now(),text:t.trim()||"(yazı yok)",when:Ra(),img:e.img,screen:e.screen,device:navigator.userAgent.replace(/\s*\(.*?\)\s*/g," ").slice(0,80),...e.info};try{await lo("readwrite",i=>i.put(n))}catch{this.toast("Not kaydedilemedi");return}this.close(),await this.refresh(),this.toast(`Not kaydedildi (${this.count})`,1100)}close(){this.open=!1,this.el.hidden=!0,this.el.innerHTML="",this.pending=null}async showList(){const t=(await Bl()).sort((e,n)=>e.id-n.id);this.open=!0,this.el.hidden=!1,this.el.innerHTML=`<div class="nbox wide"><div class="nhead">Notlar <small>${t.length} not · bu cihazda saklı</small></div>
      <div class="nlist">${t.length?t.map((e,n)=>`<div class="nitem"><b>${n+1}</b>${e.img?`<img src="${e.img}" alt="">`:""}<div><div>${di(e.text)}</div><small>${di(e.street||"—")} · saat ${e.hourText} · ${e.when}</small></div><button data-del="${e.id}" title="Sil">✕</button></div>`).join(""):'<p class="nempty">Henüz not yok. Oynarken 📝 düğmesine bas.</p>'}</div>
      <div class="nrow"><button id="nshare" class="pri" ${t.length?"":"disabled"}>Paylaş / indir</button><button id="nclear" ${t.length?"":"disabled"}>Hepsini sil</button><button id="nclose">Kapat</button></div>
      <p class="nhint">“Paylaş / indir” bütün notları resimleriyle tek bir dosyada toplar. O dosyayı sohbete ekle.</p></div>`,this.el.querySelectorAll("[data-del]").forEach(e=>e.onclick=async()=>{await lo("readwrite",n=>n.delete(Number(e.dataset.del))),await this.refresh(),this.showList()}),this.el.querySelector("#nclose").onclick=()=>this.close(),this.el.querySelector("#nshare").onclick=()=>{this.share(t)},this.el.querySelector("#nclear").onclick=async()=>{const e=this.el.querySelector("#nclear");if(e.dataset.sure!=="1"){e.dataset.sure="1",e.textContent="Emin misin? Tekrar bas";return}await lo("readwrite",n=>n.clear()),await this.refresh(),this.showList()}}async share(t){const e=location.origin+location.pathname,n=new Date,i=`surus-notlari-${n.getFullYear()}${xi(n.getMonth()+1)}${xi(n.getDate())}-${xi(n.getHours())}${xi(n.getMinutes())}.html`,r=t.map((l,f)=>{const d=`${e}?at=${l.x.toFixed(1)},${l.z.toFixed(1)},${l.yaw.toFixed(2)}&hour=${l.hour.toFixed(1)}&weather=${l.weather}`;return`<section><h2>${f+1}. ${di(l.text)}</h2>${l.img?`<img src="${l.img}" alt="">`:""}<p>${di(l.street||"—")} · oyun saati ${l.hourText} · hava ${di(l.weather)} · kalite ${di(l.quality)} · ${Math.round(l.speed*3.6)} km/sa<br>konum x ${l.x.toFixed(1)}, z ${l.z.toFixed(1)}, yön ${l.yaw.toFixed(2)} · ${l.when} · ekran ${l.screen}<br><a href="${di(d)}">Bu noktaya git</a></p></section>`}).join(`
`),o=JSON.stringify(t.map(({img:l,...f})=>({...f,hasImg:!!l}))),a=`<!doctype html><html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Sürüş notları · ${Ra(n)}</title>
<style>body{font:15px/1.45 system-ui,sans-serif;margin:0 auto;max-width:900px;padding:16px;background:#f4f2ee;color:#1d1d1f}section{background:#fff;border-radius:10px;padding:12px;margin:0 0 14px;box-shadow:0 1px 3px #0002}h2{font-size:17px;margin:0 0 8px}img{width:100%;border-radius:6px;display:block}p{margin:8px 0 0;color:#555;font-size:13px}</style></head>
<body><h1>İstanbul 3D Sürüş v2 · ${t.length} not · ${Ra(n)}</h1>
${r}
<script type="application/json" id="notes-data">${o.replace(/</g,"\\u003c")}<\/script></body></html>`,c=new File([a],i,{type:"text/html"});try{if(navigator.canShare?.({files:[c]})){await navigator.share({files:[c],title:"Sürüş notları"}),this.afterShare();return}}catch(l){if(l.name==="AbortError")return}const h=document.createElement("a");h.href=URL.createObjectURL(c),h.download=i,document.body.appendChild(h),h.click(),h.remove(),setTimeout(()=>URL.revokeObjectURL(h.href),4e3),this.afterShare()}afterShare(){const t=this.el.querySelector(".nhint");t&&(t.textContent="Dosya hazır. Sohbete ekledikten sonra notları “Hepsini sil” ile temizleyebilirsin.")}}class t1{constructor(){this.ctx=null,this.muted=!1}start(){if(this.ctx){this.ctx.state!=="running"&&this.ctx.resume();return}const t=window.AudioContext||window.webkitAudioContext;if(!t)return;const e=this.ctx=new t;this.master=e.createGain(),this.master.gain.value=this.muted?0:.7,this.master.connect(e.destination);const n=e.sampleRate*2;this.noise=e.createBuffer(1,n,e.sampleRate);const i=this.noise.getChannelData(0);for(let A=0;A<n;A++)i[A]=Math.random()*2-1;const r=()=>{const A=e.createBufferSource();return A.buffer=this.noise,A.loop=!0,A.start(),A};this.eng1=e.createOscillator(),this.eng1.type="sawtooth",this.eng2=e.createOscillator(),this.eng2.type="square";const o=e.createWaveShaper(),a=new Float32Array(256);for(let A=0;A<256;A++){const g=A/128-1;a[A]=Math.tanh(g*2.2)}o.curve=a,this.engF=e.createBiquadFilter(),this.engF.type="lowpass",this.engF.Q.value=2,this.engG=e.createGain(),this.engG.gain.value=0;const c=e.createGain();c.gain.value=.5,this.eng1.connect(o),this.eng2.connect(c).connect(o),o.connect(this.engF).connect(this.engG).connect(this.master),this.eng1.start(),this.eng2.start();const h=e.createBiquadFilter();h.type="bandpass",h.frequency.value=1100,h.Q.value=6,this.tireG=e.createGain(),this.tireG.gain.value=0,r().connect(h).connect(this.tireG).connect(this.master),this.windF=e.createBiquadFilter(),this.windF.type="lowpass",this.windF.frequency.value=400,this.windG=e.createGain(),this.windG.gain.value=0,r().connect(this.windF).connect(this.windG).connect(this.master);const l=e.createBiquadFilter();l.type="highpass",l.frequency.value=2500,this.rainG=e.createGain(),this.rainG.gain.value=0,r().connect(l).connect(this.rainG).connect(this.master);const f=e.createBiquadFilter();f.type="lowpass",f.frequency.value=500,this.seaG=e.createGain(),this.seaG.gain.value=0,r().connect(f).connect(this.seaG).connect(this.master);const d=e.createBiquadFilter();d.type="lowpass",d.frequency.value=170,this.cityG=e.createGain(),this.cityG.gain.value=0,r().connect(d).connect(this.cityG).connect(this.master),this.hornG=e.createGain(),this.hornG.gain.value=0;const u=e.createBiquadFilter();u.type="lowpass",u.frequency.value=2200;for(const A of[415,494]){const g=e.createOscillator();g.type="square",g.frequency.value=A,g.connect(u),g.start()}u.connect(this.hornG).connect(this.master)}setMuted(t){this.muted=t,this.master&&(this.master.gain.value=t?0:.7)}update(t){if(!this.ctx)return;const e=this.ctx.currentTime,n=.05,i=t.rpm/60*2;this.eng1.frequency.setTargetAtTime(i,e,n),this.eng2.frequency.setTargetAtTime(i*.5,e,n),this.engF.frequency.setTargetAtTime(300+t.throttle*1400+t.rpm*.25,e,n),this.engG.gain.setTargetAtTime(.07+t.throttle*.1,e,n),this.tireG.gain.setTargetAtTime(Math.min(.35,Math.max(0,t.slip-2.5)*.06),e,.04),this.windF.frequency.setTargetAtTime(300+t.speed*18,e,.1),this.windG.gain.setTargetAtTime(Math.min(.25,t.speed*t.speed*18e-5),e,.1),this.rainG.gain.setTargetAtTime(t.rain*.12,e,.3),this.seaG.gain.setTargetAtTime(t.sea*(.05+.04*Math.sin(t.t*.7)),e,.3),this.hornG.gain.setTargetAtTime(t.horn?.12:0,e,.01)}city(t,e){this.ctx&&this.cityG.gain.setTargetAtTime(t*(.1+.03*Math.sin(e*.31)),this.ctx.currentTime,.5)}tone(t,e,n,i,r=0,o=0){const a=this.ctx,c=a.currentTime+r,h=a.createOscillator(),l=a.createGain();h.type=t,e.forEach(([d,u],A)=>A?h.frequency.linearRampToValueAtTime(u,c+d*n):h.frequency.setValueAtTime(u,c)),l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(i,c+Math.min(.04,n*.2)),l.gain.exponentialRampToValueAtTime(8e-4,c+n);let f=h;if(o){const d=a.createBiquadFilter();d.type="bandpass",d.frequency.value=o,d.Q.value=2.5,h.connect(d),f=d}f.connect(l).connect(this.master),h.start(c),h.stop(c+n+.05)}gull(t){if(!this.ctx)return;const e=2+Math.floor(Math.random()*4),n=1500+Math.random()*500;this.tone("sawtooth",[[0,n*.8],[.25,n*1.25],[1,n*.9]],.55,t*.09,0,2200);for(let i=0;i<e;i++)this.tone("sawtooth",[[0,n],[.3,n*1.2],[1,n*.75]],.17,t*.08,.62+i*.21,2400)}ferryHorn(t){if(this.ctx)for(const e of[147,185])this.tone("sawtooth",[[0,e],[1,e*.995]],2.2,t*.11,0,420)}tramBell(t){if(this.ctx)for(const e of[0,.32])this.tone("sine",[[0,2090],[1,2085]],.5,t*.1,e),this.tone("sine",[[0,3140],[1,3130]],.3,t*.05,e)}meow(t){if(!this.ctx)return;const e=620+Math.random()*160;this.tone("sawtooth",[[0,e],[.3,e*1.45],[1,e*.85]],.55,t*.09,0,1500)}chirp(t){if(!this.ctx)return;const e=3200+Math.random()*1500;for(let n=0;n<3+Math.floor(Math.random()*3);n++)this.tone("sine",[[0,e],[.5,e*1.3],[1,e*.9]],.07,t*.05,n*.11+Math.random()*.03)}flutter(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;const r=e.createBiquadFilter();r.type="bandpass",r.frequency.value=1400,r.Q.value=.8;const o=e.createGain();o.gain.setValueAtTime(1e-4,n);for(let a=0;a<14;a++)o.gain.linearRampToValueAtTime(t*.16*(1-a/14),n+a*.07+.02),o.gain.linearRampToValueAtTime(t*.02,n+a*.07+.06);o.gain.linearRampToValueAtTime(1e-4,n+1.1),i.connect(r).connect(o).connect(this.master),i.start(n),i.stop(n+1.2)}farHorn(t){if(!this.ctx)return;const e=380+Math.random()*120;this.tone("square",[[0,e],[1,e]],.25+Math.random()*.3,t*.035,0,700)}bump(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime,i=e.createBufferSource();i.buffer=this.noise;const r=e.createBiquadFilter();r.type="lowpass",r.frequency.value=600+t*900;const o=e.createGain();o.gain.setValueAtTime(Math.min(.8,.15+t*.7),n),o.gain.exponentialRampToValueAtTime(.001,n+.35),i.connect(r).connect(o).connect(this.master),i.start(n,Math.random()),i.stop(n+.4);const a=e.createOscillator();a.frequency.setValueAtTime(90,n),a.frequency.exponentialRampToValueAtTime(40,n+.25);const c=e.createGain();c.gain.setValueAtTime(.5*t,n),c.gain.exponentialRampToValueAtTime(.001,n+.3),a.connect(c).connect(this.master),a.start(n),a.stop(n+.3)}chime(t){if(!this.ctx)return;const e=this.ctx,n=e.currentTime;(t?[660,880,1320]:[440,330]).forEach((i,r)=>{const o=e.createOscillator();o.type="triangle",o.frequency.value=i;const a=e.createGain();a.gain.setValueAtTime(0,n+r*.11),a.gain.linearRampToValueAtTime(.18,n+r*.11+.02),a.gain.exponentialRampToValueAtTime(.001,n+r*.11+.3),o.connect(a).connect(this.master),o.start(n+r*.11),o.stop(n+r*.11+.35)})}splash(){if(!this.ctx)return;const t=this.ctx,e=t.currentTime,n=t.createBufferSource();n.buffer=this.noise;const i=t.createBiquadFilter();i.type="lowpass",i.frequency.setValueAtTime(3e3,e),i.frequency.exponentialRampToValueAtTime(200,e+1.2);const r=t.createGain();r.gain.setValueAtTime(.6,e),r.gain.exponentialRampToValueAtTime(.001,e+1.4),n.connect(i).connect(r).connect(this.master),n.start(e),n.stop(e+1.5)}}const wc=(s,t,e)=>s+(t-s)*e,So=(s,t,e)=>{const n=Math.min(1,Math.max(0,(e-s)/(t-s)));return n*n*(3-2*n)};function uo(s,t){if(t<=s[0][0])return s[0][1];for(let e=1;e<s.length;e++)if(t<=s[e][0]){const n=(t-s[e-1][0])/(s[e][0]-s[e-1][0]);return wc(s[e-1][1],s[e][1],n*n*(3-2*n))}return s[s.length-1][1]}function Cc(s,t,e,n=!0){const i=s.map(x=>{const E=[];for(let M=0;M<t;M++){const C=M/t*Math.PI*2-Math.PI/2,v=Math.cos(C),b=Math.sin(C),I=2/x.n,_=(x.y0+x.y1)/2,y=(x.y1-x.y0)/2,T=_+y*Math.sign(b)*Math.pow(Math.abs(b),I),S=1-x.taper*So(x.y0,x.y1,T);E.push([x.w*S*Math.sign(v)*Math.pow(Math.abs(v),I),T,x.z])}return E}),r=i.map((x,E)=>x.map((M,C)=>{const v=i[Math.min(i.length-1,E+1)][C],b=i[Math.max(0,E-1)][C],I=x[(C+1)%t],_=x[(C+t-1)%t],y=new P(v[0]-b[0],v[1]-b[1],v[2]-b[2]),T=new P(I[0]-_[0],I[1]-_[1],I[2]-_[2]),S=new P().crossVectors(y,T).normalize(),w=(s[E].y0+s[E].y1)/2;return S.lengthSq()<.5&&S.set(M[0],M[1]-w,0).normalize(),S.x*M[0]+S.y*(M[1]-w)<0&&S.negate(),S})),o=[],a=[],c=[],h=(x,E,M)=>{const C=i[x][E%t],v=r[x][E%t];o.push(C[0],C[1],C[2]),a.push(v.x,v.y,v.z),c.push(M.r,M.g,M.b)};for(let x=0;x<s.length-1;x++)for(let E=0;E<t;E++){const M=(s[x].z+s[x+1].z)/2,C=(i[x][E][1]+i[x][(E+1)%t][1]+i[x+1][E][1]+i[x+1][(E+1)%t][1])/4,v=e(M,(E+.5)/t,C);h(x,E,v),h(x,E+1,v),h(x+1,E+1,v),h(x,E,v),h(x+1,E+1,v),h(x+1,E,v)}if(n)for(const[x,E]of[[0,!1],[s.length-1,!0]]){const M=i[x],C=0,v=(s[x].y0+s[x].y1)/2,b=E?1:-1,I=e(s[x].z,.25,v);for(let _=0;_<t;_++){const y=M[_],T=M[(_+1)%t],S=E?[[C,v,s[x].z],y,T]:[[C,v,s[x].z],T,y];for(const w of S)o.push(w[0],w[1],w[2]),a.push(0,0,b),c.push(I.r,I.g,I.b)}}const l=new se;l.setAttribute("position",new Ht(o,3)),l.setAttribute("normal",new Ht(a,3)),l.setAttribute("color",new Ht(c,3));const f=l.attributes.position,d=l.attributes.normal,u=new P,A=new P,g=new P,p=new P,m=new P;for(let x=0;x<f.count;x+=3)if(u.fromBufferAttribute(f,x),A.fromBufferAttribute(f,x+1),g.fromBufferAttribute(f,x+2),p.crossVectors(A.clone().sub(u),g.clone().sub(u)),m.fromBufferAttribute(d,x),p.dot(m)<0)for(const E of[f,d,l.attributes.color]){const M=E.getX(x+1),C=E.getY(x+1),v=E.getZ(x+1);E.setXYZ(x+1,E.getX(x+2),E.getY(x+2),E.getZ(x+2)),E.setXYZ(x+2,M,C,v)}return l}function me(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=s.attributes.position.count,n=new Float32Array(e*3);for(let i=0;i<e;i++)n[i*3]=t.r,n[i*3+1]=t.g,n[i*3+2]=t.b;return s.setAttribute("color",new oe(n,3)),s.clearGroups(),s}const Ot=(s,t,e,n,i,r,o)=>me(new te(s,t,e).translate(n,i,r),o),Me={length:4.5,halfW:.9,wheelR:.33,wheelZ:1.36,wheelX:.8},Da=new Y("#0d1218"),Ti=new Y("#0c0d0f"),La=new Y("#c8ccd2"),e1=new Y("#0b0b0c"),Xs=new Y("#b9bdc4");function Ic(s,t,e=!1){const n=new Y(s),i=[],r=t?34:14,o=t?28:14,a=Me.length/2,c=[[-2.25,.9],[-2.16,.98],[-1.5,1.01],[-1.3,1],[1,.98],[1.6,.93],[2.1,.86],[2.25,.76]],h=[[-2.25,.38],[-2.1,.29],[2.05,.27],[2.25,.36]],l=[];for(let A=0;A<r;A++){const g=A/(r-1),p=-a+g*2*a,m=Math.abs(p)/a,x=Me.halfW*(1-.07*Math.pow(m,3))*(1-.13*So(.93,1,m));l.push({z:p,w:x,y0:uo(h,p),y1:uo(c,p),n:wc(4.6,2.8,So(.8,1,m)),taper:.04})}i.push(Cc(l,o,(A,g,p)=>p<.4||Math.abs(A)>a-.16&&p<.56?Ti:n));const f=[[-1.5,.96],[-.95,1.43],[-.3,1.48],[.25,1.46],[1.12,.95]],d=[],u=t?22:9;for(let A=0;A<u;A++){const g=wc(-1.5,1.12,A/(u-1));d.push({z:g,w:.86*(1-.05*Math.pow(Math.abs(g+.17)/1.3,3)),y0:.9,y1:Math.max(.93,uo(f,g)),n:4.2,taper:.17})}if(i.push(Cc(d,o,(A,g,p)=>{const m=g>.4&&g<.6;return A>-.95&&A<.27?m||p>1.37||p<1.01||Math.abs(A+.32)<.07?n:Da:Math.abs(g-.5)>.17&&Math.abs(g-.5)<.22||p<1?n:Da})),t){for(const A of[-1,1])for(const g of[Me.wheelZ,-1.36]){const p=new Yi,m=Me.wheelR+.1,x=Math.asin((.3-Me.wheelR)/m);p.absarc(0,0,m,x,Math.PI-x,!1),p.closePath(),i.push(me(new qc(p,14).rotateY(A*Math.PI/2).translate(A*(Me.halfW-.012),Me.wheelR,g),Ti)),i.push(Ot(.012,.6,.014,A*(Me.halfW-.004),.68,.28,Ti),Ot(.012,.56,.014,A*(Me.halfW-.004),.7,-.74,Ti)),i.push(Ot(.02,.03,.16,A*(Me.halfW+.002),.84,-.05,La),Ot(.02,.03,.16,A*(Me.halfW+.002),.84,-1,La)),i.push(Ot(.15,.09,.08,A*(Me.halfW+.02),1.04,.86,n),Ot(.13,.075,.012,A*(Me.halfW+.02),1.04,.815,Da))}i.push(Ot(.9,.14,.04,0,.52,2.24,Ti)),i.push(Ot(.5,.03,.04,0,.72,2.235,La)),i.push(Ot(.5,.11,.02,0,.42,2.235,new Y("#e9e9e4")).translate(0,0,.03),Ot(.5,.11,.02,0,.62,-2.275,new Y("#e9e9e4"))),i.push(Ot(.9,.04,.06,0,.34,-2.2,Ti)),e&&i.push(Ot(.6,.16,.24,0,1.52,-.3,new Y("#f7f3e8")))}return ae(i)}function jc(s){const t=Me.wheelR,e=.215,n=[],i=[[t*.58,-e/2],[t*.93,-e/2],[t,-e/2+.035],[t,e/2-.035],[t*.93,e/2],[t*.58,e/2]].map(([r,o])=>new At(r,o));if(n.push(me(new Er(i,s?22:12).rotateZ(Math.PI/2),e1)),n.push(me(new ee(t*.6,t*.6,e*.9,s?18:10,1,!1).rotateZ(Math.PI/2),s?new Y("#2a2c30"):Xs)),s){for(let r=0;r<5;r++){const o=r/5*Math.PI*2;n.push(me(new te(e+.012,t*.52,.055).translate(0,t*.3,0).rotateX(o),Xs))}n.push(me(new ee(.06,.06,e+.02,10).rotateZ(Math.PI/2),Xs)),n.push(me(new Rs(t*.6,.014,6,20).rotateY(Math.PI/2).translate(e/2,0,0),Xs),me(new Rs(t*.6,.014,6,20).rotateY(Math.PI/2).translate(-e/2,0,0),Xs))}return ae(n)}function $u(){return new pr({vertexColors:!0,metalness:.45,roughness:.3,envMapIntensity:.9})}function n1(){return new pr({vertexColors:!0,metalness:.5,roughness:.5,envMapIntensity:.7})}function bo(s){const t=s?2.2:-2.21,e=s?.74:.84,n=[];for(const i of[-1,1]){const r=new we(1,10,8).scale(.2,s?.075:.07,.06).rotateY(i*(s?-.3:.3)).translate(i*.56,e,t);r.deleteAttribute("uv"),n.push(r.index?r.toNonIndexed():r)}return ae(n)}class i1{constructor(){this.grid=new Map,this.segs=[],this.C=16}rebuild(t){this.grid.clear(),this.segs=[...t],this.segs.forEach((e,n)=>{for(let i=0;i<e.length;i+=4){const r=Math.min(e[i],e[i+2]),o=Math.max(e[i],e[i+2]),a=Math.min(e[i+1],e[i+3]),c=Math.max(e[i+1],e[i+3]);for(let h=Math.floor(r/this.C);h<=Math.floor(o/this.C);h++)for(let l=Math.floor(a/this.C);l<=Math.floor(c/this.C);l++){const f=h*100003+l;let d=this.grid.get(f);d||this.grid.set(f,d=[]),d.push(n,i)}}})}push(t,e,n){let i=0,r=0,o=0;const a=new Set;for(let c=Math.floor((t-n)/this.C);c<=Math.floor((t+n)/this.C);c++)for(let h=Math.floor((e-n)/this.C);h<=Math.floor((e+n)/this.C);h++){const l=this.grid.get(c*100003+h);if(l)for(let f=0;f<l.length;f+=2){const d=l[f]*1e7+l[f+1];if(a.has(d))continue;a.add(d);const u=this.segs[l[f]],A=l[f+1],g=u[A],p=u[A+1],m=u[A+2]-g,x=u[A+3]-p,E=m*m+x*x||1e-6,M=Math.max(0,Math.min(1,((t-g)*m+(e-p)*x)/E)),C=t-(g+m*M),v=e-(p+x*M),b=Math.hypot(C,v);if(b<n&&b>1e-4){const I=n-b;i+=C/b*I,r+=v/b*I,o=Math.max(o,I)}}}return o>0?[i,r,o]:null}}const Ys=[0,11,19,27,35,44],s1=11.5,r1=.7;class o1{constructor(t,e,n,i){this.G=t,this.R=e,this.walls=n,this.x=0,this.z=0,this.y=0,this.vy=0,this.yaw=0,this.vx=0,this.vz=0,this.yawRate=0,this.steer=0,this.rpm=900,this.gear=1,this.slip=0,this.pitch=0,this.roll=0,this.airborne=!1,this.vmax=39,this.damage=0,this.lastHit=0,this.inWater=0,this.broken=!1,this.wet=0,this.rx=0,this.rz=0,this.ry=0,this.ryaw=0,this.rpitch=0,this.rroll=0,this.pv={x:0,z:0,y:0,yaw:0,pitch:0,roll:0},this.thr=0,this.brk=0,this.gripK=7.5,this.stopT=0,this.brakedIn=!1,this.slide=0,this.aLong=0,this.offroad=0,this.offT=0,this.bodyP=0,this.bodyR=0,this.bodyPv=0,this.bodyRv=0,this.rumble=0,this.shell=new Ce,this.safe={x:0,z:0,yaw:0},this.safeT=0,this.obj=new Ce,this.wheels=[],this.spin=0,this.onHit=null,this.onSplash=null,this.extraGround=null,this.body=new Nt(Ic("#1b4f8f",1),$u()),this.body.castShadow=!0,this.obj.add(this.shell),this.shell.add(this.body);const r=jc(1),o=n1();for(const[a,c]of[[-.8,Me.wheelZ],[Me.wheelX,Me.wheelZ],[-.8,-1.36],[Me.wheelX,-1.36]]){const h=new Nt(r,o);h.position.set(a,Me.wheelR,c),h.castShadow=!0,this.obj.add(h),this.wheels.push(h)}if(this.headMat=new ke({color:"#fff6dc"}),this.brakeMat=new ke({color:"#5a0d0d"}),this.shell.add(new Nt(bo(!0),this.headMat),new Nt(bo(!1),this.brakeMat)),i){const a=new fx(16773328,0,70,.55,.5,1.2);a.position.set(0,.9,2),a.target.position.set(0,0,20),this.obj.add(a,a.target),this.headlight=a}else this.headlight=null;this.poolMat=new ke({map:Io(!1),transparent:!0,blending:_s,depthWrite:!1,opacity:0,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12}),this.pool=new Nt(new Ze(9,20).rotateX(-Math.PI/2).translate(0,0,13),this.poolMat),this.pool.renderOrder=4,this.pool.frustumCulled=!1}get groundFx(){return this.pool}get speed(){return Math.hypot(this.vx,this.vz)}get fwd(){return[Math.sin(this.yaw),Math.cos(this.yaw)]}get vLong(){const[t,e]=this.fwd;return this.vx*t+this.vz*e}place(t,e,n,i){this.x=t,this.z=e,this.yaw=n,this.vx=this.vz=this.vy=0,this.yawRate=0,this.y=this.groundY(t,e,i??this.G.H(t,e)+2),this.inWater=0,this.airborne=!1,this.safe={x:t,z:e,yaw:n},this.pv={x:t,z:e,y:this.y,yaw:n,pitch:this.pitch,roll:this.roll},this.interp(1)}pose(t,e,n,i,r=0,o=0){this.x=t,this.y=e,this.z=n,this.yaw=i,this.vx=Math.sin(i)*r,this.vz=Math.cos(i)*r,this.vy=0,this.yawRate=0,this.pitch=this.roll=0,this.slip=0,this.rpm=900+r*90,this.gear=1,this.airborne=!1,this.inWater=0,this.offroad=0,this.aLong=0,this.steer=0,this.spin+=r*o/Me.wheelR;const a=this.pv;a.x=t,a.y=e,a.z=n,a.yaw=i,a.pitch=0,a.roll=0,this.interp(1)}interp(t){const e=this.pv;this.rx=e.x+(this.x-e.x)*t,this.rz=e.z+(this.z-e.z)*t,this.ry=e.y+(this.y-e.y)*t;let n=this.yaw-e.yaw;n=Math.atan2(Math.sin(n),Math.cos(n)),this.ryaw=e.yaw+n*t,this.rpitch=e.pitch+(this.pitch-e.pitch)*t,this.rroll=e.roll+(this.roll-e.roll)*t}get rfwd(){return[Math.sin(this.ryaw),Math.cos(this.ryaw)]}resetToRoad(){const t=this.R.nearest(this.safe.x,this.safe.z,80,e=>e.code<=7);if(t){const e=Math.atan2(t.dx,t.dz);this.place(t.px,t.pz,this.vLong<0?e+Math.PI:e,t.w.ys?t.y+.5:void 0)}else this.place(this.safe.x,this.safe.z,this.safe.yaw)}groundY(t,e,n){let i=this.G.H(t,e);this.extraGround&&i<4&&(i=Math.max(i,this.extraGround(t,e)));const r=this.R.deckAt(t,e,n);return r!==null&&r>i-.5?r+.05:i}step(t,e,n,i=[]){{const tt=this.pv;tt.x=this.x,tt.z=this.z,tt.y=this.y,tt.yaw=this.yaw,tt.pitch=this.pitch,tt.roll=this.roll}const[r,o]=this.fwd,a=-o,c=r;let h=this.vx*r+this.vz*o,l=this.vx*a+this.vz*c;const f=Math.abs(h),d=(1-.22*this.wet)*(1-.35*this.offroad),u=.6/(1+f/13);this.steer+=(e.steer*u-this.steer)*Math.min(1,t*(12-Math.min(6,f/6)));const A=this.broken?0:e.throttle,g=this.damage/100;this.thr+=(A-this.thr)*Math.min(1,t*(A>this.thr?7:14)),this.brk+=(e.brake-this.brk)*Math.min(1,t*(e.brake>this.brk?12:16));const p=!this.airborne;let m=0;if(p){const tt=this.thr,xt=this.brk;e.brake>0&&h>1.5?this.brakedIn=!0:e.brake===0&&(this.brakedIn=!1,this.stopT=0),tt>.02&&(h<-.5?m+=14*tt:m+=(8.2*Math.pow(Math.max(0,1-h/(this.vmax*(1-.3*g))),.75)+(h<6?2.2*(1-h/6):0))*tt*(.8+.2*d)*(1-.3*g)),xt>.02&&(h>.5?m-=12.5*xt*(.72+.28*d):e.throttle===0&&(this.brakedIn?(this.stopT+=t,h*=Math.max(0,1-t*10),this.stopT>.4&&(this.brakedIn=!1)):m-=5*xt*(h>-8.5?1:0))),e.handbrake&&Math.abs(h)>.2&&(m-=Math.sign(h)*4.5),m-=Math.sign(h)*(.25+.0012*h*h+(tt<.05?.75+.02*f:0))*(Math.abs(h)>.05?1:0),e.throttle===0&&e.brake===0&&Math.abs(h)<.5&&(h*=Math.max(0,1-t*4)),m-=9.81*Math.sin(this.pitch)*.9,m-=Math.sign(h)*this.offroad*(1+.02*h*h)*(Math.abs(h)>.3?1:0),m-=Math.sign(h)*this.slide*2.2}if(h+=m*t,this.aLong+=(m-this.aLong)*Math.min(1,t*6),this.offT-=t,this.offT<=0){this.offT=.05;const tt=this.R.nearest(this.x,this.z,16,void 0,this.y),xt=!!tt&&tt.d<this.R.halfAt(tt.w,tt.k,tt.t)+2.6;this.offroad+=((xt?0:1)-this.offroad)*.25}const x=(p?e.handbrake?1.3:7.5-Math.min(3,f/12):.2)*(.6+.4*d);this.gripK+=(x-this.gripK)*Math.min(1,t*(x<this.gripK?20:3.2));const E=l;l*=Math.exp(-this.gripK*t);let C=h*Math.tan(this.steer)/2.6;e.handbrake&&(C*=1.45);const v=s1*d*(e.handbrake?1.9:1)/Math.max(3,f),b=Math.abs(C)/v;let I=0;b>1&&p&&(I=Math.min(1,(b-1)*1.2),C=Math.sign(C)*v*(1+.12*Math.min(1,b-1)),l-=Math.sign(C)*I*h*.5*t),this.slide+=(I-this.slide)*Math.min(1,t*8),this.slip=Math.abs(E)+this.slide*Math.min(5,f*.3)+(this.brk>.5&&f>8&&h>0?f*.15:0)+(e.handbrake&&f>4?4:0),p||(C=this.yawRate),this.yawRate+=(C-this.yawRate)*Math.min(1,t*(e.handbrake?4:10));const _=this.yaw-this.yawRate*t*(p?r1:1);this.yaw-=this.yawRate*t;{const tt=Math.sin(_),xt=Math.cos(_);this.vx=tt*h-xt*l,this.vz=xt*h+tt*l}const[y,T]=this.fwd,S=-T,w=y;this.x+=this.vx*t,this.z+=this.vz*t;let F=0,N=!1;for(const tt of[1.35,0,-1.35]){const xt=this.x+y*tt,Mt=this.z+T*tt,Dt=this.walls.push(xt,Mt,1);if(Dt){this.x+=Dt[0],this.z+=Dt[1];const $=Math.hypot(Dt[0],Dt[1])||1,lt=Dt[0]/$,L=Dt[1]/$,yt=this.vx*lt+this.vz*L;yt<0&&(this.vx-=yt*lt*1.12,this.vz-=yt*L*1.12,F=Math.max(F,-yt)),N=!0,tt!==0&&(this.yaw-=Math.sign(tt)*(Dt[0]*S+Dt[1]*w)*.3)}}if(N){const tt=Math.exp(-t*.5);this.vx*=tt,this.vz*=tt;const xt=Math.hypot(this.vx,this.vz);if(xt>2&&this.vx*y+this.vz*T>0){let Mt=Math.atan2(this.vx,this.vz)-this.yaw;Mt=Math.atan2(Math.sin(Mt),Math.cos(Mt)),Math.abs(Mt)<1.1&&(this.yaw+=Mt*Math.min(1,t*5)*Math.min(1,xt/8))}}for(const tt of n){const xt=this.x-tt.x,Mt=this.z-tt.z,Dt=Math.hypot(xt,Mt),$=2+tt.r;if(Dt<$&&Dt>.001){const lt=xt/Dt,L=Mt/Dt,yt=$-Dt;this.x+=lt*yt*.7,this.z+=L*yt*.7;const at=(this.vx-tt.vx)*lt+(this.vz-tt.vz)*L;at<0&&(this.vx-=at*lt*.9,this.vz-=at*L*.9,F=Math.max(F,-at),tt.hit?.(-at))}}for(const tt of i)for(const xt of[1.35,0,-1.35]){const Mt=this.x+y*xt-tt.x,Dt=this.z+T*xt-tt.z,$=Math.hypot(Mt,Dt),lt=.95+tt.r;if($>=lt||$<.001)continue;const L=Math.hypot(this.vx,this.vz);if(!tt.solid&&L>1.5){tt.hit?.(this.vx/L,this.vz/L,L);const kt=1-tt.slow;this.vx*=kt,this.vz*=kt,this.damage=Math.min(100,this.damage+tt.dmg*Math.min(1.5,L/12)),this.onHit?.(Math.min(.7,.15+L/40));break}const yt=Mt/$,at=Dt/$,It=lt-$;this.x+=yt*It,this.z+=at*It;const mt=this.vx*yt+this.vz*at;mt<0&&(this.vx-=mt*yt*1.2,this.vz-=mt*at*1.2,F=Math.max(F,-mt*1.25)),xt!==0&&(this.yaw-=Math.sign(xt)*(yt*It*S+at*It*w)*.3)}F>2.5&&performance.now()-this.lastHit>250&&(this.lastHit=performance.now(),this.damage=Math.min(100,this.damage+F*.8),this.onHit?.(Math.min(1,F/15)));const U=this.groundY(this.x,this.z,this.y);this.vy-=9.81*t,this.y+=this.vy*t,this.y<=U?(this.airborne&&this.vy<-6&&this.onHit?.(Math.min(1,-this.vy/20)),this.y=U,this.vy=0,this.airborne=!1):this.y>U+.35&&(this.airborne=!0);const k=this.groundY(this.x+y*1.35,this.z+T*1.35,this.y),Q=this.groundY(this.x-y*1.35,this.z-T*1.35,this.y),q=this.groundY(this.x+S*.85,this.z+w*.85,this.y),j=this.groundY(this.x-S*.85,this.z-w*.85,this.y),Z=Math.atan2(k-Q,2.7),J=Math.atan2(q-j,1.7);this.airborne||(this.pitch+=(Z-this.pitch)*Math.min(1,t*12),this.roll+=(J-this.roll)*Math.min(1,t*12)),this.G.kindAt(this.x,this.z)===1&&this.y<.6?(this.inWater+=t,this.vx*=1-t*3,this.vz*=1-t*3,this.inWater>0&&this.inWater-t<=0&&this.onSplash?.(),this.inWater>1.6&&this.resetToRoad()):(this.inWater=0,this.safeT+=t,this.safeT>1&&!this.airborne&&(this.safeT=0,this.R.nearest(this.x,this.z,6,void 0,this.y)&&(this.safe={x:this.x,z:this.z,yaw:this.yaw})));const V=Math.abs(h);for(;this.gear<Ys.length-1&&V>Ys[this.gear]*.93;)this.gear++;for(;this.gear>1&&V<Ys[this.gear-1]*.62;)this.gear--;const st=Ys[this.gear-1]*.5,ut=Ys[this.gear],ht=h<-.3?900+V*260:850+Math.max(0,(V-st)/(ut-st))*5200+e.throttle*(this.gear===1&&V<3?1800:300);this.rpm+=(Math.min(6800,ht)-this.rpm)*Math.min(1,t*8),this.spin+=h*t/Me.wheelR}sync(t,e,n=1/60){this.obj.position.set(this.rx,this.ry,this.rz),this.obj.rotation.set(0,0,0),this.obj.rotateY(this.ryaw),this.obj.rotateX(-this.rpitch),this.obj.rotateZ(-this.rroll);const i=rn.clamp(-this.aLong*.0045,-.05,.06),r=rn.clamp(-this.yawRate*this.vLong*.011,-.075,.075),o=90,a=11,c=Math.min(n,1/30);this.bodyPv+=((i-this.bodyP)*o-this.bodyPv*a)*c,this.bodyP+=this.bodyPv*c,this.bodyRv+=((r-this.bodyR)*o-this.bodyRv*a)*c,this.bodyR+=this.bodyRv*c,this.rumble+=n*(8+this.speed*2.2);const h=this.offroad*Math.min(1,this.speed/8)*(this.airborne?0:1);this.shell.rotation.set(this.bodyP+Math.sin(this.rumble*1.7)*.008*h,0,this.bodyR+Math.sin(this.rumble*2.3)*.012*h),this.shell.position.y=Math.abs(Math.sin(this.rumble))*.035*h-Math.abs(this.bodyP)*.25,this.wheels.forEach((d,u)=>{d.rotation.set(this.spin,u<2?-this.steer:0,0,"YXZ")}),this.brakeMat.color.set(t.brake>0&&this.vLong>.3?"#ff2a1a":e>.3?"#b3160f":"#7a1210"),this.headMat.color.set(e>.3?"#ffffff":"#dfe3e6"),this.headlight&&(this.headlight.intensity=e*60),this.poolMat.opacity=e*(this.headlight?.25:.55),this.pool.visible=e>.05;const[l,f]=this.rfwd;this.pool.position.set(this.rx,this.G.H(this.rx+l*12,this.rz+f*12)+.3,this.rz),this.pool.rotation.set(0,this.ryaw,0)}}const Pa=s=>s<=4||s===9,Tl=13,Rl=11,Ua=3,Dl=1.5;class a1{constructor(t,e,n){this.R=t,this.G=e,this.list=[],this.byNode=new Map,this.t=0,this.shown=[],this.last=new At(1e9,1e9),this.redState=new Map,this.onRedRun=null;for(const r of t.nodes){const o=r.ways.filter(u=>Uu.has(t.ways[u.w].code)&&t.ways[u.w].code!==7);if(o.length<3||!o.some(u=>Pa(t.ways[u.w].code)))continue;const a=o.map(u=>{const A=t.ways[u.w],[g,p]=t.dirAt(A,u.end);return{w:u.w,end:u.end,dx:g,dz:p,hw:A.width/2,phase:0}}),c=a.reduce((u,A)=>{const g=t.ways[u.w],p=t.ways[A.w],m=g.code===9?3.5:g.code,x=p.code===9?3.5:p.code;return x<m||x===m&&p.width>g.width?A:u}),h=Math.atan2(c.dz,c.dx);let l=0;for(const u of a){let A=Math.abs(((Math.atan2(u.dz,u.dx)-h)%Math.PI+Math.PI)%Math.PI);A=Math.min(A,Math.PI-A),u.phase=A<.7?0:1,l+=u.phase}if(l===0||l===a.length||!a.some(u=>u.phase===0&&Pa(t.ways[u.w].code))||!a.some(u=>u.phase===1&&Pa(t.ways[u.w].code)))continue;const f=Math.max(...a.map(u=>u.hw))+4,d={node:r,ap:a,stop:f,off:r.id*7.31%30,cycle:Tl+Rl+2*(Ua+Dl)};this.list.push(d),this.byNode.set(r.id,d)}{const r=new Map,o=(c,h)=>`${Math.floor(c/40)},${Math.floor(h/40)}`;for(const c of this.list){const h=o(c.node.x,c.node.z);let l=r.get(h);l||r.set(h,l=[]),l.push(c)}const a=new Set;for(const c of this.list){if(a.has(c))continue;const h=[c],l=[c];for(a.add(c);l.length;){const g=l.pop(),p=Math.floor(g.node.x/40),m=Math.floor(g.node.z/40);for(let x=p-1;x<=p+1;x++)for(let E=m-1;E<=m+1;E++)for(const M of r.get(`${x},${E}`)||[])!a.has(M)&&Math.hypot(M.node.x-g.node.x,M.node.z-g.node.z)<32&&(a.add(M),h.push(M),l.push(M))}if(h.length<2)continue;let f=c.ap[0],d=99,u=0;for(const g of h)for(const p of g.ap){const m=t.ways[p.w],x=m.code===9?3.5:m.code;(x<d||x===d&&m.width>u)&&(d=x,u=m.width,f=p)}const A=Math.atan2(f.dz,f.dx);for(const g of h){g.off=c.off;const p=g.ap.map(m=>{let x=Math.abs(((Math.atan2(m.dz,m.dx)-A)%Math.PI+Math.PI)%Math.PI);return x=Math.min(x,Math.PI-x),x<.7?0:1});p.some(m=>m===0)&&p.some(m=>m===1)&&g.ap.forEach((m,x)=>m.phase=p[x])}}}const i=new pe({color:"#30343a"});this.poles=new fe(new ee(.08,.1,3.4,6).translate(0,1.7,0),i,600),this.heads=new fe(new te(.34,1,.26).translate(0,3.6,0),i,600),this.lamps=new fe(new we(.11,8,6),new ke({color:16777215}),1800),this.stripes=new fe(new te(1,.03,1),new pe({color:"#ecebe4",polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-8}),4e3);for(const r of[this.poles,this.heads,this.lamps,this.stripes])r.count=0,r.frustumCulled=!1,n.add(r);this.poles.castShadow=this.heads.castShadow=!0,this.stripes.receiveShadow=!0}state(t,e){const n=this.byNode.get(t);if(!n)return"g";const i=n.ap.find(r=>r.w===e);return i?this.phaseLight(n,i.phase):"g"}stateDir(t,e,n){const i=this.byNode.get(t);if(!i)return"g";let r=i.ap[0],o=1e9;for(const a of i.ap){const c=a.dx*e+a.dz*n;c<o&&(o=c,r=a)}return this.phaseLight(i,r.phase)}stopDist(t){return this.byNode.get(t)?.stop??0}phaseLight(t,e){const n=(this.t+t.off)%t.cycle,i=Tl,r=i+Ua,o=r+Dl,a=o+Rl,c=a+Ua;return e===0?n<i?"g":n<r?"y":"r":n>=o&&n<a?"g":n>=a&&n<c?"y":"r"}rebuild(t,e){this.shown=[];let n=0,i=0;const r=new $t,o=new je,a=new P(1,1,1),c=new P,h=new P(0,1,0);for(const l of this.list)if(!(Math.hypot(l.node.x-t,l.node.z-e)>420))for(const f of l.ap){if(n>=600)break;const d=this.R.ways[f.w];if(d.oneway&&f.end===0)continue;const u=f.dz,A=-f.dx,g=l.node.x+f.dx*(l.stop-1)+u*(f.hw+1.1),p=l.node.z+f.dz*(l.stop-1)+A*(f.hw+1.1),m=this.G.H(g,p),x=Math.atan2(f.dx,f.dz);o.setFromAxisAngle(h,x),c.set(g,m,p),r.compose(c,o,a),this.poles.setMatrixAt(n,r),this.heads.setMatrixAt(n,r),this.shown.push({s:l,a:f,i:n}),n++;const E=l.node.x+f.dx*l.stop,M=l.node.z+f.dz*l.stop;d.oneway&&f.hw;const C=d.oneway?d.width:f.hw,v=d.oneway?0:f.hw/2,b=E+u*v,I=M+A*v;o.setFromAxisAngle(h,x),c.set(b,this.G.H(b,I)+.08,I),a.set(C-.3,1,.4),r.compose(c,o,a),i<4e3&&this.stripes.setMatrixAt(i++,r);for(let _=-f.hw+.5;_<f.hw-.3&&i<4e3;_+=1){const y=l.node.x+f.dx*(l.stop-2.2)+u*_,T=l.node.z+f.dz*(l.stop-2.2)+A*_;c.set(y,this.G.H(y,T)+.08,T),a.set(.5,1,2.6),r.compose(c,o,a),this.stripes.setMatrixAt(i++,r)}a.set(1,1,1)}this.poles.count=this.heads.count=n,this.lamps.count=n*3,this.stripes.count=i,this.poles.instanceMatrix.needsUpdate=this.heads.instanceMatrix.needsUpdate=this.stripes.instanceMatrix.needsUpdate=!0}update(t,e){this.t+=t,this.last.distanceTo(new At(e.x,e.z))>80&&(this.last.set(e.x,e.z),this.rebuild(e.x,e.z));const n=new $t,i=new je,r=new P(1,1,1),o=new P,a=new P(0,1,0),c=new Y,h=new Y("#2a2a2a"),l={r:new Y("#ff3020"),y:new Y("#ffb000"),g:new Y("#30e070")};for(const{s:d,a:u,i:A}of this.shown){const g=this.phaseLight(d,u.phase),p=u.dz,m=-u.dx,x=d.node.x+u.dx*(d.stop-1)+p*(u.hw+1.1),E=d.node.z+u.dz*(d.stop-1)+m*(u.hw+1.1),M=this.G.H(x,E);i.setFromAxisAngle(a,Math.atan2(u.dx,u.dz)),["r","y","g"].forEach((C,v)=>{o.set(x+u.dx*.14,M+3.95-v*.33,E+u.dz*.14),n.compose(o,i,r),this.lamps.setMatrixAt(A*3+v,n),this.lamps.setColorAt(A*3+v,g===C?c.copy(l[C]).multiplyScalar(2.2):h)})}this.lamps.instanceMatrix.needsUpdate=!0,this.lamps.instanceColor&&(this.lamps.instanceColor.needsUpdate=!0);const f=this.R.nearest(e.x,e.z,10,void 0,e.y);for(const d of this.list){const u=Math.hypot(d.node.x-e.x,d.node.z-e.z);if(u>40){this.redState.delete(d.node.id);continue}const A=this.redState.get(d.node.id)||{inside:!1,light:"g"},g=u<d.stop-1.5;if(!g&&f&&(f.w.a===d.node.id||f.w.b===d.node.id)&&(A.light=this.state(d.node.id,f.w.i)),g&&!A.inside&&A.light==="r"&&e.vLong>3){const p=[(d.node.x-e.x)/(u||1),(d.node.z-e.z)/(u||1)];p[0]*e.fwd[0]+p[1]*e.fwd[1]>.3&&this.onRedRun?.()}A.inside=g,this.redState.set(d.node.id,A)}}}const pn=new Y(1,1,1),Mr=new Y("#0d1218"),gn=new Y("#131416"),mr=new Y("#fff1c8"),gr=new Y("#c8160c"),tf=new Y("#ffa726"),Ll=new Y("#dfdfda"),Bo=new Y("#ebe9e2"),$r=(s,t,e,n)=>Math.abs(s-n.r)<.004&&Math.abs(t-n.g)<.004&&Math.abs(e-n.b)<.004;function Vn(s){const t=ae(s.map(r=>{const o=r.index?r.toNonIndexed():r;return o.deleteAttribute("uv"),o})),e=t.attributes.color,n=e.count,i=new Float32Array(n*2);for(let r=0;r<n;r++){const o=e.getX(r),a=e.getY(r),c=e.getZ(r);i[2*r]=$r(o,a,c,pn)?1:0,i[2*r+1]=$r(o,a,c,mr)||$r(o,a,c,gr)||$r(o,a,c,tf)?1:0}return t.setAttribute("aFx",new oe(i,2)),t}function Zc(s){return s.onBeforeCompile=t=>{t.uniforms.uNight=Kc,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute vec2 aFx; varying float vGlow;`).replace("#include <color_vertex>",`vColor = color;
#ifdef USE_INSTANCING_COLOR
 vColor *= mix(vec3(1.0), instanceColor.xyz, aFx.x);
#endif
 vGlow = aFx.y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow; uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * (0.5 + 1.8 * uNight);`)},s}const ef=()=>Zc(new pr({vertexColors:!0,metalness:.3,roughness:.42,envMapIntensity:.8})),Oo=(s,t,e)=>s.flatMap(n=>(t?[-t,t]:[0]).map(i=>{const r=e/Me.wheelR;return jc(0).scale(t?r:r*.6,r,r).translate(i,e,n)})),$c=(s,t,e,n,i)=>[-1,1].flatMap(r=>[Ot(.3,.13,.05,r*s,t,n,mr),Ot(.13,.26,.05,r*(s+.08),e,i,gr)]);function Go(s,t,e,n,i,r,o,a,c=.08,h=-s,l=s){const f=[];for(let p=0;p<i;p++){const m=h+(l-h)*p/(i-1),x=Math.abs(m-(h+l)/2)/((l-h)/2);f.push({z:m,w:t*(1-c*So(.86,1,x)),y0:e,y1:uo(n,m),n:r,taper:.04})}const d=(l-h)/(i-1),u=a.glassFrom??h+d,A=a.glassTo??l-d,g=a.every??3;return Cc(f,16,(p,m,x)=>x<e+.16?gn:a.roof&&x>o[1]+.3?a.roof:x>o[0]&&x<o[1]&&p>u&&p<A?Math.floor((p-h)/d+.01)%g===0?a.low??pn:Mr:a.stripe&&x>a.stripe[0]&&x<a.stripe[1]?a.stripe[2]:a.low??pn,!1)}function c1(){const s=[Go(2.6,.95,.36,[[-2.6,1.98],[-2.45,2.1],[1.2,2.1],[1.8,1.72],[2.25,1.14],[2.6,.98]],16,6,[1.24,1.8],{glassFrom:-2.2,glassTo:2,every:4})];return s.push(Ot(1.72,1.5,.04,0,1.25,-2.58,pn),Ot(1.5,.5,.04,0,1.55,-2.6,Mr),Ot(1.6,.5,.04,0,.66,2.585,pn),Ot(1.7,.16,.1,0,.44,2.6,gn),Ot(1.7,.16,.1,0,.44,-2.6,gn)),s.push(...$c(.62,.84,1,2.61,-2.61),...Oo([1.62,-1.62],.84,.36)),Vn(s)}function h1(){const t=[Go(5.75,1.26,.42,[[-5.75,3.05],[5.75,3.05]],24,10,[1.45,2.5],{roof:Ll,every:3},.02)];for(const e of[-1,1])t.push(Ot(2.44,1.05,.05,0,.98,e*5.75,pn),Ot(2.36,1.1,.05,0,2.05,e*(5.75+.005),Mr),Ot(2.44,.42,.05,0,2.82,e*5.75,Ll));t.push(Ot(1.5,.26,.04,0,2.8,5.75+.04,tf),Ot(2.5,.2,.12,0,.5,5.75,gn),Ot(2.5,.2,.12,0,.5,-5.75,gn));for(const e of[3.3,-.4])t.push(Ot(.03,1.9,1.2,1.262,1.42,e,gn));return t.push(...$c(.9,.82,1.05,5.75+.04,-5.75-.04),...Oo([3.7,-3.3],1.06,.5)),Vn(t)}function l1(){const s=new Y("#4f6f86"),t=[Go(0,.95,.4,[[.75,1.98],[.9,2.08],[1.75,2.08],[2.2,1.55],[2.55,1.2],[2.75,1.02]],9,6,[1.3,1.82],{glassFrom:.9,glassTo:2.3,every:9},.06,.75,2.75)];t.push(Ot(1.78,1.5,.04,0,1.3,.76,pn),Ot(1.6,.46,.04,0,.66,2.74,pn),Ot(1.7,.16,.1,0,.44,2.75,gn)),t.push(Ot(1.5,.22,3.6,0,.6,-1,gn),Ot(1.92,.08,3.5,0,.78,-1,gn));for(const e of[-1,1])t.push(Ot(.06,.42,3.5,e*.95,1.03,-1,pn));return t.push(Ot(1.92,.42,.06,0,1.03,-2.74,pn),Ot(1.92,.6,.06,0,1.12,.72,pn)),t.push(Ot(1.74,.62,2.9,0,1.22,-1.15,s),Ot(1.5,.2,2.7,0,1.62,-1.15,s)),t.push(...$c(.62,.84,.92,2.76,-2.78),...Oo([1.8,-1.75],.84,.38)),Vn(t)}function u1(){const s=new Y("#2d3036"),t=new Y("#2b3550"),e=new Y("#d8a784"),n=(r,o,a,c,h)=>me(new we(r,8,6).translate(o,a,c),h),i=[...Oo([.62,-.62],0,.24)];i.push(Ot(.26,.2,1,0,.42,-.02,gn),Ot(.34,.5,.07,0,.66,.46,Bo),Ot(.3,.3,.6,0,.5,-.4,Bo),Ot(.3,.07,.62,0,.7,-.28,gn)),i.push(Ot(.6,.035,.035,0,1,.44,gn),Ot(.05,.36,.05,0,.84,.46,gn),Ot(.14,.1,.05,0,.9,.52,mr),Ot(.12,.06,.04,0,.62,-.72,gr)),i.push(Ot(.46,.42,.42,0,.98,-.66,pn)),i.push(Ot(.34,.16,.46,0,.8,-.02,t),Ot(.12,.4,.14,-.17,.56,.16,t),Ot(.12,.4,.14,.17,.56,.16,t)),i.push(me(new te(.38,.54,.22).rotateX(.22).translate(0,1.13,-.08),s));for(const r of[-1,1])i.push(me(new te(.1,.1,.5).rotateX(.35).translate(r*.24,1.15,.2),s),n(.05,r*.27,1.03,.43,e));return i.push(n(.135,0,1.56,.02,pn),Ot(.2,.07,.03,0,1.56,.14,Mr)),Vn(i)}function f1(){const t=new Y("#c23a2c"),e=new Y("#8f959c"),n=[Go(4.7,1.22,.32,[[-4.7,3.1],[-4.7+.5,3.3],[4.7-.5,3.3],[4.7,3.1]],20,9,[1.4,2.6],{low:Bo,roof:e,stripe:[1.02,1.4,t],every:4},.16)];for(const i of[-1,1])n.push(Ot(2,2.7,.05,0,1.7,i*(4.7-.01),Mr),Ot(2.05,.5,.06,0,.6,i*4.7,Bo),Ot(.3,.12,.05,-.7,.86,i*(4.7+.03),i>0?mr:gr),Ot(.3,.12,.05,.7,.86,i*(4.7+.03),i>0?mr:gr));return n.push(Ot(1.6,.25,2.2,0,3.4,0,e)),Vn(n)}const On=new Y(1,1,1),Hi=new Y("#d6a583"),th=new Y("#1c1c1e"),or=(s,t,e,n,i,r,o=0)=>me(new Vc(s,t,2,8).scale(e,1,n).translate(0,i,o),r),to={hip:.86,shoulder:1.4,shoulderX:.225,hipX:.085};function A1(s){const t=[];return s===0?t.push(or(.15,.34,1.22,.78,1.17,On)):s===1?t.push(or(.15,.44,1.12,.8,1.1,On)):t.push(me(new ee(.17,.25,1.1,10).scale(1,1,.8).translate(0,.9,0),On),or(.15,.1,1.15,.8,1.38,On)),t.push(me(new ee(.05,.055,.1,6).translate(0,1.51,0),Hi),me(new we(.112,10,8).scale(.95,1.08,1).translate(0,1.64,.005),Hi)),s===0?t.push(me(new we(.12,10,6,0,Math.PI*2,0,Math.PI*.52).translate(0,1.655,-.018),new Y("#2a1e16"))):s===1?t.push(me(new we(.125,10,6,0,Math.PI*2,0,Math.PI*.55).translate(0,1.655,-.02),new Y("#4a2f1c")),me(new we(.11,8,6).scale(1,1.5,.6).translate(0,1.52,-.08),new Y("#4a2f1c"))):t.push(me(new we(.128,10,8,0,Math.PI*2,0,Math.PI*.62).translate(0,1.65,-.02),new Y("#c9c2b4")),me(new we(.12,8,6).scale(1.05,1.2,.8).translate(0,1.5,-.04),new Y("#c9c2b4"))),Vn(t)}function Pl(){return Vn([or(.048,.42,1,1,-.26,On),me(new we(.05,6,5).translate(0,-.56,0),Hi)])}function Ul(){return Vn([or(.07,.6,1,1,-.4,On),me(new te(.11,.08,.25).translate(0,-.82,.045),th)])}function nf(){const s=new Y("#30343c"),t=new Y("#2a1e16"),e=(i,r,o,a,c,h,l)=>me(new te(i,r,o).translate(a,c,h),l),n=[e(.36,.5,.2,0,.78,-.02,On),me(new we(.11,8,6).translate(0,1.17,0),Hi),me(new we(.118,8,5,0,Math.PI*2,0,Math.PI*.52).translate(0,1.185,-.015),t)];for(const i of[-1,1])n.push(e(.14,.13,.44,i*.1,.53,.2,s),e(.12,.46,.12,i*.1,.24,.4,s),e(.11,.07,.24,i*.1,.035,.45,th),me(new te(.09,.36,.1).rotateX(-.7).translate(i*.22,.78,.1),On),me(new we(.045,6,5).translate(i*.2,.62,.24),Hi));return Vn(n)}function eh(s,t){const e=new Y(t),n=s.attributes.color,i=s.attributes.aFx;for(let r=0;r<n.count;r++)i.getX(r)>.5&&n.setXYZ(r,e.r,e.g,e.b);return s.deleteAttribute("aFx"),s}function sf(s="#30343c"){const t=new Y(s),e=new Y("#2a1e16"),n=(r,o,a,c,h,l,f)=>me(new te(r,o,a).translate(c,h,l),f),i=[n(.38,.56,.21,0,1.17,0,On),me(new we(.11,8,6).translate(0,1.62,0),Hi),me(new we(.118,8,5,0,Math.PI*2,0,Math.PI*.52).translate(0,1.635,-.015),e)];for(const r of[-1,1])i.push(n(.15,.86,.16,r*.095,.47,0,t),n(.12,.07,.25,r*.095,.035,.05,th),me(new te(.1,.5,.11).rotateX(-.9).translate(r*.24,1.22,.2),On),me(new we(.048,6,5).translate(r*.24,1.07,.4),Hi));return Vn(i)}const Fl={1:16,2:13.5,3:11.5,4:10,5:10,6:8,7:5,9:9.5},fo=["#f4f4f2","#f4f4f2","#d0d2d4","#2a2c30","#1f3b70","#8a1c1c","#7d8a93","#4a5a3a","#c9b48a","#9a9ea3"],d1=[{len:4.4,r:1.3,sf:1,colors:fo},{len:11.5,r:2.6,sf:.85,colors:["#d8322a","#2f6db3","#e2b021","#2f9e97","#7a4fa3"]},{len:4.4,r:1.3,sf:1.05,colors:["#f2c200"]},{len:5.2,r:1.5,sf:.95,colors:["#f4f4f2","#e9e4d2","#2f6db3","#f4f4f2","#9aa0a6","#e2b021"]},{len:5.6,r:1.5,sf:.9,colors:["#f4f4f2","#f4f4f2","#2f5d9a","#b3261e","#d0d2d4"]},{len:1.9,r:.6,sf:1.15,colors:["#d8322a","#f2c200","#2f9e60","#f47b20","#f4f4f2"]}],Ql=["#2b3550","#30343c","#1e1e1e","#5a5146","#6b6f78","#3d4a5c","#7a6a55","#22303f"],Nl=["#2d4a7a","#7a2d2d","#3d3d3d","#d9d2c3","#5b7a3a","#a86b2d","#6b4a8a","#c94f3d","#1e1e1e","#8fa8c8","#e6e1d6"],kl=new $t().makeScale(0,0,0),p1=new Y(1.6,.12,.06),m1=new Y(.5,.03,.02),g1=s=>s.code>=2&&s.code<=7&&!s.bridge&&s.len>20;class x1{constructor(t,e,n,i,r,o,a=90){this.R=t,this.G=e,this.sig=n,this.nCar=r,this.nPed=o,this.nPark=a,this.cars=[],this.peds=[],this.kindMesh=[],this.pedBodies=[],this.pedLimbs=[],this.obstacles=[],this.hold=new Map,this.jn=new Map,this.blockers=[],this.px=0,this.pz=0,this.tmpM=new $t,this.q=new je,this.e=new Ve,this.P=new P,this.S=new P(1,1,1),this.onPedHit=null,this.pedD=new Map,this.catMesh=null,this.cats=[],this.catAt=[1e9,1e9],this.meowT=6,this.onMeow=null,this.parkMesh=null,this.parked=[],this.parkAt=[1e9,1e9],this.driveWays=t.ways.filter(u=>u.code!==8&&u.code!==7&&u.len>25),this.walkWays=t.ways.filter(u=>u.code>=2&&u.code<=7&&!u.bridge&&u.len>20),new pe({vertexColors:!0});const c=(u,A,g,p=1)=>u.flatMap(m=>[-A,A].map(x=>jc(0).scale(p,p,p).translate(x,g,m)));this.carMesh=new fe(ae([Ic("#ffffff",0),...c([Me.wheelZ,-1.36],Me.wheelX,Me.wheelR)]),$u(),r);const h=ef(),l=u=>Math.max(3,Math.ceil(r*u)+2),f=new fe(ae([Ic("#ffffff",0),Ot(.56,.15,.22,0,1.55,-.3,new Y("#fff6c8")),...c([Me.wheelZ,-1.36],Me.wheelX,Me.wheelR)]),this.carMesh.material,l(.3));this.kindMesh=[this.carMesh,new fe(h1(),h,l(.14)),f,new fe(c1(),h,l(.22)),new fe(l1(),h,l(.18)),new fe(u1(),h,l(.22))],this.headMesh=new fe(bo(!0),new ke({color:"#fff4d6"}),r+4),this.tailMesh=new fe(bo(!1),new ke({color:"#ffffff"}),r+4),this.beamMat=new ke({map:Io(!1),transparent:!0,opacity:0,blending:_s,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-12}),this.beamMesh=new fe(new Ze(5,11).rotateX(-Math.PI/2).translate(0,.14,7),this.beamMat,r+4),this.beamMesh.count=0,this.beamMesh.frustumCulled=!1,this.beamMesh.renderOrder=4,this.beamMesh.visible=!1,i.add(this.beamMesh);const d=Zc(new pe({vertexColors:!0}));this.pedBodies=[0,1,2].map(u=>new fe(A1(u),d,o)),this.pedLimbs=[Pl(),Pl(),Ul(),Ul()].map(u=>new fe(u,d,o));for(const u of[...this.kindMesh,this.headMesh,this.tailMesh,...this.pedBodies,...this.pedLimbs])u.count=0,u.frustumCulled=!1,u.castShadow=u!==this.headMesh&&u!==this.tailMesh,i.add(u)}rank(t){return t===9?3.5:t}junc(t){let e=this.jn.get(t);if(!e){let n=0,i=99,r=0;const o=[];for(const c of this.R.nodes[t].ways){const h=this.R.ways[c.w];if(h.code===7||h.code===8)continue;n++;const l=this.rank(h.code);l<i&&(i=l,o.length=0),l===i&&o.push(this.R.dirAt(h,c.end)),r=Math.max(r,l)}const a=o.length===1||o.length===2&&o[0][0]*o[1][0]+o[0][1]*o[1][1]<-.5;this.jn.set(t,e={n,top:i,pri:r>i&&a})}return e}rnd(t){return t[Math.floor(Math.random()*t.length)]}pose(t,e,n,i){const r=n===1?e:t.len-e,o=t.cum;let a=0,c=0,h=o.length-1;for(;c<h;){const b=c+h+1>>1;o[b]<=r?c=b:h=b-1}a=Math.min(c,o.length-2);const l=Math.max(0,Math.min(1,(r-o[a])/(o[a+1]-o[a]||1))),f=t.pts[2*a],d=t.pts[2*a+1],u=t.pts[2*a+2],A=t.pts[2*a+3];let g=(u-f)*n,p=(A-d)*n;const m=Math.hypot(g,p)||1;g/=m,p/=m;const x=-p,E=g;if(t.hw){const b=this.R.halfAt(t,a,l),I=t.width/2;i=Math.abs(i)<=I?i*(b/I):Math.sign(i)*Math.max(.3,b-.5)}const M=f+(u-f)*l+x*i,C=d+(A-d)*l+E*i,v=t.ys?this.R.yAt(t,a)*(1-l)+this.R.yAt(t,a+1)*l:this.G.H(M,C);return{x:M,y:v,z:C,dx:g,dz:p}}parkSides(t){return t.bridge||t.code<4||t.code>6||t.len<30?0:(t.oneway?t.width>=8:t.width>=10)?2:t.oneway&&t.width>=6?1:0}laneOff(t){const e=this.parkSides(t),n=t.width/2;if(e&&t.oneway)return e===2?0:-Math.max(0,Math.min(.6,n-2.4));const i=t.oneway?t.lanes>=2?(Math.random()<.5?-1:1)*t.width/4:0:Math.min(t.width/4,2.2)*(t.lanes>=4?1.4:1);return e?Math.min(i,n-3.2):i}spawnCar(t,e,n,i,r,o){for(let a=0;a<30;a++){const c=Math.random()*Math.PI*2,h=(o?30:120)+Math.pow(Math.random(),1.4)*(o?330:260),l=Math.random()<.65,f=this.R.nearest(e+Math.cos(c)*h,n+Math.sin(c)*h,70,C=>C.code!==8&&C.code!==7&&C.len>25&&(!l||C.code<=4));if(!f)continue;const d=Math.hypot(f.px-e,f.pz-n);if(d<(o?25:110)||d>420||!o&&((f.px-e)*i+(f.pz-n)*r)/d>.5&&d<250)continue;const u=f.w,A=u.oneway||Math.random()<.5?1:-1,g=u.cum[f.k]+(u.cum[f.k+1]-u.cum[f.k])*f.t,p=A===1?g:u.len-g;if(this.cars.some(C=>C.alive&&Math.abs(C.x-f.px)<11&&Math.abs(C.z-f.pz)<11&&(C.way!==u||C.dir===A)))continue;const m=Math.random();let x=m<.17?2:m<.27?3:m<.34?4:m<.45?5:m<.52?1:0;x===1&&u.code>3&&(x=0),x===4&&u.code>5&&(x=3);const E=d1[x],M=t||{};Object.assign(M,{way:u,dir:A,s:p,v:Fl[u.code]*.7,lane:this.laneOff(u)+(x===5?.5:0),kind:x,col:new Y(this.rnd(E.colors)),stun:0,honk:0,len:E.len,alive:!0,x:0,y:0,z:0,yaw:0,pitch:0,ox:0,oz:0,brk:0,pedWait:0,sf:(.85+Math.random()*.3)*E.sf,nx:null,left:!1,nd:1,yieldT:0,faceT:0,stuckT:0,roll:0,ghostT:0,atRed:!1});{const C=this.pose(u,p,A,M.lane);M.x=C.x,M.z=C.z,M.yaw=Math.atan2(C.dx,C.dz)}return M.ob={x:M.x,z:M.z,r:E.r,vx:0,vz:0,hit:()=>{M.stun=2.5,M.v=0}},M}return null}pickNext(t){const e=t.way,n=t.dir===1?e.b:e.a,r=this.R.nodes[n].ways.filter(d=>d.w!==e.i&&this.R.ways[d.w].code!==8&&this.R.ways[d.w].code!==7&&!(this.R.ways[d.w].oneway&&d.end===1));if(t.nx=null,t.left=!1,t.nd=1,!r.length)return;const[o,a]=(()=>{const d=this.pose(e,Math.max(0,e.len-3),t.dir,0);return[d.dx,d.dz]})();let c=r[0],h=-1e9,l=0,f=1;for(const d of r){const u=this.R.ways[d.w],A=d.end===0?1:-1,g=this.pose(u,Math.min(3,u.len*.5),A,0),p=g.dx*o+g.dz*a,m=p*.6+(5-Math.min(5,u.code))*.15+Math.random()*1.1;m>h&&(h=m,c=d,f=p,l=g.dx*-a+g.dz*o)}t.nx={w:c.w,end:c.end},t.left=l<-.45,t.nd=f}nextWay(t){const e=t.way;t.nx||this.pickNext(t);const n=t.nx;return t.nx=null,t.left=!1,t.nd=1,t.yieldT=0,n?(t.way=this.R.ways[n.w],t.dir=n.end===0?1:-1,t.s=0,t.lane=this.laneOff(t.way),!0):e.oneway||Math.hypot(t.x-this.px,t.z-this.pz)>70?!1:(t.dir=t.dir===1?-1:1,t.s=0,!0)}update(t,e,n){const i=e.x,r=e.z,[o,a]=e.fwd;for(this.px=i,this.pz=r;this.cars.length<this.nCar;){const A=this.spawnCar(null,i,r,o,a,!0);if(!A)break;this.cars.push(A)}for(const A of this.cars)if(!A.alive||Math.hypot(A.x-i,A.z-r)>520){const g=this.spawnCar(A,i,r,o,a,!1);A.alive=!!g}for(const[A,g]of this.hold)g.t-=t,g.age+=t,(g.t<=0||!g.a.alive)&&this.hold.delete(A);for(const A of this.cars){if(!A.alive)continue;const g=A.way;let p=(Fl[g.code]??9)*A.sf;A.stun>0&&(A.stun-=t,p=0);const m=g.len-A.s,x=A.dir===1?g.b:g.a,E=this.sig.stopDist(x);if(A.atRed=!1,E>0){const J=this.sig.state(x,g.i),rt=m-E;if(A.atRed=J!=="g"&&rt>-1&&rt<60,J!=="g"&&rt>-1&&!(J==="y"&&rt<A.v*.9))p=Math.min(p,Math.max(0,Math.sqrt(Math.max(0,2*3.5*(rt-1)))));else if(J==="g"&&rt>-1&&rt<16&&(!A.nx&&!A.left&&this.pickNext(A),A.left&&A.yieldT<7)){const V=this.pose(g,A.s,A.dir,0);let st=!1;for(const ut of this.cars){if(ut===A||!ut.alive||ut.way===g||(ut.dir===1?ut.way.b:ut.way.a)!==x)continue;const ht=ut.way.len-ut.s;if(!(ht>E+24||ut.v<1.2&&ht>E-1)&&Math.sin(ut.yaw)*V.dx+Math.cos(ut.yaw)*V.dz<-.6){st=!0;break}}if(!st&&e.speed>3){const ut=this.R.nodes[x],ht=ut.x-i,tt=ut.z-r,xt=Math.hypot(ht,tt);xt<E+30&&xt>2&&(e.vx*ht+e.vz*tt)/(xt*e.speed)>.8&&(e.vx*V.dx+e.vz*V.dz)/e.speed<-.6&&(st=!0)}st&&(p=Math.min(p,Math.max(0,Math.sqrt(Math.max(0,2*3.5*(rt-1))))),A.v<.5&&(A.yieldT+=t))}}else if(m<30){const J=this.junc(x);if(J.n>=3){const rt=this.hold.get(x),V=Math.max(0,Math.sqrt(Math.max(0,2*3.5*(m-7))));if(J.pri&&this.rank(g.code)===J.top)A.nx||this.pickNext(A),A.nd<.75&&m<18&&(p=Math.min(p,6.5)),rt&&rt.a!==A&&rt.in&&!rt.pri?p=Math.min(p,V):(!rt||!rt.pri||rt.a===A)&&this.hold.set(x,{a:A,t:2.5,pri:!0,in:m<7,age:rt&&rt.a===A?rt.age:0});else if(m<18){p=Math.min(p,6.5);const st=A.yieldT>9,ut=!!rt&&rt.a!==A&&rt.age>6;rt&&rt.a!==A&&!ut&&!(st&&!rt.in)?(p=Math.min(p,V),A.v<.5&&(A.yieldT+=t)):m<11&&this.hold.set(x,{a:A,t:5,pri:!1,in:m<7||st||ut||!!rt&&rt.a===A&&rt.in,age:rt&&rt.a===A?rt.age:0})}}}const M=this.pose(g,A.s,A.dir,A.lane);let C=1e9,v=!1;const b=(J,rt,V,st)=>{const ut=J-M.x,ht=rt-M.z,tt=ut*M.dx+ht*M.dz;if(tt<=0||tt>30)return;const xt=Math.abs(-ut*M.dz+ht*M.dx);if(!(xt>2.2)){if(st!==void 0&&Math.sin(st)*M.dx+Math.cos(st)*M.dz<-.5){if(xt>1.1)return;tt<14&&(v=!0)}C=Math.min(C,tt-V/2-A.len/2)}};A.ghostT>0?A.ghostT-=t:A.stuckT>30&&!A.atRed&&(A.ghostT=5,A.stuckT=0);const I=A.ghostT>0;if(!I)for(const J of this.cars)J!==A&&J.alive&&Math.abs(J.x-M.x)<32&&Math.abs(J.z-M.z)<32&&b(J.x,J.z,J.len,J.yaw);if(v&&A.v<.4?(A.faceT+=t,A.faceT>2.5&&(A.ghostT=4,A.faceT=0)):A.faceT=0,b(i,r,4.4),!I){for(let J=0;J<this.blockers.length;J+=4)if(Math.abs(this.blockers[J]-M.x)<34&&Math.abs(this.blockers[J+1]-M.z)<34){if(this.blockers[J+2]*M.dx+this.blockers[J+3]*M.dz<-.3)continue;b(this.blockers[J],this.blockers[J+1],9.6)}}if(A.pedWait<6){let J=!1;for(const rt of this.peds){if(!rt.alive||Math.abs(rt.x-M.x)>16||Math.abs(rt.z-M.z)>16)continue;const V=rt.x-M.x,st=rt.z-M.z,ut=V*M.dx+st*M.dz;ut<=A.len/2||ut>14+A.len/2||Math.abs(-V*M.dz+st*M.dx)>1.35||(C=Math.min(C,ut-A.len/2-.4),J=!0)}J&&A.v<.5?A.pedWait+=t:J||(A.pedWait=0)}else A.pedWait+=t,A.pedWait>9&&(A.pedWait=0);C<1e8&&(p=Math.min(p,Math.max(0,(C-3)*.9)),C<6&&Math.hypot(i-M.x,r-M.z)<9&&e.speed<1&&(A.honk+=t)),A.brk=p<A.v-.3||A.v<.3&&p<.3?1:Math.max(0,A.brk-t*4);const _=p>A.v?2.6:6;if(A.v+=Math.sign(p-A.v)*Math.min(Math.abs(p-A.v),_*t),A.s+=A.v*t,A.stuckT=A.v<.3&&!A.atRed?A.stuckT+t:A.v<.3?A.stuckT:0,A.stuckT>45&&Math.hypot(A.x-i,A.z-r)>90){A.alive=!1;continue}let y=!1;if(A.s>=g.len){const J=this.hold.get(x);J&&J.a===A&&(J.t=Math.min(J.t,J.pri?.7:1.6));const rt=A.s-g.len;if(!this.nextWay(A)){A.alive=!1;continue}A.s=rt,y=!0}const T=this.pose(A.way,A.s,A.dir,A.lane);y&&A.x!==0&&(A.ox=A.x+Math.sin(A.yaw)*A.v*t-T.x,A.oz=A.z+Math.cos(A.yaw)*A.v*t-T.z,Math.hypot(A.ox,A.oz)>9&&(A.ox=A.oz=0));const S=Math.exp(-t*Math.max(.8,A.v*.28));A.ox*=S,A.oz*=S;const w=T.x+A.ox,F=T.z+A.oz,N=w-A.x,U=F-A.z,k=Math.hypot(N,U);let q=(k>.02&&A.x!==0&&k<3?Math.atan2(N,U):Math.atan2(T.dx,T.dz))-A.yaw;q=Math.atan2(Math.sin(q),Math.cos(q)),A.yaw+=q*Math.min(1,t*7),A.ob.vx=N/Math.max(t,.001),A.ob.vz=U/Math.max(t,.001),A.x=w,A.z=F;const j=A.way.ys?T.y:this.G.H(T.x+T.dx*1.5,T.z+T.dz*1.5),Z=A.way.ys?T.y:this.G.H(T.x-T.dx*1.5,T.z-T.dz*1.5);if(A.y=A.way.ys?T.y+.05:(j+Z)/2,A.pitch=Math.atan2(j-Z,3),A.way.ys)A.roll=0;else{const J=this.G.H(T.x-T.dz*.8,T.z+T.dx*.8),rt=this.G.H(T.x+T.dz*.8,T.z-T.dx*.8);A.roll+=(Math.atan2(J-rt,1.6)-A.roll)*Math.min(1,t*8),A.y=Math.max(A.y,(J+rt)/2-.05)}A.ob.x=A.x,A.ob.z=A.z}this.obstacles=this.cars.filter(A=>A.alive&&Math.hypot(A.x-i,A.z-r)<30).map(A=>A.ob),this.updateParked(i,r);let c=0;const h=[0,0,0,0,0,0],l=this.tmpM,f=this.q,d=this.P,u=this.S;for(const A of this.cars){if(!A.alive)continue;this.e.set(-A.pitch,A.yaw,-A.roll,"YXZ"),f.setFromEuler(this.e),d.set(A.x,A.y,A.z),l.compose(d,f,u);const g=this.kindMesh[A.kind];h[A.kind]>=g.instanceMatrix.count||(g.setMatrixAt(h[A.kind],l),g.setColorAt(h[A.kind]++,A.col),c<this.beamMesh.instanceMatrix.count&&(this.beamMesh.setMatrixAt(c,l),A.kind===0||A.kind===2?(this.headMesh.setMatrixAt(c,l),this.tailMesh.setMatrixAt(c,l),this.tailMesh.setColorAt(c,A.brk>.3?p1:m1)):(this.headMesh.setMatrixAt(c,kl),this.tailMesh.setMatrixAt(c,kl)),c++))}this.kindMesh.forEach((A,g)=>{A.count=h[g],A.instanceMatrix.needsUpdate=!0,A.instanceColor&&(A.instanceColor.needsUpdate=!0)}),this.headMesh.count=this.tailMesh.count=this.beamMesh.count=c,this.beamMat.opacity=n*.3,this.beamMesh.visible=n>.05;for(const A of[this.headMesh,this.tailMesh,this.beamMesh])A.instanceMatrix.needsUpdate=!0;this.tailMesh.instanceColor&&(this.tailMesh.instanceColor.needsUpdate=!0),this.updatePeds(t,e)}near(t,e,n){for(const i of this.cars)if(i.alive&&Math.abs(i.x-t)<n&&Math.abs(i.z-e)<n)return!0;return!1}pedSide(t,e=1){if(t.code===7)return(Math.random()-.5)*t.width*.8;const n=t.width/2+.7+Math.random()*1.3;return t.oneway&&t.code<=5?n*e:n*(Math.random()<.5?-1:1)}spawnPed(t,e,n,i){for(let r=0;r<20;r++){const o=this.R.nearest(e+(Math.random()-.5)*360,n+(Math.random()-.5)*360,50,g1);if(!o)continue;const a=Math.hypot(o.px-e,o.pz-n);if(a<(i?12:80)||a>180)continue;const c=o.w,h=Math.random()<.5?1:-1,l=c.cum[o.k]+(c.cum[o.k+1]-c.cum[o.k])*o.t,f=t||{},d=Math.random()<.07;Object.assign(f,{way:c,dir:h,s:h===1?l:c.len-l,side:this.pedSide(c,h),v:1.05+Math.random()*.6,ex:0,ez:0,tx:0,tz:0,hold:0,ox:0,oz:0,nw:-1,ne:0,ns:0,cu:1,cx0:0,cz0:0,cd:1,chk:Math.random(),x:0,y:0,z:0,yaw:0,ph:Math.random()*6,col:new Y(this.rnd(Nl)),col2:new Y(this.rnd(Ql)),variant:Math.random()<.45?0:Math.random()<.7?1:2,alive:!0,wait:0,sc:d?.6+Math.random()*.12:.9+Math.random()*.18,run:0});{const u=this.pose(f.way,f.s,f.dir,f.side);f.x=u.x,f.z=u.z,f.yaw=Math.atan2(u.dx,u.dz)}return f}return null}pedDist(t){const e=this.sig.stopDist(t);if(e>0)return e-2.2;let n=this.pedD.get(t);if(n===void 0){n=0;for(const i of this.R.nodes[t].ways){const r=this.R.ways[i.w];r.code!==7&&r.code!==8&&(n=Math.max(n,r.width/2))}n=Math.max(2,n+1.2),this.pedD.set(t,n)}return n}pedTurn(t){const e=t.way,n=t.dir===1?e.b:e.a,i=this.R.nodes[n],r=this.sig.stopDist(n),o=this.pedDist(n),a=t.x-t.ex,c=t.z-t.ez;if(t.nw<0){const A=i.ways.filter(M=>{const C=this.R.ways[M.w];return M.w!==e.i&&C.code>=2&&C.code<=7&&!C.bridge&&C.len>7});if(!A.length||Math.random()<.15){t.dir=t.dir===1?-1:1,t.s=Math.min(Math.max(.5,e.len-3),o),t.side=-t.side;return}const g=this.rnd(A),p=this.R.ways[g.w],m=g.end===0?1:-1,x=Math.max(.5,Math.min(p.len-3,o));let E=this.pedSide(p,m);if(p.code!==7&&!(p.oneway&&p.code<=5)){const M=this.pose(p,x,m,E),C=this.pose(p,x,m,-E);Math.hypot(C.x-a,C.z-c)<Math.hypot(M.x-a,M.z-c)&&(E=-E)}t.nw=g.w,t.ne=g.end,t.ns=E}const h=this.R.ways[t.nw],l=t.ne===0?1:-1,f=Math.max(.5,Math.min(h.len-3,o)),d=this.pose(h,f,l,t.ns),u=Math.hypot(d.x-a,d.z-c);if(r>0&&u>5){const A=this.pose(e,t.s,t.dir,0),g=(d.x-A.x)*-A.dz+(d.z-A.z)*A.dx,p=e.code!==7&&Math.abs(g)>1.5&&g*t.side<0,m=this.sig.state(n,e.i);if(p?m!=="r":m!=="g"){t.wait=.4;return}}t.way=h,t.dir=l,t.s=f,t.side=t.ns,t.nw=-1,t.ox=t.oz=0,u>.3&&u<45&&(t.cx0=a,t.cz0=c,t.cd=u,t.cu=0)}updatePeds(t,e){const n=e.x,i=e.z,r=e.speed;for(;this.peds.length<this.nPed;){const u=this.spawnPed(null,n,i,!0);if(!u)break;this.peds.push(u),Math.random()<.3&&this.peds.length<this.nPed&&this.peds.push({...u,side:u.side+(u.side<0?-.62:.62),ph:u.ph+1.7,col:new Y(this.rnd(Nl)),col2:new Y(this.rnd(Ql)),variant:Math.floor(Math.random()*3),sc:.9+Math.random()*.18})}for(const u of this.peds)if(!u.alive||Math.hypot(u.x-n,u.z-i)>215){const A=this.spawnPed(u,n,i,!1);u.alive=!!A}let o=0;const a=[0,0,0],c=this.tmpM,h=this.q,l=this.P,f=new P,d=this.e;for(const u of this.peds){if(!u.alive)continue;f.setScalar(u.sc);const A=u.x-n,g=u.z-i,p=Math.hypot(A,g);if(u.run=Math.max(0,u.run-t*1.5),p<16&&r>1.5){const q=e.vx/r,j=e.vz/r,Z=A*q+g*j,J=-A*j+g*q;if(Z>-1.5&&Z<3+r*1.25&&Math.abs(J)<2.4){const rt=J>=0?1:-1,V=3.1-Math.abs(J);u.tx=u.ex-j*rt*V,u.tz=u.ez+q*rt*V;const st=Math.hypot(u.tx,u.tz);st>5&&(u.tx*=5/st,u.tz*=5/st),u.hold=1.6,u.run=1}}if(u.hold>0)u.hold-=t;else{const q=Math.exp(-t*.9);u.tx*=q,u.tz*=q}const m=Math.min(1,t*6);u.ex+=(u.tx-u.ex)*m,u.ez+=(u.tz-u.ez)*m;const x=u.wait<=0;if(x?u.cu<1?u.cu=Math.min(1,u.cu+u.v*t/u.cd):u.s+=u.v*t:u.wait-=t,u.cu>=1&&x){const q=this.pedDist(u.dir===1?u.way.b:u.way.a);u.s>u.way.len-q&&(u.s=Math.max(0,u.way.len-q),this.pedTurn(u))}if(u.chk-=t,u.chk<=0&&u.cu>=1&&u.way.code!==7){u.chk=.8+Math.random()*.4;const q=this.pose(u.way,u.s,u.dir,u.side),j=this.R.nearest(q.x,q.z,12,Z=>Z!==u.way&&Z.code!==7&&Z.code!==8&&!Z.bridge);j&&j.d<this.R.halfAt(j.w,j.k,j.t)+.4&&Math.abs(u.side)<u.way.width/2+9&&(u.side+=Math.sign(u.side||1)*1.2)}const E=this.pose(u.way,u.s,u.dir,u.side);let M=E.x+u.ex,C=E.z+u.ez;u.cu<1&&(M=u.cx0+(E.x-u.cx0)*u.cu+u.ex,C=u.cz0+(E.z-u.cz0)*u.cu+u.ez);{const q=M-n,j=C-i,Z=Math.hypot(q,j);if(Z<1.5&&Z>.01){const J=(1.5-Z)/Z;u.ex+=q*J,u.ez+=j*J,u.tx=u.ex,u.tz=u.ez,u.hold=1,M+=q*J,C+=j*J}}const v=M-u.x,b=C-u.z,I=Math.hypot(v,b),_=I/Math.max(t,.001);let T=(I>.004&&I<2?Math.atan2(v,b):Math.atan2(E.dx,E.dz))-u.yaw;T=Math.atan2(Math.sin(T),Math.cos(T)),u.yaw+=T*Math.min(1,t*9);const S=_>.25&&I<2;if(S&&(u.ph+=Math.min(_,5)*t*3.6),u.x=M,u.z=C,u.y=this.G.H(M,C)+(u.way.code!==7&&u.cu>=1?.12:.03),o>=this.nPed)continue;const w=S?Math.sin(u.ph)*(.5+.35*u.run):0,F=S?Math.abs(Math.cos(u.ph))*.035*u.sc:0,N=Math.sin(u.yaw),U=Math.cos(u.yaw),k=u.y+F;d.set(S?.05+.12*u.run:0,u.yaw,0,"YXZ"),h.setFromEuler(d),l.set(u.x,k,u.z),c.compose(l,h,f);const Q=this.pedBodies[u.variant];Q.setMatrixAt(a[u.variant],c),Q.setColorAt(a[u.variant]++,u.col);for(let q=0;q<4;q++){const j=q<2,Z=(q%2?1:-1)*(j?to.shoulderX:to.hipX)*u.sc,J=(j?to.shoulder:to.hip)*u.sc,rt=(q%2?1:-1)*(j?-w*.8:w);!j&&u.variant===2?d.set(rt*.35,u.yaw,0,"YXZ"):d.set(rt,u.yaw,0,"YXZ"),h.setFromEuler(d),l.set(u.x+U*Z,k+J,u.z-N*Z),c.compose(l,h,f);const V=this.pedLimbs[q];V.setMatrixAt(o,c),V.setColorAt(o,j?u.col:u.col2)}o++}this.pedBodies.forEach((u,A)=>{u.count=a[A],u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)});for(const u of this.pedLimbs)u.count=o,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0);this.updateCats(n,i,r)}updateCats(t,e,n){if(!this.catMesh){const i=o=>(o=o.index?o.toNonIndexed():o,o.deleteAttribute("uv"),o),r=ae([i(new we(1,8,6).scale(.1,.15,.13).translate(0,.15,0)),i(new we(1,8,6).scale(.085,.1,.09).translate(0,.2,.05)),i(new we(.075,8,6).translate(0,.35,.07)),i(new ur(.03,.06,4).translate(-.045,.43,.06)),i(new ur(.03,.06,4).translate(.045,.43,.06)),i(new ee(.018,.022,.3,5).rotateZ(Math.PI/2).rotateY(.5).translate(.1,.03,-.12))]);this.catMesh=new fe(r,new pe,14),this.catMesh.count=0,this.catMesh.frustumCulled=!1,this.catMesh.castShadow=!0,this.carMesh.parent.add(this.catMesh)}if(Math.hypot(t-this.catAt[0],e-this.catAt[1])>40){this.catAt=[t,e];const i=150,r=[],o=["#d98a3d","#2a2a2a","#f1ede4","#8a8a86","#c9a26b","#5b4a3a","#e6c9a0"],a=(h,l,f)=>{const d=Math.sin(h*12.9898+l*78.233+f*37.719)*43758.5453;return d-Math.floor(d)};for(const h of this.R.ways)if(!(h.code<4||h.code>7||h.bridge||h.len<24||Math.hypot(h.pts[0]-t,h.pts[1]-e)>i+h.len))for(let l=0,f=Math.max(1,Math.round(h.len/35));l<f;l++){if(a(h.i,l,3)>.16*Math.min(1,h.len/35))continue;const d=a(h.i,l,5)<.5?-1:1,u=this.pose(h,Math.min(h.len-6,12+l*35),1,d*(h.width/2+2.1)),A=Math.hypot(u.x-t,u.z-e);A<i&&r.push([u.x,u.z,Math.atan2(u.dx,u.dz)-d*(1.2+a(h.i,l,9)),Math.floor(a(h.i,l,11)*o.length),A])}r.sort((h,l)=>h[4]-l[4]),this.cats=r.slice(0,14);const c=new Y;this.cats.forEach(([h,l,f,d],u)=>{this.q.setFromAxisAngle(new P(0,1,0),f),this.P.set(h,this.G.H(h,l)+.1,l),this.tmpM.compose(this.P,this.q,this.S),this.catMesh.setMatrixAt(u,this.tmpM),this.catMesh.setColorAt(u,c.set(o[d]))}),this.catMesh.count=this.cats.length,this.catMesh.instanceMatrix.needsUpdate=!0,this.catMesh.instanceColor&&(this.catMesh.instanceColor.needsUpdate=!0)}this.meowT-=1/60,this.meowT<0&&n<4&&this.cats.some(i=>Math.hypot(i[0]-t,i[1]-e)<9)&&(this.meowT=7+Math.random()*8,this.onMeow?.())}updateParked(t,e){if(this.parkMesh||(this.parkMesh=new fe(this.carMesh.geometry,this.carMesh.material,this.nPark),this.parkMesh.castShadow=!0,this.parkMesh.frustumCulled=!1,this.parkMesh.count=0,this.carMesh.parent.add(this.parkMesh)),Math.hypot(t-this.parkAt[0],e-this.parkAt[1])>50){this.parkAt=[t,e];const n=230,i=[],r=(d,u,A)=>{const g=Math.sin(d*12.9898+u*78.233+A*37.719)*43758.5453;return g-Math.floor(g)};for(const d of this.R.ways){const u=this.parkSides(d);if(!u)continue;const A=u===2;if(Math.hypot(d.pts[0]-t,d.pts[1]-e)>n+d.len)continue;const g=6.4,p=Math.floor((d.len-22)/g);for(let m=0;m<p;m++)for(const x of A?[-1,1]:[1]){if(r(d.i,m,x)>.42)continue;const E=11+(m+.5)*g,M=d.width/2,C=this.pose(d,E,1,x*(M-1.08));if(d.hw&&this.R.halfAt(d,Math.min(d.hw.length-2,Math.floor(E/5)))<M-.2)continue;const v=Math.hypot(C.x-t,C.z-e);v>n||i.push([C.x,C.z,Math.atan2(C.dx,C.dz)+(x<0&&!d.oneway?Math.PI:0),Math.floor(r(d.i,m,7)*fo.length),v])}}i.sort((d,u)=>d[4]-u[4]);const o=this.tmpM,a=this.q,c=this.P,h=this.S,l=new Y;let f=0;this.parked=[];for(const[d,u,A,g]of i.slice(0,this.nPark)){const p=this.G.H(d+Math.sin(A)*1.4,u+Math.cos(A)*1.4),m=this.G.H(d-Math.sin(A)*1.4,u-Math.cos(A)*1.4);this.e.set(-Math.atan2(p-m,2.8),A,0,"YXZ"),a.setFromEuler(this.e),c.set(d,(p+m)/2,u),o.compose(c,a,h),this.parkMesh.setMatrixAt(f,o),this.parkMesh.setColorAt(f++,l.set(fo[g]==="#f2c200"?"#8a8f96":fo[g]));for(const x of[-1.1,1.1])this.parked.push({x:d+Math.sin(A)*x,z:u+Math.cos(A)*x,r:-.25,vx:0,vz:0})}this.parkMesh.count=f,this.parkMesh.instanceMatrix.needsUpdate=!0,this.parkMesh.instanceColor&&(this.parkMesh.instanceColor.needsUpdate=!0)}for(const n of this.parked)Math.abs(n.x-t)<12&&Math.abs(n.z-e)<12&&this.obstacles.push(n)}dots(){return this.cars.filter(t=>t.alive).map(t=>[t.x,t.z])}}const vn=4;class E1{constructor(t,e,n){this.cv=t;const[i,r,o,a]=n.bounds;this.x0=i,this.z0=r;const c=Math.ceil((o-i)/vn),h=Math.ceil((a-r)/vn);this.bg=document.createElement("canvas"),this.bg.width=c,this.bg.height=h;const l=this.bg.getContext("2d"),f=l.createImageData(c,h);for(let d=0;d<h;d++)for(let u=0;u<c;u++){const A=n.kindAt(i+u*vn,r+d*vn),g=(d*c+u)*4,p=A===1?[38,70,92]:A===2?[70,92,58]:[58,60,64];f.data[g]=p[0],f.data[g+1]=p[1],f.data[g+2]=p[2],f.data[g+3]=255}l.putImageData(f,0,0),l.lineCap=l.lineJoin="round";for(const d of[0,1])for(const u of e.ways){if(u.code===8)continue;const A=u.code<=3;if(d===0&&!A)l.strokeStyle="#8b8d92",l.lineWidth=Math.max(1.2,u.width/vn);else if(d===1&&A)l.strokeStyle="#d9d2bd",l.lineWidth=Math.max(2,u.width/vn);else continue;l.beginPath();for(let g=0;g<u.pts.length;g+=2){const p=(u.pts[g]-i)/vn,m=(u.pts[g+1]-r)/vn;g?l.lineTo(p,m):l.moveTo(p,m)}l.stroke()}this.ctx=t.getContext("2d")}draw(t,e,n,i,r=[],o=[]){const a=this.cv,c=this.ctx,h=a.classList.contains("big"),l=h?600:300;a.width!==l&&(a.width=a.height=l);const f=h?.5:1.15;c.save(),c.fillStyle="#26292e",c.fillRect(0,0,l,l),c.translate(l/2,l/2),h||c.rotate(Math.PI+t.yaw),c.scale(f,f);const d=(t.x-this.x0)/vn,u=(t.z-this.z0)/vn;c.drawImage(this.bg,-d,-u);const A=(g,p)=>[(g-this.x0)/vn-d,(p-this.z0)/vn-u];if(n.length>=4){c.strokeStyle="#ffd84a",c.lineWidth=3.2/f*1.6,c.lineJoin=c.lineCap="round",c.beginPath();for(let g=0;g<n.length;g+=2){const[p,m]=A(n[g],n[g+1]);g?c.lineTo(p,m):c.moveTo(p,m)}c.stroke()}c.fillStyle="#e8e8e8";for(const[g,p]of i.dots()){const[m,x]=A(g,p);c.fillRect(m-1.2,x-1.2,2.4,2.4)}c.textAlign="center",c.textBaseline="middle";for(const g of r){const[p,m]=A(g.x,g.z);c.save(),c.translate(p,m),h||c.rotate(-(Math.PI+t.yaw)),c.scale(1/f,1/f),c.font=`bold ${h?20:15}px system-ui, sans-serif`,c.lineWidth=3,c.strokeStyle="#1b1e24",c.fillStyle=g.found?"#ffd84a":"#ffffff";const x=g.found?"★":"?";c.strokeText(x,0,0),c.fillText(x,0,0),h&&g.found&&(c.font="12px system-ui, sans-serif",c.strokeText(g.name,0,16),c.fillStyle="#fff",c.fillText(g.name,0,16)),c.restore()}for(const g of o){const[p,m]=A(g.x,g.z);c.save(),c.translate(p,m),h||c.rotate(-(Math.PI+t.yaw)),c.scale(1/f,1/f),c.fillStyle="#14324f",c.strokeStyle="#ffffff",c.lineWidth=2,c.beginPath(),c.arc(0,0,h?12:10,0,Math.PI*2),c.fill(),c.stroke(),c.font=`${h?15:13}px system-ui, sans-serif`,c.fillStyle="#fff",c.fillText(g.icon,0,1),h&&(c.font="12px system-ui, sans-serif",c.lineWidth=3,c.strokeStyle="#1b1e24",c.strokeText(g.name,0,22),c.fillText(g.name,0,22)),c.restore()}if(e){const[g,p]=A(e.x,e.z);c.fillStyle="#ffd84a",c.strokeStyle="#1b1e24",c.lineWidth=2/f,c.beginPath(),c.arc(g,p,7/f,0,Math.PI*2),c.fill(),c.stroke()}c.restore(),c.save(),c.translate(l/2,l/2),h&&c.rotate(-t.yaw+Math.PI),c.fillStyle="#f2c200",c.strokeStyle="#1b1e24",c.lineWidth=2,c.beginPath(),c.moveTo(0,-12),c.lineTo(8,9),c.lineTo(0,4),c.lineTo(-8,9),c.closePath(),c.fill(),c.stroke(),c.restore()}}const zl=700;class M1{constructor(){this.group=new Ce,this.pos=new Float32Array(zl*18),this.head=0,this.last=[null,null],this.NS=90,this.sp=new Float32Array(270),this.sc=new Float32Array(360),this.age=new Float32Array(90).fill(9),this.sh=0,this.emit=0,this.shade=new Float32Array(90).fill(.82);const t=new se;t.setAttribute("position",new oe(this.pos,3)),this.mesh=new Nt(t,new ke({color:789517,transparent:!0,opacity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-10})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=3,this.group.add(this.mesh);const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d"),i=n.createRadialGradient(32,32,0,32,32,32);i.addColorStop(0,"rgba(255,255,255,0.9)"),i.addColorStop(.5,"rgba(255,255,255,0.35)"),i.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=i,n.fillRect(0,0,64,64);const r=new se;r.setAttribute("position",new oe(this.sp,3)),r.setAttribute("color",new oe(this.sc,4)),this.smoke=new Oc(r,new Qo({map:new Ln(e),size:2.4,sizeAttenuation:!0,transparent:!0,vertexColors:!0,depthWrite:!1})),this.smoke.frustumCulled=!1,this.smoke.renderOrder=6,this.group.add(this.smoke);for(let o=0;o<this.NS;o++)this.sp[o*3+1]=-999}puff(t,e,n,i=.82){const r=this.sh;this.sh=(this.sh+1)%this.NS,this.sp[r*3]=t,this.sp[r*3+1]=e,this.sp[r*3+2]=n,this.age[r]=0,this.shade[r]=i}update(t,e,n,i,r){if(e>.12){for(let o=0;o<2;o++){const a=n[o],c=this.last[o];if(c&&Math.hypot(a[0]-c[0],a[2]-c[2])<3&&Math.hypot(a[0]-c[0],a[2]-c[2])>.12){const h=this.head*18,l=.11,f=this.pos;this.head=(this.head+1)%zl;const d=[c[0]-i*l,c[1]+.03,c[2]-r*l],u=[c[0]+i*l,c[1]+.03,c[2]+r*l],A=[a[0]-i*l,a[1]+.03,a[2]-r*l],g=[a[0]+i*l,a[1]+.03,a[2]+r*l];f.set([...d,...A,...u,...u,...A,...g],h),this.last[o]=a}else(!c||Math.hypot(a[0]-c[0],a[2]-c[2])>=3)&&(this.last[o]=a)}for(this.mesh.geometry.attributes.position.needsUpdate=!0,this.emit+=t*30*e;this.emit>1;){this.emit-=1;const o=n[Math.random()*2|0],a=this.sh;this.sh=(this.sh+1)%this.NS,this.sp[a*3]=o[0]+(Math.random()-.5)*.4,this.sp[a*3+1]=o[1]+.25,this.sp[a*3+2]=o[2]+(Math.random()-.5)*.4,this.age[a]=0,this.shade[a]=.82}}else this.last[0]=this.last[1]=null;for(let o=0;o<this.NS;o++){const a=this.age[o]+=t;if(a>1.6){this.sc[o*4+3]=0;continue}this.sp[o*3+1]+=t*.9;const c=1-a/1.6;this.sc[o*4]=this.sc[o*4+1]=this.sc[o*4+2]=this.shade[o],this.sc[o*4+3]=(this.shade[o]<.5?.5:.3)*c}this.smoke.geometry.attributes.position.needsUpdate=!0,this.smoke.geometry.attributes.color.needsUpdate=!0}}const v1={ayasofya:"537’de İmparator I. Justinianus döneminde tamamlandı.",sultanahmet:"1609–1617 arasında yapıldı; altı minarelidir. Mimarı Sedefkâr Mehmed Ağa.",yenicami:"Yapımına 1597’de başlandı, 1665’te tamamlandı.",galata:"1348’de Cenevizliler tarafından yapıldı.",rustempasa:"Mimar Sinan’ın eseri (1560’lar); İznik çinileriyle ünlüdür.",nusretiye:"II. Mahmud yaptırdı, 1826’da tamamlandı. Mimarı Krikor Balyan.",ayatriada:"Taksim’deki Rum Ortodoks kilisesi; 1880’de ibadete açıldı.",stantoine:"İstiklal Caddesi’ndeki Katolik kilisesi; 1912’de tamamlandı. Mimarı Giulio Mongeri.",topkapi:"Fatih Sultan Mehmed 1460’larda yaptırdı; yaklaşık 400 yıl Osmanlı sarayı oldu.",dikilitas:"MÖ 15. yüzyılda Mısır’da III. Thutmose için yapıldı; 390’da I. Theodosius buraya diktirdi.",ormedikilitas:"Yapım tarihi kesin bilinmiyor; 10. yüzyılda VII. Konstantinos onarttı.",yilanlisutun:"MÖ 479’daki Plataia zaferi anısına Delfi’de dikildi; 4. yüzyılda buraya getirildi.",almancesmesi:"Alman İmparatoru II. Wilhelm’in hediyesi; 1901’de açıldı."},y1={topkapi:170,ayasofya:110,sultanahmet:110,yenicami:90,stantoine:70};class _1{constructor(t,e,n){this.R=t,this.lms=e,this.ui=n,this.found=new Set,this.ways=new Set,this.km=0,this.total=0,this.done=0,this.saveT=0,this.cardT=0,this.lastX=NaN,this.lastZ=NaN,this.chipT=0;for(const i of t.ways)i.code!==8&&(this.total+=i.len);try{const i=JSON.parse(localStorage.getItem("drv2_explore")||"null");if(i){for(const o of i.lm||[])e.some(a=>a.id===o)&&this.found.add(o);let r=i.ways||[];if(i.v!==2&&t.parts){const o=[];let a=0;for(const h of t.parts)o.push(a),a+=h;const c=r;r=[];for(const h of c)for(let l=0;l<(t.parts[h]??0);l++)r.push(o[h]+l)}for(const o of r)t.ways[o]&&!this.ways.has(o)&&(this.ways.add(o),t.ways[o].code!==8&&(this.done+=t.ways[o].len));this.km=i.km||0}}catch{}this.chip()}get markers(){return this.lms.map(t=>({x:t.x,z:t.z,found:this.found.has(t.id),name:t.name}))}get percent(){return this.total?this.done/this.total*100:0}chip(){this.ui.chip.textContent=`🧭 ${this.found.size}/${this.lms.length} · %${this.percent.toFixed(1).replace(".",",")} sokak · ${this.km.toFixed(1).replace(".",",")} km`}save(){try{localStorage.setItem("drv2_explore",JSON.stringify({v:2,lm:[...this.found],ways:[...this.ways],km:Math.round(this.km*100)/100}))}catch{}}reset(){this.found.clear(),this.ways.clear(),this.km=0,this.done=0,this.save(),this.chip()}update(t,e){if(!Number.isNaN(this.lastX)){const i=Math.hypot(e.x-this.lastX,e.z-this.lastZ);i<20&&(this.km+=i/1e3)}this.lastX=e.x,this.lastZ=e.z;const n=this.R.nearest(e.x,e.z,7,i=>i.code!==8,e.y);n&&!this.ways.has(n.w.i)&&(this.ways.add(n.w.i),this.done+=n.w.len);for(const i of this.lms)this.found.has(i.id)||Math.hypot(i.x-e.x,i.z-e.z)<(y1[i.id]??i.r??55)&&(this.found.add(i.id),this.save(),this.chip(),this.ui.cardTitle.textContent=`Keşfedildi: ${i.name}  (${this.found.size}/${this.lms.length})`,this.ui.cardText.textContent=i.fact||v1[i.id]||"",this.ui.card.classList.add("on"),this.cardT=9,this.ui.chime());this.cardT>0&&(this.cardT-=t,this.cardT<=0&&this.ui.card.classList.remove("on")),this.chipT+=t,this.chipT>1&&(this.chipT=0,this.chip()),this.saveT+=t,this.saveT>15&&(this.saveT=0,this.save())}}function nh(s){s.index&&(s=s.toNonIndexed());const t=Object.keys(s.attributes);for(const e of t){const n=s.attributes[e],i=n.itemSize,r=n.array;for(let o=0;o<n.count;o+=3)for(let a=0;a<i;a++){const c=r[(o+1)*i+a];r[(o+1)*i+a]=r[(o+2)*i+a],r[(o+2)*i+a]=c}}return s.computeVertexNormals(),s}function Oe(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new Y(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new oe(i,3)),s.clearGroups(),s}function w1(){const s=(n,i,r,o,a)=>{const c=new Yi;return c.moveTo(-n,-i*.42),c.lineTo(-n,i*.2),c.quadraticCurveTo(-n,i*.42,0,i*.5),c.quadraticCurveTo(n,i*.42,n,i*.2),c.lineTo(n,-i*.42),c.quadraticCurveTo(n*.9,-i*.5,0,-i*.5),c.quadraticCurveTo(-n*.9,-i*.5,-n,-i*.42),Oe(nh(new Ps(c,{depth:o,bevelEnabled:!1,curveSegments:6}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,r,0)),a)},t=(n,i,r,o,a,c)=>Oe(new te(n,i,r).translate(0,o,a),c),e=[s(4.2,36,-.6,1,"#23262b"),s(4.3,36.4,.4,1.6,"#f3f1ea"),t(7.4,2.3,24,3.15,-1,"#f3f1ea"),t(7.5,.8,22,3.3,-1,"#1e2a36"),t(6.4,2.1,15,5.3,-2,"#f3f1ea"),t(6.5,.7,13.5,5.5,-2,"#1e2a36"),t(7.8,.14,25,4.34,-1,"#d9d5c8"),t(6.8,.14,16,6.4,-2,"#d9d5c8"),t(3.6,1.7,3.6,7.3,2.5,"#f3f1ea"),Oe(new ee(.9,1.1,3.2,10).translate(0,8,-4),"#e0a020"),Oe(new ee(.95,.95,.6,10).translate(0,9.5,-4),"#1b1b1d"),Oe(new ee(.06,.06,4,5).translate(0,9.5,4),"#d9d5c8")];return ae(e)}function ih(){const s=new pe({vertexColors:!0});return s.onBeforeCompile=t=>{t.uniforms.uNight=Kc,t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
uniform float uNight;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
if (vColor.b > vColor.r * 2.0 && vColor.b < 0.08) totalEmissiveRadiance += vec3(1.0, 0.75, 0.42) * 1.1 * uNight;`)},s}function rf(){const s=document.createElement("canvas");s.width=32,s.height=128;const t=s.getContext("2d"),e=t.createLinearGradient(0,128,0,0);return e.addColorStop(0,"rgba(255,255,255,0.6)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(10,128),t.lineTo(22,128),t.lineTo(32,0),t.lineTo(0,0),t.fill(),new ke({map:new Ln(s),transparent:!0,depthWrite:!1})}class C1{constructor(t,e,n,i=[]){this.group=new Ce,this.boats=[],this.onHorn=null;const[r,o,a,c]=t.bounds,h=40,l=Math.floor((a-r)/h),f=Math.floor((c-o)/h),d=new Uint8Array(l*f);for(let v=0;v<f;v++)for(let b=0;b<l;b++){const I=r+(b+.5)*h,_=o+(v+.5)*h;let y=1;for(const[T,S]of[[0,0],[45,0],[-45,0],[0,45],[0,-45],[32,32],[-32,32],[32,-32],[-32,-32]])if(t.kindAt(I+T,_+S)!==Gi){y=0;break}d[v*l+b]=y}const u=(v,b)=>{const I=Math.floor((v-r)/h),_=Math.floor((b-o)/h);let y=-1,T=1e9;for(let S=Math.max(0,_-14);S<=Math.min(f-1,_+14);S++)for(let w=Math.max(0,I-14);w<=Math.min(l-1,I+14);w++)if(d[S*l+w]){const F=(w-I)**2+(S-_)**2;F<T&&(T=F,y=S*l+w)}return y},A=v=>{const b=new Int32Array(l*f).fill(-2);b[v]=-1;const I=[v];for(let _=0;_<I.length;_++){const y=I[_],T=y%l,S=y/l|0;for(const[w,F]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const N=T+w,U=S+F;if(N<0||U<0||N>=l||U>=f)continue;const k=U*l+N;!d[k]||b[k]!==-2||(b[k]=y,I.push(k))}}return{prev:b,reach:I}};for(const v of n)for(let b=0;b<v.length;b+=2){const I=Math.floor((v[b]-r)/h),_=Math.floor((v[b+1]-o)/h);for(let y=_-2;y<=_+2;y++)for(let T=I-2;T<=I+2;T++)T>=0&&y>=0&&T<l&&y<f&&(d[y*l+T]=0)}for(const[v,b,I]of i){const _=Math.floor((v-r)/h),y=Math.floor((b-o)/h),T=Math.ceil(I/h);for(let S=y-T;S<=y+T;S++)for(let w=_-T;w<=_+T;w++)w>=0&&S>=0&&w<l&&S<f&&Math.hypot(r+(w+.5)*h-v,o+(S+.5)*h-b)<I&&(d[S*l+w]=0)}this.route=(v,b,I,_)=>{const y=u(v,b),T=u(I,_);if(y<0||T<0)return null;const{prev:S}=A(y);if(S[T]===-2)return null;const w=[];for(let F=T;F>=0;F=S[F])w.push([r+(F%l+.5)*h,o+((F/l|0)+.5)*h]);return w.reverse()};const g=v=>e.find(b=>b.name===v),p=v=>[v.x+v.ox*51,v.z+v.oz*51],m=[],x=(v,b)=>{if(!v)return;const I=u(...p(v));if(I<0)return;if(b){const S=u(...p(b));S>=0&&m.push([I,S,p(v),p(b)]);return}const{reach:_}=A(I);let y=I,T=-1e9;for(const S of _){const w=S%l,F=S/l|0,N=w+F*.5;N>T&&(T=N,y=S)}m.push([I,y,p(v),null])};g("KADIKÖY")&&g("ÜSKÜDAR")?(x(g("KARAKÖY"),g("KADIKÖY")),x(g("EMİNÖNÜ"),g("ÜSKÜDAR")),x(g("BEŞİKTAŞ"),g("ÜSKÜDAR")),x(g("KABATAŞ"),g("KADIKÖY")),x(g("KASIMPAŞA"),g("BALAT")||g("FENER"))):(x(g("KARAKÖY"),g("BEŞİKTAŞ")),x(g("EMİNÖNÜ")),x(g("KASIMPAŞA"),g("BALAT")||g("FENER")),x(g("SİRKECİ"),g("KABATAŞ"))),this.nav={ok:d,nx:l,nz:f,x0:r,z0:o,ST:h};const E=w1(),M=ih(),C=rf();m.forEach(([v,b,I,_],y)=>{const{prev:T}=A(v);if(T[b]===-2)return;let S=[];for(let U=b;U>=0;U=T[U])S.push([r+(U%l+.5)*h,o+((U/l|0)+.5)*h]);S.reverse();for(let U=0;U<3;U++){const k=[S[0]];for(let Q=0;Q<S.length-1;Q++){const q=S[Q],j=S[Q+1];k.push([q[0]*.75+j[0]*.25,q[1]*.75+j[1]*.25],[q[0]*.25+j[0]*.75,q[1]*.25+j[1]*.75])}k.push(S[S.length-1]),S=k}I&&S.unshift(I),_&&S.push(_);const w=[0];for(let U=1;U<S.length;U++)w.push(w[U-1]+Math.hypot(S[U][0]-S[U-1][0],S[U][1]-S[U-1][1]));if(w[w.length-1]<300)return;const F=w[w.length-1],N=S.flat();for(let U=0;U<(F>2600?2:1);U++){const k=new Ce,Q=new Nt(E,M);Q.castShadow=!0,k.add(Q);const q=new Nt(new Ze(14,60).rotateX(-Math.PI/2).translate(0,.08,-46),C);q.renderOrder=2,k.add(q),this.group.add(k),this.boats.push({path:N,cum:w,len:F,s:(y*.37+U*.5)%1*F,dir:(y+U)%2?-1:1,wait:0,obj:k,ph:y*2.1+U*1.3})}})}update(t,e){for(const n of this.boats){n.wait>0?(n.wait-=t,n.wait<=0&&this.onHorn?.(n.obj.position.x,n.obj.position.z)):(n.s+=n.dir*6.5*t,n.s>=n.len?(n.s=n.len,n.dir=-1,n.wait=14):n.s<=0&&(n.s=0,n.dir=1,n.wait=14));let i=0,r=n.cum.length-1;for(;i<r;){const m=i+r+1>>1;n.cum[m]<=n.s?i=m:r=m-1}const o=Math.min(i,n.cum.length-2),a=(n.s-n.cum[o])/(n.cum[o+1]-n.cum[o]||1),c=n.path[2*o],h=n.path[2*o+1],l=n.path[2*o+2],f=n.path[2*o+3],d=Math.hypot(l-c,f-h)||1,u=Math.min(1,Math.max(0,(Math.min(n.s,n.len-n.s)-60)/220)),A=17*u*u*(3-2*u)*n.dir;n.obj.position.set(c+(l-c)*a-(f-h)/d*A,.15+Math.sin(e*.9+n.ph)*.12,h+(f-h)*a+(l-c)/d*A);let p=Math.atan2((l-c)*n.dir,(f-h)*n.dir)-n.obj.rotation.y;p=Math.atan2(Math.sin(p),Math.cos(p)),n.obj.rotation.y+=p*Math.min(1,t*.8),n.obj.rotation.z=Math.sin(e*.7+n.ph)*.012,n.obj.children[1].visible=n.wait<=0}}get count(){return this.boats.length}}const Ol=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93","#8a8f96","#e07b39"],de=10.6,eo=.7,no=.22,io=-2.6;function I1(s){const e=document.createElement("canvas");e.width=e.height=256;const n=e.getContext("2d");n.fillStyle="#a39d92",n.fillRect(0,0,256,256);let i=7;const r=()=>(i=i*16807%2147483647,i/2147483647);for(let a=0;a<4;a++)for(let c=0;c<4;c++){const h=146+r()*13;n.fillStyle=`rgb(${h+3},${h+1},${h-5})`,n.fillRect(c*64+1,a*64+1,62,62)}for(let a=0;a<2600;a++){const c=r();n.fillStyle=c>.5?"rgba(255,255,255,0.05)":"rgba(0,0,0,0.06)",n.fillRect(r()*256,r()*256,1+r()*2,1+r()*2)}n.strokeStyle="rgba(60,56,50,0.55)",n.lineWidth=1.5;for(let a=0;a<=4;a++)n.beginPath(),n.moveTo(a*64,0),n.lineTo(a*64,256),n.moveTo(0,a*64),n.lineTo(256,a*64),n.stroke();const o=new Ln(e);return o.wrapS=o.wrapT=Is,o.colorSpace=Be,o.anisotropy=s,o}function nn(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new Y(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new oe(i,3)),s.clearGroups(),s}function S1(){const s=(t,e,n,i,r)=>{const o=new Yi;return o.moveTo(-t*.8,-e/2),o.lineTo(-t,e*.1),o.quadraticCurveTo(-t*.8,e*.4,0,e/2),o.quadraticCurveTo(t*.8,e*.4,t,e*.1),o.lineTo(t*.8,-e/2),o.closePath(),nn(new Ps(o,{depth:i,bevelEnabled:!1,curveSegments:4}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,n,0),r)};return ae([s(1.15,6.5,-.25,.75,"#ffffff"),s(1.2,6.6,.5,.14,"#5c4a3a"),nn(new te(1.5,1,1.7).translate(0,1.1,-1.4),"#e9e4d8"),nn(new te(1.7,.1,1.9).translate(0,1.65,-1.4),"#5c4a3a"),nn(new ee(.035,.035,2.2,4).translate(0,1.7,.6),"#5c4a3a")])}function b1(s){const t=document.createElement("canvas");t.width=512,t.height=96;const e=t.getContext("2d");e.fillStyle="#14365c",e.fillRect(0,0,512,96),e.strokeStyle="#f2efe6",e.lineWidth=4,e.strokeRect(5,5,502,86),e.fillStyle="#f2efe6",e.font='bold 54px system-ui, "Segoe UI", Arial, sans-serif',e.textAlign="center",e.textBaseline="middle",e.fillText(s,256,51,470);const n=new Ln(t);return n.colorSpace=Be,n.anisotropy=4,n}class B1{constructor(t,e,n=4,i=[]){this.G=e,this.group=new Ce,this.bollards=[],this.boats=[],this.benches=[],this.last=new At(1e9,1e9),this.glow=[],this.lit=[],this.top=new Map;const r=(f,d,u)=>!i.some(A=>Math.hypot(A.x-f,A.z-d)<u);this.piers=t.piers;const o=new pe({map:I1(n),vertexColors:!0,side:on}),a=(f,d)=>e.H(f,d);let c=11;const h=()=>(c=c*16807%2147483647,c/2147483647);for(const f of t.lines){const d=f.p.length/2,u=!!f.c,A=f.p,g=new Float32Array(d*2),p=new Float32Array(d);for(let S=0;S<d;S++){const w=u?(S-1+d)%d:Math.max(0,S-1),F=u?(S+1)%d:Math.min(d-1,S+1),N=A[2*F]-A[2*w],U=A[2*F+1]-A[2*w+1],k=Math.hypot(N,U)||1;g[2*S]=-U/k,g[2*S+1]=N/k,p[S]=Math.max(1.25,a(A[2*S]-g[2*S]*1.5,A[2*S+1]-g[2*S+1]*1.5))+.06}{const S=p.slice(),w=F=>u?(F+d)%d:Math.max(0,Math.min(d-1,F));for(let F=0;F<d;F++){let N=0;for(let U=-3;U<=3;U++)N=Math.max(N,S[w(F+U)]);p[F]=N}for(let F=0;F<4;F++){const N=p.slice();for(let U=0;U<d;U++)p[U]=Math.max(S[U],(N[w(U-1)]+2*N[U]+N[w(U+1)])/4)}}const m=u?d:d-1;let x=[],E=[],M=[],C=0,v=0;const b=()=>{if(!x.length)return;const S=new se;S.setAttribute("position",new Ht(x,3)),S.setAttribute("uv",new Ht(E,2)),S.setAttribute("color",new Ht(M,3)),S.computeVertexNormals(),S.computeBoundingSphere();const w=new Nt(S,o);w.receiveShadow=!0,w.matrixAutoUpdate=!1,this.group.add(w),x=[],E=[],M=[],C=0},I=(S,w,F,N,U,k,Q,q,j)=>{x.push(...S,...w,...F,...S,...F,...N),E.push(...U,...k,...Q,...U,...Q,...q);for(let Z=0;Z<6;Z++)M.push(j,j,j*.985)},_=4.4,y=S=>{const w=A[2*S],F=A[2*S+1],N=g[2*S],U=g[2*S+1],k=p[S];return{in:[w-N*.3,k,F-U*.3],mid:[w+N*(de-eo),k,F+U*(de-eo)],midT:[w+N*(de-eo),k+no,F+U*(de-eo)],outT:[w+N*de,k+no,F+U*de],outB:[w+N*de,io,F+U*de],inB:[w-N*.3,io,F-U*.3],y:k}},T=S=>I(S.in,S.outT,S.outB,S.inB,[0,0],[de/_,0],[de/_,.6],[0,.6],.62);for(let S=0;S<m;S++){const w=(S+1)%d,F=f.n[S]!=="1"&&f.n[w]!=="1",N=Math.hypot(A[2*w]-A[2*S],A[2*w+1]-A[2*S+1]);if(!F){v+=N;continue}const U=y(S),k=y(w),Q=Z=>[Z[0]/_,Z[2]/_],q=S>0||u?f.n[(S-1+d)%d]!=="1":!1,j=w<d-1||u?f.n[(w+1)%d]!=="1":!1;q||T(U),j||T(k),I(U.in,k.in,k.mid,U.mid,Q(U.in),Q(k.in),Q(k.mid),Q(U.mid),.92),I(U.mid,k.mid,k.midT,U.midT,[v/_,0],[(v+N)/_,0],[(v+N)/_,.05],[v/_,.05],.8),I(U.midT,k.midT,k.outT,U.outT,Q(U.midT),Q(k.midT),Q(k.outT),Q(U.outT),1.08),I(U.outT,k.outT,k.outB,U.outB,[v/_,0],[(v+N)/_,0],[(v+N)/_,(k.y+no-io)/_],[v/_,(U.y+no-io)/_],.66),v+=N;for(let Z=0;Z<=1.001;Z+=.34)for(let J=-.3;J<=de-.2;J+=1.7){const rt=g[2*S]+(g[2*w]-g[2*S])*Z,V=g[2*S+1]+(g[2*w+1]-g[2*S+1])*Z,st=A[2*S]+(A[2*w]-A[2*S])*Z+rt*J,ut=A[2*S+1]+(A[2*w+1]-A[2*S+1])*Z+V*J,ht=U.y+(k.y-U.y)*Z;for(const[tt,xt]of[[0,0],[1.25,0],[0,1.25],[-1.25,0],[0,-1.25]]){const Mt=Math.floor((st+tt)/2.5)*100003+Math.floor((ut+xt)/2.5);J+1.3<de&&(this.top.get(Mt)??-1e9)<ht&&this.top.set(Mt,ht)}}S%9===5&&r(A[2*S],A[2*S+1],22)&&!t.piers.some(Z=>Math.hypot(Z.x-A[2*S],Z.z-A[2*S+1])<26)&&this.benches.push(A[2*S]+g[2*S]*(de-3.4),U.y,A[2*S+1]+g[2*S+1]*(de-3.4),Math.atan2(g[2*S],g[2*S+1])),S%3===0&&r(A[2*S],A[2*S+1],9)&&this.bollards.push(U.mid[0]-g[2*S]*.45,U.y,U.mid[2]-g[2*S+1]*.45,0),h()<.045&&r(A[2*S],A[2*S+1],80)&&!t.piers.some(Z=>Math.hypot(Z.x-A[2*S],Z.z-A[2*S+1])<70)&&e.kindAt(A[2*S]+g[2*S]*(de+14),A[2*S+1]+g[2*S+1]*(de+14))===1&&this.boats.push(A[2*S]+g[2*S]*(de+1.9),0,A[2*S+1]+g[2*S+1]*(de+1.9),Math.atan2(-g[2*S+1],g[2*S])+(h()<.5?Math.PI:0)+(h()-.5)*.2),++C>=60&&b()}b()}const l=new pe({color:"#2b2d31"});this.bollMesh=new fe(ae([new ee(.15,.2,.5,8).translate(0,.25,0),new ee(.26,.2,.14,8).translate(0,.57,0)]),l,260),this.boatMesh=new fe(S1(),new pe({vertexColors:!0}),48);{const f="#8a5a33",d="#2b2d31",u=[nn(new te(1.7,.06,.46).translate(0,.46,0),f),nn(new te(1.7,.36,.05).rotateX(-.18).translate(0,.78,-.25),f)];for(const A of[-.72,.72])u.push(nn(new te(.06,.46,.4).translate(A,.23,0),d),nn(new te(.06,.5,.05).rotateX(-.18).translate(A,.72,-.24),d));this.benchMesh=new fe(ae(u),new pe({vertexColors:!0}),40)}this.sitMesh=new fe(nf(),Zc(new pe({vertexColors:!0})),40);for(const f of[this.bollMesh,this.boatMesh,this.benchMesh,this.sitMesh])f.count=0,f.frustumCulled=!1,f.castShadow=!0,this.group.add(f);for(const f of t.piers)this.buildPier(f)}topAt(t,e){return this.top.get(Math.floor(t/2.5)*100003+Math.floor(e/2.5))??-1/0}buildPier(t){const e=new Ce,n=Math.max(1.25,this.G.H(t.x-t.ox*1.5,t.z-t.oz*1.5));e.position.set(t.x+t.ox*de,0,t.z+t.oz*de),e.rotation.y=Math.atan2(t.ox,t.oz);const i=(E,M,C,v,b,I,_)=>nn(new te(E,M,C).translate(v,b,I),_),r=[],o=7,a=34,c=10,h=1.05;for(const E of[-9,9]){const M=new te(2.6,.18,o+1.2);M.rotateX(Math.atan2(n+.2-h,o+1)),r.push(nn(M.translate(E,(n+.2+h)/2,o/2-.2),"#8a8478"));for(const C of[-1.25,1.25]){const v=new te(.06,.06,o+1.2);v.rotateX(Math.atan2(n+.2-h,o+1)),r.push(nn(v.translate(E+C,(n+.2+h)/2+1,o/2-.2),"#d8d4c8"))}}r.push(i(a,1.5,c,0,h-.75,o+c/2,"#4b4f55"),i(a+.3,.12,c+.3,0,h+.02,o+c/2,"#9a958c"));for(let E=-3;E<=3;E++)r.push(nn(new Rs(.45,.16,5,10).rotateY(0).translate(E*5,h-.55,o+c+.12),"#17181a"));const l=22,f=3.3,d=5.2,u=o+3.4;r.push(i(l,f,d,0,h+f/2,u,"#ece6d6"),i(l+1.6,.16,d+1.8,0,h+f+.08,u,"#d8d2c2"));{const E=new ee(.01,1,1.5,4,1).rotateY(Math.PI/4);E.scale((l+1.2)/Math.SQRT2,1,(d+1.4)/Math.SQRT2),r.push(nn(E.translate(0,h+f+.9,u),"#a9482f"))}for(const E of[-14.5,14.5])r.push(nn(new ee(.06,.08,5,5).translate(E,h+2.5,o+1.2),"#3b3d40"));for(let E=-3;E<=3;E++)for(const M of[o+.2,o+c-.2])r.push(nn(new ee(.04,.04,1,4).translate(E*5.5,h+.5,M),"#d8d4c8"));for(const E of[o+.2])for(const[M,C]of[[-16.5,-10.4],[-7.6,7.6],[10.4,16.5]])r.push(i(C-M,.05,.05,(M+C)/2,h+1,E,"#d8d4c8"));const A=new Nt(ae(r),new pe({vertexColors:!0}));A.castShadow=!0,A.receiveShadow=!0,e.add(A);const g=new pe({color:"#27323c",emissive:"#ffc070",emissiveIntensity:0});this.lit.push(g);const p=[];for(let E=-4;E<=4;E++)for(const M of[-1,1])p.push(new Ze(1.7,1.5).rotateY(M>0?0:Math.PI).translate(E*2.3,h+1.85,u+M*(d/2+.02)));e.add(new Nt(ae(p),g));const m=new pe({map:b1(t.name),emissive:"#ffffff",emissiveMap:null,emissiveIntensity:0});m.emissiveMap=m.map,this.lit.push(m);for(const E of[-1,1]){const M=new Nt(new Ze(9,1.7),m);M.position.set(0,h+f+2.6,u+E*.12),M.rotation.y=E>0?0:Math.PI,e.add(M)}e.add(new Nt(new te(9.3,1.9,.18).translate(0,h+f+2.6,u),new pe({color:"#0f2a48"})));for(const E of[-3.8,3.8])e.add(new Nt(new te(.14,1.3,.14).translate(E,h+f+1.2,u),new pe({color:"#0f2a48"})));const x=new ke({color:"#ffd9a0",transparent:!0,opacity:0});this.glow.push(x);for(const E of[-14.5,14.5])e.add(new Nt(new we(.28,8,6).translate(E,h+5.1,o+1.2),x));this.group.add(e)}berth(t,e=30){return[t.x+t.ox*(de+e),t.z+t.oz*(de+e)]}night(t){for(const e of this.lit)e.emissiveIntensity=t*.9;for(const e of this.glow)e.opacity=.25+.75*t,e.color.set(t>.3?"#ffd9a0":"#d8d4c8")}update(t,e,n){if(this.boatMesh.position.y=Math.sin(n*1.1)*.05,this.last.distanceTo(new At(t,e))<50)return;this.last.set(t,e);const i=new $t,r=new je,o=new P(1,1,1),a=new P,c=new P(0,1,0),h=new Y;let l=0;const f=this.bollards,d=260*260;for(let m=0;m<f.length&&l<260;m+=4){const x=f[m]-t,E=f[m+2]-e;x*x+E*E>d||(a.set(f[m],f[m+1],f[m+2]),r.identity(),i.compose(a,r,o),this.bollMesh.setMatrixAt(l++,i))}this.bollMesh.count=l,this.bollMesh.instanceMatrix.needsUpdate=!0;{let m=0,x=0;const E=this.benches;for(let M=0;M<E.length&&m<40;M+=4){const C=E[M]-t,v=E[M+2]-e;if(C*C+v*v>d)continue;a.set(E[M],E[M+1],E[M+2]),r.setFromAxisAngle(c,E[M+3]),i.compose(a,r,o),this.benchMesh.setMatrixAt(m,i),m++;const b=Math.abs(Math.sin(E[M]*12.9898+E[M+2]*78.233)*43758.5453)%1;for(let I=0;I<2;I++)if(b<(I?.22:.5)&&x<40){const _=I?.42:-.38,y=Math.cos(E[M+3]),T=Math.sin(E[M+3]);a.set(E[M]+y*_,E[M+1],E[M+2]-T*_),i.compose(a,r,o),this.sitMesh.setMatrixAt(x,i),this.sitMesh.setColorAt(x++,h.set(Ol[Math.floor(b*97+I*3)%Ol.length]))}}this.benchMesh.count=m,this.benchMesh.instanceMatrix.needsUpdate=!0,this.sitMesh.count=x,this.sitMesh.instanceMatrix.needsUpdate=!0,this.sitMesh.instanceColor&&(this.sitMesh.instanceColor.needsUpdate=!0)}let u=0;const A=this.boats,g=700*700,p=["#ffffff","#3a6ea5","#c0392b","#2a9d8f","#f2e9d0","#1f3a5f"];for(let m=0;m<A.length&&u<48;m+=4){const x=A[m]-t,E=A[m+2]-e;x*x+E*E>g||(a.set(A[m],0,A[m+2]),r.setFromAxisAngle(c,A[m+3]),i.compose(a,r,o),this.boatMesh.setMatrixAt(u,i),this.boatMesh.setColorAt(u,h.set(p[m/4%p.length])),u++)}this.boatMesh.count=u,this.boatMesh.instanceMatrix.needsUpdate=!0,this.boatMesh.instanceColor&&(this.boatMesh.instanceColor.needsUpdate=!0)}}const pi=44,dn=6.6,sn=1.5,ds=4,Js=5.2,Fa=.22,T1=24,Qa={sirkeci:"Sirkeci'ye",harem:"Harem'e"},Ks=s=>(s=Math.min(1,Math.max(0,s)),s*s*(3-2*s)),Na=s=>Math.atan2(Math.sin(s),Math.cos(s));function R1(){const s=document.createElement("canvas");s.width=64,s.height=256;const t=s.getContext("2d"),e=t.createLinearGradient(0,256,0,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.06,"rgba(255,255,255,0.78)"),e.addColorStop(.4,"rgba(255,255,255,0.42)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.beginPath(),t.moveTo(20,256),t.lineTo(44,256),t.lineTo(64,0),t.lineTo(0,0),t.fill(),t.globalCompositeOperation="destination-out";const n=t.createLinearGradient(0,256,0,0);n.addColorStop(0,"rgba(0,0,0,0.15)"),n.addColorStop(1,"rgba(0,0,0,0.75)"),t.fillStyle=n,t.beginPath(),t.moveTo(29,256),t.lineTo(35,256),t.lineTo(50,0),t.lineTo(14,0),t.fill();let i=5;const r=()=>(i=i*16807%2147483647,i/2147483647);for(let a=0;a<260;a++){t.fillStyle=`rgba(0,0,0,${.1+r()*.3})`;const c=r()*256;t.fillRect(r()*64,c,1+r()*3,2+r()*9)}const o=new Ln(s);return o.colorSpace=Be,new ke({map:o,transparent:!0,depthWrite:!1})}function D1(){const s=(c,h,l,f,d,u,A)=>Oe(new te(c,h,l).translate(f,d,u),A),t=(c,h,l,f)=>{const d=new Yi,u=pi/2,A=1.5,g=5;return d.moveTo(-c,-u+g),d.lineTo(-c,u-g),d.lineTo(-c+A,u),d.lineTo(c-A,u),d.lineTo(c,u-g),d.lineTo(c,-u+g),d.lineTo(c-A,-u),d.lineTo(-c+A,-u),d.closePath(),Oe(nh(new Ps(d,{depth:l,bevelEnabled:!1}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,h,0)),f)},e="#f1efe8",n="#1e2a36",i="#565b60",r=sn+4.3,o=[t(dn-.1,-.9,1.25,"#23262b"),t(dn,.35,sn-.35,e),s(2*dn-1.2,.06,pi-1.2,0,sn+.02,0,i),s(2*dn+.1,.22,pi-9,0,.75,0,"#1f5f8a")];for(const c of[-1,1]){o.push(s(1.7,4.3,20,c*(dn-.95),sn+2.15,0,e),s(1.76,.75,18.6,c*(dn-.95),sn+1.75,0,n),s(1.76,.6,18.6,c*(dn-.95),sn+3.35,0,n));for(const h of[-1,1])o.push(s(.22,1.05,9.2,c*(dn-.14),sn+.52,h*14.7,e),s(.14,.05,30,c*1.55,sn+.06,0,"#d8c25a"));o.push(Oe(new ee(.72,.85,2.7,10).translate(c*3.4,r+2.5+1.35,0),"#e0a020"),Oe(new ee(.76,.76,.5,10).translate(c*3.4,r+2.5+2.9,0),"#1b1b1d"))}o.push(s(2*dn+.3,.3,13,0,r+.15,0,e),s(2*dn-1.4,2.2,10.4,0,r+1.4,0,e),s(2*dn-1.34,.8,9.6,0,r+1.55,0,n),s(2*dn-.7,.14,11.4,0,r+2.57,0,"#d9d5c8"),s(4.4,1.9,3.6,0,r+3.6,0,e),s(4.46,.75,3.66,0,r+3.85,0,n),s(4.9,.12,4.1,0,r+4.6,0,"#d9d5c8"),Oe(new ee(.05,.05,3.2,5).translate(0,r+6.2,0),"#d9d5c8"));for(const c of[-1,1])o.push(s(2*dn+.3,.9,.12,0,r+.75,c*6.45,e));const a=[[-3.15,-15.5,"#b23a2e"],[-3.15,-4.2,"#d9d9d6"],[-3.15,3.6,"#2f4e77"],[-3.15,15.2,"#e8e4da"],[3.15,-16,"#3c3f44"],[3.15,-9.3,"#e3b43a"],[3.15,2.4,"#7f8a8f"],[3.15,14.6,"#8a2f2a"]];for(const[c,h,l]of a)o.push(s(1.74,.6,4.1,c,sn+.64,h,l),s(1.52,.5,2.1,c,sn+1.18,h-.2,"#20262c"),s(1.78,.34,3.3,c,sn+.2,h,"#17181a"));return ae(o)}class Gl{constructor(t,e,n){this.ferries=e,this.ground=n,this.group=new Ce,this.pins=[],this.prompt=null,this.phase="idle",this.cam={x:0,y:0,z:0,lx:0,ly:0,lz:0},this.label="",this.cruise=0,this.onHorn=null,this.onToast=null,this.terms=[],this.boats=[],this.path=[],this.cum=[],this.len=0,this.ride=0,this.dest=0,this.u=0,this.rideZ=0,this.cool=!1,this.anim=null,this.camA=.9,this.camD=34,this.camH=13,this.camYaw=0,this.tmp=[0,0];const i=240,r=x=>Ks(x/.2)*Ks((1-x)/.26);this.ease=new Float32Array(i+1);for(let x=1;x<=i;x++)this.ease[x]=this.ease[x-1]+r((x-.5)/i);for(let x=1;x<=i;x++)this.ease[x]/=this.ease[i];if(t.length<2)return;this.terms=t.slice(0,2).map((x,E)=>{const M=x.x+x.ox*de,C=x.z+x.oz*de;return{...x,i:E,ex:M,ez:C,cx:M+x.ox*(ds+pi/2),cz:C+x.oz*(ds+pi/2),qy:Math.max(1.3,n(M-x.ox*2.6,C-x.oz*2.6)),hint:!1}});const[o,a]=this.terms,c=e.route(o.cx+o.ox*120,o.cz+o.oz*120,a.cx+a.ox*120,a.cz+a.oz*120);if(!c)return;const h=e.nav,l=(x,E)=>{const M=Math.floor((x-h.x0)/h.ST),C=Math.floor((E-h.z0)/h.ST);return M>=0&&C>=0&&M<h.nx&&C<h.nz&&h.ok[C*h.nx+M]===1},f=(x,E)=>{const M=Math.hypot(E[0]-x[0],E[1]-x[1]),C=Math.ceil(M/14);for(let v=1;v<C;v++)if(!l(x[0]+(E[0]-x[0])*v/C,x[1]+(E[1]-x[1])*v/C))return!1;return!0},d=[c[0]];for(let x=0;x<c.length-1;){let E=c.length-1;for(;E>x+1&&!f(c[x],c[E]);)E--;d.push(c[E]),x=E}let u=[[o.cx,o.cz],[o.cx+o.ox*95,o.cz+o.oz*95],...d.filter(x=>Math.hypot(x[0]-o.cx,x[1]-o.cz)>190&&Math.hypot(x[0]-a.cx,x[1]-a.cz)>190),[a.cx+a.ox*95,a.cz+a.oz*95],[a.cx,a.cz]];{const x=[u[0]];for(let E=1;E<u.length;E++){const M=u[E-1],C=u[E],v=Math.hypot(C[0]-M[0],C[1]-M[1]),b=Math.max(1,Math.round(v/160));for(let I=1;I<=b;I++)x.push([M[0]+(C[0]-M[0])*I/b,M[1]+(C[1]-M[1])*I/b])}u=x}for(let x=0;x<4;x++){const E=[u[0]];for(let M=0;M<u.length-1;M++){const C=u[M],v=u[M+1];E.push([C[0]*.75+v[0]*.25,C[1]*.75+v[1]*.25],[C[0]*.25+v[0]*.75,C[1]*.25+v[1]*.75])}E.push(u[u.length-1]),u=E}this.path=u.flat(),this.cum=[0];for(let x=1;x<u.length;x++)this.cum.push(this.cum[x-1]+Math.hypot(u[x][0]-u[x-1][0],u[x][1]-u[x-1][1]));this.len=this.cum[this.cum.length-1];const A=D1(),g=ih(),p=R1(),m=ae([Oe(new te(8.8,.16,Js).translate(0,-.02,Js/2),"#6b7076"),...[-1,1].map(x=>Oe(new te(.16,.5,Js).translate(x*4.4,.25,Js/2),"#e0a020"))]);for(const x of this.terms){const E=new Ce,M=new Nt(A,g);M.castShadow=!0,M.receiveShadow=!0,E.add(M);const C=[1,-1].map(I=>{const _=new Ce;_.position.set(0,sn,I*pi/2),_.rotation.y=I>0?0:Math.PI;const y=new Nt(m,g);return y.castShadow=!0,_.add(y),E.add(_),_}),v=new Nt(new Ze(24,100).rotateX(-Math.PI/2).translate(0,.08,-50),p);v.renderOrder=2,v.visible=!1,E.add(v);const b={obj:E,ramps:C,wake:v,at:x.i,sgn:1,yaw:Math.atan2(x.ox,x.oz)};E.position.set(x.cx,.12,x.cz),E.rotation.y=b.yaw,this.boats.push(b),this.group.add(E),this.pins.push({x:x.ex,z:x.ez,icon:"⛴",name:`Arabalı vapur · ${x.name}`}),this.group.add(this.gantry(x,this.terms[1-x.i]))}this.setRamps(1)}static blocked(t){return t.map(e=>[e.x+e.ox*(de+ds+pi/2),e.z+e.oz*(de+ds+pi/2),62])}get ready(){return this.boats.length===2}get active(){return this.phase!=="idle"}gantry(t,e){const n=new Ce,i=Math.max(1.2,this.ground(t.x-t.ox*2,t.z-t.oz*2));n.position.set(t.x-t.ox*1.5,i,t.z-t.oz*1.5),n.rotation.y=Math.atan2(t.ox,t.oz);const r=(f,d,u,A,g,p)=>Oe(new te(f,d,u).translate(A,g,0),p),o=new Nt(ae([r(.34,6,.34,-5.6,3,"#3a4a5c"),r(.34,6,.34,5.6,3,"#3a4a5c"),r(11.6,.3,.3,0,6,"#3a4a5c"),r(10.9,1.7,.16,0,5,"#14324f")]),new pe({vertexColors:!0}));o.castShadow=!0,n.add(o);const a=document.createElement("canvas");a.width=1024,a.height=160;const c=a.getContext("2d");c.fillStyle="#14324f",c.fillRect(0,0,1024,160),c.strokeStyle="#ffffff",c.lineWidth=6,c.strokeRect(8,8,1008,144),c.fillStyle="#ffffff",c.textAlign="center",c.textBaseline="middle",c.font='bold 76px system-ui, "Segoe UI", Arial, sans-serif',c.fillText(`ARABALI VAPUR  ›  ${e.name.toLocaleUpperCase("tr")}`,512,84,960);const h=new Ln(a);h.colorSpace=Be,h.anisotropy=4;const l=new ke({map:h});for(const f of[1,-1]){const d=new Nt(new Ze(10.7,1.55),l);d.position.set(0,5,f*.09),d.rotation.y=f>0?0:Math.PI,n.add(d)}return n}at(t,e,n){t=Math.min(this.len,Math.max(0,t));let i=0,r=this.cum.length-1;for(;i<r;){const u=i+r+1>>1;this.cum[u]<=t?i=u:r=u-1}const o=Math.min(i,this.cum.length-2),a=(t-this.cum[o])/(this.cum[o+1]-this.cum[o]||1),c=this.path,h=c[2*o+2]-c[2*o],l=c[2*o+3]-c[2*o+1],f=Math.hypot(h,l)||1,d=30*Ks((Math.min(t,this.len-t)-130)/330)*e;n[0]=c[2*o]+h*a-l/f*d,n[1]=c[2*o+1]+l*a+h/f*d}setRamps(t){for(const e of this.boats){const n=this.terms[e.at];e.ramps.forEach((i,r)=>{const o=r===0?1:-1,a=this.phase!=="sail"&&o===-e.sgn,c=(a?-Math.asin(Math.max(-.5,Math.min(.5,(n.qy+Fa+.06-sn-e.obj.position.y)/Js))):-.95)*o;i.rotation.x+=(c-i.rotation.x)*t})}}yAt(t,e,n,i,r,o){const a=(t-n.ex)*n.ox+(e-n.ez)*n.oz,c=i.obj.position.y+sn+.05;return a<=-1?o.groundY(t,e,r):n.qy+Fa*Ks((a+1)/.8)+(c-n.qy-Fa)*Ks((a-.2)/(ds-.2))}slotWorld(t,e){e[0]=t.obj.position.x+Math.sin(t.yaw)*this.rideZ,e[1]=t.obj.position.z+Math.cos(t.yaw)*this.rideZ}polyline(t,e,n,i=0){const r=t.flat(),o=[0];for(let h=1;h<t.length;h++)o.push(o[h-1]+Math.hypot(t[h][0]-t[h-1][0],t[h][1]-t[h-1][1]));const a=o[o.length-1],c=Math.min(5.5,Math.max(2.6,a/e));this.anim={p:r,cum:o,dur:c,t:0,yaw:n,a:Math.min(1.6,Math.max(0,i*c/a))}}board(t){if(!this.ready||this.phase!=="idle")return!1;const e=this.terms.find(m=>Math.hypot(t.x-(m.ex-m.ox*4),t.z-(m.ez-m.oz*4))<20);if(!e)return!1;const n=this.boats.findIndex(m=>m.at===e.i);if(n<0)return!1;const i=this.boats[n];this.ride=n,this.dest=1-e.i,this.rideZ=-14.5*i.sgn,this.u=0;const r=(t.x-e.ex)*e.ox+(t.z-e.ez)*e.oz,o=Math.abs((t.x-e.ex)*-e.oz+(t.z-e.ez)*e.ox),a=r<-3.5?-.5:Math.min(ds+6,r+3+o*.7),c=[e.ex+e.ox*a,e.ez+e.oz*a],[h,l]=t.fwd,f=Math.hypot(c[0]-t.x,c[1]-t.z),d=Math.min(9,Math.max(1.5,f*.45)),u=[t.x,t.z],A=[t.x+h*d,t.z+l*d],g=[c[0]-e.ox*d,c[1]-e.oz*d],p=[];for(let m=0;m<=18;m++){const x=m/18,E=1-x;p.push([E*E*E*u[0]+3*E*E*x*A[0]+3*E*x*x*g[0]+x*x*x*c[0],E*E*E*u[1]+3*E*E*x*A[1]+3*E*x*x*g[1]+x*x*x*c[1]])}return this.slotWorld(i,this.tmp),p.push([this.tmp[0],this.tmp[1]]),this.polyline(p,9,t.yaw,Math.max(2.5,t.vLong)),this.phase="board",this.prompt=null,this.label=`Arabalı vapur · ${e.name} → ${this.terms[this.dest].name}`,this.camYaw=Math.atan2(e.ox,e.oz),this.camA=.95,this.camD=34,this.camH=13,this.onToast?.(`⛴ ${e.name} → ${this.terms[this.dest].name}
Vapura biniliyor`,2600),!0}update(t,e,n){if(!this.ready)return!1;const i=(o,a)=>.12+Math.sin(e*.8+a*2.3)*.07;if(this.phase==="idle"){this.boats.forEach((a,c)=>{a.obj.position.y=i(a,c),a.obj.rotation.z=Math.sin(e*.6+c)*.006}),this.setRamps(1-Math.exp(-t*2.5));let o=null;for(const a of this.terms){const c=Math.hypot(n.x-(a.ex-a.ox*4),n.z-(a.ez-a.oz*4));c<150&&!a.hint?(a.hint=!0,this.onToast?.(`⛴ Arabalı vapur iskelesi
${Qa[this.terms[1-a.i].id]||this.terms[1-a.i].name} geçmek için rampaya yanaş`,3200)):c>320&&(a.hint=!1),c<15&&(o=a);const h=(n.x-a.ex)*a.ox+(n.z-a.ez)*a.oz,l=(n.x-a.ex)*-a.oz+(n.z-a.ez)*a.ox,[f,d]=n.fwd;if(h>-7&&h<-1.2&&Math.abs(l)<3.6&&f*a.ox+d*a.oz>.6&&n.vLong>1.2&&!n.inWater)return this.board(n),this.active}return this.cool&&this.terms.every(a=>Math.hypot(n.x-a.ex,n.z-a.ez)>34)&&(this.cool=!1),this.prompt=o&&!this.cool&&n.speed<8&&!n.inWater?{to:this.terms[1-o.i].name,label:`⛴ Vapura bin · ${Qa[this.terms[1-o.i].id]||this.terms[1-o.i].name} geç`}:null,!1}const r=this.boats[this.ride];if(this.phase==="sail"){const o=this.u;this.u=Math.min(1,this.u+t/T1);const a=h=>{const l=h*240,f=Math.min(239,Math.floor(l));return this.ease[f]+(this.ease[f+1]-this.ease[f])*(l-f)},c=a(this.u);if(this.cruise=Math.min(1,(c-a(o))/Math.max(1e-6,this.u-o)/1.3),this.boats.forEach((h,l)=>{const f=h.at===0?1:-1,d=f>0?c*this.len:(1-c)*this.len;this.at(d,f,this.tmp);const u=this.tmp[0],A=this.tmp[1];this.at(d+16*f,f,this.tmp);let g=this.tmp[0],p=this.tmp[1];this.at(d-16*f,f,this.tmp),g-=this.tmp[0],p-=this.tmp[1],h.obj.position.set(u,i(h,l)+this.cruise*.1,A),Math.hypot(g,p)>.5&&(h.yaw+=Na(Math.atan2(g*h.sgn,p*h.sgn)-h.yaw)*(1-Math.exp(-t*7))),h.obj.rotation.y=h.yaw,h.wake.visible=this.cruise>.03,h.wake.rotation.y=h.sgn>0?0:Math.PI,h.wake.position.z=-19*h.sgn,h.wake.scale.set(1,1,.3+this.cruise*1.3)}),this.setRamps(1-Math.exp(-t*2.2)),this.slotWorld(r,this.tmp),n.pose(this.tmp[0],r.obj.position.y+sn+.05,this.tmp[1],r.yaw+(r.sgn>0?0:Math.PI)),this.u>=1){for(const l of this.boats){l.at=1-l.at;const f=this.terms[l.at];l.obj.position.x=f.cx,l.obj.position.z=f.cz,l.yaw=Math.atan2(-f.ox*l.sgn,-f.oz*l.sgn),l.obj.rotation.y=l.yaw,l.sgn=-l.sgn,l.wake.visible=!1}const h=this.terms[this.dest];this.slotWorld(r,this.tmp),this.cruise=0,this.polyline([[this.tmp[0],this.tmp[1]],[h.ex+h.ox*2,h.ez+h.oz*2],[h.ex-h.ox*(de+6),h.ez-h.oz*(de+6)]],7.5,Math.atan2(-h.ox,-h.oz)),this.phase="land",this.onHorn?.()}}else{const o=this.anim,a=this.terms[this.phase==="board"?r.at:this.dest];o.t=Math.min(o.dur,o.t+t);const c=o.cum[o.cum.length-1],h=o.t/o.dur,l=o.a,f=c*(l*h+(3-2*l)*h*h+(l-2)*h*h*h),d=c/o.dur*(l+2*(3-2*l)*h+3*(l-2)*h*h),u=(m,x)=>{m=Math.min(c,Math.max(0,m));let E=0;for(;E<o.cum.length-2&&o.cum[E+1]<m;)E++;const M=(m-o.cum[E])/(o.cum[E+1]-o.cum[E]||1);x[0]=o.p[2*E]+(o.p[2*E+2]-o.p[2*E])*M,x[1]=o.p[2*E+1]+(o.p[2*E+3]-o.p[2*E+1])*M},A=[0,0],g=[0,0],p=[0,0];if(u(f,A),u(f+1.3,g),u(f-1.3,p),Math.hypot(g[0]-p[0],g[1]-p[1])>.4&&(o.yaw+=Na(Math.atan2(g[0]-p[0],g[1]-p[1])-o.yaw)*(1-Math.exp(-t*9))),this.boats.forEach((m,x)=>{m.obj.position.y=i(m,x)}),this.setRamps(1-Math.exp(-t*2.5)),n.pose(A[0],this.yAt(A[0],A[1],a,r,n.y,n),A[1],o.yaw,d,t),o.t>=o.dur)if(this.phase==="board")this.phase="sail",this.u=0,this.onHorn?.(),this.onToast?.(`⛴ Vapur kalkıyor
${a.name} → ${this.terms[this.dest].name}`,2400);else return this.phase="idle",this.label="",this.cool=!0,this.anim=null,n.place(A[0],A[1],o.yaw),this.onToast?.(`${Qa[a.id]||a.name} vardın`,2200),!1}{const o=this.phase==="sail",a=this.terms[this.phase==="land"?this.dest:r.at],c=o?r.yaw+(r.sgn>0?0:Math.PI):this.phase==="board"?Math.atan2(a.ox,a.oz):Math.atan2(-a.ox,-a.oz),h=1-Math.exp(-t*1.6);this.camYaw+=Na(c-this.camYaw)*(1-Math.exp(-t*3)),this.camA+=((this.phase==="board"?.95:.42)-this.camA)*h,this.camD+=((this.phase==="board"?34:48+46*this.cruise)-this.camD)*h,this.camH+=((this.phase==="board"?13:17+24*this.cruise)-this.camH)*h;const l=r.obj.position.x,f=r.obj.position.z,d=this.camYaw+Math.PI-this.camA,u=Math.sin(this.camYaw),A=Math.cos(this.camYaw),g=4+26*this.cruise;this.cam.x=l+Math.sin(d)*this.camD,this.cam.z=f+Math.cos(d)*this.camD,this.cam.y=this.camH,this.cam.lx=l+u*g,this.cam.ly=3.5,this.cam.lz=f+A*g}return!0}}function L1(s){const t=document.createElement("canvas");t.width=t.height=s;const e=t.getContext("2d"),n=e.createImageData(s,s),i=new Float32Array(s*s);for(let o=0;o<4;o++){const a=4<<o,c=1/(o+1),h=[];for(let l=0;l<(a+1)*(a+1);l++)h.push(Math.random());for(let l=0;l<s;l++)for(let f=0;f<s;f++){const d=f/s*a,u=l/s*a,A=Math.floor(d),g=Math.floor(u),p=d-A,m=u-g,x=h[g*(a+1)+A],E=h[g*(a+1)+(A+1)%a],M=h[(g+1)%a*(a+1)+A],C=h[(g+1)%a*(a+1)+(A+1)%a],v=b=>b*b*(3-2*b);i[l*s+f]+=(x*(1-v(p))+E*v(p))*(1-v(m))*c+(M*(1-v(p))+C*v(p))*v(m)*c}}for(let o=0;o<s;o++)for(let a=0;a<s;a++){const c=i[o*s+(a+1)%s]-i[o*s+(a-1+s)%s],h=i[(o+1)%s*s+a]-i[(o-1+s)%s*s+a],l=(o*s+a)*4;n.data[l]=128+c*160,n.data[l+1]=128+h*160,n.data[l+2]=255,n.data[l+3]=255}e.putImageData(n,0,0);const r=new Ln(t);return r.wrapS=r.wrapT=Is,r}class P1{constructor(t){this.tex=L1(t?128:256),this.tex.repeat.set(160,160),this.mat=new ox({color:"#3f8ba3",specular:"#cfd8dc",shininess:170,normalMap:this.tex,normalScale:new At(.5,.5),transparent:!0,opacity:.94}),this.mesh=new Nt(new Ze(16e3,16e3).rotateX(-Math.PI/2),this.mat),this.mesh.position.y=0,this.mesh.receiveShadow=!1,this.mesh.renderOrder=1,this.mesh.name="sea"}update(t,e,n){this.mesh.position.set(Math.round(n.x/100)*100,0,Math.round(n.z/100)*100),this.tex.offset.set(t*.004%1+this.mesh.position.x/100,t*.0025%1+this.mesh.position.z/100);const i=new Y("#3f8ba3"),r=new Y("#081320");this.mat.color.copy(i).lerp(r,e.night).lerp(new Y("#4d5d66"),Math.max(0,e.fogAmt*.5)),this.mat.specular.setScalar((.24*(1-e.night)+.22*e.night)*(1-e.rainAmt*.5)),this.mat.normalScale.setScalar(.5+e.rainAmt*.4)}}const ii="#0c1420";function Dn(s,t,e,n,i,r=.3){const o=new Yi,a=t*(.5-r);return o.moveTo(-s,-t*.45),o.lineTo(-s,a),o.quadraticCurveTo(-s,t*.42,0,t*.5),o.quadraticCurveTo(s,t*.42,s,a),o.lineTo(s,-t*.45),o.quadraticCurveTo(s*.9,-t*.5,0,-t*.5),o.quadraticCurveTo(-s*.9,-t*.5,-s,-t*.45),Oe(nh(new Ps(o,{depth:n,bevelEnabled:!1,curveSegments:5}).rotateX(-Math.PI/2).scale(1,1,-1).translate(0,e,0)),i)}const Se=(s,t,e,n,i,r,o=0)=>Oe(new te(s,t,e).translate(o,n,i),r),xr=(s,t,e,n,i,r=0)=>Oe(new ee(s,s,t,6).translate(r,e,n),i);function Hl(s,t){const e=new se,[n,i,r]=s;return e.setAttribute("position",new Ht([.02,n[0],n[1],.02,i[0],i[1],.02,r[0],r[1],-.02,n[0],n[1],-.02,r[0],r[1],-.02,i[0],i[1]],3)),e.computeVertexNormals(),Oe(e,t)}function U1(){return ae([Dn(1.3,7.5,-.35,.75,"#f2efe6"),Dn(1.36,7.6,.4,.22,"#2b6ea8"),Se(1.5,1.15,1.7,1.15,-1.4,"#f2efe6"),Se(1.54,.4,1.3,1.35,-1.35,ii),Se(1.7,.08,1.9,1.76,-1.4,"#d7d2c4"),xr(.04,2.6,2,.9,"#6b5a48"),Se(.9,.3,1.1,.75,1.6,"#c9772e")])}function F1(){return ae([Dn(1.45,9,-.3,.8,"#f1c21b",.38),Dn(1.5,9.1,.5,.18,"#1b1b1d",.38),Se(2.2,.9,3.6,1.1,-.8,"#f4f1e8"),Se(2.24,.42,3.2,1.2,-.8,ii),Se(2.3,.08,3.8,1.6,-.8,"#f1c21b"),Se(1.9,.5,.08,1.1,1.05,ii)])}function Q1(){const s=[Dn(2.9,22,-.5,1,"#1d2733"),Dn(3,22.2,.5,1,"#f4f1ea"),Dn(3.03,22.3,.95,.18,"#b3261e"),Se(5.2,1.9,13,2.45,-1.5,"#f4f1ea"),Se(5.26,.8,12,2.6,-1.5,ii),Se(5.6,.12,14,3.46,-1.5,"#d9d5c8"),Se(5.4,.1,11,5.4,-2,"#b3261e"),Se(2.4,1.5,2.4,4.25,3.6,"#f4f1ea"),Se(2.44,.6,2,4.4,3.7,ii)];for(const t of[-2.6,2.6])for(const e of[-7,-3.5,0,3])s.push(xr(.05,1.9,4.45,e,"#d9d5c8",t));return ae(s)}function N1(){return ae([Dn(1.5,11,-.3,.9,"#f6f4ee",.4),Dn(1.54,11.1,.6,.12,"#1f3f66",.4),Se(1.7,.5,3.4,.95,-.6,"#f6f4ee"),Se(1.74,.2,2.8,1,-.6,ii),xr(.07,13,7.1,.9,"#c8c8c4"),Se(.08,.08,4.6,1.9,-1.4,"#c8c8c4"),Hl([[2,.8],[13.3,.8],[2,-3.6]],"#f7f5ef"),Hl([[1.4,1.1],[11.5,1],[1.2,5.2]],"#efeee6")])}function Vl(s){const t=r=>{const o=Math.sin(r*91.7+s*13.3)*43758.5;return o-Math.floor(o)},e=[Dn(8,110,-1.2,2.2,"#7a1f1c",.16),Dn(8.1,110.4,1,3.6,s%2?"#1f2a38":"#22262b",.16),Se(15.6,.3,96,4.75,-3,"#5d6166"),Se(13,11,9,10.3,-44,"#f0eee8"),Se(13.1,.8,8,13.6,-44,ii),Se(13.1,.8,8,11.2,-44,ii),Se(13.1,.8,8,8.8,-44,ii),Se(17,.5,5,15.9,-43,"#f0eee8"),xr(1.4,4.5,18,-47,s%2?"#c9772e":"#1d5fb4"),xr(.12,9,9.4,46,"#d9d5c8")],n=["#b3402a","#2f6f9f","#3f8f5a","#d8a531","#8a8f96","#a34d7a","#d9d5c8"];let i=0;for(let r=-32;r<=38;r+=6.6)for(const o of[-5.4,-1.8,1.8,5.4]){const a=1+Math.floor(t(i++)*3.4);for(let c=0;c<a;c++)e.push(Se(3.3,2.5,6.1,6.2+c*2.55,r,n[Math.floor(t(i++*3+c)*n.length)],o))}return ae(e)}class k1{constructor(t,e,n,i){this.nav=e,this.group=new Ce,this.boats=[],this.near=new Uint8Array(0),this.edges=[],this.anch=[],this.M=new $t,this.q=new je,this.e=new Ve,this.P=new P,this.S=new P(1,1,1);const{ok:r,nx:o,nz:a}=e,c=ih(),h=rf();let l=r;for(let S=0;S<2;S++){const w=new Uint8Array(o*a);for(let F=1;F<a-1;F++)for(let N=1;N<o-1;N++){let U=l[F*o+N];for(let k=-1;k<=1&&U;k++)for(let Q=-1;Q<=1;Q++)if(!l[(F+k)*o+N+Q]){U=0;break}w[F*o+N]=U}l=w}this.wide=l;const f=new Int32Array(o*a).fill(-1),d=[];for(let S=0;S<o*a;S++){if(!r[S]||f[S]>=0)continue;const w=d.length;let F=0;const N=[S];f[S]=w;for(let U=0;U<N.length;U++){const k=N[U];F++;const Q=k%o,q=k/o|0;for(const[j,Z]of[[1,0],[-1,0],[0,1],[0,-1]]){const J=Q+j,rt=q+Z;if(J<0||rt<0||J>=o||rt>=a)continue;const V=rt*o+J;r[V]&&f[V]<0&&(f[V]=w,N.push(V))}}d.push(F)}const u=d.indexOf(Math.max(...d,0)),A=[],g=[];for(let S=0;S<o*a;S++)r[S]&&(f[S]===u?A.push(S):d[f[S]]>60&&g.push(S));for(let S=0;S<o*a;S++){const w=S%o,F=S/o|0;l[S]&&f[S]===u&&(w<3||F<3||w>o-4||F>a-4)&&this.edges.push(S)}if(!A.length){this.anchored=new fe(new se,c,1),this.anchored.count=0;return}const p={fish:{geom:U1(),v:2.4,turn:.9,len:7.5,bob:.1,wake:[3,12,-9],wide:!1,heel:0},taxi:{geom:F1(),v:11,turn:1.3,len:9,bob:.12,wake:[5,30,-19],wide:!1,heel:0},tour:{geom:Q1(),v:5,turn:.7,len:22,bob:.1,wake:[9,40,-30],wide:!1,heel:0},sail:{geom:N1(),v:3.2,turn:.6,len:11,bob:.1,wake:[3,14,-12],wide:!1,heel:.12},cargo0:{geom:Vl(0),v:5.5,turn:.22,len:110,bob:.03,wake:[22,120,-112],wide:!0,heel:0},cargo1:{geom:Vl(1),v:5,turn:.22,len:110,bob:.03,wake:[22,120,-112],wide:!0,heel:0}};{const S=new Int16Array(o*a).fill(-1),w=[];for(let N=0;N<o*a;N++)r[N]||(S[N]=0,w.push(N));for(let N=0;N<w.length;N++){const U=w[N],k=U%o,Q=U/o|0;if(!(S[U]>=15))for(const[q,j]of[[1,0],[-1,0],[0,1],[0,-1]]){const Z=k+q,J=Q+j;if(Z<0||J<0||Z>=o||J>=a)continue;const rt=J*o+Z;S[rt]<0&&(S[rt]=S[U]+1,w.push(rt))}}const F=N=>{const U=N%o,k=N/o|0;for(let Q=0;Q<8;Q++){const q=e.x0+(U+.5)*e.ST+Math.cos(Q*.785)*520,j=e.z0+(k+.5)*e.ST+Math.sin(Q*.785)*520;if(t.kindAt(q,j)!==Gi&&q>t.bounds[0]+60&&q<t.bounds[2]-60&&j>t.bounds[1]+60&&j<t.bounds[3]-60)return!0}return!1};this.near=new Uint8Array(o*a);for(const N of A)S[N]>0&&S[N]<=15&&F(N)&&(this.near[N]=1)}const m=A.filter(S=>this.near[S]),x=m.length>30?m:A,E=S=>S[Math.floor(Math.random()*S.length)],M=(S,w,F=!1)=>{const N=new Ce,U=new Nt(S.geom,c);if(U.castShadow=S.len>15,N.add(U),S.wake){const Q=new Nt(new Ze(S.wake[0],S.wake[1]).rotateX(-Math.PI/2).translate(0,.08,S.wake[2]),h);Q.renderOrder=2,N.add(Q)}const k={k:S,path:[],cum:[],len:0,s:0,v:S.v,obj:N,ph:Math.random()*6,end:w,edge:F};if(this.route(k)){k.s=Math.random()*k.len*.8;{const Q=this.at(k);N.position.set(Q[0],.1,Q[1]),N.rotation.y=Q[2]}this.group.add(N),this.boats.push(k)}},C=S=>Math.max(1,Math.round(S*i));for(let S=0;S<C(5);S++)M(p.fish,E(x));for(let S=0;S<C(4);S++)M(p.taxi,E(x));for(let S=0;S<C(3);S++)M(p.tour,E(x));for(let S=0;S<C(4);S++)M(p.sail,E(x));g.length&&(M(p.fish,E(g)),M(p.taxi,E(g)),M(p.fish,E(g))),this.edges.length>4&&(M(p.cargo0,E(this.edges),!0),M(p.cargo1,E(this.edges),!0));const[v,b,I,_]=t.bounds,y=(S,w)=>t.kindAt(S,w)===Gi;for(let S=0;S<6e3&&this.anch.length<Math.round(30*i);S++){const w=v+Math.random()*(I-v),F=b+Math.random()*(_-b);if(!y(w,F))continue;let N=!0,U=!1;for(let k=0;k<8;k++){const Q=Math.cos(k*.785),q=Math.sin(k*.785);if(!y(w+Q*18,F+q*18)||!y(w+Q*32,F+q*32)){N=!1;break}y(w+Q*85,F+q*85)||(U=!0)}!N||!U||n.some(k=>Math.hypot(k.x-w,k.z-F)<150)||this.anch.some(k=>Math.hypot(k[0]-w,k[1]-F)<45)||this.anch.push([w,F,Math.random()*6.28,Math.random()*6])}this.anchored=new fe(p.fish.geom,c,Math.max(1,this.anch.length)),this.anchored.count=this.anch.length,this.anchored.frustumCulled=!1;const T=["#ffffff","#ffe9e2","#e6f1ff","#eaf7e6","#fff4d8"];this.anch.forEach((S,w)=>this.anchored.setColorAt(w,new Y(T[w%T.length]))),this.group.add(this.anchored)}route(t){const{nx:e,nz:n,x0:i,z0:r,ST:o}=this.nav,a=t.k.wide?this.wide:this.nav.ok;let c=t.end;if(t.edge&&t.len>0)for(let p=0;p<30;p++){const m=this.edges[Math.floor(Math.random()*this.edges.length)];if(Math.hypot(m%e-c%e,(m/e|0)-(c/e|0))>40){c=m;break}}if(!a[c])return!1;const h=new Int32Array(e*n).fill(-2),l=new Int32Array(e*n);h[c]=-1;const f=[c];for(let p=0;p<f.length;p++){const m=f[p],x=m%e,E=m/e|0;for(const[M,C]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const v=x+M,b=E+C;if(v<0||b<0||v>=e||b>=n)continue;const I=b*e+v;!a[I]||h[I]!==-2||(h[I]=m,l[I]=l[m]+1,f.push(I))}}let d=t.edge?this.edges.filter(p=>h[p]!==-2&&l[p]>40):f.filter(p=>l[p]>14&&this.near[p]);if(!d.length&&!t.edge&&(d=f.filter(p=>l[p]>14)),!d.length){if(f.length<8)return!1;d=f.slice(Math.floor(f.length*.7))}const u=d[Math.floor(Math.random()*d.length)];let A=[];for(let p=u;p>=0;p=h[p])A.push([i+(p%e+.5)*o,r+((p/e|0)+.5)*o]);if(A.reverse(),A.length<2)return!1;t.len>0&&!t.edge&&(A[0]=[t.obj.position.x,t.obj.position.z]);for(let p=0;p<3;p++){const m=[A[0]];for(let x=0;x<A.length-1;x++){const E=A[x],M=A[x+1];m.push([E[0]*.75+M[0]*.25,E[1]*.75+M[1]*.25],[E[0]*.25+M[0]*.75,E[1]*.25+M[1]*.75])}m.push(A[A.length-1]),A=m}const g=[0];for(let p=1;p<A.length;p++)g.push(g[p-1]+Math.hypot(A[p][0]-A[p-1][0],A[p][1]-A[p-1][1]));return t.path=A.flat(),t.cum=g,t.len=g[g.length-1],t.s=0,t.end=u,t.len>1}at(t){let e=0,n=t.cum.length-1;for(;e<n;){const l=e+n+1>>1;t.cum[l]<=t.s?e=l:n=l-1}const i=Math.min(e,t.cum.length-2),r=(t.s-t.cum[i])/(t.cum[i+1]-t.cum[i]||1),o=t.path[2*i],a=t.path[2*i+1],c=t.path[2*i+2],h=t.path[2*i+3];return[o+(c-o)*r,a+(h-a)*r,Math.atan2(c-o,h-a)]}update(t,e,n){for(const i of this.boats){const r=i.obj,o=i.k,a=Math.sin(r.rotation.y),c=Math.cos(r.rotation.y);let h=o.v;const l=(A,g,p)=>{const m=A-r.position.x,x=g-r.position.z,E=m*a+x*c;E>0&&E<o.len*1.2+p+30&&Math.abs(m*c-x*a)<p+8&&(h=Math.min(h,o.v*.15))};if(!o.wide){for(const A of this.boats)A!==i&&A.k.len>=o.len&&l(A.obj.position.x,A.obj.position.z,A.k.len*.5);for(const A of n)l(A.position.x,A.position.z,18)}if(i.v+=(h-i.v)*Math.min(1,t*.8),i.s+=i.v*t,i.s>=i.len){const A=i.edge;if(this.route(i)||(i.s=0),A){const g=this.at(i);r.position.set(g[0],.1,g[1]),r.rotation.y=g[2]}}const f=this.at(i);r.position.set(f[0],.1+Math.sin(e*1.1+i.ph)*o.bob,f[1]);let d=f[2]-r.rotation.y;d=Math.atan2(Math.sin(d),Math.cos(d));const u=d*Math.min(1,t*o.turn);r.rotation.y+=u,r.rotation.z=Math.sin(e*.9+i.ph)*(o.len>50?.004:.03)+(o.turn>1?-u/Math.max(t,.001)*.25:0)+o.heel,r.rotation.x=Math.sin(e*1.3+i.ph*2)*(o.len>50?.002:.015)-(o.turn>1?.03*i.v/o.v:0),r.children[1]&&(r.children[1].visible=i.v>o.v*.3)}for(let i=0;i<this.anch.length;i++){const r=this.anch[i];this.e.set(Math.sin(e*1.2+r[3])*.03,r[2]+Math.sin(e*.13+r[3])*.25,Math.sin(e*.9+r[3]*2)*.05,"YXZ"),this.q.setFromEuler(this.e),this.P.set(r[0],.05+Math.sin(e*1.1+r[3])*.08,r[1]),this.M.compose(this.P,this.q,this.S),this.anchored.setMatrixAt(i,this.M)}this.anchored.instanceMatrix.needsUpdate=!0}get count(){return this.boats.length+this.anch.length}}function mi(s,t){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv");const e=new Y(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[r*3]=e.r,i[r*3+1]=e.g,i[r*3+2]=e.b;return s.setAttribute("color",new oe(i,3)),s.clearGroups(),s}const ie=(s,t,e,n,i,r,o)=>mi(new te(s,t,e).translate(n,i,r),o),yn=(s,t,e,n,i,r=0)=>mi(new ee(s,s,t,6).translate(e,r+t/2,n),i),so=(s,t,e,n,i,r=0)=>mi(new ee(s,s,.03,t).rotateY(r).rotateX(Math.PI/2).translate(0,e,n),i),Fn=s=>ae(s),Ri={bin:()=>Fn([yn(.035,1,0,0,"#3b3d40"),ie(.36,.5,.28,0,.82,.12,"#4d6b58"),ie(.38,.05,.3,0,1.09,.12,"#33473b"),ie(.2,.06,.01,0,.98,.265,"#1d2a22")]),shelter:()=>Fn([ie(4.3,.1,1.7,0,2.55,0,"#3a3f45"),ie(4.3,.22,.12,0,2.42,.8,"#c8302a"),ie(4,1.75,.05,0,1.45,-.78,"#a9c7d2"),ie(.05,1.75,1.3,-2,1.45,-.1,"#a9c7d2"),yn(.05,2.5,-2.05,-.78,"#3a3f45"),yn(.05,2.5,2.05,-.78,"#3a3f45"),yn(.05,2.5,-2.05,.6,"#3a3f45"),yn(.05,2.5,2.05,.6,"#3a3f45"),ie(2.6,.07,.42,-.4,.5,-.5,"#8a5a33"),ie(.06,.5,.36,-1.5,.25,-.5,"#3a3f45"),ie(.06,.5,.36,.7,.25,-.5,"#3a3f45"),yn(.04,2.9,2.6,.5,"#8d9399"),ie(.5,.5,.05,2.6,2.65,.5,"#1d5fb4"),ie(.24,.3,.06,2.6,2.65,.5,"#f3f1ea"),ie(.5,.22,.05,2.6,2.24,.5,"#f3f1ea")]),bench:()=>Fn([ie(1.8,.07,.5,0,.46,0,"#8a5a33"),ie(1.8,.42,.06,0,.78,-.24,"#8a5a33"),ie(.07,.46,.5,-.8,.23,0,"#2f3134"),ie(.07,.46,.5,.8,.23,0,"#2f3134"),ie(.07,.5,.07,-.8,.72,-.24,"#2f3134"),ie(.07,.5,.07,.8,.72,-.24,"#2f3134")]),planter:()=>Fn([ie(.9,.5,.9,0,.25,0,"#b8b2a6"),ie(.96,.07,.96,0,.5,0,"#a39c8e"),mi(new vs(.46,1).scale(1,.75,1).translate(0,.82,0),"#4d7d3a"),...[[.2,1.1,.15,"#e2476b"],[-.22,1.05,-.1,"#f0c330"],[.05,1.14,-.25,"#f2f0ea"],[-.1,1.08,.28,"#e2476b"],[.3,.98,-.2,"#f0c330"],[-.3,.96,.18,"#f2f0ea"]].map(([s,t,e,n])=>mi(new vs(.09,0).translate(s,t,e),n))]),board:()=>Fn([yn(.05,.9,-.45,0,"#3a3f45"),yn(.05,.9,.45,0,"#3a3f45"),ie(1.36,1.96,.16,0,1.88,0,"#2f3134")]),kiosk:()=>Fn([ie(2.6,2.3,2,0,1.15,0,"#ffffff"),ie(2.9,.14,2.5,0,2.38,.15,"#c8302a"),ie(2,.9,.05,0,1.55,1,"#1c2530"),ie(2.3,.08,.5,0,1.05,1.2,"#d9d5c8"),ie(2.4,.38,.06,0,2.12,1.02,"#f1c21b"),ie(.5,.9,.4,-1.75,.45,.7,"#c8302a"),ie(.5,.5,.4,1.75,.25,.6,"#2f6f9f")]),sign0:()=>Fn([yn(.03,2.5,0,0,"#8d9399"),so(.34,8,2.25,.03,"#c8201c",Math.PI/8),ie(.4,.1,.02,0,2.25,.055,"#f6f4ee")]),sign1:()=>Fn([yn(.03,2.5,0,0,"#8d9399"),so(.33,16,2.25,.03,"#c8201c"),so(.25,16,2.25,.045,"#f6f4ee"),ie(.09,.2,.02,-.08,2.25,.065,"#15171a"),ie(.13,.2,.02,.07,2.25,.065,"#15171a"),ie(.05,.1,.022,.07,2.25,.066,"#f6f4ee")]),sign2:()=>Fn([yn(.03,2.5,0,0,"#8d9399"),so(.32,16,2.25,.03,"#1d5fb4"),ie(.08,.3,.02,0,2.2,.055,"#f6f4ee"),mi(new ee(.13,.13,.02,3).rotateX(Math.PI/2).rotateZ(Math.PI).translate(0,2.4,.055),"#f6f4ee")]),sign3:()=>Fn([yn(.03,2.5,0,0,"#8d9399"),ie(.6,.6,.03,0,2.2,.03,"#1d5fb4"),mi(new ee(.26,.26,.02,3).rotateX(Math.PI/2).translate(0,2.17,.05),"#f6f4ee"),ie(.06,.2,.022,0,2.15,.062,"#15171a"),mi(new vs(.045,0).translate(0,2.3,.06),"#15171a")])};function z1(){const s=document.createElement("canvas");s.width=1024,s.height=384;const t=s.getContext("2d");[["#0e4c7a","#ffffff","BOĞAZ","TURU","her gün 10.00"],["#b3261e","#fff3d6","TAZE","ÇAY","demlikte"],["#f1c21b","#2a1b10","LOKUM","BAKLAVA","1890’dan beri"],["#1f6b4a","#f6f4ee","KONSER","CUMARTESİ","sahilde 21.00"]].forEach(([i,r,o,a,c],h)=>{const l=h*256;t.fillStyle=i,t.fillRect(l,0,256,384),t.fillStyle="rgba(255,255,255,0.10)",t.beginPath(),t.arc(l+200,70,120,0,7),t.fill(),t.beginPath(),t.arc(l+40,340,90,0,7),t.fill(),t.fillStyle=r,t.textAlign="center",t.font="800 54px system-ui, sans-serif",t.fillText(o,l+128,150,230),t.fillText(a,l+128,215,230),t.font="500 26px system-ui, sans-serif",t.fillText(c,l+128,280,230),t.fillRect(l+78,300,100,5)});const n=new Ln(s);return n.colorSpace=Be,n.anisotropy=4,n}function O1(s){const t=e=>{const n=new Ze(1.24,1.84);e&&n.rotateY(Math.PI),n.translate(0,1.88,e?-.085:.085);const i=n.attributes.uv;for(let r=0;r<i.count;r++)i.setX(r,(s+i.getX(r))/4);return n};return ae([t(!1),t(!0)])}const G1=["#efe6d2","#d6e3ec"].map(s=>new Y(s)),H1={0:[.3,!1,.05,1.5,[0]],1:[.8,!0,0,0,[-1.5,0,1.5]],2:[.5,!1,.16,4,[-.5,.5]],3:[.55,!1,.22,5,[0]],4:[.3,!0,0,0,[-.45,.45]],5:[1.2,!0,0,0,[-.6,.6]],6:[.2,!1,.04,2,[0]]};class V1{constructor(t,e,n){this.items=t,this.heightAt=e,this.radius=n,this.group=new Ce,this.down=new Map,this.anim=0,this.cgrid=new Map,this.qa=new je,this.ax=new P,this.onKnock=null,this.cells=new Map,this.last=new At(1e9,1e9),this.mesh={},this.m4=new $t,this.q=new je,this.P=new P,this.S=new P(1,1,1),this.up=new P(0,1,0);for(let a=0;a<t.length;a+=5){const c=Math.floor(t[a+1]/2e3)*4096+Math.floor(t[a+2]/2e3);let h=this.cells.get(c);h||this.cells.set(c,h=[]),h.push(a)}for(let a=0;a<t.length;a+=5){const c=Math.floor(t[a+1]/100)*100003+Math.floor(t[a+2]/100);let h=this.cgrid.get(c);h||this.cgrid.set(c,h=[]),h.push(a)}const i=new pe({vertexColors:!0}),r=(a,c,h,l,f=i)=>{const d=new fe(c,f,h);d.count=0,d.frustumCulled=!1,d.castShadow=l,d.receiveShadow=!0,this.group.add(d),this.mesh[a]=d},o=n>240?1:.6;r("0",Ri.bin(),Math.round(520*o),!1),r("1",Ri.shelter(),Math.round(60*o),!0),r("2",Ri.bench(),Math.round(140*o),!1),r("3",Ri.planter(),Math.round(320*o),!1),r("4",Ri.board(),Math.round(48*o),!0),r("5",Ri.kiosk(),12,!0);for(let a=0;a<4;a++)r("6"+a,Ri["sign"+a](),Math.round(110*o),!1);this.adMat=new pe({map:z1(),emissive:16777215,emissiveIntensity:0}),this.adMat.emissiveMap=this.adMat.map;for(let a=0;a<4;a++)r("a"+a,O1(a),Math.round(16*o),!1,this.adMat)}night(t){this.adMat.emissiveIntensity=t*.75}query(t,e,n){const i=Math.floor(t/10),r=Math.floor(e/10);for(let o=-1;o<=1;o++)for(let a=-1;a<=1;a++){const c=this.cgrid.get((i+o)*100003+r+a);if(c)for(const h of c){if(this.down.has(h))continue;const l=this.items[h+1]/10,f=this.items[h+2]/10;if(Math.abs(l-t)>8||Math.abs(f-e)>8)continue;const d=this.items[h],u=H1[d];if(!u)continue;const A=this.items[h+3]/100,g=Math.cos(A),p=-Math.sin(A);for(const m of u[4])n.push({x:l+g*m,z:f+p*m,r:u[0],solid:u[1],slow:u[2],dmg:u[3],hit:u[1]?void 0:(x,E,M)=>{this.down.has(h)||(this.down.set(h,{dx:x,dz:E,t:0}),this.anim++,this.onKnock?.(d,M))}})}}}tick(t,e,n){if(!this.anim)return;let i=0;for(const r of this.down.values())r.t<1&&(r.t=Math.min(1,r.t+t*2.8),r.t<1&&i++);this.anim=i,this.update(e,n,!0)}update(t,e,n=!1){if(!n&&Math.hypot(this.last.x-t,this.last.y-e)<45)return;if(!n)this.last.set(t,e);else if(this.last.x>1e8)return;t=this.last.x,e=this.last.y;const i={};for(const d in this.mesh)i[d]=0;const r=this.radius,o=Math.floor((t-r)/200),a=Math.floor((t+r)/200),c=Math.floor((e-r)/200),h=Math.floor((e+r)/200);let l;const f=(d,u,A,g,p,m)=>{const x=this.mesh[d],E=i[d];if(!(E>=x.instanceMatrix.count)){if(this.q.setFromAxisAngle(this.up,p),l){const M=1-(1-l.t)*(1-l.t);this.qa.setFromAxisAngle(this.ax.set(l.dz,0,-l.dx),1.48*M),this.q.premultiply(this.qa),A+=.12*M}this.P.set(u,A,g),this.m4.compose(this.P,this.q,this.S),x.setMatrixAt(E,this.m4),m&&x.setColorAt(E,m),i[d]=E+1}};for(let d=o;d<=a;d++)for(let u=c;u<=h;u++){const A=this.cells.get(d*4096+u);if(A)for(const g of A){const p=this.items[g+1]/10,m=this.items[g+2]/10,x=Math.hypot(p-t,m-e);if(x>r)continue;const E=this.items[g],M=this.items[g+3]/100,C=this.items[g+4];if(x>r*.6&&(E===0||E===3||E===2))continue;const v=this.heightAt(p,m)+(E===6||E===4||E===0?.1:.12);l=this.down.get(g),E===6?f("6"+C,p,v,m,M):E===4?(f("4",p,v,m,M),f("a"+C,p,v,m,M)):E===5?f("5",p,v,m,M,G1[C%2]):f(String(E),p,v,m,M)}}for(const d in this.mesh){const u=this.mesh[d];u.count=i[d],u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)}}}const Wl=3,W1=9.75;class q1{constructor(t,e,n){this.group=new Ce,this.obstacles=[],this.carPos=[],this.lines=[],this.trams=[],this.onBell=null,this.blocked=null,this.light=null,this.A=new P,this.B=new P,this.M=new $t,this.q=new je,this.e=new Ve,this.S=new P(1,1,1);const i=[];for(const a of t){const c=[];for(let u=0;u+2<a.length;u+=2){const A=Math.hypot(a[u+2]-a[u],a[u+3]-a[u+1]),g=Math.max(1,Math.round(A/4));for(let p=u===0?0:1;p<=g;p++){const m=a[u]+(a[u+2]-a[u])*p/g,x=a[u+1]+(a[u+3]-a[u+1])*p/g,E=n.H(m,x),M=e.deckAt(m,x,E+6);c.push(m,(M!==null&&M>E+.8?M:Math.max(E,.4))+.05,x)}}const h=c.length/3;if(h<3)continue;for(let u=0;u<2;u++)for(let A=1;A<h-1;A++)c[3*A+1]=(c[3*A-2]+2*c[3*A+1]+c[3*A+4])/4;const l=new Float32Array(c),f=new Float32Array(h);for(let u=1;u<h;u++)f[u]=f[u-1]+Math.hypot(l[3*u]-l[3*u-3],l[3*u+2]-l[3*u-1]);const d={p:l,cum:f,len:f[h-1]};this.lines.push(d);for(let u=0;u<h-1;u++){const A=l[3*u],g=l[3*u+1],p=l[3*u+2],m=l[3*u+3],x=l[3*u+4],E=l[3*u+5];let M=-(E-p),C=m-A;const v=Math.hypot(M,C)||1;M/=v,C/=v;for(const b of[-.72,.72]){const I=[A+M*(b-.05),g,p+C*(b-.05)],_=[A+M*(b+.05),g,p+C*(b+.05)],y=[m+M*(b-.05),x,E+C*(b-.05)],T=[m+M*(b+.05),x,E+C*(b+.05)];i.push(...I,...y,...T,...I,...T,..._)}}if(d.len>=600){const u=Math.max(1,Math.round(d.len/1700));for(let A=0;A<u;A++)this.trams.push({line:d,s:30+(d.len-60)*(A+.37)/u,wait:0,next:0,v:0})}}for(const a of this.trams)a.next=a.s+200+Math.random()*250;for(const a of this.lines){const c=a.p.length/3,h=a.p[3*c-3],l=a.p[3*c-1];let f=90;for(const d of this.lines){if(d===a||d.len<300)continue;const u=Math.hypot(d.p[0]-h,d.p[2]-l);u<f&&(f=u,a.next=d)}}const r=new se;r.setAttribute("position",new Ht(i,3)),r.computeVertexNormals();const o=new Nt(r,new pe({color:"#2c2e33",side:on,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-10}));o.frustumCulled=!1,o.renderOrder=3,this.group.add(o),this.mesh=new fe(f1(),ef(),Math.max(1,this.trams.length*Wl)),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.castShadow=!0,this.group.add(this.mesh)}setSignals(t,e){this.light=e;for(const n of this.lines){n.sig=[];const i=n.cum.length;for(const r of t){let o=-1,a=6;for(let u=0;u<i;u++){const A=n.p[3*u]-r.node.x;if(A>6||A<-6)continue;const g=Math.hypot(A,n.p[3*u+2]-r.node.z);g<a&&(a=g,o=u)}if(o<0)continue;const c=Math.max(0,o-2),h=Math.min(i-1,o+2);let l=n.p[3*h]-n.p[3*c],f=n.p[3*h+2]-n.p[3*c+2];const d=Math.hypot(l,f)||1;l/=d,f/=d,n.sig.push({s:n.cum[o],node:r.node.id,stop:r.stop,dx:l,dz:f})}n.sig.sort((r,o)=>r.s-o.s)}}at(t,e,n){e=Math.max(0,Math.min(t.len-.01,e));let i=0,r=t.cum.length-1;for(;i<r;){const c=i+r+1>>1;t.cum[c]<=e?i=c:r=c-1}const o=Math.min(i,t.cum.length-2),a=(e-t.cum[o])/(t.cum[o+1]-t.cum[o]||1);return n.set(t.p[3*o]+(t.p[3*o+3]-t.p[3*o])*a,t.p[3*o+1]+(t.p[3*o+4]-t.p[3*o+1])*a,t.p[3*o+2]+(t.p[3*o+5]-t.p[3*o+2])*a)}update(t,e,n){let i=0;this.obstacles.length=0,this.carPos.length=0;for(const r of this.trams){const o=this.at(r.line,r.s,this.A),a=Math.hypot(o.x-e,o.z-n);if(r.wait>0)r.wait-=t,r.v=0,r.wait<=0&&a<170&&this.onBell?.(a);else{if(r.v+=Math.sign(9.5-r.v)*Math.min(Math.abs(9.5-r.v),1.2*t),r.next-r.s<30&&(r.v=Math.min(r.v,Math.max(.6,Math.sqrt(2*Math.max(0,r.next-r.s))))),this.light&&r.line.sig)for(const c of r.line.sig){const h=c.s-c.stop-1-(r.s+4.7);if(h<-2)continue;if(h>45)break;const l=this.light(c.node,c.dx,c.dz);l!=="g"&&!(l==="y"&&h<r.v*1.2)&&(r.v=Math.min(r.v,Math.sqrt(2*1.3*Math.max(0,h))));break}if(r.stuck=r.v<.2?(r.stuck||0)+t:0,(r.stuck||0)>14&&(r.stuck=0),a<320&&this.blocked&&(r.stuck||0)<8){const c=this.at(r.line,r.s+4.7+5,this.B),h=this.blocked(c.x,c.z),l=this.at(r.line,r.s+4.7+11,this.B);h?r.v=Math.max(0,r.v-9*t):this.blocked(l.x,l.z)&&(r.v=Math.min(r.v,2.5))}r.s+=r.v*t,r.s>=r.line.len-2?(r.line.next&&(r.line=r.line.next),r.s=30,r.next=150+Math.random()*250,r.wait=9,r.v=0):r.s>=r.next&&(r.wait=7,r.next=r.s+380+Math.random()*220)}if(!(a>700))for(let c=0;c<Wl;c++){const h=r.s-c*W1;if(h<5)continue;const l=this.at(r.line,h+3.2,this.A),f=this.at(r.line,h-3.2,this.B),d=l.x-f.x,u=l.y-f.y,A=l.z-f.z;if(this.e.set(-Math.atan2(u,Math.hypot(d,A)),Math.atan2(d,A),0,"YXZ"),this.q.setFromEuler(this.e),l.add(f).multiplyScalar(.5),this.M.compose(l,this.q,this.S),this.mesh.setMatrixAt(i++,this.M),this.carPos.push(l.x,l.z,d/6.4,A/6.4),a<70)for(const g of[-3,0,3])this.obstacles.push({x:l.x+d/6.4*g,z:l.z+A/6.4*g,r:1.55,vx:d/6.4*r.v,vz:A/6.4*r.v})}}this.mesh.count=i,this.mesh.instanceMatrix.needsUpdate=!0}dots(){const t=[];for(const e of this.trams){const n=this.at(e.line,e.s,this.A);t.push([n.x,n.z])}return t}}class X1{constructor(t,e){this.G=t,this.gulls=[],this.flocks=[],this.timer=0,this.uTime={value:0},this.nearest={d:1e9,sea:!1},this.M=new $t,this.q=new je,this.e=new Ve,this.P=new P,this.S=new P(1.5,1.5,1.5);const n=(c,h)=>{c=c.index?c.toNonIndexed():c,c.deleteAttribute("uv"),c.deleteAttribute("normal");const l=new Y(h),f=c.attributes.position.count,d=new Float32Array(f*3);for(let u=0;u<f;u++)d[3*u]=l.r,d[3*u+1]=l.g,d[3*u+2]=l.b;return c.setAttribute("color",new oe(d,3)),c},i=c=>{const h=new se,l=.05*c,f=.36*c,d=.68*c;h.setAttribute("position",new Ht([l,0,.12,f,0,.1,f,0,-.1,l,0,.12,f,0,-.1,l,0,-.1,f,0,.1,d,0,-.02,f,0,-.1],3));const u=[.86,.88,.9],A=[.2,.21,.23];return h.setAttribute("color",new Ht([...u,...u,...u,...u,...u,...u,...u,...A,...u],3)),h},r=ae([n(new we(1,6,5).scale(.07,.065,.24),"#f4f4f0"),n(new ur(.02,.07,4).rotateX(Math.PI/2).translate(0,0,.27),"#e0a020"),i(1),i(-1)]),o=new ke({vertexColors:!0,side:on});o.onBeforeCompile=c=>{c.uniforms.uTime=this.uTime,c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 float fl = sin(uTime * 6.5 + instanceMatrix[3][0] * 0.31 + instanceMatrix[3][2] * 0.17);
 transformed.y += abs(position.x) * (0.25 + fl * 0.55) - 0.1 * step(0.3, abs(position.x)) * (abs(position.x) - 0.3) * (1.0 + fl);
#endif`)},this.mesh=new fe(r,o,e),this.mesh.frustumCulled=!1,this.mesh.count=0;const a=Math.max(2,Math.round(e/6));for(let c=0;c<a;c++)this.flocks.push({x:1e9,z:0,tx:0,tz:0,sea:!1});for(let c=0;c<e;c++)this.gulls.push({f:c%a,r:7+Math.random()*24,h:9+Math.random()*20,a:Math.random()*6.28,w:(Math.random()<.5?-1:1)*(6+Math.random()*3)})}update(t,e,n,i,r){if(this.uTime.value=e,this.mesh.visible=r<.75,!this.mesh.visible){this.nearest.d=1e9;return}this.timer-=t,this.timer<=0&&(this.timer=5,this.flocks.forEach((o,a)=>{let c=null;for(let h=0;h<14;h++){const l=Math.random()*6.28,f=50+Math.random()*220,d=n+Math.cos(l)*f,u=i+Math.sin(l)*f;this.G.kindAt(d,u)===1&&(!c||f<c[2])&&(c=[d,u,f])}if(o.sea=!!c,!c){const h=a*2.4+e*.05;c=[n+Math.cos(h)*70,i+Math.sin(h)*70,0]}o.tx=c[0],o.tz=c[1],Math.hypot(o.x-n,o.z-i)>600&&(o.x=o.tx,o.z=o.tz)})),this.nearest.d=1e9;for(const o of this.flocks){const a=Math.min(1,t*.25);o.x+=(o.tx-o.x)*a,o.z+=(o.tz-o.z)*a;const c=Math.hypot(o.x-n,o.z-i);c<this.nearest.d&&(this.nearest.d=c,this.nearest.sea=o.sea)}this.gulls.forEach((o,a)=>{const c=this.flocks[o.f];o.a+=o.w/o.r*t;const h=o.r*(1+.25*Math.sin(o.a*.37+a));this.P.set(c.x+Math.cos(o.a)*h,o.h+(c.sea?0:14)+Math.sin(o.a*.6+a)*2.5,c.z+Math.sin(o.a)*h);const l=Math.sign(o.w);this.e.set(0,Math.atan2(-Math.sin(o.a)*l,Math.cos(o.a)*l),-.4*l,"YXZ"),this.q.setFromEuler(this.e),this.M.compose(this.P,this.q,this.S),this.mesh.setMatrixAt(a,this.M)}),this.mesh.count=this.gulls.length,this.mesh.instanceMatrix.needsUpdate=!0}}function Y1(s){const t=c=>new Y(c),e=[],n=(c,h)=>{c=c.index?c.toNonIndexed():c,c.deleteAttribute("uv");const l=c.attributes.position.count,f=new Float32Array(l*3);for(let d=0;d<l;d++)f[3*d]=h.r,f[3*d+1]=h.g,f[3*d+2]=h.b;return c.setAttribute("color",new oe(f,3)),c},i=(c,h,l,f,d,u,A)=>n(new te(c,h,l).translate(f,d,u),t(A)),r=[];r.push(i(1.5,.55,.78,0,.82,0,"#b3261e"),i(1.56,.05,.84,0,1.11,0,"#e8e2d2"),i(1.5,.05,.78,0,1.65,0,"#b3261e"));for(const[c,h]of[[-.72,-.36],[.72,-.36],[-.72,.36],[.72,.36]])r.push(i(.04,1,.04,c,1.62,h,"#e8e2d2"));for(let c=0;c<6;c++)r.push(i(.3,.05,1.06,-.75+c*.3,2.14,0,c%2?"#f2efe6":"#c8281e"));for(const c of[-.5,.5])r.push(n(new ee(.24,.24,.06,14).rotateX(Math.PI/2).translate(c,.24,.42),t("#2a2c30")),n(new ee(.24,.24,.06,14).rotateX(Math.PI/2).translate(c,.24,-.42),t("#2a2c30")));for(let c=0;c<18;c++){const h=Math.floor(c/6),l=c%6;r.push(n(new Rs(.09,.034,5,10).rotateX(Math.PI/2-.25).translate(-.58+l*.232,1.19+h*.075,.18-h*.14),t(c%4?"#b5732a":"#9c5f1f")))}r.push(eh(sf(),"#f1ede4").translate(0,0,-.85));const o=ae(r);for(const[c,h,l,f]of s)e.push(o.clone().rotateY(f).translate(c,h,l));const a=new Nt(e.length?ae(e):new se,new pe({vertexColors:!0}));return a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1,a}const Nn=(s,t)=>{s=s.index?s.toNonIndexed():s,s.deleteAttribute("uv");const e=new Y(t),n=s.attributes.position.count,i=new Float32Array(n*3);for(let r=0;r<n;r++)i[3*r]=e.r,i[3*r+1]=e.g,i[3*r+2]=e.b;return s.setAttribute("color",new oe(i,3)),s},To=["#c0392b","#2e6f9e","#e9e4d2","#3d8b5f","#d8a23a","#6a4c93","#8a8f96","#30343c","#e07b39"];function J1(s,t,e){const n=[];if(!e)return new Ce;let i=0;const r=(a,c)=>{const h=Math.sin(a*12.9898+c*78.233)*43758.5453;return h-Math.floor(h)};for(const a of s.ways){if(!a.bridge||!a.ys||a.code>3)continue;let c=!1;for(let h=0;h<a.pts.length;h+=2)if(Math.hypot(a.pts[h]-e.x,a.pts[h+1]-e.z)<230){c=!0;break}if(c)for(let h=1;h<a.pts.length/2-1&&i<40;h++){const l=a.pts[2*h],f=a.pts[2*h+1];if(t.kindAt(l,f)!==1||Math.hypot(l-e.x,f-e.z)>230)continue;let d=a.pts[2*h+2]-a.pts[2*h-2],u=a.pts[2*h+3]-a.pts[2*h-1];const A=Math.hypot(d,u)||1;d/=A,u/=A;for(const g of[-1,1]){if(r(l+g,f)>.42||i>=40)continue;const p=a.width/2+.45,m=l-u*g*p+d*(r(f,l)-.5)*3,x=f+d*g*p+u*(r(f,l)-.5)*3,E=Math.atan2(-u*g,d*g),M=a.ys[h]+.08,C=ae([eh(sf(i%3?"#30343c":"#4a5568"),To[i%To.length]),Nn(new ee(.012,.02,3.4,4).rotateX(.95).translate(.18,1.75,1.55),"#2a2a2a"),Nn(new te(.28,.3,.2).translate(.45,.15,.1),i%2?"#2e6f9e":"#c9ccd0")]);n.push(C.rotateY(E).translate(m,M,x)),i++}}}const o=new Nt(n.length?ae(n):new se,new pe({vertexColors:!0}));return o.castShadow=!0,o}function K1(s){const t=[];let e=0;for(const[i,r,o,a]of s){const c=[];for(let h=0;h<4;h++){const l=h%2*2.6-1.3,f=Math.floor(h/2)*2.6;c.push(Nn(new ee(.42,.42,.04,10).translate(l,.72,f),"#e8e2d2"),Nn(new ee(.03,.03,.7,5).translate(l,.36,f),"#2b2d31"),Nn(new ee(.035,.03,.09,6).translate(l+.12,.78,f+.05),"#b3261e"),Nn(new ee(.035,.03,.09,6).translate(l-.14,.78,f-.08),"#b3261e"));for(let d=0;d<3;d++){const u=d*2.1+h,A=l+Math.cos(u)*.85,g=f+Math.sin(u)*.85;c.push(Nn(new ee(.17,.15,.44,8).translate(A,.22,g),"#8a5a33")),(e+d+h)%4!==0&&c.push(eh(nf(),To[(e+d*2+h)%To.length]).rotateY(Math.atan2(l-A,f-g)).translate(A,0,g))}}t.push(ae(c).rotateY(a).translate(i,r,o)),e++}const n=new Nt(t.length?ae(t):new se,new pe({vertexColors:!0}));return n.castShadow=!0,n.receiveShadow=!0,n}class j1{constructor(t,e){this.G=t,this.R=e,this.uTime={value:0},this.N=16,this.fx=0,this.fz=0,this.state="none",this.t=0,this.cool=2,this.b=[],this.onFlush=null,this.M=new $t,this.q=new je,this.e=new Ve,this.P=new P,this.S=new P;const n=o=>{const a=new se;return a.setAttribute("position",new Ht([.03*o,.02,.07,.3*o,.02,.02,.03*o,.02,-.08],3)),Nn(a,"#6f7782")},i=ae([Nn(new we(1,6,5).scale(.06,.065,.13).translate(0,.07,0),"#8a919c"),Nn(new we(.04,5,4).translate(0,.14,.11),"#5d6b78"),n(1),n(-1)].map(o=>(o.deleteAttribute("normal"),o))),r=new ke({vertexColors:!0,side:on});r.onBeforeCompile=o=>{o.uniforms.uTime=this.uTime,o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <begin_vertex>",`#include <begin_vertex>
#ifdef USE_INSTANCING
 transformed.y += abs(position.x) * sin(uTime * 22.0 + instanceMatrix[3][0] * 3.1) * 0.9;
#endif`)},this.mesh=new fe(i,r,this.N),this.mesh.count=0,this.mesh.frustumCulled=!1;for(let o=0;o<this.N;o++)this.b.push({ox:0,oz:0,a:0,va:0,vx:0,vz:0})}update(t,e,n,i){if(this.uTime.value=e,this.t+=t,this.state==="none"||this.state==="ground"&&Math.hypot(this.fx-n.x,this.fz-n.z)>170){if(this.state="none",this.mesh.count=0,this.cool-=t,this.cool>0||i>.6)return;this.cool=2.5;for(let o=0;o<24;o++){const a=Math.random()*6.28,c=25+Math.random()*90,h=n.x+Math.cos(a)*c,l=n.z+Math.sin(a)*c;if(!(this.G.kindAt(h,l)!==3||this.R.nearest(h,l,5,f=>f.code<=6))){this.fx=h,this.fz=l,this.state="ground";for(const f of this.b){const d=Math.random()*6.28,u=Math.sqrt(Math.random())*4.5;f.ox=Math.cos(d)*u,f.oz=Math.sin(d)*u,f.a=Math.random()*6.28,f.va=0}break}}if(this.state==="none")return}if(this.state==="ground"&&n.speed>1.5&&Math.hypot(this.fx-n.x,this.fz-n.z)<11){this.state="fly",this.t=0,this.onFlush?.();const o=Math.atan2(this.fz-n.z,this.fx-n.x);for(const a of this.b){const c=o+(Math.random()-.5)*1.6,h=6+Math.random()*3;a.vx=Math.cos(c)*h,a.vz=Math.sin(c)*h}}if(this.state==="fly"&&this.t>7){this.state="none",this.cool=5,this.mesh.count=0;return}const r=this.G.H(this.fx,this.fz);this.b.forEach((o,a)=>{if(this.state==="ground"){Math.random()<t*.5&&(o.va=(Math.random()-.5)*3),o.a+=o.va*t,o.va*=.96;const c=Math.abs(o.va)>.3?0:.25;o.ox+=Math.sin(o.a)*c*t,o.oz+=Math.cos(o.a)*c*t;const h=this.fx+o.ox,l=this.fz+o.oz;this.P.set(h,this.G.H(h,l)+.03,l),this.e.set(.25+.25*Math.max(0,Math.sin(e*5+a*1.7)),o.a,0,"YXZ"),this.S.set(.3,1.3,1.3)}else{const c=this.t,h=this.fx+o.ox+o.vx*c,l=this.fz+o.oz+o.vz*c,f=r+.2+9*(1-Math.exp(-c*.7))+Math.sin(c*2+a)*.4;this.P.set(h,f,l),this.e.set(-.25,Math.atan2(o.vx,o.vz),0,"YXZ"),this.S.set(1.5,1.5,1.5)}this.q.setFromEuler(this.e),this.M.compose(this.P,this.q,this.S),this.mesh.setMatrixAt(a,this.M)}),this.mesh.count=this.N,this.mesh.instanceMatrix.needsUpdate=!0}}class Z1{constructor(t,e){this.base=t,this.far=e,this.group=new Ce,this.tiles=[],this.mat=new pe({vertexColors:!0,flatShading:!0,side:on}),this.wallKeys=new Set,this.wallData=new Map,this.CS=500,this.near=[],this.nearKey="",this.busy=0,this.ready=!1,this.onWalls=null,fetch(t+"index.json").then(n=>n.json()).then(n=>{this.tiles=n.tiles.map(i=>({i:i[0],j:i[1],x:i[2],z:i[3],mesh:null,state:0})),this.CS=n.wallChunk;for(const i of n.walls)this.wallKeys.add(i);this.ready=!0}).catch(n=>console.warn("lm index",n))}get segs(){return this.near}get loading(){return!this.ready||this.busy>0}async load(t){t.state=1,this.busy++;try{const e=await(await fetch(`${this.base}lm_${t.i}_${t.j}.bin`)).arrayBuffer(),n=new DataView(e),i=n.getUint32(0,!0),r=n.getUint32(4,!0),o=n.getFloat32(8,!0),a=n.getFloat32(12,!0);let c=16;const h=new Uint16Array(e,c,i*3);c+=i*6;const l=new Uint8Array(e,c,i*3);c+=i*3,c+=(4-c%4)%4;const f=new se;f.setAttribute("position",new oe(h,3)),f.setAttribute("color",new oe(l,3,!0)),f.setIndex(new oe(i<65536?new Uint16Array(e,c,r):new Uint32Array(e,c,r),1));const d=new Nt(f,this.mat);d.scale.setScalar(.05),d.position.set(o,-60,a),d.matrixAutoUpdate=!1,d.updateMatrix(),d.updateMatrixWorld(),f.computeBoundingSphere(),d.castShadow=d.receiveShadow=!0,this.group.add(d),t.mesh=d,t.state=2}catch(e){console.warn("lm",t.i,t.j,e),t.state=0}this.busy--}update(t,e){if(!this.ready)return;let n=null,i=this.far;for(const l of this.tiles){const f=Math.hypot(l.x-t,l.z-e);l.state===0?f<i&&(i=f,n=l):l.state===2&&l.mesh&&(f>this.far+600?(this.group.remove(l.mesh),l.mesh.geometry.dispose(),l.mesh=null,l.state=0):l.mesh.visible=f<this.far+200)}n&&this.busy<3&&this.load(n);const r=Math.floor(t/this.CS),o=Math.floor(e/this.CS),a=[];for(let l=-1;l<=1;l++)for(let f=-1;f<=1;f++){const d=`${r+l}_${o+f}`;this.wallKeys.has(d)&&a.push(d)}for(const l of a)this.wallData.has(l)||(this.wallData.set(l,null),fetch(`${this.base}lmc_${l}.bin`).then(f=>f.arrayBuffer()).then(f=>{this.wallData.set(l,new Float32Array(f)),this.nearKey=""}).catch(()=>this.wallData.delete(l)));const c=a.filter(l=>this.wallData.get(l)),h=c.join(",");h!==this.nearKey&&(this.nearKey=h,this.near=c.map(l=>this.wallData.get(l)),this.onWalls?.())}}const bn=new URLSearchParams(location.search),ne=s=>document.getElementById(s),of="./data/",$1=new URL("../istanbul3d/",location.href).href,ro=matchMedia("(pointer:coarse)").matches&&Math.min(screen.width,screen.height)<820||innerWidth<700,af={dusuk:{park:50,mask:512,detail:90,pr:1.25,shadows:!0,near:330,far:900,groundNear:500,fog:900,trees:600,lamps:120,cars:24,peds:45,lights:!1},orta:{park:90,mask:1024,detail:160,pr:1.5,shadows:!0,near:450,far:1300,groundNear:700,fog:1300,trees:1400,lamps:220,cars:42,peds:90,lights:!0},yuksek:{park:150,mask:1024,detail:280,pr:2,shadows:!0,near:650,far:1900,groundNear:950,fog:1900,trees:2600,lamps:360,cars:70,peds:150,lights:!0}},ar=(()=>{try{return localStorage.getItem("drv2_q")}catch{return null}})(),oo=!bn.get("q")&&(!ar||ar==="oto");let ys=bn.get("q")||(ar&&ar!=="oto"?ar:"orta");af[ys]||(ys="orta");const ue=af[ys],cf=ne("lbar"),Ro=ne("ltext");let ql=0;const tE=7,eE=s=>{ql++,cf.style.width=`${ql/(tE+1)*100}%`,Ro.textContent=s};async function Di(s,t,e){const n=await fetch(of+s);if(!n.ok)throw new Error(`${s}: ${n.status}`);const i=t==="json"?await n.json():await n.arrayBuffer();return eE(e),i}async function nE(){const[s,t,e,n,i,r,o]=await Promise.all([Di("meta.json","json","Bilgiler"),Di("ground.bin","bin","Zemin"),Di("roads.json","json","Yollar"),Di("buildings.bin","bin","Binalar"),Di("trees.bin","bin","Ağaçlar"),Di("shore.json","json","Kıyı"),Di("furniture.json","json","Sokaklar").catch(()=>({items:[]}))]);Ro.textContent="Şehir kuruluyor…",await new Promise(it=>setTimeout(it,30));const a=new vg({antialias:!0,powerPreference:"high-performance"});let c=Math.min(devicePixelRatio,ue.pr);a.setPixelRatio(c);const h=Math.min(devicePixelRatio,1.1);a.setSize(innerWidth,innerHeight),a.shadowMap.enabled=ue.shadows,a.shadowMap.type=Yl,a.outputColorSpace=Be,a.toneMapping=Jl,a.toneMappingExposure=1,ne("app").appendChild(a.domElement);const l=new _u;{const it=new pc(a);l.environment=it.fromScene(new gx,.04).texture,it.dispose()}const f=new hn(60,innerWidth/innerHeight,.3,6e3);addEventListener("resize",()=>{f.aspect=innerWidth/innerHeight,f.updateProjectionMatrix(),a.setSize(innerWidth,innerHeight)});const d=new Ex(s.grid,t),u=new yx(d);l.add(u.group);const A=new wx(e,d);l.add(A.group),u.painter=_x(A,Math.min(8,a.capabilities.getMaxAnisotropy())),u.res=[ue.mask,192];const g=new Wx(n,s.chunks,s.look,s.chunk,{grid:s.grid,gh:t.slice(0,s.grid.nx*s.grid.nz*2)},s.zones);l.add(g.group);const p=[];for(const it of A.ways)if(!(!it.bridge||!it.ys||it.code>6))for(let Et=3;Et<it.pts.length/2-1;Et+=7){const pt=it.pts[2*Et+2]-it.pts[2*Et],ye=it.pts[2*Et+3]-it.pts[2*Et+1],Ue=Math.hypot(pt,ye)||1;for(const qe of[-1,1])p.push(it.pts[2*Et]-ye/Ue*(it.width/2+.6)*qe,it.ys[Et]+6.5,it.pts[2*Et+1]+pt/Ue*(it.width/2+.6)*qe)}const m=new Xx(i,A.lamps,d,ue.trees,ue.lamps,p);l.add(m.group);const x=new P1(ro);l.add(x.mesh);const E=s.carferry||[],M=new B1(r,d,Math.min(8,a.capabilities.getMaxAnisotropy()),E.map(it=>({x:it.x,z:it.z})));l.add(M.group);const C=new C1(d,r.piers,A.ways.filter(it=>it.bridge).map(it=>it.pts),Gl.blocked(E));l.add(C.group);const v=new k1(d,C.nav,r.piers,ue.cars>50?1.3:ue.cars>30?1:.6);l.add(v.group);const b=new V1(o.items,(it,Et)=>{const pt=d.H(it,Et);return pt<4?Math.max(pt,M.topAt(it,Et)):pt},ue.cars>50?330:ue.cars>30?260:190);l.add(b.group);const I=new Jx(l,ue.shadows,ue.fog,ro),_=new i1;g.onCollidersChanged=()=>{y=!0};let y=!1;const T=new Kx(ne("wheel"),ne("steerzone"),ne("gas"),ne("brake"),ne("hb"),ne("horn")),S=new t1,w=new o1(d,A,_,ue.lights);l.add(w.obj,w.groundFx),w.extraGround=(it,Et)=>M.topAt(it,Et);const F=new a1(A,d,l),N=new x1(A,d,F,l,ue.cars,ue.peds,ue.park),U=new E1(ne("minimap"),A,d),k=(it,Et=1800)=>{const pt=ne("toast");pt.textContent=it,pt.classList.add("on"),clearTimeout(k.h),k.h=window.setTimeout(()=>pt.classList.remove("on"),Et)},Q=new Gl(E,C,(it,Et)=>Math.max(d.H(it,Et),M.topAt(it,Et)));l.add(Q.group),Q.onToast=k,Q.onHorn=()=>S.ferryHorn(.9),ne("b-ferry").onclick=()=>{S.start(),Q.board(w)};let q=0;w.onHit=it=>{S.bump(it),q=Math.min(1,q+.35+it*.8)};const j=new M1;l.add(j.group);const Z=new _1(A,s.landmarks,{chip:ne("explore"),card:ne("card"),cardTitle:ne("card-title"),cardText:ne("card-text"),chime:()=>S.chime(!0)});w.onSplash=()=>{S.splash(),k(`Denize düştün!
Yola geri alınıyorsun`,1600)},N.onMeow=()=>S.meow(1);const J=new q1(e.trams||[],A,d);l.add(J.group);const rt=new X1(d,ue.cars>50?24:ue.cars>30?18:10);l.add(rt.mesh);{const it=[];for(const Et of r.piers){const pt=Et.x+Et.ox*(de-5)-Et.oz*15,ye=Et.z+Et.oz*(de-5)+Et.ox*15;it.push([pt,Math.max(d.H(pt,ye),M.topAt(pt,ye)),ye,Math.atan2(-Et.ox,-Et.oz)])}for(const Et of s.landmarks){const pt=A.nearest(Et.x,Et.z,170,R=>R.code>=3&&R.code<=7&&!R.bridge);if(!pt)continue;const ye=(Et.x-pt.px)*-pt.dz+(Et.z-pt.pz)*pt.dx>0?1:-1,Ue=A.halfAt(pt.w,pt.k,pt.t)+1.9,qe=pt.px-pt.dz*ye*Ue,Xe=pt.pz+pt.dx*ye*Ue;it.push([qe,d.H(qe,Xe)+.1,Xe,Math.atan2(pt.dz*ye,-pt.dx*ye)])}l.add(Y1(it)),l.add(K1(r.piers.map(Et=>{const pt=Et.x+Et.ox*(de-6.5)+Et.oz*19,ye=Et.z+Et.oz*(de-6.5)-Et.ox*19;return[pt,Math.max(d.H(pt,ye),M.topAt(pt,ye)),ye,Math.atan2(-Et.oz,Et.ox)]}))),l.add(J1(A,d,s.landmarks.find(Et=>Et.id==="galatakoprusu")))}const V=new j1(d,A);l.add(V.mesh),V.onFlush=()=>S.flutter(1),J.blocked=(it,Et)=>Math.hypot(w.x-it,w.z-Et)<3.2||N.near(it,Et,3),J.setSignals(F.list,(it,Et,pt)=>F.stateDir(it,Et,pt)),J.onBell=it=>S.tramBell(Math.max(.15,1-it/170)),C.onHorn=(it,Et)=>{const pt=Math.hypot(it-w.x,Et-w.z);pt<900&&S.ferryHorn(Math.max(.12,1-pt/900))};let st=4,ut=6,ht=15;const tt=s.spawns.find(it=>it.id===(bn.get("spawn")||"eminonu"))||s.spawns[0];if(bn.get("at")){const[it,Et,pt]=bn.get("at").split(",").map(Number);tt.x=it,tt.z=Et,tt.yaw=pt||0}w.place(tt.x,tt.z,tt.yaw);const xt=zx($1,a,ro),Mt=new Z1(of+"lm/",ue.far+500);l.add(Mt.group),Mt.onWalls=()=>{y=!0},matchMedia("(pointer:coarse)").matches&&document.body.classList.add("touch"),addEventListener("pointerdown",it=>{it.pointerType==="touch"&&document.body.classList.add("touch"),S.start()},{capture:!0}),addEventListener("keydown",()=>S.start(),{capture:!0});let Dt=0;const $=["Takip","Uzak","Kaput"],lt=["acik","bulutlu","yagmur","sis"],L={acik:"🌤",bulutlu:"☁︎",yagmur:"🌧",sis:"🌫"},yt=()=>{const it=lt[(lt.indexOf(I.weather)+1)%lt.length];I.setWeather(it),ne("b-weather").textContent=L[it],k(`Hava: ${Yx[it]}`)},at=[[8,"Sabah","🌅"],[14,"Öğle","☀️"],[18.3,"Gün batımı","🌇"],[22,"Gece","🌙"]],It=()=>{const it=I.hour;ne("b-time").textContent=it>=19.2||it<6.5?"🌙":it>=17.5?"🌇":it<10?"🌅":"☀️"},mt=()=>{const it=I.hour,Et=at.find(([pt])=>pt>it+.4)||at[0];I.hour=Et[0],It(),k(`${Et[1]} · ${I.hourText()}`,1100)},kt=()=>{Dt=(Dt+1)%$.length,k(`Kamera: ${$[Dt]}`,900)};ne("b-weather").onclick=yt,ne("b-time").onclick=mt,ne("b-cam").onclick=kt,ne("b-reset").onclick=()=>{Q.active||w.resetToRoad()};const Bt=new $x(()=>{a.render(l,f);const it=a.domElement,Et=Math.min(1,1280/it.width),pt=document.createElement("canvas");return pt.width=Math.round(it.width*Et),pt.height=Math.round(it.height*Et),pt.getContext("2d").drawImage(it,0,0,pt.width,pt.height),pt.toDataURL("image/jpeg",.72)},()=>({x:w.x,z:w.z,yaw:w.yaw,hour:I.hour,hourText:I.hourText(),weather:I.weather,quality:oo?"oto":ys,street:ne("street").textContent||"",speed:w.speed,spawn:bn.get("spawn")||""}),k);ne("b-sound").onclick=()=>{S.start(),S.setMuted(!S.muted),ne("b-sound").textContent=S.muted?"🔇":"🔊"};const D={oto:"Oto",dusuk:"Düşük",orta:"Orta",yuksek:"Yüksek"};ne("b-q").textContent=oo?"Oto":D[ys],ne("b-q").onclick=()=>{const it=["oto","dusuk","orta","yuksek"],Et=oo?"oto":ys,pt=it[(it.indexOf(Et)+1)%it.length];try{localStorage.setItem("drv2_q",pt)}catch{}k(`Kalite: ${D[pt]} — yeniden yükleniyor`,1200),setTimeout(()=>location.reload(),700)},ne("minimap").onclick=()=>ne("minimap").classList.toggle("big"),T.onKey=it=>{if(it==="n"&&!Bt.open){Bt.take();return}if(it==="e"||it==="enter"){Q.board(w);return}if(Q.active){it==="c"?kt():it==="t"?mt():it==="y"&&yt();return}it==="c"?kt():it==="r"?w.resetToRoad():it==="t"?mt():it==="y"?yt():it==="m"&&ne("minimap").classList.toggle("big")},bn.get("hour")&&(I.hour=Number(bn.get("hour"))),It(),bn.get("weather")&&lt.includes(bn.get("weather"))&&(I.setWeather(bn.get("weather")),I.rainAmt=I.weather==="yagmur"?1:0,ne("b-weather").textContent=L[I.weather]),await(async()=>{for(let it=0;it<60;it++){const Et=u.update(w.x,w.z,ue.groundNear,ue.far+400,40);if(g.update(w.x,w.z,ue.near,ue.far,ue.detail),Mt.update(w.x,w.z),!Et&&!g.busy&&!Mt.loading&&it>3)break;Ro.textContent="Binalar kuruluyor…",cf.style.width=`${(7+Math.min(1,it/20))/8*100}%`,await new Promise(pt=>setTimeout(pt,60))}_.rebuild([...g.colliders.values(),...Mt.segs]),y=!1,w.place(tt.x,tt.z,tt.yaw)})(),await Promise.race([xt,new Promise(it=>setTimeout(it,6e3))]),m.update(w.x,w.z,260,300),b.update(w.x,w.z),ne("loading").classList.add("done"),k(ro||document.body.classList.contains("touch")?"Sağda gaz/fren, solda sürükle: direksiyon":"W A S D ile sür",3500);const H=new P,et=new P;let ct=!1,nt=0,Pt=0,vt=0,bt=1,Yt=0,ft=0,Tt=0,zt=0;const Gt=new P,Lt=it=>{const[Et,pt]=w.rfwd,ye=w.speed,Ue=w.rx,qe=w.ry,Xe=w.rz;let R=7.6,z=2.7,W=1.4;Dt===1&&(R=14,z=5.5,W=1.2);const X=f.aspect<.8;if(X&&(R*=1.25,z*=1.25),Yt+=(ye-Yt)*(1-Math.exp(-it*3)),Dt===2)H.set(Ue+Et*.3,qe+1.45,Xe+pt*.3),et.set(Ue+Et*20,qe+1.2+Math.sin(w.rpitch)*20,Xe+pt*20),ct=!1;else{const gt=w.vLong>0?.3*rn.smoothstep(ye,3,9):0,Rt=Math.atan2(w.vx,w.vz),Ut=Math.atan2(Et*(1-gt)+Math.sin(Rt)*gt,pt*(1-gt)+Math.cos(Rt)*gt),Vt=qe+z+Yt*.02;ct||(nt=Ut,Pt=Vt,vt=qe+W,bt=1,ft=0,ct=!0);let Wt=Ut-nt;Wt=Math.atan2(Math.sin(Wt),Math.cos(Wt)),nt+=Wt*(1-Math.exp(-it*5.5));const Ft=R+Math.min(2.4,Yt*.07),re=Ue-Math.sin(nt)*Ft,ge=Xe-Math.cos(nt)*Ft;let xe=1;for(let cn=1;cn<=8;cn++){const le=cn/8;if(_.push(Ue+(re-Ue)*le,Xe+(ge-Xe)*le,.6)){xe=Math.max(.25,(cn-1)/8);break}}bt+=(xe-bt)*(1-Math.exp(-it*(xe<bt?14:2.5)));const ze=Ue+(re-Ue)*bt,he=Xe+(ge-Xe)*bt;Pt+=(Math.max(Vt,d.H(ze,he)+1.2)-Pt)*(1-Math.exp(-it*7)),H.set(ze,Pt,he);const Qt=rn.clamp(w.yawRate*2.2,-3,3)*Math.min(1,ye/8);ft+=(Qt-ft)*(1-Math.exp(-it*5)),vt+=(qe+W-vt)*(1-Math.exp(-it*10)),et.set(Ue+Et*4+pt*ft,vt,Xe+pt*4-Et*ft)}if(zt=rn.clamp(zt+(Q.active?it/1.2:-it/1.4),0,1),zt>0){const gt=zt*zt*(3-2*zt),Rt=Q.cam;H.lerp(Gt.set(Rt.x,Rt.y,Rt.z),gt),et.lerp(Gt.set(Rt.lx,Rt.ly,Rt.lz),gt)}f.position.copy(H),f.lookAt(et),q*=Math.exp(-it*5),Tt+=it;const G=q*.22+w.offroad*Math.min(1,ye/10)*.02;G>.002&&(f.position.x+=Math.sin(Tt*53)*G*.5,f.position.y+=Math.sin(Tt*41+1.3)*G*.5,f.rotation.z+=Math.sin(Tt*37+.6)*G*.03);const dt=(Dt===2?70:58)+(X?16:0)+Math.min(14,Yt*.32);Math.abs(f.fov-dt)>.05&&(f.fov+=(dt-f.fov)*Math.min(1,it*3),f.updateProjectionMatrix())};let Jt=0,Xt=0,ce=1/60;const O=1/120,_t=[];let K=0,ot=0;const St=ne("dmg");let wt=16,qt=0,_e=0,Re=0,Kt=0,We=0,ln=9;const vr=ne("kmh"),yr=ne("gear"),Wn=ne("clock"),Us=ne("street"),ri=ne("b-ferry"),_r={throttle:0,brake:0,steer:0,handbrake:!1,horn:!1},_i=it=>{const Et=Math.min(.1,Xt?Math.max(.001,(it-Xt)/1e3):.016666666666666666);Xt=it,Math.abs(Et-ce)>ce*.6?ce=Et:ce+=(Et-ce)*.12;const pt=ce;Kt+=pt,T.update(pt),Jt+=pt;let ye=0;const Ue=J.obstacles.length?N.obstacles.concat(J.obstacles):N.obstacles;_t.length=0,b.query(w.x,w.z,_t),m.query(w.x,w.z,_t);const qe=Q.update(pt,Kt,w),Xe=qe?_r:T.c;if(qe)Jt=0,Q.phase==="sail"&&(I.hour=(I.hour+pt*(14/60)/24)%24);else{for(;Jt>=O&&ye<12;)w.step(O,T.c,Ue,_t),Jt-=O,ye++;ye===12&&(Jt=0),w.interp(Math.min(1,Jt/O))}w.wet=I.wet,y&&(_.rebuild([...g.colliders.values(),...Mt.segs]),y=!1),F.update(pt,w),J.update(pt,w.x,w.z),N.blockers=J.carPos,N.update(pt,w,I.night),rt.update(pt,Kt,w.x,w.z,I.night),V.update(pt,Kt,w,I.night);{const R=1-I.night;S.city(.35+.65*R,Kt),st-=pt,st<0&&(st=5+Math.random()*9,rt.nearest.d<260&&R>.3&&S.gull(Math.max(.2,1-rt.nearest.d/260)*(rt.nearest.sea?1:.5))),ut-=pt,ut<0&&(ut=3+Math.random()*7,R>.5&&I.rainAmt<.2&&[0,25,-25].some(z=>d.kindAt(w.x+z,w.z+z)===2||d.kindAt(w.x-z,w.z+z)===2)&&S.chirp(w.speed<8?1:.5)),ht-=pt,ht<0&&(ht=14+Math.random()*30,R>.2&&S.farHorn(.5+Math.random()*.5))}I.update(pt,f.position,w.obj.position.set(w.rx,w.ry,w.rz)),x.update(Kt,I,f.position),m.night(I.night),C.update(pt,Kt),v.update(pt,Kt,C.group.children),b.night(I.night),M.update(w.x,w.z,Kt),M.night(I.night),w.sync(Xe,I.night,pt),l.environmentIntensity=1-.8*I.night;{const[R,z]=w.fwd,W=-z,X=R,G=w.airborne?0:rn.clamp((w.slip-3.2)/5,0,1)*Math.min(1,w.speed/5),dt=[w.x-R*1.36-W*.8,0,w.z-z*1.36-X*.8],gt=[w.x-R*1.36+W*.8,0,w.z-z*1.36+X*.8];dt[1]=w.groundY(dt[0],dt[2],w.y),gt[1]=w.groundY(gt[0],gt[2],w.y),j.update(pt,G*(1-w.offroad),[dt,gt],W,X)}b.tick(pt,w.x,w.z);{const R=w.damage;if(R>55&&!w.inWater)for(ot+=pt*(R-45)*.35;ot>1;){ot-=1;const[z,W]=w.rfwd;j.puff(w.rx+z*1.7+(Math.random()-.5)*.5,w.ry+.95,w.rz+W*1.7+(Math.random()-.5)*.5,R>80?.16:.4)}R>=100&&!w.broken&&(w.broken=!0,K=3.2,k(`Araba hurdaya döndü!
Onarılıp yola konuyor…`,3e3)),w.broken&&(K-=pt,K<=0&&(w.broken=!1,w.damage=0,w.resetToRoad(),k("Araba onarıldı",1400)))}if(Z.update(pt,w),Lt(pt),_e+=pt,_e>.15&&(_e=0,u.update(w.x,w.z,ue.groundNear,ue.far+400,3),g.update(w.x,w.z,ue.near,ue.far,ue.detail),A.update(w.x,w.z,ue.far),m.update(w.x,w.z,ue.trees>1e3?380:260,ue.lamps>200?320:230),b.update(w.x,w.z),Mt.update(w.x,w.z)),A.asphalt.color.setScalar(1-I.wet*.3),wo.uWet.value=I.wet,wo.uTime.value=Kt,S.update({rpm:w.rpm,throttle:Xe.throttle,speed:w.speed,slip:w.slip,horn:T.c.horn,rain:I.rainAmt,sea:d.kindAt(w.x+w.fwd[0]*30,w.z+w.fwd[1]*30)===1?1:0,t:Kt}),Re+=pt,Re>.1){Re=0;{const z=Math.round(w.damage);z>0?(St.hidden=!1,St.textContent=`🔧 ${z}%`,St.classList.toggle("bad",z>=70)):St.hidden=!0}vr.textContent=String(Math.round(w.speed*3.6)),yr.textContent=w.vLong<-.5?"G":String(w.gear),Wn.textContent=I.hourText(),It(),U.draw(w,null,[],N,Z.markers,Q.pins);const R=A.nearest(w.x,w.z,12,void 0,w.y);Us.textContent=Q.active?Q.label:R?.w.name||"";{const z=Q.prompt;ri.hidden!==!z&&(ri.hidden=!z),z&&ri.dataset.t!==z.label&&(ri.dataset.t=z.label,ri.firstChild.textContent=z.label)}}a.render(l,f),wt+=(Et*1e3-wt)*.05,qt+=Et,We+=Et,oo&&qt>1.5&&(qt=0,wt>22.5&&c>h?(We<6&&(ln=Math.max(h,c-.15)),c=Math.max(h,c-.15),a.setPixelRatio(c)):wt<18.2&&We>8&&c<Math.min(ln,devicePixelRatio,ue.pr)&&(c=Math.min(ln,devicePixelRatio,ue.pr,c+.15),a.setPixelRatio(c),We=0)),requestAnimationFrame(_i)};window.__drv2={carFerry:Q,seaTraffic:v,furniture:b,props:m,skid:j,trams:J,gulls:rt,pigeons:V,monuments:Mt,shore:M,groundView:u,explore:Z,ferries:C,car:w,env:I,roads:A,G:d,traffic:N,signals:F,blds:g,camera:f,renderer:a,scene:l,setCam:it=>Dt=it,get ft(){return wt},get pr(){return c}},requestAnimationFrame(_i)}nE().catch(s=>{console.error(s),Ro.textContent=`Hata: ${s.message}`});
