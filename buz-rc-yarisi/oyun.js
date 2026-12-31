(()=>{var Xg=Object.defineProperty;var qg=(i,t)=>{for(var e in t)Xg(i,e,{get:t[e],enumerable:!0})};var wp=0,qu=1,Ap=2;var zo=1,Rp=2,ma=3,Yi=0,Sn=1,ke=2,xr=0,ga=1,Yu=2,Ku=3,Zu=4,va=5;var _r=100,Cp=101,Ip=102,Pp=103,Lp=104,Nc=200,yr=201,Dp=202,Np=203,Ju=204,Mr=205,Up=206,Fp=207,kp=208,Bp=209,Op=210,zp=211,Hp=212,Vp=213,Gp=214,$l=0,jl=1,Ql=2,aa=3,tc=4,ec=5,nc=6,ic=7,$u=0,Wp=1,Xp=2,hi=0,ju=1,Qu=2,tf=3,ef=4,nf=5,sf=6,rf=7;var af=300,bs=301,Ws=302,Ho=303,Vo=304,zi=1e3,Gn=1001,sc=1002,Fe=1003,Uc=1004;var of=1005;var De=1006,qp=1007;var _n=1008;var rn=1009,lf=1010,cf=1011,xa=1012,Fc=1013,Qn=1014,Fn=1015,Tn=1016,kc=1017,Bc=1018,br=1020,hf=35902,uf=35899,ff=1021,df=1022,kn=1023,Hi=1026,Ki=1027,Zi=1028,Oc=1029,Xs=1030,zc=1031;var Hc=1033,Go=33776,Wo=33777,Xo=33778,qo=33779,Vc=35840,Gc=35841,Wc=35842,Xc=35843,qc=36196,Yc=37492,Kc=37496,Zc=37488,Jc=37489,Yo=37490,$c=37491,jc=37808,Qc=37809,th=37810,eh=37811,nh=37812,ih=37813,sh=37814,rh=37815,ah=37816,oh=37817,lh=37818,ch=37819,hh=37820,uh=37821,fh=36492,dh=36494,ph=36495,mh=36283,gh=36284,Ko=36285,vh=36286;var mo=2300,rc=2301,Zl=2302,ku=2303,Bu=2400,Ou=2401,zu=2402;var Yp=3200;var pf=0,Kp=1,ui="",Nn="srgb",ur="srgb-linear",go="linear",Ie="srgb";var Jl=7680;var Zp=519,Jp=512,$p=513,jp=514,mf=515,Qp=516,tm=517,gf=518,vf=519,em=35044,_a=35048;var xf="300 es",oi=2e3,vo=2001;function Yg(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Kg={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Kg.Float16Array=Float16Array);function Zg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function xo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function nm(){let i=xo("canvas");return i.style.display="block",i}var Yd={},oa=null;function _f(...i){let t="THREE."+i.shift();oa?oa("log",t,...i):console.log(t,...i)}function im(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function $t(...i){i=im(i);let t="THREE."+i.shift();if(oa)oa("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function te(...i){i=im(i);let t="THREE."+i.shift();if(oa)oa("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Oi(...i){let t=i.join(" ");t in Yd||(Yd[t]=!0,$t(...i))}function sm(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var rm={[$l]:$l,[Ql]:nc,[tc]:tc,[aa]:ec,[jl]:jl,[nc]:Ql,[ic]:ic,[ec]:aa},Vi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},An=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uu=Math.PI/180,ac=180/Math.PI;function ya(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(An[i&255]+An[i>>8&255]+An[i>>16&255]+An[i>>24&255]+"-"+An[t&255]+An[t>>8&255]+"-"+An[t>>16&15|64]+An[t>>24&255]+"-"+An[e&63|128]+An[e>>8&255]+"-"+An[e>>16&255]+An[e>>24&255]+An[n&255]+An[n>>8&255]+An[n>>16&255]+An[n>>24&255]).toLowerCase()}function ue(i,t,e){return Math.max(t,Math.min(e,i))}function Jg(i,t){return(i%t+t)%t}function fu(i,t,e){return(1-e)*i+e*t}function xh(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function $g(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function jg(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=yf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var wf=class wf{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wf.prototype.isVector2=!0;var Rt=wf,Un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==d||h!==m){let p=l*f+c*d+h*m+u*v;p<0&&(f=-f,d=-d,m=-m,v=-v,p=-p);let g=1-o;if(p<.9995){let _=Math.acos(p),y=Math.sin(_);g=Math.sin(g*_)/y,o=Math.sin(o*_)/y,l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+m*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*d-c*f,t[e+1]=l*m+h*f+c*u-o*d,t[e+2]=c*m+h*d+o*f-l*u,t[e+3]=h*m-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u+f*d*m;break;case"YZX":this._x=f*h*u+c*d*m,this._y=c*d*u+f*h*m,this._z=c*h*m-f*d*u,this._w=c*h*u-f*d*m;break;case"XZY":this._x=f*h*u-c*d*m,this._y=c*d*u-f*h*m,this._z=c*h*m+f*d*u,this._w=c*h*u+f*d*m;break;default:$t("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ue(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Af=class Af{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return du.copy(this).projectOnVector(t),this.sub(du)}reflect(t){return this.sub(du.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ue(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Af.prototype.isVector3=!0;var W=Af,du=new W,Kd=new Un,Rf=class Rf{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=s[0],p=s[3],g=s[6],_=s[1],y=s[4],M=s[7],S=s[2],b=s[5],x=s[8];return r[0]=a*v+o*_+l*S,r[3]=a*p+o*y+l*b,r[6]=a*g+o*M+l*x,r[1]=c*v+h*_+u*S,r[4]=c*p+h*y+u*b,r[7]=c*g+h*M+u*x,r[2]=f*v+d*_+m*S,r[5]=f*p+d*y+m*b,r[8]=f*g+d*M+m*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,m=e*u+n*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Oi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pu.makeScale(t,e)),this}rotate(t){return Oi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pu.makeRotation(-t)),this}translate(t,e){return Oi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};Rf.prototype.isMatrix3=!0;var ne=Rf,pu=new ne,Zd=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jd=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qg(){let i={enabled:!0,workingColorSpace:ur,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ie&&(s.r=ys(s.r),s.g=ys(s.g),s.b=ys(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ie&&(s.r=sa(s.r),s.g=sa(s.g),s.b=sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?go:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ur]:{primaries:t,whitePoint:n,transfer:go,toXYZ:Zd,fromXYZ:Jd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:t,whitePoint:n,transfer:Ie,toXYZ:Zd,fromXYZ:Jd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),i}var _e=Qg();function ys(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Wr,oc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Wr===void 0&&(Wr=xo("canvas")),Wr.width=t.width,Wr.height=t.height;let s=Wr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Wr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=xo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ys(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ys(e[n]/255)*255):e[n]=ys(e[n]);return{data:e,width:t.width,height:t.height}}else return $t("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},tv=0,la=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:tv++}),this.uuid=ya(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(mu(s[a].image)):r.push(mu(s[a]))}else r=mu(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function mu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:($t("Texture: Unable to serialize Texture."),{})}var ev=0,gu=new W,Mn=class i extends Vi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Gn,s=Gn,r=De,a=_n,o=kn,l=rn,c=i.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=ya(),this.name="",this.source=new la(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Rt(0,0),this.repeat=new Rt(1,1),this.center=new Rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gu).x}get height(){return this.source.getSize(gu).y}get depth(){return this.source.getSize(gu).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){$t(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==af)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case Gn:t.x=t.x<0?0:1;break;case sc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case Gn:t.y=t.y<0?0:1;break;case sc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=af;Mn.DEFAULT_ANISOTROPY=1;var Cf=class Cf{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ue(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,M=(d+1)/2,S=(g+1)/2,b=(h+f)/4,x=(u+v)/4,T=(m+p)/4;return y>M&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=b/n,r=x/n):M>S?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=b/s,r=T/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=x/r,s=T/r),this.set(n,s,r,e),this}let _=Math.sqrt((p-m)*(p-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ue(this.x,t.x,e.x),this.y=ue(this.y,t.y,e.y),this.z=ue(this.z,t.z,e.z),this.w=ue(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ue(this.x,t,e),this.y=ue(this.y,t,e),this.z=ue(this.z,t,e),this.w=ue(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ue(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Cf.prototype.isVector4=!0;var oe=Cf,lc=class extends Vi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new oe(0,0,t,e),this.scissorTest=!1,this.viewport=new oe(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Mn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:De,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new la(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},nn=class extends lc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},fr=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ca=class extends Mn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Gn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Dc=class Dc{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,m,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,v,p)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,m,v,p){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Dc().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Xr.setFromMatrixColumn(t,0).length(),r=1/Xr.setFromMatrixColumn(t,1).length(),a=1/Xr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+m*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=m+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f+v*o,e[4]=m*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-m,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,m=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=m+d*o,e[1]=d+m*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,m=o*h,v=o*u;e[0]=l*h,e[4]=m*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=m*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+m,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,m=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-m,e[2]=m*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(nv,t,iv)}lookAt(t,e,n){let s=this.elements;return Zn.subVectors(t,e),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Ns.crossVectors(n,Zn),Ns.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Ns.crossVectors(n,Zn)),Ns.normalize(),Ml.crossVectors(Zn,Ns),s[0]=Ns.x,s[4]=Ml.x,s[8]=Zn.x,s[1]=Ns.y,s[5]=Ml.y,s[9]=Zn.y,s[2]=Ns.z,s[6]=Ml.z,s[10]=Zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],p=n[10],g=n[14],_=n[3],y=n[7],M=n[11],S=n[15],b=s[0],x=s[4],T=s[8],C=s[12],w=s[1],I=s[5],L=s[9],R=s[13],U=s[2],V=s[6],O=s[10],D=s[14],k=s[3],F=s[7],P=s[11],z=s[15];return r[0]=a*b+o*w+l*U+c*k,r[4]=a*x+o*I+l*V+c*F,r[8]=a*T+o*L+l*O+c*P,r[12]=a*C+o*R+l*D+c*z,r[1]=h*b+u*w+f*U+d*k,r[5]=h*x+u*I+f*V+d*F,r[9]=h*T+u*L+f*O+d*P,r[13]=h*C+u*R+f*D+d*z,r[2]=m*b+v*w+p*U+g*k,r[6]=m*x+v*I+p*V+g*F,r[10]=m*T+v*L+p*O+g*P,r[14]=m*C+v*R+p*D+g*z,r[3]=_*b+y*w+M*U+S*k,r[7]=_*x+y*I+M*V+S*F,r[11]=_*T+y*L+M*O+S*P,r[15]=_*C+y*R+M*D+S*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],m=t[3],v=t[7],p=t[11],g=t[15],_=l*d-c*f,y=o*d-c*u,M=o*f-l*u,S=a*d-c*h,b=a*f-l*h,x=a*u-o*h;return e*(v*_-p*y+g*M)-n*(m*_-p*S+g*b)+s*(m*y-v*S+g*x)-r*(m*M-v*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],m=t[12],v=t[13],p=t[14],g=t[15],_=e*o-n*a,y=e*l-s*a,M=e*c-r*a,S=n*l-s*o,b=n*c-r*o,x=s*c-r*l,T=h*v-u*m,C=h*p-f*m,w=h*g-d*m,I=u*p-f*v,L=u*g-d*v,R=f*g-d*p,U=_*R-y*L+M*I+S*w-b*C+x*T;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return t[0]=(o*R-l*L+c*I)*V,t[1]=(s*L-n*R-r*I)*V,t[2]=(v*x-p*b+g*S)*V,t[3]=(f*b-u*x-d*S)*V,t[4]=(l*w-a*R-c*C)*V,t[5]=(e*R-s*w+r*C)*V,t[6]=(p*M-m*x-g*y)*V,t[7]=(h*x-f*M+d*y)*V,t[8]=(a*L-o*w+c*T)*V,t[9]=(n*w-e*L-r*T)*V,t[10]=(m*b-v*M+g*_)*V,t[11]=(u*M-h*b-d*_)*V,t[12]=(o*C-a*I-l*T)*V,t[13]=(e*I-n*C+s*T)*V,t[14]=(v*y-m*S-p*_)*V,t[15]=(h*S-u*y+f*_)*V,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,m=r*u,v=a*h,p=a*u,g=o*u,_=l*c,y=l*h,M=l*u,S=n.x,b=n.y,x=n.z;return s[0]=(1-(v+g))*S,s[1]=(d+M)*S,s[2]=(m-y)*S,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(f+g))*b,s[6]=(p+_)*b,s[7]=0,s[8]=(m+y)*x,s[9]=(p-_)*x,s[10]=(1-(f+v))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Xr.set(s[0],s[1],s[2]).length(),o=Xr.set(s[4],s[5],s[6]).length(),l=Xr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,h=1/o,u=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,e.setFromRotationMatrix(xi),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),m,v;if(l)m=r/(a-r),v=a*r/(a-r);else if(o===oi)m=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===vo)m=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=oi,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),m,v;if(l)m=1/(a-r),v=a/(a-r);else if(o===oi)m=-2/(a-r),v=-(a+r)/(a-r);else if(o===vo)m=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};Dc.prototype.isMatrix4=!0;var ge=Dc,Xr=new W,xi=new ge,nv=new W(0,0,0),iv=new W(1,1,1),Ns=new W,Ml=new W,Zn=new W,$d=new ge,jd=new Un,li=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ue(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ue(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ue(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ue(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ue(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ue(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:$t("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return $d.makeRotationFromQuaternion(t),this.setFromRotationMatrix($d,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return jd.setFromEuler(this),this.setFromQuaternion(jd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER="XYZ";var _o=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},sv=0,Qd=new W,qr=new Un,ps=new ge,bl=new W,ro=new W,rv=new W,av=new Un,tp=new W(1,0,0),ep=new W(0,1,0),np=new W(0,0,1),ip={type:"added"},ov={type:"removed"},Yr={type:"childadded",child:null},vu={type:"childremoved",child:null},xu=!0,_u=!0,Gi=class i extends Vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:sv++}),this.uuid=ya(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new W,e=new li,n=new Un,s=new W(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new ne}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=xu,this.matrixWorldAutoUpdate=_u,this.matrixWorldNeedsUpdate=!1,this.layers=new _o,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.multiply(qr),this}rotateOnWorldAxis(t,e){return qr.setFromAxisAngle(t,e),this.quaternion.premultiply(qr),this}rotateX(t){return this.rotateOnAxis(tp,t)}rotateY(t){return this.rotateOnAxis(ep,t)}rotateZ(t){return this.rotateOnAxis(np,t)}translateOnAxis(t,e){return Qd.copy(t).applyQuaternion(this.quaternion),this.position.add(Qd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(tp,t)}translateY(t){return this.translateOnAxis(ep,t)}translateZ(t){return this.translateOnAxis(np,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ps.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?bl.copy(t):bl.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ro.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ps.lookAt(ro,bl,this.up):ps.lookAt(bl,ro,this.up),this.quaternion.setFromRotationMatrix(ps),s&&(ps.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(ps),this.quaternion.premultiply(qr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(te("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ip),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null):te("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ov),vu.child=t,this.dispatchEvent(vu),vu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ps.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ps.multiply(t.parent.matrixWorld)),t.applyMatrix4(ps),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ip),Yr.child=t,this.dispatchEvent(Yr),Yr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,t,rv),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ro,av,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_u}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Oi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_u=t}};Gi.DEFAULT_UP=new W(0,1,0);var hn=class extends Gi{constructor(){super(),this.isGroup=!0,this.type="Group"}},lv={type:"move"},ha=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;c.inputState.pinching&&f>d+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(lv)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new hn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},am={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_i={h:0,s:0,l:0},ar={h:0,s:0,l:0};function yu(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Me=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,_e.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=_e.workingColorSpace){return this.r=t,this.g=e,this.b=n,_e.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=_e.workingColorSpace){if(t=Jg(t,1),e=ue(e,0,1),n=ue(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=yu(a,r,t+1/3),this.g=yu(a,r,t),this.b=yu(a,r,t-1/3)}return _e.colorSpaceToWorking(this,s),this}setStyle(t,e=Nn){function n(r){r!==void 0&&parseFloat(r)<1&&$t("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:$t("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);$t("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Nn){let n=am[t.toLowerCase()];return n!==void 0?this.setHex(n,e):$t("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ys(t.r),this.g=ys(t.g),this.b=ys(t.b),this}copyLinearToSRGB(t){return this.r=sa(t.r),this.g=sa(t.g),this.b=sa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Nn){return _e.workingToColorSpace(Rn.copy(this),t),Math.round(ue(Rn.r*255,0,255))*65536+Math.round(ue(Rn.g*255,0,255))*256+Math.round(ue(Rn.b*255,0,255))}getHexString(t=Nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=_e.workingColorSpace){_e.workingToColorSpace(Rn.copy(this),e);let n=Rn.r,s=Rn.g,r=Rn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=_e.workingColorSpace){return _e.workingToColorSpace(Rn.copy(this),e),t.r=Rn.r,t.g=Rn.g,t.b=Rn.b,t}getStyle(t=Nn){_e.workingToColorSpace(Rn.copy(this),t);let e=Rn.r,n=Rn.g,s=Rn.b;return t!==Nn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(_i),this.setHSL(_i.h+t,_i.s+e,_i.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(_i),t.getHSL(ar),_i.s===0&&(_i.h=ar.h),ar.s===0&&(ar.h=_i.h);let n=fu(_i.h,ar.h,e),s=fu(_i.s,ar.s,e),r=fu(_i.l,ar.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Rn=new Me;Me.NAMES=am;var Wi=class extends Gi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},yi=new W,ms=new W,Mu=new W,gs=new W,Kr=new W,Zr=new W,sp=new W,bu=new W,Su=new W,Tu=new W,Eu=new oe,wu=new oe,Au=new oe,yo=class i{constructor(t=new W,e=new W,n=new W){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),yi.subVectors(t,e),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){yi.subVectors(s,e),ms.subVectors(n,e),Mu.subVectors(t,e);let a=yi.dot(yi),o=yi.dot(ms),l=yi.dot(Mu),c=ms.dot(ms),h=ms.dot(Mu),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,m=(a*h-o*l)*f;return r.set(1-d-m,m,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gs)===null?!1:gs.x>=0&&gs.y>=0&&gs.x+gs.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,gs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,gs.x),l.addScaledVector(a,gs.y),l.addScaledVector(o,gs.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Eu.setScalar(0),wu.setScalar(0),Au.setScalar(0),Eu.fromBufferAttribute(t,e),wu.fromBufferAttribute(t,n),Au.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Eu,r.x),a.addScaledVector(wu,r.y),a.addScaledVector(Au,r.z),a}static isFrontFacing(t,e,n,s){return yi.subVectors(n,e),ms.subVectors(t,e),yi.cross(ms).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yi.subVectors(this.c,this.b),ms.subVectors(this.a,this.b),yi.cross(ms).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Kr.subVectors(s,n),Zr.subVectors(r,n),bu.subVectors(t,n);let l=Kr.dot(bu),c=Zr.dot(bu);if(l<=0&&c<=0)return e.copy(n);Su.subVectors(t,s);let h=Kr.dot(Su),u=Zr.dot(Su);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(Kr,a);Tu.subVectors(t,r);let d=Kr.dot(Tu),m=Zr.dot(Tu);if(m>=0&&d<=m)return e.copy(r);let v=d*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(n).addScaledVector(Zr,o);let p=h*m-d*u;if(p<=0&&u-h>=0&&d-m>=0)return sp.subVectors(r,s),o=(u-h)/(u-h+(d-m)),e.copy(s).addScaledVector(sp,o);let g=1/(p+v+f);return a=v*g,o=f*g,e.copy(n).addScaledVector(Kr,a).addScaledVector(Zr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xi=class{constructor(t=new W(1/0,1/0,1/0),e=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Sl.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Sl.copy(n.boundingBox)),Sl.applyMatrix4(t.matrixWorld),this.union(Sl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ao),Tl.subVectors(this.max,ao),Jr.subVectors(t.a,ao),$r.subVectors(t.b,ao),jr.subVectors(t.c,ao),!Ru(cv,Jr,$r,jr,Tl)))return!1;Us.subVectors($r,Jr),Fs.subVectors(jr,$r),or.subVectors(Jr,jr);let e=[0,-Us.z,Us.y,0,-Fs.z,Fs.y,0,-or.z,or.y,Us.z,0,-Us.x,Fs.z,0,-Fs.x,or.z,0,-or.x,-Us.y,Us.x,0,-Fs.y,Fs.x,0,-or.y,or.x,0];return Ru(e,Jr,$r,jr,Tl)?(El.crossVectors(Us,Fs),e=[El.x,El.y,El.z],Ru(e,Jr,$r,jr,Tl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},vs=[new W,new W,new W,new W,new W,new W,new W,new W],Mi=new W,Sl=new Xi,Jr=new W,$r=new W,jr=new W,Us=new W,Fs=new W,or=new W,ao=new W,Tl=new W,El=new W,lr=new W,cv=[1,0,0,0,1,0,0,0,1];function Ru(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){lr.fromArray(i,r);let o=s.x*Math.abs(lr.x)+s.y*Math.abs(lr.y)+s.z*Math.abs(lr.z),l=t.dot(lr),c=e.dot(lr),h=n.dot(lr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var on=new W,wl=new Rt,hv=0,ee=class extends Vi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:hv++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=em,this.updateRanges=[],this.gpuType=Fn,this.version=0,this._normalizationScale=t!==void 0?yf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)wl.fromBufferAttribute(this,e),wl.applyMatrix3(t),this.setXY(e,wl.x,wl.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix3(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyMatrix4(t),this.setXYZ(e,on.x,on.y,on.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.applyNormalMatrix(t),this.setXYZ(e,on.x,on.y,on.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)on.fromBufferAttribute(this,e),on.transformDirection(t),this.setXYZ(e,on.x,on.y,on.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):$g(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jg(t,this.array)}};var Mo=class extends ee{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var bo=class extends ee{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Re=class extends ee{constructor(t,e,n){super(new Float32Array(t),e,n)}},uv=new Xi,oo=new W,Cu=new W,Bs=class{constructor(t=new W,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):uv.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;oo.subVectors(t,this.center);let e=oo.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(oo,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(oo.copy(t.center).add(Cu)),this.expandByPoint(oo.copy(t.center).sub(Cu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},fv=0,ai=new ge,Iu=new Gi,Qr=new W,Jn=new Xi,lo=new Xi,ki=new W,Al=new W,Rl=new W,Ce=class i extends Vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=ya(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Yg(t)?bo:Mo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ne().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ai.makeRotationFromQuaternion(t),this.applyMatrix4(ai),this}rotateX(t){return ai.makeRotationX(t),this.applyMatrix4(ai),this}rotateY(t){return ai.makeRotationY(t),this.applyMatrix4(ai),this}rotateZ(t){return ai.makeRotationZ(t),this.applyMatrix4(ai),this}translate(t,e,n){return ai.makeTranslation(t,e,n),this.applyMatrix4(ai),this}scale(t,e,n){return ai.makeScale(t,e,n),this.applyMatrix4(ai),this}lookAt(t){return Iu.lookAt(t),Iu.updateMatrix(),this.applyMatrix4(Iu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qr).negate(),this.translate(Qr.x,Qr.y,Qr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Re(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&$t("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Jn.setFromBufferAttribute(r),this.morphTargetsRelative?(Al.addVectors(this.boundingBox.min,Jn.min),Rl.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(Al),this.boundingBox.expandByPoint(Rl)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&te('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){te("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(t){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];lo.setFromBufferAttribute(o),this.morphTargetsRelative?(Al.addVectors(Jn.min,lo.min),Rl.addVectors(Jn.max,lo.max),Jn.expandByPoint(Al),Jn.expandByPoint(Rl)):(Jn.expandByPoint(lo.min),Jn.expandByPoint(lo.max))}Jn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ki.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ki));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ki.fromBufferAttribute(o,c),l&&(Qr.fromBufferAttribute(t,c),ki.add(Qr)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&te('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){te("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new ee(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let C=0;C<n.count;C++)o[C]=new W,l[C]=new W;let h=new W,u=new W,f=new W,d=new Rt,m=new Rt,v=new Rt,p=new W,g=new W;function _(C,w,I){c[C]=c[w]=c[I]=1,h.fromBufferAttribute(n,C),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,I),d.fromBufferAttribute(r,C),m.fromBufferAttribute(r,w),v.fromBufferAttribute(r,I),u.sub(h),f.sub(h),m.sub(d),v.sub(d);let L=1/(m.x*v.y-v.x*m.y);isFinite(L)&&(p.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(L),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(L),o[C].add(p),o[w].add(p),o[I].add(p),l[C].add(g),l[w].add(g),l[I].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,w=y.length;C<w;++C){let I=y[C],L=I.start,R=I.count;for(let U=L,V=Math.min(t.count,L+R);U<V;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let M=new W,S=new W,b=new W,x=new W;function T(C){b.fromBufferAttribute(s,C),x.copy(b);let w=o[C];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(x.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(x,M).normalize()),S.crossVectors(x,w);let L=S.dot(l[C])<0?-1:1;a.setXYZW(C,M.x,M.y,M.z,L)}for(let C=0,w=n.count;C<w;++C)c[C]&&T(C);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new W,r=new W,a=new W,o=new W,l=new W,c=new W,h=new W,u=new W;if(t)for(let f=0,d=t.count;f<d;f+=3){let m=t.getX(f+0),v=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ki.fromBufferAttribute(t,e),ki.normalize(),t.setXYZ(e,ki.x,ki.y,ki.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,m=0;for(let v=0,p=l.length;v<p;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let g=0;g<h;g++)f[m++]=c[d++]}return new ee(f,h,u)}if(this.index===null)return $t("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Pu=new W,dv=new W,pv=new ne,bi=class{constructor(t=new W(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Pu.subVectors(n,e).cross(dv.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(Pu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||pv.getNormalMatrix(t),s=this.coplanarPoint(Pu).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},mv=0,dr=class extends Vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:mv++}),this.uuid=ya(),this.name="",this.type="Material",this.blending=ga,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ju,this.blendDst=Mr,this.blendEquation=_r,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Me(0,0,0),this.blendAlpha=0,this.depthFunc=aa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Jl,this.stencilZFail=Jl,this.stencilZPass=Jl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){$t(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){$t(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Me().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new bi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var xs=new W,Lu=new W,Cl=new W,Il=new W,cc=class{constructor(t=new W,e=new W(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xs.copy(this.origin).addScaledVector(this.direction,e),xs.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lu.copy(t).add(e).multiplyScalar(.5),Cl.copy(e).sub(t).normalize(),Il.copy(this.origin).sub(Lu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Cl),o=Il.dot(this.direction),l=-Il.dot(Cl),c=Il.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*l-o,f=a*o-l,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=m?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lu).addScaledVector(Cl,f),d}intersectSphere(t,e){if(t.radius<0)return null;xs.subVectors(t.center,this.origin);let n=xs.dot(this.direction),s=xs.dot(xs)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xs)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,m=e.x-a.x,v=e.y-a.y,p=e.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),S=Math.abs(c),b=Math.abs(h),x,T,C,w,I,L,R,U,V,O,D,k;if(M>=S&&M>=b?(C=l,L=u,V=m,k=g,l>=0?(x=c,T=h,w=f,I=d,R=v,U=p,O=_,D=y):(x=h,T=c,w=d,I=f,R=p,U=v,O=y,D=_)):S>=b?(C=c,L=f,V=v,k=_,c>=0?(x=h,T=l,w=d,I=u,R=p,U=m,O=y,D=g):(x=l,T=h,w=u,I=d,R=m,U=p,O=g,D=y)):(C=h,L=d,V=p,k=y,h>=0?(x=l,T=c,w=u,I=f,R=m,U=v,O=g,D=_):(x=c,T=l,w=f,I=u,R=v,U=m,O=_,D=g)),C===0)return null;let F=x/C,P=T/C,z=1/C,Y=w-F*L,st=I-P*L,q=R-F*V,H=U-P*V,K=O-F*k,ot=D-P*k,it=K*H-ot*q,ut=Y*ot-st*K,Lt=q*st-H*Y;if(s){if(it<0||ut<0||Lt<0)return null}else if((it<0||ut<0||Lt<0)&&(it>0||ut>0||Lt>0))return null;let gt=it+ut+Lt;if(gt===0)return null;let dt=z*(it*L+ut*V+Lt*k);return(gt>0?dt<0:dt>0)?null:this.at(dt/gt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},hc=class extends dr{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Me(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=$u,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},rp=new ge,cr=new cc,Pl=new Bs,ap=new W,Ll=new W,Dl=new W,Nl=new W,op=new W,lp=new W,cp=new W,Ul=new Rt,Fl=new Rt,kl=new Rt,Du=new oe,Bl=new oe,hp=new W,Ol=new W,le=class extends Gi{constructor(t=new Ce,e=new hc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Bl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(Du.fromBufferAttribute(a[c],e),o?Bl.addScaledVector(Du,u):Bl.addScaledVector(Du.sub(n),u))}n.add(Bl)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Pl.copy(n.boundingSphere),Pl.applyMatrix4(r),cr.copy(t.ray).recast(t.near),!(Pl.containsPoint(cr.origin)===!1&&(cr.intersectSphere(Pl,ap)===null||cr.origin.distanceToSquared(ap)>(t.far-t.near)**2))&&(rp.copy(r).invert(),cr.copy(t.ray).applyMatrix4(rp),!(n.boundingBox!==null&&cr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,cr)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=y;M<S;M+=3){let b=o.getX(M),x=o.getX(M+1),T=o.getX(M+2);s=zl(this,g,t,n,c,h,u,b,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=o.getX(p),y=o.getX(p+1),M=o.getX(p+2);s=zl(this,a,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let p=f[m],g=a[p.materialIndex],_=Math.max(p.start,d.start),y=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let M=_,S=y;M<S;M+=3){let b=M,x=M+1,T=M+2;s=zl(this,g,t,n,c,h,u,b,x,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=m,g=v;p<g;p+=3){let _=p,y=p+1,M=p+2;s=zl(this,a,t,n,c,h,u,_,y,M),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function gv(i,t,e,n,s,r,a,o){let l;if(t.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Yi,o),l===null)return null;Ol.copy(o),Ol.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ol);return c<e.near||c>e.far?null:{distance:c,point:Ol.clone(),object:i}}function zl(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Ll),i.getVertexAttribute("position",l,Dl),i.getVertexAttribute("position",c,Nl);let h=gv(i,t,e,n,Ll,Dl,Nl,hp);if(h){let u=new W;yo.getBarycoord(hp,Ll,Dl,Nl,u),s&&(i.getVertexAttribute("uv",o,Ul),i.getVertexAttribute("uv",l,Fl),i.getVertexAttribute("uv",c,kl),h.uv=new Rt().addScaledVector(Ul,u.x).addScaledVector(Fl,u.y).addScaledVector(kl,u.z)),r&&(i.getVertexAttribute("uv1",o,Ul),i.getVertexAttribute("uv1",l,Fl),i.getVertexAttribute("uv1",c,kl),h.uv1=new Rt().addScaledVector(Ul,u.x).addScaledVector(Fl,u.y).addScaledVector(kl,u.z)),a&&(i.getVertexAttribute("normal",o,op),i.getVertexAttribute("normal",l,lp),i.getVertexAttribute("normal",c,cp),h.normal=new W().addScaledVector(op,u.x).addScaledVector(lp,u.y).addScaledVector(cp,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new W,materialIndex:0};yo.getNormal(Ll,Dl,Nl,f.normal),h.face=f,h.barycoord=u}return h}var ci=class extends Mn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fe,h=Fe,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class extends ee{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},ta=new ge,up=new ge,Hl=[],fp=new Xi,vv=new ge,co=new le,ho=new Bs,Os=class extends le{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new bn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,vv)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ta),fp.copy(t.boundingBox).applyMatrix4(ta),this.boundingBox.union(fp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Bs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,ta),ho.copy(t.boundingSphere).applyMatrix4(ta),this.boundingSphere.union(ho)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(co.geometry=this.geometry,co.material=this.material,co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ho.copy(this.boundingSphere),ho.applyMatrix4(n),t.ray.intersectsSphere(ho)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ta),up.multiplyMatrices(n,ta),co.matrixWorld=up,co.raycast(t,Hl);for(let a=0,o=Hl.length;a<o;a++){let l=Hl[a];l.instanceId=r,l.object=this,e.push(l)}Hl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new bn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ci(new Float32Array(s*this.count),s,this.count,Zi,Fn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hr=new Bs,xv=new Rt(.5,.5),Vl=new W,pr=class{constructor(t=new bi,e=new bi,n=new bi,s=new bi,r=new bi,a=new bi){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=oi,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],m=r[8],v=r[9],p=r[10],g=r[11],_=r[12],y=r[13],M=r[14],S=r[15];if(s[0].setComponents(c-a,d-h,g-m,S-_).normalize(),s[1].setComponents(c+a,d+h,g+m,S+_).normalize(),s[2].setComponents(c+o,d+u,g+v,S+y).normalize(),s[3].setComponents(c-o,d-u,g-v,S-y).normalize(),n)s[4].setComponents(l,f,p,M).normalize(),s[5].setComponents(c-l,d-f,g-p,S-M).normalize();else if(s[4].setComponents(c-l,d-f,g-p,S-M).normalize(),e===oi)s[5].setComponents(c+l,d+f,g+p,S+M).normalize();else if(e===vo)s[5].setComponents(l,f,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),hr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),hr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(hr)}intersectsSprite(t){hr.center.set(0,0,0);let e=xv.distanceTo(t.center);return hr.radius=.7071067811865476+e,hr.applyMatrix4(t.matrixWorld),this.intersectsSphere(hr)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Vl.x=s.normal.x>0?t.max.x:t.min.x,Vl.y=s.normal.y>0?t.max.y:t.min.y,Vl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},dp=new ge,uc=class i{constructor(){this.coordinateSystem=oi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];dp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new pr),n[s].setFromProjectionMatrix(dp,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new pr),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var So=class extends Mn{constructor(t=[],e=bs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},To=class extends Mn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Si=class extends Mn{constructor(t,e,n=Qn,s,r,a,o=Fe,l=Fe,c,h=Hi,u=1){if(h!==Hi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new la(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Eo=class extends Si{constructor(t,e=Qn,n=bs,s,r,a=Fe,o=Fe,l,c=Hi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},wo=class extends Mn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ua=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,s,a,2),m("x","z","y",1,-1,t,n,-e,s,a,3),m("x","y","z",1,-1,t,e,n,s,r,4),m("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Re(c,3)),this.setAttribute("normal",new Re(h,3)),this.setAttribute("uv",new Re(u,2));function m(v,p,g,_,y,M,S,b,x,T,C){let w=M/x,I=S/T,L=M/2,R=S/2,U=b/2,V=x+1,O=T+1,D=0,k=0,F=new W;for(let P=0;P<O;P++){let z=P*I-R;for(let Y=0;Y<V;Y++){let st=Y*w-L;F[v]=st*_,F[p]=z*y,F[g]=U,c.push(F.x,F.y,F.z),F[v]=0,F[p]=0,F[g]=b>0?1:-1,h.push(F.x,F.y,F.z),u.push(Y/x),u.push(1-P/T),D+=1}}for(let P=0;P<T;P++)for(let z=0;z<x;z++){let Y=f+z+V*P,st=f+z+V*(P+1),q=f+(z+1)+V*(P+1),H=f+(z+1)+V*P;l.push(Y,st,H),l.push(st,q,H),k+=6}o.addGroup(d,k,C),d+=k,f+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var mr=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],p=n/2,g=0;_(),a===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Re(u,3)),this.setAttribute("normal",new Re(f,3)),this.setAttribute("uv",new Re(d,2));function _(){let M=new W,S=new W,b=0,x=(e-t)/n;for(let T=0;T<=r;T++){let C=[],w=T/r,I=w*(e-t)+t;for(let L=0;L<=s;L++){let R=L/s,U=R*l+o,V=Math.sin(U),O=Math.cos(U);S.x=I*V,S.y=-w*n+p,S.z=I*O,u.push(S.x,S.y,S.z),M.set(V,x,O).normalize(),f.push(M.x,M.y,M.z),d.push(R,1-w),C.push(m++)}v.push(C)}for(let T=0;T<s;T++)for(let C=0;C<r;C++){let w=v[C][T],I=v[C+1][T],L=v[C+1][T+1],R=v[C][T+1];(t>0||C!==0)&&(h.push(w,I,R),b+=3),(e>0||C!==r-1)&&(h.push(I,L,R),b+=3)}c.addGroup(g,b,0),g+=b}function y(M){let S=m,b=new Rt,x=new W,T=0,C=M===!0?t:e,w=M===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,p*w,0),f.push(0,w,0),d.push(.5,.5),m++;let I=m;for(let L=0;L<=s;L++){let U=L/s*l+o,V=Math.cos(U),O=Math.sin(U);x.x=C*O,x.y=p*w,x.z=C*V,u.push(x.x,x.y,x.z),f.push(0,w,0),b.x=V*.5+.5,b.y=O*.5*w+.5,d.push(b.x,b.y),m++}for(let L=0;L<s;L++){let R=S+L,U=I+L;M===!0?h.push(U,U+1,R):h.push(U+1,U,R),T+=3}c.addGroup(g,T,M===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var fc=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Re(r,3)),this.setAttribute("normal",new Re(r.slice(),3)),this.setAttribute("uv",new Re(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(_){let y=new W,M=new W,S=new W;for(let b=0;b<e.length;b+=3)d(e[b+0],y),d(e[b+1],M),d(e[b+2],S),l(y,M,S,_)}function l(_,y,M,S){let b=S+1,x=[];for(let T=0;T<=b;T++){x[T]=[];let C=_.clone().lerp(M,T/b),w=y.clone().lerp(M,T/b),I=b-T;for(let L=0;L<=I;L++)L===0&&T===b?x[T][L]=C:x[T][L]=C.clone().lerp(w,L/I)}for(let T=0;T<b;T++)for(let C=0;C<2*(b-T)-1;C++){let w=Math.floor(C/2);C%2===0?(f(x[T][w+1]),f(x[T+1][w]),f(x[T][w])):(f(x[T][w+1]),f(x[T+1][w+1]),f(x[T+1][w]))}}function c(_){let y=new W;for(let M=0;M<r.length;M+=3)y.x=r[M+0],y.y=r[M+1],y.z=r[M+2],y.normalize().multiplyScalar(_),r[M+0]=y.x,r[M+1]=y.y,r[M+2]=y.z}function h(){let _=new W;for(let y=0;y<r.length;y+=3){_.x=r[y+0],_.y=r[y+1],_.z=r[y+2];let M=p(_)/2/Math.PI+.5,S=g(_)/Math.PI+.5;a.push(M,1-S)}m(),u()}function u(){for(let _=0;_<a.length;_+=6){let y=a[_+0],M=a[_+2],S=a[_+4],b=Math.max(y,M,S),x=Math.min(y,M,S);b>.9&&x<.1&&(y<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),S<.2&&(a[_+4]+=1))}}function f(_){r.push(_.x,_.y,_.z)}function d(_,y){let M=_*3;y.x=t[M+0],y.y=t[M+1],y.z=t[M+2]}function m(){let _=new W,y=new W,M=new W,S=new W,b=new Rt,x=new Rt,T=new Rt;for(let C=0,w=0;C<r.length;C+=9,w+=6){_.set(r[C+0],r[C+1],r[C+2]),y.set(r[C+3],r[C+4],r[C+5]),M.set(r[C+6],r[C+7],r[C+8]),b.set(a[w+0],a[w+1]),x.set(a[w+2],a[w+3]),T.set(a[w+4],a[w+5]),S.copy(_).add(y).add(M).divideScalar(3);let I=p(S);v(b,w+0,_,I),v(x,w+2,y,I),v(T,w+4,M,I)}}function v(_,y,M,S){S<0&&_.x===1&&(a[y]=_.x-1),M.x===0&&M.z===0&&(a[y]=S/2/Math.PI+.5)}function p(_){return Math.atan2(_.z,-_.x)}function g(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.detail)}};var $n=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){$t("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Rt:new W);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new W,s=[],r=[],a=[],o=new W,l=new ge;for(let d=0;d<=t;d++){let m=d/t;s[d]=this.getTangentAt(m,new W)}r[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(ue(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ue(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},fa=class extends $n{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},dc=class extends fa{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Mf(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var pp=new W,mp=new W,Nu=new Mf,Uu=new Mf,Fu=new Mf,pc=class extends $n{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new W){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(mp.subVectors(s[0],s[1]).add(s[0]),c=mp);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(pp.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=pp),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),p=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),p<1e-4&&(p=v),Nu.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,m,v,p),Uu.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,m,v,p),Fu.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,m,v,p)}else this.curveType==="catmullrom"&&(Nu.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Uu.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Fu.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(Nu.calc(l),Uu.calc(l),Fu.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new W().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gp(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function _v(i,t){let e=1-i;return e*e*t}function yv(i,t){return 2*(1-i)*i*t}function Mv(i,t){return i*i*t}function fo(i,t,e,n){return _v(i,t)+yv(i,e)+Mv(i,n)}function bv(i,t){let e=1-i;return e*e*e*t}function Sv(i,t){let e=1-i;return 3*e*e*i*t}function Tv(i,t){return 3*(1-i)*i*i*t}function Ev(i,t){return i*i*i*t}function po(i,t,e,n,s){return bv(i,t)+Sv(i,e)+Tv(i,n)+Ev(i,s)}var Ao=class extends $n{constructor(t=new Rt,e=new Rt,n=new Rt,s=new Rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(po(t,s.x,r.x,a.x,o.x),po(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mc=class extends $n{constructor(t=new W,e=new W,n=new W,s=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(po(t,s.x,r.x,a.x,o.x),po(t,s.y,r.y,a.y,o.y),po(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ro=class extends $n{constructor(t=new Rt,e=new Rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},gc=class extends $n{constructor(t=new W,e=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new W){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new W){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Co=class extends $n{constructor(t=new Rt,e=new Rt,n=new Rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fo(t,s.x,r.x,a.x),fo(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vc=class extends $n{constructor(t=new W,e=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new W){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(fo(t,s.x,r.x,a.x),fo(t,s.y,r.y,a.y),fo(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Io=class extends $n{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(gp(o,l.x,c.x,h.x,u.x),gp(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Rt().fromArray(s))}return this}},vp=Object.freeze({__proto__:null,ArcCurve:dc,CatmullRomCurve3:pc,CubicBezierCurve:Ao,CubicBezierCurve3:mc,EllipseCurve:fa,LineCurve:Ro,LineCurve3:gc,QuadraticBezierCurve:Co,QuadraticBezierCurve3:vc,SplineCurve:Io}),xc=class extends $n{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vp[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new vp[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},gr=class extends xc{constructor(t){super(),this.type="Path",this.currentPoint=new Rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ro(this.currentPoint.clone(),new Rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Co(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new Ao(this.currentPoint.clone(),new Rt(t,e),new Rt(n,s),new Rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Io(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new fa(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},da=class extends gr{constructor(t){super(t),this.uuid=ya(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new gr().fromJSON(s))}return this}};function wv(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=om(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Pv(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],m=i[f+1];d<o&&(o=d),m<l&&(l=m),d>h&&(h=d),m>u&&(u=m)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Po(r,a,e,o,l,c,0),a}function om(i,t,e,n,s){let r;if(s===Vv(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=xp(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=xp(a/n|0,i[a],i[a+1],r);return r&&pa(r,r.next)&&(Do(r),r=r.next),r}function vr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(pa(e,e.next)||Qe(e.prev,e,e.next)===0)){if(Do(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Po(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Fv(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?Rv(i,n,s,r):Av(i)){t.push(l.i,i.i,c.i),Do(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Cv(vr(i),t),Po(i,t,e,n,s,r,2)):a===2&&Iv(i,t,e,n,s,r):Po(vr(i),t,e,n,s,r,1);break}}}function Av(i){let t=i.prev,e=i,n=i.next;if(Qe(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),m=n.next;for(;m!==t;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&uo(s,o,r,l,a,c,m.x,m.y)&&Qe(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rv(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Qe(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),m=Math.min(h,u,f),v=Math.max(o,l,c),p=Math.max(h,u,f),g=Hu(d,m,t,e,n),_=Hu(v,p,t,e,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&uo(o,h,l,u,c,f,y.x,y.y)&&Qe(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=d&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&uo(o,h,l,u,c,f,M.x,M.y)&&Qe(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=p&&y!==s&&y!==a&&uo(o,h,l,u,c,f,y.x,y.y)&&Qe(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=v&&M.y>=m&&M.y<=p&&M!==s&&M!==a&&uo(o,h,l,u,c,f,M.x,M.y)&&Qe(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Cv(i,t){let e=i;do{let n=e.prev,s=e.next.next;!pa(n,s)&&cm(n,e,e.next,s)&&Lo(n,s)&&Lo(s,n)&&(t.push(n.i,e.i,s.i),Do(e),Do(e.next),e=i=s),e=e.next}while(e!==i);return vr(e)}function Iv(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Ov(a,o)){let l=hm(a,o);a=vr(a,a.next),l=vr(l,l.next),Po(a,t,e,n,s,r,0),Po(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Pv(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=om(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Bv(c))}s.sort(Lv);for(let r=0;r<s.length;r++)e=Dv(s[r],e);return e}function Lv(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Dv(i,t){let e=Nv(i,t);if(!e)return t;let n=hm(e,i);return vr(n,n.next),vr(e,e.next)}function Nv(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(pa(i,e))return e;do{if(pa(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&lm(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Lo(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Uv(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Uv(i,t){return Qe(i.prev,i,t.prev)<0&&Qe(t.next,i,i.next)<0}function Fv(i,t,e,n){let s=i;do s.z===0&&(s.z=Hu(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kv(s)}function kv(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Hu(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Bv(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lm(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function uo(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&lm(i,t,e,n,s,r,a,o)}function Ov(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!zv(i,t)&&(Lo(i,t)&&Lo(t,i)&&Hv(i,t)&&(Qe(i.prev,i,t.prev)||Qe(i,t.prev,t))||pa(i,t)&&Qe(i.prev,i,i.next)>0&&Qe(t.prev,t,t.next)>0)}function Qe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function pa(i,t){return i.x===t.x&&i.y===t.y}function cm(i,t,e,n){let s=Wl(Qe(i,t,e)),r=Wl(Qe(i,t,n)),a=Wl(Qe(e,n,i)),o=Wl(Qe(e,n,t));return!!(s!==r&&a!==o||s===0&&Gl(i,e,t)||r===0&&Gl(i,n,t)||a===0&&Gl(e,i,n)||o===0&&Gl(e,t,n))}function Gl(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Wl(i){return i>0?1:i<0?-1:0}function zv(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cm(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Lo(i,t){return Qe(i.prev,i,i.next)<0?Qe(i,t,i.next)>=0&&Qe(i,i.prev,t)>=0:Qe(i,t,i.prev)<0||Qe(i,i.next,t)<0}function Hv(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hm(i,t){let e=Vu(i.i,i.x,i.y),n=Vu(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function xp(i,t,e,n){let s=Vu(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Do(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Vu(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Vv(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Gu=class{static triangulate(t,e,n=2){return wv(t,e,n)}},ra=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];_p(t),yp(n,t);let a=t.length;e.forEach(_p);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,yp(n,e[l]);let o=Gu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function _p(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function yp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var No=class i extends fc{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ms=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],m=[],v=[],p=[];for(let g=0;g<h;g++){let _=g*f-a;for(let y=0;y<c;y++){let M=y*u-r;m.push(M,-_,0),v.push(0,0,1),p.push(y/o),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,M=_+c*(g+1),S=_+1+c*(g+1),b=_+1+c*g;d.push(y,M,b),d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Uo=class i extends Ce{constructor(t=new da([new Rt(0,.5),new Rt(-.5,-.5),new Rt(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(o,l,h),o+=l,l=0;this.setIndex(n),this.setAttribute("position",new Re(s,3)),this.setAttribute("normal",new Re(r,3)),this.setAttribute("uv",new Re(a,2));function c(h){let u=s.length/3,f=h.extractPoints(e),d=f.shape,m=f.holes;ra.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,g=m.length;p<g;p++){let _=m[p];ra.isClockWise(_)===!0&&(m[p]=_.reverse())}let v=ra.triangulateShape(d,m);for(let p=0,g=m.length;p<g;p++){let _=m[p];d=d.concat(_)}for(let p=0,g=d.length;p<g;p++){let _=d[p];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let p=0,g=v.length;p<g;p++){let _=v[p],y=_[0]+u,M=_[1]+u,S=_[2]+u;n.push(y,M,S),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Gv(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let a=e[t.shapes[s]];n.push(a)}return new i(n,t.curveSegments)}};function Gv(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var Fo=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new W,f=new W,d=[],m=[],v=[],p=[];for(let g=0;g<=n;g++){let _=[],y=g/n,M=a+y*o,S=t*Math.cos(M),b=Math.sqrt(t*t-S*S),x=0;g===0&&a===0?x=.5/e:g===n&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let C=T/e,w=s+C*r;u.x=-b*Math.cos(w),u.y=S,u.z=b*Math.sin(w),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),p.push(C+x,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<e;_++){let y=h[g][_+1],M=h[g][_],S=h[g+1][_],b=h[g+1][_+1];(g!==0||a>0)&&d.push(y,M,b),(g!==n-1||l<Math.PI)&&d.push(M,S,b)}this.setIndex(d),this.setAttribute("position",new Re(m,3)),this.setAttribute("normal",new Re(v,3)),this.setAttribute("uv",new Re(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Sr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Mp(s))s.isRenderTargetTexture?($t("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Mp(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function In(i){let t={};for(let e=0;e<i.length;e++){let n=Sr(i[e]);for(let s in n)t[s]=n[s]}return t}function Mp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wv(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:_e.workingColorSpace}var um={clone:Sr,merge:In},Xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,qv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends dr{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xv,this.fragmentShader=qv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Sr(t.uniforms),this.uniformsGroups=Wv(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Me().setHex(s.value);break;case"v2":this.uniforms[n].value=new Rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new W().fromArray(s.value);break;case"v4":this.uniforms[n].value=new oe().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ne().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},_c=class extends pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var yc=class extends dr{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Yp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Mc=class extends dr{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function ea(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Xl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var zs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},bc=class extends zs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Bu,endingEnd:Bu}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ou:r=t,o=2*e-n;break;case zu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ou:a=t,l=2*n-e;break;case zu:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-e)/(s-e),v=m*m,p=v*m,g=-f*p+2*f*v-f*m,_=(1+f)*p+(-1.5-2*f)*v+(-.5+f)*m+1,y=(-1-d)*p+(1.5+d)*v+.5*m,M=d*p-d*v;for(let S=0;S!==o;++S)r[S]=g*a[h+S]+_*a[c+S]+y*a[l+S]+M*a[u+S];return r}},Sc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Tc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ec=class extends zs{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let m=(n-e)/(s-e),v=1-m;for(let p=0;p!==o;++p)r[p]=a[c+p]*v+a[l+p]*m;return r}let f=o*2,d=t-1;for(let m=0;m!==o;++m){let v=a[c+m],p=a[l+m],g=d*f+m*2,_=u[g],y=u[g+1],M=t*f+m*2,S=h[M],b=h[M+1],x=Kv(n,e,_,S,s);r[m]=fm(x,v,y,b,p)}return r}};function fm(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Yv(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Kv(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=fm(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yv(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var jn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=ea(e,this.TimeBufferType),this.values=ea(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:ea(t.times,Array),values:ea(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Xl(t.settings)&&(n.settings={inTangents:ea(t.settings.inTangents,Array),outTangents:ea(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Tc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Sc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new bc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ec(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case mo:e=this.InterpolantFactoryMethodDiscrete;break;case rc:e=this.InterpolantFactoryMethodLinear;break;case Zl:e=this.InterpolantFactoryMethodSmooth;break;case ku:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return $t("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return mo;case this.InterpolantFactoryMethodLinear:return rc;case this.InterpolantFactoryMethodSmooth:return Zl;case this.InterpolantFactoryMethodBezier:return ku}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Xl(this.settings)&&(bp(this.settings.inTangents,t),bp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Xl(this.settings)&&(Sp(this.settings.inTangents,t),Sp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(te("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(te("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){te("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){te("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Zg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){te("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Zl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=e[u+m];if(v!==e[f+m]||v!==e[d+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Xl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function bp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Sp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=rc;var Hs=class extends jn{constructor(t,e,n){super(t,e,n)}};Hs.prototype.ValueTypeName="bool";Hs.prototype.ValueBufferType=Array;Hs.prototype.DefaultInterpolation=mo;Hs.prototype.InterpolantFactoryMethodLinear=void 0;Hs.prototype.InterpolantFactoryMethodSmooth=void 0;var wc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};wc.prototype.ValueTypeName="color";var Ac=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Ac.prototype.ValueTypeName="number";var Rc=class extends zs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Un.slerpFlat(r,0,a,c-o,a,c,l);return r}},ko=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Rc(this.times,this.values,this.getValueSize(),t)}};ko.prototype.ValueTypeName="quaternion";ko.prototype.InterpolantFactoryMethodSmooth=void 0;var Vs=class extends jn{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="string";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=mo;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Cc=class extends jn{constructor(t,e,n,s){super(t,e,n,s)}};Cc.prototype.ValueTypeName="vector";var Ic=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],m=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dm=new Ic,Pc=class{constructor(t){this.manager=t!==void 0?t:dm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Pc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ql=new W,Yl=new Un,Bi=new W,Bo=class extends Gi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=oi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ql,Yl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,Bi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ql,Yl,Bi),Bi.x===1&&Bi.y===1&&Bi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ql,Yl,Bi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ks=new W,Tp=new Rt,Ep=new Rt,Cn=class extends Bo{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ac*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(uu*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ac*2*Math.atan(Math.tan(uu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ks.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ks.x,ks.y).multiplyScalar(-t/ks.z),ks.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ks.x,ks.y).multiplyScalar(-t/ks.z)}getViewSize(t,e){return this.getViewBounds(t,Tp,Ep),e.subVectors(Ep,Tp)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(uu*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Gs=class extends Bo{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ti=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var na=-90,ia=1,qi=class extends Gi{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Cn(na,ia,t,e);s.layers=this.layers,this.add(s);let r=new Cn(na,ia,t,e);r.layers=this.layers,this.add(r);let a=new Cn(na,ia,t,e);a.layers=this.layers,this.add(a);let o=new Cn(na,ia,t,e);o.layers=this.layers,this.add(o);let l=new Cn(na,ia,t,e);l.layers=this.layers,this.add(l);let c=new Cn(na,ia,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===oi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===vo)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=v,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Lc=class extends Cn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Sf="\\[\\]\\.:\\/",Zv=new RegExp("["+Sf+"]","g"),Tf="[^"+Sf+"]",Jv="[^"+Sf.replace("\\.","")+"]",$v=/((?:WC+[\/:])*)/.source.replace("WC",Tf),jv=/(WCOD+)?/.source.replace("WCOD",Jv),Qv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Tf),tx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Tf),ex=new RegExp("^"+$v+jv+Qv+tx+"$"),nx=["material","materials","bones","map"],Kl=["__proto__","constructor","prototype"],Wu=class{constructor(t,e,n){let s=n||Xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Zv,"")}static parseTrackName(t){let e=ex.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nx.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){$t("PropertyBinding: No target node found for track: "+this.path+".");return}if(Kl.includes(n)||Kl.includes(e.objectIndex)||Kl.includes(s)||Kl.includes(r)){te("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){te("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){te("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){te("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){te("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){te("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){te("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;te("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){te("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){te("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Xe.Composite=Wu;Xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Xe.prototype.GetterByBindingType=[Xe.prototype._getValue_direct,Xe.prototype._getValue_array,Xe.prototype._getValue_arrayElement,Xe.prototype._getValue_toArray];Xe.prototype.SetterByBindingTypeAndVersioning=[[Xe.prototype._setValue_direct,Xe.prototype._setValue_direct_setNeedsUpdate,Xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_array,Xe.prototype._setValue_array_setNeedsUpdate,Xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_arrayElement,Xe.prototype._setValue_arrayElement_setNeedsUpdate,Xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Xe.prototype._setValue_fromArray,Xe.prototype._setValue_fromArray_setNeedsUpdate,Xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var vS=new Float32Array(1);var If=class If{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};If.prototype.isMatrix2=!0;var Xu=If;var _s=ix();function ix(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[l|256]=32768,s[l]=24,s[l|256]=24):c<-14?(n[l]=1024>>-c-14,n[l|256]=1024>>-c-14|32768,s[l]=-c-1,s[l|256]=-c-1):c<=15?(n[l]=c+15<<10,n[l|256]=c+15<<10|32768,s[l]=13,s[l|256]=13):c<128?(n[l]=31744,n[l|256]=64512,s[l]=24,s[l|256]=24):(n[l]=31744,n[l|256]=64512,s[l]=13,s[l|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}function sx(i){Math.abs(i)>65504&&$t("DataUtils.toHalfFloat(): Value out of range."),i=ue(i,-65504,65504),_s.floatView[0]=i;let t=_s.uint32View[0],e=t>>23&511;return _s.baseTable[e]+((t&8388607)>>_s.shiftTable[e])}function rx(i){let t=i>>10;return _s.uint32View[0]=_s.mantissaTable[_s.offsetTable[t]+(i&1023)]+_s.exponentTable[t],_s.floatView[0]}var Oo=class{static toHalfFloat(t){return sx(t)}static fromHalfFloat(t){return rx(t)}};function Ef(i,t,e,n){let s=ax(n);switch(e){case ff:return i*t;case Zi:return i*t/s.components*s.byteLength;case Oc:return i*t/s.components*s.byteLength;case Xs:return i*t*2/s.components*s.byteLength;case zc:return i*t*2/s.components*s.byteLength;case df:return i*t*3/s.components*s.byteLength;case kn:return i*t*4/s.components*s.byteLength;case Hc:return i*t*4/s.components*s.byteLength;case Go:case Wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Xo:case qo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Gc:case Xc:return Math.max(i,16)*Math.max(t,8)/4;case Vc:case Wc:return Math.max(i,8)*Math.max(t,8)/2;case qc:case Yc:case Zc:case Jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Kc:case Yo:case $c:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case jc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qc:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case th:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case eh:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case nh:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case ih:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case sh:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case rh:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ah:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case oh:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case lh:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case ch:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case hh:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case uh:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fh:case dh:case ph:return Math.ceil(i/4)*Math.ceil(t/4)*16;case mh:case gh:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Ko:case vh:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ax(i){switch(i){case rn:case lf:return{byteLength:1,components:1};case xa:case cf:case Tn:return{byteLength:2,components:1};case kc:case Bc:return{byteLength:2,components:4};case Qn:case Fc:case Fn:return{byteLength:4,components:1};case hf:case uf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?$t("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Um(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function lx(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let m;if(h instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)m=i.HALF_FLOAT;else if(h instanceof Uint16Array)m=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)m=i.SHORT;else if(h instanceof Uint32Array)m=i.UNSIGNED_INT;else if(h instanceof Int32Array)m=i.INT;else if(h instanceof Int8Array)m=i.BYTE;else if(h instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:m,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let m=1;m<f.length;m++){let v=f[d],p=f[m];p.start<=v.start+v.count+1?v.count=Math.max(v.count,p.start+p.count-v.start):(++d,f[d]=p)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let p=f[m];i.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var cx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,hx=`#ifdef USE_ALPHAHASH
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
#endif`,ux=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,px=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,gx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,vx=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,xx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_x=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bx=`#ifdef USE_IRIDESCENCE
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
#endif`,Sx=`#ifdef USE_BUMPMAP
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
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Lx=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Dx=`vec3 transformedNormal = objectNormal;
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
#endif`,Nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ox=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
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
#endif`,Gx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Kx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Jx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$x=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,t_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,e_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,n_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,i_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,s_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,r_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,a_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,o_=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,l_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,u_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,d_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,m_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x_=`#if defined( USE_POINTS_UV )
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
#endif`,__=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,y_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,b_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,S_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`#ifdef USE_MORPHTARGETS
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
#endif`,E_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,w_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,A_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P_=`#ifdef USE_NORMALMAP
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
#endif`,L_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,D_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,U_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,B_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,O_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,G_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,W_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,Y_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,K_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z_=`#ifdef USE_SKINNING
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
#endif`,J_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$_=`#ifdef USE_SKINNING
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
#endif`,j_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Q_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ty=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ey=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ny=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,iy=`#ifdef USE_TRANSMISSION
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
#endif`,sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,oy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,cy=`uniform sampler2D t2D;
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
}`,hy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,py=`#include <common>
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
}`,my=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,gy=`#define DISTANCE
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
}`,vy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,xy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_y=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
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
}`,My=`uniform vec3 diffuse;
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
}`,by=`#include <common>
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
}`,Sy=`uniform vec3 diffuse;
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
}`,Ty=`#define LAMBERT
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
}`,Ey=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,wy=`#define MATCAP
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
}`,Ay=`#define MATCAP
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
}`,Ry=`#define NORMAL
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
}`,Cy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iy=`#define PHONG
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
}`,Py=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Ly=`#define STANDARD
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
}`,Dy=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,Ny=`#define TOON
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
}`,Uy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Fy=`uniform float size;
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
}`,ky=`uniform vec3 diffuse;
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
}`,By=`#include <common>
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
}`,Oy=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,zy=`uniform float rotation;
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
}`,Hy=`uniform vec3 diffuse;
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
}`,ce={alphahash_fragment:cx,alphahash_pars_fragment:hx,alphamap_fragment:ux,alphamap_pars_fragment:fx,alphatest_fragment:dx,alphatest_pars_fragment:px,aomap_fragment:mx,aomap_pars_fragment:gx,batching_pars_vertex:vx,batching_vertex:xx,begin_vertex:_x,beginnormal_vertex:yx,bsdfs:Mx,iridescence_fragment:bx,bumpmap_pars_fragment:Sx,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:Ex,clipping_planes_pars_vertex:wx,clipping_planes_vertex:Ax,color_fragment:Rx,color_pars_fragment:Cx,color_pars_vertex:Ix,color_vertex:Px,common:Lx,defaultnormal_vertex:Dx,displacementmap_pars_vertex:Nx,displacementmap_vertex:Ux,emissivemap_fragment:Fx,emissivemap_pars_fragment:kx,colorspace_fragment:Bx,colorspace_pars_fragment:Ox,envmap_fragment:zx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:Vx,envmap_pars_vertex:Gx,envmap_physical_pars_fragment:t_,envmap_vertex:Wx,fog_vertex:Xx,fog_pars_vertex:qx,fog_fragment:Yx,fog_pars_fragment:Kx,gradientmap_pars_fragment:Zx,lightmap_pars_fragment:Jx,lights_lambert_fragment:$x,lights_lambert_pars_fragment:jx,lights_pars_begin:Qx,lights_toon_fragment:e_,lights_toon_pars_fragment:n_,lights_phong_fragment:i_,lights_phong_pars_fragment:s_,lights_physical_fragment:r_,lights_physical_pars_fragment:a_,lights_fragment_begin:o_,lights_fragment_maps:l_,lights_fragment_end:c_,lightprobes_pars_fragment:h_,logdepthbuf_fragment:u_,logdepthbuf_pars_fragment:f_,logdepthbuf_pars_vertex:d_,logdepthbuf_vertex:p_,map_fragment:m_,map_pars_fragment:g_,map_particle_fragment:v_,map_particle_pars_fragment:x_,metalnessmap_fragment:__,metalnessmap_pars_fragment:y_,morphinstance_vertex:M_,morphcolor_vertex:b_,morphnormal_vertex:S_,morphtarget_pars_vertex:T_,morphtarget_vertex:E_,normal_fragment_begin:w_,normal_fragment_maps:A_,normal_pars_fragment:R_,normal_pars_vertex:C_,normal_vertex:I_,normalmap_pars_fragment:P_,clearcoat_normal_fragment_begin:L_,clearcoat_normal_fragment_maps:D_,clearcoat_pars_fragment:N_,iridescence_pars_fragment:U_,opaque_fragment:F_,packing:k_,premultiplied_alpha_fragment:B_,project_vertex:O_,dithering_fragment:z_,dithering_pars_fragment:H_,roughnessmap_fragment:V_,roughnessmap_pars_fragment:G_,shadowmap_pars_fragment:W_,shadowmap_pars_vertex:X_,shadowmap_vertex:q_,shadowmask_pars_fragment:Y_,skinbase_vertex:K_,skinning_pars_vertex:Z_,skinning_vertex:J_,skinnormal_vertex:$_,specularmap_fragment:j_,specularmap_pars_fragment:Q_,tonemapping_fragment:ty,tonemapping_pars_fragment:ey,transmission_fragment:ny,transmission_pars_fragment:iy,uv_pars_fragment:sy,uv_pars_vertex:ry,uv_vertex:ay,worldpos_vertex:oy,background_vert:ly,background_frag:cy,backgroundCube_vert:hy,backgroundCube_frag:uy,cube_vert:fy,cube_frag:dy,depth_vert:py,depth_frag:my,distance_vert:gy,distance_frag:vy,equirect_vert:xy,equirect_frag:_y,linedashed_vert:yy,linedashed_frag:My,meshbasic_vert:by,meshbasic_frag:Sy,meshlambert_vert:Ty,meshlambert_frag:Ey,meshmatcap_vert:wy,meshmatcap_frag:Ay,meshnormal_vert:Ry,meshnormal_frag:Cy,meshphong_vert:Iy,meshphong_frag:Py,meshphysical_vert:Ly,meshphysical_frag:Dy,meshtoon_vert:Ny,meshtoon_frag:Uy,points_vert:Fy,points_frag:ky,shadow_vert:By,shadow_frag:Oy,sprite_vert:zy,sprite_frag:Hy},Ss=class extends nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new So(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ua(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:Sr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:xr});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===_n&&(e.minFilter=De),new qi(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Mh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new qi(1,10,null),this._boxMesh=new le(new ua(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===bs||t.mapping===Ws?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function bh(i,t,e){return new Ss(i,{minFilter:_n,generateMipmaps:t,type:Tn,colorSpace:ur,depthBuffer:e})}function ba(i,t,e){return new pe({name:i,uniforms:t,vertexShader:ce.cube_vert,fragmentShader:e,side:Sn,blending:xr,depthTest:!1,depthWrite:!1})}function pm(i){return ba(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mm(i){return ba(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vy=256,gm=256,Gy=512,Df=class{constructor(t){this._cubeMapGenerator=new Mh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(xh(6/r),16),Vy),o=Math.min(2*a,gm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=bh(a,!1,!1),n.texture.minFilter=De);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Wy());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bs||t.mapping===Ws?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(xh(s),gm),Gy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=bh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Wy(){return ba("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Ct={common:{diffuse:{value:new Me(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new Rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Me(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Me(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Me(16777215)},opacity:{value:1},center:{value:new Rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},$i={basic:{uniforms:In([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.fog]),vertexShader:ce.meshbasic_vert,fragmentShader:ce.meshbasic_frag},lambert:{uniforms:In([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Me(0)},envMapIntensity:{value:1}}]),vertexShader:ce.meshlambert_vert,fragmentShader:ce.meshlambert_frag},phong:{uniforms:In([Ct.common,Ct.specularmap,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,Ct.lights,{emissive:{value:new Me(0)},specular:{value:new Me(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ce.meshphong_vert,fragmentShader:ce.meshphong_frag},standard:{uniforms:In([Ct.common,Ct.envmap,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.roughnessmap,Ct.metalnessmap,Ct.fog,Ct.lights,{emissive:{value:new Me(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag},toon:{uniforms:In([Ct.common,Ct.aomap,Ct.lightmap,Ct.emissivemap,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.gradientmap,Ct.fog,Ct.lights,{emissive:{value:new Me(0)}}]),vertexShader:ce.meshtoon_vert,fragmentShader:ce.meshtoon_frag},matcap:{uniforms:In([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,Ct.fog,{matcap:{value:null}}]),vertexShader:ce.meshmatcap_vert,fragmentShader:ce.meshmatcap_frag},points:{uniforms:In([Ct.points,Ct.fog]),vertexShader:ce.points_vert,fragmentShader:ce.points_frag},dashed:{uniforms:In([Ct.common,Ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ce.linedashed_vert,fragmentShader:ce.linedashed_frag},depth:{uniforms:In([Ct.common,Ct.displacementmap]),vertexShader:ce.depth_vert,fragmentShader:ce.depth_frag},normal:{uniforms:In([Ct.common,Ct.bumpmap,Ct.normalmap,Ct.displacementmap,{opacity:{value:1}}]),vertexShader:ce.meshnormal_vert,fragmentShader:ce.meshnormal_frag},sprite:{uniforms:In([Ct.sprite,Ct.fog]),vertexShader:ce.sprite_vert,fragmentShader:ce.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ce.background_vert,fragmentShader:ce.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ce.backgroundCube_vert,fragmentShader:ce.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ce.cube_vert,fragmentShader:ce.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ce.equirect_vert,fragmentShader:ce.equirect_frag},distance:{uniforms:In([Ct.common,Ct.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ce.distance_vert,fragmentShader:ce.distance_frag},shadow:{uniforms:In([Ct.lights,Ct.fog,{color:{value:new Me(0)},opacity:{value:1}}]),vertexShader:ce.shadow_vert,fragmentShader:ce.shadow_frag}};$i.physical={uniforms:In([$i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new Rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Me(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new Rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Me(0)},specularColor:{value:new Me(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new Rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ce.meshphysical_vert,fragmentShader:ce.meshphysical_frag};var _h={r:0,b:0,g:0},Xy=new ge,Fm=new ne;Fm.set(-1,0,0,0,1,0,0,0,1);function qy(i,t,e,n,s,r){let a=new Me(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,m=null;function v(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let x=b.mapping;(x===bs||x===Ws||x===Ho||x===Vo)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(S):b=t.get(b)}return b}function p(S){let b=S.background,x=d.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},d.set(S,x));let T=S.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==T){let C=b.image;if(!(C&&(b.isCubeTexture===!0?C.length===6&&C.includes(void 0)===!1:C.height>0)))return null;m===null&&(m=new Df(i)),x.renderTarget=m.fromTexture(b,T,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function g(S){let b=!1,x=v(S);x===null?y(a,o):x&&x.isColor&&(y(x,1),b=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(S,b){let x=v(b);x&&x.isCubeTexture?(c===void 0&&(c=new le(new ua(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:Sr($i.backgroundCube.uniforms),vertexShader:$i.backgroundCube.vertexShader,fragmentShader:$i.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,C,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Xy.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Fm),c.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ie,(h!==x||u!==x.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new le(new Ms(2,2),new pe({name:"BackgroundMaterial",uniforms:Sr($i.background.uniforms),vertexShader:$i.background.vertexShader,fragmentShader:$i.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=_e.getTransfer(x.colorSpace)!==Ie,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,f=i.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function y(S,b){S.getRGB(_h,bf(i)),e.buffers.color.setClear(_h.r,_h.g,_h.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,y(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,y(a,o)},render:g,addToRenderList:_,dispose:M}}function Yy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(I,L,R,U,V){let O=!1,D=u(I,U,R,L);r!==D&&(r=D,c(r.object)),O=d(I,U,R,V),O&&m(I,U,R,V),V!==null&&t.update(V,i.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,M(I,L,R,U),V!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(V).buffer))}function l(){return i.createVertexArray()}function c(I){return i.bindVertexArray(I)}function h(I){return i.deleteVertexArray(I)}function u(I,L,R,U){let V=U.wireframe===!0,O=n[L.id];O===void 0&&(O={},n[L.id]=O);let D=I.isInstancedMesh===!0?I.id:0,k=O[D];k===void 0&&(k={},O[D]=k);let F=k[R.id];F===void 0&&(F={},k[R.id]=F);let P=F[V];return P===void 0&&(P=f(l()),F[V]=P),P}function f(I){let L=[],R=[],U=[];for(let V=0;V<e;V++)L[V]=0,R[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:R,attributeDivisors:U,object:I,attributes:{},index:null}}function d(I,L,R,U){let V=r.attributes,O=L.attributes,D=0,k=R.getAttributes();for(let F in k)if(k[F].location>=0){let z=V[F],Y=O[F];if(Y===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),z===void 0||z.attribute!==Y||Y&&z.data!==Y.data)return!0;D++}return r.attributesNum!==D||r.index!==U}function m(I,L,R,U){let V={},O=L.attributes,D=0,k=R.getAttributes();for(let F in k)if(k[F].location>=0){let z=O[F];z===void 0&&(F==="instanceMatrix"&&I.instanceMatrix&&(z=I.instanceMatrix),F==="instanceColor"&&I.instanceColor&&(z=I.instanceColor));let Y={};Y.attribute=z,z&&z.data&&(Y.data=z.data),V[F]=Y,D++}r.attributes=V,r.attributesNum=D,r.index=U}function v(){let I=r.newAttributes;for(let L=0,R=I.length;L<R;L++)I[L]=0}function p(I){g(I,0)}function g(I,L){let R=r.newAttributes,U=r.enabledAttributes,V=r.attributeDivisors;R[I]=1,U[I]===0&&(i.enableVertexAttribArray(I),U[I]=1),V[I]!==L&&(i.vertexAttribDivisor(I,L),V[I]=L)}function _(){let I=r.newAttributes,L=r.enabledAttributes;for(let R=0,U=L.length;R<U;R++)L[R]!==I[R]&&(i.disableVertexAttribArray(R),L[R]=0)}function y(I,L,R,U,V,O,D){D===!0?i.vertexAttribIPointer(I,L,R,V,O):i.vertexAttribPointer(I,L,R,U,V,O)}function M(I,L,R,U){v();let V=U.attributes,O=R.getAttributes(),D=L.defaultAttributeValues;for(let k in O){let F=O[k];if(F.location>=0){let P=V[k];if(P===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(P=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(P=I.instanceColor)),P!==void 0){let z=P.normalized,Y=P.itemSize,st=t.get(P);if(st===void 0)continue;let q=st.buffer,H=st.type,K=st.bytesPerElement,ot=H===i.INT||H===i.UNSIGNED_INT||P.gpuType===Fc;if(P.isInterleavedBufferAttribute){let it=P.data,ut=it.isInterleavedBuffer===!0?it.stride:it.itemSize,Lt=P.offset;if(it.isInstancedInterleavedBuffer||it.isInstancedBufferAttribute){for(let gt=0;gt<F.locationSize;gt++)g(F.location+gt,it.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let gt=0;gt<F.locationSize;gt++)p(F.location+gt);i.bindBuffer(i.ARRAY_BUFFER,q);for(let gt=0;gt<F.locationSize;gt++)y(F.location+gt,Y/F.locationSize,H,z,ut*K,(Lt+Y/F.locationSize*gt)*K,ot)}else{if(P.isInstancedBufferAttribute){for(let it=0;it<F.locationSize;it++)g(F.location+it,P.meshPerAttribute);I.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let it=0;it<F.locationSize;it++)p(F.location+it);i.bindBuffer(i.ARRAY_BUFFER,q);for(let it=0;it<F.locationSize;it++)y(F.location+it,Y/F.locationSize,H,z,Y*K,Y/F.locationSize*it*K,ot)}}else if(D!==void 0){let z=D[k];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(F.location,z);break;case 3:i.vertexAttrib3fv(F.location,z);break;case 4:i.vertexAttrib4fv(F.location,z);break;default:i.vertexAttrib1fv(F.location,z)}}}}_()}function S(){C();for(let I in n){let L=n[I];for(let R in L){let U=L[R];for(let V in U){let O=U[V];for(let D in O)h(O[D].object),delete O[D];delete U[V]}}delete n[I]}}function b(I){if(n[I.id]===void 0)return;let L=n[I.id];for(let R in L){let U=L[R];for(let V in U){let O=U[V];for(let D in O)h(O[D].object),delete O[D];delete U[V]}}delete n[I.id]}function x(I){for(let L in n){let R=n[L];for(let U in R){let V=R[U];if(V[I.id]===void 0)continue;let O=V[I.id];for(let D in O)h(O[D].object),delete O[D];delete V[I.id]}}}function T(I){for(let L in n){let R=n[L],U=I.isInstancedMesh===!0?I.id:0,V=R[U];if(V!==void 0){for(let O in V){let D=V[O];for(let k in D)h(D[k].object),delete D[k];delete V[O]}delete R[U],Object.keys(R).length===0&&delete n[L]}}}function C(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Ky(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Zy(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==kn&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===Tn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==rn&&x!==Fn&&!T&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&($t("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&$t("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&$t("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),S=i.getParameter(i.MAX_SAMPLES),b=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:M,maxSamples:S,samples:b}}function Jy(i){let t=this,e=null,n=0,s=!1,r=!1,a=new bi,o=new ne,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,g=i.get(u);if(!s||m===null||m.length===0||r&&!p)r?h(null):c();else{let _=r?0:n,y=_*4,M=g.clippingState||null;l.value=M,M=h(m,f,y,d);for(let S=0;S!==y;++S)M[S]=e[S];g.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,p=null;if(v!==0){if(p=l.value,m!==!0||p===null){let g=d+v*4,_=f.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let y=0,M=d;y!==v;++y,M+=4)a.copy(u[y]).applyMatrix4(_,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var vm=256,$y=3,jy=20,km=256,Bm=16,Qy=3,t1=new W,e1=new Me,Sh=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Mh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=t1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,m=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(e1));let p=new qi(n,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=m,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vm,xh(t))}_fromTexture(t,e){t.mapping===bs||t.mapping===Ws?this._setSize(t.image.length===0?vm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=bh(t,!1,!1),n=Math.log2(t)-$y;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=bh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=n1(),this._integrationMaterial=i1());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bm);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Qy)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(km*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=s1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function n1(){return ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${km}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function i1(){return ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bm}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function s1(){return ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function r1(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===Ho||d===Vo)if(t.has(f)){let m=t.get(f).texture;return o(m,f.mapping)}else{let m=f.image;if(m&&m.height>0){let v=new Ss(m.height);return v.fromEquirectangularTexture(i,f),t.set(f,v),f.addEventListener("dispose",c),o(v.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,m=d===Ho||d===Vo,v=d===bs||d===Ws;if(m||v){let p=e.get(f),g=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Sh(i)),p=m?n.fromEquirectangular(f,p):n.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let _=f.image;return m&&_&&_.height>0||v&&_&&l(_)?(n===null&&(n=new Sh(i)),p=m?n.fromEquirectangular(f):n.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,d){return d===Ho?f.mapping=bs:d===Vo&&(f.mapping=Ws),f}function l(f){let d=0,m=6;for(let v=0;v<m;v++)f[v]!==void 0&&d++;return d===m}function c(f){let d=f.target;d.removeEventListener("dispose",c);let m=t.get(d);m!==void 0&&(t.delete(d),m.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let m=e.get(d);m!==void 0&&(e.delete(d),m.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function a1(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oi("WebGLRenderer: "+n+" extension not supported."),s}}}function o1(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(m=>delete s[m]);function o(m){l(m.target)}function l(m){m.index!==null&&t.remove(m.index);for(let p in m.attributes)t.remove(m.attributes[p]);m.removeEventListener("dispose",o),delete s[m.id],a.unregister(m);let v=r.get(m);v&&(t.remove(v),r.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function c(m,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),e.memory.geometries++),v}function h(m){let v=m.attributes;for(let p in v)t.update(v[p],i.ARRAY_BUFFER)}function u(m){let v=m.index,p=m.attributes.position,g=0;if(p===void 0)return;let _=v!==null?v.count:p.count-1,y=p.count>=65535?bo:Mo,M=new y(Math.ceil(_/3)*6,1),S=M.array;if(v!==null){let x=v.array;g=v.version;for(let T=0,C=0;T<_;T+=3){let w=x[T+0],I=x[T+1],L=x[T+2];S[C++]=w,S[C++]=I,S[C++]=I,S[C++]=L,S[C++]=L,S[C++]=w}}else{g=p.version;for(let x=0,T=0;x<_;x+=3){let C=x+0,w=x+1,I=x+2;S[T++]=C,S[T++]=w,S[T++]=w,S[T++]=I,S[T++]=I,S[T++]=C}}M.version=g;let b=r.get(m);b&&t.remove(b),r.set(m,M)}function f(m){let v=r.get(m);if(v){let p=m.index;p!==null&&v.version<p.version&&u(m)}else u(m);return r.get(m)}function d(){for(let m in s){let v=s[m].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function l1(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let v=0;for(let p=0;p<d;p++)v+=f[p];e.update(v,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function c1(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:te("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function h1(i,t,e){let n=new WeakMap,s=new oe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let C=function(){x.dispose(),n.delete(o),o.removeEventListener("dispose",C)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let M=o.attributes.position.count*y,S=1;M>t.maxTextureSize&&(S=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*S*4*u),x=new fr(b,M,S,u);x.type=Fn,x.needsUpdate=!0;let T=y*4;for(let w=0;w<u;w++){let I=p[w],L=g[w],R=_[w],U=M*S*4*w;for(let V=0;V<I.count;V++){let O=V*T;d===!0&&(s.fromBufferAttribute(I,V),b[U+O+0]=s.x,b[U+O+1]=s.y,b[U+O+2]=s.z,b[U+O+3]=0),m===!0&&(s.fromBufferAttribute(L,V),b[U+O+4]=s.x,b[U+O+5]=s.y,b[U+O+6]=s.z,b[U+O+7]=0),v===!0&&(s.fromBufferAttribute(R,V),b[U+O+8]=s.x,b[U+O+9]=s.y,b[U+O+10]=s.z,b[U+O+11]=R.itemSize===4?s.w:1)}}f={count:u,texture:x,size:new Rt(M,S)},n.set(o,f),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let m=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",m),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function u1(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var f1={[ju]:"LINEAR_TONE_MAPPING",[Qu]:"REINHARD_TONE_MAPPING",[tf]:"CINEON_TONE_MAPPING",[ef]:"ACES_FILMIC_TONE_MAPPING",[sf]:"AGX_TONE_MAPPING",[rf]:"NEUTRAL_TONE_MAPPING",[nf]:"CUSTOM_TONE_MAPPING"};function d1(i,t,e,n,s,r){let a=new nn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ce;h.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Re([0,2,0,0,2,0],2));let u=new _c({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new le(h,u),d=new Gs(-1,1,1,-1,0,1),m=null,v=null,p=!1,g,_=null,y=[],M=!1,S=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let T=0;T<y.length;T++){let C=y[T];C.setSize&&C.setSize(b,x)}},this.setEffects=function(b){y=b,M=y.length>0&&y[0].isRenderPass===!0;let x=a.width,T=a.height;y.length>0&&o===null&&(o=new nn(x,T,{type:Tn,depthBuffer:!1,stencilBuffer:!1}),l=new nn(x,T,{type:Tn,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(w=>w.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Si(x,T),r===!0&&(c.format=Ki,c.type=br)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let w=0;w<y.length;w++){let I=y[w];I.setSize&&I.setSize(x,T),C&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===hi&&y.length===0)return!1;if(_=x,x!==null){let T=x.width,C=x.height;(a.width!==T||a.height!==C)&&this.setSize(T,C)}return M===!1&&b.setRenderTarget(a),g=b.toneMapping,b.toneMapping=hi,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=g,p=!0;let x=performance.now(),T=(x-S)/1e3;S=x;let C=a,w=o;for(let I=0;I<y.length;I++){let L=y[I];L.enabled!==!1&&(L.render(b,w,C,T),L.needsSwap!==!1&&(C=w,w=w===o?l:o))}if(m!==b.outputColorSpace||v!==b.toneMapping){m=b.outputColorSpace,v=b.toneMapping,u.defines={},_e.getTransfer(m)===Ie&&(u.defines.SRGB_TRANSFER="");let I=f1[v];I&&(u.defines[I]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=C.texture,b.setRenderTarget(_),b.render(f,d),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Om=new Mn,zm=new Si(1,1),Hm=new Eo(1),Vm=new fr,Gm=new ca,Wm=new So,xm=[],_m=[],ym=new Float32Array(16),Mm=new Float32Array(9),bm=new Float32Array(4);function Sa(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=xm[s];if(r===void 0&&(r=new Float32Array(s),xm[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function un(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function fn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Eh(i,t){let e=_m[t];e===void 0&&(e=new Int32Array(t),_m[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function p1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function m1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2fv(this.addr,t),fn(e,t)}}function g1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(un(e,t))return;i.uniform3fv(this.addr,t),fn(e,t)}}function v1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4fv(this.addr,t),fn(e,t)}}function x1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;bm.set(n),i.uniformMatrix2fv(this.addr,!1,bm),fn(e,n)}}function _1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;Mm.set(n),i.uniformMatrix3fv(this.addr,!1,Mm),fn(e,n)}}function y1(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(un(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),fn(e,t)}else{if(un(e,n))return;ym.set(n),i.uniformMatrix4fv(this.addr,!1,ym),fn(e,n)}}function M1(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function b1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2iv(this.addr,t),fn(e,t)}}function S1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3iv(this.addr,t),fn(e,t)}}function T1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4iv(this.addr,t),fn(e,t)}}function E1(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function w1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(un(e,t))return;i.uniform2uiv(this.addr,t),fn(e,t)}}function A1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(un(e,t))return;i.uniform3uiv(this.addr,t),fn(e,t)}}function R1(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(un(e,t))return;i.uniform4uiv(this.addr,t),fn(e,t)}}function wh(i){return i.version===0&&(i.compareFunction=vf,i.needsUpdate=!0),i}function C1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=wh(zm):r=Om,e.setTexture2D(t||r,s)}function I1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gm,s)}function P1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=wh(Hm):r=Wm,e.setTextureCube(t||r,s)}function L1(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Vm,s)}function D1(i){switch(i){case 5126:return p1;case 35664:return m1;case 35665:return g1;case 35666:return v1;case 35674:return x1;case 35675:return _1;case 35676:return y1;case 5124:case 35670:return M1;case 35667:case 35671:return b1;case 35668:case 35672:return S1;case 35669:case 35673:return T1;case 5125:return E1;case 36294:return w1;case 36295:return A1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return I1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return L1}}function N1(i,t){i.uniform1fv(this.addr,t)}function U1(i,t){let e=Sa(t,this.size,2);i.uniform2fv(this.addr,e)}function F1(i,t){let e=Sa(t,this.size,3);i.uniform3fv(this.addr,e)}function k1(i,t){let e=Sa(t,this.size,4);i.uniform4fv(this.addr,e)}function B1(i,t){let e=Sa(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function O1(i,t){let e=Sa(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function z1(i,t){let e=Sa(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function H1(i,t){i.uniform1iv(this.addr,t)}function V1(i,t){i.uniform2iv(this.addr,t)}function G1(i,t){i.uniform3iv(this.addr,t)}function W1(i,t){i.uniform4iv(this.addr,t)}function X1(i,t){i.uniform1uiv(this.addr,t)}function q1(i,t){i.uniform2uiv(this.addr,t)}function Y1(i,t){i.uniform3uiv(this.addr,t)}function K1(i,t){i.uniform4uiv(this.addr,t)}function Z1(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=wh(zm):a=Om;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function J1(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gm,r[a])}function $1(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=wh(Hm):a=Wm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function j1(i,t,e){let n=this.cache,s=t.length,r=Eh(e,s);un(n,r)||(i.uniform1iv(this.addr,r),fn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Vm,r[a])}function Q1(i){switch(i){case 5126:return N1;case 35664:return U1;case 35665:return F1;case 35666:return k1;case 35674:return B1;case 35675:return O1;case 35676:return z1;case 5124:case 35670:return H1;case 35667:case 35671:return V1;case 35668:case 35672:return G1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return q1;case 36295:return Y1;case 36296:return K1;case 35678:case 36198:case 36298:case 36306:case 35682:return Z1;case 35679:case 36299:case 36307:return J1;case 35680:case 36300:case 36308:case 36293:return $1;case 36289:case 36303:case 36311:case 36292:return j1}}var Nf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=D1(e.type)}},Uf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Q1(e.type)}},Ff=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Pf=/(\w+)(\])?(\[|\.)?/g;function Sm(i,t){i.seq.push(t),i.map[t.id]=t}function tM(i,t,e){let n=i.name,s=n.length;for(Pf.lastIndex=0;;){let r=Pf.exec(n),a=Pf.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Sm(e,c===void 0?new Nf(o,i,t):new Uf(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Ff(o),Sm(e,u)),e=u}}}var Ma=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);tM(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Tm(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var eM=37297,nM=0;function iM(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Em=new ne;function sM(i){_e._getMatrix(Em,_e.workingColorSpace,i);let t=`mat3( ${Em.elements.map(e=>e.toFixed(4))} )`;switch(_e.getTransfer(i)){case go:return[t,"LinearTransferOETF"];case Ie:return[t,"sRGBTransferOETF"];default:return $t("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function wm(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+iM(i.getShaderSource(t),o)}else return r}function rM(i,t){let e=sM(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var aM={[ju]:"Linear",[Qu]:"Reinhard",[tf]:"Cineon",[ef]:"ACESFilmic",[sf]:"AgX",[rf]:"Neutral",[nf]:"Custom"};function oM(i,t){let e=aM[t];return e===void 0?($t("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var yh=new W;function lM(){_e.getLuminanceCoefficients(yh);let i=yh.x.toFixed(4),t=yh.y.toFixed(4),e=yh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function cM(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Jo).join(`
`)}function hM(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function uM(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Jo(i){return i!==""}function Am(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Rm(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fM=/^[ \t]*#include +<([\w\d./]+)>/gm;function kf(i){return i.replace(fM,dM)}function dM(i,t){let e=ce[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return kf(e)}var pM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cm(i){return i.replace(pM,mM)}function mM(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Im(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var gM={[zo]:"SHADOWMAP_TYPE_PCF",[ma]:"SHADOWMAP_TYPE_VSM"};function vM(i){return gM[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var xM={[Ws]:"ENVMAP_MODE_REFRACTION"};function _M(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":xM[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yM={[$u]:"ENVMAP_BLENDING_MULTIPLY",[Wp]:"ENVMAP_BLENDING_MIX",[Xp]:"ENVMAP_BLENDING_ADD"};function MM(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yM[i.combine]||"ENVMAP_BLENDING_NONE"}function bM(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=vM(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=_M(e),u=MM(e),f=cM(e),d=hM(r),m=s.createProgram(),v,p,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Jo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Jo).join(`
`),p.length>0&&(p+=`
`)):(v=[Im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Jo).join(`
`),p=[Im(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==hi?"#define TONE_MAPPING":"",e.toneMapping!==hi?ce.tonemapping_pars_fragment:"",e.toneMapping!==hi?oM("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ce.colorspace_pars_fragment,rM("linearToOutputTexel",e.outputColorSpace),lM(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Jo).join(`
`)),a=kf(a),a=Am(a,e),a=Rm(a,e),o=kf(o),o=Am(o,e),o=Rm(o,e),a=Cm(a),o=Cm(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=g+v+a,y=g+p+o,M=Tm(s,s.VERTEX_SHADER,_),S=Tm(s,s.FRAGMENT_SHADER,y);s.attachShader(m,M),s.attachShader(m,S),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function b(w){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(m)||"",L=s.getShaderInfoLog(M)||"",R=s.getShaderInfoLog(S)||"",U=I.trim(),V=L.trim(),O=R.trim(),D=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(D=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,m,M,S);else{let F=wm(s,M,"vertex"),P=wm(s,S,"fragment");te("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+U+`
`+F+`
`+P)}else U!==""?$t("WebGLProgram: Program Info Log:",U):(V===""||O==="")&&(k=!1);k&&(w.diagnostics={runnable:D,programLog:U,vertexShader:{log:V,prefix:v},fragmentShader:{log:O,prefix:p}})}s.deleteShader(M),s.deleteShader(S),x=new Ma(s,m),T=uM(s,m)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let T;this.getAttributes=function(){return T===void 0&&b(this),T};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=s.getProgramParameter(m,eM)),C},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=nM++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=M,this.fragmentShader=S,this}var SM=0,Bf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Of(t),e.set(t,n)),n}},Of=class{constructor(t){this.id=SM++,this.code=t,this.usedTimes=0}};function TM(i){return i===Xs||i===Yo||i===Ko}function EM(i,t,e,n,s,r){let a=new _o,o=new Bf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x){return l.add(x),x===0?"uv":`uv${x}`}function m(x,T,C,w,I,L){let R=w.fog,U=I.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?w.environment:null,O=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,D=t.get(x.envMap||V,O),k=f[x.type],F=n.precision;x.precision!==null&&(F=n.getMaxPrecision(x.precision),F!==x.precision&&$t("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));let P=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,z=P!==void 0?P.length:0,Y=0;U.morphAttributes.position!==void 0&&(Y=1),U.morphAttributes.normal!==void 0&&(Y=2),U.morphAttributes.color!==void 0&&(Y=3);let st,q,H,K;if(k){let St=$i[k];st=St.vertexShader,q=St.fragmentShader}else{st=x.vertexShader,q=x.fragmentShader;let St=o.getVertexShaderStage(x),Jt=o.getFragmentShaderStage(x);o.update(x,St,Jt),H=St.id,K=Jt.id}let ot=i.getRenderTarget(),it=i.state.buffers.depth.getReversed(),ut=I.isInstancedMesh===!0,Lt=I.isBatchedMesh===!0,gt=!!x.map,dt=!!x.matcap,Nt=!!D,Dt=Nt&&D.isPMREMTexture===!0,It=!!x.aoMap,Ht=!!x.lightMap,Vt=!!x.bumpMap&&x.wireframe===!1,wt=!!x.normalMap,jt=!!x.displacementMap,Gt=!!x.emissiveMap,he=!!x.metalnessMap,Le=!!x.roughnessMap,Xt=x.anisotropy>0,G=x.clearcoat>0,ie=x.diffuseRoughness>0,Qt=x.dispersion>0,Yt=x.retroreflectivity>0,pt=x.iridescence>0,re=x.sheen>0,zt=x.transmission>0,Bt=Xt&&!!x.anisotropyMap,N=G&&!!x.clearcoatMap,E=G&&!!x.clearcoatNormalMap,Z=G&&!!x.clearcoatRoughnessMap,ct=ie&&!!x.diffuseRoughnessMap,rt=pt&&!!x.iridescenceMap,lt=pt&&!!x.iridescenceThicknessMap,Q=re&&!!x.sheenColorMap,nt=re&&!!x.sheenRoughnessMap,$=!!x.specularMap,mt=!!x.specularColorMap,vt=!!x.specularIntensityMap,B=zt&&!!x.transmissionMap,tt=zt&&!!x.thicknessMap,ht=!!x.gradientMap,ft=!!x.alphaMap,xt=x.alphaTest>0,_t=!!x.alphaHash,kt=!!x.extensions,at=hi;x.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(at=i.toneMapping);let Zt=Dt?D.isCompressedCubeTexture?D.image[0].mipmaps:D.mipmaps:null,Et={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:st,fragmentShader:q,defines:x.defines,customVertexShaderID:H,customFragmentShaderID:K,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:Lt,batchingColor:Lt&&I._colorsTexture!==null,instancing:ut,instancingColor:ut&&I.instanceColor!==null,instancingMorph:ut&&I.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:_e.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:gt,matcap:dt,envMap:Nt,envMapMode:Nt&&D.mapping,envMapPMREM:Dt,envMapMaxLod:Dt?Zt.length-1:null,envMapSize:Dt?Zt[0].width:null,aoMap:It,lightMap:Ht,bumpMap:Vt,normalMap:wt,displacementMap:jt,emissiveMap:Gt,normalMapObjectSpace:wt&&x.normalMapType===Kp,normalMapTangentSpace:wt&&x.normalMapType===pf,packedNormalMap:wt&&x.normalMapType===pf&&TM(x.normalMap.format),metalnessMap:he,roughnessMap:Le,anisotropy:Xt,anisotropyMap:Bt,clearcoat:G,clearcoatMap:N,clearcoatNormalMap:E,clearcoatRoughnessMap:Z,diffuseRoughness:ie,diffuseRoughnessMap:ct,dispersion:Qt,retroreflection:Yt,iridescence:pt,iridescenceMap:rt,iridescenceThicknessMap:lt,sheen:re,sheenColorMap:Q,sheenRoughnessMap:nt,specularMap:$,specularColorMap:mt,specularIntensityMap:vt,transmission:zt,transmissionMap:B,thicknessMap:tt,gradientMap:ht,opaque:x.transparent===!1&&x.blending===ga&&x.alphaToCoverage===!1,alphaMap:ft,alphaTest:xt,alphaHash:_t,combine:x.combine,mapUv:gt&&d(x.map.channel),aoMapUv:It&&d(x.aoMap.channel),lightMapUv:Ht&&d(x.lightMap.channel),bumpMapUv:Vt&&d(x.bumpMap.channel),normalMapUv:wt&&d(x.normalMap.channel),displacementMapUv:jt&&d(x.displacementMap.channel),emissiveMapUv:Gt&&d(x.emissiveMap.channel),metalnessMapUv:he&&d(x.metalnessMap.channel),roughnessMapUv:Le&&d(x.roughnessMap.channel),anisotropyMapUv:Bt&&d(x.anisotropyMap.channel),clearcoatMapUv:N&&d(x.clearcoatMap.channel),clearcoatNormalMapUv:E&&d(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(x.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(x.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&d(x.iridescenceThicknessMap.channel),sheenColorMapUv:Q&&d(x.sheenColorMap.channel),sheenRoughnessMapUv:nt&&d(x.sheenRoughnessMap.channel),specularMapUv:$&&d(x.specularMap.channel),specularColorMapUv:mt&&d(x.specularColorMap.channel),specularIntensityMapUv:vt&&d(x.specularIntensityMap.channel),transmissionMapUv:B&&d(x.transmissionMap.channel),thicknessMapUv:tt&&d(x.thicknessMap.channel),alphaMapUv:ft&&d(x.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(wt||Xt),vertexNormals:!!U.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!U.attributes.uv&&(gt||ft),fog:!!R,useFog:x.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||U.attributes.normal===void 0&&wt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:it,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:Y,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:L.filter(St=>St.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:at,decodeVideoTexture:gt&&x.map.isVideoTexture===!0&&_e.getTransfer(x.map.colorSpace)===Ie,decodeVideoTextureEmissive:Gt&&x.emissiveMap.isVideoTexture===!0&&_e.getTransfer(x.emissiveMap.colorSpace)===Ie,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ke,flipSided:x.side===Sn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(kt&&x.extensions.multiDraw===!0||Lt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Et.vertexUv1s=l.has(1),Et.vertexUv2s=l.has(2),Et.vertexUv3s=l.has(3),l.clear(),Et}function v(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let C in x.defines)T.push(C),T.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(p(T,x),g(T,x)),T.push(x.customProgramCacheKey),T.join()}function p(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let T=f[x.type],C;if(T){let w=$i[T];C=um.clone(w.uniforms)}else C=x.uniforms;return C}function y(x,T){let C=h.get(T);return C!==void 0?++C.usedTimes:(C=new bM(i,T,x,s),c.push(C),h.set(T,C)),C}function M(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function b(){o.dispose()}return{getParameters:m,getProgramCacheKey:v,getUniforms:_,acquireProgram:y,releaseProgram:M,releaseShaderCache:S,programs:c,dispose:b}}function wM(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function AM(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Pm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Lm(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,m,v,p,g){let _=i[t];return _===void 0?(_={id:f.id,object:f,geometry:d,material:m,materialVariant:a(f),groupOrder:v,renderOrder:f.renderOrder,z:p,group:g},i[t]=_):(_.id=f.id,_.object=f,_.geometry=d,_.material=m,_.materialVariant=a(f),_.groupOrder=v,_.renderOrder=f.renderOrder,_.z=p,_.group=g),t++,_}function l(f,d,m,v,p,g,_){_.reversedDepth===!0&&(p=-p);let y=o(f,d,m,v,p,g);m.transmission>0?n.push(y):m.transparent===!0?s.push(y):e.push(y)}function c(f,d,m,v,p,g){let _=o(f,d,m,v,p,g);m.transmission>0?n.unshift(_):m.transparent===!0?s.unshift(_):e.unshift(_)}function h(f,d){e.length>1&&e.sort(f||AM),n.length>1&&n.sort(d||Pm),s.length>1&&s.sort(d||Pm)}function u(){for(let f=t,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function RM(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Lm,i.set(n,[a])):s>=r.length?(a=new Lm,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function CM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new W,color:new Me};break;case"SpotLight":e={position:new W,direction:new W,color:new Me,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new W,color:new Me,distance:0,decay:0};break;case"HemisphereLight":e={direction:new W,skyColor:new Me,groundColor:new Me};break;case"RectAreaLight":e={color:new Me,position:new W,halfWidth:new W,halfHeight:new W};break}return i[t.id]=e,e}}}function IM(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var PM=0;function LM(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function DM(i){let t=new CM,e=IM(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new W,r=new ge,a=new ge;function o(c){let h=0,u=0,f=0,d=0,m=0,v=0,p=0,g=0,_=0,y=0,M=0,S=0,b=0,x=0,T=0,C=0;c.sort(LM);for(let I=0,L=c.length;I<L;I++){let R=c[I],U=R.color,V=R.intensity,O=R.distance,D=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===Xs?D=R.shadow.map.texture:D=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=U.r*V,u+=U.g*V,f+=U.b*V;else if(R.isSunLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let F=R.shadow,P=e.get(R);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize.copy(F.mapSize).multiply(F.getFrameExtents()),n.sunShadow[m]=P,n.sunShadowMap[m]=D;let z=F.getViewportCount();for(let Y=0;Y<z;Y++)n.sunShadowMatrix[v+Y]=F.getMatrix(Y),n.sunShadowCascade[v+Y]=F._cascadeData[Y];v+=z,m++}n.sun[d]=k,d++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let F=R.shadow,P=e.get(R);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,n.directionalShadow[p]=P,n.directionalShadowMap[p]=D,n.directionalShadowMatrix[p]=R.shadow.matrix,S++}n.directional[p]=k,p++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(U).multiplyScalar(V),k.distance=O,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[_]=k;let F=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,F.updateMatrices(R),R.castShadow&&C++),n.spotLightMatrix[_]=F.matrix,R.castShadow){let P=e.get(R);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,n.spotShadow[_]=P,n.spotShadowMap[_]=D,x++}_++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(U).multiplyScalar(V),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[y]=k,y++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let F=R.shadow,P=e.get(R);P.shadowIntensity=F.intensity,P.shadowBias=F.bias,P.shadowNormalBias=F.normalBias,P.shadowRadius=F.radius,P.shadowMapSize=F.mapSize,P.shadowCameraNear=F.camera.near,P.shadowCameraFar=F.camera.far,n.pointShadow[g]=P,n.pointShadowMap[g]=D,n.pointShadowMatrix[g]=R.shadow.matrix,b++}n.point[g]=k,g++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(V),k.groundColor.copy(R.groundColor).multiplyScalar(V),n.hemi[M]=k,M++}}y>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ct.LTC_FLOAT_1,n.rectAreaLTC2=Ct.LTC_FLOAT_2):(n.rectAreaLTC1=Ct.LTC_HALF_1,n.rectAreaLTC2=Ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let w=n.hash;(w.sunLength!==d||w.directionalLength!==p||w.pointLength!==g||w.spotLength!==_||w.rectAreaLength!==y||w.hemiLength!==M||w.numSunShadows!==m||w.numDirectionalShadows!==S||w.numPointShadows!==b||w.numSpotShadows!==x||w.numSpotMaps!==T)&&(n.sun.length=d,n.directional.length=p,n.spot.length=_,n.rectArea.length=y,n.point.length=g,n.hemi.length=M,n.sunShadow.length=m,n.sunShadowMap.length=m,n.sunShadowMatrix.length=v,n.sunShadowCascade.length=v,n.directionalShadow.length=S,n.directionalShadowMap.length=S,n.directionalShadowMatrix.length=S,n.pointShadow.length=b,n.pointShadowMap.length=b,n.pointShadowMatrix.length=b,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+T-C,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=C,w.sunLength=d,w.directionalLength=p,w.pointLength=g,w.spotLength=_,w.rectAreaLength=y,w.hemiLength=M,w.numSunShadows=m,w.numDirectionalShadows=S,w.numPointShadows=b,w.numSpotShadows=x,w.numSpotMaps=T,n.version=PM++)}function l(c,h){let u=0,f=0,d=0,m=0,v=0,p=0,g=h.matrixWorldInverse;for(let _=0,y=c.length;_<y;_++){let M=c[_];if(M.isSunLight){let S=n.sun[u];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),u++}else if(M.isDirectionalLight){let S=n.directional[f];S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),f++}else if(M.isSpotLight){let S=n.spot[m];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let S=n.rectArea[v];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),a.identity(),r.copy(M.matrixWorld),r.premultiply(g),a.extractRotation(r),S.halfWidth.set(M.width*.5,0,0),S.halfHeight.set(0,M.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),v++}else if(M.isPointLight){let S=n.point[d];S.position.setFromMatrixPosition(M.matrixWorld),S.position.applyMatrix4(g),d++}else if(M.isHemisphereLight){let S=n.hemi[p];S.direction.setFromMatrixPosition(M.matrixWorld),S.direction.transformDirection(g),p++}}}return{setup:o,setupView:l,state:n}}function Dm(i){let t=new DM(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function NM(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Dm(i),t.set(s,[o])):r>=a.length?(o=new Dm(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var UM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,FM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,kM=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],BM=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Nm=new ge,Zo=new W,Lf=new W;function OM(i,t,e){let n=new pr,s=new Rt,r=new Rt,a=new oe,o=new yc,l=new Mc,c={},h=e.maxTextureSize,u={[Yi]:Sn,[Sn]:Yi,[ke]:ke},f=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Rt},radius:{value:4}},vertexShader:UM,fragmentShader:FM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Ce;m.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new le(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let g=this.type;this.render=function(b,x,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Rp&&($t("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);let C=i.getRenderTarget(),w=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(xr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let R=g!==this.type;R&&x.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=b.length;U<V;U++){let O=b[U],D=O.shadow;if(D===void 0){$t("WebGLShadowMap:",O,"has no shadow.");continue}if(D.autoUpdate===!1&&D.needsUpdate===!1)continue;s.copy(D.mapSize);let k=D.getFrameExtents();s.multiply(k),r.copy(D.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,D.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,D.mapSize.y=r.y));let F=i.state.buffers.depth.getReversed();if(D.camera._reversedDepth=F,D.map===null||R===!0){if(D.map!==null&&(D.map.depthTexture!==null&&(D.map.depthTexture.dispose(),D.map.depthTexture=null),D.map.dispose()),this.type===ma){if(O.isPointLight){$t("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}D.map=new nn(s.x,s.y,{format:Xs,type:Tn,minFilter:De,magFilter:De,generateMipmaps:!1}),D.map.texture.name=O.name+".shadowMap",D.map.depthTexture=new Si(s.x,s.y,Fn),D.map.depthTexture.name=O.name+".shadowMapDepth",D.map.depthTexture.format=Hi,D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Fe,D.map.depthTexture.magFilter=Fe}else O.isPointLight?(D.map=new Ss(s.x),D.map.depthTexture=new Eo(s.x,Qn)):(D.map=new nn(s.x,s.y),D.map.depthTexture=new Si(s.x,s.y,Qn)),D.map.depthTexture.name=O.name+".shadowMap",D.map.depthTexture.format=Hi,this.type===zo?(D.map.depthTexture.compareFunction=F?gf:mf,D.map.depthTexture.minFilter=De,D.map.depthTexture.magFilter=De):(D.map.depthTexture.compareFunction=null,D.map.depthTexture.minFilter=Fe,D.map.depthTexture.magFilter=Fe);D.camera.updateProjectionMatrix()}D.map.isWebGLCubeRenderTarget!==!0&&(D.map.width!==s.x||D.map.height!==s.y)&&D.map.setSize(s.x,s.y);let P=D.map.isWebGLCubeRenderTarget?6:D.getViewportCount();O.isPointLight!==!0&&D.updateMatrices(O,T);let z=(D.camera.layers.mask&4294967294)!==0?D.camera.layers:T.layers;for(let Y=0;Y<P;Y++){let st=D.getCamera(Y);if(O.isPointLight){let q=D.camera,H=D.matrix,K=O.distance||q.far;K!==q.far&&(q.far=K,q.updateProjectionMatrix()),Zo.setFromMatrixPosition(O.matrixWorld),q.position.copy(Zo),Lf.copy(q.position),Lf.add(kM[Y]),q.up.copy(BM[Y]),q.lookAt(Lf),q.updateMatrixWorld(),H.makeTranslation(-Zo.x,-Zo.y,-Zo.z),Nm.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),D._frustum.setFromProjectionMatrix(Nm,q.coordinateSystem,q.reversedDepth)}if(D.map.isWebGLCubeRenderTarget)i.setRenderTarget(D.map,Y),i.clear();else{Y===0&&(i.setRenderTarget(D.map),i.clear());let q=D.getViewport(Y);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),L.viewport(a)}n=D.getFrustum(Y),M(x,T,st,O,z,this.type)}D.isPointLightShadow!==!0&&this.type===ma&&_(D,T),D.needsUpdate=!1}g=this.type,p.needsUpdate=!1,i.setRenderTarget(C,w,I)};function _(b,x){let T=t.update(v);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new nn(s.x,s.y,{format:Xs,type:Tn}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(x,null,T,f,v,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(x,null,T,d,v,null)}function y(b,x,T,C){let w=null,I=T.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)w=I;else if(w=T.isPointLight===!0?l:o,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let L=w.uuid,R=x.uuid,U=c[L];U===void 0&&(U={},c[L]=U);let V=U[R];V===void 0&&(V=w.clone(),U[R]=V,x.addEventListener("dispose",S)),w=V}if(w.visible=x.visible,w.wireframe=x.wireframe,C===ma?w.side=x.shadowSide!==null?x.shadowSide:x.side:w.side=x.shadowSide!==null?x.shadowSide:u[x.side],w.alphaMap=x.alphaMap,w.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,w.map=x.map,w.clipShadows=x.clipShadows,w.clippingPlanes=x.clippingPlanes,w.clipIntersection=x.clipIntersection,w.displacementMap=x.displacementMap,w.displacementScale=x.displacementScale,w.displacementBias=x.displacementBias,w.wireframeLinewidth=x.wireframeLinewidth,w.linewidth=x.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=T}return w}function M(b,x,T,C,w,I){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===ma)&&(!b.frustumCulled||b.intersectsFrustum(n))){b.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,b.matrixWorld);let U=t.update(b),V=b.material;if(Array.isArray(V)){let O=U.groups;for(let D=0,k=O.length;D<k;D++){let F=O[D],P=V[F.materialIndex];if(P&&P.visible){let z=y(b,P,C,I);b.onBeforeShadow(i,b,x,T,U,z,F),i.renderBufferDirect(T,null,U,z,b,F),b.onAfterShadow(i,b,x,T,U,z,F)}}}else if(V.visible){let O=y(b,V,C,I);b.onBeforeShadow(i,b,x,T,U,O,null),i.renderBufferDirect(T,null,U,O,b,null),b.onAfterShadow(i,b,x,T,U,O,null)}}let R=b.children;for(let U=0,V=R.length;U<V;U++)M(R[U],x,T,C,w,I)}function S(b){b.target.removeEventListener("dispose",S);for(let T in c){let C=c[T],w=b.target.uuid;w in C&&(C[w].dispose(),delete C[w])}}}function zM(i,t){function e(){let B=!1,tt=new oe,ht=null,ft=new oe(0,0,0,0);return{setMask:function(xt){ht!==xt&&!B&&(i.colorMask(xt,xt,xt,xt),ht=xt)},setLocked:function(xt){B=xt},setClear:function(xt,_t,kt,at,Zt){Zt===!0&&(xt*=at,_t*=at,kt*=at),tt.set(xt,_t,kt,at),ft.equals(tt)===!1&&(i.clearColor(xt,_t,kt,at),ft.copy(tt))},reset:function(){B=!1,ht=null,ft.set(-1,0,0,0)}}}function n(){let B=!1,tt=!1,ht=null,ft=null,xt=null;return{setReversed:function(_t){if(tt!==_t){let kt=t.get("EXT_clip_control");_t?kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.ZERO_TO_ONE_EXT):kt.clipControlEXT(kt.LOWER_LEFT_EXT,kt.NEGATIVE_ONE_TO_ONE_EXT),tt=_t;let at=xt;xt=null,this.setClear(at)}},getReversed:function(){return tt},setTest:function(_t){_t?it(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(_t){ht!==_t&&!B&&(i.depthMask(_t),ht=_t)},setFunc:function(_t){if(tt&&(_t=rm[_t]),ft!==_t){switch(_t){case $l:i.depthFunc(i.NEVER);break;case jl:i.depthFunc(i.ALWAYS);break;case Ql:i.depthFunc(i.LESS);break;case aa:i.depthFunc(i.LEQUAL);break;case tc:i.depthFunc(i.EQUAL);break;case ec:i.depthFunc(i.GEQUAL);break;case nc:i.depthFunc(i.GREATER);break;case ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ft=_t}},setLocked:function(_t){B=_t},setClear:function(_t){xt!==_t&&(xt=_t,tt&&(_t=1-_t),i.clearDepth(_t))},reset:function(){B=!1,ht=null,ft=null,xt=null,tt=!1}}}function s(){let B=!1,tt=null,ht=null,ft=null,xt=null,_t=null,kt=null,at=null,Zt=null;return{setTest:function(Et){B||(Et?it(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(Et){tt!==Et&&!B&&(i.stencilMask(Et),tt=Et)},setFunc:function(Et,St,Jt){(ht!==Et||ft!==St||xt!==Jt)&&(i.stencilFunc(Et,St,Jt),ht=Et,ft=St,xt=Jt)},setOp:function(Et,St,Jt){(_t!==Et||kt!==St||at!==Jt)&&(i.stencilOp(Et,St,Jt),_t=Et,kt=St,at=Jt)},setLocked:function(Et){B=Et},setClear:function(Et){Zt!==Et&&(i.clearStencil(Et),Zt=Et)},reset:function(){B=!1,tt=null,ht=null,ft=null,xt=null,_t=null,kt=null,at=null,Zt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,y=null,M=null,S=null,b=null,x=null,T=new Me(0,0,0),C=0,w=!1,I=null,L=null,R=null,U=null,V=null,O=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),D=!1,k=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),D=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),D=k>=2);let P=null,z={},Y=i.getParameter(i.SCISSOR_BOX),st=i.getParameter(i.VIEWPORT),q=new oe().fromArray(Y),H=new oe().fromArray(st);function K(B,tt,ht,ft){let xt=new Uint8Array(4),_t=i.createTexture();i.bindTexture(B,_t),i.texParameteri(B,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(B,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let kt=0;kt<ht;kt++)B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?i.texImage3D(tt,0,i.RGBA,1,1,ft,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(tt+kt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return _t}let ot={};ot[i.TEXTURE_2D]=K(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=K(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=K(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=K(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(aa),wt(!1),jt(qu),it(i.CULL_FACE),Ht(xr);function it(B){h[B]!==!0&&(i.enable(B),h[B]=!0)}function ut(B){h[B]!==!1&&(i.disable(B),h[B]=!1)}function Lt(B,tt){return B===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===tt&&f[i.READ_FRAMEBUFFER]===tt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,tt),f[i.DRAW_FRAMEBUFFER]=tt,f[i.READ_FRAMEBUFFER]=tt,!0):f[B]===tt?!1:(i.bindFramebuffer(B,tt),f[B]=tt,!0)}function gt(B){return B===i.FRAMEBUFFER&&(B=i.DRAW_FRAMEBUFFER),f[B]||null}function dt(B,tt){let ht=m,ft=!1;if(B){ht=d.get(tt),ht===void 0&&(ht=[],d.set(tt,ht));let xt=B.textures;if(ht.length!==xt.length||ht[0]!==i.COLOR_ATTACHMENT0){for(let _t=0,kt=xt.length;_t<kt;_t++)ht[_t]=i.COLOR_ATTACHMENT0+_t;ht.length=xt.length,ft=!0}}else ht[0]!==i.BACK&&(ht[0]=i.BACK,ft=!0);ft&&i.drawBuffers(ht)}function Nt(B){return v!==B?(i.useProgram(B),v=B,!0):!1}let Dt={[_r]:i.FUNC_ADD,[Cp]:i.FUNC_SUBTRACT,[Ip]:i.FUNC_REVERSE_SUBTRACT};Dt[Pp]=i.MIN,Dt[Lp]=i.MAX;let It={[Nc]:i.ZERO,[yr]:i.ONE,[Dp]:i.SRC_COLOR,[Ju]:i.SRC_ALPHA,[Op]:i.SRC_ALPHA_SATURATE,[kp]:i.DST_COLOR,[Up]:i.DST_ALPHA,[Np]:i.ONE_MINUS_SRC_COLOR,[Mr]:i.ONE_MINUS_SRC_ALPHA,[Bp]:i.ONE_MINUS_DST_COLOR,[Fp]:i.ONE_MINUS_DST_ALPHA,[zp]:i.CONSTANT_COLOR,[Hp]:i.ONE_MINUS_CONSTANT_COLOR,[Vp]:i.CONSTANT_ALPHA,[Gp]:i.ONE_MINUS_CONSTANT_ALPHA};function Ht(B,tt,ht,ft,xt,_t,kt,at,Zt,Et){if(B===xr){p===!0&&(ut(i.BLEND),p=!1);return}if(p===!1&&(it(i.BLEND),p=!0),B!==va){if(B!==g||Et!==w){if((_!==_r||S!==_r)&&(i.blendEquation(i.FUNC_ADD),_=_r,S=_r),Et)switch(B){case ga:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yu:i.blendFunc(i.ONE,i.ONE);break;case Ku:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Zu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:te("WebGLState: Invalid blending: ",B);break}else switch(B){case ga:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Yu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ku:te("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Zu:te("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:te("WebGLState: Invalid blending: ",B);break}y=null,M=null,b=null,x=null,T.set(0,0,0),C=0,g=B,w=Et}return}xt=xt||tt,_t=_t||ht,kt=kt||ft,(tt!==_||xt!==S)&&(i.blendEquationSeparate(Dt[tt],Dt[xt]),_=tt,S=xt),(ht!==y||ft!==M||_t!==b||kt!==x)&&(i.blendFuncSeparate(It[ht],It[ft],It[_t],It[kt]),y=ht,M=ft,b=_t,x=kt),(at.equals(T)===!1||Zt!==C)&&(i.blendColor(at.r,at.g,at.b,Zt),T.copy(at),C=Zt),g=B,w=!1}function Vt(B,tt){B.side===ke?ut(i.CULL_FACE):it(i.CULL_FACE);let ht=B.side===Sn;tt&&(ht=!ht),wt(ht),B.blending===ga&&B.transparent===!1?Ht(xr):Ht(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let ft=B.stencilWrite;o.setTest(ft),ft&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),he(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function wt(B){I!==B&&(B?i.frontFace(i.CW):i.frontFace(i.CCW),I=B)}function jt(B){B!==wp?(it(i.CULL_FACE),B!==L&&(B===qu?i.cullFace(i.BACK):B===Ap?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),L=B}function Gt(B){B!==R&&(D&&i.lineWidth(B),R=B)}function he(B,tt,ht){B?(it(i.POLYGON_OFFSET_FILL),(U!==tt||V!==ht)&&(U=tt,V=ht,a.getReversed()&&(tt=-tt,ht=-ht),i.polygonOffset(tt,ht))):ut(i.POLYGON_OFFSET_FILL)}function Le(B){B?it(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function Xt(B){B===void 0&&(B=i.TEXTURE0+O-1),P!==B&&(i.activeTexture(B),P=B)}function G(B,tt,ht){ht===void 0&&(P===null?ht=i.TEXTURE0+O-1:ht=P);let ft=z[ht];ft===void 0&&(ft={type:void 0,texture:void 0},z[ht]=ft),(ft.type!==B||ft.texture!==tt)&&(P!==ht&&(i.activeTexture(ht),P=ht),i.bindTexture(B,tt||ot[B]),ft.type=B,ft.texture=tt)}function ie(){let B=z[P];B!==void 0&&B.type!==void 0&&(i.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(B){te("WebGLState:",B)}}function Yt(){try{i.compressedTexImage3D(...arguments)}catch(B){te("WebGLState:",B)}}function pt(){try{i.texSubImage2D(...arguments)}catch(B){te("WebGLState:",B)}}function re(){try{i.texSubImage3D(...arguments)}catch(B){te("WebGLState:",B)}}function zt(){try{i.compressedTexSubImage2D(...arguments)}catch(B){te("WebGLState:",B)}}function Bt(){try{i.compressedTexSubImage3D(...arguments)}catch(B){te("WebGLState:",B)}}function N(){try{i.texStorage2D(...arguments)}catch(B){te("WebGLState:",B)}}function E(){try{i.texStorage3D(...arguments)}catch(B){te("WebGLState:",B)}}function Z(){try{i.texImage2D(...arguments)}catch(B){te("WebGLState:",B)}}function ct(){try{i.texImage3D(...arguments)}catch(B){te("WebGLState:",B)}}function rt(B){return u[B]!==void 0?u[B]:i.getParameter(B)}function lt(B,tt){u[B]!==tt&&(i.pixelStorei(B,tt),u[B]=tt)}function Q(B){q.equals(B)===!1&&(i.scissor(B.x,B.y,B.z,B.w),q.copy(B))}function nt(B){H.equals(B)===!1&&(i.viewport(B.x,B.y,B.z,B.w),H.copy(B))}function $(B,tt){let ht=c.get(tt);ht===void 0&&(ht=new WeakMap,c.set(tt,ht));let ft=ht.get(B);ft===void 0&&(ft=i.getUniformBlockIndex(tt,B.name),i.uniformBlockBinding(tt,ft,ft),ht.set(B,ft))}function mt(B,tt,ht){let xt=c.get(tt).get(B);l[xt]!==ht&&(i.bindBufferBase(i.UNIFORM_BUFFER,xt,ht),l[xt]=ht)}function vt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},P=null,z={},f={},l={},d=new WeakMap,m=[],v=null,p=!1,g=null,_=null,y=null,M=null,S=null,b=null,x=null,T=new Me(0,0,0),C=0,w=!1,I=null,L=null,R=null,U=null,V=null,q.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:ut,bindFramebuffer:Lt,getBoundFramebuffer:gt,drawBuffers:dt,useProgram:Nt,setBlending:Ht,setMaterial:Vt,setFlipSided:wt,setCullFace:jt,setLineWidth:Gt,setPolygonOffset:he,setScissorTest:Le,activeTexture:Xt,bindTexture:G,unbindTexture:ie,compressedTexImage2D:Qt,compressedTexImage3D:Yt,texImage2D:Z,texImage3D:ct,pixelStorei:lt,getParameter:rt,updateUBOMapping:$,uniformBlockBinding:mt,texStorage2D:N,texStorage3D:E,texSubImage2D:pt,texSubImage3D:re,compressedTexSubImage2D:zt,compressedTexSubImage3D:Bt,scissor:Q,viewport:nt,reset:vt}}function HM(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Rt,h=new WeakMap,u=new Set,f,d=new WeakMap,m=new Set,v=new FinalizationRegistry(N=>m.delete(N)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,E){return p?new OffscreenCanvas(N,E):xo("canvas")}function _(N,E,Z){let ct=1,rt=Bt(N);if((rt.width>Z||rt.height>Z)&&(ct=Z/Math.max(rt.width,rt.height)),ct<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let lt=Math.floor(ct*rt.width),Q=Math.floor(ct*rt.height);f===void 0&&(f=g(lt,Q));let nt=E?g(lt,Q):f;return nt.width=lt,nt.height=Q,nt.getContext("2d").drawImage(N,0,0,lt,Q),$t("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+lt+"x"+Q+")."),nt}else return"data"in N&&$t("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),N;return N}function y(N){return N.type===Fn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:N.generateMipmaps}function M(N){i.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?i.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(N,E,Z,ct,rt,lt=!1){if(N!==null){if(i[N]!==void 0)return i[N];$t("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let Q;ct&&(Q=t.get("EXT_texture_norm16"),Q||$t("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=E;if(E===i.RED&&(Z===i.FLOAT&&(nt=i.R32F),Z===i.HALF_FLOAT&&(nt=i.R16F),Z===i.UNSIGNED_BYTE&&(nt=i.R8),Z===i.UNSIGNED_SHORT&&Q&&(nt=Q.R16_EXT),Z===i.SHORT&&Q&&(nt=Q.R16_SNORM_EXT)),E===i.RED_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.R8UI),Z===i.UNSIGNED_SHORT&&(nt=i.R16UI),Z===i.UNSIGNED_INT&&(nt=i.R32UI),Z===i.BYTE&&(nt=i.R8I),Z===i.SHORT&&(nt=i.R16I),Z===i.INT&&(nt=i.R32I)),E===i.RG&&(Z===i.FLOAT&&(nt=i.RG32F),Z===i.HALF_FLOAT&&(nt=i.RG16F),Z===i.UNSIGNED_BYTE&&(nt=i.RG8),Z===i.UNSIGNED_SHORT&&Q&&(nt=Q.RG16_EXT),Z===i.SHORT&&Q&&(nt=Q.RG16_SNORM_EXT)),E===i.RG_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Z===i.UNSIGNED_INT&&(nt=i.RG32UI),Z===i.BYTE&&(nt=i.RG8I),Z===i.SHORT&&(nt=i.RG16I),Z===i.INT&&(nt=i.RG32I)),E===i.RGB_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Z===i.UNSIGNED_INT&&(nt=i.RGB32UI),Z===i.BYTE&&(nt=i.RGB8I),Z===i.SHORT&&(nt=i.RGB16I),Z===i.INT&&(nt=i.RGB32I)),E===i.RGBA_INTEGER&&(Z===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Z===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Z===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Z===i.BYTE&&(nt=i.RGBA8I),Z===i.SHORT&&(nt=i.RGBA16I),Z===i.INT&&(nt=i.RGBA32I)),E===i.RGB&&(Z===i.UNSIGNED_SHORT&&Q&&(nt=Q.RGB16_EXT),Z===i.SHORT&&Q&&(nt=Q.RGB16_SNORM_EXT),Z===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),Z===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),E===i.RGBA){let $=lt?go:_e.getTransfer(rt);Z===i.FLOAT&&(nt=i.RGBA32F),Z===i.HALF_FLOAT&&(nt=i.RGBA16F),Z===i.UNSIGNED_BYTE&&(nt=$===Ie?i.SRGB8_ALPHA8:i.RGBA8),Z===i.UNSIGNED_SHORT&&Q&&(nt=Q.RGBA16_EXT),Z===i.SHORT&&Q&&(nt=Q.RGBA16_SNORM_EXT),Z===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Z===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function x(N,E){let Z;return N?E===null||E===Qn||E===br?Z=i.DEPTH24_STENCIL8:E===Fn?Z=i.DEPTH32F_STENCIL8:E===xa&&(Z=i.DEPTH24_STENCIL8,$t("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Qn||E===br?Z=i.DEPTH_COMPONENT24:E===Fn?Z=i.DEPTH_COMPONENT32F:E===xa&&(Z=i.DEPTH_COMPONENT16),Z}function T(N,E){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==Fe&&N.minFilter!==De?Math.log2(Math.max(E.width,E.height))+1:N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?E.mipmaps.length:1}function C(N){let E=new WeakRef(N);n.get(N).__ref=E,m.add(E),v.register(N,E,E)}function w(N){let E=n.get(N).__ref;E!==void 0&&(m.delete(E),v.unregister(E))}function I(N){R(N.target)}function L(N){U(N.target)}function R(N){N.removeEventListener("dispose",I),w(N),O(N),N.isVideoTexture&&h.delete(N),N.isHTMLTexture&&u.delete(N)}function U(N){N.removeEventListener("dispose",L),w(N),k(N)}function V(){for(let N of m){let E=N.deref();E!==void 0&&(E.isRenderTarget===!0?U(E):R(E))}m.clear(),u.clear()}function O(N){let E=n.get(N);if(E.__webglInit===void 0)return;let Z=N.source,ct=d.get(Z);if(ct){let rt=ct[E.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&D(N),Object.keys(ct).length===0&&d.delete(Z)}n.remove(N)}function D(N){let E=n.get(N);i.deleteTexture(E.__webglTexture);let Z=N.source,ct=d.get(Z);delete ct[E.__cacheKey],a.memory.textures--}function k(N){let E=n.get(N);E.__depthDisposeCallback&&E.__depthDisposeCallback();let Z=N.depthTexture;if(Z&&Z.renderTarget===N&&R(Z),N.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(E.__webglFramebuffer[rt]))for(let lt=0;lt<E.__webglFramebuffer[rt].length;lt++)i.deleteFramebuffer(E.__webglFramebuffer[rt][lt]);else i.deleteFramebuffer(E.__webglFramebuffer[rt]);E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer[rt])}else{if(Array.isArray(E.__webglFramebuffer))for(let rt=0;rt<E.__webglFramebuffer.length;rt++)i.deleteFramebuffer(E.__webglFramebuffer[rt]);else i.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&i.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&i.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let rt=0;rt<E.__webglColorRenderbuffer.length;rt++)E.__webglColorRenderbuffer[rt]&&i.deleteRenderbuffer(E.__webglColorRenderbuffer[rt]);E.__webglDepthRenderbuffer&&i.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let ct=N.textures;for(let rt=0,lt=ct.length;rt<lt;rt++){let Q=n.get(ct[rt]);Q.__webglTexture&&(i.deleteTexture(Q.__webglTexture),a.memory.textures--),n.remove(ct[rt])}n.remove(N)}let F=0;function P(){F=0}function z(){return F}function Y(N){F=N}function st(){let N=F;return N>=s.maxTextures&&$t("WebGLTextures: Trying to use "+(N+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,N}function q(N){let E=[];return E.push(N.wrapS),E.push(N.wrapT),E.push(N.wrapR||0),E.push(N.magFilter),E.push(N.minFilter),E.push(N.anisotropy),E.push(N.internalFormat),E.push(N.format),E.push(N.type),E.push(N.generateMipmaps),E.push(N.mipmapsAutoUpdate),E.push(N.premultiplyAlpha),E.push(N.flipY),E.push(N.unpackAlignment),E.push(N.colorSpace),E.join()}function H(N,E){let Z=n.get(N);if(N.isVideoTexture&&re(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&Z.__version!==N.version){let ct=N.image;if(ct===null)$t("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)$t("WebGLRenderer: Texture marked for update but image is incomplete");else{Ht(Z,N,E);return}}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture,i.TEXTURE0+E)}function K(N,E){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){Ht(Z,N,E);return}else N.isExternalTexture&&(Z.__webglTexture=N.sourceTexture?N.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Z.__webglTexture,i.TEXTURE0+E)}function ot(N,E){let Z=n.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&Z.__version!==N.version){Ht(Z,N,E);return}e.bindTexture(i.TEXTURE_3D,Z.__webglTexture,i.TEXTURE0+E)}function it(N,E){let Z=n.get(N);if(N.version>0&&Z.__version!==N.version){Vt(Z,N,E);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture,i.TEXTURE0+E)}let ut={[zi]:i.REPEAT,[Gn]:i.CLAMP_TO_EDGE,[sc]:i.MIRRORED_REPEAT},Lt={[Fe]:i.NEAREST,[Uc]:i.NEAREST_MIPMAP_NEAREST,[of]:i.NEAREST_MIPMAP_LINEAR,[De]:i.LINEAR,[qp]:i.LINEAR_MIPMAP_NEAREST,[_n]:i.LINEAR_MIPMAP_LINEAR},gt={[Jp]:i.NEVER,[vf]:i.ALWAYS,[$p]:i.LESS,[mf]:i.LEQUAL,[jp]:i.EQUAL,[gf]:i.GEQUAL,[Qp]:i.GREATER,[tm]:i.NOTEQUAL};function dt(N,E){let Z=E.magFilter,ct=E.minFilter;if(E.type===Fn&&E.format!==Hi&&E.format!==Ki&&t.has("OES_texture_float_linear")===!1&&((Z!==Fe||ct!==Fe&&ct!==Uc)&&Oi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Z=Fe,ct=ct!==Fe&&ct!==De&&E.mipmaps.length>0?Uc:Fe),i.texParameteri(N,i.TEXTURE_WRAP_S,ut[E.wrapS]),i.texParameteri(N,i.TEXTURE_WRAP_T,ut[E.wrapT]),(N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY)&&i.texParameteri(N,i.TEXTURE_WRAP_R,ut[E.wrapR]),i.texParameteri(N,i.TEXTURE_MAG_FILTER,Lt[Z]),i.texParameteri(N,i.TEXTURE_MIN_FILTER,Lt[ct]),E.compareFunction&&(i.texParameteri(N,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(N,i.TEXTURE_COMPARE_FUNC,gt[E.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Fe||E.minFilter!==of&&E.minFilter!==_n||E.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(N,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,s.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Nt(N,E){let Z=!1;N.__webglInit===void 0&&(N.__webglInit=!0,E.addEventListener("dispose",I),C(E));let ct=E.source,rt=d.get(ct);rt===void 0&&(rt={},d.set(ct,rt));let lt=q(E);if(lt!==N.__cacheKey){rt[lt]===void 0&&(rt[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,Z=!0),rt[lt].usedTimes++;let Q=rt[N.__cacheKey];Q!==void 0&&(rt[N.__cacheKey].usedTimes--,Q.usedTimes===0&&D(E)),N.__cacheKey=lt,N.__webglTexture=rt[lt].texture}return Z}function Dt(N,E,Z){return Math.floor(Math.floor(N/Z)/E)}function It(N,E,Z,ct){let lt=N.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,E.width,E.height,Z,ct,E.data);else{lt.sort((vt,B)=>vt.start-B.start);let Q=0;for(let vt=1;vt<lt.length;vt++){let B=lt[Q],tt=lt[vt],ht=B.start+B.count,ft=Dt(tt.start,E.width,4),xt=Dt(B.start,E.width,4);tt.start<=ht+1&&ft===xt&&Dt(tt.start+tt.count-1,E.width,4)===ft?B.count=Math.max(B.count,tt.start+tt.count-B.start):(++Q,lt[Q]=tt)}lt.length=Q+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,E.width);for(let vt=0,B=lt.length;vt<B;vt++){let tt=lt[vt],ht=Math.floor(tt.start/4),ft=Math.ceil(tt.count/4),xt=ht%E.width,_t=Math.floor(ht/E.width),kt=ft,at=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(i.UNPACK_SKIP_ROWS,_t),e.texSubImage2D(i.TEXTURE_2D,0,xt,_t,kt,at,Z,ct,E.data)}N.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt)}}function Ht(N,E,Z){let ct=i.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ct=i.TEXTURE_3D);let rt=Nt(N,E),lt=E.source;e.bindTexture(ct,N.__webglTexture,i.TEXTURE0+Z);let Q=n.get(lt);if(lt.version!==Q.__version||rt===!0){if(e.activeTexture(i.TEXTURE0+Z),(typeof ImageBitmap<"u"&&E.image instanceof ImageBitmap)===!1){let at=_e.getPrimaries(_e.workingColorSpace),Zt=E.colorSpace===ui?null:_e.getPrimaries(E.colorSpace),Et=E.colorSpace===ui||at===Zt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Et)}e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment);let $=_(E.image,!1,s.maxTextureSize);$=zt(E,$);let mt=r.convert(E.format,E.colorSpace),vt=r.convert(E.type),B=b(E.internalFormat,mt,vt,E.normalized,E.colorSpace,E.isVideoTexture);dt(ct,E);let tt,ht=E.mipmaps,ft=E.isVideoTexture!==!0,xt=Q.__version===void 0||rt===!0,_t=lt.dataReady,kt=T(E,$);if(E.isDepthTexture)B=x(E.format===Ki,E.type),xt&&(ft?e.texStorage2D(i.TEXTURE_2D,1,B,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,B,$.width,$.height,0,mt,vt,null));else if(E.isDataTexture)if(ht.length>0){ft&&xt&&e.texStorage2D(i.TEXTURE_2D,kt,B,ht[0].width,ht[0].height);for(let at=0,Zt=ht.length;at<Zt;at++)tt=ht[at],ft?_t&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,tt.width,tt.height,mt,vt,tt.data):e.texImage2D(i.TEXTURE_2D,at,B,tt.width,tt.height,0,mt,vt,tt.data);E.generateMipmaps=!1}else ft?(xt&&e.texStorage2D(i.TEXTURE_2D,kt,B,$.width,$.height),_t&&It(E,$,mt,vt)):e.texImage2D(i.TEXTURE_2D,0,B,$.width,$.height,0,mt,vt,$.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ft&&xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,B,ht[0].width,ht[0].height,$.depth);for(let at=0,Zt=ht.length;at<Zt;at++)if(tt=ht[at],E.format!==kn)if(mt!==null)if(ft){if(_t)if(E.layerUpdates.size>0){let Et=Ef(tt.width,tt.height,E.format,E.type);for(let St of E.layerUpdates){let Jt=tt.data.subarray(St*Et/tt.data.BYTES_PER_ELEMENT,(St+1)*Et/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,St,tt.width,tt.height,1,mt,Jt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,tt.width,tt.height,$.depth,mt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,B,tt.width,tt.height,$.depth,0,tt.data,0,0);else $t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ft?_t&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,tt.width,tt.height,$.depth,mt,vt,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,B,tt.width,tt.height,$.depth,0,mt,vt,tt.data);E.layerUpdates.size>0&&E.clearLayerUpdates()}else{ft&&xt&&e.texStorage2D(i.TEXTURE_2D,kt,B,ht[0].width,ht[0].height);for(let at=0,Zt=ht.length;at<Zt;at++)tt=ht[at],E.format!==kn?mt!==null?ft?_t&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,tt.width,tt.height,mt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,B,tt.width,tt.height,0,tt.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ft?_t&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,tt.width,tt.height,mt,vt,tt.data):e.texImage2D(i.TEXTURE_2D,at,B,tt.width,tt.height,0,mt,vt,tt.data)}else if(E.isDataArrayTexture)if(ft){if(xt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,kt,B,$.width,$.height,$.depth),_t)if(E.layerUpdates.size>0){let at=Ef($.width,$.height,E.format,E.type);for(let Zt of E.layerUpdates){let Et=$.data.subarray(Zt*at/$.data.BYTES_PER_ELEMENT,(Zt+1)*at/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Zt,$.width,$.height,1,mt,vt,Et)}E.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,mt,vt,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,B,$.width,$.height,$.depth,0,mt,vt,$.data);else if(E.isData3DTexture)ft?(xt&&e.texStorage3D(i.TEXTURE_3D,kt,B,$.width,$.height,$.depth),_t&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,mt,vt,$.data)):e.texImage3D(i.TEXTURE_3D,0,B,$.width,$.height,$.depth,0,mt,vt,$.data);else if(E.isFramebufferTexture){if(xt)if(ft)e.texStorage2D(i.TEXTURE_2D,kt,B,$.width,$.height);else{let at=$.width,Zt=$.height;for(let Et=0;Et<kt;Et++)e.texImage2D(i.TEXTURE_2D,Et,B,at,Zt,0,mt,vt,null),at>>=1,Zt>>=1}}else if(E.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let at=i.canvas;if(at.getAttribute("content")!=="drawable"&&at.setAttribute("content","drawable"),$.hasAttribute("drawable")||$.setAttribute("drawable",""),$.parentNode!==at){at.appendChild($),u.add(E),at.onpaint=Jt=>{let Ge=Jt.changedElements;for(let Vn of u)Ge.includes(Vn.image)&&(Vn.needsUpdate=!0)},at.requestPaint();return}let Zt;try{Zt=at.getElementImageDefaultSize($)}catch(Jt){if(Jt.name!=="InvalidStateError")throw Jt;at.requestPaint();return}let Et=Math.ceil(Zt.width),St=Math.ceil(Zt.height);if(Et===0||St===0)return;(xt||N.__width!==Et||N.__height!==St)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Et,St,0,i.RGBA,i.UNSIGNED_BYTE,null),N.__width=Et,N.__height=St),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,$,{width:Et,height:St}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ht.length>0){if(ft&&xt){let at=Bt(ht[0]);e.texStorage2D(i.TEXTURE_2D,kt,B,at.width,at.height)}for(let at=0,Zt=ht.length;at<Zt;at++)tt=ht[at],ft?_t&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,mt,vt,tt):e.texImage2D(i.TEXTURE_2D,at,B,mt,vt,tt);E.generateMipmaps=!1}else if(ft){if(xt){let at=Bt($);e.texStorage2D(i.TEXTURE_2D,kt,B,at.width,at.height)}_t&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,mt,vt,$)}else e.texImage2D(i.TEXTURE_2D,0,B,mt,vt,$);y(E)&&E.mipmapsAutoUpdate===!0&&M(ct),Q.__version=lt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function Vt(N,E,Z){if(E.image.length!==6)return;let ct=Nt(N,E),rt=E.source;e.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+Z);let lt=n.get(rt);if(rt.version!==lt.__version||ct===!0){e.activeTexture(i.TEXTURE0+Z);let Q=_e.getPrimaries(_e.workingColorSpace),nt=E.colorSpace===ui?null:_e.getPrimaries(E.colorSpace),$=E.colorSpace===ui||Q===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,E.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,E.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let mt=E.isCompressedTexture||E.image[0].isCompressedTexture,vt=E.image[0]&&E.image[0].isDataTexture,B=[];for(let St=0;St<6;St++)!mt&&!vt?B[St]=_(E.image[St],!0,s.maxCubemapSize):B[St]=vt?E.image[St].image:E.image[St],B[St]=zt(E,B[St]);let tt=B[0],ht=r.convert(E.format,E.colorSpace),ft=r.convert(E.type),xt=b(E.internalFormat,ht,ft,E.normalized,E.colorSpace),_t=E.isVideoTexture!==!0,kt=lt.__version===void 0||ct===!0,at=rt.dataReady,Zt=T(E,tt);dt(i.TEXTURE_CUBE_MAP,E);let Et;if(E.isDepthTexture){if(xt=x(E.format===Ki,E.type),kt)if(_t)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,xt,tt.width,tt.height);else for(let St=0;St<6;St++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,tt.width,tt.height,0,ht,ft,null)}else if(mt){_t&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,xt,tt.width,tt.height);for(let St=0;St<6;St++){Et=B[St].mipmaps;for(let Jt=0;Jt<Et.length;Jt++){let Ge=Et[Jt];E.format!==kn?ht!==null?_t?at&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt,0,0,Ge.width,Ge.height,ht,Ge.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt,xt,Ge.width,Ge.height,0,Ge.data):$t("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_t?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt,0,0,Ge.width,Ge.height,ht,ft,Ge.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt,xt,Ge.width,Ge.height,0,ht,ft,Ge.data)}}}else{if(Et=E.mipmaps,_t&&kt){Et.length>0&&Zt++;let St=Bt(B[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Zt,xt,St.width,St.height)}for(let St=0;St<6;St++)if(vt){_t?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,B[St].width,B[St].height,ht,ft,B[St].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,B[St].width,B[St].height,0,ht,ft,B[St].data);for(let Jt=0;Jt<Et.length;Jt++){let Vn=Et[Jt].image[St].image;_t?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt+1,0,0,Vn.width,Vn.height,ht,ft,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt+1,xt,Vn.width,Vn.height,0,ht,ft,Vn.data)}}else{_t?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,0,0,ht,ft,B[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,0,xt,ht,ft,B[St]);for(let Jt=0;Jt<Et.length;Jt++){let Ge=Et[Jt];_t?at&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt+1,0,0,ht,ft,Ge.image[St]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+St,Jt+1,xt,ht,ft,Ge.image[St])}}}y(E)&&E.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),lt.__version=rt.version,E.onUpdate&&E.onUpdate(E)}N.__version=E.version}function wt(N,E,Z,ct,rt,lt){let Q=r.convert(Z.format,Z.colorSpace),nt=r.convert(Z.type),$=b(Z.internalFormat,Q,nt,Z.normalized,Z.colorSpace),mt=n.get(E),vt=n.get(Z);if(vt.__renderTarget=E,!mt.__hasExternalTextures){let B=Math.max(1,E.width>>lt),tt=Math.max(1,E.height>>lt);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,lt,$,B,tt,E.depth,0,Q,nt,null):e.texImage2D(rt,lt,$,B,tt,0,Q,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,N),pt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,rt,vt.__webglTexture,0,Yt(E)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,rt,vt.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(N,E,Z){if(i.bindRenderbuffer(i.RENDERBUFFER,N),E.depthBuffer){let ct=E.depthTexture,rt=ct&&ct.isDepthTexture?ct.type:null,lt=x(E.stencilBuffer,rt),Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(E),lt,E.width,E.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(E),lt,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,lt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,N)}else{let ct=E.textures;for(let rt=0;rt<ct.length;rt++){let lt=ct[rt],Q=r.convert(lt.format,lt.colorSpace),nt=r.convert(lt.type),$=b(lt.internalFormat,Q,nt,lt.normalized,lt.colorSpace);pt(E)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(E),$,E.width,E.height):Z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(E),$,E.width,E.height):i.renderbufferStorage(i.RENDERBUFFER,$,E.width,E.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Gt(N,E,Z){let ct=E.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,N),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=n.get(E.depthTexture);rt.__renderTarget=E;let lt=ct?E.depthTexture.image[0]:E.depthTexture.image;(!rt.__webglTexture||lt.width!==E.width||lt.height!==E.height)&&(lt.width=E.width,lt.height=E.height,E.depthTexture.needsUpdate=!0),ct?it(E.depthTexture,0):H(E.depthTexture,0);let Q=rt.__webglTexture,nt=Yt(E),$=ct?i.TEXTURE_CUBE_MAP_POSITIVE_X+Z:i.TEXTURE_2D,mt=E.depthTexture.format===Ki?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(E.depthTexture.format===Hi)pt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,$,Q,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,mt,$,Q,0);else if(E.depthTexture.format===Ki)pt(E)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,$,Q,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,mt,$,Q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function he(N){let E=n.get(N),Z=N.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==N.depthTexture){let ct=N.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ct){let rt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ct.removeEventListener("dispose",rt)};ct.addEventListener("dispose",rt),E.__depthDisposeCallback=rt}E.__boundDepthTexture=ct}if(N.depthTexture&&!E.__autoAllocateDepthBuffer)if(Z)for(let ct=0;ct<6;ct++)Gt(E.__webglFramebuffer[ct],N,ct);else N.texture.mipmaps.length>0?Gt(E.__webglFramebuffer[0],N,0):Gt(E.__webglFramebuffer,N,0);else if(Z){E.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[ct]),E.__webglDepthbuffer[ct]===void 0)E.__webglDepthbuffer[ct]=i.createRenderbuffer(),jt(E.__webglDepthbuffer[ct],N,!1);else{let rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,lt)}}else if(N.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=i.createRenderbuffer(),jt(E.__webglDepthbuffer,N,!1);else{let rt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=E.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Le(N,E,Z){let ct=n.get(N);E!==void 0&&wt(ct.__webglFramebuffer,N,N.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Z!==void 0&&he(N)}function Xt(N){let E=N.texture,Z=n.get(N),ct=n.get(E);N.addEventListener("dispose",L),C(N);let rt=N.textures,lt=N.isWebGLCubeRenderTarget===!0,Q=rt.length>1;if(Q||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=E.version,a.memory.textures++),lt){Z.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0){Z.__webglFramebuffer[nt]=[];for(let $=0;$<E.mipmaps.length;$++)Z.__webglFramebuffer[nt][$]=i.createFramebuffer()}else Z.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let nt=0;nt<E.mipmaps.length;nt++)Z.__webglFramebuffer[nt]=i.createFramebuffer()}else Z.__webglFramebuffer=i.createFramebuffer();if(Q)for(let nt=0,$=rt.length;nt<$;nt++){let mt=n.get(rt[nt]);mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture(),a.memory.textures++)}if(N.samples>0&&pt(N)===!1){Z.__webglMultisampledFramebuffer=i.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let nt=0;nt<rt.length;nt++){let $=rt[nt];Z.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Z.__webglColorRenderbuffer[nt]);let mt=r.convert($.format,$.colorSpace),vt=r.convert($.type),B=b($.internalFormat,mt,vt,$.normalized,$.colorSpace,N.isXRRenderTarget===!0),tt=Yt(N);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,B,N.width,N.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,Z.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),N.depthBuffer&&(Z.__webglDepthRenderbuffer=i.createRenderbuffer(),jt(Z.__webglDepthRenderbuffer,N,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),dt(i.TEXTURE_CUBE_MAP,E);for(let nt=0;nt<6;nt++)if(E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)wt(Z.__webglFramebuffer[nt][$],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,$);else wt(Z.__webglFramebuffer[nt],N,E,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);y(E)?M(i.TEXTURE_CUBE_MAP):E.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}else if(Q){for(let nt=0,$=rt.length;nt<$;nt++){let mt=rt[nt],vt=n.get(mt),B=i.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(B=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(B,vt.__webglTexture),dt(B,mt),wt(Z.__webglFramebuffer,N,mt,i.COLOR_ATTACHMENT0+nt,B,0),y(mt)&&M(B)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(nt=N.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,ct.__webglTexture),dt(nt,E),E.mipmaps.length>0)for(let $=0;$<E.mipmaps.length;$++)wt(Z.__webglFramebuffer[$],N,E,i.COLOR_ATTACHMENT0,nt,$);else wt(Z.__webglFramebuffer,N,E,i.COLOR_ATTACHMENT0,nt,0);y(E)?M(nt):E.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,E.mipmaps.length-1),e.unbindTexture()}N.depthBuffer&&he(N)}function G(N){let E=N.textures;for(let Z=0,ct=E.length;Z<ct;Z++){let rt=E[Z];if(y(rt)&&rt.mipmapsAutoUpdate===!0){let lt=S(N),Q=n.get(rt).__webglTexture;e.bindTexture(lt,Q),M(lt),e.unbindTexture()}}}let ie=[];function Qt(N){if(N.samples>0){if(pt(N)===!1){let E=N.textures,Z=N.width,ct=N.height,rt=i.COLOR_BUFFER_BIT,lt=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=n.get(N),nt=E.length>1;if(nt)for(let mt=0;mt<E.length;mt++)e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Q.__webglMultisampledFramebuffer),N.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglFramebuffer);for(let mt=0;mt<E.length;mt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Q.__webglColorRenderbuffer[mt]);let vt=n.get(E[mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,vt,0)}i.blitFramebuffer(0,0,Z,ct,0,0,Z,ct,rt,i.NEAREST),l===!0&&(ie.length=0,ie.push(i.COLOR_ATTACHMENT0+mt),N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&ie.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let mt=0;mt<E.length;mt++){e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.RENDERBUFFER,Q.__webglColorRenderbuffer[mt]);let vt=n.get(E[mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+mt,i.TEXTURE_2D,vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Q.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.storeMultisampledDepthBuffer===!1&&l){let E=N.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[E])}}}function Yt(N){return Math.min(s.maxSamples,N.samples)}function pt(N){let E=n.get(N);return N.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function re(N){let E=a.render.frame;h.get(N)!==E&&(h.set(N,E),N.update())}function zt(N,E){let Z=N.colorSpace,ct=N.format,rt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||Z!==ur&&Z!==ui&&(_e.getTransfer(Z)===Ie?(ct!==kn||rt!==rn)&&$t("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):te("WebGLTextures: Unsupported texture color space:",Z)),E}function Bt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=st,this.resetTextureUnits=P,this.getTextureUnits=z,this.setTextureUnits=Y,this.setTexture2D=H,this.setTexture2DArray=K,this.setTexture3D=ot,this.setTextureCube=it,this.rebindTextures=Le,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=G,this.updateMultisampleRenderTarget=Qt,this.setupDepthRenderbuffer=he,this.setupFrameBufferTexture=wt,this.useMultisampledRTT=pt,this.dispose=V}function VM(i,t){function e(n,s=ui){let r,a=_e.getTransfer(s);if(n===rn)return i.UNSIGNED_BYTE;if(n===kc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Bc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===hf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===uf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lf)return i.BYTE;if(n===cf)return i.SHORT;if(n===xa)return i.UNSIGNED_SHORT;if(n===Fc)return i.INT;if(n===Qn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===Tn)return i.HALF_FLOAT;if(n===ff)return i.ALPHA;if(n===df)return i.RGB;if(n===kn)return i.RGBA;if(n===Hi)return i.DEPTH_COMPONENT;if(n===Ki)return i.DEPTH_STENCIL;if(n===Zi)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===Hc)return i.RGBA_INTEGER;if(n===Go||n===Wo||n===Xo||n===qo)if(a===Ie)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Go)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Go)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Wo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Wc||n===Xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Vc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Wc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===qc||n===Yc||n===Kc||n===Zc||n===Jc||n===Yo||n===$c)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===qc||n===Yc)return a===Ie?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Kc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Zc)return r.COMPRESSED_R11_EAC;if(n===Jc)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Yo)return r.COMPRESSED_RG11_EAC;if(n===$c)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===jc||n===Qc||n===th||n===eh||n===nh||n===ih||n===sh||n===rh||n===ah||n===oh||n===lh||n===ch||n===hh||n===uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===jc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Qc)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===th)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===eh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===nh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ih)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===sh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===rh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ah)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===oh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===lh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ch)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===hh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===uh)return a===Ie?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fh||n===dh||n===ph)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fh)return a===Ie?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===dh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ph)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===mh||n===gh||n===Ko||n===vh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===mh)return r.COMPRESSED_RED_RGTC1_EXT;if(n===gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===vh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===br?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var GM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,WM=`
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

}`,zf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new wo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new pe({vertexShader:GM,fragmentShader:WM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hf=class extends Vi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,m=null,v=typeof XRWebGLBinding<"u",p=new zf,g={},_=e.getContextAttributes(),y=null,M=null,S=[],b=[],x=new Rt,T=null,C=null,w=new Cn;w.viewport=new oe;let I=new Cn;I.viewport=new oe;let L=[w,I],R=new Lc,U=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let H=S[q];return H===void 0&&(H=new ha,S[q]=H),H.getTargetRaySpace()},this.getControllerGrip=function(q){let H=S[q];return H===void 0&&(H=new ha,S[q]=H),H.getGripSpace()},this.getHand=function(q){let H=S[q];return H===void 0&&(H=new ha,S[q]=H),H.getHandSpace()};function O(q){let H=b.indexOf(q.inputSource);if(H===-1)return;let K=S[H];K!==void 0&&(K.update(q.inputSource,q.frame,c||a),K.dispatchEvent({type:q.type,data:q.inputSource}))}function D(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",k);for(let q=0;q<S.length;q++){let H=b[q];H!==null&&(b[q]=null,S[q].disconnect(H))}U=null,V=null,p.reset();for(let q in g)delete g[q];if(t.setRenderTarget(y),d=null,f=null,u=null,s=null,M=null,st.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),C!==null){let q=C.camera;q.fov=C.fov,q.zoom=C.zoom,q.updateProjectionMatrix(),C=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&$t("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&$t("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(y=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",D),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,ot=null,it=null;_.depth&&(it=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,K=_.stencil?Ki:Hi,ot=_.stencil?br:Qn);let ut={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new nn(f.textureWidth,f.textureHeight,{format:kn,type:rn,depthTexture:new Si(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let K={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,K),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new nn(d.framebufferWidth,d.framebufferHeight,{format:kn,type:rn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),st.setContext(s),st.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function k(q){for(let H=0;H<q.removed.length;H++){let K=q.removed[H],ot=b.indexOf(K);ot>=0&&(b[ot]=null,S[ot].disconnect(K))}for(let H=0;H<q.added.length;H++){let K=q.added[H],ot=b.indexOf(K);if(ot===-1){for(let ut=0;ut<S.length;ut++)if(ut>=b.length){b.push(K),ot=ut;break}else if(b[ut]===null){b[ut]=K,ot=ut;break}if(ot===-1)break}let it=S[ot];it&&it.connect(K)}}function F(q,H){H===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(H.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let H=q.near,K=q.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(K=p.depthFar)),R.near=I.near=w.near=H,R.far=I.far=w.far=K,(U!==R.near||V!==R.far)&&(s.updateRenderState({depthNear:R.near,depthFar:R.far}),U=R.near,V=R.far),R.layers.mask=q.layers.mask|6,w.layers.mask=R.layers.mask&-5,I.layers.mask=R.layers.mask&-3;let ot=q.parent,it=R.cameras;F(R,ot);for(let ut=0;ut<it.length;ut++)F(it[ut],ot);R.projectionMatrix.copy(w.projectionMatrix),R.projectionMatrixInverse.copy(w.projectionMatrixInverse),C===null&&q.isPerspectiveCamera&&(C={camera:q,fov:q.fov,zoom:q.zoom}),P(q,R,ot)};function P(q,H,K){K===null?q.matrix.copy(H.matrixWorld):(q.matrix.copy(K.matrixWorld),q.matrix.invert(),q.matrix.multiply(H.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(H.projectionMatrix),q.projectionMatrixInverse.copy(H.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=ac*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(R)},this.getCameraTexture=function(q){return g[q]};let z=null;function Y(q,H){if(h=H.getViewerPose(c||a),m=H,h!==null){let K=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ot=!1;K.length!==R.cameras.length&&(R.cameras.length=0,ot=!0);for(let gt=0;gt<K.length;gt++){let dt=K[gt],Nt=null;if(d!==null)Nt=d.getViewport(dt);else{let It=u.getViewSubImage(f,dt);Nt=It.viewport,gt===0&&(t.setRenderTargetTextures(M,It.colorTexture,It.depthStencilTexture),t.setRenderTarget(M))}let Dt=L[gt];Dt===void 0&&(Dt=new Cn,Dt.layers.enable(gt),Dt.viewport=new oe,L[gt]=Dt),Dt.matrix.fromArray(dt.transform.matrix),Dt.matrix.decompose(Dt.position,Dt.quaternion,Dt.scale),Dt.projectionMatrix.fromArray(dt.projectionMatrix),Dt.projectionMatrixInverse.copy(Dt.projectionMatrix).invert(),Dt.viewport.set(Nt.x,Nt.y,Nt.width,Nt.height),gt===0&&(R.matrix.copy(Dt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ot===!0&&R.cameras.push(Dt)}let it=s.enabledFeatures;if(it&&it.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let gt=u.getDepthInformation(K[0]);gt&&gt.isValid&&gt.texture&&p.init(gt,s.renderState)}if(it&&it.includes("camera-access")&&v){t.state.unbindTexture(),u=n.getBinding();for(let gt=0;gt<K.length;gt++){let dt=K[gt].camera;if(dt){let Nt=g[dt];Nt||(Nt=new wo,g[dt]=Nt);let Dt=u.getCameraImage(dt);Nt.sourceTexture=Dt}}}}for(let K=0;K<S.length;K++){let ot=b[K],it=S[K];ot!==null&&it!==void 0&&it.update(ot,H,c||a)}z&&z(q,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),m=null}let st=new Um;st.setAnimationLoop(Y),this.setAnimationLoop=function(q){z=q},this.dispose=function(){}}},XM=new ge,Xm=new ne;Xm.set(-1,0,0,0,1,0,0,0,1);function qM(i,t){function e(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,bf(i)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function s(p,g,_,y,M){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(p,g):g.isMeshLambertMaterial?(r(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(p,g),u(p,g)):g.isMeshPhongMaterial?(r(p,g),h(p,g),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(p,g),f(p,g),g.isMeshPhysicalMaterial&&d(p,g,M)):g.isMeshMatcapMaterial?(r(p,g),m(p,g)):g.isMeshDepthMaterial?r(p,g):g.isMeshDistanceMaterial?(r(p,g),v(p,g)):g.isMeshNormalMaterial?r(p,g):g.isLineBasicMaterial?(a(p,g),g.isLineDashedMaterial&&o(p,g)):g.isPointsMaterial?l(p,g,_,y):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,e(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===Sn&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,e(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===Sn&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,e(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,e(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);let _=t.get(g),y=_.envMap,M=_.envMapRotation;y&&(p.envMap.value=y,p.envMapRotation.value.setFromMatrix4(XM.makeRotationFromEuler(M)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Xm),p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,p.aoMapTransform))}function a(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform))}function o(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,y){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=y*.5,g.map&&(p.map.value=g.map,e(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,e(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,e(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function h(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function u(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function f(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function d(p,g,_){p.ior.value=g.ior,g.diffuseRoughness>0&&(p.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Sn&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.retroreflectivity>0&&(p.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){let _=t.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function YM(i,t,e,n){let s={},r={};function a(_,y){let M=y.program;n.uniformBlockBinding(_,M,s[_.id])}function o(_,y){let M=s[_.id];M===void 0&&(m(_),M=l(_),s[_.id]=M,_.addEventListener("dispose",p));let S=y.program;n.updateUBOMapping(_,S);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function l(_){let y=i.createBuffer(),M=_.__size,S=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,M,S),i.bindBuffer(i.UNIFORM_BUFFER,null),y}function c(_){let y=s[_.id],M=_.uniforms,S=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let b=0,x=M.length;b<x;b++){let T=M[b];if(Array.isArray(T))for(let C=0,w=T.length;C<w;C++)h(T[C],b,C,S);else h(T,b,0,S)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(_,y,M,S){if(f(_,y,M,S)===!0){let b=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let C=0;C<x.length;C++){let w=x[C],I=v(w,!0);u(w,_.__data,T),T+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,b,_.__data)}}function u(_,y,M){typeof _=="number"||typeof _=="boolean"?y[M]=_:_.isMatrix3?(y[M]=_.elements[0],y[M+1]=_.elements[1],y[M+2]=_.elements[2],y[M+3]=0,y[M+4]=_.elements[3],y[M+5]=_.elements[4],y[M+6]=_.elements[5],y[M+7]=0,y[M+8]=_.elements[6],y[M+9]=_.elements[7],y[M+10]=_.elements[8],y[M+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-M),M):_.toArray(y,M)}function f(_,y,M,S){let b=_.value,x=y+"_"+M;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let T=S[x],C=!1;for(let w=0;w<b.length;w++)d(b[w],T,w)===!0&&(C=!0);return C}return d(b,S,x)}function d(_,y,M){if(y[M]===void 0)return typeof _=="number"||typeof _=="boolean"?y[M]=_:ArrayBuffer.isView(_)?y[M]=_.slice():y[M]=_.clone(),!0;{let S=y[M];if(typeof _=="number"||typeof _=="boolean"){if(S!==_)return y[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(S.equals(_)===!1)return S.copy(_),!0}}return!1}function m(_){let y=_.uniforms,M=0,S=16;for(let x=0,T=y.length;x<T;x++){let C=Array.isArray(y[x])?y[x]:[y[x]];for(let w=0,I=C.length;w<I;w++){let L=C[w],R=Array.isArray(L.value)?L.value:[L.value],U=Array.isArray(y[x])||Array.isArray(L.value),V=M;for(let D=0,k=R.length;D<k;D++){let F=R[D],P=v(F,U),z=M%S,Y=z%P.boundary,st=z+Y;M+=Y,st!==0&&S-st<P.storage&&(M+=S-st),D===0&&(V=M),M+=P.storage}let O=L.type==="int"?Int32Array:L.type==="uint"?Uint32Array:Float32Array;L.__data=new O((M-V)/Float32Array.BYTES_PER_ELEMENT),L.__offset=V}}let b=M%S;return b>0&&(M+=S-b),_.__size=M,_.__cache={},this}function v(_,y){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?$t("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):$t("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(_){let y=_.target;y.removeEventListener("dispose",p),i.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function g(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var KM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function ZM(){return Ji===null&&(Ji=new ci(KM,16,16,Xs,Tn),Ji.name="DFG_LUT",Ji.minFilter=De,Ji.magFilter=De,Ji.wrapS=Gn,Ji.wrapT=Gn,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Th=class{constructor(t={}){let{canvas:e=nm(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=rn}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=a;let v=d,p=new Set([Hc,zc,Oc]),g=new Set([rn,Qn,xa,br,kc,Bc]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,x=[],T=[],C=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,I=!1,L=null,R=null,U=null,V=null;this._outputColorSpace=Nn;let O=0,D=0,k=null,F=-1,P=null,z=new oe,Y=new oe,st=null,q=new Me(0),H=0,K=e.width,ot=e.height,it=1,ut=null,Lt=null,gt=new oe(0,0,K,ot),dt=new oe(0,0,K,ot),Nt=!1,Dt=new pr,It=new uc,Ht=!1,Vt=!1,wt=new ge,jt=new W,Gt=new oe,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Le=!1;function Xt(){return k===null?it:1}let G=n;function ie(A,X){return e.getContext(A,X)}let Qt,Yt,pt,re,zt,Bt,N,E,Z,ct,rt,lt,Q,nt,$,mt,vt,B,tt,ht,ft,xt,_t;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Zt,!1),e.addEventListener("webglcontextrestored",Et,!1),e.addEventListener("webglcontextcreationerror",St,!1),G===null){let X="webgl2";if(G=ie(X,A),G===null)throw ie(X)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}kt()}catch(A){throw e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",St,!1),te("WebGLRenderer: "+A.message),A}function kt(){Qt=new a1(G),Qt.init(),ft=new VM(G,Qt),Yt=new Zy(G,Qt,t,ft),pt=new zM(G,Qt),Yt.reversedDepthBuffer&&f&&pt.buffers.depth.setReversed(!0),R=G.createFramebuffer(),U=G.createFramebuffer(),V=G.createFramebuffer(),re=new c1(G),zt=new wM,Bt=new HM(G,Qt,pt,zt,Yt,ft,re),N=new r1(w),E=new lx(G),xt=new Yy(G,E),Z=new o1(G,E,re,xt),ct=new u1(G,Z,E,xt,re),B=new h1(G,Yt,Bt),$=new Jy(zt),rt=new EM(w,N,Qt,Yt,xt,$),lt=new qM(w,zt),Q=new RM,nt=new NM(Qt),vt=new qy(w,N,pt,ct,m,l),mt=new OM(w,ct,Yt),_t=new YM(G,re,Yt,pt),tt=new Ky(G,Qt,re),ht=new l1(G,Qt,re),re.programs=rt.programs,w.capabilities=Yt,w.extensions=Qt,w.properties=zt,w.renderLists=Q,w.shadowMap=mt,w.state=pt,w.info=re}v!==rn&&(C=new d1(v,e.width,e.height,o,s,r));let at=new Hf(w,G);this.xr=at,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=Qt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Qt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return it},this.setPixelRatio=function(A){A===void 0||A===it||(it=A,this.setSize(K,ot,!1))},this.getSize=function(A){return A.set(K,ot)},this.setSize=function(A,X,et=!0){if(at.isPresenting){$t("WebGLRenderer: Can't change size while VR device is presenting.");return}K=A,ot=X,e.width=Math.floor(A*it),e.height=Math.floor(X*it),et===!0&&(e.style.width=A+"px",e.style.height=X+"px"),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,X)},this.getDrawingBufferSize=function(A){return A.set(K*it,ot*it).floor()},this.setDrawingBufferSize=function(A,X,et){K=A,ot=X,it=et,e.width=Math.floor(A*et),e.height=Math.floor(X*et),C!==null&&C.setSize(e.width,e.height),this.setViewport(0,0,A,X)},this.setEffects=function(A){if(v===rn){te("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let X=0;X<A.length;X++)if(A[X].isOutputPass===!0){$t("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}C.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(gt)},this.setViewport=function(A,X,et,J){A.isVector4?gt.set(A.x,A.y,A.z,A.w):gt.set(A,X,et,J),pt.viewport(z.copy(gt).multiplyScalar(Xt()).round())},this.getScissor=function(A){return A.copy(dt)},this.setScissor=function(A,X,et,J){A.isVector4?dt.set(A.x,A.y,A.z,A.w):dt.set(A,X,et,J),pt.scissor(Y.copy(dt).multiplyScalar(Xt()).round())},this.getScissorTest=function(){return Nt},this.setScissorTest=function(A){pt.setScissorTest(Nt=A)},this.setOpaqueSort=function(A){ut=A},this.setTransparentSort=function(A){Lt=A},this.getClearColor=function(A){return A.copy(vt.getClearColor())},this.setClearColor=function(){vt.setClearColor(...arguments)},this.getClearAlpha=function(){return vt.getClearAlpha()},this.setClearAlpha=function(){vt.setClearAlpha(...arguments)},this.clear=function(A=!0,X=!0,et=!0){let J=0;if(A){let j=!1;if(k!==null){let Mt=k.texture.format;j=p.has(Mt)}if(j){let Mt=k.texture.type,Ft=g.has(Mt),bt=vt.getClearColor(),At=vt.getClearAlpha(),qt=bt.r,Kt=bt.g,fe=bt.b;Ft?(_[0]=qt,_[1]=Kt,_[2]=fe,_[3]=At,G.clearBufferuiv(G.COLOR,0,_)):(y[0]=qt,y[1]=Kt,y[2]=fe,y[3]=At,G.clearBufferiv(G.COLOR,0,y))}else J|=G.COLOR_BUFFER_BIT}X&&(J|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),et&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),J!==0&&G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),L=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Zt,!1),e.removeEventListener("webglcontextrestored",Et,!1),e.removeEventListener("webglcontextcreationerror",St,!1),C!==null&&C.dispose(),vt.dispose(),Q.dispose(),nt.dispose(),Bt.dispose(),zt.dispose(),N.dispose(),ct.dispose(),Z.dispose(),xt.dispose(),_t.dispose(),rt.dispose(),at.dispose(),at.removeEventListener("sessionstart",wn),at.removeEventListener("sessionend",gn),He.stop()};function Zt(A){A.preventDefault(),_f("WebGLRenderer: Context Lost."),I=!0}function Et(){_f("WebGLRenderer: Context Restored."),I=!1;let A=re.autoReset,X=mt.enabled,et=mt.autoUpdate,J=mt.needsUpdate,j=mt.type;kt(),re.autoReset=A,mt.enabled=X,mt.autoUpdate=et,mt.needsUpdate=J,mt.type=j}function St(A){te("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Jt(A){let X=A.target;X.removeEventListener("dispose",Jt),Ge(X)}function Ge(A){Vn(A),zt.remove(A)}function Vn(A){let X=zt.get(A).programs;X!==void 0&&(X.forEach(function(et){rt.releaseProgram(et)}),(A.isShaderMaterial||A.isNodeMaterial)&&rt.releaseShaderCache(A))}this.renderBufferDirect=function(A,X,et,J,j,Mt){X===null&&(X=he);let Ft=j.isMesh&&j.matrixWorld.determinantAffine()<0,bt=Ps(A,X,et,J,j);pt.setMaterial(J,Ft);let At=et.index,qt=1;if(J.wireframe===!0){if(At=Z.getWireframeAttribute(et),At===void 0)return;qt=2}let Kt=et.drawRange,fe=et.attributes.position,Ot=Kt.start*qt,ae=(Kt.start+Kt.count)*qt;Mt!==null&&(Ot=Math.max(Ot,Mt.start*qt),ae=Math.min(ae,(Mt.start+Mt.count)*qt)),At!==null?(Ot=Math.max(Ot,0),ae=Math.min(ae,At.count)):fe!=null&&(Ot=Math.max(Ot,0),ae=Math.min(ae,fe.count));let Ue=ae-Ot;if(Ue<0||Ue===1/0)return;xt.setup(j,J,bt,et,At);let Ae,Te=tt;if(At!==null&&(Ae=E.get(At),Te=ht,Te.setIndex(Ae)),j.isMesh)J.wireframe===!0?(pt.setLineWidth(J.wireframeLinewidth*Xt()),Te.setMode(G.LINES)):Te.setMode(G.TRIANGLES);else if(j.isLine){let je=J.linewidth;je===void 0&&(je=1),pt.setLineWidth(je*Xt()),j.isLineSegments?Te.setMode(G.LINES):j.isLineLoop?Te.setMode(G.LINE_LOOP):Te.setMode(G.LINE_STRIP)}else j.isPoints?Te.setMode(G.POINTS):j.isSprite&&Te.setMode(G.TRIANGLES);if(j.isBatchedMesh)if(Qt.get("WEBGL_multi_draw"))Te.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else{let je=j._multiDrawStarts,Pt=j._multiDrawCounts,Ee=j._multiDrawCount,de=At?E.get(At).bytesPerElement:1,ds=zt.get(J).currentProgram.getUniforms();for(let vn=0;vn<Ee;vn++)ds.setValue(G,"_gl_DrawID",vn),Te.render(je[vn]/de,Pt[vn])}else if(j.isInstancedMesh)Te.renderInstances(Ot,Ue,j.count);else if(et.isInstancedBufferGeometry){let je=et._maxInstanceCount!==void 0?et._maxInstanceCount:1/0,Pt=Math.min(et.instanceCount,je);Te.renderInstances(Ot,Ue,Pt)}else Te.render(Ot,Ue)};function eo(A,X,et,J){L!==null&&A.isNodeMaterial&&L.setObject(J,A),Ht===!0&&$.setState(A,et,!1),A.transparent===!0&&A.side===ke&&A.forceSinglePass===!1?(A.side=Sn,A.needsUpdate=!0,hs(A,X,J),A.side=Yi,A.needsUpdate=!0,hs(A,X,J),A.side=ke):hs(A,X,J)}this.compile=function(A,X,et=null){et===null&&(et=A),L!==null&&L.renderStart(A,X,et),b=nt.get(et),b.init(X),T.push(b),et.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),A!==et&&A.traverseVisible(function(j){j.isLight&&j.layers.test(X.layers)&&(b.pushLight(j),j.castShadow&&b.pushShadow(j))}),b.setupLights(),L!==null&&L.updateLights(b.state.lightsArray),Vt=this.localClippingEnabled,Ht=$.init(this.clippingPlanes,Vt),Ht===!0&&$.setGlobalState(this.clippingPlanes,X),L!==null&&mt.render(b.state.shadowsArray,et,X);let J=new Set;return A.traverse(function(j){if(!(j.isMesh||j.isPoints||j.isLine||j.isSprite))return;let Mt=j.material;if(Mt)if(Array.isArray(Mt))for(let Ft=0;Ft<Mt.length;Ft++){let bt=Mt[Ft];eo(bt,et,X,j),J.add(bt)}else eo(Mt,et,X,j),J.add(Mt)}),b=T.pop(),L!==null&&L.renderEnd(),J},this.compileAsync=function(A,X,et=null){let J=this.compile(A,X,et);return new Promise(j=>{function Mt(){if(J.forEach(function(Ft){let At=zt.get(Ft).currentProgram;(At===void 0||At.isReady())&&J.delete(Ft)}),J.size===0){j(A);return}setTimeout(Mt,10)}Qt.get("KHR_parallel_shader_compile")!==null?Mt():setTimeout(Mt,10)})};let En=null;function hu(A){En&&En(A)}function wn(){He.stop()}function gn(){He.start()}let He=new Um;He.setAnimationLoop(hu),typeof self<"u"&&He.setContext(self),this.setAnimationLoop=function(A){En=A,at.setAnimationLoop(A),A===null?He.stop():He.start()},at.addEventListener("sessionstart",wn),at.addEventListener("sessionend",gn),this.render=function(A,X){if(X!==void 0&&X.isCamera!==!0){te("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;L!==null&&L.renderStart(A,X);let et=at.enabled===!0&&at.isPresenting===!0,J=C!==null&&(k===null||et)&&C.begin(w,k);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(C===null||C.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(X),X=at.getCamera()),A.isScene===!0&&A.onBeforeRender(w,A,X,k),b=nt.get(A,T.length),b.init(X),b.state.textureUnits=Bt.getTextureUnits(),T.push(b),wt.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),X.isArrayCamera?It.setFromArrayCamera(X):Dt.setFromProjectionMatrix(wt,oi,X.reversedDepth),Vt=this.localClippingEnabled,Ht=$.init(this.clippingPlanes,Vt),S=Q.get(A,x.length),S.init(),x.push(S),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let Ft=w.xr.getDepthSensingMesh();Ft!==null&&ir(Ft,X,-1/0,w.sortObjects)}ir(A,X,0,w.sortObjects),S.finish(),L!==null&&L.updateLights(b.state.lightsArray),w.sortObjects===!0&&S.sort(ut,Lt),Le=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,Le&&vt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),Ht===!0&&$.beginShadows();let j=b.state.shadowsArray;if(mt.render(j,A,X),Ht===!0&&$.endShadows(),(J&&C.hasRenderPass())===!1){let Ft=S.opaque,bt=S.transmissive;if(b.setupLights(),X.isArrayCamera){let At=X.cameras;if(bt.length>0)for(let qt=0,Kt=At.length;qt<Kt;qt++){let fe=At[qt];sr(Ft,bt,A,fe)}Le&&vt.render(A);for(let qt=0,Kt=At.length;qt<Kt;qt++){let fe=At[qt];Ui(S,A,fe,fe.viewport)}}else bt.length>0&&sr(Ft,bt,A,X),Le&&vt.render(A),Ui(S,A,X)}k!==null&&D===0&&(Bt.updateMultisampleRenderTarget(k),Bt.updateRenderTargetMipmap(k)),J&&C.end(w),A.isScene===!0&&A.onAfterRender(w,A,X),xt.resetDefaultState(),F=-1,P=null,T.pop(),T.length>0?(b=T[T.length-1],Bt.setTextureUnits(b.state.textureUnits),Ht===!0&&$.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,L!==null&&L.renderEnd()};function ir(A,X,et,J){if(A.visible===!1)return;if(A.layers.test(X.layers)){if(A.isGroup)et=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(X);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Ft=X.isArrayCamera?It:Dt;if(!A.frustumCulled||A.intersectsFrustum(Ft)){J&&Gt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(wt);let bt=ct.update(A),At=A.material;At.visible&&S.push(A,bt,At,et,Gt.z,null,X)}}else if(A.isMesh||A.isLine||A.isPoints){let Ft=X.isArrayCamera?It:Dt;if(!A.frustumCulled||A.intersectsFrustum(Ft)){let bt=ct.update(A),At=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Gt.copy(A.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),Gt.copy(bt.boundingSphere.center)),Gt.applyMatrix4(A.matrixWorld).applyMatrix4(wt)),Array.isArray(At)){let qt=bt.groups;for(let Kt=0,fe=qt.length;Kt<fe;Kt++){let Ot=qt[Kt],ae=At[Ot.materialIndex];ae&&ae.visible&&S.push(A,bt,ae,et,Gt.z,Ot,X)}}else At.visible&&S.push(A,bt,At,et,Gt.z,null,X)}}}let Mt=A.children;for(let Ft=0,bt=Mt.length;Ft<bt;Ft++)ir(Mt[Ft],X,et,J)}function Ui(A,X,et,J){let{opaque:j,transmissive:Mt,transparent:Ft}=A;b.setupLightsView(et),Ht===!0&&$.setGlobalState(w.clippingPlanes,et),J&&pt.viewport(z.copy(J)),j.length>0&&cs(j,X,et),Mt.length>0&&cs(Mt,X,et),Ft.length>0&&cs(Ft,X,et),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function sr(A,X,et,J){if((et.isScene===!0?et.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[J.id]===void 0){let Ot=Qt.has("EXT_color_buffer_half_float")||Qt.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[J.id]=new nn(1,1,{generateMipmaps:!0,type:Ot?Tn:rn,minFilter:_n,samples:Math.max(4,Yt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:_e.workingColorSpace})}let Mt=b.state.transmissionRenderTarget[J.id],Ft=J.viewport||z;Mt.setSize(Ft.z*w.transmissionResolutionScale,Ft.w*w.transmissionResolutionScale);let bt=w.getRenderTarget(),At=w.getActiveCubeFace(),qt=w.getActiveMipmapLevel();w.setRenderTarget(Mt),w.getClearColor(q),H=w.getClearAlpha(),H<1&&w.setClearColor(16777215,.5),w.clear(),Le&&vt.render(et);let Kt=w.toneMapping;w.toneMapping=hi;let fe=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),b.setupLightsView(J),Ht===!0&&$.setGlobalState(w.clippingPlanes,J),cs(A,et,J),Bt.updateMultisampleRenderTarget(Mt),Bt.updateRenderTargetMipmap(Mt),Qt.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ae=0,Ue=X.length;ae<Ue;ae++){let Ae=X[ae],{object:Te,geometry:je,material:Pt,group:Ee}=Ae;if(Pt.side===ke&&Te.layers.test(J.layers)){let de=Pt.side;Pt.side=Sn,Pt.needsUpdate=!0,Vr(Te,et,J,je,Pt,Ee),Pt.side=de,Pt.needsUpdate=!0,Ot=!0}}Ot===!0&&(Bt.updateMultisampleRenderTarget(Mt),Bt.updateRenderTargetMipmap(Mt))}w.setRenderTarget(bt,At,qt),w.setClearColor(q,H),fe!==void 0&&(J.viewport=fe),w.toneMapping=Kt}function cs(A,X,et){let J=X.isScene===!0?X.overrideMaterial:null;for(let j=0,Mt=A.length;j<Mt;j++){let Ft=A[j],{object:bt,geometry:At,group:qt}=Ft,Kt=Ft.material;Kt.allowOverride===!0&&J!==null&&(Kt=J),bt.layers.test(et.layers)&&Vr(bt,X,et,At,Kt,qt)}}function Vr(A,X,et,J,j,Mt){L!==null&&j.isNodeMaterial&&L.setObject(A,j),A.onBeforeRender(w,X,et,J,j,Mt),A.modelViewMatrix.multiplyMatrices(et.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),j.onBeforeRender(w,X,et,J,A,Mt),j.transparent===!0&&j.side===ke&&j.forceSinglePass===!1?(j.side=Sn,j.needsUpdate=!0,w.renderBufferDirect(et,X,J,j,A,Mt),j.side=Yi,j.needsUpdate=!0,w.renderBufferDirect(et,X,J,j,A,Mt),j.side=ke):w.renderBufferDirect(et,X,J,j,A,Mt),A.onAfterRender(w,X,et,J,j,Mt)}function no(A){let X=0;for(let et of A)et.texture!==null&&X++;return X}function hs(A,X,et){X.isScene!==!0&&(X=he);let J=zt.get(A),j=b.state.lights,Mt=b.state.shadowsArray,Ft=j.state.version,bt=rt.getParameters(A,j.state,Mt,X,et,b.state.lightProbeGridArray),At=rt.getProgramCacheKey(bt),qt=J.programs;J.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?X.environment:null,J.fog=X.fog;let Kt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;J.envMap=N.get(A.envMap||J.environment,Kt),J.envMapRotation=J.environment!==null&&A.envMap===null?X.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",Jt),qt=new Map,J.programs=qt,J.programVariants=new Map);let fe=qt.get(At);if(fe!==void 0){if(J.currentProgram===fe&&J.lightsStateVersion===Ft)return fs(A,bt),fe}else bt.uniforms=rt.getUniforms(A),L!==null&&A.isNodeMaterial&&L.build(A,et,bt),A.onBeforeCompile(bt,w),fe=rt.acquireProgram(bt,At),qt.set(At,fe),J.uniforms=bt.uniforms;let Ot=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=$.uniform),fs(A,bt),J.needsLights=io(A),J.lightsStateVersion=Ft,J.needsLights&&(Ot.ambientLightColor.value=j.state.ambient,Ot.sunLights.value=j.state.sun,Ot.sunLightShadows.value=j.state.sunShadow,Ot.directionalLights.value=j.state.directional,Ot.directionalLightShadows.value=j.state.directionalShadow,Ot.spotLights.value=j.state.spot,Ot.spotLightShadows.value=j.state.spotShadow,Ot.rectAreaLights.value=j.state.rectArea,Ot.ltc_1.value=j.state.rectAreaLTC1,Ot.ltc_2.value=j.state.rectAreaLTC2,Ot.pointLights.value=j.state.point,Ot.pointLightShadows.value=j.state.pointShadow,Ot.hemisphereLights.value=j.state.hemi,Ot.sunShadowMatrix.value=j.state.sunShadowMatrix,Ot.sunShadowCascade.value=j.state.sunShadowCascade,Ot.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ot.spotLightMatrix.value=j.state.spotLightMatrix,Ot.spotLightMap.value=j.state.spotLightMap,Ot.pointShadowMatrix.value=j.state.pointShadowMatrix),J.numLightProbeGrids=no(b.state.lightProbeGridArray),J.currentProgram=fe,J.uniformsList=null,fe}function us(A,X,et,J,j){let Mt=zt.get(A),Ft=Mt.currentProgram.id+","+J+","+j,bt=Mt.programVariants.get(Ft);return bt===void 0?(bt=hs(A,X,et),Mt.programVariants.set(Ft,bt)):(Mt.currentProgram=bt,Mt.uniformsList=null,Mt.outputColorSpace=J,Mt.toneMapping=j),bt}function Gr(A){if(A.uniformsList===null){let X=A.currentProgram.getUniforms();A.uniformsList=Ma.seqWithValue(X.seq,A.uniforms)}return A.uniformsList}function fs(A,X){let et=zt.get(A);et.outputColorSpace=X.outputColorSpace,et.batching=X.batching,et.batchingColor=X.batchingColor,et.instancing=X.instancing,et.instancingColor=X.instancingColor,et.instancingMorph=X.instancingMorph,et.skinning=X.skinning,et.morphTargets=X.morphTargets,et.morphNormals=X.morphNormals,et.morphColors=X.morphColors,et.morphTargetsCount=X.morphTargetsCount,et.numClippingPlanes=X.numClippingPlanes,et.numIntersection=X.numClipIntersection,et.vertexAlphas=X.vertexAlphas,et.vertexTangents=X.vertexTangents,et.toneMapping=X.toneMapping}function Ps(A,X,et,J,j){X.isScene!==!0&&(X=he),Bt.resetTextureUnits();let Mt=X.fog,Ft=J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial?X.environment:null,bt=k===null?w.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:_e.workingColorSpace,At=J.isMeshStandardMaterial||J.isMeshLambertMaterial&&!J.envMap||J.isMeshPhongMaterial&&!J.envMap,qt=N.get(J.envMap||Ft,At),Kt=J.vertexColors===!0&&!!et.attributes.color&&et.attributes.color.itemSize===4,fe=!!et.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Ot=!!et.morphAttributes.position,ae=!!et.morphAttributes.normal,Ue=!!et.morphAttributes.color,Ae=hi;J.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Ae=w.toneMapping);let Te=et.morphAttributes.position||et.morphAttributes.normal||et.morphAttributes.color,je=Te!==void 0?Te.length:0,Pt=zt.get(J),Ee=b.state.lights;if(Ht===!0&&(Vt===!0||A!==P)){let We=A===P&&J.id===F;$.setState(J,A,We)}let de=!1,ds=!1;J.version===Pt.__version?Pt.needsLights&&Pt.lightsStateVersion!==Ee.state.version||j.isBatchedMesh&&Pt.batching===!1||!j.isBatchedMesh&&Pt.batching===!0||j.isBatchedMesh&&Pt.batchingColor===!0&&j._colorsTexture===null||j.isBatchedMesh&&Pt.batchingColor===!1&&j._colorsTexture!==null||j.isInstancedMesh&&Pt.instancing===!1||!j.isInstancedMesh&&Pt.instancing===!0||j.isSkinnedMesh&&Pt.skinning===!1||!j.isSkinnedMesh&&Pt.skinning===!0||j.isInstancedMesh&&Pt.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&Pt.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&Pt.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&Pt.instancingMorph===!1&&j.morphTexture!==null||Pt.envMap!==qt||J.fog===!0&&Pt.fog!==Mt||Pt.numClippingPlanes!==void 0&&(Pt.numClippingPlanes!==$.numPlanes||Pt.numIntersection!==$.numIntersection)||Pt.vertexAlphas!==Kt||Pt.vertexTangents!==fe||Pt.morphTargets!==Ot||Pt.morphNormals!==ae||Pt.morphColors!==Ue||Pt.morphTargetsCount!==je||Pt.numLightProbeGrids!==no(b.state.lightProbeGridArray)?de=!0:(Pt.outputColorSpace!==bt||Pt.toneMapping!==Ae)&&(ds=!0):(de=!0,Pt.__version=J.version);let vn=Pt.currentProgram;(de===!0||ds===!0)&&(vn=ds===!0?us(J,X,j,bt,Ae):hs(J,X,j),L&&J.isNodeMaterial&&L.onUpdateProgram(J,vn,Pt));let yl=!1,Ds=!1,rr=!1,Se=vn.getUniforms(),xn=Pt.uniforms;if(pt.useProgram(vn.program)&&(yl=!0,Ds=!0,rr=!0),J.id!==F&&(F=J.id,Ds=!0),yl||P!==A){pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Se.setValue(G,"projectionMatrix",A.projectionMatrix),Se.setValue(G,"viewMatrix",A.matrixWorldInverse);let cn=Se.map.cameraPosition;cn!==void 0&&cn.setValue(G,jt.setFromMatrixPosition(A.matrixWorld)),Yt.logarithmicDepthBuffer&&Se.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Se.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),P!==A&&(P=A,Ds=!0,rr=!0)}if(Pt.needsLights&&(Ee.state.sunShadowMap.length>0&&Se.setValue(G,"sunShadowMap",Ee.state.sunShadowMap,Bt),Ee.state.directionalShadowMap.length>0&&Se.setValue(G,"directionalShadowMap",Ee.state.directionalShadowMap,Bt),Ee.state.spotShadowMap.length>0&&Se.setValue(G,"spotShadowMap",Ee.state.spotShadowMap,Bt),Ee.state.pointShadowMap.length>0&&Se.setValue(G,"pointShadowMap",Ee.state.pointShadowMap,Bt)),j.isSkinnedMesh){Se.setOptional(G,j,"bindMatrix"),Se.setOptional(G,j,"bindMatrixInverse");let We=j.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),Se.setValue(G,"boneTexture",We.boneTexture,Bt))}j.isBatchedMesh&&(Se.setOptional(G,j,"batchingTexture"),Se.setValue(G,"batchingTexture",j._matricesTexture,Bt),Se.setOptional(G,j,"batchingIdTexture"),Se.setValue(G,"batchingIdTexture",j._indirectTexture,Bt),Se.setOptional(G,j,"batchingColorTexture"),j._colorsTexture!==null&&Se.setValue(G,"batchingColorTexture",j._colorsTexture,Bt));let vi=et.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&B.update(j,et,vn),(Ds||Pt.receiveShadow!==j.receiveShadow)&&(Pt.receiveShadow=j.receiveShadow,Se.setValue(G,"receiveShadow",j.receiveShadow)),(J.isMeshStandardMaterial||J.isMeshLambertMaterial||J.isMeshPhongMaterial)&&J.envMap===null&&X.environment!==null&&(xn.envMapIntensity.value=X.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=ZM()),Ds){if(Se.setValue(G,"toneMappingExposure",w.toneMappingExposure),Pt.needsLights&&Ls(xn,rr),Mt&&J.fog===!0&&lt.refreshFogUniforms(xn,Mt),lt.refreshMaterialUniforms(xn,J,it,ot,b.state.transmissionRenderTarget[A.id]),Pt.needsLights&&Pt.numLightProbeGrids>0){let We=M,cn=0;for(let Fi of b.state.lightProbeGridArray)Fi.texture!==null&&(We.textures[cn]=Fi.texture,We.min[cn]=Fi.boundingBox.min,We.max[cn]=Fi.boundingBox.max,We.resolution[cn]=Fi.resolution,We.intensity[cn]=Fi.intensity,cn++);for(let Fi in We)We[Fi].length=cn;xn.probesSH.value=We.textures,xn.probesMin.value=We.min,xn.probesMax.value=We.max,xn.probesResolution.value=We.resolution,xn.probesIntensity.value=We.intensity}Ma.upload(G,Gr(Pt),xn,Bt)}if(J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ma.upload(G,Gr(Pt),xn,Bt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Se.setValue(G,"center",j.center),Se.setValue(G,"modelViewMatrix",j.modelViewMatrix),Se.setValue(G,"normalMatrix",j.normalMatrix),Se.setValue(G,"modelMatrix",j.matrixWorld),J.uniformsGroups!==void 0){let We=J.uniformsGroups;for(let cn=0,Fi=We.length;cn<Fi;cn++){let qd=We[cn];_t.update(qd,vn),_t.bind(qd,vn)}}return vn}function Ls(A,X){A.ambientLightColor.needsUpdate=X,A.sunLights.needsUpdate=X,A.sunLightShadows.needsUpdate=X,A.directionalLights.needsUpdate=X,A.directionalLightShadows.needsUpdate=X,A.pointLights.needsUpdate=X,A.pointLightShadows.needsUpdate=X,A.spotLights.needsUpdate=X,A.spotLightShadows.needsUpdate=X,A.rectAreaLights.needsUpdate=X,A.hemisphereLights.needsUpdate=X}function io(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,X,et){let J=zt.get(A);J.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,J.__autoAllocateDepthBuffer===!1&&(J.__useRenderToTexture=!1),zt.get(A.texture).__webglTexture=X,zt.get(A.depthTexture).__webglTexture=J.__autoAllocateDepthBuffer?void 0:et,J.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,X){let et=zt.get(A);et.__webglFramebuffer=X,et.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(A,X=0,et=0){k=A,O=X,D=et;let J=null,j=!1,Mt=!1;if(A){let bt=zt.get(A);if(bt.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(G.FRAMEBUFFER,bt.__webglFramebuffer),z.copy(A.viewport),Y.copy(A.scissor),st=A.scissorTest,pt.viewport(z),pt.scissor(Y),pt.setScissorTest(st),F=-1;return}else if(bt.__webglFramebuffer===void 0)Bt.setupRenderTarget(A);else if(bt.__hasExternalTextures)Bt.rebindTextures(A,zt.get(A.texture).__webglTexture,zt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Kt=A.depthTexture;if(bt.__boundDepthTexture!==Kt){if(Kt!==null&&zt.has(Kt)&&(A.width!==Kt.image.width||A.height!==Kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Bt.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(Mt=!0);let qt=zt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[X])?J=qt[X][et]:J=qt[X],j=!0):A.samples>0&&Bt.useMultisampledRTT(A)===!1?J=zt.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?J=qt[et]:J=qt,z.copy(A.viewport),Y.copy(A.scissor),st=A.scissorTest}else z.copy(gt).multiplyScalar(it).round(),Y.copy(dt).multiplyScalar(it).round(),st=Nt;if(et!==0&&(J=R),pt.bindFramebuffer(G.FRAMEBUFFER,J)&&pt.drawBuffers(A,J),pt.viewport(z),pt.scissor(Y),pt.setScissorTest(st),j){let bt=zt.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+X,bt.__webglTexture,et)}else if(Mt){let bt=X;for(let At=0;At<A.textures.length;At++){let qt=zt.get(A.textures[At]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+At,qt.__webglTexture,et,bt)}}else if(A!==null&&et!==0){let bt=zt.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,bt.__webglTexture,et)}F=-1};function so(A){let X=zt.get(A);return(X.__readFormat!==A.format||X.__readType!==A.type)&&(X.__readFormat=A.format,X.__readType=A.type,X.__formatReadable=Yt.textureFormatReadable(A.format),X.__typeReadable=Yt.textureTypeReadable(A.type)),X}this.readRenderTargetPixels=function(A,X,et,J,j,Mt,Ft,bt=0){if(!(A&&A.isWebGLRenderTarget)){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(At=At[Ft]),Array.isArray(At)&&(At=At[0]),At){let qt=pt.getBoundFramebuffer(G.READ_FRAMEBUFFER);pt.bindFramebuffer(G.READ_FRAMEBUFFER,At);try{let Kt=A.textures[bt],fe=Kt.format,Ot=Kt.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+bt);let ae=so(Kt);if(ae.__formatReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ae.__typeReadable===!1){te("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=A.width-J&&et>=0&&et<=A.height-j&&G.readPixels(X,et,J,j,ft.convert(fe),ft.convert(Ot),Mt)}finally{pt.bindFramebuffer(G.READ_FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(A,X,et,J,j,Mt,Ft,bt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=zt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ft!==void 0&&(At=At[Ft]),Array.isArray(At)&&(At=At[0]),At)if(X>=0&&X<=A.width-J&&et>=0&&et<=A.height-j){let qt=pt.getBoundFramebuffer(G.READ_FRAMEBUFFER);pt.bindFramebuffer(G.READ_FRAMEBUFFER,At);let Kt=A.textures[bt],fe=Kt.format,Ot=Kt.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+bt);let ae=so(Kt);if(ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ue=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Ue),G.bufferData(G.PIXEL_PACK_BUFFER,Mt.byteLength,G.STREAM_READ),G.readPixels(X,et,J,j,ft.convert(fe),ft.convert(Ot),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),pt.bindFramebuffer(G.READ_FRAMEBUFFER,qt);let Ae=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await sm(G,Ae,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Ue),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,Mt),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Ue),G.deleteSync(Ae),Mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,X=null,et=0){let J=Math.pow(2,-et),j=Math.floor(A.image.width*J),Mt=Math.floor(A.image.height*J),Ft=X!==null?X.x:0,bt=X!==null?X.y:0;Bt.setTexture2D(A,0),pt.activeTexture(G.TEXTURE0),G.copyTexSubImage2D(G.TEXTURE_2D,et,0,0,Ft,bt,j,Mt),pt.unbindTexture()},this.copyTextureToTexture=function(A,X,et=null,J=null,j=0,Mt=0){let Ft,bt,At,qt,Kt,fe,Ot,ae,Ue,Ae=A.isCompressedTexture?A.mipmaps[Mt]:A.image;if(et!==null)Ft=et.max.x-et.min.x,bt=et.max.y-et.min.y,At=et.isBox3?et.max.z-et.min.z:1,qt=et.min.x,Kt=et.min.y,fe=et.isBox3?et.min.z:0;else{let Se=Math.pow(2,-j);Ft=Math.floor(A.width*Se),bt=Math.floor(A.height*Se),A.isDataArrayTexture?At=Ae.depth:A.isData3DTexture?At=Math.floor(Ae.depth*Se):At=1,qt=0,Kt=0,fe=0}J!==null?(Ot=J.x,ae=J.y,Ue=J.z):(Ot=0,ae=0,Ue=0);let Te=ft.convert(X.format),je=ft.convert(X.type),Pt;X.isData3DTexture?(Bt.setTexture3D(X,0),Pt=G.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(Bt.setTexture2DArray(X,0),Pt=G.TEXTURE_2D_ARRAY):(Bt.setTexture2D(X,0),Pt=G.TEXTURE_2D),pt.activeTexture(G.TEXTURE0),pt.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,X.flipY),pt.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),pt.pixelStorei(G.UNPACK_ALIGNMENT,X.unpackAlignment);let Ee=pt.getParameter(G.UNPACK_ROW_LENGTH),de=pt.getParameter(G.UNPACK_IMAGE_HEIGHT),ds=pt.getParameter(G.UNPACK_SKIP_PIXELS),vn=pt.getParameter(G.UNPACK_SKIP_ROWS),yl=pt.getParameter(G.UNPACK_SKIP_IMAGES);pt.pixelStorei(G.UNPACK_ROW_LENGTH,Ae.width),pt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ae.height),pt.pixelStorei(G.UNPACK_SKIP_PIXELS,qt),pt.pixelStorei(G.UNPACK_SKIP_ROWS,Kt),pt.pixelStorei(G.UNPACK_SKIP_IMAGES,fe);let Ds=A.isDataArrayTexture||A.isData3DTexture,rr=X.isDataArrayTexture||X.isData3DTexture;if(A.isDepthTexture){let Se=zt.get(A),xn=zt.get(X),vi=zt.get(Se.__renderTarget),We=zt.get(xn.__renderTarget);pt.bindFramebuffer(G.READ_FRAMEBUFFER,vi.__webglFramebuffer),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,We.__webglFramebuffer);for(let cn=0;cn<At;cn++)Ds&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,zt.get(A).__webglTexture,j,fe+cn),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,zt.get(X).__webglTexture,Mt,Ue+cn)),G.blitFramebuffer(qt,Kt,qt+Ft,Kt+bt,Ot,ae,Ot+Ft,ae+bt,G.DEPTH_BUFFER_BIT,G.NEAREST);pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(j!==0||A.isRenderTargetTexture||zt.has(A)){let Se=zt.get(A),xn=zt.get(X);pt.bindFramebuffer(G.READ_FRAMEBUFFER,U),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let vi=0;vi<At;vi++)Ds?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Se.__webglTexture,j,fe+vi):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Se.__webglTexture,j),rr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xn.__webglTexture,Mt,Ue+vi):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,xn.__webglTexture,Mt),j!==0?G.blitFramebuffer(qt,Kt,qt+Ft,Kt+bt,Ot,ae,Ot+Ft,ae+bt,G.COLOR_BUFFER_BIT,G.NEAREST):rr?G.copyTexSubImage3D(Pt,Mt,Ot,ae,Ue+vi,qt,Kt,Ft,bt):G.copyTexSubImage2D(Pt,Mt,Ot,ae,qt,Kt,Ft,bt);pt.bindFramebuffer(G.READ_FRAMEBUFFER,null),pt.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else rr?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(Pt,Mt,Ot,ae,Ue,Ft,bt,At,Te,je,Ae.data):X.isCompressedArrayTexture?G.compressedTexSubImage3D(Pt,Mt,Ot,ae,Ue,Ae.width,Ae.height,At,Te,Ae.data):G.texSubImage3D(Pt,Mt,Ot,ae,Ue,Ft,bt,At,Te,je,Ae):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,Mt,Ot,ae,Ft,bt,Te,je,Ae.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,Mt,Ot,ae,Ae.width,Ae.height,Te,Ae.data):G.texSubImage2D(G.TEXTURE_2D,Mt,Ot,ae,Ft,bt,Te,je,Ae);pt.pixelStorei(G.UNPACK_ROW_LENGTH,Ee),pt.pixelStorei(G.UNPACK_IMAGE_HEIGHT,de),pt.pixelStorei(G.UNPACK_SKIP_PIXELS,ds),pt.pixelStorei(G.UNPACK_SKIP_ROWS,vn),pt.pixelStorei(G.UNPACK_SKIP_IMAGES,yl),Mt===0&&X.generateMipmaps===!0&&X.mipmapsAutoUpdate===!0&&G.generateMipmap(Pt),pt.unbindTexture()},this.initRenderTarget=function(A){zt.get(A).__webglFramebuffer===void 0&&Bt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Bt.setTextureCube(A,0):A.isData3DTexture?Bt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Bt.setTexture2DArray(A,0):Bt.setTexture2D(A,0),pt.unbindTexture()},this.resetState=function(){O=0,D=0,k=null,pt.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return oi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=_e._getDrawingBufferColorSpace(t),e.unpackColorSpace=_e._getUnpackColorSpace()}};var pn={};qg(pn,{BROKEN:()=>ye,FREE:()=>Jm,HALF:()=>Wn,HOLE:()=>Ts,HOLE_BOX:()=>Ih,KICK:()=>sn,LEN:()=>tn,MU:()=>Ys,RETRY:()=>Ch,RIDGE:()=>Be,RULES:()=>Rh,START:()=>yn,THICK:()=>Wf,WATER:()=>Pn,at:()=>me,bank:()=>Aa,berm:()=>Qo,clamp:()=>Zm,fbm:()=>Km,feature:()=>Ea,floeAt:()=>wa,floes:()=>ei,hash:()=>ti,inHole:()=>fi,line:()=>dn,names:()=>ib,noise:()=>Er,project:()=>Es,rng:()=>Ta,sDiff:()=>Pe,setShore:()=>qf,smooth:()=>qs});var Rh=2,Wn=4.6,$o=[[-161,-62],[-156,-36],[-149,-6],[-140,23],[-125,46],[-104,56],[-85,50],[-75,34],[-73,12],[-74,-12],[-73,-36],[-66,-57],[-65,-76],[-77,-90],[-95,-87],[-112,-82],[-131,-91],[-149,-86]];function ti(i,t=0){let e=Math.imul(i|0,374761393)+Math.imul(t|0,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296}var qm=i=>i*i*(3-2*i);function Er(i,t){let e=Math.floor(i),n=Math.floor(t),s=qm(i-e),r=qm(t-n),a=ti(e,n),o=ti(e+1,n),l=ti(e,n+1),c=ti(e+1,n+1);return a+(o-a)*s+(l-a)*r+(a-o-l+c)*s*r}var Km=(i,t,e=4)=>{let n=0,s=.5,r=0;for(let a=0;a<e;a++)n+=s*Er(i,t),r+=s,s*=.5,i=i*2.03+17.1,t=t*2.03+9.7;return n/r},Zm=(i,t,e)=>i<t?t:i>e?e:i,qs=(i,t,e)=>{let n=Zm((e-i)/(t-i),0,1);return n*n*(3-2*n)};function Ta(i){let t=i>>>0;return()=>{t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var JM=.5;function $M(){let i=$o.length,t=[];for(let u=0;u<i;u++){let f=$o[(u+i-1)%i],d=$o[u],m=$o[(u+1)%i],v=$o[(u+2)%i];for(let p=0;p<60;p++){let g=p/60,_=g*g,y=_*g;t.push([0,1].map(M=>.5*(2*d[M]+(m[M]-f[M])*g+(2*f[M]-5*d[M]+4*m[M]-v[M])*_+(3*d[M]-f[M]-3*m[M]+v[M])*y)))}}let e=[0];for(let u=0;u<t.length;u++){let f=t[u],d=t[(u+1)%t.length];e.push(e[u]+Math.hypot(d[0]-f[0],d[1]-f[1]))}let n=e[t.length],s=Math.round(n/JM),r=new Float32Array(s),a=new Float32Array(s),o=0;for(let u=0;u<s;u++){let f=u*n/s;for(;e[o+1]<f;)o++;let d=(f-e[o])/(e[o+1]-e[o]),m=t[o],v=t[(o+1)%t.length];r[u]=m[0]+(v[0]-m[0])*d,a[u]=m[1]+(v[1]-m[1])*d}for(let u=0;u<30;u++)for(let f of[r,a]){let d=f.slice();for(let m=0;m<s;m++)f[m]=d[m]*.5+.25*(d[(m+s-1)%s]+d[(m+1)%s])}let l=new Float32Array(s),c=new Float32Array(s),h=new Float32Array(s);for(let u=0;u<s;u++){let f=(u+s-1)%s,d=(u+1)%s,m=r[d]-r[f],v=a[d]-a[f],p=Math.hypot(m,v);l[u]=m/p,c[u]=v/p}for(let u=0;u<s;u++){let f=(u+s-2)%s,d=(u+2)%s;h[u]=(l[f]*c[d]-c[f]*l[d])/(4*n/s)}return{X:r,Z:a,TX:l,TZ:c,K:h,N:s,L:n,ds:n/s}}var dn=$M(),tn=dn.L;function Es(i,t,e=-1){let{X:n,Z:s,TX:r,TZ:a,N:o,ds:l}=dn,c=0,h=1e18;if(e>=0)for(let m=-14;m<=14;m++){let v=(e+m+o)%o,p=(n[v]-i)**2+(s[v]-t)**2;p<h&&(h=p,c=v)}if(e<0||h>900){h=1e18;for(let m=0;m<o;m++){let v=(n[m]-i)**2+(s[m]-t)**2;v<h&&(h=v,c=m)}}let u=i-n[c],f=t-s[c],d=u*r[c]+f*a[c];return{i:c,s:c*l+d,d:u*-a[c]+f*r[c]}}function me(i,t=0){let{X:e,Z:n,TX:s,TZ:r,N:a,ds:o}=dn,l=(i/o%a+a)%a,c=Math.floor(l),h=(c+1)%a,u=l-c,f=s[c]+(s[h]-s[c])*u,d=r[c]+(r[h]-r[c])*u;return{x:e[c]+(e[h]-e[c])*u-d*t,z:n[c]+(n[h]-n[c])*u+f*t,tx:f,tz:d}}var Ah=(i,t)=>Es(i,t).s,yn=Ah(-153.5,-26),Be={s:Ah(-142,18),ramp:3.4,len:2.7,ang:9.2*Math.PI/180,d:.2},ye={s0:Ah(-73.2,17),s1:Ah(-73.6,-8),out:3.2},sn={s:ye.s1+21,len:2,ang:6.8*Math.PI/180,w:3.2,d:-.9},Ch=ye.s0-24,jM=(i,t)=>(i%t+t)%t,Pe=(i,t)=>{let e=jM(i-t,tn);return e>tn/2?e-tn:e};function Qo(i,t){let e=Math.abs(t)-4.6-.45,n=t>0?7:3;if(e<-.7||e>1.1)return 0;let s=.55+.9*Er(i*.55,n)*(.55+.9*Er(i*1.9,n+5)),r=Math.min(Pe(i,ye.s0-1.5),Pe(ye.s1+1.5,i)),a=r>-2?1-qs(-2,0,r):1;return .155*s*a*Math.exp(-((e/(e<0?.2:.34))**2))}function Ym(i,t,e,n,s,r){if(i<0||i>e+.55||Math.abs(t)>s/2+r)return 0;let a=.55,o=h=>n*(h-a*(1-Math.exp(-h/a))),l=i<=e?o(i):o(e)*(1-(i-e)/.55),c=Math.abs(t)-s/2;return c>0&&(l*=1-c/r),Math.max(0,l)}var QM=Math.tan(Be.ang),tb=Math.tan(sn.ang);function Ea(i,t){let e=Pe(i,Be.s);if(e>-4&&e<2.4){let n=Ym(e+Be.len,t-Be.d+.22*Math.sin(e*1.3),Be.len,QM,Be.ramp,.34),s=Math.abs(t-Be.d),r=e+.35+.3*Math.sin(t*1.7)+.16*Math.sin(t*4.1),o=.2*(qs(Be.ramp/2+.05,Be.ramp/2+.5,s)*(1-qs(4,4.5,Math.abs(t)-0))*(.75+.6*Er(t*2.3+31,4)))*Math.exp(-((r/.42)**2));if(n>o)return{h:n,k:1};if(o>.004)return{h:o,k:2}}if(e=Pe(i,sn.s),e>-3&&e<1.2){let n=Ym(e+sn.len,t-sn.d,sn.len,tb,sn.w,.3);if(n>0)return{h:n,k:1}}return null}function eb(){let i=[],t=ye.s0,e=Pe(ye.s1,t),n=4.6+ye.out,s=Ta(41),r=(a,o)=>(ti(a,o)-.5)*.8;for(let a=0;a<=26;a++){let o=a/26;i.push([t+r(a,1)*.5+.12*Math.sin(o*9),-n+2*n*o])}for(let a=1;a<46;a++){let o=a/46;i.push([t+e*o,n+r(a,2)*1.5])}for(let a=0;a<=26;a++){let o=a/26;i.push([t+e+r(a,3)*.5+.12*Math.sin(o*8),n-2*n*o])}for(let a=1;a<46;a++){let o=a/46;i.push([t+e*(1-o),-n+r(a,4)*1.5])}return i.map(([a,o])=>{let l=me(a,o);return[l.x,l.z]})}var Ts=eb(),Bn=Ts.reduce((i,t)=>[Math.min(i[0],t[0]),Math.min(i[1],t[1]),Math.max(i[2],t[0]),Math.max(i[3],t[1])],[1e9,1e9,-1e9,-1e9]),Ih=Bn;function fi(i,t){if(i<Bn[0]||t<Bn[1]||i>Bn[2]||t>Bn[3])return!1;let e=!1;for(let n=0,s=Ts.length-1;n<Ts.length;s=n++){let r=Ts[n],a=Ts[s];r[1]>t!=a[1]>t&&i<(a[0]-r[0])*(t-r[1])/(a[1]-r[1])+r[0]&&(e=!e)}return e}function Vf(i,t,e,n){let s=[];for(let r=0;r<i.length;r++){let a=i[r],o=i[(r+1)%i.length],l=t*a[0]+e*a[1]-n,c=t*o[0]+e*o[1]-n;if(l<=0&&s.push(a),l<0&&c>0||l>0&&c<0){let h=l/(l-c);s.push([a[0]+(o[0]-a[0])*h,a[1]+(o[1]-a[1])*h])}}return s}var Jm=.024,Wf=.085,Pn=-.03;function nb(){let i=Ta(77),t=ye.s0,e=Pe(ye.s1,t),n=4.6+ye.out,s=[],r=(c,h)=>{let u=Math.min(c,e-c)/(e/2);return .92+.62*(1-qs(0,.55,u))+.25*qs(2.5,5,Math.abs(h))};for(let c=0;c<6e3;c++){let h=i()*e,u=(i()*2-1)*(n+.3),f=r(h,u)*(.8+.55*ti(c,9)),d=!0;for(let m of s)if(Math.hypot(m[0]-h,m[1]-u)<(f+m[2])*.5){d=!1;break}d&&s.push([h,u,f])}let a=s.map(([c,h,u])=>{let f=me(t+c,h);return{x:f.x,z:f.z,s:c,d:h,k:u}}),o=[],l=new Set;return a.forEach((c,h)=>{let u=Math.abs(c.d)<4.199999999999999;if(!(ti(h,21)>(u?.42:.26)||u&&c.k>.92||c.s<3||c.s>e-3)){for(let f of l)if(Math.hypot(a[f].s-c.s,a[f].d-c.d)<(u?2.3:1.7))return;l.add(h)}}),a.forEach((c,h)=>{if(l.has(h))return;let u=[[c.x-3,c.z-3],[c.x+3,c.z-3],[c.x+3,c.z+3],[c.x-3,c.z+3]];a.forEach((g,_)=>{if(h===_)return;let y=g.x-c.x,M=g.z-c.z,S=Math.hypot(y,M);if(S>5)return;y/=S,M/=S;let b=.045+.1*ti(Math.min(h,_),Math.max(h,_));u=Vf(u,y,M,y*(c.x+g.x)/2+M*(c.z+g.z)/2-b)});for(let[g,_,y]of[[.1,0,-1],[e-.1,0,1],[e/2,n-.15,2],[e/2,-n+.15,-2]]){let M=me(t+g,_),S=Math.abs(y)===1?M.tx*y:-M.tz*Math.sign(y),b=Math.abs(y)===1?M.tz*y:M.tx*Math.sign(y);u=Vf(u,S,b,S*M.x+b*M.z)}if(!fi(c.x,c.z)||u.length<3)return;for(let g=0;g<16;g++){let _=!0;for(let y=0;y<u.length&&_;y++){let M=u[y],S=u[(y+1)%u.length];for(let b of[0,.33,.66])if(!fi(M[0]+(S[0]-M[0])*b,M[1]+(S[1]-M[1])*b)){_=!1;break}}if(_)break;if(g===15)return;u=u.map(y=>[c.x+(y[0]-c.x)*.955,c.z+(y[1]-c.z)*.955])}for(let g=0;g<3;g++){let _=i()*6.283,y=Math.cos(_),M=Math.sin(_),S=-1e9;for(let b of u)S=Math.max(S,y*b[0]+M*b[1]);u=Vf(u,y,M,S-.05-.12*i())}if(u.length<3)return;let f=0,d=0,m=0;if(u.forEach((g,_)=>{let y=u[(_+1)%u.length],M=g[0]*y[1]-y[0]*g[1];f+=M,d+=(g[0]+y[0])*M,m+=(g[1]+y[1])*M}),f/=2,Math.abs(f)<.16)return;d/=6*f,m/=6*f;let v=0,p=0;u.forEach(g=>{let _=Math.hypot(g[0]-d,g[1]-m);v+=_*_,p=Math.max(p,_)}),o.push({x:d,z:m,P:u.map(g=>[g[0]-d,g[1]-m]),A:Math.abs(f),R:p,r2:v/u.length*.5,y0:Pn+Jm*(.8+.5*ti(h,5)),t:[(ti(h,6)-.5)*.03,(ti(h,7)-.5)*.03],seed:ti(h,8)})}),o}var ei=nb(),jo=Math.ceil(Bn[2]-Bn[0])+2,Xf=Math.ceil(Bn[3]-Bn[1])+2,$m=Array.from({length:jo*Xf},()=>[]);ei.forEach((i,t)=>{for(let e=Math.floor(i.z-i.R-Bn[1]-.3);e<=i.z+i.R-Bn[1]+.3;e++)for(let n=Math.floor(i.x-i.R-Bn[0]-.3);n<=i.x+i.R-Bn[0]+.3;n++)n>=0&&e>=0&&n<jo&&e<Xf&&$m[e*jo+n].push(t)});function wa(i,t,e){let n=Math.floor(i-Bn[0]),s=Math.floor(t-Bn[1]);if(n<0||s<0||n>=jo||s>=Xf)return-1;for(let r of $m[s*jo+n]){let a=ei[r],o=e&&e[r],l=i-a.x-(o?o.dx:0),c=t-a.z-(o?o.dz:0);if(l*l+c*c>a.R*a.R)continue;let h=!0,u=a.P,f=0;for(let d=0;d<u.length;d++){let m=u[d],v=u[(d+1)%u.length],p=(v[0]-m[0])*(c-m[1])-(v[1]-m[1])*(l-m[0]);if(p!==0){if(f===0)f=Math.sign(p);else if(Math.sign(p)!==f){h=!1;break}}}if(h)return r}return-1}var Gf=null;function qf(i){Gf=i}function Aa(i,t){let e=Gf?Gf(i,t):-99;return e<-1.2?0:.1*qs(-1.2,.4,e)+Math.max(0,e)*.32+.16*Km(i*.9,t*.9,2)*qs(-.6,1.5,e)}var Ys=[.36,.5,.56,.54,.62],ib=["saydam","beyaz","kar","par\xE7a","plaka"];var Yf=(i,t,e,n,s,r,a,o,l)=>[[0,n+.03,t],[i,n+.035,t-.022],[-i,n+.035,t-.022],[i*.9,n+.045,-e],[-i*.9,n+.045,-e],[r,s,o],[-r,s,o],[r,s,a],[-r,s,a],[0,n,0],[0,n+.005,t*.55],[0,n+.005,-e*.55],[l+.02,n+.07,0],[-l-.02,n+.07,0]],ln=[{id:"buggy",ad:"Buggy",kisa:"Buggy",kmh:47,tur:"Hafif ve dengeli",guc:[4,4,3,3],fiz:{m:3.4,I:[.085,.115,.05],r:.078,wb:.172,tw:.152,drop:-.0475,travel:.062,k:430,c:20,creb:34,bump:4200,fmax:33,vmax:17.2,iw:.0013,split:.42,steer0:.56,steer1:.235,counter:.8,drag:.026,mu:1,cap:[80,36],body:[[0,-.015,.285],[.115,-.01,.262],[-.115,-.01,.262],[.09,0,-.272],[-.09,0,-.272],[.125,.15,-.255],[-.125,.15,-.255],[.075,.135,.02],[-.075,.135,.02],[0,-.05,0],[0,-.045,.15],[0,-.045,-.15],[.17,.02,0],[-.17,.02,0]]},gor:{golge:[.115,.235],iz:.062},kam:{uzak:1,yuk:1},ses:{perde:1,motor:1,disli:.8,aktar:1,tok:1,alt:.35}},{id:"arazi",ad:"Arazi 4x4",kisa:"Arazi 4x4",kmh:43,tur:"Kutu g\xF6vde, iri teker",guc:[3,3.5,4,4],fiz:{m:4.3,I:[.12,.15,.075],r:.089,wb:.158,tw:.15,drop:-.064,travel:.072,k:540,c:25,creb:42,bump:5200,fmax:41,vmax:14.8,iw:.0022,split:.5,steer0:.54,steer1:.25,counter:.8,drag:.031,mu:1.06,cap:[100,45],body:Yf(.105,.262,.264,-.052,.15,.084,-.222,.044,.15)},gor:{golge:[.118,.255],iz:.068},kam:{uzak:1.1,yuk:1.16},ses:{perde:.8,motor:1,disli:1.3,aktar:1.2,tok:1.15,alt:.55}},{id:"canavar",ad:"Canavar kamyonet",kisa:"Canavar",kmh:41,tur:"Dev teker, yumu\u015Fak s\xFCspansiyon",guc:[2.5,3,4.5,5],fiz:{m:5.6,I:[.2,.245,.13],r:.108,wb:.178,tw:.182,drop:-.082,travel:.092,k:520,c:27,creb:46,bump:6e3,fmax:52,vmax:13.8,iw:.0048,split:.5,steer0:.5,steer1:.26,counter:.8,drag:.036,mu:1.1,cap:[130,58],body:Yf(.112,.285,.29,-.048,.206,.086,-.058,.066,.182)},gor:{golge:[.13,.285],iz:.094},kam:{uzak:1.26,yuk:1.34},ses:{perde:.66,motor:1.1,disli:1.5,aktar:1.3,tok:1.35,alt:.75}},{id:"ralli",ad:"Ralli",kisa:"Ralli",kmh:53,tur:"Al\xE7ak ve h\u0131zl\u0131, k\u0131r\u0131k buzda zor",guc:[5,4.5,2.5,1.5],fiz:{m:3,I:[.068,.096,.038],r:.06,wb:.166,tw:.146,drop:-.036,travel:.044,k:560,c:23,creb:36,bump:4200,fmax:34,vmax:19.6,iw:7e-4,split:.48,steer0:.54,steer1:.215,counter:.82,drag:.0215,mu:.97,cap:[72,32],body:Yf(.128,.266,.262,-.032,.128,.09,-.15,.02,.146)},gor:{golge:[.132,.262],iz:.052},kam:{uzak:.96,yuk:.92},ses:{perde:1.16,motor:.95,disli:.7,aktar:.85,tok:.9,alt:.25}}],jm=["H\u0131z","\u0130vme","Tutu\u015F","Engebe"],Ei=[["Turuncu",[.8,.085,.022],[.86,.85,.8]],["Mavi",[.02,.16,.62],[.9,.9,.88]],["Sar\u0131",[.86,.52,.02],[.03,.03,.035]],["Ye\u015Fil",[.03,.42,.11],[.9,.88,.8]],["Beyaz",[.8,.81,.82],[.72,.05,.03]],["Mor",[.3,.04,.52],[.88,.8,.3]]];for(let i of ln){let t=i.fiz,e=t.m*9.81/4,n=e/t.k;for(let a=0;a<20;a++){let o=t.k*n*(1+.9*(n/t.travel)**2)-e,l=t.k*(1+2.7*(n/t.travel)**2);n-=o/l}t.e0=n,t.h0=t.r-t.drop-n,i.ses.top=t.vmax;let s=t.tw+i.gor.iz/2,r=Math.max(...t.body.map(a=>Math.abs(a[2])));t.kutu=[s,r,Math.max(...t.body.map(a=>a[1])),Math.hypot(s,r)]}var Kf=i=>ln.find(t=>t.id===i)||ln[0];var{clamp:ve,smooth:tl}=pn,wr=1/240,Qm=9.81,$f=ln[0].fiz,sb=[-.82,-.45,0,.45,.82],Jf=null;function s0(i){Jf=i}var we={h:0,t:0,f:-1,mu:.4,rr:.012,nx:0,ny:1,nz:0};function Ra(i,t,e){let n=Es(i,t,e),s=0,r=-1,a=Ea(n.s,n.d);a&&(s=a.h,r=a.k===1?4:2);let o=Qo(n.s,n.d);o>s&&(s=o,o>.012&&(r=2));let l=Aa(i,t);return l>s&&(s=l,r=2),we.h=s,we.t=r,s}function t0(i,t,e,n){we.f=-1,we.nx=0,we.nz=0,we.ny=1;let s=Ra(i,t,e);if(s<.02&&fi(i,t)){let a=wa(i,t,n);if(a<0)return we.h=-9,we.t=-2,we;let o=n[a],l=ei[a];we.h=o.y+o.sx*(i-l.x-o.dx)+o.sz*(t-l.z-o.dz),we.t=3,we.f=a;let c=1/Math.hypot(o.sx,1,o.sz);return we.nx=-o.sx*c,we.ny=c,we.nz=-o.sz*c,we.mu=Ys[3],we.rr=.03,we}let r=we.t;if(s>.004){let o=Ra(i+.035,t,e)-Ra(i-.035,t,e),l=Ra(i,t+.035,e)-Ra(i,t-.035,e),c=ve(o/(2*.035),-1.2,1.2),h=ve(l/(2*.035),-1.2,1.2),u=1/Math.hypot(c,1,h);we.nx=-c*u,we.ny=u,we.nz=-h*u,we.h=s}if(r>=0)we.t=r,we.mu=Ys[r],we.rr=r===2?.16:.02;else{let a=Jf?Jf(i,t):[.5,0],o=a[0],l=a[1];we.t=l>.5?2:o>.5?1:0,we.mu=Ys[0]+(Ys[1]-Ys[0])*o,we.mu+=(Ys[2]-we.mu)*l,we.rr=.012+.055*l}return we}function ws(i,t){let e=Ra(i,t,-1);return e<.02&&fi(i,t)?Pn:e}function e0(){return ei.map(i=>({y:i.y0,vy:0,sx:i.t[0],sz:i.t[1],wx:0,wz:0,dx:0,dz:0,vx:0,vz:0,sink:0,load:0,F:0,Mx:0,Mz:0,Hx:0,Hz:0,low:0}))}function rb(i,t,e){for(let n=0;n<i.length;n++){let s=i[n],r=ei[n],a=r.A,o=30*a+5,l=o*r.r2*.62+.25,c=1-s.sink,h=.0022*Math.sin(e*1.3+r.seed*40)+.0016*Math.sin(e*2.1+r.seed*91),u=960*a*(.06+.94*c),f=u*r.r2*1.05,d=r.y0+h-.19*s.sink,m=(u*(d-s.y)-s.F)/o-s.vy*3.4;s.vy+=m*t,s.y+=s.vy*t,s.wx+=((-f*(s.sx-r.t[0])-s.Mx)/l-s.wx*3.6)*t,s.wz+=((-f*(s.sz-r.t[1])-s.Mz)/l-s.wz*3.6)*t,s.sx=ve(s.sx+s.wx*t,-.55,.55),s.sz=ve(s.sz+s.wz*t,-.55,.55),s.vx+=(s.Hx/(o*1.6)-s.vx*1.2-s.dx*1.1)*t,s.vz+=(s.Hz/(o*1.6)-s.vz*1.2-s.dz*1.1)*t,s.dx=ve(s.dx+s.vx*t,-.1,.1),s.dz=ve(s.dz+s.vz*t,-.1,.1),s.F>1?s.load=Math.min(1,s.load+t*6):s.load=Math.max(0,s.load-t*3),s.F>4&&s.low<Pn+.006?s.sink=Math.min(1,s.sink+t/(.5+.34*Math.min(2.4,a))):s.sink=Math.max(0,s.sink-t/(s.load>.2?9:1.7)),s.F=s.Mx=s.Mz=s.Hx=s.Hz=0,s.low=9}}var el=class{constructor(t,e=$f){this.sim=t,this.C=e,this.kM=e.m/3.4,this.kI=[e.I[0]/.085,e.I[1]/.115,e.I[2]/.05],this.kW=e.iw/.0013,this.kB=e.m*e.r/(3.4*.078),this.p=[0,0,0],this.q=[0,0,0,1],this.v=[0,0,0],this.w=[0,0,0],this.R=new Float64Array(9),this.wh=[0,1,2,3].map(n=>({lx:n%2?-e.tw:e.tw,lz:n<2?e.wb:-e.wb,front:n<2,e:0,om:0,ang:0,on:!1,t:-1,N:0,slip:0,sx:0,sy:0,x:0,y:0,z:0,f:-1,air:0})),this.steer=0,this.sin=0,this.thr=0,this.brk=0,this.hb=0,this.hint=-1,this.s=0,this.d=0,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.land=0,this.hit=0,this.speed=0,this.beta=0,this.rpm=0,this.off=0}place(t,e=0,n=0){let s=this.C,r=me(t,e),a=Math.atan2(r.tx,r.tz);this.p=[r.x,s.h0,r.z],this.q=[0,Math.sin(a/2),0,Math.cos(a/2)],this.v=[r.tx*n,0,r.tz*n],this.w=[0,0,0];for(let l of this.wh)l.e=s.e0,l.om=n/s.r,l.on=!0,l.air=0;this.steer=0,this.hint=-1,this.airT=0,this.flip=0,this.wetT=0,this.wet=!1,this.off=0,this.land=0,this.hit=0,this.lastAir=0,this.sin=0,this.thr=0,this.rot();let o=Es(r.x,r.z);this.hint=o.i,this.s=o.s,this.d=o.d}rot(){let[t,e,n,s]=this.q,r=this.R;r[0]=1-2*(e*e+n*n),r[1]=2*(t*e-n*s),r[2]=2*(t*n+e*s),r[3]=2*(t*e+n*s),r[4]=1-2*(t*t+n*n),r[5]=2*(e*n-t*s),r[6]=2*(t*n-e*s),r[7]=2*(e*n+t*s),r[8]=1-2*(t*t+e*e)}step(t,e){let n=this.C,s=this.kM,r=this.kI,a=this.kW,o=this.kB,l=this.R,c=this.p,h=this.v,u=this.w,f=this.sim.fl,d=l[2],m=l[5],v=l[8],p=l[1],g=l[4],_=l[7],y=l[0],M=l[3],S=l[6],b=h[0]*d+h[1]*m+h[2]*v,x=h[0]*y+h[1]*M+h[2]*S,T=Math.hypot(h[0],h[2]);this.speed=T,this.vf=b;let C=1/Math.max(.2,Math.hypot(d,v)),w=(h[0]*d+h[2]*v)*C,I=(h[0]*v-h[2]*d)*C;this.beta=T>1.2?Math.atan2(I,Math.abs(w)):0;let L=ve(t.steer,-1,1),R=Math.abs(L)>Math.abs(this.sin)||L*this.sin<0?7.5:10;this.sin+=ve(L-this.sin,-R*e,R*e);let U=n.steer0+(n.steer1-n.steer0)*tl(1.5,13,Math.abs(b)),V=b>1.5&&this.on>1?ve(this.beta*n.counter,-.42,.42)*tl(1.5,4,b):0,O=ve(this.sin*U+V,-.66,.66);this.steer+=ve(O-this.steer,-9*e,9*e);let D=ve(t.throttle,0,1),k=ve(t.brake,0,1),F=!1;this.wet&&(D=k=0);let P=!!t.hold;P?(D=0,k=1):k>0&&D===0&&b<.6&&(F=!0),this.thr+=ve(D-this.thr,-9*e,6.5*e),this.brk=k,this.hb=t.hand?1:0;let z=0,Y=-n.m*Qm,st=0,q=0,H=0,K=0,ot=0,it=Math.cos(this.steer),ut=Math.sin(this.steer),Lt=n.drag*Math.hypot(h[0],h[1],h[2]);z-=Lt*h[0],Y-=Lt*h[1],st-=Lt*h[2];for(let lt=0;lt<4;lt++){let Q=this.wh[lt],nt=n.drop,$=l[0]*Q.lx+l[1]*nt+l[2]*Q.lz,mt=l[3]*Q.lx+l[4]*nt+l[5]*Q.lz,vt=l[6]*Q.lx+l[7]*nt+l[8]*Q.lz,B=c[0]+$,tt=c[1]+mt,ht=c[2]+vt,ft=d,xt=m,_t=v;Q.front&&(ft=d*it+y*ut,xt=m*it+M*ut,_t=v*it+S*ut);let kt=-9,at=0,Zt=null,Et=null;for(let wn=0;wn<5;wn++){let gn=sb[wn]*n.r,He=t0(B+ft*gn,ht+_t*gn,this.hint,f),ir=tt+xt*gn-Math.sqrt(n.r*n.r-gn*gn),Ui=He.h-ir-(wn===2?0:He.t===3?.013:.007);Ui>kt&&(kt=Ui,at=gn,Et=[He.nx,He.ny,He.nz,He.mu,He.rr,He.t,He.f,He.h])}let St=Q.e,Jt=ve(kt/Math.max(.45,g),0,n.travel),Ge=Math.max(0,kt/Math.max(.45,g)-n.travel);(kt<=0||!Et||Et[7]<-5)&&(Jt=0,Ge=0);let Vn=kt>n.r*1.75;Vn&&(Ge=Math.min(Ge,.01)),Q.e=Jt;let eo=ve((Jt-St)/e,-2.2,2.6),En=0;Jt>0&&(En=Math.max(0,n.k*Jt*(1+.9*(Jt/n.travel)**2)+(eo<0?n.creb:n.c)*eo+n.bump*Math.min(Ge,.03))),Q.N=En,Q.x=B+p*Jt,Q.y=tt+g*Jt,Q.z=ht+_*Jt;let hu=Q.on;if(Q.on=En>0,Q.f=-1,Q.slip=0,En>0){ot++;let wn=Et[0],gn=Et[1],He=Et[2],ir=at/n.r;if(at!==0){let Ee=ir*.42;wn-=ft*Ee,gn-=xt*Ee,He-=_t*Ee;let de=1/Math.hypot(wn,gn,He);wn*=de,gn*=de,He*=de}En=Math.min(En,Et[5]===3?n.cap[1]:n.cap[0]);let Ui=Q.x+ft*at-p*n.r*.97-c[0],sr=Q.y+xt*at-g*n.r*.97-c[1],cs=Q.z+_t*at-_*n.r*.97-c[2],Vr=h[0]+u[1]*cs-u[2]*sr,no=h[1]+u[2]*Ui-u[0]*cs,hs=h[2]+u[0]*sr-u[1]*Ui,us=Et[6];us>=0&&(Vr-=f[us].vx,hs-=f[us].vz);let Gr=ft*wn+xt*gn+_t*He,fs=ft-wn*Gr,Ps=xt-gn*Gr,Ls=_t-He*Gr,io=1/Math.max(1e-6,Math.hypot(fs,Ps,Ls));fs*=io,Ps*=io,Ls*=io;let so=gn*Ls-He*Ps,A=He*fs-wn*Ls,X=wn*Ps-gn*fs,et=Vr*fs+no*Ps+hs*Ls,J=Vr*so+no*A+hs*X,j=Q.om*n.r-et,Mt=-J,Ft=.5+.09*Math.abs(et),bt=.42+.15*Math.abs(et),At=j/Ft,qt=Mt/bt,Kt=Math.hypot(At,qt)+1e-6,fe=Kt<1?1.5*Kt-.5*Kt*Kt*Kt:1-.24*(1-1/(1+(Kt-1)*.45)),Ot=Et[3]*n.mu,ae=Ot*En*fe/Kt,Ue=ae*At,Ae=ae*qt;Ue-=Et[4]*En*ve(et*3,-1,1),Et[5]===2&&(Ae-=.1*En*ve(J,-1,1)),Q.fx=Ue,Q.slip=Math.hypot(j,Mt),Q.sx=j,Q.sy=Mt,Q.t=Et[5],Q.f=us,Q.gx=Q.x+ft*at-p*n.r,Q.gy=Et[7],Q.gz=Q.z+_t*at-_*n.r;let Te=wn*En+fs*Ue+so*Ae,je=gn*En+Ps*Ue+A*Ae,Pt=He*En+Ls*Ue+X*Ae;if(z+=Te,Y+=je,st+=Pt,q+=sr*Pt-cs*je,H+=cs*Te-Ui*Pt,K+=Ui*je-sr*Te,Vn){let Ee=Math.min(1,30*e);z-=n.m*b*d*Ee/e*.35,st-=n.m*b*v*Ee/e*.35,this.hit=Math.max(this.hit,Math.abs(b)*.2)}if(us>=0){let Ee=f[us],de=ei[us],ds=Q.gx-de.x-Ee.dx,vn=Q.gz-de.z-Ee.dz;Ee.F+=je,Ee.Mx+=je*ds,Ee.Mz+=je*vn,Ee.Hx-=Te,Ee.Hz-=Pt,Ee.low=Math.min(Ee.low,Et[7])}!hu&&Q.air>.16&&(this.land=Math.max(this.land,ve(-h[1]*.4,.1,1))),Q.air=0}else Q.air+=e,Q.fx=0,Q.t=-1}let gt=this.wh,dt=new Float64Array(4),Nt=0;for(let lt of gt)Nt+=lt.om;Nt*=.25,this.rpm=Math.abs(Nt)*n.r;for(let lt=0;lt<4;lt++){let Q=gt[lt],nt=(Q.front?n.split:1-n.split)*.5,$=Q.om*n.r,mt=0;if(F)mt=-n.fmax*.55*k*nt*n.r*ve(1+$/4.5,0,1);else if(this.thr>0){let tt=1-tl(2.6+.1*Math.max(0,b),6.2+.1*Math.max(0,b),$-Math.max(0,b));mt=n.fmax*this.thr*nt*n.r*ve(1-$/n.vmax,-.3,1)*tt}mt-=(22e-5*Q.om+(this.thr===0&&!F?9e-4*ve(Q.om,-40,40):0))*a,mt+=(gt[lt^1].om-Q.om)*.0016*a;let vt=Q.om+(mt-Q.fx*n.r)/n.iw*e;dt[lt]=mt;let B=0;if(k>0&&!F&&(B=k*(Q.front?.62:.48)),this.hb&&!Q.front&&(B=Math.max(B,1.1)),P&&(B=1.3),this.wet&&(B=.02),B>0){let tt=B*o/n.iw*e;vt=Math.abs(vt)<=tt?0:vt-Math.sign(vt)*tt}Q.dom=(vt-Q.om)/e,Q.om=ve(vt,-140,320),Q.ang=(Q.ang+Q.om*e)%6.283185307}if(ot===0){let lt=0;for(let Q of gt)lt+=Q.dom*n.iw;lt=ve(-lt*1.5,-.9*r[0],.9*r[0]),q+=y*lt,H+=M*lt,K+=S*lt,this.airT+=e}else this.airT>.15&&!this.wet&&(this.lastAir=this.airT),this.airT=0;if(ot<3&&!this.wet&&g>.25){let lt=-M,Q=m-ve(h[1]/Math.max(3,T),-.35,.35)*.55,nt=ot===0?1:.8,$=ve(lt*62*n.I[2],-3,3)*nt,mt=ve(Q*30*n.I[0],-2.4,2.4)*(ot===0?1:.3),vt=u[0]*d+u[1]*m+u[2]*v,B=u[0]*y+u[1]*M+u[2]*S,tt=vt*.46*nt*r[2],ht=B*.42*(ot===0?1:.35)*r[0];q+=d*(-$-tt)+y*(mt-ht),H+=m*(-$-tt)+M*(mt-ht)-(ot===0?u[1]*.16*r[1]:0),K+=v*(-$-tt)+S*(mt-ht)}let Dt=0;for(let lt of n.body){let Q=l[0]*lt[0]+l[1]*lt[1]+l[2]*lt[2],nt=l[3]*lt[0]+l[4]*lt[1]+l[5]*lt[2],$=l[6]*lt[0]+l[7]*lt[1]+l[8]*lt[2],mt=c[1]+nt;if(mt>.75)continue;let vt=t0(c[0]+Q,c[2]+$,this.hint,f),B=vt.h-mt;if(B<=0)continue;let tt=h[0]+u[1]*$-u[2]*nt,ht=h[1]+u[2]*Q-u[0]*$,ft=h[2]+u[0]*nt-u[1]*Q,xt,_t,kt;if(B>.075&&(vt.t===3||vt.t<2)){let at=Math.hypot(tt,ft)+1e-4,Zt=Math.min(260,900*B+24*at)*s;xt=-tt/at*Zt,kt=-ft/at*Zt,_t=0,this.hit=Math.max(this.hit,at*.22)}else{let at=tt*vt.nx+ht*vt.ny+ft*vt.nz,Zt=ve(2e3*B-40*at,0,vt.t===3?70:170)*s,Et=Math.hypot(tt,ft)+.05,St=(vt.t===2?.45:.16)*Zt;xt=vt.nx*Zt-tt/Et*St,_t=vt.ny*Zt,kt=vt.nz*Zt-ft/Et*St,Zt>25*s&&(this.hit=Math.max(this.hit,Zt/(260*s)))}if(Dt++,z+=xt,Y+=_t,st+=kt,q+=nt*kt-$*_t,H+=$*xt-Q*kt,K+=Q*_t-nt*xt,vt.f>=0){let at=f[vt.f],Zt=ei[vt.f];at.F+=_t,at.Mx+=_t*(c[0]+Q-Zt.x),at.Mz+=_t*(c[2]+$-Zt.z),at.Hx-=xt,at.Hz-=kt,at.low=Math.min(at.low,vt.h)}}if(this.on=ot,this.rub=Dt,!this.wet&&c[1]<Pn+.012&&fi(c[0],c[2])&&(this.wet=!0,this.wetT=0,this.sim.event("splash",this)),this.wet){this.wetT+=e;let lt=Pn-.02-.42*tl(.9,2.8,this.wetT),Q=lt-c[1];Y+=n.m*Qm+(ve(Q*420,-50,75)-h[1]*16)*s,z-=h[0]*9*s,st-=h[2]*9*s;let nt=.55*tl(.3,1.6,this.wetT)*r[0];q+=y*nt*.3,K+=S*nt*.3,q-=u[0]*.16*r[0],H-=u[1]*.1*r[1],K-=u[2]*.16*r[0],q+=-_*.22*r[0],K+=p*.22*r[0]}let It=ot>1?1:.15;H-=u[1]*.055*r[1]*It*(1+.1*T);let Ht=u[0]*d+u[1]*m+u[2]*v,Vt=u[0]*y+u[1]*M+u[2]*S,wt=.03*r[2],jt=.05*r[0]*It;q-=d*Ht*wt+y*Vt*jt,H-=m*Ht*wt+M*Vt*jt,K-=v*Ht*wt+S*Vt*jt,h[0]+=z/n.m*e,h[1]+=Y/n.m*e,h[2]+=st/n.m*e,c[0]+=h[0]*e,c[1]+=h[1]*e,c[2]+=h[2]*e;let Gt=n.I,he=q*y+H*M+K*S,Le=q*p+H*g+K*_,Xt=q*d+H*m+K*v,G=u[0]*y+u[1]*M+u[2]*S,ie=u[0]*p+u[1]*g+u[2]*_,Qt=u[0]*d+u[1]*m+u[2]*v;he-=ie*Qt*(Gt[2]-Gt[1]),Le-=Qt*G*(Gt[0]-Gt[2]),Xt-=G*ie*(Gt[1]-Gt[0]),G=ve(G+he/Gt[0]*e,-16,16),ie=ve(ie+Le/Gt[1]*e,-12,12),Qt=ve(Qt+Xt/Gt[2]*e,-18,18),u[0]=y*G+p*ie+d*Qt,u[1]=M*G+g*ie+m*Qt,u[2]=S*G+_*ie+v*Qt;let Yt=this.q,pt=u[0]*e*.5,re=u[1]*e*.5,zt=u[2]*e*.5,Bt=Yt[0],N=Yt[1],E=Yt[2],Z=Yt[3];Yt[0]=Bt+pt*Z+re*E-zt*N,Yt[1]=N+re*Z+zt*Bt-pt*E,Yt[2]=E+zt*Z+pt*N-re*Bt,Yt[3]=Z-pt*Bt-re*N-zt*E;let ct=1/Math.hypot(Yt[0],Yt[1],Yt[2],Yt[3]);Yt[0]*=ct,Yt[1]*=ct,Yt[2]*=ct,Yt[3]*=ct,this.rot();let rt=Es(c[0],c[2],this.hint);this.hint=rt.i,this.s=rt.s,this.d=rt.d,this.land*=1-5*e,this.hit*=1-6*e,this.flip=this.R[4]<.3&&!this.wet?this.flip+e:0,this.off=Math.abs(this.d)>4.6+4.5?this.off+e:0}},ab=.22,n0=.22,i0=2.1;function ob(i,t){for(let e of i)e.icte=!1;for(let e=0;e<i.length;e++)for(let n=e+1;n<i.length;n++){let s=i[e],r=i[n],a=s.car,o=r.car,l=a.C.kutu,c=o.C.kutu,h=o.p[0]-a.p[0],u=o.p[2]-a.p[2],f=l[3]+c[3];if(h*h+u*u>f*f||a.p[1]-a.C.h0>o.p[1]+c[2]||o.p[1]-o.C.h0>a.p[1]+l[2])continue;let d=1/(Math.hypot(a.R[2],a.R[8])||1),m=a.R[2]*d,v=a.R[8]*d;d=1/(Math.hypot(o.R[2],o.R[8])||1);let p=o.R[2]*d,g=o.R[8]*d,_=9,y=0,M=0,S=!1;for(let[Y,st]of[[m,v],[v,-m],[p,g],[g,-p]]){let q=h*Y+u*st,H=l[1]*Math.abs(m*Y+v*st)+l[0]*Math.abs(v*Y-m*st)+c[1]*Math.abs(p*Y+g*st)+c[0]*Math.abs(g*Y-p*st)-Math.abs(q);if(H<=0){S=!0;break}if(H<_){_=H;let K=q<0?-1:1;y=Y*K,M=st*K}}if(S||(s.icte=r.icte=!0,s.hayalet>0||r.hayalet>0))continue;let b=0,x=0,T=0,C=(Y,st,q,H,K,ot,it,ut)=>{for(let[Lt,gt]of[[1,1],[1,-1],[-1,1],[-1,-1]]){let dt=Y.p[0]+q*st[1]*Lt+H*st[0]*gt,Nt=Y.p[2]+H*st[1]*Lt-q*st[0]*gt,Dt=dt-K.p[0],It=Nt-K.p[2];Math.abs(Dt*it+It*ut)<=ot[1]+.012&&Math.abs(Dt*ut-It*it)<=ot[0]+.012&&(b+=dt,x+=Nt,T++)}};C(a,l,m,v,o,c,p,g),C(o,c,p,g,a,l,m,v),T?(b/=T,x/=T):(b=(a.p[0]+o.p[0])/2,x=(a.p[2]+o.p[2])/2);let w=1/a.C.m,I=1/o.C.m,L=1/(a.C.I[1]*i0),R=1/(o.C.I[1]*i0),U=b-a.p[0],V=x-a.p[2],O=b-o.p[0],D=x-o.p[2],k=o.v[0]+o.w[1]*D-a.v[0]-a.w[1]*V,F=o.v[2]-o.w[1]*O-a.v[2]+a.w[1]*U,P=k*y+F*M;if(P<0){let Y=V*y-U*M,st=D*y-O*M,q=-(1+(P<-.6?ab:0))*P/(w+I+Y*Y*L+st*st*R),H=-M,K=y,ot=k*H+F*K,it=V*H-U*K,ut=D*H-O*K,Lt=Math.min(n0*q,Math.max(-n0*q,-ot/(w+I+it*it*L+ut*ut*R))),gt=y*q+H*Lt,dt=M*q+K*Lt;a.v[0]-=gt*w,a.v[2]-=dt*w,o.v[0]+=gt*I,o.v[2]+=dt*I,a.w[1]-=(V*gt-U*dt)*L,o.w[1]+=(D*gt-O*dt)*R,t&&t(s,r,b,x,-P)}let z=Math.min(.01,Math.max(0,_-.004)*.35)/(w+I);a.p[0]-=y*z*w,a.p[2]-=M*z*w,o.p[0]+=y*z*I,o.p[2]+=M*z*I}}var nl=class{constructor(t,e,n=null){this.alan=t,this.ev=[],this.sur=n,this.yer=[3.2,0],this.hayalet=0,this.icte=!1,this.bitti=0,t&&(this.car=new el(this,e),this.bas())}get fl(){return this.alan.fl}event(t,e){this.ev.push({k:t,t:this.alan.t,s:this.car?this.car.s:0,d:this.car?this.car.d:0,why:this.why,x:e&&e.p?e.p[0]:0,z:e&&e.p?e.p[2]:0,v:e?e.speed:0})}bas(){let[t,e]=this.yer;this.car.place(yn-t,e),this.lap=0,this.lapT=0,this.total=0,this.best=null,this.last=null,this.prog=-t,this.run=!1,this.pen=0,this.falls=0,this.maxV=0,this.jump=0,this.prevS=this.car.s,this.far=0,this.hayalet=0,this.icte=!1,this.bitti=0}respawn(t,e=0){Pe(t,ye.s0)>-1.5&&Pe(t,ye.s1)<1.5&&(t=Ch,e=0),this.alan.rakip.length&&(e=this.alan.bosYer(this,t,e),this.hayalet=1.6),this.car.place(t,e);let n=Pe(t,this.prevS);this.prog+=n,this.prevS=this.car.s}adim(t,e){let n=this.car;if(this.hayalet>0&&(this.hayalet-=e,this.hayalet<=0&&this.icte&&(this.hayalet=.05)),this.ceza=this.pen>0,this.ceza){this.pen-=e,n.wet&&n.step({steer:0,throttle:0,brake:0},e),this.pen<=0&&(this.respawn(Ch,0),this.event("back",n));return}n.step(this.run?t:{steer:t.steer,throttle:0,brake:0,hold:1},e)}say(t){let e=this.car;if(this.ceza){this.run&&(this.lapT+=t,this.total+=t);return}e.wet&&(this.pen=3,this.falls++,this.event("fall",e)),this.run&&(this.lapT+=t,this.total+=t),this.maxV=Math.max(this.maxV,e.speed);let n=Pe(e.s,this.prevS);Math.abs(n)<6&&(this.prog+=n),this.prevS=e.s;let s=Math.floor(this.prog/tn)+1;s>this.lap&&this.prog>=0&&(this.lap>0?(this.last=this.lapT,(!this.best||this.last<this.best)&&(this.best=this.last),this.event("lap",e)):this.event("go",e),this.lap=s,this.lapT=this.lap===1?this.total:0,this.lap>1&&(this.lapT=0)),(e.flip>.95||e.off>2.2||e.p[1]<-3)&&(this.why=e.flip>.95?"ters":e.off>2.2?"dis":"alt",this.respawn(e.s,0),this.event("back",e)),e.lastAir&&(this.jump=e.lastAir,this.event("air",e),this.ev[this.ev.length-1].a=e.lastAir,e.lastAir=0)}},Ph=class extends nl{constructor(t=$f){super(null),this.alan=this,this.rakip=[],this.carpma=[],this.flo=e0(),this.car=new el(this,t),this.t=0,this.acc=0,this.reset()}get fl(){return this.flo}setCar(t){this.car=new el(this,t),this.reset()}reset(){this.flo=e0(),this.carpma.length=0,this.bas();for(let t of this.rakip)t.bas()}get rakip(){return this._r}set rakip(t){this._r=t,this.hepsi=[this,...t]}bosYer(t,e,n){let s=n,r=-1;for(let a of[0,1.3,-1.3,2.6,-2.6]){let o=me(e,n+a),l=9;for(let c of this.hepsi)c!==t&&(l=Math.min(l,Math.hypot(c.car.p[0]-o.x,c.car.p[2]-o.z)));if(l>1.1)return n+a;l>r&&(r=l,s=n+a)}return s}sirala(){return this.hepsi.slice().sort((t,e)=>t.bitti&&e.bitti?t.bitti-e.bitti:t.bitti?-1:e.bitti?1:e.prog-t.prog)}tick(t){let e=wr,n=this.rakip;if(this.t+=e,this.adim(t,e),n.length){for(let s of n)s.adim(s.sur?s.sur(s.car):lb,e);ob(this.hepsi,(s,r,a,o,l)=>{l>.3&&this.carpma.length<40&&this.carpma.push({a:s,b:r,x:a,z:o,v:l})})}rb(this.fl,e,this.t),this.say(e);for(let s of n)s.say(e)}update(t,e){this.acc+=Math.min(t,.1);let n=0;for(;this.acc>=wr&&n<40;)this.tick(e),this.acc-=wr,n++;return n}},lb={steer:0,throttle:0,brake:0};function jf(i={}){let t=i.skill??1,e=i.look??.52;return n=>{let s=Math.max(2,n.speed),r=1.6+s*e,a=n.s,o=0,l=Pe(a+r,Be.s);l>-16&&l<3&&(o=Be.d);let c=Pe(a+r,sn.s);c>-14&&c<1&&(o=sn.d);let h=Pe(a,ye.s0),u=Pe(a,ye.s1),f=r,d=99;i.serit!=null?h>-48&&u<1&&(o=i.serit,d=(i.vkirik??11)+4*ve((-h-10)/20,0,1)):h>-18&&u<0&&(f=h>-3?1.1+s*.22:r,o=hb(a+f,n.C.tw));let m=me(a+f,o),v=m.x-n.p[0],p=m.z-n.p[2],g=n.R,_=v*g[0]+p*g[6],y=v*g[2]+p*g[8],M=Math.atan2(_,y),S=30;for(let x=2;x<34;x+=2){let T=me(a+x),C=Es(T.x,T.z).i,w=Math.abs(dn.K[C])+1e-4;S=Math.min(S,Math.sqrt(3.5*t/w+2*2.6*t*Math.max(0,x-2)))}S=Math.min(S,d);let b=S-n.speed;return{steer:ve(M*2.6-n.w[1]*.1,-1,1),throttle:b>0?ve(.35+b*.5,0,1):0,brake:b<-1.2?ve(-b*.25,0,1):0}}}var Zf={};function cb(i=$f.tw){let t=Math.round(i*1e3);if(Zf[t])return Zf[t];let e=.25,n=.1,s=ye.s0-2,r=Math.ceil((Pe(ye.s1,ye.s0)+4)/e),a=69,o=[],l=[],c=d=>(d-34)*n;for(let d=0;d<r;d++){let m=new Float64Array(a);for(let v=0;v<a;v++){let p=0;for(let g of[-i-.038,-i+.022,i-.022,i+.038]){let _=me(s+d*e,c(v)+g);fi(_.x,_.z)&&wa(_.x,_.z)<0&&p++}m[v]=p*p*.5+Math.abs(c(v))*.01}o.push(m)}let h=o[r-1].slice();for(let d=r-2;d>=0;d--){let m=new Float64Array(a),v=new Int16Array(a);for(let p=0;p<a;p++){let g=1e9,_=p;for(let y=-1;y<=1;y++){let M=p+y;if(M<0||M>=a)continue;let S=h[M]+Math.abs(y)*.22;S<g&&(g=S,_=M)}m[p]=o[d][p]+g,v[p]=_}l[d]=v,h=m}let u=0;for(let d=0;d<a;d++)h[d]<h[u]&&(u=d);let f=[c(u)];for(let d=0;d<r-1;d++)u=l[d][u],f.push(c(u));return Zf[t]={s0:s,ds:e,d:f}}function hb(i,t){let e=cb(t),n=ve(Pe(i,e.s0)/e.ds,0,e.d.length-1.001),s=Math.floor(n);return e.d[s]+(e.d[s+1]-e.d[s])*(n-s)}var Ks=[[-6,[.8,.85,.93]],[0,[.86,.89,.94]],[8,[.76,.83,.95]],[20,[.54,.69,.93]],[35,[.35,.54,.87]],[60,[.2,.37,.72]],[90,[.145,.285,.61]]],ed=i=>{let t=String(+(+i).toFixed(5));return/[.e]/.test(t)?t:t+"."},Ca=i=>`vec3(${i.map(ed).join(",")})`,r0=265*Math.PI/180,Qf=10*Math.PI/180,td=new W(Math.sin(r0)*Math.cos(Qf),Math.sin(Qf),-Math.cos(r0)*Math.cos(Qf));function ub(i){let t=0;for(;t<Ks.length-2&&i>Ks[t+1][0];)t++;let[e,n]=Ks[t],[s,r]=Ks[t+1],a=Math.min(1,Math.max(0,(i-e)/(s-e)));return n.map((o,l)=>o+(r[l]-o)*a)}var Ar=(()=>{let i=[.17,.235,.345],t=[.2,.235,.31],e=[];for(let r of[[0,1],[1,0],[0,-1]]){let a=[0,0,0],o=0;for(let l=0;l<60;l++)for(let c=0;c<40;c++){let h=(l+.5)/30-1,u=(c+.5)/40*6.283,f=Math.sqrt(1-h*h),d=h*r[1]+Math.cos(u)*f*r[0];if(d<=0)continue;let m=Math.asin(h)*57.2958,v=h<0?i:m<17?t:ub(m);for(let p=0;p<3;p++)a[p]+=v[p]*d;o+=d}e.push(a.map(l=>l/o))}let n=[1.3,1.165,1.07],s=[1.2,1.1,1.04];return[e[0].map((r,a)=>r*n[a]),e[1].map((r,a)=>r*n[a]),e[2].map((r,a)=>r*s[a])]})(),qe=`
#ifndef BUZ_ORTAK
#define BUZ_ORTAK
const vec3 SUN = ${Ca([td.x,td.y,td.z])};
vec3 skyCol(vec3 d){
  float e = degrees(asin(clamp(d.y, -1., 1.))); vec3 c = ${Ca(Ks[0][1])};
  ${Ks.slice(1).map(([i,t],e)=>`c = mix(c, ${Ca(t)}, clamp((e-(${ed(Ks[e][0])}))/${ed(i-Ks[e][0])}, 0., 1.));`).join(`
  `)}
  float s = max(dot(d, SUN), 0.); c += vec3(.34,.20,.07)*pow(s, 9.)*.55 + vec3(.5,.36,.2)*pow(s, 60.)*.35;
  return c;
}
const vec3 AMB_UP = ${Ca(Ar[0])}, AMB_SD = ${Ca(Ar[1])}, AMB_DN = ${Ca(Ar[2])};
vec3 amb(vec3 n){ vec3 c = n.y > 0. ? mix(AMB_SD, AMB_UP, n.y*(.55+.45*n.y)) : mix(AMB_SD, AMB_DN, -n.y); return c + vec3(.045,.028,.012)*max(n.x, 0.); }
vec3 haze(vec3 c, float d){ float k = 1.-exp(-d/7800.); return mix(c, vec3(.52,.64,.86), k); }
float h12(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
#endif
`;var ji={total:1,got:0,cb:null},Lh=null;function a0(i){ji.got+=i,ji.cb&&ji.cb(Math.min(1,ji.got/ji.total),ji.got)}var fb=typeof window<"u"&&window.BUZ_V?"?v="+window.BUZ_V:"";async function nd(i){let t=await fetch(i+fb);if(!t.ok)throw new Error(i+" "+t.status);if(!t.body){let o=new Uint8Array(await t.arrayBuffer());return a0(o.length),o}let e=t.body.getReader(),n=[],s=0;for(;;){let{done:o,value:l}=await e.read();if(o)break;n.push(l),s+=l.length,a0(l.length)}let r=new Uint8Array(s),a=0;for(let o of n)r.set(o,a),a+=o.length;return r}async function o0(){let i=JSON.parse(new TextDecoder().decode(await nd("veri.json")));Lh={};for(let t of i)Lh[t.n]=t}function l0(i){let t=atob(i),e=t.length,n=new Uint8Array(e);for(let s=0;s<e;s++)n[s]=t.charCodeAt(s);return n}async function Dh(i){let t=Lh&&Lh[i];if(!t)return nd(i);let e=l0(t.d);return t.d=null,t.z&&(e=new Uint8Array(await new Response(new Blob([e]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer())),e}async function Rr(i,t){let e=await Dh(i);return new t(e.buffer,e.byteOffset,e.byteLength/t.BYTES_PER_ELEMENT)}async function id(i){return Dh(i)}async function c0(i){let t=JSON.parse(new TextDecoder().decode(await nd(i)));return l0(t.d)}async function h0(i){return JSON.parse(new TextDecoder().decode(await Dh(i)))}async function Zs(i,t={}){let e=await Dh(i),n=i.endsWith(".png")?"image/png":i.endsWith(".webp")?"image/webp":"image/jpeg",s=new Blob([e],{type:n}),r;try{r=await createImageBitmap(s,{premultiplyAlpha:"none",colorSpaceConversion:"none"})}catch{r=await createImageBitmap(s)}let a=new Mn(r);return a.flipY=!1,a.wrapS=t.clampS?Gn:zi,a.wrapT=t.clamp?Gn:zi,a.generateMipmaps=t.mip!==!1,a.minFilter=t.mip===!1?De:_n,a.magFilter=De,a.anisotropy=t.aniso??8,a.colorSpace=ui,a.needsUpdate=!0,a}function sd(i,t,e,n,s,r={}){let a=new ci(i,t,e,n,s);return a.minFilter=r.near?Fe:De,a.magFilter=r.near?Fe:De,a.generateMipmaps=!1,a.wrapS=a.wrapT=Gn,a.colorSpace=ui,a.needsUpdate=!0,a}var Ye={C:[-80,10],ny:null,sd:null,shore:null};function u0(i,t,e){Ye.ny=i,Ye.sd=t,Ye.shore=e;let n=e.length/2;Ye.n=n;let s=new Map;for(let r=0;r<n;r++){let a=e[r*2]/50,o=e[r*2+1]/50;for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){let h=(Math.floor(a/16)+l)*4096+Math.floor(o/16)+c;s.has(h)||s.set(h,[]),s.get(h).push(r)}}Ye.g=s}function f0(i,t){let n=(i-Ye.C[0])/4+199.5,s=(t-Ye.C[1])/4+199.5,r=Math.max(0,Math.min(398,Math.floor(n))),a=Math.max(0,Math.min(398,Math.floor(s))),o=Math.min(1,Math.max(0,n-r)),l=Math.min(1,Math.max(0,s-a)),c=Ye.ny,h=a*400+r;return((c[h]*(1-o)+c[h+1]*o)*(1-l)+(c[h+400]*(1-o)+c[h+400+1]*o)*l)/65535*740-40}function d0(i,t){let n=(i-Ye.C[0])/4+199.5,s=(t-Ye.C[1])/4+199.5;if(n<0||s<0||n>400-1.01||s>400-1.01)return 60;let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a,c=Ye.sd,h=a*400+r;return((c[h]*(1-o)+c[h+1]*o)*(1-l)+(c[h+400]*(1-o)+c[h+400+1]*o)*l)/2}function wi(i,t){let e=d0(i,t);if(Math.abs(e)>7)return e;let n=Ye.g.get(Math.floor(i/16)*4096+Math.floor(t/16));if(!n)return e;let s=Ye.shore,r=Ye.n,a=1e18,o=1;for(let c of n){let h=(c+1)%r,u=s[c*2]/50,f=s[c*2+1]/50,d=s[h*2]/50-u,m=s[h*2+1]/50-f,v=((i-u)*d+(t-f)*m)/(d*d+m*m+1e-9);v=v<0?0:v>1?1:v;let p=i-u-v*d,g=t-f-v*m,_=p*p+g*g;_<a&&(a=_,o=d*g-m*p)}let l=Math.sqrt(a);return(o>0?-1:1)*l*Ye.sgn}Ye.sgn=1;function p0(){Ye.sgn=1;let i=Ye.shore;for(let t=0;t<Ye.n;t+=7)for(let[e,n]of[[2.5,0],[-2.5,0],[0,2.5],[0,-2.5]]){let s=i[t*2]/50+e,r=i[t*2+1]/50+n,a=d0(s,r);if(!(Math.abs(a)<1.2||Math.abs(a)>5)){Math.sign(wi(s,r))!==Math.sign(a)&&(Ye.sgn=-1);return}}}var Qi={x0:-210,z0:-150,w:224,h:256,nx:448,nz:512,a:null};function Cr(i,t){let e=Qi,n=(i-e.x0)/e.w*e.nx-.5,s=(t-e.z0)/e.h*e.nz-.5;if(n<0||s<0||n>e.nx-1.01||s>e.nz-1.01)return db;let r=Math.floor(n),a=Math.floor(s),o=n-r,l=s-a,c=e.a,h=(a*e.nx+r)*4,u=e.nx*4;for(let m=0;m<2;m++)Ia[m]=((c[h+m]*(1-o)+c[h+4+m]*o)*(1-l)+(c[h+u+m]*(1-o)+c[h+u+4+m]*o)*l)/255;let f=(Ia[0]-.4)/.22,d=(Ia[1]-.4)/.2;return Ia[0]=f<0?0:f>1?1:f*f*(3-2*f),Ia[1]=d<0?0:d>1?1:d*d*(3-2*d),Ia}var Ia=[0,0],db=[.5,0];var{fbm:il,noise:m0,hash:rd,smooth:Pa,clamp:Vw,rng:ld}=pn,rl=0,mn=1,ts={value:0},sl={type:Tn,msaa:4},La=i=>(i.layers.enable(mn),i),Nh=57.29578;function _0(){let i=new pe({side:Sn,depthWrite:!1,depthTest:!1,vertexShader:"varying vec3 vD; void main(){ vD = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }",fragmentShader:qe+"varying vec3 vD; void main(){ vec3 d = normalize(vD); d.y = max(d.y, -.02); gl_FragColor = vec4(skyCol(d), 1.); }"}),t=La(new le(new Fo(100,48,32),i));return t.frustumCulled=!1,t.renderOrder=-10,t}function y0(i,t,e,n,s,r=1){let{nc:a,nr:o,C:l}=e,c=[],h=[];for(let b=0;b<=a;b+=r)c.push(b);for(let b=0;b<o;b+=r)h.push(b);h[h.length-1]!==o-1&&h.push(o-1);let u=c.length,f=h.length,d=new Float32Array(u*f*3),m=new Float32Array(u*f*2),v=new Uint32Array((u-1)*(f-1)*6),p=0,g=0,_=0;for(let b of c)for(let x of h){let T=b%a*o+x,C=Math.exp(i[T]/65535*(Math.log(7300)-Math.log(300))+Math.log(300)),w=t[T]/65535*1960-260,I=b/a*2*Math.PI;d[p++]=l[0]+Math.sin(I)*C,d[p++]=w,d[p++]=l[1]-Math.cos(I)*C,m[g++]=.5+b/a,m[g++]=(37-Math.atan2(w-1,C)*Nh)/40}for(let b=0;b<u-1;b++)for(let x=0;x<f-1;x++){let T=b*f+x,C=T+f;v[_++]=T,v[_++]=T+1,v[_++]=C,v[_++]=C,v[_++]=T+1,v[_++]=C+1}let y=new Ce;y.setAttribute("position",new ee(d,3)),y.setAttribute("uv",new ee(m,2)),y.setIndex(new ee(v,1));let M=new pe({side:ke,transparent:!0,uniforms:{t:{value:n},tSD:{value:s},C:{value:new W(l[0],1,l[1])}},vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:qe+`uniform sampler2D t, tSD; uniform vec3 C; varying vec3 vP;
    void main(){ vec3 d = vP-C; vec2 su = (vP.xz-C.xz)/1600.+.5; if (su.x > 0. && su.y > 0. && su.x < 1. && su.y < 1. && texture2D(tSD, su).r < .492) discard; float r = length(d.xz); vec2 uv = vec2(.5+atan(d.x, -d.z)/6.2831853, (37.-degrees(atan(d.y, r)))/40.);
      vec2 dx = dFdx(uv), dy = dFdy(uv); dx.x -= floor(dx.x+.5); dy.x -= floor(dy.x+.5); vec4 c = textureGrad(t, uv, dx, dy); if (c.a < .03) discard;
      vec3 q = c.rgb*c.rgb*2.4*vec3(1.15,1.09,1.03); float lm = max(q.r, max(q.g, q.b)); q *= .62+.38*smoothstep(.02, .30, lm); q = haze(q, r); q = mix(q, vec3(.50,.62,.84), .16*exp(-max(d.y, 0.)/60.)*smoothstep(500., 2600., r)); gl_FragColor = vec4(q, c.a); }`}),S=La(new le(y,M));return S.frustumCulled=!1,S}var M0=`
uniform sampler2D tB, tN; varying vec3 vP; varying vec3 vN; centroid varying vec2 vA;
vec3 tri(sampler2D t, vec3 p, vec3 n){ vec3 w = pow(abs(n), vec3(5.)); w /= w.x+w.y+w.z; return texture2D(t, p.zy).rgb*w.x + texture2D(t, p.xz).rgb*w.y + texture2D(t, p.xy).rgb*w.z; }
vec4 ground(vec3 p, vec3 n0, float ao, float wood, float dist){
  ao = clamp(ao, 0., 1.); wood = clamp(wood, 0., 1.); float nr = clamp(1.-dist/38., 0., 1.);
  vec3 a = tri(tB, p*.043, n0), b = tri(tB, p*.23, n0), h = tri(tN, p*.31, n0), h2 = tri(tN, p*1.7, n0);
  vec3 n = normalize(n0 + vec3(h.r-.5, 0., h.g-.5)*.85 + vec3(h2.r-.5, 0., h2.g-.5)*.55*nr);
  float s = n0.y*.62+n.y*.38 + (a.r-.5)*.75 + (b.r-.5)*.36; float snow = smoothstep(.60, .74, s);
  float band = tri(tB, vec3(p.x*.05, p.y*.62, p.z*.05), n0).r; vec3 rock = mix(vec3(.23,.205,.185), vec3(.47,.425,.365), smoothstep(.34, .66, b.r*.5+band*.5)); rock *= .62+.72*b.g*mix(1., h2.b*1.3, nr);
  vec3 sn = vec3(.865,.878,.90)*(.97+.05*(h.b-.5)); vec3 alb = mix(rock, sn, snow);
  float g = smoothstep(.62, .80, tri(tB, p*.9, n0).g)*wood*(1.-nr*.2); alb = mix(alb, vec3(.12,.105,.085), g*.55);
  float cav = mix(1., .72+.5*h.b, 1.-snow*.55); vec3 c = alb*amb(mix(n, n0, snow*.45))*ao*cav; c += snow*AMB_UP*.045*(1.-ao);
  return vec4(c, snow);
}`;function b0(i,t={}){return new pe({side:t.side??Yi,uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"attribute vec2 aux; varying vec3 vP; varying vec3 vN; centroid varying vec2 vA; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vA = aux; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:qe+M0+"void main(){ float d = length(vP-cameraPosition); vec4 c = ground(vP, normalize(vN), vA.x, vA.y, d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"})}function od(i,t,e){let n=new Ce;return n.setAttribute("position",new ee(i,3)),n.setAttribute("aux",new ee(e,2)),n.setIndex(new ee(t,1)),n.computeVertexNormals(),n}function Uh(i,t,e){if(e<-1.5)return-.6;let n=Aa(i,t)-(e<-.9?.05:0);if(e<5)return n;let s=f0(i,t)+.55*(il(i*.23,t*.23,3)-.5)*Pa(5,14,e),r=Pa(5,17,e);return n*(1-r)+Math.max(s,.9)*r}var g0=(i,t,e)=>Pa(4,11,e)*(.55+.45*il(i*.05,t*.05,2));function S0(i,t,e=!1){let n=new hn,s=t.C,r=b0(i),a=e?360:720,o=e?96:150,l=I=>{let L=(I*Nh%360+360)%360*2,R=Math.floor(L)%720,U=L-Math.floor(L);return t.rn[R]*(1-U)+t.rn[(R+1)%720]*U+10},c=new Float32Array((a+1)*o*3),h=new Float32Array((a+1)*o*2),u=[],f=new Uint8Array((a+1)*o);for(let I=0;I<=a;I++){let L=I%a/a*2*Math.PI,R=l(L),U=Math.sin(L),V=-Math.cos(L);for(let O=0;O<o;O++){let D=50*Math.pow(R/50,O/(o-1)),k=s[0]+U*D,F=s[1]+V*D,P=wi(k,F),z=I*o+O;c[z*3]=k,c[z*3+1]=Uh(k,F,P)-(P<22?.55:0),c[z*3+2]=F;let Y=g0(k,F,P);h[z*2]=1-.52*Y,h[z*2+1]=Y,f[z]=P>7?1:0}}for(let I=0;I<a;I++)for(let L=0;L<o-1;L++){let R=I*o+L,U=R+o;(f[R]||f[R+1]||f[U]||f[U+1])&&u.push(R,U,R+1,U,U+1,R+1)}n.add(La(new le(od(c,new Uint32Array(u),h),r)));let d=Ye.shore,m=Ye.n,v=[],p=0,g=(I,L)=>{let R=Es(I,L);return Math.hypot(I-dn.X[R.i],L-dn.Z[R.i])},_=[];for(let I=0;I<m;I++)_.push([d[I*2]/50,d[I*2+1]/50]);for(let I=0;I<m;I++){let L=_[I],R=_[(I+1)%m],U=Math.hypot(R[0]-L[0],R[1]-L[1]),V=g(L[0],L[1])<45?e?.55:.32:e?5:3.4;if(V>U)p+=U,p>=V&&(v.push(L),p=0);else for(let O=0;O<1;O+=V/U)v.push([L[0]+(R[0]-L[0])*O,L[1]+(R[1]-L[1])*O])}let y=v.length,M=[-1.5,-1.1,-.8,-.5,-.25,0,.25,.5,.8,1.15,1.5,1.9,2.4,3,3.7,4.5,5.5,6.8,8.4,10.5,13,16.5,21],S=M.length,b=new Float32Array((y+1)*S*3),x=new Float32Array((y+1)*S*2),T=[],C=v.map((I,L)=>{let R=0,U=0;for(let O of[3,9]){let D=v[(L+y-O)%y],k=v[(L+O)%y];R+=k[1]-D[1],U+=-(k[0]-D[0])}let V=Math.hypot(R,U);return[R/V,U/V]});{let I=C[0],L=v[0];if(wi(L[0]+I[0]*3,L[1]+I[1]*3)<0)for(let R of C)R[0]=-R[0],R[1]=-R[1]}for(let I=0;I<=y;I++){let L=v[I%y],R=C[I%y];for(let U=0;U<S;U++){let V=M[U],O=L[0]+R[0]*V,D=L[1]+R[1]*V,k=wi(O,D),F=I*S+U;b[F*3]=O,b[F*3+1]=Uh(O,D,k)+(U===0?-.3:0),b[F*3+2]=D;let P=g0(O,D,k);x[F*2]=1-.46*P,x[F*2+1]=P*.8}}for(let I=0;I<y;I++)for(let L=0;L<S-1;L++){let R=I*S+L,U=R+S;T.push(R,R+1,U,U,R+1,U+1)}let w=od(b,new Uint32Array(T),x);if(w.attributes.normal.array[1]<0){let I=w.index.array;for(let L=0;L<I.length;L+=3){let R=I[L];I[L]=I[L+1],I[L+1]=R}w.computeVertexNormals()}return n.add(La(new le(w,r))),n.userData.mat=r,n}function ad(i,t=4,e=.5){let n=new No(1,t*3),s=n.attributes.position,r=ld(i),a=[];for(let h=0;h<9;h++){let u=r()*6.283,f=r()*1.7-.8,d=Math.sqrt(Math.max(0,1-f*f));a.push([Math.cos(u)*d,f,Math.sin(u)*d,.52+.34*r()])}let o=.8+r()*.5,l=.62+r()*.35,c=.75+r()*.5;for(let h=0;h<s.count;h++){let u=s.getX(h),f=s.getY(h),d=s.getZ(h),m=1;for(let g of a){let _=u*g[0]+f*g[1]+d*g[2];_>g[3]&&(m=Math.min(m,1+(g[3]/_-1)*(e+.45)))}let v=il(u*1.7+i,d*1.7+f*2.1,3)-.5,p=il(u*6+f*5+i,d*6-f*4,3)-.5;m*=1+v*.3+p*.085,s.setXYZ(h,u*m*o,f*m*l,d*m*c)}return n.deleteAttribute("uv"),n.computeVertexNormals(),n}function T0(i,t=!1){let e=new hn,n=[1,2,3,4,5].map(y=>ad(y*13,t?3:4,y%2?.5:.35)),s=n.map(()=>[]),r=ld(5),a=[],o=t?[1,2,3,4,5].map(y=>ad(y*13,2,y%2?.5:.35)):null,l=t?[1,2,3,4,5].map(y=>ad(y*13,1,y%2?.5:.35)):null,c=n.map(()=>[]),h=n.map(()=>[]),u=new pe({uniforms:{tB:{value:i.B},tN:{value:i.N}},vertexShader:"varying vec3 vP; varying vec3 vN; centroid varying vec2 vA; varying float vH; void main(){ vec4 w = modelMatrix*instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*normal); vec3 c = (instanceMatrix*vec4(0.,0.,0.,1.)).xyz; vH = w.y; vA = vec2(1., 0.); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:qe+M0+"varying float vH; void main(){ float d = length(vP-cameraPosition); vec3 n = normalize(vN); float ao = mix(.62, 1., smoothstep(-.1, .9, vH))*(.72+.28*smoothstep(-.7, .6, n.y)); vec4 c = ground(vP, normalize(n+vec3(0., .10, 0.)), ao, 0., d); gl_FragColor = vec4(haze(c.rgb, d), 1.); }"}),f=(y,M,S,b=.3,x=null)=>{let T=wi(y,M),C=x??Math.max(0,Uh(y,M,T));(!t||S>=1.5?s:S>=.6?c:h)[Math.floor(r()*5)].push([y,C+S*(.35-b),M,S,r()*6.283,(r()-.5)*.35]),S>.3&&a.push([y,M,S*.86])},d=Ye.shore,m=Ye.n;for(let y=0;y<m;y++){let M=d[y*2]/50,S=d[y*2+1]/50;if(Math.abs(M+150)>60||Math.abs(S)>190){r()<.1&&f(M+(r()-.5)*6,S+(r()-.5)*6,.6+2.2*r()**2);continue}let b=il(S*.045,3.7,2);if(r()<.12+.75*Pa(.48,.66,b)){let x=1+Math.floor(r()*3*Pa(.45,.7,b));for(let T=0;T<x;T++){let C=r()*6.283,w=r()*2.6,I=M+Math.cos(C)*w-1.2,L=S+Math.sin(C)*w;wi(I,L)>-.6&&f(I,L,.16+1.25*r()**3.2,.22)}}}for(let[y,M,S,b]of[[-147,57,6.4,1.2],[-152,66,7.8,3.2],[-146.5,71,5.2,1],[-143.6,63.5,3.6,.5],[-155,53,5.6,2.6],[-150,79,5.4,1.6],[-160,61,8.6,5.4],[-142.5,76,2.6,.3],[-145,50.5,2.7,.4],[-158,74,7.2,4.6]])f(y,M,S,.22,b);let v=new ge,p=new Un,g=new li,_=(y,M,S=!0)=>M.forEach((b,x)=>{if(!b.length)return;let T=new Os(y[x],u,b.length);b.forEach((C,w)=>{g.set(C[5],C[4],C[5]*.7),p.setFromEuler(g),v.compose(new W(C[0],C[1],C[2]),p,new W(C[3],C[3],C[3])),T.setMatrixAt(w,v)}),T.frustumCulled=!1,e.add(S?La(T):T)});return _(n,s),t&&(_(o,c),_(l,h,!1)),e.userData.circ=a,e}function mb(i,t=21){let e=ld(i),n=()=>{let h=0;for(let u=0;u<6;u++)h+=e();return(h-3)*1.41},s=(h,u)=>h+(u-h)*e(),r=[],a=t*s(.118,.15),o=t*s(.035,.08),l=o,c=s(0,6.28);for(;l<t*.985;){let h=(l-o)/(t-o),u=h<.75?6:h<.92?5:4,f=a*(1-h)**.8*(.9+.1*Math.sin(h*21+i))*Math.min(1,.72+h*2.2)+.16;for(let d=0;d<u;d++)r.push([l+n()*.05,c+d*6.283/u+n()*.16,f*s(.74,1.14),-24+20*h+58*Math.max(0,h-.62)**1.15/.33+n()*5,n()*9,Math.floor(e()*3),h]);if(h<.9)for(let d=0;d<3;d++)r.push([l+s(.1,.3),s(0,6.28),f*s(.42,.72),-16+20*h+n()*8,n()*12,Math.floor(e()*3),h]);c+=.55+s(0,.5),l+=(.5-.24*h)*s(.85,1.15)*Math.sqrt(t/21)}return{B:r,H:t}}function v0(i,t=!1){let{B:e,H:n}=mb(i),s=[],r=[],a=[],o=[],l=(f,d,m,v,p,g,_,y,M,S)=>{let b=s.length/3;s.push(...f,...d,...m,...v),r.push(p,g,_,g,_,y,p,y),a.push(M,S,S,M),o.push(b,b+1,b+2,b,b+2,b+3)};for(let[f,d,m,v,p,g,_]of e){let y=v/Nh,M=p/Nh,S=[Math.cos(d)*Math.cos(y),Math.sin(y),Math.sin(d)*Math.cos(y)],b=[-Math.sin(d),0,Math.cos(d)],x=[b[1]*S[2]-b[2]*S[1],b[2]*S[0]-b[0]*S[2],b[0]*S[1]-b[1]*S[0]],T=x[1]<0?-1:1,C=b.map((z,Y)=>z*Math.cos(M)+x[Y]*T*Math.sin(M)),w=x.map((z,Y)=>z*T*Math.cos(M)-b[Y]*Math.sin(M)),I=(z,Y,st)=>[0,1,2].map(q=>(q===1?f:0)+(S[q]*z+C[q]*Y+w[q]*st)*m),L=g/3,R=1/3,U=z=>.05*0-.1*z**1.5+.2*Math.max(0,z-.62)**1.4,V=z=>-.3*Math.abs(z)**1.55,O=.5+.28*_,D=.92+.14*_,k=t?[-.02,.52,1.06]:[-.02,.34,.7,1.06],F=t?[-.54,0,.54]:[-.54,-.27,0,.27,.54],P=z=>O+(D-O)*Pa(.05,.8,z);for(let z=0;z<k.length-1;z++)for(let Y=0;Y<F.length-1;Y++){let st=k[z],q=k[z+1],H=F[Y],K=F[Y+1],ot=(st+.02)/1.08,it=(q+.02)/1.08,ut=(H+.54)/1.08,Lt=(K+.54)/1.08,gt=s.length/3;s.push(...I(st,H,U(Math.max(0,st))+V(H)),...I(q,H,U(q)+V(H)),...I(q,K,U(q)+V(K)),...I(st,K,U(Math.max(0,st))+V(K))),r.push(L+R*ot,.5*(1-ut),L+R*it,.5*(1-ut),L+R*it,.5*(1-Lt),L+R*ot,.5*(1-Lt)),a.push(P(st),P(q),P(q),P(st)),o.push(gt,gt+1,gt+2,gt,gt+2,gt+3)}l(I(-.02,0,-.4),I(1.06,0,-.4),I(1.06,0,.14),I(-.02,0,.14),L,.75,L+R,.5,O*.92,D*.95);for(let[z,Y]of _>.8||t?[[.5,.9]]:[[.34,1],[.66,.82]])l(I(z,-.54*Y,-.4*Y+U(z)),I(z,.54*Y,-.4*Y+U(z)),I(z,.54*Y,.14*Y+U(z)),I(z,-.54*Y,.14*Y+U(z)),L,1,L+R,.75,P(z)*.95,P(z)*.95)}let c=7;[0,.06,.2,.5,.8,1].forEach((f,d)=>{let m=(n*.0105+.05)*(1-f*.985)**.9*(d?1:1.35);for(let v=0;v<=c;v++){let p=v/c*6.283;s.push(Math.cos(p)*m,f*n*.99-(d?0:.6),Math.sin(p)*m),r.push(-1,-1),a.push(.55)}if(d)for(let v=0;v<c;v++){let p=(d-1)*(c+1)+v+(s.length/3-(d+1)*(c+1)),g=p+c+1;o.push(p,g,p+1,p+1,g,g+1)}});let u=new Ce;return u.setAttribute("position",new ee(new Float32Array(s),3)),u.setAttribute("uv",new ee(new Float32Array(r),2)),u.setAttribute("sh",new ee(new Float32Array(a),1)),u.setIndex(new ee(new Uint32Array(o),1)),u.userData.H=n,u}var x0=`uniform sampler2D t; varying vec2 vU; centroid varying float vS; varying vec3 vP;
vec4 leaf(){ if (vU.x < -.5) return vec4(vec3(.085,.062,.050)*amb(vec3(1.,.1,0.))*1.1*vS, 1.); vec4 c = texture2D(t, vU); float w = max(fwidth(c.a), .06); c.a = clamp((c.a-.42)/w+.5, 0., 1.); vec3 q = c.rgb*c.rgb; float sn = smoothstep(.10, .34, q.g); q *= mix(.60, .92, sn); return vec4(q*vS, c.a); }`;function E0(i,t,e,n,s=!1){let r=[21,34,55,89],a=r.map(D=>v0(D)),o=s?r.map(D=>v0(D,!0)):a,l=s?22:34,c=21,h=e.length/3,u=a.map(()=>[]),f=[],d=new ge,m=new Un,v=new W(0,1,0),p=(D,k)=>{let F=1e9;for(let P=0;P<dn.N;P+=8)F=Math.min(F,Math.hypot(D-dn.X[P],k-dn.Z[P]));return F};for(let D=0;D<h;D++){let k=e[D*3]/30-1e3,F=e[D*3+1]/30-1e3,P=e[D*3+2]/1e3,z=wi(k,F),Y=Uh(k,F,z)-.25,st=rd(D,3),q=Math.floor(rd(D,4)*4),H=p(k,F),K=[k,Y,F,P,st*6.283,q,.86+.26*rd(D,6)];H<l&&u[q].push(K),f.push([...K,H])}let g=new hn,_="attribute float sh; attribute float tint; varying vec2 vU; centroid varying float vS; varying vec3 vP; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh*tint; gl_Position = projectionMatrix*viewMatrix*w; }",y=new pe({side:ke,alphaToCoverage:!0,uniforms:{t:{value:t}},vertexShader:_,fragmentShader:qe+x0+"void main(){ vec4 c = leaf(); if (c.a < .02) discard; gl_FragColor = vec4(haze(c.rgb, length(vP-cameraPosition)), c.a); }"});u.forEach((D,k)=>{if(!D.length)return;let F=o[k].clone(),P=new Os(F,y,D.length),z=new Float32Array(D.length);D.forEach((Y,st)=>{m.setFromAxisAngle(v,Y[4]);let q=Y[3]/c;d.compose(new W(Y[0],Y[1],Y[2]),m,new W(q*1.06,q,q*1.06)),P.setMatrixAt(st,d),z[st]=Y[6]}),F.setAttribute("tint",new bn(z,1)),P.frustumCulled=!1,g.add(P)});let M=4,S=256,b=768,x=new nn(S*16,b,{type:sl.type,generateMipmaps:!0,minFilter:_n,samples:s?0:sl.msaa,anisotropy:4}),T=c*S/b,C=new Gs(-T/2,T/2,c*1,-0,-50,50),w=new Wi,I=new pe({side:ke,transparent:!0,depthWrite:!0,uniforms:{t:{value:t}},vertexShader:"attribute float sh; varying vec2 vU; centroid varying float vS; varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; vU = uv; vS = sh; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:qe+x0+"void main(){ vec4 c = leaf(); if (c.a < .5) discard; gl_FragColor = vec4(c.rgb, 1.); }"}),L=i.getRenderTarget(),R=i.autoClear,U=new Me;i.getClearColor(U);let V=i.getClearAlpha();i.setRenderTarget(x),i.setClearColor(0,0),i.autoClear=!1,x.scissorTest=!0,x.scissor.set(0,0,S*16,b),i.clear();for(let D=0;D<4;D++)for(let k=0;k<M;k++){let F=new le(a[D],I),P=Math.min(1,T/2/3.35);F.scale.set(1,1,1),F.rotation.y=k/M*6.283,w.add(F),C.left=-T/2,C.right=T/2,C.updateProjectionMatrix(),x.viewport.set((D*M+k)*S,0,S,b),x.scissor.set((D*M+k)*S,0,S,b),i.setRenderTarget(x),i.render(w,C),w.remove(F)}for(let D of a)D.dispose();I.dispose(),x.scissorTest=!1,x.viewport.set(0,0,S*16,b),i.setRenderTarget(L),i.autoClear=R,i.setClearColor(U,V);let O=(D,k)=>{let F=new Ti,P=new Float32Array(D.length*4),z=new Float32Array(D.length*3);F.setAttribute("position",new ee(new Float32Array([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0]),3)),F.setIndex([0,1,2,0,2,3]),D.forEach((q,H)=>{P.set([q[0],q[1],q[2],q[3]],H*4),z.set([q[5],q[4],q[6]],H*3)}),F.setAttribute("a",new bn(P,4)),F.setAttribute("b",new bn(z,3)),F.instanceCount=D.length;let Y=new pe({alphaToCoverage:!0,side:ke,uniforms:{t:{value:x.texture}},vertexShader:`attribute vec4 a; attribute vec3 b; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec3 c = a.xyz; vec2 d = normalize(cameraPosition.xz-c.xz); vec3 r = vec3(d.y, 0., -d.x); vec3 p = c + r*position.x*a.w*${(S/b*1.06).toFixed(4)} + vec3(0., position.y*a.w, 0.); float an = atan(d.x, d.y)+b.y; float k = mod(floor(an/6.2831853*4.+.5), 4.); vU = vec2((b.x*4.+k+position.x+.5)/16., position.y); vP = p; vT = b.z; vK = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:qe+"uniform sampler2D t; varying vec2 vU; varying vec3 vP; varying float vT; varying float vK; void main(){ vec4 c = texture2D(t, vU); if (c.a < .10) discard; vec3 q = c.rgb/c.a*vT*mix(.72, 1.06, smoothstep(0., .75, vK)); float w = max(fwidth(c.a), .08); float al = clamp((c.a-.38)/w+.5, 0., 1.); if (al < .02) discard; gl_FragColor = vec4(haze(q, length(vP-cameraPosition)), al); }"}),st=new le(F,Y);return st.frustumCulled=!1,st.layers.set(k),st};return g.add(O(f.filter(D=>D[7]>=l),rl)),g.add(O(f,mn)),g.userData={near:u.reduce((D,k)=>D+k.length,0),far:f.length,rt:x},g}function w0(i,t=!1){let e=[-1.05,-.72,-.46,-.26,-.1,.04,.2,.4,.65,.95,1.4],n=Math.round(tn/(t?.4:.22)),s=e.length,r=new Float32Array((n+1)*s*2*3),a=new Float32Array((n+1)*s*2*2),o=[];for(let u of[0,1])for(let f=0;f<=n;f++){let d=f/n*tn;for(let m=0;m<s;m++){let v=e[m],p=(u?1:-1)*(4.6+.45+v),g=me(d,p),_=Qo(d,p),y=(u*(n+1)+f)*s+m,M=wi(g.x,g.z),S=Aa(g.x,g.z);r[y*3]=g.x,r[y*3+1]=_+(_>.012?(m0(g.x*5,g.z*5)-.4)*.034+(m0(g.x*13,g.z*13)-.5)*.016:-.02)-(S>_?.12:0)+(m===0||m===s-1?-.03:0),r[y*3+2]=g.z,a[y*2]=.93}}for(let u of[0,1])for(let f=0;f<n;f++)for(let d=0;d<s-1;d++){let m=(u*(n+1)+f)*s+d,v=m+s;r[m*3+1]<-.015&&r[m*3+4]<-.015&&r[v*3+1]<-.015&&r[v*3+4]<-.015||(u?o.push(m,v,m+1,v,v+1,m+1):o.push(m,m+1,v,v,m+1,v+1))}let l=od(r,new Uint32Array(o),a),c=l.attributes.normal.array,h=0;for(let u=1;u<c.length;u+=3)h+=c[u];if(h<0){let u=l.index.array;for(let f=0;f<u.length;f+=3){let d=u[f];u[f]=u[f+1],u[f+1]=d}l.computeVertexNormals()}return La(new le(l,b0(i)))}var{hash:cd,noise:A0,fbm:Xw,rng:Fh,smooth:qw,clamp:Yw}=pn;var hd=`
uniform sampler2D uRefl, uReflZ; uniform mat4 uReflM; uniform vec4 uReflK; uniform vec2 uReflS;   // K: yak\u0131n, uzak, 1/(2 tan(g\xF6r\xFC\u015F/2)), en/boy
vec3 mirror(vec3 p, vec2 sl, float rough, vec3 V, float dist){
  vec4 q = uReflM*vec4(p, 1.); vec2 uv = q.xy/q.w; vec2 vd = normalize(V.xz+1e-5), rd = vec2(vd.y, -vd.x);
  float dz = textureLod(uReflZ, clamp(uv, .002, .998), 0.).r; float zr = uReflK.x*uReflK.y/(uReflK.y-dz*(uReflK.y-uReflK.x));
  float k = dz >= .99999 ? 1. : clamp(1.-q.w/max(zr, 1e-3), 0., 1.);                    // yans\u0131yan cisim y\xFCzeye de\u011Fiyorsa 0
  uv = clamp(uv+vec2(-2.*V.y*dot(sl, rd)/uReflK.w, 2.*dot(sl, vd))*uReflK.z*k, .002, .998);
  float sp = rough*k*uReflK.z*1.6; float lod = log2(max(1., sp*uReflS.y*.73)); vec3 c = vec3(0.); float w = 0.;
  for (int i = -3; i <= 3; i++){ float f = float(i)/3.; float g = exp(-f*f*2.2); c += textureLod(uRefl, clamp(uv+vec2(f*sp*.35*(mod(float(i), 2.)*2.-1.), f*sp*2.2), .002, .998), lod).rgb*g; w += g; }
  return c/w;
}
float fresnel(float c, float rough){ float f = pow(1.-c, 5.); return .020+(max(1.-rough, .02)-.02)*f; }
`,ud=`
uniform highp sampler2DArray uGolge; uniform vec4 uCarA[4]; uniform vec4 uCarB[4]; uniform int uCars;   // A: x,z,y\xFCkseklik,g\xFC\xE7  B: ileri x,z, g\xF6lge katman\u0131
float carShade(vec2 p){ float s = 1.; for (int i = 0; i < 4; i++){ if (i >= uCars) break; vec4 a = uCarA[i], b = uCarB[i]; vec2 d = p-a.xy; if (dot(d, d) > 1.6) continue; vec2 l = vec2(dot(d, vec2(b.y, -b.x)), dot(d, b.xy)); float h = max(a.z, 0.);
    vec2 q = l/(vec2(.84, 1.04)*(1.+h*1.5)), k = smoothstep(.5, .40, abs(q)); float S = textureLod(uGolge, vec3(q+.5, b.z), clamp(log2(1.+h*34.), 0., 4.5)).r; s *= mix(1., .07+.93*mix(S, S*S, .55), k.x*k.y*a.w*exp(-h*1.7)); } return s; }`;function I0(i,t){let e=new da([[-1400,-1400],[1400,-1400],[1400,1400],[-1400,1400]].map(o=>new Rt(o[0],-o[1])));e.holes.push(new gr(Ts.map(o=>new Rt(o[0],-o[1]))));let n=new Uo(e);n.rotateX(-Math.PI/2);let s=new pe({uniforms:{...t,tA:{value:i.A},tB:{value:i.B},tN:{value:i.N},tBed:{value:i.bed},tMap:{value:i.map},uMap:{value:new oe(Qi.x0,Qi.z0,Qi.w,Qi.h)},uStart:{value:new oe}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:qe+hd+ud+`
uniform sampler2D tA, tB, tN, tBed, tMap; uniform vec4 uMap, uStart; varying vec3 vP;
float sdL(vec2 p, float tile, float fw){ return (textureLod(tA, p/tile, log2(max(fw/tile*1024., 1.))).r-.5)*.11*tile; }
void main(){
  vec2 p = vP.xz; vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 V = Vv/dist; float ct = max(V.y, .001);
  vec2 fwv = fwidth(p); float fw = max(fwv.x, fwv.y), fm = min(fwv.x, fwv.y), lodB = log2(max(fw*1024., 1.));
  vec2 uv = (p-uMap.xy)/uMap.zw; vec4 m = texture2D(tMap, clamp(uv, .002, .998)); vec2 oe = abs(uv-.5); float outm = smoothstep(.47, .5, max(oe.x, oe.y));
  float c1 = texture2D(tB, p*.011+.37).r, c2 = texture2D(tB, p*.067).r; vec3 b3 = texture2D(tB, p*.42).rgb; vec3 b4 = texture2D(tB, p*1.9).rgb;
  float fo = smoothstep(.575, .685, c1+.35*(c2-.5)); float frM = mix(m.r, fo*.8, outm), snM = mix(m.g, smoothstep(.66, .73, c1)*.6, outm); float depth = mix(m.b*12., 12., outm), wear = m.a*(1.-outm);
  float fn = (b3.r-.5)*.34+(b4.g-.5)*.14; float frost = smoothstep(.38, .64, frM+fn), snow = smoothstep(.40, .62, snM+fn*1.1), rim = smoothstep(.12, .40, frM+fn)*(1.-frost);
  vec2 n1 = texture2D(tN, p*.085).rg-.5, n2 = texture2D(tN, p*.55).rg-.5, n3 = texture2D(tN, p*3.1).rg-.5; float nr = exp(-dist*.09);
  vec2 sl = n1*.020+n2*.016*mix(.45, 1.8, frost)+n3*.035*frost*nr; float shade = carShade(p);
  float reg = smoothstep(.40, .60, texture2D(tB, p*.021+.7).r), stA = smoothstep(.36, .56, texture2D(tB, p*.031+.21).r), stB = smoothstep(.50, .68, texture2D(tB, p*.053+.57).r);

  // --- buzun i\xE7i: k\u0131r\u0131lan \u0131\u015F\u0131n boyunca \xE7atlak perdeleri ve kabarc\u0131klar
  vec3 Tn = refract(-V, normalize(vec3(-sl.x, 1., -sl.y)), .763); vec2 par = Tn.xz/max(-Tn.y, .3); vec4 acc = vec4(0.); float det = exp(-dist*.16);
  if (det > .03 && frost < .97 && snow < .97){
    const float H = .30; mat2 rot = mat2(.77, .64, -.64, .77); vec2 q0 = p; float s0 = sdL(q0, 7., fw), u0 = sdL(rot*q0, 2.7, fw), z0 = 0.;
    for (int i = 1; i <= 6; i++){
      float z1 = H*pow(float(i)/6., 1.35); vec2 q1 = p+par*z1+n1*.5*z1; float s1 = sdL(q1, 7., fw), u1 = sdL(rot*q1, 2.7, fw);
      if (s0*s1 < 0. && abs(s0-s1) < .45){ float t = s0/(s0-s1), z = mix(z0, z1, t); vec2 qc = mix(q0, q1, t); float g = textureLod(tB, vec2(qc.x*.9+qc.y*.75, z*2.2+.13), lodB).r, g2 = textureLod(tB, vec2(qc.x*2.3-qc.y*1.9, z*9.), lodB+1.).g;
        float a = clamp(stA*(.20+.95*smoothstep(.40, .70, g)*(.5+g2))*exp(-z*5.5), 0., .92); acc += (1.-acc.a)*vec4(mix(vec3(.80,.92,1.), vec3(.42,.72,.80), z/H)*a, a); }
      if (u0*u1 < 0. && abs(u0-u1) < .20){ float t = u0/(u0-u1), z = mix(z0, z1, t); vec2 qc = mix(q0, q1, t); float g = textureLod(tB, qc*1.7+z*3., lodB+.8).r; float a = stB*(.10+.5*smoothstep(.42, .7, g))*exp(-z*9.); acc += (1.-acc.a)*vec4(vec3(.72,.88,.96)*a, a); }
      float bz = z1*.62+.012; vec2 qb = p+par*bz; float bub = textureLod(tA, qb/2.6, log2(max(fw/2.6*1024., 1.))).g, th = .16+.09*float(i)+.25*(1.-reg); float d = smoothstep(th, th+.10, bub), ring = d*(1.-.45*smoothstep(th+.12, th+.42, bub)); float ab = ring*.62*exp(-bz*4.5)*smoothstep(.30, .62, reg+.15); acc += (1.-acc.a)*vec4(vec3(.74,.87,.96)*ab, ab);
      q0 = q1; s0 = s1; u0 = u1; z0 = z1;
    }
    acc *= smoothstep(.03, .12, det);
  }
  // g\xF6l dibi ve derinlik rengi
  vec2 pb = p+par*(depth+.05); float path = depth*(1.+.55/max(-Tn.y, .35)); vec3 bed = texture2D(tBed, pb/3.2).rgb; bed = bed*bed*(.55+.9*texture2D(tB, pb*.06).r); vec3 deep = vec3(.0062,.0330,.0400)*(.8+.5*c1);
  vec3 body = bed*AMB_UP*.62*exp(-path*vec3(.62,.215,.20))+deep*(1.-exp(-path*.42)); body += vec3(.012,.030,.036)*smoothstep(.45, .75, c2)*.55; body *= mix(.55, 1., shade);
  body = mix(body, acc.rgb/max(acc.a, .001)*AMB_UP*.72*mix(.6, 1., shade), acc.a);
  // y\xFCzey \xE7izgileri: ana \xE7atlaklar\u0131n a\u011Fz\u0131, eski \xE7izikler
  float sA = abs((texture2D(tA, p/7.).r-.5)*.77), wA = .0035+.004*c2; float l1 = (1.-smoothstep(wA, wA+fw*1.1, sA))*min(1., wA/max(fm*.8, 1e-4))*stA*exp(-dist*.045);
  float scr = texture2D(tA, p/2.9).b*smoothstep(.35, .7, c2+.25*wear)+texture2D(tA, p.yx/1.7+.3).b*wear*.8; scr *= exp(-dist*.13);
  float white = clamp(l1*.8+scr*.22*(.4+wear), 0., 1.);
  // buzlu beyaz y\xFCzey
  float gr = b3.g*.55+b4.g*.45; vec3 fr = vec3(.262,.322,.342)*(.66+.72*gr)*(.86+.34*c2); fr += b4.b*.34*nr+b3.b*.12*frost; fr += vec3(.05)*smoothstep(.5, .8, b3.r); fr += white*.22;
  float fa = clamp(frost*(.90+.10*gr)+rim*(.16+.5*b4.b*nr), 0., 1.); vec3 dif = fr*AMB_UP*1.06*shade;
  vec3 col = mix(body, dif, fa); col = mix(col, vec3(.70,.78,.84)*AMB_UP*shade, white*.62*(1.-fa));
  // ba\u015Flang\u0131\xE7 \xE7izgisi: buzun i\xE7inde boyal\u0131 dama
  vec2 ls = vec2(dot(p-uStart.xy, uStart.zw), dot(p-uStart.xy, vec2(-uStart.w, uStart.z)));
  if (abs(ls.x) < .5 && abs(ls.y) < 4.6){ vec2 g2 = ls/.25, cc = floor(g2), e = abs(fract(g2)-.5); float k = mod(cc.x+cc.y, 2.), aa = 1.-smoothstep(.5-min(fw*5., .45), .5, max(e.x, e.y)); float w = (.80+.2*gr)*(1.-smoothstep(.46, .5, abs(ls.x)));
    col = mix(col, (k > .5 ? vec3(.80,.84,.88) : vec3(.018,.024,.034))*AMB_UP*shade, w*.86*mix(.5, 1., aa)); fa = max(fa, .35*w); }
  // yans\u0131ma
  float rough = mix(.0022+.0045*c2*c2+.010*rim, .085+.05*gr, fa); vec3 R = mirror(vP, sl, rough, V, dist); float F = fresnel(ct, mix(.02, .70, fa)); F *= mix(1., .82, fa)*mix(.80, 1., shade);
  col = col*(1.-F)+R*F;
  // ince kar
  float sh2 = texture2D(tN, p*.9).b; vec3 sn = vec3(.86,.875,.90)*amb(normalize(vec3(-(n2.x+n3.x*.7)*.8, 1., -(n2.y+n3.y*.7)*.8)))*(.90+.16*sh2)*mix(.35, 1., shade); float sa = snow*(.90+.1*gr); col = mix(col, sn, sa);
  float hs = h12(floor(p*190.)); col += step(.9965, hs)*exp(-dist*.5)*pow(max(0., sin(dot(V, vec3(41., 23., 37.))*9.+hs*40.)), 12.)*vec3(.9,1.,1.2)*.22*max(fa, sa);
  gl_FragColor = vec4(haze(col, dist), 1.);
}`}),r=new le(n,s);r.frustumCulled=!1;let a=me(yn);return s.uniforms.uStart.value.set(a.x,a.z,a.tx,a.tz),r}function P0(i,t){let e=Ih,n=new Ms(e[2]-e[0]+1,e[3]-e[1]+1);n.rotateX(-Math.PI/2),n.translate((e[0]+e[2])/2,Pn,(e[1]+e[3])/2);let s=new pe({uniforms:{...t,tN:{value:i.N},tB:{value:i.B},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new oe(0,0,-99,0))}},vertexShader:"varying vec3 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.); vP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:qe+hd+ud+L0+"varying vec3 vP; void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 c = water(vP, Vv/dist, dist); gl_FragColor = vec4(haze(c, dist), 1.); }"}),r=new le(n,s);return r.renderOrder=1,r}var L0=`
uniform sampler2D tN, tB; uniform float uT; uniform vec4 uRing[6];
vec2 waves(vec2 p){ vec2 a = texture2D(tN, p*.21+uT*vec2(.013,.007)).rg+texture2D(tN, p*.34-uT*vec2(.009,.015)).rg-1.; vec2 b = texture2D(tN, p*1.3+uT*vec2(-.03,.024)).rg-.5; vec2 s = a*.030+b*.018;
  for (int i = 0; i < 6; i++){ vec4 r = uRing[i]; float t = uT-r.z; if (t < 0. || t > 3.5) continue; vec2 d = p-r.xy; float l = length(d)+1e-3, e = l-t*1.15; s += d/l*sin(e*22.)*exp(-e*e*9.)*r.w*exp(-t*1.1)*.22; } return s; }
vec3 water(vec3 p, vec3 V, float dist){ vec2 s = waves(p.xz); vec3 n = normalize(vec3(-s.x, 1., -s.y)); float ct = max(dot(n, V), .02); float F = .022+.978*pow(1.-ct, 5.); vec3 R = mirror(p, s, .010, V, dist); float c = texture2D(tB, p.xz*.09).r; vec3 body = mix(vec3(.0042,.0165,.0210), vec3(.010,.036,.042), c); return body*(1.-F)+R*F*mix(.72, 1., carShade(p.xz)); }`;function D0(i,t){let e=[],n=[],s=[],r=[],a=ei.length;ei.forEach((m,v)=>{let p=m.P,g=p.length,_=e.length/3,y=0;for(let T=0;T<g;T++){let C=p[T],w=p[(T+1)%g];y+=C[0]*w[1]-w[0]*C[1]}let M=y>0?p.slice().reverse():p,S=[];for(let T=0;T<g;T++){let C=M[T],w=M[(T+1)%g],I=Math.hypot(w[0]-C[0],w[1]-C[1]),L=Math.max(1,Math.round(I/.13));for(let R=0;R<L;R++){let U=R/L,V=C[0]+(w[0]-C[0])*U,O=C[1]+(w[1]-C[1])*U,D=R?(cd(v*97+T*13,R)-.75)*.05:-.012,k=(w[1]-C[1])/I,F=-(w[0]-C[0])/I;S.push([V+k*D*-1,O+F*D*-1])}}let b=S.length,x=(T,C,w,I,L)=>{for(let R=0;R<b;R++){let U=S[R],V=Math.hypot(U[0],U[1]),O=Math.max(.2,1-w/V)*T;e.push(U[0]*O,C-(L===1?cd(v*31+R,5)*.006:0),U[1]*O),n.push(U[0]/V*I[0],I[1],U[1]/V*I[0]),s.push(v,L)}};e.push(0,0,0),n.push(0,1,0),s.push(v,0),x(1,0,.1,[0,1],0),x(1,-.001,.032,[.12,.99],.35),x(1,-.011,.006,[.75,.66],1),x(1,-.03,0,[1,.1],1),x(.965,-Wf,0,[.9,-.4],1);for(let T=0;T<b;T++){let C=(T+1)%b;r.push(_,_+1+C,_+1+T);for(let w=0;w<4;w++){let I=_+1+w*b,L=I+b;r.push(I+T,I+C,L+T,L+T,I+C,L+C)}}});let o=new Ce;o.setAttribute("position",new ee(new Float32Array(e),3)),o.setAttribute("normal",new ee(new Float32Array(n),3)),o.setAttribute("a",new ee(new Float32Array(s),2)),o.setIndex(new ee(new Uint32Array(r),1));let l=new Float32Array(a*2*4),c=new ci(l,2,a,kn,Fn);c.minFilter=c.magFilter=Fe,c.needsUpdate=!0;let h=m=>new pe({side:ke,uniforms:{...t,tN:{value:i.N},tB:{value:i.B},tS:{value:c},uT:{value:0},uRing:{value:[0,1,2,3,4,5].map(()=>new oe(0,0,-99,0))}},vertexShader:"attribute vec2 a; uniform sampler2D tS; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; void main(){ int i = int(a.x+.5); vec4 s = texelFetch(tS, ivec2(0, i), 0), c = texelFetch(tS, ivec2(1, i), 0); vec3 p = position; vec3 w = vec3(c.x+p.x, s.x+p.y+s.y*p.x+s.z*p.z, c.y+p.z); vP = w; vN = normalize(normal+vec3(-s.y, 0., -s.z)*normal.y); vL = p; vE = a.y; vI = a.x; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }",fragmentShader:qe+(m?`#define YANSIMA
uniform sampler2D tN, tB;
`:hd+ud+L0)+`varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vE; varying float vI; uniform mat4 viewMatrix2, projMatrix2;
void main(){ vec3 Vv = cameraPosition-vP; float dist = length(Vv); vec3 V = Vv/dist, n = normalize(vN); vec2 q = vL.xz+vec2(vI*1.37, vI*.71); vec3 b = texture2D(tB, q*.42).rgb, b2 = texture2D(tB, q*1.9).rgb; vec3 h = texture2D(tN, q*1.1).rgb; float r = fract(vI*.6180339);
  float dust = smoothstep(.36, .62, b.r+(r-.5)*.34+(b2.g-.5)*.22); vec3 fr = vec3(.40,.465,.51)*(.72+.6*b2.g)+b2.b*.25, sn = vec3(.86,.875,.90)*(.93+.12*h.b); vec3 top = mix(fr, sn, dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.38*(1.-vE));
  float wet = smoothstep(.018, -.002, vP.y-(${Pn.toFixed(3)})); vec3 side = mix(vec3(.24,.42,.47), vec3(.50,.66,.70), smoothstep(-.06, -.006, vL.y))*(.75+.5*b2.r); vec3 alb = mix(top, side, smoothstep(.45, .95, vE)); alb = mix(alb, alb*vec3(.42,.52,.56), wet*.85);
  vec3 c = alb*amb(nn); c += vec3(.010,.034,.040)*smoothstep(.4, 1., vE);
#ifdef YANSIMA
  if (vP.y < ${Pn.toFixed(3)}) discard; gl_FragColor = vec4(haze(c, dist), 1.);
#else
  c *= mix(.30, 1., carShade(vP.xz)); float ct = max(dot(n, V), .02); float F = fresnel(ct, mix(.55, .12, wet))*mix(1.-dust*.9, 1., wet)*(1.-.6*smoothstep(.4, 1., vE)); c = mix(c, mirror(vP, (h.rg-.5)*.05, mix(.10, .02, wet), V, dist), F);
  gl_FragDepth = gl_FragCoord.z; float wy = ${Pn.toFixed(3)};
  if (vP.y < wy){ float k = (cameraPosition.y-wy)/max(cameraPosition.y-vP.y, 1e-4); vec3 pw = cameraPosition+(vP-cameraPosition)*k; float path = length(vP-pw); vec3 W = water(pw, V, dist); vec2 s = waves(pw.xz); float cw = max(dot(normalize(vec3(-s.x, 1., -s.y)), V), .02), Fw = .022+.978*pow(1.-cw, 5.); vec3 inn = c*exp(-path*vec3(9., 4.2, 3.6)); c = W+inn*(1.-Fw); vec4 cp = projectionMatrix*viewMatrix*vec4(mix(pw, cameraPosition, .0006), 1.); gl_FragDepth = cp.z/cp.w*.5+.5; }
  gl_FragColor = vec4(haze(c, dist), 1.);
#endif
}`.replace("uniform mat4 viewMatrix2, projMatrix2;","uniform mat4 projectionMatrix;")}),u=new hn,f=new le(o,h(!1)),d=new le(o,h(!0));return f.renderOrder=2,f.layers.set(rl),d.layers.set(mn),f.frustumCulled=d.frustumCulled=!1,u.add(f,d),u.userData.update=(m,v,p)=>{for(let g=0;g<a;g++){let _=m[g],y=ei[g],M=g*8;l[M]=_.y,l[M+1]=_.sx,l[M+2]=_.sz,l[M+3]=_.sink,l[M+4]=y.x+_.dx,l[M+5]=y.z+_.dz}c.needsUpdate=!0,f.material.uniforms.uT.value=v,p&&(f.material.uniforms.uRing.value=p)},u}function N0(){let i=Ts,t=[],e=[],n=[],s=i.length,r=0;for(let c=0;c<s;c++){let h=i[c],u=i[(c+1)%s];r+=h[0]*u[1]-u[0]*h[1]}for(let c=0;c<=s;c++){let h=i[c%s],u=i[(c+1)%s],f=i[(c+s-1)%s],d=u[1]-f[1],m=-(u[0]-f[0]),v=Math.hypot(d,m)*Math.sign(r);d/=v,m/=v;for(let[p,g]of[[.001,.05],[-.006,0],[-.05,0],[-.22,.02]])t.push(h[0]+d*g,p,h[1]+m*g),e.push(-d,p>0?1.5:.15,-m)}for(let c=0;c<s;c++)for(let h=0;h<3;h++){let u=c*4+h,f=u+4;n.push(u,f,u+1,u+1,f,f+1)}let a=new Ce;a.setAttribute("position",new ee(new Float32Array(t),3)),a.setAttribute("normal",new ee(new Float32Array(e),3)),a.setIndex(n);let o=new pe({side:ke,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-2,vertexShader:"varying vec3 vP; varying vec3 vN; void main(){ vP = position; vN = normal; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:qe+"varying vec3 vP; varying vec3 vN; void main(){ float k = smoothstep(-.10, .0, vP.y); vec3 a = mix(vec3(.10,.26,.30), vec3(.52,.66,.70), k)*(.8+.4*h12(floor(vP.xz*22.))); vec3 c = a*amb(normalize(vN)); gl_FragColor = vec4(haze(c, length(vP-cameraPosition)), 1.); }"}),l=new le(a,o);return l.layers.enable(mn),l}var R0=`
uniform sampler2D tB, tN; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK;
vec3 block(vec3 p, vec3 l, vec3 n, float k, vec3 V, float ao){ vec3 b = texture2D(tB, l.xz*.9+l.y*.6+k*3.1).rgb, h = texture2D(tN, l.xz*1.6+l.y*1.1+k).rgb; vec3 nn = normalize(n+(h.rgb-.5)*vec3(.5,.2,.5)); float up = smoothstep(.45, .85, nn.y+(b.r-.5)*.8);
  vec3 ice = mix(vec3(.15,.33,.38), vec3(.46,.62,.68), smoothstep(.35, .68, b.r))*(.8+.5*b.g); ice += b.b*.25; float fr = pow(1.-max(dot(nn, V), 0.), 3.); vec3 c = mix(ice, vec3(.86,.875,.90)*(.93+.1*h.b), up)*amb(nn)*ao; c += (1.-up)*vec3(.006,.030,.036); c = mix(c, amb(reflect(-V, nn))*1.05, fr*.42*(1.-up*.8)); return c; }`;function U0(i){let t=new hn,e={tB:{value:i.B},tN:{value:i.N},uMirror:ts},n=new pe({side:ke,uniforms:e,vertexShader:"attribute float e; varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; varying float vE; void main(){ vP = position; vN = normal; vL = position; vK = 0.; vE = e; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:qe+R0+`uniform float uMirror; varying float vE; void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d, n = normalize(vN); if (n.y < 0.) n = -n; vec3 c;
      if (vE > .5){ vec3 b = texture2D(tB, vP.xz*.42).rgb, b2 = texture2D(tB, vP.xz*1.9).rgb, h = texture2D(tN, vP.xz*.9).rgb; float s = texture2D(tB, vP.xz*.13+.2).r; float dust = smoothstep(.52, .66, s+(b.r-.5)*.6); vec3 fr = vec3(.36,.43,.47)*(.62+.8*b2.g)+b2.b*.3; vec3 a = mix(fr, vec3(.86,.875,.90), dust); vec3 nn = normalize(n+vec3(h.r-.5, 0., h.g-.5)*.35); c = a*amb(nn); float F = .02+.42*pow(1.-max(dot(n, V), 0.), 4.); c = mix(c, skyCol(reflect(-V, n))*.62, F*(1.-dust)); }
      else c = block(vP, vP, n, 0., V, mix(.5, 1., smoothstep(-.02, .22, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }`}),s=d=>{let p=[],g=[],_=[],y=d.ramp||d.w,M=d.len,S=(D,k)=>{let F=A0(D*6+d.s,k*5)-.5;return b(d.s-M+D,d.d+k)},b=(D,k)=>me(D,k),x=(D,k)=>(A0(D*3.1+k,k*7.7)-.5)*.22,T=[],C=[];for(let D=0;D<=22;D++)for(let k=0;k<=22;k++){let F=k/22,P=D/22-.5,z=F*M,Y=P*y*.985;k===22&&(z+=x(P*5,1)*.5-.02),D===0&&(Y+=Math.abs(x(F*6,3))*.5),D===22&&(Y-=Math.abs(x(F*6,5))*.5);let st=Ea(d.s-M+Math.min(z,M-.002),d.d+Y),q=st?st.h:0,H=b(d.s-M+z,d.d+Y);p.push(H.x,q+.002,H.z),g.push(1)}for(let D=0;D<22;D++)for(let k=0;k<22;k++){let F=D*23+k,P=F+22+1;_.push(F,F+1,P,P,F+1,P+1)}let w=[];for(let D=0;D<=22;D++)w.push(D);for(let D=1;D<=22;D++)w.push(D*23+22);for(let D=21;D>=0;D--)w.push(506+D);for(let D=21;D>0;D--)w.push(D*23);let I=p.length/3,L=[0,0];for(let D of w)L[0]+=p[D*3]/w.length,L[1]+=p[D*3+2]/w.length;for(let D of w){let k=p[D*3],F=p[D*3+1],P=p[D*3+2];p.push(k,F,P,L[0]+(k-L[0])*.985,Math.max(-.02,F-.1-.03*cd(D,2)),L[1]+(P-L[1])*.985,L[0]+(k-L[0])*.9,-.02,L[1]+(P-L[1])*.9),g.push(0,0,0)}let R=w.length;for(let D=0;D<R;D++){let k=I+D*3,F=I+(D+1)%R*3;_.push(k,k+1,F,F,k+1,F+1,k+1,k+2,F+1,F+1,k+2,F+2)}let U=new Ce;if(U.setAttribute("position",new ee(new Float32Array(p),3)),U.setAttribute("e",new ee(new Float32Array(g),1)),U.setIndex(_),U.computeVertexNormals(),U.attributes.normal.array[370]<0){let D=U.index.array;for(let k=0;k<D.length;k+=3){let F=D[k];D[k]=D[k+1],D[k+1]=F}U.computeVertexNormals()}let O=new le(U,n);O.layers.enable(mn),t.add(O)};s(Be),s(sn);let r=[1,2,3].map(d=>{let m=Fh(d*17),v=[];for(let p=0;p<9;p++)v.push(new W((m()-.5)*1.1,(m()-.5)*.62,(m()-.5)*.95));for(let[p,g,_]of[[-.5,-.3,-.42],[.5,-.3,-.42],[.5,-.3,.42],[-.5,-.3,.42],[-.46,.3,-.4],[.44,.27,-.38],[.48,.3,.36],[-.42,.24,.4]])v.push(new W(p+(m()-.5)*.22,g+(m()-.5)*.1,_+(m()-.5)*.22));return vb(v)}),a=r.map(()=>[]),o=Fh(23),l=(d,m,v,p,g=.6)=>{let _=me(d,m);a[Math.floor(o()*3)].push([_.x,v,_.z,p*(.7+.6*o()),p*(.55+.5*o()),p*(.7+.6*o()),(o()-.5)*g*2,o()*6.283,(o()-.5)*g*2])};for(let d=0;d<330;d++){let m=(o()-.5)*9,v=Be.s+(o()-.5)*.95-.35-.3*Math.sin(m*1.7),p=Ea(v,m);p&&p.k===2&&p.h>.02&&l(v,m,p.h*(.35+.55*o()),.09+.17*o()**2)}for(let d of[Be,sn]){let m=d.ramp||d.w,v=d===Be?.36:.2;for(let p=0;p<(d===Be?95:46);p++){let g=d.d+(o()-.5)*m*.98;l(d.s+.08+.42*o()**1.5,g,.02+v*.42*o(),.08+v*.42*o())}for(let p=0;p<34;p++){let g=o()*d.len,_=o()<.5?-1:1;l(d.s-d.len+g,d.d+_*(m/2+.02+.14*o()),.01+.1*g*o(),.05+.05*g)}}for(let d=0;d<60;d++){let m=Be.s+(o()-.5)*5,v=(o()-.5)*9.4;l(m,v,.008,.02+.035*o(),1.5)}let c=new pe({uniforms:e,vertexShader:"varying vec3 vP; varying vec3 vN; varying vec3 vL; varying float vK; void main(){ vec4 w = instanceMatrix*vec4(position, 1.); vP = w.xyz; mat3 m = mat3(instanceMatrix); vN = normalize(m*(normal/vec3(dot(m[0], m[0]), dot(m[1], m[1]), dot(m[2], m[2])))); vL = position; vK = fract(instanceMatrix[3].x*7.31); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:qe+R0+"void main(){ float d = length(vP-cameraPosition); vec3 V = (cameraPosition-vP)/d; vec3 c = block(vP, vL*.35, normalize(vN), vK, V, mix(.50, 1., smoothstep(-.02, .20, vP.y))); gl_FragColor = vec4(haze(c, d), 1.); }"}),h=new ge,u=new Un,f=new li;return a.forEach((d,m)=>{let v=new Os(r[m],c,d.length);d.forEach((p,g)=>{f.set(p[6],p[7],p[8]),u.setFromEuler(f),h.compose(new W(p[0],p[1],p[2]),u,new W(p[3],p[4],p[5])),v.setMatrixAt(g,h)}),v.frustumCulled=!1,v.layers.enable(mn),t.add(v)}),t}function vb(i){let t=i.length,e=[],n=new W,s=new W,r=new W;for(let o=0;o<t;o++)for(let l=0;l<t;l++)for(let c=0;c<t;c++){if(o===l||l===c||o===c||o>l||o>c||(n.subVectors(i[l],i[o]),s.subVectors(i[c],i[o]),r.crossVectors(n,s),r.lengthSq()<1e-8))continue;let h=!0;for(let u=0;u<t&&h;u++)u!==o&&u!==l&&u!==c&&n.subVectors(i[u],i[o]).dot(r)>1e-7&&(h=!1);h&&e.push(i[o].x,i[o].y,i[o].z,i[l].x,i[l].y,i[l].z,i[c].x,i[c].y,i[c].z)}let a=new Ce;return a.setAttribute("position",new ee(new Float32Array(e),3)),a.computeVertexNormals(),a}function F0(i){let t=Fh(91),e=Ih,n=[];for(let h=0;h<2600&&n.length<420;h++){let u=e[0]+t()*(e[2]-e[0]),f=e[1]+t()*(e[3]-e[1]);!fi(u,f)||wa(u,f)>=0||n.push([u,f,.018+.05*t()**2,t()*6.28,t()])}let s=new mr(1,.92,.5,6,1),r=new Float32Array(n.length*4),a=new Float32Array(n.length);n.forEach((h,u)=>{r.set([h[0],h[1],h[2],h[3]],u*4),a[u]=h[4]});let o=new Ti;o.index=s.index,o.setAttribute("position",s.attributes.position),o.setAttribute("normal",s.attributes.normal),o.setAttribute("a",new bn(r,4)),o.setAttribute("c",new bn(a,1)),o.instanceCount=n.length;let l=new pe({uniforms:{uT:{value:0}},vertexShader:`attribute vec4 a; attribute float c; uniform float uT; varying vec3 vP; varying vec3 vN; varying float vC; void main(){ float s = sin(a.w), k = cos(a.w); vec3 p = position*vec3(a.z*(1.+.5*c), a.z*.55, a.z); p.xz = mat2(k, s, -s, k)*p.xz; vec2 d = .02*vec2(sin(uT*.35+a.w*3.), cos(uT*.29+a.w*5.)); vec3 w = vec3(a.x+d.x, ${(Pn+.001).toFixed(3)}+p.y*.8+.0025*sin(uT*1.4+a.w*9.), a.y+d.y)+vec3(p.x, 0., p.z); vP = w; vN = normal; vC = c; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,fragmentShader:qe+"varying vec3 vP; varying vec3 vN; varying float vC; void main(){ vec3 a = mix(vec3(.34,.47,.52), vec3(.80,.84,.88), vC); gl_FragColor = vec4(haze(a*amb(normalize(vN)), length(vP-cameraPosition)), 1.); }"}),c=new le(o,l);return c.frustumCulled=!1,c.renderOrder=2,c}function k0(i=12e3){let t=new Float32Array(i*4*3),e=new Float32Array(i*4*3),n=new Uint32Array(i*6);for(let f=0;f<i;f++){let d=f*4;n.set([d,d+2,d+1,d+1,d+2,d+3],f*6)}let s=new Ce,r=new ee(t,3),a=new ee(e,3);r.setUsage(_a),a.setUsage(_a),s.setAttribute("position",r),s.setAttribute("u",a),s.setIndex(new ee(n,1));let o=new pe({transparent:!0,depthWrite:!1,side:ke,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4,vertexShader:"attribute vec3 u; varying vec3 vU; varying vec3 vP; void main(){ vU = u; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:qe+"varying vec3 vU; varying vec3 vP; void main(){ float x = vU.x; vec2 fw = vec2(max(fwidth(vU.x), .001), max(fwidth(vU.y), .001)); float a = 0., w = 0.; for (int i = 0; i < 7; i++){ float k = h12(vec2(float(i), 3.1)), c = (float(i)+.25+.5*k)/7.; float r = h12(vec2(floor(vU.y*9.+k*5.), float(i))); float l = 1.-smoothstep(.028+.02*k, .028+.02*k+fw.x, abs(x-c)); a += l*(.45+.75*r); } a = mix(a, .38, smoothstep(.10, .35, fw.x)); float e = smoothstep(0., .08, x)*smoothstep(1., .92, x); float d = length(vP-cameraPosition); a = clamp(a*e*vU.z, 0., .85); if (a < .01) discard; gl_FragColor = vec4(haze(vec3(.74,.80,.85)*AMB_UP, d), a); }"}),l=new le(s,o);l.frustumCulled=!1,l.renderOrder=1;let c=0,h=5200,u={};return s.setDrawRange(0,h*6),l.userData.sinir=f=>{h=Math.min(i,f),s.setDrawRange(0,h*6)},l.userData.add=(f,d,m,v,p,g,_,y)=>{let M=u[f];if(!M){u[f]={x:d,y:m,z:v,dx:p,dz:g,a:y,v:0};return}let S=Math.hypot(d-M.x,v-M.z);if(S<.055)return;if(S>.6){u[f]={x:d,y:m,z:v,dx:p,dz:g,a:y,v:0};return}let b=(d-M.x)/S,x=(v-M.z)/S,T=Math.abs(b*g-x*p),C=(_*(1-T)+.13*T)/2,w=c%h;c++;let I=M.v+S,L=M.px!==void 0?[M.px,M.pz]:[x,-b],R=[x,-b];t.set([M.x+L[0]*C,M.y,M.z+L[1]*C,M.x-L[0]*C,M.y,M.z-L[1]*C,d+R[0]*C,m,v+R[1]*C,d-R[0]*C,m,v-R[1]*C],w*12),e.set([0,M.v,M.a,1,M.v,M.a,0,I,y,1,I,y],w*12),r.addUpdateRange(w*12,12),a.addUpdateRange(w*12,12),r.needsUpdate=!0,a.needsUpdate=!0,u[f]={x:d,y:m,z:v,dx:p,dz:g,a:y,v:I,px:R[0],pz:R[1]}},l.userData.cut=f=>{delete u[f]},l.userData.clear=()=>{t.fill(0),e.fill(0),r.needsUpdate=a.needsUpdate=!0,c=0;for(let f in u)delete u[f]},l}function B0(){let i=[],t=[],e=[],n=Fh(3),s=(u,f,d)=>{let m=me(u,f),v=i.length/3,p=.58+.1*n(),g=(n()-.5)*.05,_=(n()-.5)*.05,y=.009,M=m.tx,S=m.tz;for(let[C,w]of[[0,0],[p,1]])for(let[I,L]of[[y,0],[-y*.5,y*.87],[-y*.5,-y*.87]])i.push(m.x+I+g*w,C,m.z+L+_*w),t.push(.05,.05,.055);e.push(v,v+3,v+1,v+1,v+3,v+4,v+1,v+4,v+2,v+2,v+4,v+5,v+2,v+5,v,v,v+5,v+3);let b=i.length/3,x=m.x+g,T=m.z+_;i.push(x,p,T,x,p-.13,T,x-M*.22,p-.065,T-S*.22);for(let C=0;C<3;C++)t.push(...d);e.push(b,b+1,b+2)},r=Be,a=[1.5,.34,.04],o=[1.5,.34,.04];for(let u of[-1,1]){s(r.s-r.len-.1,r.d+u*(r.ramp/2+.22),a),s(r.s-r.len-5,r.d+u*(r.ramp/2+.22),a),s(sn.s-sn.len-.1,sn.d+u*(sn.w/2+.2),a);for(let f of[-1.2,-9])s(ye.s0+f,u*(C0-.25),o);s(ye.s1+1,u*(C0-.25),o)}let l=new Ce;l.setAttribute("position",new ee(new Float32Array(i),3)),l.setAttribute("color",new ee(new Float32Array(t),3)),l.setIndex(e);let c=new pe({side:ke,vertexColors:!0,vertexShader:"varying vec3 vC; varying vec3 vP; void main(){ vC = color; vP = position; gl_Position = projectionMatrix*viewMatrix*vec4(position, 1.); }",fragmentShader:qe+"varying vec3 vC; varying vec3 vP; void main(){ gl_FragColor = vec4(haze(vC*(AMB_UP*.6+AMB_SD*.5), length(vP-cameraPosition)), 1.); }"}),h=new le(l,c);return h.layers.enable(mn),h.frustumCulled=!1,h}var C0=4.6;var{clamp:Qw,hash:O0}=pn;function dd(i=1/46,t=8){let{K:e,N:n,ds:s}=dn,r=c=>{let h=0;for(let u=-5;u<=5;u++)h+=e[((c+u)%n+n)%n];return h/11},a=0;for(let c=0;c<n;c++)if(Math.abs(r(c))<i*.5&&Math.abs(r(c+12))<i*.5){a=c;break}let o=[],l=null;for(let c=0;c<=n;c++){let h=(a+c)%n,u=r(h),f=Math.abs(u)>i;f&&l&&Math.sign(u)!==l.sign&&(o.push(l),l=null),f?(l||(l={a:c,b:c,sign:Math.sign(u),kmax:0,apex:c}),l.b=c,Math.abs(u)>l.kmax&&(l.kmax=Math.abs(u),l.apex=c)):l&&c-l.b>8&&(o.push(l),l=null)}return l&&o.push(l),o.filter(c=>(c.b-c.a)*s>=t).map(c=>({a:(a+c.a)%n*s,len:(c.b-c.a)*s,apex:(a+c.a)%n*s+(c.apex-c.a)*s,sign:c.sign,R:1/c.kmax}))}function Da(i){let t=0;for(let e of[-2.6,0,2.6]){let n=me(i,e),s=Cr(n.x,n.z);Math.max(s[0],s[1])>.5&&t++}return t>=2}var fd=(i,t)=>{let e=Cr(i,t);return Math.max(e[0],e[1])>.42};function _b(){let i=[],t=[],e=[],n=[],s=[],c=(f,d,m,v,p,g,_)=>{let y=i.length/3;for(let[M,S]of[[f,0],[d,1],[m,2],[v,3]])i.push(...M),t.push(...p),n.push(g),e.push(..._?_[S]:[0,0]);s.push(y,y+1,y+2,y,y+2,y+3)},h=(f,d,m,v,p,g,_,y)=>{c([f,m,g],[d,m,g],[d,v,g],[f,v,g],[0,0,1],y?0:_,[[0,0],[1,0],[1,1],[0,1]]),c([d,m,p],[f,m,p],[f,v,p],[d,v,p],[0,0,-1],_),c([f,v,g],[d,v,g],[d,v,p],[f,v,p],[0,1,0],_,[[0,1],[1,1],[1,1],[0,1]]),c([f,m,p],[d,m,p],[d,m,g],[f,m,g],[0,-1,0],_),c([d,m,g],[d,m,p],[d,v,p],[d,v,g],[1,0,0],_),c([f,m,p],[f,m,g],[f,v,g],[f,v,p],[-1,0,0],_)};h(-.37,.37,.17,.17+.38,-.008,.008,1,!0);for(let f of[-1,1])h(f*.26-.01,f*.26+.01,-.1,.17+.38-.04,-.008-.02,-.008,2,!1);let u=new Ce;return u.setAttribute("position",new Re(i,3)),u.setAttribute("normal",new Re(t,3)),u.setAttribute("uv",new Re(e,2)),u.setAttribute("k",new Re(n,1)),u.setIndex(s),u}function yb(){let i=new mr(.017,.02,.44,8,1).translate(0,.14,0),t=i.attributes.position.count;return i.setAttribute("k",new Re(new Float32Array(t).fill(3),1)),i}var Mb=`attribute vec4 iA; attribute vec4 iB; attribute float k; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 p = position, n = normal; float ct = cos(iB.y), st = sin(iB.y); p.yz = vec2(p.y*ct+p.z*st, -p.y*st+p.z*ct); n.yz = vec2(n.y*ct+n.z*st, -n.y*st+n.z*ct);
  float c = cos(iA.w), s = sin(iA.w); vec3 w = vec3(p.x*c+p.z*s, p.y, -p.x*s+p.z*c)+iA.xyz; vN = vec3(n.x*c+n.z*s, n.y, -n.x*s+n.z*c); vP = w; vU = uv; vK = k; vB = iB; vY = position.y; gl_Position = projectionMatrix*viewMatrix*vec4(w, 1.); }`,bb=qe+`uniform float uMirror; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying float vK; varying vec4 vB; varying float vY;
void main(){ vec3 n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; float d = length(vP-cameraPosition); vec3 alb; const vec3 OR = vec3(1.42,.33,.045), WH = vec3(1.02,1.03,1.05);
  if (vK < .5){ vec2 q = vec2(vB.x > 0. ? vU.x : 1.-vU.x, vU.y-.5); float t = q.x*2.55+abs(q.y)*1.5+.18; float f = abs(fract(t)-.5), w = fwidth(t)*.9+.004; float ch = smoothstep(.25-w, .25+w, f);
    alb = mix(OR, WH, ch); vec2 e = min(vU, 1.-vU)*vec2(.58, .31); float fr = 1.-smoothstep(.010, .016, min(e.x, e.y)); alb = mix(alb, WH, fr); alb *= .93+.10*h12(floor(vU*vec2(46., 25.))+vB.z*7.);
    alb = mix(alb, vec3(.92,.94,.97), smoothstep(.93-.05*h12(vec2(floor(vU.x*30.), vB.z)), .985, vU.y)*.9); }               // \xFCst kenarda kar
  else if (vK < 1.5) alb = mix(vec3(.30,.26,.21), vec3(.92,.94,.97), smoothstep(.5, .9, n.y));
  else if (vK < 2.5) alb = vec3(.16,.14,.12);
  else { alb = mix(OR, WH, step(.245, vY)*step(vY, .305)); alb = mix(alb, vec3(.92,.94,.97), smoothstep(.345, .36, vY)); }
  float ao = mix(.62, 1., smoothstep(-.02, .22, vP.y)); gl_FragColor = vec4(haze(alb*amb(n)*ao, d), 1.); }`;function z0(){let i=dd(),t=[],e=[],n=(o,l)=>O0(o*7+3,l);i.forEach((o,l)=>{let c=-o.sign,h=o.R<17?3.5:4.6,u=o.a-9,f=o.apex+Math.max(4,(o.a+o.len-o.apex)*.45),d=0;for(let m=u;m<=f;m+=h,d++){if(!Da(m))continue;let v=c*(4.6+1.22),p=me(m,v);if(!fd(p.x,p.z))continue;let g=-p.tx*.8+-c*-p.tz*.6,_=-p.tz*.8+-c*p.tx*.6;t.push([p.x,ws(p.x,p.z),p.z,Math.atan2(g,_)+(n(l,d)-.5)*.16,o.sign,-.07-.08*n(d,l+9),n(l+31,d),0])}o.s0=u,o.s1=f;for(let m=o.apex-6;m<=o.apex+6.01;m+=3){if(!Da(m))continue;let v=o.sign*(4.6+.42),p=me(m,v);fd(p.x,p.z)&&e.push([p.x,ws(p.x,p.z),p.z,n(l,m)*6.28,0,(n(m,l)-.5)*.14,n(l+5,m),0])}});for(let o=4;o<tn;o+=9)if(!(!Da(o)||i.some(l=>Pe(o,l.s0-6)>0&&Pe(o,l.s1+6)<0)||Pe(o,ye.s0-10)>0&&Pe(o,ye.s1+6)<0||Math.abs(Pe(o,yn))<5))for(let l of[-1,1]){let c=me(o,l*(4.6+.42));fd(c.x,c.z)&&e.push([c.x,ws(c.x,c.z),c.z,n(o,l+3)*6.28,0,(n(l+5,o)-.5)*.12,n(o,l+7),0])}let s=new hn,r=new pe({side:ke,uniforms:{uMirror:ts},vertexShader:Mb,fragmentShader:bb}),a=(o,l)=>{if(!l.length)return;let c=new Ti;c.index=o.index;for(let d in o.attributes)c.setAttribute(d,o.attributes[d]);let h=new Float32Array(l.length*4),u=new Float32Array(l.length*4);l.forEach((d,m)=>{h.set(d.slice(0,4),m*4),u.set(d.slice(4,8),m*4)}),c.setAttribute("iA",new bn(h,4)),c.setAttribute("iB",new bn(u,4)),c.instanceCount=l.length;let f=new le(c,r);f.frustumCulled=!1,f.layers.enable(mn),s.add(f)};return a(_b(),t),a(yb(),e),s.userData={corners:i,boards:t.length,posts:e.length},s}var Sb=[82,144,262,341];function pd(){let i=[];for(let t of Sb)for(let e=0;e<=24;e++){let n=t+(e&1?1:-1)*Math.ceil(e/2)*.5;if(Da(yn+n)&&Da(yn+n-1.5)&&Da(yn+n+1.5)){i.push(n);break}}return i}function Tb(i){let t=document.createElement("canvas"),e=128;t.width=e*(i+1),t.height=e;let n=t.getContext("2d"),s=new To(t);s.colorSpace=Nn,s.anisotropy=4;let r=()=>{n.fillStyle="#f2f5f7",n.fillRect(0,0,t.width,e),n.fillStyle="#16191c";for(let a=0;a<4;a++)for(let o=0;o<4;o++)o+a&1&&n.fillRect(o*32,a*32,32,32);n.textAlign="center",n.textBaseline="middle",n.font='700 112px "Barlow Condensed","Arial Narrow",Arial,sans-serif';for(let a=1;a<=i;a++)n.fillStyle="#f0521a",n.fillRect(a*e,0,e,11),n.fillRect(a*e,e-11,e,11),n.fillRect(a*e,0,11,e),n.fillRect(a*e+e-11,0,11,e),n.fillStyle="#16191c",n.fillText(String(a),a*e+e/2,e/2+8);s.needsUpdate=!0};r();try{document.fonts.load('700 112px "Barlow Condensed"').then(r,()=>{})}catch{}return s}function H0(i){let t=[0,...pd()],e=[],n=[],s=[],r=[],a=[],o=[],l=4.6+.58,c=1.92,h=.24,u=(g,_,y,M,S)=>(e.push(...g),n.push(..._),s.push(...y),r.push(...M),a.push(...S),e.length/3-1);t.forEach((g,_)=>{let y=yn+g,M=me(y),S=[M.tx,M.tz],b=[-M.tz,M.tx],x=[];for(let L of[-1,1]){let R=me(y,L*l),U=ws(R.x,R.z),V=(O0(_*5+2,L+3)-.5)*.05,O=[R.x+b[0]*(L*.03+V),U+c,R.z+b[1]*(L*.03+V)];x.push(O);let D=e.length/3,k=6;for(let[It,Ht]of[[0,.026],[1,.021]])for(let Vt=0;Vt<=k;Vt++){let wt=Vt/k*6.2832,jt=Math.cos(wt),Gt=Math.sin(wt);u([R.x+(O[0]-R.x)*It+jt*Ht,U-.12+(c+.12+.05)*It,R.z+(O[2]-R.z)*It+Gt*Ht],[jt,0,Gt],[0,It*(c+.17)],[0,0,_,0],S)}for(let It=0;It<k;It++)o.push(D+It,D+It+k+1,D+It+1,D+It+1,D+It+k+1,D+It+k+2);let F=-L*.3,P=-S[0]*Math.cos(F)+b[0]*Math.sin(F)*1,z=-S[1]*Math.cos(F)+b[1]*Math.sin(F)*1,Y=z,st=-P,q=.23,H=U+1.02,K=.012,ot=R.x+P*.036,it=R.z+z*.036,ut=(It,Ht,Vt)=>[ot-Y*It*q+P*Vt,H+Ht*q*2,it-st*It*q+z*Vt],Lt=_/t.length,gt=1/t.length,dt=e.length/3;for(let[It,Ht]of[[-1,0],[1,0],[1,1],[-1,1]])u(ut(-It,Ht,K),[P,0,z],[Lt+gt*(It*.5+.5),Ht],[3,0,_,0],S);o.push(dt,dt+1,dt+2,dt,dt+2,dt+3),dt=e.length/3;for(let[It,Ht]of[[-1,0],[1,0],[1,1],[-1,1]])u(ut(-It,Ht,-K),[-P,0,-z],[0,Ht],[4,0,_,0],S);o.push(dt,dt+2,dt+1,dt,dt+3,dt+2),dt=e.length/3;let Nt=[[-1,0],[1,0],[1,1],[-1,1]],Dt=[[0,-1,0],[Y,0,st],[0,1,0],[-Y,0,-st]];for(let It=0;It<4;It++){let Ht=Nt[It],Vt=Nt[(It+1)%4],wt=Dt[It];dt=e.length/3,u(ut(-Ht[0],Ht[1],K),wt,[0,Ht[1]],[4,0,_,0],S),u(ut(-Vt[0],Vt[1],K),wt,[0,Vt[1]],[4,0,_,0],S),u(ut(-Vt[0],Vt[1],-K),wt,[0,Vt[1]],[4,0,_,0],S),u(ut(-Ht[0],Ht[1],-K),wt,[0,Ht[1]],[4,0,_,0],S),o.push(dt,dt+2,dt+1,dt,dt+3,dt+2)}}let T=L=>{let R=4*L*(1-L);return[x[0][0]+(x[1][0]-x[0][0])*L,x[0][1]+(x[1][1]-x[0][1])*L-.06-h*R,x[0][2]+(x[1][2]-x[0][2])*L]},C=i?10:20,w=e.length/3;for(let L=0;L<=C;L++){let R=T(L/C);u([R[0],R[1]+.009,R[2]],[-S[0],0,-S[1]],[0,0],[1,0,_,0],S),u([R[0],R[1]-.009,R[2]],[-S[0],0,-S[1]],[0,0],[1,0,_,0],S)}for(let L=0;L<C;L++){let R=w+L*2;o.push(R,R+1,R+2,R+2,R+1,R+3)}let I=32;for(let L=0;L<I;L++){let R=(L+.06)/I,U=(L+.94)/I,V=T(R),O=T(U),D=T((R+U)/2),k=.27;w=e.length/3,u(V,[-S[0],0,-S[1]],[0,0],[2,0,_,L],S),u(O,[-S[0],0,-S[1]],[1,0],[2,0,_,L],S),u([D[0],D[1]-k,D[2]],[-S[0],0,-S[1]],[.5,1],[2,1,_,L],S),o.push(w,w+2,w+1)}});let f=new Ce,d=(g,_,y)=>f.setAttribute(g,new Re(_,y));d("position",e,3),d("normal",n,3),d("uv",s,2),d("a",r,4),d("d",a,2),f.setIndex(o);let m={uMirror:ts,uT:{value:0},uSira:{value:1},uNo:{value:Tb(t.length-1)}},v=new pe({side:ke,uniforms:m,vertexShader:`attribute vec4 a; attribute vec2 d; uniform float uT; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying vec4 vA; varying float vY;
void main(){ vec3 p = position, n = normal; float ruz = .6+.4*sin(uT*.7+p.x*.05);
  if (a.x > .5 && a.x < 2.5){ float f = uT*5.4-dot(p.xz, vec2(-d.y, d.x))*2.2, s = sin(f)*.62+sin(f*1.71+a.w*1.3)*.38; p.xz += d*((.05+.075*s)*a.y+.018*sin(uT*2.1+a.z))*ruz; p.y += .035*a.y*s*s*ruz; n = normalize(n+vec3(-d.y, .35, d.x)*s*.45*a.y); }
  vN = n; vP = p; vU = uv; vA = a; vY = uv.y; gl_Position = projectionMatrix*viewMatrix*vec4(p, 1.); }`,fragmentShader:qe+`uniform float uMirror, uSira; uniform sampler2D uNo; varying vec3 vP; varying vec3 vN; varying vec2 vU; varying vec4 vA; varying float vY;
void main(){ vec3 n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; if (vA.x < .5 || vA.x > 2.5) n = normalize(vN); vec3 alb; const vec3 OR = vec3(1.42,.33,.045), WH = vec3(1.02,1.03,1.05); bool dama = vA.z < .5; float sira = step(abs(vA.z-uSira), .5), tek = mod(floor(vA.w+.5), 2.);
  if (vA.x < .5){ float b = step(.5, fract(vY*2.1)); alb = mix(dama ? vec3(.045) : OR, WH, b); }                                       // direk
  else if (vA.x < 1.5) alb = vec3(.10,.09,.08);                                                                                       // ip
  else if (vA.x < 2.5){ alb = dama ? mix(vec3(.05), WH, tek) : mix(mix(vec3(.62,.70,.76), OR, sira), WH, tek); alb *= .94+.12*vU.y; }      // flama: s\u0131radaki kap\u0131 turuncu
  else if (vA.x < 3.5) alb = texture2D(uNo, vU).rgb*1.02;
  else alb = mix(vec3(.30,.26,.21), vec3(.92,.94,.97), smoothstep(.5, .9, n.y));
  float ao = mix(.62, 1., smoothstep(-.02, .22, vP.y)); vec3 is = amb(n); if (vA.x > 1.5 && vA.x < 2.5) is = mix(is, amb(-n), .38);     // ince kuma\u015F arkadan da \u0131\u015F\u0131k ge\xE7irir
  gl_FragColor = vec4(haze(alb*is*ao, length(vP-cameraPosition)), 1.); }`}),p=new le(f,v);return p.frustumCulled=!1,i||p.layers.enable(mn),p.userData={U:m,q:t,ucgen:o.length/3},p}var{clamp:md,smooth:V0}=pn,gd=i=>(i%tn+tn)%tn,al=[255,106,43],Eb=[238,246,248],G0=.028;function wb(){let i=a=>a[0].toLocaleUpperCase("tr")+a.slice(1),t=dd().map(a=>{let o=gd(a.a-yn);return{q:o,q1:o+a.len*.72,ad:i((a.R<14?"keskin ":a.R>24?"hafif ":"")+(a.sign>0?"sa\u011Fa":"sola"))}}),e=Be,n=sn,s=ye,r=(a,o,l,c)=>{let h=gd(a-yn);t.push({q:h,q1:h+Pe(o,a),ad:l,s:c})};return r(e.s-e.len,e.s,"Rampa"),r(s.s0,s.s1,"K\u0131r\u0131k buz",1),r(n.s-n.len,n.s,"K\xFC\xE7\xFCk rampa"),t.sort((a,o)=>a.q-o.q)}function W0({harita:i,yol:t}){let e=i.querySelector("canvas"),n=i.querySelector("svg"),s=t.querySelector("canvas"),[r,a]=t.querySelectorAll("span"),o=e.getContext("2d"),l=s.getContext("2d"),c=()=>Math.min(window.devicePixelRatio||1,2),h=wb(),u=pd(),{X:f,Z:d,N:m,ds:v}=dn,p=1e9,g=-1e9,_=1e9,y=-1e9;for(let H=0;H<m;H++)p=Math.min(p,f[H]),g=Math.max(g,f[H]),_=Math.min(_,d[H]),y=Math.max(y,d[H]);let M=[];for(let H=0;H<m;H+=2){let K=me(H*v),ot=Cr(K.x,K.z);M.push(md(Math.max(ot[0],ot[1])*2-.5,0,1))}let S=0,b=0,x=1,T=0,C=0,w=0,I=0,L=-1,R={sira:1,ref:null,ilk:null,tur:[],lap:0},U=u.map(H=>H.toFixed(1)).join(" "),V=(H,K)=>[T-H*x,C-K*x];function O(){let H=i.clientWidth,K=i.clientHeight,ot=s.clientWidth,it=s.clientHeight,ut=c();if(H&&K&&(H!==S||K!==b)){S=H,b=K,e.width=Math.round(H*ut),e.height=Math.round(K*ut);let Lt=14;x=Math.min((H-Lt*2)/(g-p),(K-Lt*2)/(y-_)),T=H/2+(p+g)/2*x,C=K/2+(_+y)/2*x,L=-1}ot&&it&&(ot!==w||it!==I)&&(w=ot,I=it,s.width=Math.round(ot*ut),s.height=Math.round(it*ut))}function D(){let H=o,K=c(),ot=dt=>V(f[dt%m],d[dt%m]);H.setTransform(K,0,0,K,0,0),H.clearRect(0,0,S,b),H.lineJoin=H.lineCap="round";let it=md(x*4.6*1.25,3.4,7.5);H.beginPath();for(let dt=0;dt<=m;dt+=2){let Nt=ot(dt);dt?H.lineTo(Nt[0],Nt[1]):H.moveTo(Nt[0],Nt[1])}H.closePath(),H.strokeStyle="rgba(4,20,26,.72)",H.lineWidth=it+3,H.stroke(),H.lineCap="butt",H.lineWidth=it;for(let dt=0;dt<m;dt+=2){let Nt=ot(dt),Dt=ot(dt+2),It=M[dt/2|0],Ht=[104+134*It,178+68*It,196+52*It].map(Math.round),Vt=Dt[0]-Nt[0],wt=Dt[1]-Nt[1];H.strokeStyle="rgb("+Ht.join(",")+")",H.beginPath(),H.moveTo(Nt[0]-Vt*.15,Nt[1]-wt*.15),H.lineTo(Dt[0]+Vt*.15,Dt[1]+wt*.15),H.stroke()}let ut=(dt,Nt,Dt,It)=>{let Ht=me(dt,-Nt),Vt=me(dt,Nt),wt=V(Ht.x,Ht.z),jt=V(Vt.x,Vt.z);H.strokeStyle=Dt,H.lineWidth=It,H.beginPath(),H.moveTo(wt[0],wt[1]),H.lineTo(jt[0],jt[1]),H.stroke()},Lt=(it+1)/2/x;H.lineWidth=it,H.strokeStyle="rgb("+al.join(",")+")",H.setLineDash([2.4,1.9]),H.beginPath();let gt=14;for(let dt=0;dt<=gt;dt++){let Nt=me(ye.s0+Pe(ye.s1,ye.s0)*dt/gt),Dt=V(Nt.x,Nt.z);dt?H.lineTo(Dt[0],Dt[1]):H.moveTo(Dt[0],Dt[1])}H.stroke(),H.setLineDash([]);for(let dt of[Be.s,sn.s])ut(dt,Lt,"rgb("+al.join(",")+")",2);ut(yn,Lt+2/x,"#fff",4.4),ut(yn,Lt+2/x,"#10181d",1.8),u.forEach((dt,Nt)=>{let Dt=me(yn+dt),It=V(Dt.x,Dt.z),Ht=Nt+1,Vt=R.sira===Ht,wt=R.sira>Ht||R.sira===0;H.beginPath(),H.arc(It[0],It[1],Vt?4.4:3.2,0,6.3),H.fillStyle=Vt?"#fff":wt?"#3c7f8d":"#fff",H.fill(),H.lineWidth=Vt?2.4:1.5,H.strokeStyle=Vt?"rgb("+al.join(",")+")":"rgba(4,20,26,.9)",H.stroke()}),L=R.sira}let k=0,F=1;function P(H){let K=l,ot=c(),it=w,ut=I,Lt=it/2,gt=ut-5;K.setTransform(ot,0,0,ot,0,0),K.clearRect(0,0,it,ut),K.lineJoin="round";let dt=me(H.s+5),Nt=dt.tx*H.fx+dt.tz*H.fz,Dt=dt.tx*-H.fz+dt.tz*H.fx,It=(Xt,G,ie,Qt,Yt)=>{let pt=Xt.length,re=Xt[pt-1],zt=Xt[Math.max(0,pt-4)],Bt=re[0]-zt[0],N=re[1]-zt[1],E=Math.hypot(Bt,N)||1;Bt/=E,N/=E;let Z=ct=>{let rt=[],lt=[];for(let $=0;$<pt;$++){let mt=Xt[Math.max(0,$-1)],vt=Xt[Math.min(pt-1,$+1)],B=vt[0]-mt[0],tt=vt[1]-mt[1],ht=Math.hypot(B,tt)||1;B/=ht,tt/=ht;let ft=G*Xt[$][2]+ct;rt.push([Xt[$][0]+tt*ft,Xt[$][1]-B*ft]),lt.push([Xt[$][0]-tt*ft,Xt[$][1]+B*ft])}K.beginPath(),rt.forEach(($,mt)=>mt?K.lineTo($[0],$[1]):K.moveTo($[0],$[1]));let Q=ie+ct*1.5,nt=Qt+ct*1.6;K.lineTo(re[0]+N*Q,re[1]-Bt*Q),K.lineTo(re[0]+Bt*nt,re[1]+N*nt),K.lineTo(re[0]-N*Q,re[1]+Bt*Q);for(let $=pt-1;$>=0;$--)K.lineTo(lt[$][0],lt[$][1]);K.closePath()};Z(1.7),K.fillStyle="rgba(4,20,26,.66)",K.fill(),Z(0),K.fillStyle=Yt,K.fill()};k=Nt<(k===2?-.2:-.42)?2:Nt<(k?.68:.55)?1:0,R.kip=k,Math.abs(Dt)>.15&&(F=Dt>=0?1:-1);let Ht="rgb("+al.join(",")+")";if(k===1){let Xt=F,G=ut*.27,ie=ut*.3,Qt=Lt-Xt*G*.75,Yt=[[Qt,gt,1],[Qt,ie+G,1]];for(let pt=1;pt<=8;pt++){let re=Math.PI/2*pt/8;Yt.push([Qt+Xt*G*(1-Math.cos(re)),ie+G-G*Math.sin(re),1])}for(let pt=1;pt<=4;pt++)Yt.push([Qt+Xt*G*(1+.14*pt),ie,1]);return It(Yt,it*.042,it*.085,it*.098,Ht),[Xt>0?"Sa\u011Fa d\xF6n":"Sola d\xF6n",""]}if(k===2){let Xt=F,G=ut*.2,ie=[];ie.push([Lt-Xt*G,gt,1]),ie.push([Lt-Xt*G,ut*.46,1]);for(let Qt=1;Qt<=9;Qt++){let Yt=Math.PI*Qt/9;ie.push([Lt-Xt*G*Math.cos(Yt),ut*.46-G*Math.sin(Yt),1])}return ie.push([Lt+Xt*G,ut*.62,1]),It(ie,it*.036,it*.078,it*.09,Ht),["Geri d\xF6n",""]}let Vt=md(12+H.v*2,22,38),wt=20,jt=(ut-20)/(Vt/(1+Vt*G0)),Gt=[],he=0;for(let Xt=0;Xt<=12;Xt++){let G=Math.round((H.s+Vt*Xt/12)/v)%m;he=Math.max(he,Math.abs(dn.K[(G+m)%m]))}for(let Xt=0;Xt<wt;Xt++){let G=1+(Vt-1)*Xt/(wt-1),ie=me(H.s+G,H.d*(1-V0(0,14,G))),Qt=ie.x-H.x,Yt=ie.z-H.z,pt=Qt*-H.fz+Yt*H.fx,re=Qt*H.fx+Yt*H.fz,zt=1/(1+Math.max(re,-5)*G0),Bt=Lt+pt*jt*zt,N=Math.max(9,gt-re*jt*zt),E=.45+.55*zt,Z=Gt[Xt-1],ct=it*.1+5,rt=Bt<ct?ct:Bt>it-ct?it-ct:Bt;if(Z&&rt!==Bt){let lt=(rt-Z[0])/(Bt-Z[0]||1);Gt.push([rt,Z[1]+(N-Z[1])*lt,E]);break}Gt.push([rt,N,E])}let Le=V0(1/30,1/13,he);return It(Gt,it*.047,it*.088,it*.098,"rgb("+Eb.map((Xt,G)=>Math.round(Xt+(al[G]-Xt)*Le)).join(",")+")"),null}function z(H,K){for(let it of h){if(H>it.q1)continue;let ut=it.q-H;return ut<7?[it.ad,""]:ut>75?["D\xFCz",""]:[it.ad,Math.round(ut/5)*5+" m"]}let ot=tn-H;return ot>75?["D\xFCz",""]:[K?"Biti\u015F":"Tur sonu",Math.max(5,Math.round(ot/5)*5)+" m"]}let Y="",st=0,q=[];return{noktalar(H){q.forEach(K=>K.remove()),q=H.map(K=>{let ot=document.createElement("i");return ot.className="nokta",ot.style.background=K,i.insertBefore(ot,n),ot})},nokta(H,K,ot){let it=q[H];if(!it||!S)return;let ut=V(K,ot);it.style.transform="translate("+ut[0].toFixed(1)+"px,"+ut[1].toFixed(1)+"px)"},S:R,KAPI:u,OLAY:h,boyut:O,zemin:H=>M[Math.round(gd(yn+H)/v)%m>>1],basla(H){let K=H&&H.k===U?H:{};R.sira=u.length?1:0,R.tur=[],R.lap=1,R.ref=K.u||null,R.ilk=K.i||null,L=-1},kayit(){let H=K=>K&&{l:+K.l.toFixed(3),a:K.a.map(ot=>+ot.toFixed(3))};return R.ref||R.ilk?{k:U,u:H(R.ref),i:H(R.ilk)}:void 0},tur(H){let K=R.lap++===1?"ilk":"ref";R.tur.length===u.length&&(!R[K]||H<R[K].l)&&(R[K]={l:H,a:R.tur}),R.tur=[],R.sira=u.length?1:0},kapi(H,K){let ot=R.sira;if(!ot||H<u[ot-1])return null;R.tur.push(K),R.sira=ot<u.length?ot+1:0;let it=R.lap===1?R.ilk:R.ref||R.ilk;return{n:ot,sure:K,fark:it?K-it.a[ot-1]:null}},kare(H,K=!0){if(!K||((!S||!w||++st%30===0)&&O(),!S||!w))return;L!==R.sira&&D();let ot=V(H.x,H.z);n.style.transform="translate("+ot[0].toFixed(1)+"px,"+ot[1].toFixed(1)+"px) rotate("+(Math.atan2(-H.yon[0],H.yon[1])*57.2958).toFixed(1)+"deg)";let it=P(H)||z(H.q,H.son);it[0]+it[1]!==Y&&(Y=it[0]+it[1],r.textContent=it[0],a.textContent=it[1]&&" "+it[1])}}}var Ke={BOYA:0,SIYAH:1,PSIYAH:2,LASTIK:3,CELIK:4,ALU:5,EKIRMIZI:6,EMAVI:7,EALTIN:8,GRI:9,CAM:10,CAMS:11,LENS:12,LED:13,STOP:14,SINYAL:15,JANT:16,VURGU:17,YAYT:18,KROM:19,KARBON:20,PIRINC:21,KIRMIZI:22,KABLO:23,ETIKET:24,KUMAS:25,TURUNCU:26,SARI:27,AHSAP:28,ICMAT:29,KASK:30,YESIL:31,HARF:32,ZIMPARA:33,MAVIP:34},Ir=[[.6,.1,.03,.42,0,1],[.021,.0215,.0235,.5,0,0],[.01,.0105,.012,.2,0,.6],[.03,.03,.0315,.74,0,0],[.46,.455,.45,.3,1,0],[.76,.77,.79,.26,1,0],[.78,.04,.026,.24,1,.2],[.02,.115,.56,.24,1,.2],[1,.44,.058,.24,1,.2],[.115,.12,.13,.36,1,0],[.0045,.006,.008,.06,0,1],[.02,.03,.035,.04,0,1],[.55,.57,.6,.1,0,1],[.95,.95,.92,.2,0,.5],[.36,.008,.006,.12,0,1],[.8,.22,.01,.12,0,1],[.76,.765,.76,.36,0,.35],[.8,.8,.76,.36,0,.6],[.7,.7,.7,.3,0,.7],[.86,.87,.88,.05,1,0],[.017,.0175,.019,.34,0,1],[.74,.52,.22,.28,1,0],[.52,.018,.014,.45,0,.15],[.012,.012,.013,.42,0,.2],[.5,.5,.5,.34,0,.5],[.03,.031,.035,.92,0,0],[.78,.17,.015,.5,0,.1],[.82,.5,.02,.48,0,.1],[.3,.165,.07,.62,0,.1],[.013,.0135,.015,.85,0,0],[.8,.8,.78,.25,0,1],[.045,.2,.06,.5,0,.1],[.56,.56,.54,.62,0,0],[.03,.031,.034,.88,0,0],[.02,.16,.55,.48,0,.1]];var X0=i=>{let t=String(+(+i).toFixed(4));return/[.e]/.test(t)?t:t+"."},Ab=`
attribute vec2 nr; attribute vec4 tt; attribute vec4 gm;
uniform vec3 uA0, uG, uB0; uniform mat3 uA1, uB1; uniform vec4 uTk; uniform sampler2D uYuva; uniform float uYuvaK;
varying vec3 vP, vN, vL; centroid varying vec3 vLi; varying vec2 vUv; centroid varying float vA; flat varying int vM; flat varying int vE;
#ifdef TEKER
varying vec3 vRd;
#endif
vec3 okt(vec2 e){ vec3 n = vec3(e.x, 1.-abs(e.x)-abs(e.y), e.y); if (n.y < 0.) n.xz = (1.-abs(n.zx))*vec2(n.x >= 0. ? 1. : -1., n.z >= 0. ? 1. : -1.); return normalize(n); }
float lum(vec3 c){ return dot(c, vec3(.25, .6, .15)); }
void main(){
  mat3 M = mat3(modelMatrix); vec3 s = vec3(length(M[0]), length(M[1]), length(M[2])); mat3 R = mat3(M[0]/s.x, M[1]/s.y, M[2]/s.z);
  vec3 n0 = okt(nr), n = normalize(R*(n0/s)), T1 = R*((tt.yzw*2.-1.)*.7); vec4 w = modelMatrix*vec4(position, 1.); vec3 li, lu;
#ifdef TEKER
  li = uB0*tt.x+uB1*T1; lu = uB0+uB1*(n*.6667); vRd = R*vec3(0., position.yz);
  // teker yuvas\u0131n\u0131n karanl\u0131\u011F\u0131 d\xF6nmez: k\xF6\u015Fe \xF6nce d\xF6n\xFC\u015F\xFC geri al\u0131narak yerine konur
  vec2 q = vec2(uTk.x*position.y-uTk.y*position.z, uTk.y*position.y+uTk.x*position.z), nq = vec2(uTk.x*n0.y-uTk.y*n0.z, uTk.y*n0.y+uTk.x*n0.z); float u = atan(q.y*uTk.z, q.x)/6.2831853, x = clamp(position.x/uTk.w, -1., 1.);
  float r = max(length(nq), 0.), k0 = textureLod(uYuva, vec2(u, ((x*.5+.5)*7.+.5+uYuvaK*10.)/20.), 0.).r, k1 = textureLod(uYuva, vec2(u, (n0.x > 0. ? 8.5 : 9.5)/20.+uYuvaK*.5), 0.).r; float k = mix(k1, k0, smoothstep(.15, .75, r)); li *= k; lu *= 1.;
#else
  li = uA0*tt.x+uA1*T1+uG*(gm.x/255.); float y = n.y; vec3 t = vec3(n.x, 0., n.z)*(.3333+y*(.2037+.0706*y*y)); t.y = .2105+y*(.3333+.119*y); lu = uA0*(.5+.5*y)+uA1*t+uG*(.5-.5*y);
#endif
  vA = clamp(lum(li)/max(lum(lu), 1e-3), 0., 1.); vLi = max(li, vec3(0.)); vP = w.xyz; vN = n; vL = position; vUv = uv; vM = int(gm.y+.5); vE = int(gm.z+.5); gl_Position = projectionMatrix*viewMatrix*w;
}`,Rb=qe+`
uniform samplerCube uEnv; uniform sampler2D uBoya, uKab, uParca, uGolge; uniform vec3 uAcc, uG; uniform float uBrake, uSnow, uMirror, uYer; uniform vec4 uAr; uniform vec4 uTk; uniform float uSol, uKat;       // uSol: kameran\u0131n \xF6n\xFCn\xFC kapatan rakip silinir (1 tam g\xF6r\xFCn\xFCr); uKat: resmin \xF6rnek say\u0131s\u0131
varying vec3 vP, vN, vL; centroid varying vec3 vLi; varying vec2 vUv; centroid varying float vA; flat varying int vM; flat varying int vE; uniform vec4 uLas; uniform vec3 uEks; uniform vec2 uKarY; uniform float uHiz;
#ifdef TEKER
varying vec3 vRd;
#endif
const vec4 MA[${Ir.length}] = vec4[${Ir.length}](${Ir.map(i=>`vec4(${i.slice(0,4).map(X0)})`).join(",")});
const vec2 MB[${Ir.length}] = vec2[${Ir.length}](${Ir.map(i=>`vec2(${i.slice(4,6).map(X0)})`).join(",")});
uniform highp sampler3D uGur; float gur(vec3 p){ vec3 i = floor(p), f = p-i; f = f*f*(3.-2.*f); return textureLod(uGur, (i+f+.5)/32., 0.).r; }      // g\xFCr\xFClt\xFC haz\u0131r tablodan: tek okuma
float golge(vec2 p){ vec2 d = p-uAr.xy, q = vec2(dot(d, vec2(uAr.w, -uAr.z)), dot(d, uAr.zw))/vec2(.84, 1.04)+.5; if (q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1.) return 1.; return texture2D(uGolge, q).r; }
// \xE7evreden gelen parlakl\u0131k: yukar\u0131da g\xF6k ve da\u011Flar, a\u015Fa\u011F\u0131da arac\u0131n kendi g\xF6lgesiyle kararan buz
vec3 cevre(vec3 p, vec3 R, float ro){
  float l = ro*(1.7-.7*ro)*6.; vec3 up = textureLod(uEnv, vec3(R.x, max(R.y, .0), R.z), l).rgb; float w = smoothstep(-ro*.7-.015, ro*.7+.015, R.y); if (w >= 1.) return up;
  float t = max(p.y-uYer, .0)/max(-R.y, .03); vec2 h = p.xz+R.xz*min(t, 2.5); float S = golge(h); vec3 a = textureLod(uEnv, vec3(R.x, abs(R.y), R.z), l+1.5).rgb; float F = .03+.8*pow(1.-clamp(-R.y, 0., 1.), 5.);
  return mix(mix(uG*(.18+.82*S), a*(.25+.75*S), F), up, w);
}
vec2 brdf(float ro, float nv){ vec4 r = ro*vec4(-1.,-.0275,-.572,.022)+vec4(1.,.0425,1.04,-.04); float a = min(r.x*r.x, exp2(-9.28*nv))*r.x+r.y; return vec2(-1.04,1.04)*a+r.zw; }
void main(){
  float kap = 1.;
#ifndef CAMLI
  if (uSol < .999){ float n = uMirror > .5 ? 1. : uKat; kap = floor(uSol*n+fract(52.9829189*fract(dot(gl_FragCoord.xy, vec2(.06711056, .00583715)))))/n; if (kap <= 0.) discard; }      // \xF6rt\xFC pay\u0131 (alphaToCoverage) + d\xFCzenli benek: kumlanmadan erir
#endif
  vec3 V = normalize(cameraPosition-vP), n = normalize(vN); if (gl_FrontFacing == (uMirror > .5)) n = -n; vec3 l = vL*1000.; int m = vM;
  vec4 a = MA[m]; vec2 b = MB[m]; vec3 alb = a.rgb; float ro = a.a, me = b.x, co = b.y, cr = .035, ao = clamp(vA, 0., 1.); vec3 em = vec3(0.), nc = n, nv0 = n;
  float fw = length(fwidth(vP))*1000.;                                        // bir pikselin mm kar\u015F\u0131l\u0131\u011F\u0131: ince doku uzakta s\xF6ner
  if (m == ${Ke.BOYA} || m == ${Ke.CAM}){ vec4 t = texture2D(uBoya, vUv);
#ifdef KABARTI
    if (m == ${Ke.BOYA}){ vec2 dx = dFdx(vUv), dy = dFdy(vUv); float h0 = texture2D(uKab, vUv).r, hx = texture2D(uKab, vUv+dx).r-h0, hy = texture2D(uKab, vUv+dy).r-h0; vec3 sx = dFdx(vP), sy = dFdy(vP), r1 = cross(sy, n), r2 = cross(n, sx); float D = dot(sx, r1); n = normalize(abs(D)*n-sign(D)*(hx*r1+hy*r2)*.00115); }
#endif
 if (m == ${Ke.BOYA}){ alb = t.rgb*t.rgb; ro = mix(.40, .55, t.a); co = mix(1., .25, t.a); cr = .02+.05*gur(l*.045)*gur(l*.13); float w = smoothstep(6., 1.5, fw)*.016; vec3 q = l*.055; nv0 = n; nc = normalize(n+w*(vec3(gur(q), gur(q+31.), gur(q+67.))-.5)); } }   // vakumla \xE7ekilmi\u015F kabuk: yans\u0131ma hafif\xE7e dalgalan\u0131r
  else if (m == ${Ke.ETIKET}){ vec4 t = texture2D(uParca, vUv); alb = t.rgb*t.rgb; }
  else if (m == ${Ke.VURGU}) alb = uAcc;
  else if (m == ${Ke.SIYAH}){ float q = gur(l*.55)-.5; ro += q*.16*smoothstep(3., .6, fw)+.05*(gur(l*.07)-.5); alb *= .88+.35*gur(l*.09); }
  else if (m == ${Ke.LASTIK}){ alb *= .75+.6*gur(l*.12); ro += .08*(gur(l*.4)-.5); }
  else if (m == ${Ke.KARBON}){ vec3 an = abs(vN); vec2 q = l.xy; vec2 c = floor(q/2.4); float k = mod(c.x+c.y*1., 4.) < 2. ? 1. : -1.; float s = smoothstep(2.2, .5, fw); alb *= 1.+.75*k*s; n = normalize(n+(k > 0. ? vec3(.10,0,0) : vec3(0,.10,0))*s); }
  else if (m == ${Ke.STOP}) em = alb*(.25+uBrake*4.2);
  else if (m == ${Ke.LED}) em = vec3(2.3,2.4,2.35);
  vec3 Li = max(vLi, vec3(0.));      // \u0131\u015F\u0131k \xFC\xE7genin i\xE7inden okunur (centroid): kenar pikselinde d\u0131\u015Fa ta\u015F\u0131p siyah nokta b\u0131rakmas\u0131n
#ifdef TEKER
  // d\xF6n\xFC\u015F bulan\u0131kl\u0131\u011F\u0131: h\u0131zl\u0131 d\xF6nen teker \xE7evresel ayr\u0131nt\u0131s\u0131n\u0131 yitirir, yaln\u0131z yar\u0131\xE7apa ve ene ba\u011Fl\u0131 g\xF6r\xFCn\xFCr
  float rr = length(vL.yz)*1000.; { vec3 rd = normalize(vRd), tg = cross(uEks, rd); n = normalize(n-tg*dot(n, tg)*uHiz); nc = n; float lu = max(ao, .05); float dis = smoothstep(uLas.x-uLas.y*1.3, uLas.x-uLas.y*.9, rr); float or_ = mix(lu, .60, uHiz*dis); Li *= or_/lu; ao = or_; if (m == ${Ke.HARF}) alb = mix(alb, vec3(.055), min(uHiz*1.08, 1.)); }
#endif
  if (uMirror > .5){      // buzdaki yans\u0131ma: ince ayr\u0131nt\u0131 yok, yaln\u0131z ortalama renk
#ifdef TEKER
    if (m == ${Ke.LASTIK}) alb = mix(alb, vec3(.60,.63,.67), .10+.25*uSnow);
#endif
  } else { // kar: tekerin di\u015Fleri aras\u0131na s\u0131k\u0131\u015F\u0131r, g\xF6vdenin alt\u0131na ve arkas\u0131na serpilir
    vec3 kp = l; float kar = 0., q = gur(kp*.055)*.46+gur(kp*.17)*.33+gur(kp*.55)*.21; vec3 kn = n;
#ifdef TEKER
    if (m == ${Ke.LASTIK} || m == ${Ke.HARF} || m == ${Ke.CELIK}){ float ol = 1.-smoothstep(uLas.x-uLas.y*.95, uLas.x-uLas.y*.12, rr), sr = smoothstep(uLas.x-uLas.y*2.6, uLas.x-uLas.y*1.05, rr); float s = mix(.10*ol+.03, .40*ol+.06, sr); float o = smoothstep(.84, 1.06, q*.80+s+uSnow*.50), sb = mix(.09, .24, sr); kar = mix(o, smoothstep(.40, 1.05, sb+uSnow*.62)*.50, min(uHiz*1.08, 1.)); }
    else { float s = smoothstep(uLas.z*.55, uLas.z, rr)*.10+.10*(1.-ao); kar = smoothstep(.86, 1.10, q*.75+s+uSnow*.40)*.85; kar = mix(kar, .12*uSnow, uHiz); }
#else
    { float al = 1.-smoothstep(uKarY.x, uKarY.y, l.y), ar = max(-dot(n, vec3(uAr.z, 0., uAr.w)), 0.), us = smoothstep(.55, .95, n.y);
#ifndef GOVDE
      al = .72; ar = .3;
#endif
      float s = al*(.30+.30*ar)+us*.07*(1.-al); kar = smoothstep(.80, 1.12, q*.80+s*(.55+.45*uSnow)+uSnow*.27)*(.55+.40*al); if (m == ${Ke.LED} || m == ${Ke.STOP} || m == ${Ke.LENS} || m == ${Ke.SINYAL}) kar *= .35; if (m == ${Ke.ICMAT}) kar *= .5; }
#endif
    if (kar > .004){ float e = gur(kp*.9)*.5+gur(kp*2.1)*.5; alb = mix(alb, vec3(.70,.735,.78)*(.82+.30*e), kar); ro = mix(ro, .78, kar); me *= 1.-kar; co *= 1.-kar; em *= 1.-.6*kar; n = normalize(n+(vec3(gur(kp*.8+9.), gur(kp*.8+27.), gur(kp*.8+51.))-.5)*.5*kar*smoothstep(2.5, .6, fw)); }
  }
  float nv = max(dot(n, V), .02), nvc = max(dot(nc, V), .02); vec3 R = reflect(-V, n), Rc = reflect(-V, nc);
  vec3 F0 = mix(vec3(m == ${Ke.BOYA} ? .004 : .04), alb, me), dif = alb*(1.-me)*Li*(1.+.35*alb*(1.-ao)); vec2 E = brdf(ro, nv); float so = clamp(pow(nv+ao, exp2(-16.*ro-1.))-1.+ao, 0., 1.); so = mix(so, 1., .06);
  vec3 c = dif+cevre(vP, R, ro)*(F0*E.x+E.y)*so;
  if (co > 0.){ float f0 = m == ${Ke.BOYA} ? .058 : .045, Fc = (f0+(1.-f0)*pow(1.-nvc, 5.))*co, sc = clamp(pow(nvc+ao, exp2(-16.*cr-1.))-1.+ao, 0., 1.); c = c*(1.-Fc)+cevre(vP, Rc, cr)*Fc*mix(sc, 1., .08); }
  c += em;
#ifdef CAMLI
  // saydam cam: yans\u0131ma + kenardan i\xE7eri y\xFCr\xFCyen k\u0131ra\u011F\u0131; kalan\u0131 arkas\u0131n\u0131 g\xF6sterir
  { float Fg = .075+.925*pow(1.-nvc, 5.), k = 1.-vUv.x, d = gur(l*.16)*.55+gur(l*.5)*.3+gur(l*1.3)*.15, b = smoothstep(.70, 1.18, k*(.62+uSnow*.35)+d*.60)*smoothstep(.0, .25, k); vec3 kr = vec3(.72,.76,.82)*Li*(.55+.6*d); b *= .82; c = cevre(vP, Rc, .03)*Fg*mix(1., .15, b)+kr*b; gl_FragColor = vec4(c, clamp(Fg+b+.13, 0., 1.))*uSol; return; }
#endif
  gl_FragColor = vec4(haze(c, length(cameraPosition-vP)), kap);
}`,q0=i=>i>>1^-(i&1);function Cb(i){let t=new DataView(i.buffer,i.byteOffset,i.byteLength),e=t.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),s=4+e,r={};for(let a in n.p){let{o,v:l,f:c,s:h,n:u}=n.p[a],f=s+o,d=(I,L)=>{let R=new L(l*I);for(let U=0;U<I;U++){let V=0,O=f+U*2*l,D=O+l;for(let k=0;k<l;k++)V=V+q0(i[O+k]|i[D+k]<<8)|0,R[k*I+U]=V}return f+=2*I*l,R},m=I=>{let L=new Uint8Array(l*I);for(let R=0;R<I;R++){let U=0;for(let V=0;V<l;V++)U=U+q0(i[f+R*l+V])&255,L[V*I+R]=U}return f+=I*l,L},v=d(3,Int16Array),p=d(2,Int16Array),g=d(2,Uint16Array),_=m(2),y=m(5),M=l<65536?new Uint16Array(c*3):new Uint32Array(c*3),S=0;for(let I=0;I<c*3;I++){let L=0,R=0,U;do U=i[f++],L|=(U&127)<<R,R+=7;while(U&128);M[I]=S-L,L||S++}let b=new Float32Array(l*3),x=new Uint8Array(l*4),T=new Uint8Array(l*4),C=h/32767;for(let I=0;I<l*3;I++)b[I]=v[I]*C;for(let I=0;I<l;I++){for(let L=0;L<4;L++)x[I*4+L]=y[I*5+L];T[I*4]=y[I*5+4],T[I*4+1]=_[I*2],T[I*4+2]=_[I*2+1]}let w=new Ce;w.setAttribute("position",new ee(b,3)),w.setAttribute("nr",new ee(p,2,!0)),w.setAttribute("uv",new ee(g,2,!0)),w.setAttribute("tt",new ee(x,4,!0)),w.setAttribute("gm",new ee(T,4,!1)),w.setIndex(new ee(M,1)),r[a]=w}return{p:r,h:n,base:s}}async function Ib(i){return i[0]===31&&i[1]===139?new Uint8Array(await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()):i}function Y0(i,t,e,n){let r=new Ss(24,{type:Tn}),a=new qi(.3,9e3,r);a.layers.mask=e.layers.mask,a.position.copy(e.position);let o=i.autoClear;i.autoClear=!0,a.update(i,t),i.autoClear=o;let l=new Uint16Array(576*4),c=new Float32Array(576*4),h=()=>({A:Array.from({length:4},()=>[0,0,0,0]),b:[[0,0,0],[0,0,0],[0,0,0],[0,0,0]]}),u=h(),f=h(),d=(v,p,g,_)=>{let y=[1,p[0],p[1],p[2]];for(let M=0;M<4;M++){for(let S=0;S<4;S++)v.A[M][S]+=y[M]*y[S]*_;for(let S=0;S<3;S++)v.b[M][S]+=y[M]*g[S]*_}};for(let v=0;v<6;v++){i.readRenderTargetPixels(r,0,0,24,24,l,v);for(let p=0;p<l.length;p++)c[p]=Oo.fromHalfFloat(l[p]);for(let p=0;p<24;p++)for(let g=0;g<24;g++){let _=2*(g+.5)/24-1,y=2*(p+.5)/24-1,M=Math.sqrt(1+_*_+y*y),S=1/(M*M*M),x=[[1,-y,-_],[-1,-y,_],[_,1,y],[_,-1,-y],[_,-y,1],[-_,-y,-1]][v].map(w=>w/M),T=(p*24+g)*4,C=[Math.min(c[T],4),Math.min(c[T+1],4),Math.min(c[T+2],4)];x[1]>0?(d(u,x,C,S),d(f,x,C,S)):d(f,x,n,S)}}r.dispose();let m=v=>{let p=v.A.map((g,_)=>[...g,...v.b[_]]);for(let g=0;g<4;g++){let _=g;for(let y=g+1;y<4;y++)Math.abs(p[y][g])>Math.abs(p[_][g])&&(_=y);[p[g],p[_]]=[p[_],p[g]];for(let y=0;y<4;y++)if(y!==g){let M=p[y][g]/p[g][g];for(let S=g;S<7;S++)p[y][S]-=M*p[g][S]}}return p.map((g,_)=>[g[4]/g[_],g[5]/g[_],g[6]/g[_]])};return{u:m(u),b:m(f)}}var ol=new W,Pb=new W(0,1,0),Ze=new W,es=new W,ns=new W,Lb=(i=255,t=255,e=255,n=255)=>{let s=new ci(new Uint8Array([i,t,e,n]),1,1);return s.needsUpdate=!0,s},Db=()=>{let t=new Uint8Array(32768),e=1234567;for(let s=0;s<t.length;s++)e=Math.imul(e^e>>>15,2246822519)+2654435769|0,t[s]=e>>>13&255;let n=new ca(t,32,32,32);return n.format=Zi,n.type=rn,n.minFilter=n.magFilter=De,n.wrapS=n.wrapT=n.wrapR=zi,n.unpackAlignment=1,n.generateMipmaps=!1,n.needsUpdate=!0,n},kh=class{constructor(t,e,n,s){this.rn=t,this.getir=s,this.hafif=!!s.hafif,this.kay={},this.dosya={};let r=c=>new ne().set(c[1][0],c[2][0],c[3][0],c[1][1],c[2][1],c[3][1],c[1][2],c[2][2],c[3][2]),a=c=>new W(...c);this.U={uEnv:{value:e},uGur:{value:Db()},uA0:{value:a(n.u[0])},uA1:{value:r(n.u)},uB0:{value:a(n.b[0])},uB1:{value:r(n.b)},uG:{value:a(n.g)},uMirror:ts,uParca:{value:Lb(120,120,120)}};let o=this.golge=new fr(new Uint8Array(5120*s.sira.length).fill(255),64,80,s.sira.length);o.format=Zi,o.type=rn,o.magFilter=De,o.minFilter=_n,o.generateMipmaps=!0,o.unpackAlignment=1,o.needsUpdate=!0,this.boyaS=new Wi,this.boyaC=new Gs(-1,1,1,-1,0,1),this.boyaU={b:{value:null},c:{value:null},r0:{value:new W},r1:{value:new W}};let l=new le(new Ms(2,2),new pe({uniforms:this.boyaU,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:"uniform sampler2D b, c; uniform vec3 r0, r1; varying vec2 v; void main(){ vec3 m = texture2D(b, v).rgb; vec4 s = texture2D(c, v); vec3 k = mix(r0, r1, m.r); k = mix(k, vec3(.0095,.010,.0115), m.g); vec3 t = mix(s.rgb/12.92, pow((s.rgb+.055)/1.055, vec3(2.4)), step(.04045, s.rgb)); k = mix(k, t*.92, s.a); gl_FragColor = vec4(sqrt(k), m.b); }"}));l.frustumCulled=!1,this.boyaS.add(l)}_al(t,e){return this.dosya[t]||(this.dosya[t]=e().catch(n=>{throw delete this.dosya[t],n}))}_model(t,e){return this._al(t+e,()=>this.getir.bin("arac-"+t+e+".json").then(Ib).then(Cb))}_temel(t){return this._al(t+":",async()=>{let e=this.hafif?"-h":"",[n,s,r,a]=await Promise.all([this._model(t,"-h"),...["b","c","y"].map(v=>this.getir.resim(t+"-"+v+e+".webp"))]),o=n.h,l=o.golge,c=o.yuva,h=v=>Uint8Array.from(atob(v),p=>p.charCodeAt(0)),u=(v,p,g)=>{let _=new ci(v,p,g,Zi,rn);return _.minFilter=_.magFilter=De,_.unpackAlignment=1,_.needsUpdate=!0,_},f=h(l.d),d=u(f,l.nx,l.nz),m=u(h(c.d),c.nf,c.ny);return d.generateMipmaps=!0,d.minFilter=_n,m.wrapS=zi,this.golge.image.data.set(f,5120*this.getir.sira.indexOf(t)),this.golge.needsUpdate=!0,this.kay[t]={h:o,p:[null,n.p,null],b:s,c:r,y:a,golge:d,yuva:m}})}async yukle(t){let e=await this._temel(t);return!this.hafif&&!e.p[0]&&(e.p[0]=(await this._model(t,"")).p),e}async yukleRakip(t){let e=await this._temel(t);return e.p[2]||(e.p[2]=(await this._model(t,"-u")).p),e}bosalt(t){for(let e in this.kay){let n=this.kay[e];for(let s of n.p)if(s)for(let r in s)s[r].dispose();for(let s of[n.b,n.c,n.y,n.golge,n.yuva])s.dispose()}this.kay={},this.dosya={},this.hafif=t}hazir(t){let e=this.kay[t];return!!e&&(this.hafif||!!e.p[0])}hazirRakip(t){let e=this.kay[t];return!!e&&!!e.p[2]}boya(t,e,n){let s=[...e,...n].join();if(t.renk===s)return;t.renk=s;let r=this.rn,a=this.boyaU;a.b.value=t.b,a.c.value=t.c,a.r0.value.set(...e),a.r1.value.set(...n);let o=r.getRenderTarget(),l=r.autoClear;r.setRenderTarget(t.rt),r.autoClear=!1,r.render(this.boyaS,this.boyaC),r.setRenderTarget(o),r.autoClear=l}},ll=class{constructor(t,e=!1){this.depo=t,this.rakip=e,this.arac={},this.a=null,this.sec=null,this.U={...t.U,uAcc:{value:new W(.86,.85,.8)},uBrake:{value:0},uSnow:{value:.35},uYer:{value:0},uAr:{value:new oe(0,0,0,1)},uSol:{value:1},uKat:{value:1}},this.g=new hn,this.duz=[-1,-1],this.pv=null}yukle(t){return this.rakip?this.depo.yukleRakip(t):this.depo.yukle(t)}hazir(t){return this.rakip?this.depo.hazirRakip(t):this.depo.hazir(t)}kur(t){let e=this.depo.kay[t],{h:n,b:s,c:r,y:a}=e,o={id:t,K:e,h:n,b:s,c:r,gv:new hn,renk:"",parca:[]},l=this.rakip?s.image.width>>1:s.image.width;o.rt=new nn(l,l,{depthBuffer:!1,generateMipmaps:!0,minFilter:_n,magFilter:De,anisotropy:8});let c={...this.U,uBoya:{value:o.rt.texture},uKab:{value:a},uGolge:{value:e.golge},uYuva:{value:e.yuva},uYuvaK:{value:0},uHiz:{value:0},uEks:{value:new W(1,0,0)},uTk:{value:new oe(1,0,1,1)},uLas:{value:new oe(n.r,n.dis||5,n.rj||n.r*.6,0)},uKarY:{value:new Rt(n.yw-n.r+40,n.yw+n.r*.75)}},h=(v,p={})=>new pe({uniforms:{...c,...p},defines:v,vertexShader:Ab,fragmentShader:Rb,side:ke}),u=o.m=h({}),f=h({KABARTI:1,GOVDE:1}),d=v=>e.p[1][v]||e.p[0]&&e.p[0][v],m=(v,p)=>{let g={ad:v,mt:p,matrix:new ge,L:[null,null,null],ayna:v==="govde"||v==="cam"||!!p.defines.TEKER};return o.parca.push(g),g};if(m("govde",f),d("cam")){let v=h({CAMLI:1});v.transparent=!0,v.depthWrite=!1,v.blending=va,v.blendSrc=yr,v.blendDst=Mr,v.blendSrcAlpha=Nc,v.blendDstAlpha=yr,m("cam",v)}return o.w=[0,1,2,3].map(v=>{let p=v<2?"on":"arka",g={value:new oe(1,0,v%2?-1:1,n.hw*.001)},_={value:0},y={value:new W(1,0,0)},M=m(d("teker_"+p)?"teker_"+p:"teker",h({TEKER:1},{uTk:g,uYuvaK:{value:v<2?0:1},uHiz:_,uEks:y})),S={t:M,tk:g,hz:_,ek:y,e:void 0,iki:{}};d("porya_"+p)&&(S.porya=m("porya_"+p,u));for(let b in n.bag[p])!b.startsWith("amor")&&d(b)&&!(n.dingil&&(b==="rot"||b==="saft"))&&(S.iki[b]=m(b,u));return S.am=["amor","amor2"].filter(b=>n.bag[p][b]).map(b=>({k:b,o:[m("amU_"+p,u),m("amA_"+p,u),m("yay_"+p,u)]})),S}),n.dingil&&(o.din=["on","arka"].map(v=>{let p=n.bag[v],g={o:m("dingil_"+v,u),iki:{}};v==="on"&&d("cekme")&&(g.cek=m("cekme",u));for(let _ of["saft","rot"])p[_]&&d(_)&&(g.iki[_]=m(_,u));return g})),o.gv.visible=!1,this.g.add(o.gv),o}_agac(t){for(let e of t.parca)for(let n=0;n<3;n++)if(!e.L[n]&&t.K.p[n]&&t.K.p[n][e.ad]){let s=e.L[n]=new le(t.K.p[n][e.ad],e.mt);s.matrix=e.matrix,s.matrixAutoUpdate=!1,s.frustumCulled=!1,s.visible=!1,e.mt.transparent&&(s.renderOrder=5),t.gv.add(s)}t.say=t.K.p.filter(Boolean).length}duzey(t,e){let n=this.sec;if(!n)return;let s=n.say!==n.K.p.filter(Boolean).length;if(s&&this._agac(n),!(!s&&this.duz[0]===t&&this.duz[1]===e&&n.az===this.depo.hafif)){this.duz=[t,e],n.az=this.depo.hafif;for(let r of n.parca){let a=r.L,o=a[t]||(t===0?a[1]:null),l=n.az&&!r.ayna?null:a[e]||(e===2&&r.ayna?a[1]:null);for(let c of a)c&&(c.layers.mask=(c===o?1<<rl:0)|(c===l?1<<mn:0),c.visible=c.layers.mask!==0)}}}kay(t){let e=this.sec,n=this.a&&this.a.fiz;if(!e||!n)return[0,0];let s=e.kayma||(e.kayma=[e.h.tw*.001-n.tw,e.h.wb*.001-n.wb]);return[t%2?-s[0]:s[0],t<2?s[1]:-s[1]]}bosalt(){for(let t in this.arac){let e=this.arac[t];this.g.remove(e.gv),e.rt.dispose();for(let n of e.parca)n.mt.dispose()}this.arac={},this.sec=null,this.duz=[-1,-1]}silik(t,e){let n=this.sec,s=t<.999;if(this.U.uSol.value=t,this.U.uKat.value=Math.max(1,e),n&&!!n.sil!==s){n.sil=s;for(let r of n.parca)r.mt.transparent||(r.mt.alphaToCoverage=s)}}showAll(t){for(let e in this.arac)this.arac[e].gv.visible=t||this.arac[e]===this.sec}setCar(t,e,n){if(this.a=t,this.col=e||this.col,this.acc=n||this.acc,!this.hazir(t.id))return this.sec=null,this.showAll(!1),this.yukle(t.id).then(()=>{this.a===t&&(this.setCar(t),this.geldi&&this.geldi(t.id))},r=>{console.warn(r),this.a===t&&this.gelmedi&&this.gelmedi(t.id)}),!1;let s=this.sec=this.arac[t.id]||(this.arac[t.id]=this.kur(t.id));this.duz=[-1,-1],this.duzey(...this.rakip?[1,2]:this.depo.hafif?[1,1]:[0,1]),this.showAll(!1),this.depo.boya(s,this.col,this.acc),this.U.uAcc.value.set(...this.acc);for(let r of s.w)r.h=void 0;return this.pv=null,!0}_iki(t,e,n,s){Ze.set(n[0]-e[0],n[1]-e[1],n[2]-e[2]);let r=Ze.length();Ze.divideScalar(r),es.crossVectors(Ze,Pb).normalize(),ns.crossVectors(es,Ze);let a=r/s;t.matrix.set(Ze.x*a,ns.x,es.x,e[0],Ze.y*a,ns.y,es.y,e[1],Ze.z*a,ns.z,es.z,e[2],0,0,0,1)}update(t,e,n=0){let s=this.sec;if(!s)return;let r=this.g,a=this.a,o=a.fiz,l=s.h,c=.001;r.position.set(t.p[0],t.p[1],t.p[2]),r.quaternion.set(t.q[0],t.q[1],t.q[2],t.q[3]);let h=this.U;h.uBrake.value+=((t.brk>.1?1:0)-h.uBrake.value)*Math.min(1,e*18),h.uYer.value=n,ol.set(0,0,1).applyQuaternion(r.quaternion);{let f=Math.hypot(ol.x,ol.z)||1;h.uAr.value.set(t.p[0],t.p[2],ol.x/f,ol.z/f)}for(let f=0;f<4;f++){let d=s.w[f],m=t.wh[f].e;d.h=d.h===void 0?m:d.h+(m-d.h)*Math.min(1,e*45)}{let f=0;for(let d of s.w)f=Math.max(f,d.h-o.e0-(l.pay||60)*c);for(let d of s.w)d.e=d.h-f;f>0&&(ns.set(0,f,0).applyQuaternion(r.quaternion),r.position.add(ns))}let u=l.dingil?[0,1].map(f=>{let d=o.drop+s.w[f*2].e,m=o.drop+s.w[f*2+1].e,v=Math.atan2(d-m,2*l.tw*c);return{y:(d+m)/2,a:v,c:Math.cos(v),s:Math.sin(v)}}):null;for(let f=0;f<4;f++){let d=s.w[f],m=f%2?-1:1,v=f<2,p=v?"on":"arka",g=l.bag[p],_=(v?l.wb:-l.wb)*c,y=u&&u[v?0:1],M=y?y.y+m*y.s*l.tw*c:o.drop+d.e,S=M-l.yw*c,b=v?t.steer:0,x=Math.cos(b),T=Math.sin(b),C=m*l.tw*c*(y?y.c:1),w=y?y.a:m*-(d.e-o.e0)*(l.kamber||0),I=Math.cos(w),L=Math.sin(w),R=t.wh[f].ang,U=Math.cos(R),V=Math.sin(R),O=[I*x,-L,I*T,L*x,I,L*T,-T,0,x];d.porya&&d.porya.matrix.set(O[0]*m,O[1],O[2],C,O[3]*m,O[4],O[5],M,O[6]*m,O[7],O[8],_,0,0,0,1);{let P=m>0?1:-1,z=U,Y=V*P,st=[P,0,0,0,z,-Y,0,P*Y,P*z];if(d.t.matrix.set(O[0]*st[0]+O[1]*st[3]+O[2]*st[6],O[0]*st[1]+O[1]*st[4]+O[2]*st[7],O[0]*st[2]+O[1]*st[5]+O[2]*st[8],C,O[3]*st[0]+O[4]*st[3]+O[5]*st[6],O[3]*st[1]+O[4]*st[4]+O[5]*st[7],O[3]*st[2]+O[4]*st[5]+O[5]*st[8],M,O[6]*st[0]+O[7]*st[3]+O[8]*st[6],O[6]*st[1]+O[7]*st[4]+O[8]*st[7],O[6]*st[2]+O[7]*st[5]+O[8]*st[8],_,0,0,0,1),d.tk.value.set(z,Y,P,l.hw*c),d.ek.value.set(O[0],O[3],O[6]).applyQuaternion(r.quaternion),e>0){let q=Math.abs(R-(d.a0??R))/e/60,H=Math.min(1,Math.max(0,(q*(l.nd||20)/6.283-.35)/1.9));d.a0=R,d.hz.value+=(H*H*(3-2*H)*.9-d.hz.value)*Math.min(1,e*14)}}let D=(P,z=m)=>[P[0]*z*c,P[1]*c,P[2]*c],k=(P,z=m)=>{let Y=P[0]*z*c,st=(P[1]-l.yw)*c;return[Y*y.c-st*y.s,y.y+Y*y.s+st*y.c,P[2]*c]},F=P=>{let z=(P[0]-l.tw)*m*c,Y=P[2]*c-_;return[C+z*x+Y*T,P[1]*c+S,_-z*T+Y*x]};for(let P in d.iki){let z=D(g[P][0]),Y=y?k(g[P][1]):P==="rot"?F(g[P][1]):[g[P][1][0]*m*c,g[P][1][1]*c+S,g[P][1][2]*c];P==="rot"&&(z[0]-=b*.022),this._iki(d.iki[P],z,Y,l.boy[P]*c)}for(let{k:P,o:z}of d.am){let Y=g[P],st=D(Y[0]),q=y?k(Y[1]):D(Y[1]);y||(q[1]+=S*(Y[1][0]-g.alt[0][0])/(g.alt[1][0]-g.alt[0][0])),Ze.set(st[0]-q[0],st[1]-q[1],st[2]-q[2]);let H=Ze.length();Ze.divideScalar(H),es.set(-Ze.z*Ze.x,-Ze.z*Ze.y,1-Ze.z*Ze.z).normalize(),ns.crossVectors(Ze,es);let[K,ot]=l.yay[p].map(ut=>ut*c),it=(ut,Lt,gt)=>ut.matrix.set(ns.x,Ze.x*gt,es.x,Lt[0],ns.y,Ze.y*gt,es.y,Lt[1],ns.z,Ze.z*gt,es.z,Lt[2],0,0,0,1);it(z[0],st,1),it(z[1],q,1),it(z[2],[q[0]+Ze.x*ot,q[1]+Ze.y*ot,q[2]+Ze.z*ot],Math.max(.2,(H-K-ot)/(l.yayL[p]*c))*l.yayL[p])}if(y&&!(f%2)){let P=s.din[v?0:1];P.o.matrix.set(y.c,-y.s,0,0,y.s,y.c,0,y.y,0,0,1,_,0,0,0,1);let z=-.029*T;P.cek&&P.cek.matrix.set(y.c,-y.s,0,z*y.c,y.s,y.c,0,y.y+z*y.s,0,0,1,_,0,0,0,1);for(let Y in P.iki){let st=k(g[Y][1],1);Y==="rot"&&(st[0]+=z*y.c,st[1]+=z*y.s),this._iki(P.iki[Y],D(g[Y][0],1),st,l.boy[Y]*c)}}}}};var K0={u:[[.3439,.3295,.3192],[.1522,.1413,.1529],[.0455,.2868,.7239],[-.1074,-.1238,-.1478]],b:[[.3299,.4049,.5546],[.0761,.0706,.0764],[.0608,.1379,.2803],[-.0537,-.0619,-.0739]]};var Bh=class{constructor(t=3600){this.max=t,this.n=0;let e=()=>new Float32Array(t);this.x=e(),this.y=e(),this.z=e(),this.vx=e(),this.vy=e(),this.vz=e(),this.l=e(),this.L=e(),this.s=e(),this.k=new Uint8Array(t),this.r=e();let n=new Ti;n.setAttribute("position",new ee(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3)),n.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(t*4),this.B=new Float32Array(t*4),this.C=new Float32Array(t*3);let s=(a,o)=>{let l=new bn(a,o);return l.setUsage(_a),l};this.a=s(this.A,4),this.b=s(this.B,4),this.c=s(this.C,3),n.setAttribute("a",this.a),n.setAttribute("b",this.b),n.setAttribute("c",this.c),n.instanceCount=0,this.g=n;let r=new pe({transparent:!0,depthWrite:!1,blending:va,blendSrc:yr,blendDst:Mr,uniforms:{tB:{value:null}},vertexShader:`attribute vec4 a; attribute vec4 b; attribute vec3 c; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; varying float vY; void main(){ vec4 q = viewMatrix*vec4(a.xyz, 1.); float s = sin(b.y), k = cos(b.y); vec2 e = mat2(k, s, -s, k)*position.xy;
      if (b.z > .5){ vec3 v = mat3(viewMatrix)*c; vec2 d = normalize(v.xy+1e-4); float l = 1.+min(length(v)*b.w, 7.); e = d*position.y*l+vec2(d.y, -d.x)*position.x*.55; } q.xy += e*a.w; vY = a.y+(transpose(mat3(viewMatrix))*vec3(e*a.w, 0.)).y; vU = position.xy; vB = b; vD = -q.z; vH = a.y; gl_Position = projectionMatrix*q; }`,fragmentShader:qe+`uniform sampler2D tB; varying vec2 vU; varying vec4 vB; varying float vD; varying float vH; varying float vY; void main(){ float r = length(vU); if (r > 1.) discard; float a; vec3 c;
        if (vB.z < .5){ vec3 n = texture2D(tB, vU*.13+vB.y*.37).rgb; float d = 1.-r; a = smoothstep(0., .75, d)*(.30+1.1*smoothstep(.32, .70, n.r+(n.g-.5)*.5)); a *= vB.x*smoothstep(-.002, .055, vY); c = vec3(.90,.93,.96)*(AMB_UP*.80+AMB_SD*.32); }
        else if (vB.z < 1.5){ a = smoothstep(1., .6, r)*vB.x; c = vec3(1.05,1.10,1.15)*AMB_UP; }
        else { a = smoothstep(1., .3, r)*vB.x*.75; c = mix(vec3(.10,.17,.20), vec3(.80,.92,1.05)*AMB_UP*1.25, .35+.65*smoothstep(.75, .2, length(vU-vec2(-.25,.3)))); }
        a *= smoothstep(.10, .45, vD); a = clamp(a, 0., 1.); if (a < .004) discard; gl_FragColor = vec4(haze(c, vD)*a, a); }`});this.o=new le(n,r),this.o.frustumCulled=!1,this.o.renderOrder=6,this.o.layers.enable(mn),this.acc=[0,0,0,0],this.sun=0}put(t,e,n,s,r,a,o,l,c){let h=this.n;h>=this.max?h=Math.floor(Math.random()*this.max):this.n++,this.x[h]=t,this.y[h]=e,this.z[h]=n,this.vx[h]=s,this.vy[h]=r,this.vz[h]=a,this.s[h]=o,this.l[h]=0,this.L[h]=l,this.k[h]=c,this.r[h]=Math.random()*6.283}wheel(t,e,n=this.acc,s=1){let r=Math.random;for(let a=0;a<4;a++){let o=t.wh[a];if(!o.on||o.t<0){n[a]=0;continue}let l=o.slip,c=t.speed,h=o.t===2?2.2:o.t===1||o.t===3?1.05:.55,u=(Math.max(0,l-.7)*22+(o.t===2?c*7:c*.9))*h;u=Math.min(u,230)*s,n[a]+=u*e;let f=Math.floor(n[a]);n[a]-=f,f>9&&(f=9);let d=t.R,m=d[2],v=d[8],p=d[0],g=d[6];for(let _=0;_<f;_++){let y=-o.sx*(.1+.34*r()),M=-o.sy*(.12+.3*r()),S=.22+.1*l,b=t.v[0]*.3+m*y+p*M+(r()-.5)*S,x=t.v[2]*.3+v*y+g*M+(r()-.5)*S,T=.25+r()*(.35+.2*Math.min(6,l))*(o.t===2?1.35:1),C=r(),w=(r()-.5)*.06,I=(r()-.5)*.06;C<.68?this.put(o.gx+w,.012+o.gy,o.gz+I,b,T*.75,x,.02+.03*r(),.45+.75*r(),0):this.put(o.gx+w,.012+o.gy,o.gz+I,b*1.35,T*1.5,x*1.35,.0022+.0042*r()**2,.35+.5*r(),1)}}}puff(t,e,n,s,r,a,o){let l=Math.random;for(let c=0;c<a;c++){let h=l()*6.283,u=o*(.4+l());this.put(t+Math.cos(h)*.09,e+.015,n+Math.sin(h)*.09,s*.35+Math.cos(h)*u,.2+l()*o*.55,r*.35+Math.sin(h)*u,.03+.05*l(),.5+.7*l(),0),c%2&&this.put(t,e+.02,n,s*.5+Math.cos(h)*u*1.6,.6+l()*o*1.4,r*.5+Math.sin(h)*u*1.6,.003+.005*l(),.6*l()+.3,1)}}splash(t,e,n,s,r){let a=Math.random;for(let o=0;o<260*Math.min(1.3,r);o++){let l=a()*6.283,c=(.3+1.4*a())*(.6+r*.7),h=a()**.6;this.put(t+Math.cos(l)*.14*a(),Pn+.01,e+Math.sin(l)*.2*a(),n*.28*a()+Math.cos(l)*c,(1.1+2.6*h)*(.55+.45*r),s*.28*a()+Math.sin(l)*c,.004+.012*a()**2,.5+.8*a(),2)}for(let o=0;o<40;o++){let l=a()*6.283,c=.4+a();this.put(t+Math.cos(l)*.1,Pn+.03,e+Math.sin(l)*.1,Math.cos(l)*c,.5+1.3*a(),Math.sin(l)*c,.05+.06*a(),.4+.5*a(),0)}}update(t){let{A:e,B:n,C:s}=this,r=0;for(let a=0;a<this.n;a++){let o=this.l[a]+t;if(o>=this.L[a])continue;let l=this.k[a],c=l===0?2.6:l===1?.9:.35,h=l===0?1.5:9.81,u=this.vx[a]*Math.exp(-c*t),f=this.vz[a]*Math.exp(-c*t),d=this.vy[a]*(l===0?Math.exp(-2*t):1)-h*t,m=this.y[a]+d*t,v=this.x[a]+u*t,p=this.z[a]+f*t;if(m<.004){if(l===2&&fi(v,p))continue;m=.004,d=l===1?-d*.35:0,u*=.75,f*=.75}this.x[r]=v,this.y[r]=m,this.z[r]=p,this.vx[r]=u,this.vy[r]=d,this.vz[r]=f,this.l[r]=o,this.L[r]=this.L[a],this.s[r]=this.s[a],this.k[r]=l,this.r[r]=this.r[a];let g=o/this.L[a],_=l===0?this.s[a]*(1+4.2*Math.sqrt(g)):this.s[a];e[r*4]=v,e[r*4+1]=Math.max(m,_*.3),e[r*4+2]=p,e[r*4+3]=_,n[r*4]=l===0?.3*(1-g)**1.3*Math.min(1,o*26):Math.min(1,(1-g)*3),n[r*4+1]=this.r[a],n[r*4+2]=l,n[r*4+3]=l===2?.55:.3,s[r*3]=u,s[r*3+1]=d,s[r*3+2]=f,r++}this.n=r,this.g.instanceCount=r;for(let[a,o]of[[this.a,4],[this.b,4],[this.c,3]])a.clearUpdateRanges(),a.addUpdateRange(0,Math.max(1,r)*o),a.needsUpdate=!0}clear(){this.n=0}};var Na={motor:{ton:2443.8,oran:[.36,.62,1]},disli:4825,loops:{motor2:{a:.14,P:2.141156,dBA:-24},motor1:{a:2.73116,P:2.207313,dBA:-24},motor0:{a:5.38847,P:2.419281,dBA:-24},disli:{a:8.25775,P:2.078031,dBA:-24},aktar:{a:10.78578,P:4,dBA:-24},kayma:{a:15.23578,P:5,dBA:-24},citir:{a:20.68578,P:4,dBA:-25.6},kar:{a:25.13578,P:6,dBA:-26.4},hava:{a:31.58578,P:7,dBA:-24}},ones:{cat0:[39.03578,.304,0],cat1:[39.43978,.344,0],cat2:[39.88378,.364,0],cat3:[40.34778,.404,0],cat4:[40.85178,.51,0],cat5:[41.46178,.43,0],ping0:[41.99178,2.2,0],ping1:[44.29178,2.2,0],ping2:[46.59178,2.4,0],ping3:[49.09178,2.6,0],ping4:[51.79178,2.6,0],gum0:[54.49178,1.2,0],su0:[55.79178,2.4,-9],su1:[58.29178,1.7,-.3],su2:[60.09178,.8361,-.9],su3:[61.02788,1.0507,-4],tok0:[62.17859,.344,-4.4],tok1:[62.62259,.344,-2.5],tok2:[63.06659,.344,-5.1],tok3:[63.51059,.344,-3.1],tok4:[63.95459,.344,-5.2],carp0:[64.39859,.366,-.5],carp1:[64.86459,.606,0],carp2:[65.57059,.486,0],carp3:[66.15659,.486,0],carp4:[66.74259,.666,0],carp5:[67.50859,.266,0],servo0:[67.87459,.13,0],servo1:[68.10456,.17,0],servo2:[68.37456,.1,0],servo3:[68.57456,.21,0],kar0:[68.88456,.3713,0],kar1:[69.35591,.3713,0],kar2:[69.82725,.3713,0],kar3:[70.29859,.3713,-.9],kar4:[70.76994,.3713,0],bip:[71.24128,.4244,0],say:[71.76569,.24,0],basla:[72.10569,.85,0],tur:[73.05569,1.6,0],turiyi:[74.75569,1.8,0],bitis:[76.65569,2.9489,0],rekor:[79.70462,3.3328,0],can:[83.13747,3.1587,0],kab:[86.39619,2.7,0],ters:[89.19619,.47,0],vuu:[89.76619,.4261,0],gum1:[90.29225,.5268,-6.5],gum2:[90.91906,.5413,-9.8],tik:[91.56034,.0971,-.8],sec:[91.75747,.0496,0],cik:[91.90706,.061,0]},ruzgar:{P:40},kaynak:["125401","151470","262770","263913","269251","321412","364700","444017","444018","455105","504585","52143","52146","52147","52148","52149","52150","52151","655958","723999","impact-sounds","interface-sounds","kenney","oga"]};var Je={bpm:143,olcu:1.678321678,blok:8,son:96,fs:48e3,kare:1152,bayt:384,bas:10321,kareler:6732};var Ai=Je.olcu,Ua=.008,Oh=.003,Nb=2.5,Z0=5,vd=i=>Math.pow(10,i/20),Ub=Ai/4,Hh=Ai/2,cl=3*Hh,J0=[0,.5,1],Fb=vd(-5),zh=class{constructor(){this.raw=null,this.c=null,this.par=[],this.blok=new Map,this.sinir=5,this.im={a:40,t:0},this.m="",this.izg=0,this.vurus=-9,this.ikinci=!1,this.islak=!1,this.durak=!1,this.duzey=2,this.sayac=0;try{let t=localStorage.getItem("buzrc.muzik");t!==null&&+t>=0&&+t<=2&&(this.duzey=+t)}catch{}}kur(t,e){let n=(l,c)=>{let h=t.createGain();return h.gain.value=l,h.connect(c),h},s=l=>{let c=t.createBiquadFilter();return c.type="lowpass",c.frequency.value=700,c.Q.value=.55,c.connect(l),c};this.c=t,this.par=[],this.duz=n(J0[this.duzey],e),this.kisma=n(1,this.duz),this.hal=n(0,this.kisma);let r=s(this.hal),a=s(r);this.f=[a.frequency,r.frequency],this.gir=a,this.tavan=Math.min(2e4,t.sampleRate*.45);let o=this.m;this.m="",o&&this.mod(o)}yukle(t){this.raw=t,this.tik()}kare0(t){return Math.max(0,Math.floor((Je.bas+t*Je.blok*Ai*Je.fs)/Je.kare)-Z0)}coz(t){let e=this.blok.get(t);if(e)return e.son=++this.sayac,e.p;if(!this.raw||!this.c)return null;let n=this.kare0(t),s=Math.min(Je.kareler,Math.ceil((Je.bas+(t+1)*Je.blok*Ai*Je.fs)/Je.kare)+Z0),r=this.raw.slice(n*Je.bayt,s*Je.bayt);if(e={buf:null,son:++this.sayac,p:null},this.blok.set(t,e),e.p=new Promise((a,o)=>{let l=this.c.decodeAudioData(r,a,o);l&&l.catch&&l.catch(o)}).then(a=>{e.buf=a},a=>{console.warn("m\xFCzik par\xE7as\u0131 \xE7\xF6z\xFClemedi",t,a),e.bozuk=!0}),this.blok.size>this.sinir){let a=null;for(let[o,l]of this.blok)l.buf&&o!==t&&(!a||l.son<a[1].son)&&(a=[o,l]);a&&this.blok.delete(a[0])}return e.p}sonraki(t){return this.m==="menu"||this.m==="bitti"?t>=56||t<40?40:t:this.m==="son"?t>=Je.son?64:t:t===80&&!this.ikinci?(this.ikinci=!0,0):t>=Je.son?0:t}koy(t,e,n,s){let r=this.c,a=Math.floor(t/Je.blok+1e-9),o=r.createBufferSource(),l=r.createGain(),c=n-Oh-Ua,h=n+(e-t)*Ai,u=Math.max(r.currentTime,c),f=(Je.bas+t*Ai*Je.fs-this.kare0(a)*Je.kare)/Je.fs+(u-n);o.buffer=s,o.connect(l),l.connect(this.gir),l.gain.setValueAtTime(0,u),l.gain.linearRampToValueAtTime(1,u+Ua),l.gain.setValueAtTime(1,h-Oh-Ua),l.gain.linearRampToValueAtTime(0,h-Oh),o.start(u,Math.max(0,f)),this.par.push({a:t,b:e,t:n,te:h,s:o,g:l}),this.izg=n+(Math.ceil(t-1e-9)-t)*Ai}kes(t){for(let e of this.par)if(!(e.te<=t+.001)){if(e.t>=t-.001){e.g.disconnect();try{e.s.stop()}catch{}}else{let n=Math.max(this.c.currentTime,t-Oh-Ua);e.g.gain.cancelScheduledValues(n),e.g.gain.setValueAtTime(1,n),e.g.gain.linearRampToValueAtTime(0,n+Ua);try{e.s.stop(n+Ua+.01)}catch{}}e.te=Math.min(e.te,t)}this.par=this.par.filter(e=>e.te>e.t)}gecis(t,e){this.kes(e),this.im={a:t,t:e},this.tik()}olcuBasi(t=.05){let e=this.c.currentTime+t;return this.izg+Math.ceil((e-this.izg)/Ai-1e-6)*Ai}sekizlik(t=.02){if(!this.c||!this.calar())return 0;let e=this.c.currentTime,n=Ub/2;return this.izg+Math.ceil((e+t-this.izg)/n)*n-e}calar(){if(!this.c||!this.duzey)return!1;let t=this.c.currentTime;return this.par.some(e=>e.t<=t&&e.te>t)}tik(){let t=this.c;if(!t||!this.raw||!this.m)return;let e=t.currentTime;this.par.length&&this.par[0].te<e-.3&&(this.par=this.par.filter(n=>n.te>e-.3));for(let n=0;n<6&&this.im.t<e+Nb;n++){let s=this.im;if(s.t<e+.012){let l=Math.ceil(s.a+1e-9)-s.a||1;s.a+=l,s.t+=l*Ai,Math.abs(s.a%Je.blok)<1e-6&&(s.a=this.sonraki(s.a)),n--;continue}let r=Math.floor(s.a/Je.blok+1e-9),a=this.blok.get(r);if(!a||!a.buf){if(a&&a.bozuk){this.raw=null;return}this.coz(r);break}a.son=++this.sayac;let o=(r+1)*Je.blok;this.koy(s.a,o,s.t,a.buf),this.im={a:this.sonraki(o),t:s.t+(o-s.a)*Ai}}this.coz(Math.floor(this.im.a/Je.blok+1e-9))}hazirla(...t){for(let e of t)this.coz(e)}renk(t){let e=this.c;if(!e)return;let n=e.currentTime,s=this.m,r=this.durak?[480,-11,.1]:this.islak?[360,0,.05]:s==="menu"?[900,-2,.3]:s==="bitti"?[3200,-2,.5]:s==="say"?[this.tavan,0,.3]:[this.tavan,0,.16];for(let l of this.f){let c=Math.max(60,l.value);l.cancelScheduledValues(n),l.setValueAtTime(c,n),s==="say"&&!this.durak?l.exponentialRampToValueAtTime(r[0],n+(t||.4)):l.setTargetAtTime(r[0],n,r[2])}let a=this.hal.gain,o=a.value;a.cancelScheduledValues(n),a.setValueAtTime(o,n),a.setTargetAtTime(Fb*vd(r[1]),n,s==="say"?.12:r[2])}kis(t,e=.12,n=.22){if(!this.c)return;let s=this.kisma.gain,r=this.c.currentTime;if(s.cancelAndHoldAtTime)s.cancelAndHoldAtTime(r);else{let a=s.value;s.cancelScheduledValues(r),s.setValueAtTime(a,r)}s.setTargetAtTime(vd(-t),r,.012),s.setTargetAtTime(1,r+e,n)}mod(t){let e=this.m;if(t===e&&t!=="say")return;this.m=t;let n=this.c;if(!n)return;let s=n.currentTime;if(t==="menu")this.islak=!1,this.par.length?this.gecis(40,this.olcuBasi()):this.im={a:40,t:s+.08},this.hazirla(5,6,7,8);else if(t==="say"){let r=s+.04;this.islak=!1,this.ikinci=!1,this.vurus=r+cl,this.gecis(62.5,r),this.hazirla(7,8)}else t==="yaris"?Math.abs(s-this.vurus)>.6&&this.gecis(64,s+.015):t==="son"?this.gecis(63,this.olcuBasi()):t==="bitti"&&(this.islak=!1,this.kis(10,2.3,.6),this.gecis(40,this.olcuBasi(.4)));this.renk(cl),this.tik()}sayimYeri(){return this.c&&this.m==="say"&&this.par.length?cl-(this.vurus-this.c.currentTime):null}su(t){t!==this.islak&&(this.islak=t,this.renk())}dur(t){t!==this.durak&&(this.durak=t,this.renk())}setDuzey(t){this.duzey=t;try{localStorage.setItem("buzrc.muzik",String(t))}catch{}this.c&&this.duz.gain.setTargetAtTime(J0[t],this.c.currentTime,.06)}};var xd=i=>Math.pow(10,i/20),Oe=(i,t,e)=>Math.min(e,Math.max(t,i)),ni=(i,t,e)=>{let n=Oe((e-i)/(t-i),0,1);return n*n*(3-2*n)},Ne=(i,t)=>i+Math.random()*(t-i),Vh=[0,.42,1],kb=-24,$0=Na.motor.oran,Bb=Na.motor.ton,Ob=3.83,zb=.72,j0={perde:1,motor:1,disli:1,aktar:1,top:17.2,tok:1,alt:.35},Gh=class{constructor(){this.level=2,this.ok=!1,this.raw=null,this.err="",this.v=j0,this.rs=0,this.st=0,this.servoT=0,this.wet=0,this.pingT=14,this.live=!1,this.bik=0,this.th0=0,this.hv=0,this.vu=!1,this.sus=!1,this.uyk=!1,this.muz=new zh;try{let t=localStorage.getItem("buzrc.ses2");t!==null&&+t>=0&&+t<=2&&(this.level=+t)}catch{}}async load(t){try{let[e,n]=await Promise.all([t("ses.mp3"),t("ruzgar.mp3")]);this.raw=[e,n];let s=window.AudioContext||window.webkitAudioContext;if(!s){this.err="taray\u0131c\u0131 ses desteklemiyor";return}await this.build(new s)}catch(e){this.err=String(e&&e.message||e),console.warn("ses y\xFCklenemedi",e)}}async loadMuz(t){try{let e=await t("muzik.mp3");this.muz.yukle(e)}catch(e){console.warn("m\xFCzik y\xFCklenemedi",e)}}decode(t,e){return new Promise((n,s)=>{let r=t.decodeAudioData(e.slice(0),n,s);r&&r.catch&&r.catch(s)})}async build(t){let[e,n]=await Promise.all([this.decode(t,this.raw[0]),this.decode(t,this.raw[1])]);this.ctx=t,this.buf=e,this.wbuf=n;let s=e.getChannelData(0),r=Math.min(s.length,Math.round(e.sampleRate*.13)),a=0,o=0;for(let U=0;U<r;U++){let V=Math.abs(s[U]);V>o&&(o=V,a=U)}this.base=o>.12?a/e.sampleRate:.02;let l=(U,V)=>{let O=t.createGain();return O.gain.value=U,O.connect(V),O},c=(U,V,O,D)=>{let k=t.createBiquadFilter();return k.type=U,k.frequency.value=V,k.Q.value=O,k.connect(D),k},h=t.createWaveShaper(),u=2049,f=new Float32Array(u),d=.72;for(let U=0;U<u;U++){let V=U/(u-1)*2-1,O=Math.abs(V);f[U]=Math.sign(V)*(O<=d?O:d+(1-d)*Math.tanh((O-d)/(1-d)))}h.curve=f,h.connect(t.destination),this.btn=l(Vh[this.level]*1.6,h),this.muz.kur(t,h),clearInterval(this.saat),t.startRendering||(this.saat=setInterval(()=>this.muz.tik(),200));let m=t.createDynamicsCompressor();m.threshold.value=-12,m.knee.value=10,m.ratio.value=6,m.attack.value=.005,m.release.value=.18,m.connect(l(xd(-Ob),h));let v=this.out=l(0,m),p=this.dog=l(0,h);this.fx=l(1.6,v);let g=t.createDelay(.02);g.delayTime.value=Math.floor(.006*t.sampleRate)/t.sampleRate,g.connect(p),this.fx.connect(l(.3,c("highpass",180,.6,g))),this.inc=l(1.6,v),this.sug=l(1,this.fx),this.ui=l(2.4,v),this.amb=l(1,v),this.far=c("lowpass",1700,.5,l(1.5,v));let _=l(0,v),y=c("peaking",1200,1.5,_),M=c("lowpass",2e3,.6,y),S=c("lowpass",2e3,.6,M);this.mg=_.gain,this.mf=[S.frequency,M.frequency],y.gain.value=-10,this.nt=y.frequency,this.mot=["motor0","motor1","motor2"].map(U=>this.loop(U,S)),this.sub=this.loop("motor2",S);let b=l(0,v),x=c("lowpass",3e3,.5,b);this.gg=b.gain,this.gf=x.frequency,this.gear=this.loop("disli",c("highpass",500,.5,x)),this.gear.g.value=this.gear.k;let T=l(0,v);this.dg=T.gain,this.drv=this.loop("aktar",T),this.drv.g.value=this.drv.k;let C=(U,V)=>{if(!t.createStereoPanner)return V;let O=t.createStereoPanner();return O.pan.value=U,O.connect(V),O},w=this.ty=l(1,v),I=c("highpass",300,.5,w);this.scr=[-.6,.6].map(U=>this.loop("kayma",C(U,I)));let L=c("lowpass",1100,.5,w);this.roll=this.loop("kayma",L),this.rollF=L.frequency,this.crk=this.loop("citir",w),this.snw=this.loop("kar",w),this.air=this.loop("hava",this.amb),this.rk=[0,1,2].map(U=>{let V=null,O=v;t.createStereoPanner&&(V=t.createStereoPanner(),V.connect(v),O=V);let D=l(0,O),k=c("lowpass",2500,.5,D),F=this.loop(U===1?"motor1":"motor2",k),P=this.loop("aktar",k);return F.g.value=F.k,P.g.value=P.k*.8,{g:D.gain,f:k.frequency,p:V&&V.pan,m:F,a:P,o:$0[U===1?1:2],rs:0,u:9}});let R=c("highpass",120,.7,this.amb);this.wind=[0,1].map(U=>{let V=t.createBufferSource();V.buffer=n,V.loop=!0,V.loopStart=.2,V.loopEnd=.2+Na.ruzgar.P;let O=t.createGain();O.gain.value=0,V.connect(O);let D=R;if(t.createStereoPanner){let k=t.createStereoPanner();k.pan.value=U?.75:-.75,k.connect(R),D=k}return O.connect(D),V.start(0,.2+(U?17.3:3.1)),O.gain}),this.ok=!0,this.setLevel(this.level)}loop(t,e){let n=this.ctx,s=Na.loops[t],r=n.createBufferSource(),a=n.createGain();return r.buffer=this.buf,r.loop=!0,r.loopStart=this.base+s.a+.12,r.loopEnd=r.loopStart+s.P,a.gain.value=0,r.connect(a),a.connect(e),r.start(0,r.loopStart+Math.random()*s.P*.9),{g:a.gain,r:r.playbackRate,k:xd(kb-s.dBA)}}play(t,e=1,n=1,s=0,r=0,a=this.fx){if(!this.ok||this.level===0)return;a===void 0&&(a=this.fx);let o=Na.ones[t];if(!o)return;let l=this.ctx,c=l.currentTime+r,h=l.createBufferSource(),u=l.createGain();if(h.buffer=this.buf,h.playbackRate.value=n,u.gain.value=e*xd(-o[2]),h.connect(u),s&&l.createStereoPanner){let f=l.createStereoPanner();f.pan.value=Oe(s,-1,1),u.connect(f),f.connect(a)}else u.connect(a);h.start(c,Math.max(0,this.base+o[0]-.003),o[1]+.006)}any(t,e){return t+Math.floor(Math.random()*e)}start(){if(this.ok){this.uyk=!1;try{if(this.ctx.state!=="running"&&this.ctx.resume){let t=this.ctx.resume();t&&t.catch&&t.catch(()=>{})}}catch{}}}setCar(t){this.v=Object.assign({},j0,t||{})}setLevel(t){this.level=t;try{localStorage.setItem("buzrc.ses2",String(t))}catch{}if(this.ok){let e=this.ctx.currentTime;this.sus||this.cikis(Vh[t],.05),this.btn.gain.setTargetAtTime(Vh[t]*1.6,e,.02)}}next(){return this.setLevel((this.level+2)%3),this.level}pause(t){this.sus=t,this.muz.dur(t),this.ok&&this.cikis(t?0:Vh[this.level],.04)}cikis(t,e){for(let n of[this.out,this.dog])n.gain.setTargetAtTime(t,this.ctx.currentTime,e)}uyu(t){if(!this.ok||!this.ctx.suspend||this.ctx.startRendering||t===this.uyk)return;this.uyk=t;let e=this.ctx;if(t)setTimeout(()=>{this.uyk&&e.state==="running"&&e.suspend().catch(()=>{})},90);else if(e.state==="suspended"&&e.currentTime>0){let n=e.resume();n&&n.catch&&n.catch(()=>{})}}update(t,e,n){if(!this.ok)return;let s=this.ctx,r=s.currentTime,a=(F,P,z=.035)=>F.setTargetAtTime(P,r,z),o=this.v,l=t.speed;this.live=n;let c=n?Oe(t.thr+(t.brk>0&&t.vf<.6?.55*t.brk:0),0,1):0,h=Oe(t.rpm/o.top,0,1.3);this.rs+=(h-this.rs)*(1-Math.exp(-e*22));let u=this.rs;this.wet+=((t.wet?1:0)-this.wet)*(1-Math.exp(-e*(t.wet?9:3)));let f=1-this.wet,d=o.perde*(.17+.9*Math.pow(u,.82))*(1-.035*(1-c)),m=Math.log(d),v=ni(Math.log(.4),Math.log(.55),m),p=ni(Math.log(.68),Math.log(.9),m),g=[1-v,v*(1-p),v*p];for(let F=0;F<3;F++)a(this.mot[F].r,Oe(d/$0[F],.25,3),.03),a(this.mot[F].g,Math.sqrt(g[F])*this.mot[F].k,.04);a(this.sub.r,Oe(d*.5,.08,1.5),.03),a(this.sub.g,o.alt*this.sub.k,.05);let _=c>.6&&Math.abs(c-this.th0)<.2;this.th0+=(c-this.th0)*(1-Math.exp(-e*3)),this.bik+=((_?1:0)-this.bik)*(1-Math.exp(-e/(_?2.2:.22)));let y=1-.36*this.bik,M=.26+.74*Math.pow(c,.7),S=this.muz.duzey?.84:1;a(this.mg,n?zb*S*y*o.motor*ni(.012,.11,u)*M*(.55+.45*Math.min(1,u))*(.25+.75*f):0,.045),a(this.nt,Oe(Bb*d,120,5e3),.03);let b=(650+4700*Math.min(1.1,u)*(.42+.58*c)+700*c)*(.12+.88*f);a(this.mf[0],b,.05),a(this.mf[1],b*1.25,.05),a(this.gear.r,Oe(d*.92,.2,2.6),.03),a(this.gg,n?.24*S*y*o.disli*ni(.03,.32,u)*(.5+.5*Math.min(1,u))*(.6+.4*c)*f:0,.05),a(this.gf,1500+5e3*Math.min(1,u),.06),a(this.drv.r,Oe(Math.sqrt(o.perde)*(.78+.47*Math.min(1.1,u)),.6,1.5),.05),a(this.dg,n?.72*S*y*o.aktar*ni(.02,.25,u)*(.45+.55*c)*f:0,.05);let x=0,T=0,C=0,w=0,I=0,L=0,R=[0,0];for(let F=0;F<4;F++){let P=t.wh[F];if(!P.on)continue;I++;let z=Math.min(9,P.slip);P.t===2?C+=1:(L+=z,R[F%2]+=z,P.t===3?w+=1:P.t===0?x+=1:T+=1)}let U=L/4,V=(T+w)/4,O=n||l>.5?1:0;for(let F=0;F<2;F++){let P=this.scr[F],z=R[F]/2;a(P.g,O*P.k*1.2*ni(.7,6.5,z)*(.75+.5*V)*f,.05),a(P.r,Oe(.82+.045*z+.008*l+.03*F,.8,1.4),.08)}a(this.roll.g,O*this.roll.k*.55*(I/4)*ni(.8,13,l)*(x+T+w>0?1:.3),.07),a(this.roll.r,Oe(.55+.03*l,.5,1.1),.1),a(this.rollF,500+75*l,.1),a(this.crk.g,O*this.crk.k*(.55*(T/4)*ni(1,10,l)+1.1*(w/4)*(.5+.5*ni(0,5,l))),.06),a(this.crk.r,Oe(.85+.02*l,.8,1.3),.1),a(this.snw.g,O*this.snw.k*1.3*(C/4)*ni(.4,7,l+U),.05),a(this.snw.r,Oe(.85+.025*l,.8,1.35),.1),C>this.sn0&&l>2.5&&n&&this.play(this.any("kar",5),Oe(.25+.05*l,.3,.9),Ne(.9,1.15),Ne(-.3,.3)),this.sn0=C,this.hv=I===0&&!t.wet?this.hv+e:0,I?this.vu=!1:n&&!this.vu&&this.hv>.05&&l>4&&t.v[1]>.8&&(this.vu=!0,this.play("vuu",Oe(.6+.08*l,.7,1.4),Ne(.86,1.04),Ne(-.15,.15))),this.muz.su(n&&!!t.wet),this.muz.tik(),a(this.air.g,this.air.k*.22*ni(2.5,17,l)*(.3+.7*f),.25),a(this.air.r,Oe(.85+.012*l,.8,1.15),.3);let D=.75+.22*Math.sin(r*.13)+.13*Math.sin(r*.31+1);a(this.wind[0],D,.6),a(this.wind[1],D*.9,.6),this.servoT-=e;let k=Math.abs(t.steer-this.st)/Math.max(e,.001);this.st=t.steer,n&&k>2.6&&this.servoT<=0&&!t.wet&&(this.servoT=Ne(.16,.3),this.play(this.any("servo",4),Oe(.14+.03*k,.16,.42)*o.motor,Ne(.92,1.12),0,0,this.inc)),this.pingT-=e*(n?.6+.9*ni(3,14,l):.35),this.pingT<0&&(this.pingT=Ne(11,24),this.sing(Ne(.5,1)))}rakipler(t,e,n){if(!this.ok)return;let s=this.ctx.currentTime;this.rk.forEach((r,a)=>{let o=t[a];if(!o||!n||o.c.wet||o.u>60){if(r.on!==!1&&(r.g.setTargetAtTime(0,s,.08),r.on=!1),!o)return}else r.on=!0;let l=o.a.ses,c=Oe(o.c.thr,0,1),h=Oe(o.c.rpm/l.top,0,1.2);r.rs+=(h-r.rs)*(1-Math.exp(-e*14));let u=e>0?Oe((r.u-o.u)/e,-16,16):0;r.u=o.u,r.d=(r.d||0)+(u-(r.d||0))*Math.min(1,e*5);let f=343/(343-r.d*1.6);r.m.r.setTargetAtTime(Oe(l.perde*(.17+.9*Math.pow(r.rs,.82))/r.o*f,.25,3),s,.05),r.a.r.setTargetAtTime(Oe(Math.sqrt(l.perde)*(.78+.47*r.rs)*f,.6,1.6),s,.06),r.f.setTargetAtTime(Oe((900+4200*r.rs)/(1+o.u/9),220,6e3),s,.08),r.p&&r.p.setTargetAtTime(o.pan,s,.07),r.on&&r.g.setTargetAtTime(.63*l.motor*ni(.01,.12,r.rs)*(.4+.6*c)*(.5+.5*Math.min(1,r.rs))/(1+Math.pow(o.u/2.4,1.7)),s,.06)})}sing(t=1,e=0){this.play(this.any("ping",5),.3*t,Ne(.72,1.12),Ne(-.7,.7),e,this.far)}kirinti(t){let e=3+Math.floor(4*t),n=.03;for(let s=0;s<e;s++)n+=Ne(.025,.09),this.play(this.any("cat",4),Ne(.1,.26)*(.55+.6*t),Ne(1.7,2.7),Ne(-.6,.6),n)}land(t,e,n=1,s=0){if(n<1){this.play(this.any("tok",5),Oe(.6+.8*t,0,1.4)*n,Ne(.86,1.08),s),e&&this.play(this.any("kar",5),.6*n,Ne(.85,1.05),s);return}let r=this.v.tok;this.play(this.any("tok",5),Oe(.82+1.05*t,0,1.9)*r,Ne(.86,1.08)/(.75+.25*r)),t>.4&&this.play(Math.random()<.5?"gum1":"gum2",Oe(.45+.9*t,0,1.4)*r,Ne(.86,1.1)),e?this.play(this.any("kar",5),.7+.5*t,Ne(.85,1.05)):t>.42&&(this.play("gum0",.42+.6*t,Ne(.85,1.1)),this.kirinti(t),t>.6&&Math.random()<.7&&this.sing(1.3,.12)),this.muz.kis(1.5+3*t,.09,.2)}hit(t,e=Ne(-.25,.25),n=1,s=!0){this.play(this.any("carp",6),Oe(.36+.38*t,0,.95)*n,Ne(.88,1.12),e),t>1.4&&this.play("gum1",.7*n,Ne(.95,1.15),e),s&&this.muz.kis(2+2*Math.min(1.5,t),.08,.2)}crack(t=1){this.play(this.any("cat",6),Oe(.5+.5*t,0,1.05),Ne(.82,1.25),Ne(-.35,.35)),Math.random()<.35*t&&this.kirinti(.25)}splash(t=1,e=0){if(t<1){this.play("su0",1.1*t,Ne(.95,1.05),e),this.play(this.any("cat",6),.5*t,.8,e,.02);return}if(this.ok){let n=this.sug.gain,s=this.ctx.currentTime;n.cancelScheduledValues(s),n.setValueAtTime(1,s),n.setTargetAtTime(.36,s+.55,.1)}this.play("su0",1.35,1,0,0,this.sug),this.play(Math.random()<.5?"su2":"su3",.75,Ne(.9,1.05),Ne(-.3,.3),.07),this.play(this.any("cat",6),.65,.8,0,.02),this.play("kab",.4,Ne(.94,1.06),0,.5),this.muz.kis(5,.3,.35)}geri(){this.muz.su(!1),this.play("bip",.8,1.12,0,.02,this.ui)}beep(t){this.play(t?"basla":"say",1,1,0,0,this.ui)}arm(){this.play("bip",.9,1,0,0,this.ui)}lap(t,e){this.muz.kis(3,.25,.3),this.play(t?"turiyi":"tur",1.25,1,0,0,this.ui),e&&(this.play("can",.85,1,0,this.muz.sekizlik(.22)||.25),this.muz.mod("son"))}finish(t){this.muz.mod("bitti"),this.play(t?"rekor":"bitis",1.5,1,0,.12,this.ui)}ters(){this.play("ters",1,1,0,0,this.ui)}kapi(t){if(t===null){this.play("sec",1.1,1,0,0,this.ui);return}this.play("sec",1.1,t<=0?1:1.1225,0,0,this.ui),this.play("sec",1.1,t<=0?1.4983:.8909,0,.1,this.ui)}tikla(t=0,e=0){this.play(t===1?"sec":t===2?"cik":"tik",1,Math.pow(2,[0,2,4,7,9,12,14,16][e%8]/12),0,0,this.btn)}};var Ln=[1,.85,.72,.6,.5,.42,.35],Hb=[16.67,13.33,11.11,10,8.33,6.94,6.06];function Q0(i,t={}){let e=Ln.length,n=t.budget||42e5,s=g=>{let _=0;for(;_<e-1&&i*Ln[_]*Ln[_]>g*1.06;)_++;return _},r=s(n),a=[],o=0,l=20,c=0,h=0,u=0,f=12,d=-1,m=16.67,v=-1,p=0;return{get scale(){return Ln[r]},get level(){return r},get probing(){return d>=0},get wait(){return f},get ref(){return v},resize(g){let _=i*Ln[r]*Ln[r];i=g,r=s(Math.max(_,1)),a=[],o=0,l=8,c=0,h=0,u=0,d=-1,v=-1},cap(g){return v<0||v>=r||Math.abs(g-33.33)>2.4||Math.abs(p-33.33)>2.4?!1:(r=v,v=-1,a=[],o=0,l=8,c=0,h=0,u=0,d=-1,!0)},feed(g){if(l>0){if(l--,c+=g,c<700)return!1;l=0}a.push(g),o+=g;let _=a.length;if(_<(d>=0?12:30)&&!(o>=1200&&_>=8))return!1;a.sort((b,x)=>b-x);let y=a[_>>1],M=o;a=[],o=0,y<m&&(m=Math.max(6,y));let S=r;if(d>=0)y>Math.max(m*1.13,m+1.6)?(r=d,f=Math.min(300,Math.max(20,f)*3)):f=Math.max(6,f*.5),d=-1,u=0,h=0;else if(y>40&&r<e-1){v<0&&(v=r,p=y);let b=Ln[r]*Ln[r]*15.5/y*1.15,x=Math.min(e-1,r+2);for(;x<e-1&&Ln[x]*Ln[x]>b;)x++;r=x,h=0,u=0}else if(y>19.5&&r<e-1)v<0&&(v=r,p=y),u=0,++h>=2&&(r++,h=0);else{h=0,y<=19.5&&(v=-1);let b=Hb.some(x=>Math.abs(m-x)<x*.035);r>0&&b&&y<Math.max(m*1.05,m+.7)?(u+=M/1e3,u>=f&&(d=r,r--,u=0)):u=0}return r!==S?(l=d>=0?6:8,c=0,!0):!1}}}var _d=new URLSearchParams(location.search),eg=location.hash||"",tg=_d.has("tel")?_d.get("tel"):(/tel=?([01])/.exec(eg)||[])[1],Vb=i=>{try{return matchMedia(i).matches}catch{return!1}},Gb=(navigator.maxTouchPoints||0)>0&&Vb("(pointer:coarse)"),Ri=tg!=null?tg!=="0":Gb,ng=_d.has("olc")||/olc/.test(eg);function ig(i){let t={steer:0,throttle:0,brake:0,hand:0},e=i.querySelector(".dky"),n=e.firstElementChild,s={gaz:i.querySelector("#dkgaz"),fren:i.querySelector("#dkfren"),el:i.querySelector("#dkel")},r=58,a=new Map,o=null,l=0,c=!1,h=(v,p)=>{let g=null,_=30;for(let y in s){let M=s[y].getBoundingClientRect(),S=Math.hypot(v-M.left-M.width/2,p-M.top-M.height/2)-M.width/2;S<_&&(_=S,g=y)}return g},u=()=>{let v=new Set(a.values());t.throttle=v.has("gaz")?1:0,t.brake=v.has("fren")?1:0,t.hand=v.has("el")?1:0;for(let p in s)s[p].classList.toggle("bas",v.has(p))},f=v=>{let p=v/r,g=Math.abs(p);t.steer=g<.08?0:-Math.sign(p)*Math.pow((g-.08)/.92,1.2),n.style.transform="translateX("+v.toFixed(1)+"px)"},d=(v,p)=>{let g=i.getBoundingClientRect();e.style.left=v-g.left+"px",p!=null&&(e.style.top=p-g.top+"px")},m=v=>{v===o?(o=null,f(0),e.classList.remove("tut"),e.style.left=e.style.top=""):a.delete(v)&&u()};i.addEventListener("pointerdown",v=>{if(v.pointerType==="mouse")return;v.preventDefault();try{i.setPointerCapture(v.pointerId)}catch{}let p=v.clientX,g=v.clientY,_=h(p,g);!_&&o===null&&p<innerWidth/2!==c?(o=v.pointerId,l=p,d(p,g),e.classList.add("tut"),f(0)):(a.set(v.pointerId,_),u())}),i.addEventListener("pointermove",v=>{if(v.pointerId===o){let p=v.clientX-l;p>r?(l=v.clientX-r,p=r,d(l)):p<-r&&(l=v.clientX+r,p=-r,d(l)),f(p)}else if(a.has(v.pointerId)){let p=h(v.clientX,v.clientY);p!==a.get(v.pointerId)&&(a.set(v.pointerId,p),u())}});for(let v of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(v,p=>m(p.pointerId));return i.addEventListener("contextmenu",v=>v.preventDefault()),i.addEventListener("touchstart",v=>v.preventDefault(),{passive:!1}),{S:t,reset(){o=null,a.clear(),u(),f(0),e.classList.remove("tut"),e.style.left=e.style.top=""},get ters(){return c},set ters(v){c=!!v}}}var{clamp:Wh,smooth:Pr}=pn,Xh=i=>Math.atan2(Math.sin(i),Math.cos(i)),Wb=(i,t,e,n)=>{let s=i[0]-t,r=(i[1]+e*s)*n,a=Math.exp(-e*n);return i[0]=t+(s+r)*a,i[1]=(i[1]-e*r)*a,i[0]},Xb={yon:4.6,yol:.62,ileri:.3,yer:3.4,bak:5,boy:2.6,uzak:2.6,yan:2.2,yatma:2.2,fov:1.8,kar:7,in:3};function sg(i=Xb){let t={},e={p:[0,0,0],l:[0,0,0],fov:62,yatma:0},n=!0;function s(r,{c:a,P:o,K:l,h0:c,blend:h=1,orbit:u=0,aim:f={nx:0,ny:0},en:d=1.6,fovSimdi:m=62}){let v=(gt,dt,Nt)=>n||!t[gt]?(t[gt]=[dt,0],dt):Wb(t[gt],dt,Nt,r),p=a.R,g=a.speed,_=a.vf||0,y=Wh(g/13,0,1),M=p[2],S=p[8],b=Math.hypot(M,S)||1;M/=b,S/=b;let x=Pr(1.2,5,g)*Pr(0,2,_)*.72;g>.5&&(M=M*(1-x)+a.v[0]/g*x,S=S*(1-x)+a.v[2]/g*x);let T=Math.hypot(M,S)||1;M/=T,S/=T;let C=me(a.s+1+g*i.ileri),w=Pr(.35,.85,M*C.tx+S*C.tz)*Pr(2,6,g)*i.yol;M=M*(1-w)+C.tx*w,S=S*(1-w)+C.tz*w;let I=t.yon&&!n?t.yon[0]:Math.atan2(M,S),L=v("yon",I+Xh(Math.atan2(M,S)-I),i.yon),R=Math.sin(L),U=Math.cos(L),V=Wh(o[1]-c,-.05,3),O=v("yer",V>0?V*.3:V,i.yer),D=v("bak",V>0?V*.72:V,i.bak),k=c+D,F=Pr(-24,-8,Pe(a.s,ye.s0))*(1-Pr(-2,5,Pe(a.s,ye.s1))),P=v("boy",(.37-.06*y)*l.yuk*(1-F)+1.02*F,i.boy),z=v("uzak",(.84+.2*y)*l.uzak+.62*F,i.uzak),Y=v("on",1.25+.5*y+.9*F,i.uzak),st=v("bh",.08*l.yuk*(1-F),i.boy),q=v("yan",Wh(-a.w[1]*.075*y,-.2,.2),i.yan),H=v("fov",62+10*y*y,i.fov),K=e.p,ot=e.l;K[0]=o[0]-R*z+U*q,K[1]=O+P,K[2]=o[2]-U*z-R*q,ot[0]=o[0]+R*Y,ot[1]=k+st,ot[2]=o[2]+U*Y;let it=v("nx",f.nx,6),ut=v("ny",f.ny,6);if(h<1){let gt=(1.55+.25*Math.sin(u*.7))*l.uzak,dt=Math.sin(u)*gt,Nt=-c+(.3+.08*Math.sin(u*.43))*l.yuk,Dt=Math.cos(u)*gt,It=Math.hypot(dt,Nt,Dt),Ht=Math.tan(m*Math.PI/360),Vt=h*h*(3-2*h),wt=(pt,re)=>pt+(re-pt)*Vt,jt=K[0]-o[0],Gt=K[2]-o[2],he=Math.atan2(jt,Gt),Le=t.dolan??Xh(he-u),Xt=t.dolan=Le+Xh(he-u-Le),G=u+Xt*Vt,ie=wt(gt,Math.hypot(jt,Gt));h<=0&&(t.dolan=void 0),K[0]=o[0]+Math.sin(G)*ie,K[1]=wt(k+Nt,K[1]),K[2]=o[2]+Math.cos(G)*ie,ot[1]=wt(k+.04-It*ut*Ht,ot[1]),H=wt(50,H);let Qt=G+Math.PI+Xh(L-he-Math.PI)*Vt,Yt=It*it*Ht*d*(1-Vt);ot[0]=o[0]+Math.sin(Qt)*Y*Vt-Math.cos(G)*Yt,ot[2]=o[2]+Math.cos(Qt)*Y*Vt+Math.sin(G)*Yt}let Lt=0;if(h>0)for(let gt=0;gt<12;gt++){let dt=gt*.5,Nt=ws(K[0]+R*dt,K[2]+U*dt)+.16-K[1];Nt>0&&(Lt=Math.max(Lt,Nt*(1-Pr(1.2,5.6,dt))))}else Lt=Math.max(0,ws(K[0],K[2])+.16-K[1]);return K[1]+=v("kar",Lt,Lt>(t.kar?t.kar[0]:0)?i.kar:i.in),K[1]=Math.max(K[1],ws(K[0],K[2])+.09),h>=1&&(t.dolan=void 0),e.fov=H,e.yatma=v("yatma",Wh(a.beta*.07*y,-.05,.05),i.yatma)*h,n=!1,e}return{yaz:s,S:t,get init(){return!n},set init(r){n=!r}}}var{clamp:is,smooth:Fa,sDiff:ka}=pn,{K:qb,TX:yd,TZ:Md,N:hl,ds:bd}=dn,Lr=[{ad:"Kolay",bec:.44,tavan:.74,on:.26,arka:.1,gec:.7},{ad:"Orta",bec:.66,tavan:.88,on:.16,arka:.08,gec:.45},{ad:"Zor",bec:1,tavan:1,on:.05,arka:.05,gec:.25}],Yb={buggy:.985,arazi:1.005,canavar:1.03,ralli:.99},Kb={buggy:"Ayaz",arazi:"Buzk\u0131ran",canavar:"\xC7\u0131\u011F",ralli:"Poyraz"},rg=[[3.2,.85],[4.5,-.85],[5.8,.85],[7.1,-.85]],Zb=[-1,1.38,-3.45],Ba=i=>(i%hl+hl)%hl,Sd=new Float32Array(hl);for(let i=0;i<hl;i++){let t=0;for(let e=-3;e<=3;e++)t+=qb[Ba(i+e)];Sd[i]=t/7}function Jb(i,t,e){let n=e.zor,s=i.car.C,r=s.kutu[0],a=s.kutu[1],o=s.vmax*.8,l=Ta(e.tohum),c={steer:0,throttle:0,brake:0,hand:0},h=l()*90,u=[-.9,.2,1.1][e.no%3],f=e.no%3,d=(1+(Yb[e.id]-1)*(n.bec===1?.33:1))*(.97+.06*l()),m=e.no,v=null,p=0,g=(.12+.88*l())*n.gec,_=0,y=0,M=0,S=0,b=null,x=0,T=(C,w,I)=>(c.steer=C,c.throttle=w,c.brake=I,c);return C=>{if(!i.run)return v=null,T(0,0,0);if(m++%4)return c;let w=4/240,I=C.s,L=Math.max(1.5,C.speed),R=Math.round(I/bd),U=Ba(C.hint),V=C.R[2]*yd[U]+C.R[8]*Md[U];if(g>0)return g-=w,T(0,0,0);let O=1.6+L*.52,D=Sd[Ba(Math.round((I+O)/bd))],k=u+.7*(Er(I*.022+h,7)-.5)*2+is(D*20,-1,1),F=-3.6,P=3.6,z=ka(I+O,Be.s);z>-16&&z<3&&(F=Be.d-1.1,P=Be.d+1.1);let Y=ka(I,ye.s0),st=ka(I,ye.s1),q=ka(I+O,sn.s),H=o*n.tavan,K=!1;if(Y>-62&&st<1){if(b===null||Y<-8&&Y>-26&&Math.abs(C.d-b)>1.9){let wt=9;Zb.forEach((jt,Gt)=>{let he=Math.abs(jt-C.d)*.3+(Gt===f?0:.5)+(Gt===2&&r<.175?2:0);for(let Le of t.hepsi)if(Le!==i){let Xt=ka(Le.car.s,I);Xt>-4&&Xt<20&&Math.abs(Le.car.d-jt)<.9&&(he+=1.2)}he<wt&&(wt=he,b=jt)})}if(Y>-50){k=b,F=k-.12,P=k+.12,K=Y>-4;let wt=Ba(C.hint),jt=C.v[2]*yd[wt]-C.v[0]*Md[wt],Gt=Math.abs(C.d-b)+.4*Math.abs(jt);H=Math.min(H,K?11.5:8.8+2.6*Fa(-22,-8,Y)+3*Fa(-30,-48,Y)-4.2*Fa(.25,1.3,Gt)*Fa(-34,-24,Y))}K&&(H=Math.max(H,9.2))}else b=null,q>-14&&q<1&&(k>.75?F=1.5:k<-2.5?P=-3.3:(F=-1.95,P=.15));k=is(k,F,P),(v===null||Math.abs(v-C.d)>2.4)&&(v=C.d);let ot=t.prog-i.prog,it=d*(t.bitti?1:1+(ot>0?n.arka*Fa(4,60,ot):-n.on*Fa(4,60,-ot))),ut=40;for(let wt=2;wt<34;wt+=2)ut=Math.min(ut,Math.sqrt(3.5*n.bec/(Math.abs(Sd[Ba(R+Math.round(wt/bd))])+1e-4)+5.2*n.bec*Math.max(0,wt-2)));ut=Math.min(ut*it,Math.max(K?9.2:0,H*it));let Lt=null,gt=9;for(let wt of t.hepsi){if(wt===i||wt.hayalet>0||wt.car.wet)continue;let jt=ka(wt.car.s,I);if(jt<-1.2||jt>16)continue;let Gt=wt.car,he=r+Gt.C.kutu[0]+.14,Le=Ba(Gt.hint),Xt=Gt.v[0]*yd[Le]+Gt.v[2]*Md[Le],G=C.d-Gt.d;if(Math.abs(jt)<.85){G>=0?F=Math.max(F,Math.min(Gt.d+he,3.6)):P=Math.min(P,Math.max(Gt.d-he,-3.6));continue}if(jt>0){let ie=Math.max(0,L-Xt);jt<1.5+ie*1.15+L*.1&&Math.abs(k-Gt.d)<he&&jt<gt&&(gt=jt,Lt={d:Gt.d,W:he,vy:Xt}),Math.abs(G)<he-.08&&ie>0&&(jt-a-Gt.C.kutu[1])/ie<.34&&(ut=Math.min(ut,Xt+.15))}}if(Lt){let wt=[Lt.d-Lt.W-.06,Lt.d+Lt.W+.06],jt=wt.map((he,Le)=>he<F-.02||he>P+.02?99:Math.abs(he-C.d)+.35*Math.abs(he-k)-(p===(Le?1:-1)?.7:0)),Gt=jt[0]<=jt[1]?0:1;jt[Gt]<99?(k=wt[Gt],p=Gt?1:-1):(p=0,ut=Math.min(ut,Lt.vy+is((gt-1.15)*1.3,-2,3)))}else p=0;if(F>P&&(F=P=(F+P)/2),k=is(k,F,P),i.bitti){let wt=i.prog-tn*Math.floor(i.prog/tn+.5),jt=27+e.no*1.5;if(k=3.35,ut=Math.min(ut,Math.sqrt(Math.max(0,5*(jt-wt)))),wt>jt-.6&&wt<tn/2)return v=C.d,T(0,0,C.speed>.25?1:0)}v+=is(k-v,-2.1*w*is(L/5,.5,1),2.1*w*is(L/5,.5,1));let dt=me(I+O,v),Nt=dt.x-C.p[0],Dt=dt.z-C.p[2],It=Math.atan2(Nt*C.R[0]+Dt*C.R[6],Nt*C.R[2]+Dt*C.R[8]),Ht=is(It*2.6-C.w[1]*.1,-1,1);if(y>0)return y-=w,y<=0&&(_=0),T(M,0,1);if(_=C.speed<.6&&!i.bitti?_+w:0,S=(C.speed<1.2||V<0)&&!i.bitti?S+w:Math.max(0,S-w*2),S>5)return S=_=0,i.respawn(C.s,0),i.event("back",C),T(0,0,0);if(_>.9)return y=.9+.4*l(),M=It>0?-1:1,T(M,0,1);Math.abs(It)>1.1&&(ut=Math.min(ut,3));let Vt=ut-C.speed;return T(Ht,Vt>0?is(.35+Vt*.5,0,1):0,Vt<-1.2?is(-Vt*.25,0,1):0)}}function ag(i,t,e,n,s=1){let r=ln.filter(c=>c!==t),a=[1,0,2,3,5,4].filter(c=>c!==e);i.rakip=r.map((c,h)=>{let u=new nl(i,c.fiz);return u.arac=c,u.ad=Kb[c.id],u.renk=a[h],u.no=h+1,u});let o=Ta(s*7919+13);return i.rakip.map(c=>[o(),c]).sort((c,h)=>c[0]-h[0]).map(c=>c[1]).forEach((c,h)=>{c.yer=rg[h],c.sur=Jb(c,i,{zor:Lr[n],no:c.no-1,id:c.arac.id,tohum:s*31+c.no*101})}),i.yer=rg[3],i.rakip}function og(i){i.rakip=[],i.yer=[3.2,0]}var Td=(i,t=1)=>i.toFixed(t).replace(".",",");function lg(){let i=[],t=[],e=0,n=0,s=0,r={get dizi(){return t},get yer(){return t.findIndex(a=>a.ben)+1},get say(){return t.length},basla(a){i=a;for(let o of i)o.iz=[];t=i.slice().sort((o,l)=>l.y.prog-o.y.prog),e=r.yer,n=0,s=0},kare(a){s+=a;for(let c of i)if(!c.y.bitti||c.iz.length*4<=c.y.prog)for(;c.iz.length*4<=c.y.prog&&c.iz.length<4e3;)c.iz.push(c.y.total);for(let c=0;c<t.length;c++)for(let h=0;h<t.length-1;h++){let u=t[h].y,f=t[h+1].y;if(u.bitti&&f.bitti?f.bitti<u.bitti:f.bitti||!u.bitti&&f.prog>u.prog+.35){let d=t[h];t[h]=t[h+1],t[h+1]=d}}let o=r.yer;if(o===e)return n=0,null;if(n+=a,n<.5)return null;n=0;let l=e-o;return e=o,{yer:o,fark:l}},ara(a,o){if(a.y.bitti&&o.y.bitti)return o.y.bitti-a.y.bitti;let l=Math.min(a.iz.length,o.iz.length)-1;return l<0?null:Math.max(0,o.iz[l]-a.iz[l])},komsu(){let a=r.yer-1;return{on:a>0?t[a-1]:null,arka:a<t.length-1?t[a+1]:null,onAra:a>0?r.ara(t[a-1],t[a]):null,arkaAra:a<t.length-1?r.ara(t[a],t[a+1]):null}}};return r}function cg(i){let t=[],e=0,n=(s,r)=>{s._t!==r&&(s._t=r,s.textContent=r)};return{kur(s){i.replaceChildren(...(t=Array.from({length:s},(r,a)=>{let o=document.createElement("div"),l=document.createElement("b"),c=document.createElement("i"),h=document.createElement("span"),u=document.createElement("em");return l.textContent=String(a+1),o.append(l,c,h,u),{r:o,c,a:h,f:u}})).map(r=>r.r)),e=0},kare(s,r){let a=s.dizi,o=(e-=r)<=0;o&&(e=.25),a.forEach((l,c)=>{let h=t[c];if(!h)return;let u=h.q!==l;if(u&&(h.q=l,h.c.style.background=l.renk,n(h.a,l.ad),h.r.className=l.ben?"ben":""),u||o){let f=c?s.ara(a[0],l):null;n(h.f,l.y.pen>0?"suda":f===null?"":"+"+Td(f))}})}}}var{clamp:Di,smooth:hg}=pn,yt=i=>document.getElementById(i),si=new URLSearchParams(location.search),rs=3,Ya=location.hash==="#demo"||si.has("demo"),Ed=si.has("elle"),Br=si.get("kalite"),mi=i=>{if(i==null||!isFinite(i))return"\u2013";let t=Math.floor(i/60),e=i-t*60;return(t?t+":"+(e<10?"0":""):"")+e.toFixed(2).replace(".",",")},be=(i,t)=>{i._t!==t&&(i._t=t,i.textContent=t)},$b=0,kd=i=>{if(i=String(i&&i.message||i||""),!i||/ResizeObserver/.test(i)||$b++)return;let t=yt("hata");t&&(t.textContent="Bir hata oldu: "+i.slice(0,200),t.hidden=!1)},Eg=(i,t)=>/oyun\.js/.test(String(t||"")+" "+String(i&&i.stack||""));addEventListener("error",i=>{Eg(i.error,i.filename)&&kd(i.error||i.message)});addEventListener("unhandledrejection",i=>{Eg(i.reason)&&kd(i.reason)});var ls=yt("c"),ze=new Th({canvas:ls,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance"});ze.autoClear=!1;ze.outputColorSpace=ur;ze.toneMapping=hi;ze.setClearColor(10466516,1);var Zh=[];ze.debug.onShaderError=(i,t,e,n)=>{let s=i.getShaderInfoLog(n)||i.getShaderInfoLog(e)||i.getProgramInfoLog(t);Zh.push(s),console.error("g\xF6lgelendirici hatas\u0131: "+s),kd("ekran kart\u0131 sahnenin bir par\xE7as\u0131n\u0131 \xE7izemedi ("+String(s).split(`
`)[0].slice(0,120)+")")};ls.addEventListener("webglcontextlost",i=>{i.preventDefault();try{Nr(!0)}catch{}let t=yt("hata");t&&(t.textContent="G\xF6r\xFCnt\xFC ba\u011Flant\u0131s\u0131 koptu. Geri gelmezse sayfay\u0131 yenile.",t.hidden=!1)});ls.addEventListener("webglcontextrestored",()=>location.reload());var Xn=new Wi,se=new Cn(62,1.6,.06,9e3),Cs=new Cn;Cs.matrixAutoUpdate=!1;Cs.matrixWorldAutoUpdate=!1;Cs.layers.set(mn);var Dn={uRefl:{value:null},uReflZ:{value:null},uReflM:{value:new ge},uReflK:{value:new oe},uReflS:{value:new Rt},uCarA:{value:[0,1,2,3].map(()=>new oe(0,0,9,0))},uCarB:{value:[0,1,2,3].map(()=>new oe(0,1,0,0))},uCars:{value:1},uGolge:{value:null}},Bd=si.get("hdr")!=="0"&&(ze.extensions.has("EXT_color_buffer_half_float")||ze.extensions.has("EXT_color_buffer_float")),fl=Bd?Tn:rn;sl.type=fl;var ou=4;try{let i=ze.getContext(),t=i.getInternalformatParameter(i.RENDERBUFFER,Bd?i.RGBA16F:i.RGBA8,i.SAMPLES);ou=si.has("msaa")?+si.get("msaa"):t&&t.length?Math.max(...t):0}catch{}sl.msaa=Math.min(4,ou);var jb=[4,4,2,2,0,0,0],Qb=[.6,.6,.52,.5,.46,.42,.4];Ri&&document.documentElement.classList.add("touch");var dl=i=>{try{return localStorage.getItem(i)}catch{return null}},ja=(i,t)=>{try{localStorage.setItem(i,t)}catch{}},Ka=si.get("gor")||dl("buzrc.gor")||"",en=Ri||(Ka?Ka==="hafif":dl("buzrc.zayif")==="1"),Or=!1,ml=!1,Ci,Ur,As,eu,Jh=0,$h=0,qn=1,Id=0,Hn=null,wg=new Ce;wg.setAttribute("position",new ee(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var Od=(i,t)=>{let e=new pe({uniforms:t,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 vU; void main(){ vU = position.xy*.5+.5; gl_Position = vec4(position.xy, 0., 1.); }",fragmentShader:i}),n=new le(wg,e);n.frustumCulled=!1;let s=new Wi;return s.add(n),{s,u:t,run(r){ze.setRenderTarget(r),ze.render(s,se)}}},wd=Od("uniform sampler2D t; uniform vec2 px; varying vec2 vU; void main(){ vec3 c = vec3(0.); for (int i = 0; i < 4; i++){ vec2 o = vec2(float(i/2)*2.-1., mod(float(i), 2.)*2.-1.)*px; vec3 s = min(texture2D(t, vU+o).rgb, vec3(6.)); float l = max(s.r, max(s.g, s.b)); c += s*smoothstep(.85, 1.35, l); } gl_FragColor = vec4(c*.25, 1.); }",{t:{value:null},px:{value:new Rt}}),Oa=Od("uniform sampler2D t; uniform vec2 d; varying vec2 vU; void main(){ vec3 c = texture2D(t, vU).rgb*.227; c += (texture2D(t, vU+d*1.385).rgb+texture2D(t, vU-d*1.385).rgb)*.316; c += (texture2D(t, vU+d*3.231).rgb+texture2D(t, vU-d*3.231).rgb)*.070; gl_FragColor = vec4(c, 1.); }",{t:{value:null},d:{value:new Rt}}),Fr=Od(`uniform sampler2D t, b; uniform vec4 k; varying vec2 vU;
  float h(vec2 p){ vec3 q = fract(vec3(p.xyx)*.1031); q += dot(q, q.yzx+33.33); return fract((q.x+q.y)*q.z); }
  void main(){ vec3 c = texture2D(t, vU).rgb+texture2D(b, vU).rgb*.30; c *= k.x; vec2 q = vU-.5; c *= 1.-k.y*dot(q, q)*1.6;
    const float a = .55; c = mix(c, a+(1.-a)*tanh((c-a)/(1.-a)), step(a, c)); c = mix(c*12.92, 1.055*pow(max(c, vec3(1e-5)), vec3(1./2.4))-.055, step(.0031308, c));
    c += (h(gl_FragCoord.xy+k.z)-.5)/255.; gl_FragColor = vec4(c, 1.); }`,{t:{value:null},b:{value:null},k:{value:new oe(1.12,.16,0,0)}});function zd(){let i=Math.min(window.devicePixelRatio||1,2),t=Math.max(2,Math.round(ls.clientWidth*i)),e=Math.max(2,Math.round(ls.clientHeight*i));if(t===Jh&&e===$h&&Ci&&Id===qn)return;(t!==Jh||e!==$h)&&(Br||(Hn?Hn.resize(t*e):Hn=Q0(t*e,en?{budget:115e4}:{}),qn=Hn.scale));let n=en?Br?Math.max(0,Ln.findIndex(h=>h<=qn+.001)):Hn.level:0;Jh=t,$h=e,ze.setSize(t,e,!1);let s=Math.max(2,Math.round(t*qn)),r=Math.max(2,Math.round(e*qn));for(let h of[Ci,Ur,As,eu])h&&h.dispose();Ci=new nn(s,r,{type:fl,samples:Math.min(ou,en?jb[n]:4),depthBuffer:!0}),Id=qn;let a=en?Qb[n]:.6,o=Math.max(2,Math.round(s*a)),l=Math.max(2,Math.round(r*a));Ur=new nn(o,l,{type:fl,generateMipmaps:!0,minFilter:_n,magFilter:De,depthTexture:new Si(o,l,Qn)});let c={type:fl,depthBuffer:!1,minFilter:De,magFilter:De};As=new nn(s>>2||1,r>>2||1,c),eu=new nn(s>>2||1,r>>2||1,c),Dn.uRefl.value=Ur.texture,Dn.uReflZ.value=Ur.depthTexture,Dn.uReflS.value.set(o,l),se.aspect=t/e,se.updateProjectionMatrix()}var Ad=new ge().makeScale(1,-1,1),tS=new ge().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Ga(){zd(),se.updateMatrixWorld(),Cs.projectionMatrix.copy(se.projectionMatrix),Cs.projectionMatrixInverse.copy(se.projectionMatrixInverse),Cs.matrixWorld.copy(se.matrixWorld).premultiply(Ad),Cs.matrixWorldInverse.copy(se.matrixWorldInverse).multiply(Ad),Dn.uReflM.value.copy(tS).multiply(se.projectionMatrix).multiply(se.matrixWorldInverse).multiply(Ad),Dn.uReflK.value.set(se.near,se.far,.5/Math.tan(se.fov*Math.PI/360),se.aspect),ts.value=1,ze.setRenderTarget(Ur),ze.clear(),ze.render(Xn,Cs),ts.value=0,ze.setRenderTarget(Ci),ze.clear(),ze.render(Xn,se),wd.u.t.value=Ci.texture,wd.u.px.value.set(1/Ci.width,1/Ci.height),wd.run(As),Oa.u.t.value=As.texture,Oa.u.d.value.set(1/As.width,0),Oa.run(eu),Oa.u.t.value=eu.texture,Oa.u.d.value.set(0,1/As.height),Oa.run(As),Fr.u.t.value=Ci.texture,Fr.u.b.value=As.texture,Fr.u.k.value.z=performance.now()%1e3*.37,Fr.run(null)}var Tt=new Ph,Ut=new Gh,gi=new Bh,ii={},$e,Kn,Pd,nu,Ld,Wt="load",as=!1,za=0,iu=0,Ag=0,di=0,Wa=0,Za=[],Qa=null,ug=0,zn=0,an=null,Rs={},xe=ln[0],pi=0,Dd=[0,1,2,3,4,5].map(()=>new oe(0,0,-99,0)),eS=0,Hd=(i,t,e)=>{Dd[eS++%6].set(i,t,zn,e)},Rg=()=>({p:[0,0,0],q:[0,0,0,1],e:[0,0,0,0],a:[0,0,0,0],st:0}),Cg=()=>({p:[0,0,0],q:[0,0,0,1],v:[0,0,0],wh:[0,1,2,3].map(()=>({e:0,ang:0})),steer:0,brk:0}),Vd=Rg(),Ii=Cg(),kr=null,Li="yaris",ri=0,Ve=[],Ja={},Rd=Math.floor(Math.random()*1e6),Xa={},Ni=lg(),Ig=cg(yt("liste")),Pi=()=>Li==="yaris",Nd=(i,t)=>{for(let e=0;e<3;e++)t.p[e]=i.p[e];for(let e=0;e<4;e++)t.q[e]=i.q[e],t.e[e]=i.wh[e].e,t.a[e]=i.wh[e].ang;t.st=i.steer},gl=()=>{Nd(Tt.car,Vd);for(let i of Ve)Nd(i.y.car,i.prev)};function Ud(i,t,e,n){let s=1-n;for(let l=0;l<3;l++)e.p[l]=t.p[l]*s+i.p[l]*n,e.v[l]=i.v[l];let r=0;for(let l=0;l<4;l++)r+=t.q[l]*i.q[l];let a=r<0?-1:1,o=0;for(let l=0;l<4;l++)e.q[l]=t.q[l]*s+i.q[l]*n*a,o+=e.q[l]**2;o=1/Math.sqrt(o);for(let l=0;l<4;l++)e.q[l]*=o;for(let l=0;l<4;l++){e.wh[l].e=t.e[l]*s+i.wh[l].e*n;let c=i.wh[l].ang-t.a[l];c>3.14&&(c-=6.283185307),c<-3.14&&(c+=6.283185307),e.wh[l].ang=t.a[l]+c*n}e.steer=t.st*s+i.steer*n,e.brk=i.brk}var fg=!0,Qs=null;function nS(){if(Qa)return Qa(Tt.car);let i=(ii.ArrowLeft||ii.KeyA?1:0)-(ii.ArrowRight||ii.KeyD?1:0),t=ii.ArrowUp||ii.KeyW?1:0,e=ii.ArrowDown||ii.KeyS?1:0,n=ii.Space?1:0,s=null;if(fg&&navigator.getGamepads)try{s=navigator.getGamepads()[0]}catch{fg=!1}if(s&&s.connected){let r=s.axes[0]||0;Math.abs(r)>.08&&(i=-r),t=Math.max(t,s.buttons[7]?s.buttons[7].value:0),e=Math.max(e,s.buttons[6]?s.buttons[6].value:0),s.buttons[0]&&s.buttons[0].pressed&&(n=1)}if(Qs){let r=Qs.S;r.steer&&(i=r.steer),t=Math.max(t,r.throttle),e=Math.max(e,r.brake),r.hand&&(n=1)}return{steer:i,throttle:t,brake:e,hand:n}}var nr=sg(),Ha=new W,Hr=[0,1],Fd={nx:.45,ny:-.1};function vl(){let i=yt("menu").hidden?yt("son").hidden?null:yt("son"):yt("menu"),t=ls.clientWidth||1,e=ls.clientHeight||1,n=t*.72,s=e*.56;if(i){let r=i.firstElementChild.getBoundingClientRect();t-r.right>=.34*t?(n=(r.right+t)/2,s=e*.56):r.top>=.2*e?(n=t/2,s=r.top*.62):(n=t/2,s=Math.max(r.top*.6,e*.1))}Fd.nx=n/t*2-1,Fd.ny=1-s/e*2}var iS=i=>se.aspect>=1.45?i:Math.min(98,Math.atan(Math.tan(i*Math.PI/360)*1.45/se.aspect)*360/Math.PI);function Gd(i){let t=nr.yaz(i,{c:Tt.car,P:Ii.p,K:xe.kam,h0:xe.fiz.h0,blend:di,orbit:Ag,aim:Fd,en:se.aspect,fovSimdi:se.fov});{let n=t.l[0]-t.p[0],s=t.l[2]-t.p[2],r=Math.hypot(n,s)||1;Hr[0]=n/r,Hr[1]=s/r}se.position.set(t.p[0],t.p[1],t.p[2]),se.up.set(0,1,0),se.lookAt(Ha.set(t.l[0],t.l[1],t.l[2])),se.rotateZ(t.yatma);let e=iS(t.fov);Math.abs(se.fov-e)>.01&&(se.fov=e,se.updateProjectionMatrix())}var On={lap:yt("tur"),lt:yt("turs"),tt:yt("top"),v:yt("hiz"),b:yt("eniyi"),msg:yt("msg"),big:yt("say")},qa=0,dg=-9,$s=(i,t=1.6,e="")=>{be(On.msg,i),On.msg.dataset.r!==e&&(On.msg.dataset.r=e),On.msg.hidden=!i,qa=t},os=null,xl=null,Pg=i=>Math.abs(i)<.005,sS=i=>(Pg(i)?"\xB1":i<0?"\u2212":"+")+Math.abs(i).toFixed(2).replace(".",",");function er(i){for(let t of["yuk","menu","son","dur"])yt(t).hidden=t!==i;yt("hud").hidden=!(Wt==="race"||Wt==="count"||Wt==="finish"&&i!=="son"),yt("hud").classList.toggle("bitti",Wt==="finish")}function pg(){Wt="menu",$e.U.uSnow.value=.3,Ut.muz.mod("menu"),lu(),di=0,nr.init=!1,gi.clear(),Kn.userData.clear(),er("menu"),to(),vl(),Ri||yt("basla").focus(),ml&&$a(!0)}function lu(i=!1){i&&(Rd=(Rd+1)%1e6);for(let t of Ve)t.view.g.visible=!1;if(Ve=[],!Pi()){og(Tt),Tt.reset(),gl();return}ag(Tt,xe,pi,ri,Rd),Tt.reset(),Ve=Tt.rakip.map((t,e)=>{let n=t.arac.id,s=Xa[n];return s||(s=Xa[n]=new ll(kr,!0),s.g.visible=!1,Xn.add(s.g),s.geldi=()=>to()),s.setCar(t.arac,Ei[t.renk][1],Ei[t.renk][2]),s.U.uSnow.value=.3,{y:t,no:e,view:s,prev:Rg(),rs:Cg(),acc:[0,0,0,0],evI:0,in:!1,sev:2,sil:!1,silT:0,sol:1,css:ru(Ei[t.renk][1])}}),gl()}function su(i,t=ri){Wt==="menu"&&(Li=i==="zaman"?"zaman":"yaris",ri=Di(Math.round(t),0,Lr.length-1),ja("buzrc.mod",Li),ja("buzrc.zor",String(ri)),gi.clear(),Kn&&Kn.userData.clear(),lu(),nr.init=!1,to())}function js(i,t=pi){xe=Kf(i),pi=(t%Ei.length+Ei.length)%Ei.length,Tt.setCar(xe.fiz),lu(),Wa=Tt.ev.length,$e.setCar(xe,Ei[pi][1],Ei[pi][2]),Ut.setCar(xe.ses),Dn.uCarB.value[0].z=ln.indexOf(xe),an=Rs[xe.id]||null,gi.clear(),Kn&&Kn.userData.clear(),nr.init=!1;try{localStorage.setItem("buzrc.arac",xe.id),localStorage.setItem("buzrc.renk",String(pi))}catch{}to()}var mg=()=>{let i=si.get("arac");try{i=i||localStorage.getItem("buzrc.arac")}catch{}return Kf(i||"buggy").id},ru=i=>"rgb("+i.map(t=>Math.round(255*Math.pow(Math.min(1,t*1.15),1/2.2))).join(",")+")";function to(){let i=yt("araclar"),t=yt("renkler"),e=yt("mod"),n=yt("zor");if(i){i.childElementCount||(ln.forEach(s=>{let r=document.createElement("button");r.type="button",r.textContent=s.kisa,r.setAttribute("role","radio"),r.dataset.id=s.id,r.onclick=()=>{Wt==="menu"&&(Ut.start(),js(s.id),Ut.arm())},i.append(r)}),Ei.forEach((s,r)=>{let a=document.createElement("button");a.type="button",a.setAttribute("role","radio"),a.setAttribute("aria-label",s[0]),a.title=s[0],a.style.background="linear-gradient(135deg,"+ru(s[1])+" 0 62%,"+ru(s[2])+" 62%)",a.onclick=()=>{Wt==="menu"&&(Ut.start(),js(xe.id,r),Ut.tikla(1,r))},t.append(a)}),[...e.children].forEach(s=>{s.onclick=()=>{Wt!=="menu"||s.dataset.m===Li||(Ut.start(),su(s.dataset.m),Ut.tikla(1,s.dataset.m==="yaris"?3:0))}}),Lr.forEach((s,r)=>{let a=document.createElement("button");a.type="button",a.setAttribute("role","radio"),a.textContent=s.ad,a.onclick=()=>{Wt==="menu"&&(Ut.start(),su(Li,r),Ut.tikla(1,r*2))},n.append(a)}),yt("guc").replaceChildren(...jm.map(s=>{let r=document.createElement("div"),a=document.createElement("span"),o=document.createElement("i"),l=document.createElement("b");return a.textContent=s,o.append(l),r.append(a,o),r}))),[...i.children].forEach(s=>{let r=s.dataset.id===xe.id;s.setAttribute("aria-checked",r),s.tabIndex=r?0:-1}),[...t.children].forEach((s,r)=>{s.setAttribute("aria-checked",r===pi),s.tabIndex=r===pi?0:-1});for(let s of e.children)s.setAttribute("aria-checked",s.dataset.m===Li);[...n.querySelectorAll("button")].forEach((s,r)=>s.setAttribute("aria-checked",r===ri)),n.hidden=!Pi(),yt("menu").classList.toggle("yarisli",Pi()),be(yt("aracad"),$e&&!$e.hazir(xe.id)?xe.ad+" iniyor\u2026":xe.ad+" \xB7 "+xe.tur+" \xB7 "+xe.kmh+" km/sa"),[...yt("guc").children].forEach((s,r)=>{s.lastChild.firstChild.style.width=xe.guc[r]*20+"%"}),be(yt("rekor"),Pi()?Ja[ri]?Lr[ri].ad+" yar\u0131\u015Fta en iyi derecen: "+Ja[ri]+".":"":an?xe.kisa+" ile en iyi s\xFCren "+mi(an.t)+" \xB7 en iyi tur "+mi(an.l):""),yt("gork").hidden=Ri,be(yt("gor"),"G\xF6r\xFCnt\xFC: "+(en?"hafif":"tam")),Yn.b||be(yt("basla"),"Ba\u015Fla"),vl()}}function Yn(){if(Wt==="count"||Or)return;Ut.start();let i=[...$e.hazir(xe.id)?[]:[$e.yukle(xe.id)],...Ve.filter(t=>!t.view.hazir(t.y.arac.id)).map(t=>t.view.yukle(t.y.arac.id))];if(i.length){if(!Yn.b){Yn.b=!0;let t=xe.id,e=Li;be(yt("basla"),"\u0130niyor\u2026"),Promise.all(i).then(()=>{Yn.b=!1,be(yt("basla"),"Ba\u015Fla"),xe.id===t&&Li===e&&(Wt==="menu"||Wt==="finish")&&Yn()},()=>{Yn.b=!1,be(yt("basla"),"Ba\u015Fla"),be(yt("aracad"),"Ara\xE7lar indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip yeniden dene.")})}return}if(zg()){zr=!0,yt("cevir").hidden=!1;return}if(zr=!1,ml){$a(!0).then(Yn);return}cu=_l=0,lu(!0),gi.clear(),Kn.userData.clear(),Kn.userData.sinir(Pi()?12e3:5200),Za=[],os.basla(!Pi()&&an&&an.ara),os.noktalar(Ve.map(t=>t.css)),Wa=Tt.ev.length,Ni.basla([{y:Tt,ad:"Sen",renk:ru(Ei[pi][1]),ben:!0},...Ve.map(t=>({y:t.y,ad:t.y.ad,renk:t.css}))]),Ig.kur(Ve.length?Ve.length+1:0),yt("hud").classList.toggle("yaris",Pi()),yt("yer").hidden=yt("liste").hidden=!Pi(),Wd(),Wt="count",za=ul=0,tr=performance.now(),as=!1,er(""),On.big.hidden=!1,be(On.big,"3"),$e.U.uSnow.value=.3,Ut.pause(!1),Ut.muz.mod("say"),Ut.beep(0),$s("")}var Js=yt("etiket"),ss=[];function rS(){let i=Ve.length&&(Wt==="race"||Wt==="count");if(Js.hidden===!!i&&(Js.hidden=!i),!i)return;let t=ls.clientWidth,e=ls.clientHeight;(Js.childElementCount!==Ve.length||Js._R!==Ve)&&(Js._R=Ve,ss.length=0,Js.replaceChildren(...Ve.map((a,o)=>{let l=document.createElement("div"),c=document.createElement("b"),h=document.createElement("i");return c.textContent=a.y.ad,h.style.borderTopColor=a.css,l.append(c,h),ss.push(o),l})));let n=Ve.map((a,o)=>{let l=a.rs.p,c=Math.hypot(l[0]-se.position.x,l[2]-se.position.z),h=Js.children[o];return a.view.g.visible&&c>2.6&&c<90&&!a.y.car.wet?(Ha.set(l[0],l[1]+.3*a.y.arac.kam.yuk+.012*c,l[2]).project(se),Ha.z<1&&Math.abs(Ha.x)<1.05?[(Ha.x*.5+.5)*t,(.5-Ha.y*.5)*e,c,h._g===1?h._w:h._w=h.firstChild.offsetWidth]:null):null}),s=a=>n[a]?n[a][2]:999,r=[];for(let a=1;a<ss.length;a++)for(let o=a;o>0&&s(ss[o-1])>s(ss[o])+1.5;o--)[ss[o-1],ss[o]]=[ss[o],ss[o-1]];for(let a of ss){let o=Js.children[a],l=n[a],c=Ve[a];if(!l){o._g!==0&&(o._g=0,o.style.visibility="hidden");continue}let h=l[1];for(let f of r)Math.abs(f[0]-l[0])<(f[1]+l[3])/2+2&&Math.abs(f[2]-h)<26&&(h=f[2]-27);r.push([l[0],l[3],h]),c.etY=o._g===1?c.etY+(h-l[1]-c.etY)*.2:h-l[1],o.style.transform="translate("+l[0].toFixed(1)+"px,"+(l[1]+c.etY).toFixed(1)+"px)";let u=(hg(2.6,4,l[2])*(1-.45*hg(20,80,l[2]))).toFixed(2);o._o!==u&&(o._o=u,o.style.opacity=u),o._g!==1&&(o._g=1,o.style.visibility="visible")}}var Wd=()=>{if(!Pi())return;let i=yt("yer");be(i.firstChild,String(Ni.yer)),be(i.lastChild,"/"+Ni.say)};function aS(){Tt.bitti=Tt.total,Ni.kare(0),Wd();let i=Ni.yer,t=Ja[ri];!Ya&&(!t||i<t)&&(Ja[ri]=i,ja("buzrc.derece",JSON.stringify(Ja))),Ut.finish(i===1),be(yt("sons"),i===1?"Kazand\u0131n":i+". oldun"),be(yt("sonr"),xe.ad+" \xB7 rakipler "+Lr[ri].ad.toLocaleLowerCase("tr")+" \xB7 en iyi turun "+mi(Tt.best)),Dg()}var Lg=0;function Dg(){Lg=.3,yt("sont").className="tablo",yt("sont").replaceChildren(...Ni.dizi.map((i,t)=>{let e=document.createElement("li"),n=i.ben?"Sen \xB7 "+xe.kisa:i.ad+" \xB7 "+i.y.arac.kisa,s=document.createElement("em"),r=document.createElement("b"),a=document.createElement("span");return r.textContent=t+1,a.textContent=n,s.textContent=i.y.bitti?mi(i.y.bitti):"yolda",e.append(r,a,s),i.ben&&(e.className="ben"),e}))}var oS=()=>(Tt.falls?Tt.falls+" kez suya d\xFC\u015Ft\xFCn \xB7 ":"Suya hi\xE7 d\xFC\u015Fmedin \xB7 ")+"en y\xFCksek h\u0131z "+Math.round(Tt.maxV*3.6)+" km/sa"+(ng&&_l?" \xB7 "+Math.round(1e3*_l/cu)+" kare/sn, kalite "+(Hn&&!Br?Hn.level+1:"\u2013")+"/"+Ln.length+(Is?", 30 s\u0131n\u0131r\u0131":"")+(en?", hafif":""):"");function lS(){if(Wt="finish",yt("hud").classList.add("bitti"),iu=0,Tt.run=!1,be(yt("sond"),oS()),Pi()){aS();return}let i=Tt.total,t=Tt.best,e=!1;!Ya&&(!an||i<an.t)?(an={t:i,l:an?Math.min(an.l,t):t},e=!0):!Ya&&an&&t<an.l&&(an.l=t),!Ya&&an&&(an.ara=os.kayit()),an&&(Rs[xe.id]=an);try{localStorage.setItem("buzrc.eniyi."+2+"."+xe.id,JSON.stringify(an))}catch{}Ut.finish(e),be(yt("sons"),mi(i)),be(yt("sonr"),xe.ad+" \xB7 "+(e?"yeni en iyi s\xFCren":an?"en iyi s\xFCren "+mi(an.t):"")),yt("sont").className="",yt("sont").replaceChildren(...Za.map((n,s)=>{let r=document.createElement("li");return r.textContent="Tur "+(s+1)+"  "+mi(n),n===Math.min(...Za)&&(r.className="iyi"),r}))}var qh=0,gg=-9;function cS(i){let t=Tt.car;if(Wt!=="race"||Tt.pen>0||t.wet){qh=0;return}let e=me(t.s);qh=t.v[0]*e.tx+t.v[2]*e.tz<-1.2?qh+i:0,qh>1.2&&qa<=.12&&($s("Ters y\xF6n",.8),zn-gg>1.5&&(gg=zn,Ut.ters()))}function hS(){let i=Tt.car;for(;Wa<Tt.ev.length;Wa++){let t=Tt.ev[Wa];if(t.k==="splash")gi.splash(t.x,t.z,i.v[0],i.v[2],Di(t.v/8,.5,1.3)),Hd(t.x,t.z,1),Ut.splash();else if(t.k==="fall")$s("Suya d\xFC\u015Ft\xFCn \xB7 3 sn",2.6);else if(t.k==="back"){for(let e=0;e<4;e++)Kn.userData.cut(e);nr.init=di<1?nr.init:!1,gl(),Ut.geri()}else t.k==="lap"?(Za.push(Tt.last),os.tur(Tt.last),Tt.lap<=rs&&Ut.lap(Za.length>1&&Tt.last<=Math.min(...Za),Tt.lap===rs),Tt.lap<=rs&&$s("Tur "+(Tt.lap-1)+" \xB7 "+mi(Tt.last)+(Tt.lap===rs?" \xB7 son tur":""),2.4)):t.k==="air"&&t.a>.34&&$s(t.a.toFixed(2).replace(".",",")+" sn havada",1.3)}Tt.ev.length>400&&(Tt.ev.length=0,Wa=0);for(let t of Ve)uS(t);if(fS(),Wt==="race"&&Tt.lap>0){let t=os.kapi(Tt.prog-(Tt.lap-1)*tn,Tt.lapT);if(t&&Pi()){let e=Ni.komsu(),n=e.on?e.onAra:e.arkaAra;n!==null&&$s(Ni.yer+". s\u0131ra \xB7 "+(e.on?"\xF6ndekine ":"arkadakine ")+Td(n,2)+" sn",1.5)}else t&&(Ut.kapi(t.fark),$s(t.n+". kontrol \xB7 "+(t.fark===null?mi(t.sure):sS(t.fark)),1.5,t.fark===null||Pg(t.fark)?"":t.fark<0?"iyi":"kotu"))}}var Xd=i=>{let t=i[0]-se.position.x,e=i[2]-se.position.z,n=Math.hypot(t,e)||.01;return{u:n,pan:Di((t*-Hr[1]+e*Hr[0])/Math.max(n,1.2),-1,1)*.8,kis:1/(1+(n/5)**1.6)}};function uS(i){let t=i.y,e=t.car;for(;i.evI<t.ev.length;i.evI++){let n=t.ev[i.evI];if(n.k==="splash"){let s=Xd([n.x,0,n.z]);s.u<70&&(gi.splash(n.x,n.z,e.v[0],e.v[2],Di(n.v/8,.5,1.2)),Hd(n.x,n.z,1)),s.u<45&&Ut.splash(s.kis,s.pan)}else if(n.k==="back"){for(let s=0;s<4;s++)Kn.userData.cut(i.no*4+4+s);Nd(e,i.prev)}}t.ev.length>200&&(t.ev.length=0,i.evI=0)}var vg=new Map;function fS(){for(let i of Tt.carpma){let t=i.a===Tt?i.b:i.b===Tt?i.a:null,e=t||i.a,n=vg.get(e)||-9;if(zn-n<.16)continue;vg.set(e,zn);let s=Math.min(2.2,i.v*.42),r=Xd([i.x,0,i.z]),a=Math.max(0,i.a.car.p[1]-.02);r.u<40&&(i.v>.8&&gi.puff(i.x,a,i.z,i.a.car.v[0],i.a.car.v[2],Math.round(5+9*s),.35+.3*s),s>.22&&Ut.hit(s,r.pan,t?1:r.kis,!1))}Tt.carpma.length=0}function xg(i,t,e,n,s,r,a,o){r>0&&gi.wheel(i,a,s,r);for(let l=0;l<4;l++){let c=i.wh[l],h=n+l;if(!c.on||c.t===3||c.t===4||c.t<0){Kn.userData.cut(h);continue}let u=c.t===2?.7:Di((c.slip-.6)*.16,0,.6)+(c.t===1?.09:0);if(u<.03){Kn.userData.cut(h);continue}let f=l<2?i.R[2]*Math.cos(i.steer)+i.R[0]*Math.sin(i.steer):i.R[2],d=l<2?i.R[8]*Math.cos(i.steer)+i.R[6]*Math.sin(i.steer):i.R[8],m=t.kay(l),v=c.gx+i.R[0]*m[0]+i.R[2]*m[1],p=c.gz+i.R[6]*m[0]+i.R[8]*m[1];Kn.userData.add(h,v,c.gy+.0025,p,f,d,e.gor.iz,u)}if(o>.12)for(let l of i.wh)l.on&&l.f>=0&&zn-ug>.11&&Tt.fl[l.f].load<.3&&(ug=zn,Ut.crack((.5+Math.random()*.5)*o),Hd(l.gx,l.gz,.3))}var _g=(i,t,e,n)=>{if(t.wet)i.value=Math.max(.12,i.value-e*.6);else if(n){let s=0;for(let r of t.wh)r.on&&(s+=r.t===2?.02:Math.min(r.slip,4)*.0016);i.value=Math.min(1,i.value+s*e)}},yg=(i,t,e,n,s)=>{if(i.land>.5&&!e.l){let r=0;for(let a of i.wh)a.on&&a.t===2&&r++;gi.puff(i.p[0],Math.max(0,i.p[1]-t.fiz.h0),i.p[2],i.v[0],i.v[2],26,1.1),n>.1&&Ut.land(Math.min(1,i.land),r>1,n,s)}e.l=i.land>.3};function jh(i){let t=Tt.car,e=Wt==="race"||Wt==="count"||Wt==="finish";xg(t,$e,xe,0,void 0,1,i,1),_g($e.U.uSnow,t,i,e&&Wt!=="count"),yg(t,xe,jh,1,0),t.hit>.9&&!jh.h&&Ut.hit(t.hit),jh.h=t.hit>.5;let n=[];for(let s of Ve){let r=s.y.car,a=Xd(r.p);xg(r,s.view,s.y.arac,s.no*4+4,s.acc,e&&s.view.sec?Di(1.15-a.u/34,0,.8)*s.sol:0,i,a.kis),_g(s.view.U.uSnow,r,i,e&&Wt!=="count"),a.u<45&&yg(r,s.y.arac,s,a.kis,a.pan),n.push({c:r,a:s.y.arac,u:a.u,pan:a.pan})}gi.update(i),Ut.update(t,i,e&&!as),Ut.rakipler(n,i,e&&!as,se.position,t)}var au=i=>i.hayalet>0&&Ve.length>0&&Math.floor(zn*9)%2===1,Ng=(i,t,e,n,s)=>{let r=Math.max(0,e[1]-n-(t.wh[0].on||t.wh[2].on?Math.min(t.wh[0].gy||0,t.wh[2].gy||0):0));Dn.uCarA.value[i].set(e[0],e[2],t.wet?0:r,s*(t.wet?Math.max(0,1-t.wetT):1)),Dn.uCarB.value[i].x=t.R[2],Dn.uCarB.value[i].y=t.R[8]},Ug=i=>{let t=0,e=0;for(let n of i.wh)n.on&&(t+=n.gy,e++);return e?t/e:0},Mg=(i,t,e)=>{let n=i.rs.p,s=i.y.car,r=s.C.kutu,a=Math.hypot(s.R[2],s.R[8])||1,o=s.R[2]/a,l=s.R[8]/a,c=se.position,h=c.x-n[0],u=c.z-n[2],f=Ii.p[0]-c.x,d=Ii.p[2]-c.z,m=h*l-u*o,v=h*o+u*l,p=c.y-n[1],g=0,_=1;if(Math.abs(m)<r[0]+e&&Math.abs(v)<r[1]+e&&p<r[2]+e)return!0;let y=(M,S,b,x)=>{if(Math.abs(S)<1e-6)return M>=b&&M<=x;let T=(b-M)/S,C=(x-M)/S;return g=Math.max(g,Math.min(T,C)),_=Math.min(_,Math.max(T,C)),g<=_};return y(m,f*l-d*o,-r[0]-t,r[0]+t)&&y(v,f*o+d*l,-r[1]-t,r[1]+t)&&y(p,Ii.p[1]+.05-c.y,-1,r[2]+t)};function dS(i){Dn.uCars.value=1+Ve.length;for(let t of Ve){let e=t.y.car,n=t.view,s=t.rs.p,r=s[0]-se.position.x,a=s[2]-se.position.z,o=Math.hypot(r,a);{let c=!t.sabit&&o<4&&(t.sil?Mg(t,.15,.2):Mg(t,.05,.11));t.silT=c?.3:Math.max(0,t.silT-i),t.sil=c||t.sil&&t.silT>0}t.sol=Di(t.sol+(t.sil?-i:i)/.18,0,1),n.silik(t.sol,Ci?Ci.samples:1);let l=!!n.sec&&t.sol>0&&r*Hr[0]+a*Hr[1]>-.9&&o<170&&!au(t.y);n.g.visible=l,Ng(t.no+1,e,s,t.y.arac.fiz.h0,n.sec&&!au(t.y)?t.sol:0),Dn.uCarB.value[t.no+1].z=ln.indexOf(t.y.arac),l&&(t.sev=o<(t.sev===0?3.8:3.3)?0:o<(t.sev<2?12.5:11.5)?1:2,n.duzey(en?t.sev===0?1:2:t.sev,en||t.sev?2:1),n.update(t.rs,i,Ug(e)))}}var Qh=0,ul=0;function tu(i,t=!0){let e=Qh?Math.min(Qh,1.5):i;if(Qh=0,zn+=i,Wt==="count"){let a=Math.floor(za/Hh),o=Ut.muz.sayimYeri();ul+=e,za=Math.max(za,o===null?ul:Math.max(Math.min(o,ul),ul-.8)),di=Math.min(1,di+e/1.7);let l=Math.floor(za/Hh);if(l!==a&&l<3&&(be(On.big,String(3-l)),Ut.beep(0)),za>=cl){Wt="race";for(let c of Tt.hepsi)c.run=!0;be(On.big,"Ba\u015Fla"),Ut.muz.mod("yaris"),Ut.beep(1),qa=0,setTimeout(()=>{On.big.hidden=!0},900)}}Wt==="race"&&di<1&&(di=Math.min(1,di+Math.max(i,Math.min(e,.2))/.5)),Wt==="finish"&&(iu+=i,di=Math.max(0,di-i/2.2),iu>1.6&&yt("son").hidden&&(er("son"),vl(),Ri||yt("tekrar").focus())),(Wt==="menu"||Wt==="finish"||di<1)&&(Ag+=i*.2);let n=Wt==="race"?nS():{steer:0,throttle:0,brake:0};Tt.acc+=Math.min(i,.1);let s=0;for(;Tt.acc>=wr&&s<40;)gl(),Tt.tick(Qa&&Wt==="race"?Qa(Tt.car):n),Tt.acc-=wr,s++;s===40&&(Tt.acc=0),hS(),cS(i);{let a=Di(Tt.acc/wr,0,1);Ud(Tt.car,Vd,Ii,a);for(let o of Ve)Ud(o.y.car,o.prev,o.rs,a)}for(let a of Ve)!a.y.bitti&&a.y.lap>rs&&(a.y.bitti=a.y.total);Wt==="race"&&Tt.lap>rs&&lS(),Wt==="race"&&Tt.lap===rs-1&&zn-dg>2&&(dg=zn,Ut.muz.hazirla(7,8)),jh(i),$e.g.visible=!au(Tt),$e.update(Ii,i,Ug(Tt.car)),Gd(i),dS(i);let r=Tt.car;if(Ng(0,r,Ii.p,xe.fiz.h0,au(Tt)?0:1),Pd.userData.update(Tt.fl,zn,Dd),nu.material.uniforms.uT.value=zn,nu.material.uniforms.uRing.value=Dd,Ld.material.uniforms.uT.value=zn,Wt!=="menu"&&Wt!=="load"&&(be(On.lap,"Tur "+Di(Tt.lap,1,rs)+"/"+rs),be(On.lt,mi(Tt.lapT)),be(On.tt,mi(Tt.total)),be(On.v,String(Math.round(r.speed*3.6))),be(On.b,Tt.best?"En iyi tur "+mi(Tt.best):"")),Ve.length&&(Wt==="race"||Wt==="count"||Wt==="finish")){let a=Ni.kare(i);Wt==="finish"?(Lg-=i)<=0&&!yt("son").hidden&&Dg():(Wd(),Ig.kare(Ni,i),a&&Wt==="race"&&(Ut.kapi(a.fark>0?-1:1),$s(a.yer+". s\u0131raya "+(a.fark>0?"\xE7\u0131kt\u0131n":"d\xFC\u015Ft\xFCn"),1.4,a.fark>0?"iyi":"kotu")))}if(Wt==="race"||Wt==="count"){let a=di<1?[r.R[2],r.R[8]]:Hr,o=Math.hypot(a[0],a[1])||1;os.kare({x:Ii.p[0],z:Ii.p[2],s:r.s,d:r.d,v:r.speed,yon:[r.R[2],r.R[8]],fx:a[0]/o,fz:a[1]/o,q:Math.max(0,Tt.prog-Math.max(0,Tt.lap-1)*tn),son:Tt.lap===rs},t),t&&Ve.forEach((l,c)=>os.nokta(c,l.rs.p[0],l.rs.p[2]))}t&&rS(),xl.userData.U.uT.value=zn,xl.userData.U.uSira.value=Wt==="menu"?1:os.S.sira,qa>0&&(qa-=i,qa<=0&&(On.msg.hidden=!0)),t&&Ga()}var tr=0,Is=!1,pl=!1,pS=0,Yh=0,Cd=0,Dr=0,Va=0,cu=0,_l=0,Fg=0;function kg(i){requestAnimationFrame(kg),Bg(i)}function Bg(i,t=!0){if(Or){tr=i;return}let e=as||document.hidden;if(Is&&!e&&i-tr<29){Yh++;return}let n=i-tr;if(tr=i,!e){if(Fg++,pl&&++Cd>=60&&(Yh>=40&&(Is=pl=!1,Dr=Va=0),Yh=Cd=0),n<700&&Hn&&!Br&&(Hn.feed(Math.min(n,250)*(Is?.5:1))&&(qn=Hn.scale),!Is))if(Hn.level===Ln.length-1&&n<250){if(Dr+=n,Va++,Dr>2500){let s=Dr/Va;if(s>21){let r=Hn.cap(s);!r&&s>24&&!en&&!Ka&&!ml&&(ja("buzrc.zayif","1"),ml=!0,Wt==="menu"&&$a(!0)),r&&(qn=Hn.scale),(r||Ri)&&(Is=!0,pl=r&&pS++===0,Yh=Cd=0)}Dr=Va=0}}else Dr=Va=0;Wt==="race"&&n<250&&(cu+=n,_l++),Qh=n/1e3,tu(Di(n/1e3,.001,.05),t)}}function Nr(i){Wt!=="race"&&Wt!=="count"||(as=i,yt("dur").hidden=!i,Ut.pause(i),Qs&&Qs.reset(),i||(tr=performance.now()))}var Og=!1,zg=()=>Ri&&!Og&&innerHeight>innerWidth*1.02,zr=!1;function bg(){let i=zg(),t=Wt==="race"||Wt==="count";i&&t&&!as&&Nr(!0),yt("cevir").hidden=!(i&&(t||zr)),!i&&zr&&(zr=!1,Yn())}var Hg=null,Kh=[],Vg=()=>Xn.traverse(i=>{i.material&&i.layers.isEnabled(mn)&&(i.material.side=ke)});function Gg(){for(let t of Kh)Xn.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&e.material.dispose()}),t.userData.rt&&t.userData.rt.dispose(),t.userData.U&&t.userData.U.uNo&&t.userData.U.uNo.value.dispose();let i=Hg;Kh=[y0(i.R16,i.Y16,i.meta,i.pano,i.sdT,en?2:1),S0(i.tx,i.meta,en),T0(i.tx,en),E0(ze,i.dal,i.agac,i.meta,en),w0(i.tx,en),xl=H0(en)],Kh[0].renderOrder=-5,Xn.add(...Kh)}function Sg(){let i=ze.getContext(),t=new Uint8Array(4),e=[],n=qn;try{zd(),n=qn,qn=Ln[Ln.length-1],Tt.reset(),gl(),Ud(Tt.car,Vd,Ii,1),$e.update(Ii,0,0),Gd(0);let s=performance.now(),r=s;for(let a=0;a<40&&(a<6||r-s<600);a++){Ga(),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,t);let o=performance.now();a>1&&e.push(o-r),r=o}}catch(s){console.warn(s)}return qn=n,nr.init=!1,e.length?e.sort((s,r)=>s-r).slice(0,3).reduce((s,r)=>s+r,0)/Math.min(3,e.length):0}async function $a(i,t=!0){if(ml=!1,!(Or||i===en)){Or=!0;try{t&&(er("yuk"),yt("cubuk").style.width="100%",be(yt("yuzde"),i?"Hafif g\xF6r\xFCnt\xFC haz\u0131rlan\u0131yor":"Tam g\xF6r\xFCnt\xFC haz\u0131rlan\u0131yor"),await new Promise(e=>setTimeout(e,60))),en=i;for(let e in Xa)Xn.remove(Xa[e].g),Xa[e].bosalt(),delete Xa[e];Ve=[],$e.bosalt(),kr.bosalt(i),Gg(),Vg(),Hn=null,Jh=$h=0,Id=0,Dr=Va=0,Is=pl=!1,await $e.yukle(xe.id),js(xe.id,pi),t&&Wg()}catch(e){console.warn(e),be(yt("aracad"),"\u0130ndirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip sayfay\u0131 yenile.")}Or=!1,tr=performance.now(),t&&(er("menu"),to())}}function Wg(){(async()=>{let i=xe.id,t=ln.filter(n=>n.id!==i),e=async(n,s)=>{try{await n.yukle(s.id)}catch(r){console.warn("ara\xE7 inmedi",s.id,r)}};for(let n of t)await e({yukle:s=>kr.yukleRakip(s)},n);for(let n of t)await e($e,n)})()}async function mS(){let i=yt("cubuk"),t=yt("yuzde");ji.total=(window.BUZ_BOY||8e6)+((window.BUZ_ARAC||{})[mg()]||[2e6,7e5])[en?1:0],ji.cb=(P,z)=>{i.style.width=(P*100).toFixed(1)+"%",be(t,"%"+Math.round(P*100)+" \xB7 "+(z/1048576).toFixed(1).replace(".",",")+" MB")};let e=P=>id(P).then(z=>z.buffer.slice(z.byteOffset,z.byteOffset+z.byteLength)),n=Promise.race([Ut.load(e),new Promise(P=>setTimeout(P,25e3))]);await o0();let[s,r,a,o,l,c,h,u,f,d,m,v,p,g]=await Promise.all([Zs("buzA.png"),Zs("buzB.png"),Zs("egim.png"),Zs("dip.jpg"),Zs("pano.webp",{clamp:!0,aniso:4}),Zs("dal.webp",{clamp:!0,clampS:!0}),Rr("uzak_r.bin",Uint16Array),Rr("uzak_y.bin",Uint16Array),Rr("yakin_y.bin",Uint16Array),Rr("kiyi_d.bin",Int8Array),Rr("kiyi.bin",Int16Array),Rr("agac.bin",Uint16Array),id("harita.bin"),h0("meta.json")]);await n,be(t,"Sahne kuruluyor"),await new Promise(P=>setTimeout(P,30)),u0(f,d,m),p0(),qf(wi),Qi.a=p,s0(Cr);let _=new Uint8Array(d.length);for(let P=0;P<d.length;P++)_[P]=d[P]+128;let y={A:s,B:r,N:a,bed:o,map:sd(p,Qi.nx,Qi.nz,kn,rn)},M=sd(_,400,400,Zi,rn);Xn.add(_0()),Hg={R16:h,Y16:u,meta:g,pano:l,sdT:M,tx:y,dal:c,agac:v},Gg(),nu=P0(y,Dn),Pd=D0(y,Dn),Ld=F0(y),Kn=k0(),gi.o.material.uniforms.tB.value=r,Xn.add(I0(y,Dn),nu,Pd,N0(),U0(y),B0(),z0(),Ld,Kn,gi.o),Vg(),os=W0({harita:yt("harita"),yol:yt("yol")});let S=new Ss(256,{type:fl,generateMipmaps:!0,minFilter:_n}),b=new qi(.3,9e3,S);b.layers.set(mn),b.position.set(-150,.5,-20),xl.visible=!1,ze.autoClear=!0,b.update(ze,Xn),ze.autoClear=!1;let x=K0;if(si.has("isik")){x=Y0(ze,Xn,b,Ar[2]);let P=[0,1,2].map(z=>Ar[0][z]/(x.u[0][z]+x.u[2][z]*.6667));for(let z of[x.u,x.b])for(let Y of z)for(let st=0;st<3;st++)Y[st]*=P[st];window.ISIK_OLCULEN=JSON.parse(JSON.stringify(x))}x={...x,g:Ar[2]},xl.visible=!0,kr=new kh(ze,S.texture,x,{bin:P=>c0(P),resim:P=>Zs(P,{clamp:!0,clampS:!0}),hafif:en,sira:ln.map(P=>P.id)}),Dn.uGolge.value=kr.golge,$e=new ll(kr),Xn.add($e.g);for(let P of ln){try{let z=JSON.parse(localStorage.getItem("buzrc.eniyi."+2+"."+P.id)),Y=Rs[P.id];z&&z.t>0&&(!Y||z.t<Y.t)&&(Rs[P.id]=z)}catch{}Rs[P.id]&&!(Rs[P.id].t>0)&&delete Rs[P.id]}try{let P=JSON.parse(dl("buzrc.derece")||"{}");for(let z in P)P[z]>=1&&P[z]<=4&&(Ja[z]=P[z])}catch{}Li=(si.get("mod")||dl("buzrc.mod"))==="zaman"?"zaman":"yaris",ri=Di(Math.round(+(si.get("zor")??dl("buzrc.zor")??0))||0,0,Lr.length-1),$e.geldi=()=>to(),$e.gelmedi=P=>{let z=ln.find(Y=>$e.hazir(Y.id));z&&z.id!==P&&(js(z.id),be(yt("aracad"),"Ara\xE7 indirilemedi. Ba\u011Flant\u0131n\u0131 kontrol edip yeniden dene."))};{let P=si.get("renk");try{P=P??localStorage.getItem("buzrc.renk")}catch{}let z=mg();await $e.yukle(z),ji.cb=null,js(z,+(P||0)||0)}be(t,"Son haz\u0131rl\u0131k"),$e.showAll(!0);try{await Promise.race([ze.compileAsync(Xn,se),new Promise(P=>setTimeout(P,2e4))])}catch(P){console.warn(P)}$e.showAll(!1),!en&&!Ka&&!Br&&!Ed&&si.get("olcme")!=="0"&&Sg()>24&&(ja("buzrc.zayif","1"),be(t,"Bilgisayar\u0131na g\xF6re hafif g\xF6r\xFCnt\xFC haz\u0131rlan\u0131yor"),await new Promise(z=>setTimeout(z,30)),await $a(!0,!1));let T=document.documentElement,C=()=>{Wt==="race"&&!as&&Tt.pen<=0&&(Tt.respawn(Tt.car.s,0),Tt.ev.push({k:"back",t:Tt.t,x:0,z:0,v:0}))};Qs=ig(yt("dk"));let w=!1,I=()=>yt(w&&T.classList.contains("touch")?"kolsag":"kolsol").append(yt("harita"));try{w=localStorage.getItem("buzrc.yon")==="sag"}catch{}let L=()=>{T.classList.toggle("ters",w),Qs.ters=w,I();for(let P of["yon","yon2"])be(yt(P),"Y\xF6n: "+(w?"sa\u011Fda":"solda"))};L();for(let P of["yon","yon2"])yt(P).onclick=()=>{Ut.start(),Ut.tikla(),w=!w;try{localStorage.setItem("buzrc.yon",w?"sag":"sol")}catch{}L()};let R=P=>{T.classList.contains("touch")!==P&&(T.classList.toggle("touch",P),Qs.reset(),I(),vl())};addEventListener("touchstart",()=>R(!0),{passive:!0});for(let P of["touchend","click"])addEventListener(P,()=>Ut.start(),{passive:!0});addEventListener("gesturestart",P=>P.preventDefault()),yt("dkdur").onclick=()=>Nr(!0),yt("dkdon").onclick=C;let U=()=>document.fullscreenElement||document.webkitFullscreenElement;yt("tam").hidden=!(document.fullscreenEnabled||document.webkitFullscreenEnabled),yt("tam").onclick=async()=>{try{if(U())await(document.exitFullscreen||document.webkitExitFullscreen).call(document);else{await(T.requestFullscreen||T.webkitRequestFullscreen).call(T);try{await screen.orientation.lock("landscape")}catch{}}}catch{}},yt("dikoyna").onclick=()=>{Og=!0,yt("cevir").hidden=!0,zr&&(zr=!1,Yn())},addEventListener("orientationchange",()=>setTimeout(bg,80)),addEventListener("keydown",P=>{if(P.repeat){(P.code.startsWith("Arrow")||P.code==="Space")&&P.preventDefault();return}ii[P.code]=!0;let z=P.code;if((z.startsWith("Arrow")||z==="Space")&&P.preventDefault(),Ri||R(!1),P.target instanceof HTMLButtonElement&&(z==="Enter"||z==="Space")){P.preventDefault(),P.target.click();return}if(z==="KeyP"||z==="Escape")Nr(!as);else if(z==="KeyM")Ut.next(),Ut.start(),D(),Ut.tikla();else if(z==="KeyN")Ut.start(),F();else if(z==="KeyR")C();else if(Wt==="menu"&&(z==="ArrowLeft"||z==="ArrowRight")){let Y=ln.indexOf(xe),st=ln.length;Ut.start(),js(ln[(Y+(z==="ArrowRight"?1:st-1))%st].id),Ut.arm()}else Wt==="menu"&&(z==="ArrowUp"||z==="ArrowDown"||z==="KeyC")?(Ut.start(),js(xe.id,pi+(z==="ArrowUp"?-1:1)),Ut.tikla(1,pi)):(z==="Enter"||z==="Space")&&(Wt==="menu"||Wt==="finish"&&iu>1.6)&&Yn()}),addEventListener("keyup",P=>{ii[P.code]=!1}),addEventListener("blur",()=>{for(let P in ii)ii[P]=!1;Wt==="race"&&Nr(!0),Ut.uyu(!0)}),addEventListener("focus",()=>Ut.uyu(!1)),document.addEventListener("visibilitychange",()=>{document.hidden&&Nr(!0),Ut.uyu(document.hidden)});let V=["kapal\u0131","az","a\xE7\u0131k"],O=(P,z,Y)=>{for(let st of P){let q=yt(st);q.dataset.l=Y,q.setAttribute("aria-label",z+": "+V[Y]),q.title=z+": "+V[Y],be(q.lastElementChild,z+": "+V[Y])}},D=()=>O(["ses","ses2"],"Ses",Ut.level),k=()=>O(["muz","muz2"],"M\xFCzik",Ut.muz.duzey),F=()=>{Ut.muz.setDuzey((Ut.muz.duzey+2)%3),k(),Ut.tikla()};D(),k(),yt("ses").onclick=yt("ses2").onclick=()=>{Ut.next(),Ut.start(),D(),Ut.tikla()},yt("muz").onclick=yt("muz2").onclick=()=>{Ut.start(),F()},yt("gor").onclick=()=>{Wt!=="menu"||Or||(Ut.start(),Ut.tikla(),Ka=en?"tam":"hafif",ja("buzrc.gor",Ka),$a(!en))},yt("basla").onclick=Yn,yt("tekrar").onclick=Yn,yt("devam").onclick=()=>{Ut.tikla(),Nr(!1)},yt("menuye").onclick=yt("menuye2").onclick=()=>{Ut.tikla(2),as=!1,Ut.pause(!1),pg()},new ResizeObserver(()=>{vl(),bg(),!Ed&&(zd(),as&&(Gd(0),Ga()))}).observe(ls);try{window.claude?.hot?.snapshot(()=>({bests:Rs}))}catch{}if(Ya&&(Qa=jf({skill:1,serit:-1.05})),Br&&(qn=+Br),pg(),er("yuk"),window.buz={sim:Tt,cam:se,cs:nr,scene:Xn,renderer:ze,errs:Zh,T:pn,frame:tu,draw:Ga,start:Yn,sound:Ut,view:$e,ARACLAR:ln,arac:(P,z)=>(js(P,z),xe.id),get mod(){return Li},set mod(P){su(P)},get zor(){return ri},set zor(P){su(Li,P)},get R(){return Ve},sira:Ni,get depo(){return kr},get hafif(){return en},gorunumYap:$a,zayifOlc:Sg,get mesgul(){return Or},get sc(){return Hn},get scale(){return qn},get state(){return Wt},set drv(P){Qa=P?jf({skill:+P,serit:-1.05}):null},kare(P,z=1/60){for(let Y=0;Y<P;Y++)tu(z,Y===P-1)},bak(P,z,Y){se.position.set(...P),se.up.set(0,1,0),se.lookAt(...z),Y&&(se.fov=Y,se.updateProjectionMatrix()),Ga()},info:()=>ze.info.render,PHONE:Ri,HDR:Bd,MSMAX:ou,get dk(){return Qs},get yon(){return os},get cap30(){return Is},set cap30(P){Is=!!P},get capKilit(){return pl},olc:()=>({n:_l,t:cu}),tik:Bg,get kareN(){return Fg},yuk(){let P=ze.info;P.autoReset=!1,P.reset(),Ga();let z={ucgen:P.render.triangles,cagri:P.render.calls};return P.autoReset=!0,z},dbg:{U:Dn,mcam:Cs,show(){Fr.u.t.value=Ur.texture,Fr.u.b.value=As.texture,Fr.run(null)},rt:()=>[Ci,Ur]}},tu(1/60),Zh.length){er("yuk"),be(t,"Ekran kart\u0131 sahneyi \xE7izemedi: "+String(Zh[0]).split(`
`)[0].slice(0,160));return}er("menu"),Ri||yt("basla").focus(),Ed||(tr=performance.now(),requestAnimationFrame(kg),Ya&&Yn()),Wg(),Ut.loadMuz(e)}var Tg=i=>{i&&i.bests&&(Rs=i.bests),mS().catch(t=>{console.error(t);let e=yt("yuzde");e&&(e.textContent="A\xE7\u0131lamad\u0131: "+(t&&t.message?t.message:t))})};window.claude?.hot?.ready?window.claude.hot.ready(Tg):Tg(window.claude?.hot?.data??{});})();
